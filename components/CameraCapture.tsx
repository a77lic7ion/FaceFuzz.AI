import React, { useRef, useState, useEffect } from 'react';
import { Camera, X, RefreshCw } from 'lucide-react';
import { Button } from './UiComponents';

interface CameraCaptureProps {
  onCapture: (imgData: string) => void;
  onClose: () => void;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string>('');
  const [streaming, setStreaming] = useState(false);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 1280 } } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setStreaming(true);
      }
    } catch (err) {
      setError('Unable to access camera. Please allow permissions.');
      console.error(err);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      setStreaming(false);
    }
  };

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      // Set canvas dimensions to match video
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const context = canvas.getContext('2d');
      if (context) {
        // Mirror the image if it's a selfie camera for intuitive capture
        context.translate(canvas.width, 0);
        context.scale(-1, 1);
        context.drawImage(video, 0, 0);
        
        const dataUrl = canvas.toDataURL('image/png');
        // Stop stream before returning
        stopCamera();
        onCapture(dataUrl);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center">
      <div className="relative w-full h-full max-w-md flex flex-col">
        {error ? (
          <div className="flex-1 flex items-center justify-center p-6 text-center">
            <p className="text-red-400">{error}</p>
          </div>
        ) : (
          <div className="flex-1 relative bg-black overflow-hidden">
            <video 
              ref={videoRef} 
              className="absolute inset-0 w-full h-full object-cover transform -scale-x-100" 
              playsInline 
              muted
            />
            <canvas ref={canvasRef} className="hidden" />
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 to-transparent flex items-center justify-between">
          <button onClick={onClose} className="p-4 rounded-full bg-slate-800/50 text-white backdrop-blur">
            <X size={24} />
          </button>
          
          <button 
            onClick={takePhoto}
            className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center relative group"
          >
            <div className="w-16 h-16 bg-white rounded-full transition-transform group-active:scale-90" />
          </button>

          <button onClick={() => { stopCamera(); startCamera(); }} className="p-4 rounded-full bg-slate-800/50 text-white backdrop-blur">
            <RefreshCw size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CameraCapture;
