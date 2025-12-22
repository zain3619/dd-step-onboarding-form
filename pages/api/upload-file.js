import { getServerSession } from "next-auth/next";
import { authOptions } from "../../lib/auth-config";
import formidable from "formidable";
import fs from "fs";

export const config = {
  api: {
    bodyParser: false, // 👈 important: let formidable handle multipart
  },
};

const FRAPPE_BACKEND_URL = process.env.NEXT_PUBLIC_FRAPPE_URL;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  try {
    const session = await getServerSession(req, res, authOptions);
    if (!session) {
      return res.status(401).json({ success: false, message: "Not authenticated" });
    }

    const sid = session.user.sid || session.user.frappeSid;
    if (!sid) {
      return res.status(401).json({ success: false, message: "No Frappe session found" });
    }

    // --- Parse multipart form data with formidable
    const form = formidable({ maxFileSize: 5 * 1024 * 1024 }); // 5 MB limit
    const { files } = await new Promise((resolve, reject) => {
      form.parse(req, (err, fields, files) => {
        if (err) reject(err);
        else resolve({ fields, files });
      });
    });

    const uploaded = files.file;
    if (!uploaded) {
      return res.status(400).json({ success: false, message: "No file provided" });
    }

    // formidable gives us an object (or array) depending on config
    const fileObj = Array.isArray(uploaded) ? uploaded[0] : uploaded;

    // Validate type
    const allowedTypes = ["application/pdf", "image/jpeg", "image/png", "image/jpg"];
    if (!allowedTypes.includes(fileObj.mimetype)) {
      return res.status(400).json({
        success: false,
        message: "Invalid file type. Only PDF, JPG, and PNG files are allowed.",
      });
    }

    // Create FormData for Frappe API
    const formData = new FormData();
    formData.append("file", new Blob([fs.readFileSync(fileObj.filepath)], { type: fileObj.mimetype }), fileObj.originalFilename);

    // Upload to Frappe
    const frappeRes = await fetch(`${FRAPPE_BACKEND_URL}/api/method/upload_file`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        Cookie: `sid=${sid};`,
      },
      body: formData,
    });

    const frappeData = await frappeRes.json();
    
    // Check if session has expired
    if (frappeData.session_expired === 1) {
      return res.status(401).json({
        success: false,
        session_expired: true,
        error: 'Session expired. Please logout and login again.',
      });
    }
    
    if (!frappeRes.ok || frappeData.exc_type) {
      const msg = frappeData.message || frappeData.exception || "Failed to upload file";
      return res.status(500).json({ success: false, message: msg });
    }

    const fileUrl = frappeData.message?.file_url;
    if (!fileUrl) {
      return res.status(500).json({ success: false, message: "File URL not returned from Frappe API" });
    }

    return res.status(200).json({
      success: true,
      data: {
        file_url: fileUrl,
        file_name: fileObj.originalFilename,
        file_type: fileObj.mimetype,
      },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: err.message });
  }
}
