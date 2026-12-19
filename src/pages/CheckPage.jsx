import { useState, useRef, useCallback } from "react";
import ResultCard from "../components/ResultCard";
import { MAX_FILE_SIZE, clamp } from "../utils/helpers";

const BACKEND_URL = "https://truthlens-backend-e6f1.onrender.com/api/analyse";

export default function CheckPage() {
  const [file, setFile]       = useState(null);
  const [preview, setPreview] = useState(null);
  const [isDrag, setIsDrag]   = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult]   = useState(null);
  const [error, setError]     = useState(null);
  const inputRef = useRef();

  const handleFile = (f) => {
    setResult(null);
    setError(null);
    if (!f) return;
    if (f.size > MAX_FILE_SIZE) {
      setError("File size exceeds 50MB limit. Please choose a smaller file.");
      return;
    }
    const allowed = ["image/", "video/"];
    if (!allowed.some((t) => f.type.startsWith(t))) {
      setError("Unsupported file type. Please upload an image or video file.");
      return;
    }
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setIsDrag(false);
    handleFile(e.dataTransfer.files[0]);
  }, []);

  const removeFile = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const analyse = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("media", file);

      const res = await fetch(BACKEND_URL, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData?.error?.message || `Server error: ${res.status}`);
      }

      const data = await res.json();

      if (data.status === "failure") {
        setError(data.error?.message || "Sightengine analysis failed. Please try again.");
        return;
      }

      let aiProb =
        data.type?.ai_generated ??
        data.genai              ??
        data.ai_generated       ??
        0;

      const metrics = [];
      if (data.type?.ai_generated !== undefined) metrics.push({ label: "AI Generated",  value: data.type.ai_generated });
      if (data.type?.photo        !== undefined) metrics.push({ label: "Real Photo",     value: data.type.photo });
      if (data.type?.illustration !== undefined) metrics.push({ label: "Illustration",   value: data.type.illustration });
      if (data.type?.deepfake     !== undefined) metrics.push({ label: "Deepfake",       value: data.type.deepfake });

      const score = clamp(Math.round(aiProb * 10), 1, 10);

      setResult({
        score,
        aiProb,
        metrics,
        raw: data,
        isImage: file.type.startsWith("image/"),
      });

    } catch (e) {
      console.error(e);
      setError("Analysis failed: " + (e.message || "Unknown error. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="check-page">
      <div className="page-label">// AI Detection Engine</div>
      <h1 className="page-title">Analyse Your<br />Media</h1>
      <p className="page-sub">
        Drop an image or video below. We'll scan it using the Sightengine
        GenAI detection model and score it from 1 (real) to 10 (AI-generated).
      </p>

      {!file ? (
        <div
          className={`upload-zone ${isDrag ? "drag-over" : ""}`}
          onClick={() => inputRef.current.click()}
          onDragOver={(e) => { e.preventDefault(); setIsDrag(true); }}
          onDragLeave={() => setIsDrag(false)}
          onDrop={onDrop}
        >
          <div className="upload-icon">⬆</div>
          <div className="upload-title">Drop file or click to browse</div>
          <div className="upload-hint">
            Images: JPG, PNG, WEBP, GIF, BMP<br />
            Videos: MP4, MOV, AVI, MKV, WEBM
          </div>
          <span className="upload-limit">⚠ Max file size: 50 MB</span>
          <input
            ref={inputRef}
            type="file"
            className="hidden-input"
            accept="image/*,video/*"
            onChange={(e) => handleFile(e.target.files[0])}
          />
        </div>
      ) : (
        <div className="preview-wrap">
          <div className="preview-header">
            <div>
              <div className="preview-filename">{file.name}</div>
              <div className="preview-size">{(file.size / 1024 / 1024).toFixed(2)} MB</div>
            </div>
            <button className="preview-remove" onClick={removeFile}>Remove ✕</button>
          </div>
          <div className="preview-media">
            {file.type.startsWith("image/")
              ? <img src={preview} alt="preview" />
              : <video src={preview} controls />
            }
          </div>
        </div>
      )}

      {file && (
        <button className="analyze-btn" onClick={analyse} disabled={loading}>
          {loading
            ? <span>Analysing<span className="loading-dots" /></span>
            : "→ Run AI Detection Analysis"
          }
        </button>
      )}

      {error && <div className="error-box">⚠ {error}</div>}
      {result && <ResultCard result={result} />}
    </div>
  );
}
