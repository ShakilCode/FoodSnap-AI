import { useState, useRef } from "react";
import axios from "axios";

const UploadForm = ({ setResult, setLoading }) => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef();

  const handleFile = (selected) => {
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleChange = (e) => handleFile(e.target.files[0]);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped && dropped.type.startsWith("image/")) handleFile(dropped);
  };

  const handleUpload = async () => {
    if (!file) return alert("Please upload an image first.");
    const formData = new FormData();
    formData.append("image", file);
    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/predict", formData);
      setResult(res.data);
    } catch {
      alert("Backend error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = () => {
    setFile(null);
    setPreview(null);
    setResult && setResult(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Square Upload Area */}
      <div
        className={`relative w-full aspect-square cursor-pointer transition-all duration-200 ${
          dragging ? "bg-emerald-50 border-emerald-400" : "bg-gray-50"
        } border-b border-gray-100`}
        onClick={() => !preview && inputRef.current.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        {preview ? (
          <>
            <img
              src={preview}
              alt="Food preview"
              className="w-full h-full object-cover"
            />
            {/* Remove button */}
            <button
              onClick={(e) => { e.stopPropagation(); handleRemove(); }}
              className="absolute top-3 right-3 w-8 h-8 bg-black bg-opacity-50 hover:bg-opacity-75 text-white rounded-full flex items-center justify-center text-sm transition"
            >
              ✕
            </button>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center text-3xl">
              📷
            </div>
            <div>
              <p className="text-gray-700 font-semibold text-sm">Drop your food photo here</p>
              <p className="text-gray-400 text-xs mt-1">or click to browse</p>
            </div>
            <p className="text-gray-300 text-xs">JPG, PNG, WEBP supported</p>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleChange}
          className="hidden"
        />
      </div>

      {/* Bottom Actions */}
      <div className="p-4 flex items-center gap-3">
        {!preview ? (
          <button
            onClick={() => inputRef.current.click()}
            className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50 transition"
          >
            Browse Files
          </button>
        ) : (
          <button
            onClick={() => inputRef.current.click()}
            className="py-2.5 px-4 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50 transition"
          >
            Change
          </button>
        )}
        <button
          onClick={handleUpload}
          disabled={!file}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition ${
            file
              ? "bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm"
              : "bg-gray-100 text-gray-300 cursor-not-allowed"
          }`}
        >
          Analyze Food →
        </button>
      </div>
    </div>
  );
};

export default UploadForm;