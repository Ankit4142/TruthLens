import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";
import axios from "axios";
import FormData from "form-data";

dotenv.config();

const app = express();

app.use(cors());

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 20 * 1024 * 1024,
  },
});

app.post("/api/analyse", upload.single("media"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        status: "failure",
        error: "Please upload an image.",
      });
    }

    if (!req.file.mimetype.startsWith("image/")) {
      return res.status(400).json({
        status: "failure",
        error: "Currently, only image detection is supported.",
      });
    }

    const form = new FormData();

    form.append("media", req.file.buffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });

    form.append("models", "genai");
    form.append("api_user", process.env.SIGHTENGINE_API_USER);
    form.append("api_secret", process.env.SIGHTENGINE_API_SECRET);

    const response = await axios.post(
      "https://api.sightengine.com/1.0/check.json",
      form,
      {
        headers: form.getHeaders(),
        timeout: 60000,
      }
    );

    res.json(response.data);

  } catch (error) {
    console.error(
      "Sightengine Error:",
      error.response?.data || error.message
    );

    res.status(500).json({
      status: "failure",
      error: "Image analysis failed. Please try again.",
    });
  }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`TruthLens Backend running on port ${PORT}`);
});