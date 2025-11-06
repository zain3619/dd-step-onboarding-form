'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Upload, Download, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

export default function TractExtractor() {
  const [image, setImage] = useState(null);
  const [previewURL, setPreviewURL] = useState(null);
  const [loading, setLoading] = useState(false);
  const [extractedJSON, setExtractedJSON] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.match(/image\/(jpeg|jpg|png)/)) {
      toast.error('Please upload a JPG or PNG image');
      return;
    }

    setImage(file);
    
    // Create preview URL
    const url = URL.createObjectURL(file);
    setPreviewURL(url);
    setExtractedJSON(null); // Clear previous results
  };

  const handleExtract = async () => {
    if (!image) {
      toast.error('Please upload an image first');
      return;
    }

    setLoading(true);
    setExtractedJSON(null);

    try {
      const formData = new FormData();
      formData.append('image', image);

      const response = await fetch('/api/extractTracts', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to extract tracts');
      }

      if (data.success && data.tracts) {
        setExtractedJSON(data.tracts);
        toast.success('Tracts extracted successfully!');
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (error) {
      console.error('Extraction error:', error);
      toast.error(error.message || 'Failed to extract tracts');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadJSON = () => {
    if (!extractedJSON) {
      toast.error('No JSON data to download');
      return;
    }

    try {
      const jsonString = JSON.stringify(extractedJSON, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'tracts.json';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast.success('JSON file downloaded successfully!');
    } catch (error) {
      console.error('Download error:', error);
      toast.error('Failed to download JSON file');
    }
  };

  return (
    <div className="container mx-auto max-w-4xl py-8 px-4">
      <Card className="shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <ImageIcon className="h-6 w-6" />
            Tract Map Extractor
          </CardTitle>
          <CardDescription>
            Upload a tract map image to extract tract information using AI vision
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Image Upload */}
          <div className="space-y-2">
            <Label htmlFor="image-upload">Upload Tract Map Image</Label>
            <Input
              id="image-upload"
              type="file"
              accept="image/jpeg,image/jpg,image/png"
              onChange={handleImageChange}
              className="cursor-pointer"
            />
            <p className="text-sm text-muted-foreground">
              Accepted formats: JPG, PNG
            </p>
          </div>

          {/* Image Preview */}
          {previewURL && (
            <div className="space-y-2">
              <Label>Image Preview</Label>
              <div className="border rounded-lg p-4 bg-gray-50 flex justify-center">
                <img
                  src={previewURL}
                  alt="Tract map preview"
                  className="max-w-full max-h-96 object-contain rounded"
                />
              </div>
            </div>
          )}

          {/* Extract Button */}
          <Button
            onClick={handleExtract}
            disabled={!image || loading}
            className="w-full"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Extracting...
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                Extract Tracts
              </>
            )}
          </Button>

          {/* JSON Results */}
          {extractedJSON && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-lg font-semibold">Extracted Tracts</Label>
                <Button
                  onClick={handleDownloadJSON}
                  variant="outline"
                  size="sm"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download JSON
                </Button>
              </div>
              <div className="border rounded-lg p-4 bg-gray-50 max-h-96 overflow-auto">
                <pre className="text-sm whitespace-pre-wrap break-words">
                  {JSON.stringify(extractedJSON, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

