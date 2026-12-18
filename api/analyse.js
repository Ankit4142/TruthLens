import FormData from "form-data";
import fetch from "node-fetch";
import { IncomingForm } from "formidable";
import { readFileSync } from "fs";

export const config = {
  api: {
    bodyParser: false,
  },
};

const API_USER   = process.env.SIGHTENGINE_API_USER;
const API_SECRET = process.env.SIGHTENGINE_API_SECRET;

function parseForm(req) {
  return new Promise((resolve, reject) => {
    const form = new IncomingForm({
      maxFileSize: 50 * 1024 * 1024,
      keepExtensions: true,
    });
    form.parse(req, (err, fields, files) => {
      if (err) reject(err);
      else resolve({ fields, files });
    });
  });
}

export default async function handler(req, res) {
  // CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ status: "failure", error: { message: "Method not allowed." } });
  }

  if (!API_USER || !API_SECRET) {
    return res.status(500).json({ status: "failure", error: { message: "API credentials not configured." } });
  }

  try {
    const { files } = await parseForm(req);

    const mediaFile = files.media?.[0] || files.media;
    if (!mediaFile) {
      return res.status(400).json({ status: "failure", error: { message: "No file uploaded." } });
    }

    const filePath     = mediaFile.filepath;
    const mimeType     = mediaFile.mimetype || "application/octet-stream";
    const originalName = mediaFile.originalFilename || "upload";
    const isVideo      = mimeType.startsWith("video/");

    const fileBuffer = readFileSync(filePath);

    const form = new FormData();
    form.append("media", fileBuffer, {
      filename: originalName,
      contentType: mimeType,
    });
    form.append("models", "genai,type");
    form.append("api_user", API_USER);
    form.append("api_secret", API_SECRET);

    const endpoint = isVideo
      ? "https://api.sightengine.com/1.0/video/check-sync.json"
      : "https://api.sightengine.com/1.0/check.json";

    const sightRes = await fetch(endpoint, {
      method: "POST",
      body: form,
      headers: form.getHeaders(),
    });

    const data = await sightRes.json();
    return res.status(200).json(data);

  } catch (err) {
    console.error("Sightengine error:", err);
    return res.status(500).json({
      status: "failure",
      error: { message: "Failed to contact Sightengine API: " + err.message },
    });
  }
}
