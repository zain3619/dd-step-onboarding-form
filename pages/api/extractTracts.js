import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../lib/auth-config';
import formidable from 'formidable';
import fs from 'fs';
import path from 'path';
export const runtime = "nodejs"; // requires Node environment, not edge
export const maxDuration = 60 * 20;
export const config = {
  api: {
    bodyParser: false,
  },
};

const VISION_PROMPT = `You are analyzing a tract land map image. This image contains approximately 151 tracts numbered from 1 to 151.

CRITICAL: You MUST extract ALL tracts visible in the image. Do not stop after a few tracts. Continue until you have extracted every single tract.

For each tract, return a JSON object with ALL of these fields (include all fields even if empty):
{
  "tract_id": null,          // integer tract number (1, 2, 3, ... up to 151)
  "acreage": null,           // decimal number (acreage value)
  "pond": 0,                 // 1 if pond intersects tract, else 0
  "stream": 0,               // 1 if stream OR wet-creek intersects tract, else 0
  "raw_text": "",            // OCR text from tract area
  "bbox": [0,0,0,0],         // [xmin,ymin,xmax,ymax] bounding box in pixels
  "centroid": [0,0],         // [x,y] center point in pixels
  "polygon": [],             // [[x,y],...] array of polygon coordinates
  "confidence": 0.0,         // 0-1 confidence score
  "source": "vision+OCR"     // always "vision+OCR"
}

EXTRACTION RULES:
1. Scan the ENTIRE image systematically
2. Identify ALL tract numbers (1, 2, 3, 4, ... up to 151)
3. Extract each tract one by one - DO NOT SKIP ANY
4. If you see tract numbers 1-151, you MUST extract all 151 tracts
5. Continue extracting until you have processed every tract in the image

IMPORTANT: 
- Return ONLY a valid JSON array containing ALL tracts
- The array must have approximately 151 tract objects
- Do not stop early - extract every tract you can see
- Do not include any text before or after the JSON array
- Example: [{"tract_id": 1, ...}, {"tract_id": 2, ...}, ..., {"tract_id": 151, ...}]`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
  
   

    // Parse multipart form data
    const form = formidable({ 
      maxFileSize: 10 * 1024 * 1024, // 10 MB
      keepExtensions: true,
    });

    const { files } = await new Promise((resolve, reject) => {
      form.parse(req, (err, fields, files) => {
        if (err) reject(err);
        else resolve({ fields, files });
      });
    });

    const uploadedFile = files.image;
    if (!uploadedFile) {
      return res.status(400).json({ success: false, error: 'No image file provided' });
    }

    const fileObj = Array.isArray(uploadedFile) ? uploadedFile[0] : uploadedFile;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!allowedTypes.includes(fileObj.mimetype)) {
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid file type. Only JPG and PNG images are allowed.' 
      });
    }

    // Read image file
    const imageBuffer = fs.readFileSync(fileObj.filepath);
    const imageBase64 = imageBuffer.toString('base64');
    
    // Validate image size (OpenAI has limits)
    const imageSizeMB = imageBuffer.length / (1024 * 1024);
    if (imageSizeMB > 20) {
      return res.status(400).json({ 
        success: false, 
        error: `Image is too large (${imageSizeMB.toFixed(2)}MB). Maximum size is 20MB.` 
      });
    }
    
    // For OpenAI Vision API, we need to use the correct MIME type
    // Convert jpg to jpeg for consistency
    const mimeType = fileObj.mimetype === 'image/jpg' ? 'image/jpeg' : fileObj.mimetype;
    const imageDataUrl = `data:${mimeType};base64,${imageBase64}`;
    
    // Use lower detail for large images to reduce processing time
    // High detail is better but takes longer and costs more
    const imageDetail = imageSizeMB > 1 ? 'low' : 'high';
    
    console.log(`Processing image: ${fileObj.originalFilename}, Size: ${imageSizeMB.toFixed(2)}MB, Type: ${mimeType}, Detail: ${imageDetail}`);
    console.log(`Image data URL length: ${imageDataUrl.length} characters`);

    // Get OpenAI API key
    const apiKey = process.env.OPENAI_API_KEY || 
                   process.env.NEXT_PUBLIC_OPENAI_API_KEY ||
                   process.env.NEXT_PUBLIC_VITE_OPENAI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ 
        success: false, 
        error: 'OpenAI API key not configured' 
      });
    }

    // Call OpenAI Vision API with timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 300000); // 5 minute timeout
    
    let response;
    try {
      response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o', // Using gpt-4o for vision capabilities
          messages: [
            {
              role: 'user',
              content: [
                {
                  type: 'text',
                  text: VISION_PROMPT,
                },
                {
                  type: 'image_url',
                  image_url: {
                    url: imageDataUrl,
                    detail: imageDetail, // Use low detail for large images to reduce timeout
                  },
                },
              ],
            },
          ],
          temperature: 0.1, // Lower temperature for more consistent extraction
          max_tokens: 16384, // Maximum allowed by gpt-4o model (for 151+ tracts)
        }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
    } catch (fetchError) {
      clearTimeout(timeoutId);
      if (fetchError.name === 'AbortError') {
        return res.status(504).json({ 
          success: false, 
          error: 'Request timeout: The image processing took too long. Try using a smaller image or reducing image quality.' 
        });
      }
      throw fetchError;
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('OpenAI API error:', errorData);
      const statusCode = response.status;
      return res.status(statusCode >= 400 && statusCode < 600 ? statusCode : 500).json({ 
        success: false, 
        error: `OpenAI API error: ${errorData.error?.message || 'Unknown error'}`,
        details: errorData.error || errorData
      });
    }

    const data = await response.json();
    let content = data?.choices?.[0]?.message?.content || '[]';
    
    // Check if response was truncated
    const finishReason = data?.choices?.[0]?.finish_reason;
    if (finishReason === 'length') {
      console.error('ERROR: OpenAI response was truncated due to token limit! Only partial results returned.');
      return res.status(500).json({ 
        success: false, 
        error: 'Response was truncated due to token limit. The image contains too many tracts. Try using a higher max_tokens limit or splitting the extraction.',
        finish_reason: finishReason,
        usage: data.usage
      });
    }
    
    if (finishReason === 'stop' && content.length < 1000) {
      console.warn('WARNING: Response seems very short. May be incomplete.');
    }

    // Check if model refused to process the image
    const lowerContent = content.toLowerCase();
    if (lowerContent.includes("unable to process") || 
        lowerContent.includes("unable to directly analyze") ||
        lowerContent.includes("cannot process images") ||
        lowerContent.includes("i'm unable") ||
        lowerContent.includes("i cannot")) {
      console.error('Model refused to process image. Full response:', content);
      console.error('API Response data:', JSON.stringify(data, null, 2));
      
      // Try alternative model if available
      console.log('Attempting with alternative model...');
      
      // Return error with suggestion to check API key and model access
      return res.status(500).json({ 
        success: false, 
        error: 'The AI model is unable to process images. This may be due to: 1) API key not having access to vision models, 2) Model name incorrect, or 3) Image format issue. Please check your OpenAI API key has access to gpt-4o vision models.',
        details: content.substring(0, 500),
        suggestion: 'Verify your OpenAI API key has access to vision models. You may need to enable vision access in your OpenAI account settings.'
      });
    }

    // Clean the content - remove markdown code blocks if present
    content = content.trim();
    
    // Try to extract JSON from markdown code blocks
    // Match ```json ... ``` or ``` ... ```
    const codeBlockMatch = content.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
    if (codeBlockMatch) {
      content = codeBlockMatch[1].trim();
    } else {
      // Remove any leading/trailing backticks that might be on separate lines
      content = content.replace(/^```(?:json)?\s*\n?/i, '');
      content = content.replace(/\n?\s*```$/g, '');
      content = content.trim();
    }
    
    // Try to find JSON array in the content if it's embedded in text
    const jsonArrayMatch = content.match(/\[[\s\S]*\]/);
    if (jsonArrayMatch && !content.trim().startsWith('[')) {
      content = jsonArrayMatch[0];
    }
    
    // If content still doesn't look like JSON, try to extract just the JSON part
    if (!content.trim().startsWith('[') && !content.trim().startsWith('{')) {
      // Try to find JSON array anywhere in the content
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        content = jsonMatch[0];
      } else {
        console.error('Content does not appear to be JSON:', content.substring(0, 200));
        return res.status(500).json({ 
          success: false, 
          error: 'AI response does not contain valid JSON. The model may not have processed the image correctly.',
          debug: process.env.NODE_ENV === 'development' ? content.substring(0, 500) : undefined
        });
      }
    }

    // Parse JSON response - expect array directly
    let tracts;
    try {
      // Try to parse as array first
      const parsed = JSON.parse(content);
      
      // Handle different response formats
      if (Array.isArray(parsed)) {
        tracts = parsed;
      } else if (parsed.tracts && Array.isArray(parsed.tracts)) {
        tracts = parsed.tracts;
      } else if (parsed.data && Array.isArray(parsed.data)) {
        tracts = parsed.data;
      } else if (typeof parsed === 'object' && parsed !== null) {
        // If response_format: json_object was used, the response might be wrapped
        // Try to find an array in the object
        const arrayKeys = Object.keys(parsed).filter(key => Array.isArray(parsed[key]));
        if (arrayKeys.length > 0) {
          tracts = parsed[arrayKeys[0]]; // Use the first array found
        } else {
          // If it's an object with tract-like properties, wrap it in array
          tracts = [parsed];
        }
      } else {
        throw new Error('Unexpected response format');
      }
      
      // Ensure all tracts have all required fields
      tracts = tracts.map(tract => ({
        tract_id: tract.tract_id ?? null,
        acreage: tract.acreage ?? null,
        pond: tract.pond ?? 0,
        stream: tract.stream ?? 0,
        raw_text: tract.raw_text ?? '',
        bbox: tract.bbox ?? [0, 0, 0, 0],
        centroid: tract.centroid ?? [0, 0],
        polygon: tract.polygon ?? [],
        confidence: tract.confidence ?? 0.0,
        source: tract.source ?? 'vision+OCR',
      }));

      // Validate tract count - check if response might be truncated
      const tractIds = tracts.map(t => t.tract_id).filter(id => id !== null);
      const maxTractId = tractIds.length > 0 ? Math.max(...tractIds) : 0;
      const tractCount = tracts.length;
      
      console.log(`Extracted ${tractCount} tracts. Highest tract_id: ${maxTractId}`);
      
      // Check for missing tracts
      if (tractIds.length > 0 && tractCount < maxTractId) {
        const missingTracts = [];
        for (let i = 1; i <= maxTractId; i++) {
          if (!tractIds.includes(i)) {
            missingTracts.push(i);
          }
        }
        console.warn(`Warning: Extracted ${tractCount} tracts but highest tract_id is ${maxTractId}. Missing tract IDs: ${missingTracts.slice(0, 20).join(', ')}${missingTracts.length > 20 ? '...' : ''}`);
      }
      
      // Warn if we got very few tracts (likely incomplete extraction)
      if (tractCount < 10 && maxTractId > 10) {
        console.error(`ERROR: Only extracted ${tractCount} tracts but highest tract_id is ${maxTractId}. This suggests the extraction was incomplete or truncated.`);
      }
      
      // Sort tracts by tract_id for consistency
      tracts.sort((a, b) => {
        const aId = a.tract_id ?? 0;
        const bId = b.tract_id ?? 0;
        return aId - bId;
      });
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      console.error('Content that failed to parse:', content.substring(0, 500));
      return res.status(500).json({ 
        success: false, 
        error: `Failed to parse AI response as JSON: ${parseError.message}`,
        debug: process.env.NODE_ENV === 'development' ? content.substring(0, 200) : undefined
      });
    }

    // Ensure data directory exists
    const dataDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    // Save to /data/tracts.json
    const jsonPath = path.join(dataDir, 'tracts.json');
    fs.writeFileSync(jsonPath, JSON.stringify(tracts, null, 2), 'utf8');

    // Clean up uploaded file
    try {
      fs.unlinkSync(fileObj.filepath);
    } catch (unlinkError) {
      console.warn('Failed to delete temp file:', unlinkError);
    }

    return res.status(200).json({
      success: true,
      tracts,
      message: 'Tracts extracted and saved successfully',
    });
  } catch (error) {
    console.error('Extract tracts error:', error);
    return res.status(500).json({ 
      success: false, 
      error: error.message || 'Internal server error' 
    });
  }
}

