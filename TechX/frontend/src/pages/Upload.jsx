import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Upload as UploadIcon, FileAudio, FileVideo, ArrowLeft, Sparkles } from "lucide-react";
import Navbar from "../components/Navbar";
import { useAuth } from "../contexts/AuthContext.jsx";
import { authAPI } from "../services/api";

const Upload = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [title, setTitle] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type.startsWith('video/')) {
        setFile(droppedFile);
        setError("");
      } else {
        setError("Please upload a video file only");
      }
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type.startsWith('video/')) {
        setFile(selectedFile);
        setError("");
      } else {
        setError("Please upload a video file only");
      }
    }
  };

  const handleSubmit = async () => {
    setError("");
    setSuccess("");
    
    if (!file) {
      setError("Please select a video file");
      return;
    }
    
    if (!title.trim()) {
      setError("Please enter a video title");
      return;
    }

    setUploading(true);
    
    try {
      const formData = new FormData();
      formData.append('video', file);
      formData.append('title', title);
      
      const response = await authAPI.uploadVideo(formData);
      setSuccess("Video uploaded successfully! Redirecting to analysis...");
      setTimeout(() => {
        navigate(`/analysis?videoId=${response.data.video.id}`);
      }, 2000);
    } catch (err) {
      setError("Failed to upload video. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const canSubmit = file || text.trim().length > 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-8">
        <div className="max-w-2xl mx-auto">
          {/* Back Button */}
          <Button 
            variant="ghost" 
            onClick={() => navigate("/dashboard")}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Upload Teaching Content</h1>
            <p className="text-muted-foreground">
              Upload a file or paste text to analyze your teaching effectiveness
            </p>
          </div>

          {/* Video Title Input */}
          <div className="mb-6">
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}
            {success && (
              <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
                {success}
              </div>
            )}
            <label htmlFor="title" className="block text-sm font-medium mb-2">
              Video Title
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a title for your video"
              className="w-full px-3 py-2 border border-input bg-background text-sm"
              required
            />
          </div>

          {/* File Upload Area */}
          <div className="border-2 border-dashed rounded-lg p-8 text-center mb-6">
            <div className="flex flex-col items-center">
              {file ? (
                <div className="flex items-center gap-2">
                  <FileVideo className="w-8 h-8 text-primary" />
                  <span className="font-medium">{file.name}</span>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={(e) => { e.stopPropagation(); setFile(null); }}
                    className="text-destructive hover:text-destructive"
                  >
                    Remove
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <UploadIcon className="w-12 h-12 text-muted-foreground mb-4" />
                  <p className="text-lg font-medium mb-2">
                    Drag and drop your video here
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">
                    Supports video files (MP4, AVI, MOV, etc.)
                  </p>
                  <input
                    type="file"
                    onChange={handleFileChange}
                    accept="video/*"
                    className="hidden"
                    id="file-upload"
                  />
                  <Button asChild>
                    <label htmlFor="file-upload" className="cursor-pointer">
                      Browse Files
                    </label>
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-border"></div>
            <span className="text-sm text-muted-foreground">OR</span>
            <div className="flex-1 h-px bg-border"></div>
          </div>

          {/* Text Input */}
          <div className="mb-6">
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your lecture transcript, lesson notes, or explanation here..."
              className="min-h-[180px] w-full text-base"
            />
          </div>

          {/* Submit Button */}
          <Button 
            type="submit" 
            className="w-full gradient-primary border-0" 
            disabled={!canSubmit || uploading}
            onClick={handleSubmit}
          >
            {uploading ? "Uploading..." : success ? "Video Uploaded! Analyzing..." : "Analyze Content"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Upload;
