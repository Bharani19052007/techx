import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Brain, Sparkles } from "lucide-react";
import Navbar from "../components/Navbar";
import { videoAPI } from "../services/api";

const Analysis = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [videoId, setVideoId] = useState(null);
  const [status, setStatus] = useState('processing');

  useEffect(() => {
    const videoIdParam = searchParams.get('videoId');
    if (videoIdParam) {
      setVideoId(videoIdParam);
      
      // Check video status periodically
      const checkStatus = async () => {
        try {
          const { data } = await videoAPI.getVideo(videoIdParam);
          
          if (data.status === 'completed') {
            setStatus('completed');
            setTimeout(() => {
              navigate(`/results/${videoIdParam}`);
            }, 1000);
          } else if (data.status === 'failed') {
            setStatus('failed');
            setTimeout(() => {
              navigate(`/results/${videoIdParam}`);
            }, 3000);
          }
        } catch (error) {
          console.error('Error checking video status:', error);
        }
      };

      // Check status immediately and then every 3 seconds
      checkStatus();
      const interval = setInterval(checkStatus, 3000);

      return () => clearInterval(interval);
    } else {
      // No video ID, redirect to upload after 2.5 seconds
      const timer = setTimeout(() => {
        navigate("/upload");
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [navigate, searchParams]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="flex items-center justify-center px-4 pt-24 sm:pt-28 min-h-screen">
        <div className="text-center space-y-6">
        {/* Animated Icon */}
        <div className="relative">
          <Brain className={`w-16 h-16 text-primary ${status === 'processing' ? 'animate-pulse' : ''}`} />
          <Sparkles className={`w-8 h-8 text-primary absolute -top-2 -right-2 ${status === 'processing' ? 'animate-spin' : ''}`} />
        </div>
        
        <div className="space-y-2">
          {status === 'processing' && (
            <>
              <h2 className="text-2xl font-bold">Analyzing your video...</h2>
              <p className="text-muted-foreground">Converting video to text and analyzing teaching quality</p>
            </>
          )}
          {status === 'completed' && (
            <>
              <h2 className="text-2xl font-bold text-green-600">Analysis Complete!</h2>
              <p className="text-muted-foreground">Redirecting to results...</p>
            </>
          )}
          {status === 'failed' && (
            <>
              <h2 className="text-2xl font-bold text-red-600">Analysis Failed</h2>
              <p className="text-muted-foreground">There was an error processing your video</p>
            </>
          )}
          {!videoId && (
            <>
              <h2 className="text-2xl font-bold">Redirecting...</h2>
              <p className="text-muted-foreground">No video found, going to upload page...</p>
            </>
          )}
        </div>
        
        {status === 'processing' && (
          <div className="w-64 h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary animate-pulse" style={{ width: "60%" }} />
          </div>
        )}
      </div>
      </div>
    </div>
  );
};

export default Analysis;
