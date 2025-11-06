import { getServerSession } from "next-auth/next";
import { authOptions } from "../../lib/auth-config";
import formidable from "formidable";
import fs from "fs";

export const config = {
  api: {
    bodyParser: false,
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

    const form = formidable({ multiples: true, maxFileSize: 10 * 1024 * 1024 });
    const { fields, files } = await new Promise((resolve, reject) => {
      form.parse(req, (err, fields, files) => {
        if (err) reject(err);
        else resolve({ fields, files });
      });
    });

    // Expect arrays: files.files (one or many), fields.types (aligned labels)
    const fileList = Array.isArray(files.files) ? files.files : (files.files ? [files.files] : []);
    const typesRaw = fields.types;
    const types = Array.isArray(typesRaw) ? typesRaw : (typeof typesRaw === 'string' ? [typesRaw] : []);

    if (!fileList.length) {
      return res.status(400).json({ success: false, message: "No files provided" });
    }
    if (types.length !== fileList.length) {
      return res.status(400).json({ success: false, message: "Types count must match files count" });
    }

    const allowedTypes = ["application/pdf", "image/jpeg", "image/png", "image/jpg"];
    const results = [];

    for (let i = 0; i < fileList.length; i++) {
      const f = fileList[i];
      const docType = types[i];
      const mimetype = f.mimetype;
      if (!allowedTypes.includes(mimetype)) {
        return res.status(400).json({ success: false, message: `Invalid file type for ${docType}` });
      }

      const formData = new FormData();
      formData.append("file", new Blob([fs.readFileSync(f.filepath)], { type: mimetype }), f.originalFilename);

      const frappeRes = await fetch(`${FRAPPE_BACKEND_URL}/api/method/upload_file`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          Cookie: `sid=${sid};`,
        },
        body: formData,
      });

      const frappeData = await frappeRes.json();
      if (!frappeRes.ok || frappeData.exc_type) {
        const msg = frappeData.message || frappeData.exception || "Failed to upload file";
        return res.status(500).json({ success: false, message: msg });
      }

      const fileUrl = frappeData.message?.file_url;
      if (!fileUrl) {
        return res.status(500).json({ success: false, message: "File URL not returned from Frappe API" });
      }

      results.push({ type: docType, file_url: fileUrl, file_name: f.originalFilename, file_type: mimetype });
    }

    return res.status(200).json({ success: true, files: results });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: err.message });
  }
}






