import React, { useEffect, useRef } from 'react';
import * as faceapi from '@vladmandic/face-api';

const App = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Chargement des modèles depuis un CDN
  const loadModels = async () => {
  const MODEL_URL = 'https://justadudewhohacks.github.io/face-api.js-models/';

    try {
        await faceapi.nets.tinyFaceDetector.loadFromUri('/models/tiny_face_detector'); // les fichiers doivent être dans public/models/
        await faceapi.nets.faceLandmark68Net.loadFromUri('/models/face_landmark_68');
        await faceapi.nets.faceRecognitionNet.loadFromUri('/models/face_recognition');
      console.log("✅ Models loaded");
      startVideo();
    } catch (err) {
      console.error("Erreur de chargement des modèles:", err);
    }
  };

  const startVideo = () => {
    navigator.mediaDevices.getUserMedia({ video: {} })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch((err) => console.error("Erreur caméra:", err));
  };

  useEffect(() => {
    console.log(faceapi)
  const f = async () => {
    await loadModels();
  }
  f()
  }, []);

  const handleVideoOnPlay = () => {
    setInterval(async () => {
      if (!videoRef.current || !canvasRef.current) return;

      const detections = await faceapi.detectAllFaces(
        videoRef.current,
        new faceapi.TinyFaceDetectorOptions()
      );

      const canvas = canvasRef.current;
      const displaySize = {
        width: videoRef.current.videoWidth,
        height: videoRef.current.videoHeight,
      };
      faceapi.matchDimensions(canvas, displaySize);

      const resizedDetections = faceapi.resizeResults(detections, displaySize);
      canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
      faceapi.draw.drawDetections(canvas, resizedDetections);
    }, 100);
  };

  return (
    <div style={{ position: 'relative', width: '720px' }}>
      <video
        ref={videoRef}
        autoPlay
        muted
        onPlay={handleVideoOnPlay}
        width="720"
        height="560"
        style={{ position: 'absolute' }}
      />
      <canvas
        ref={canvasRef}
        width="720"
        height="560"
        style={{ position: 'absolute' }}
      />
    </div>
  );
};

export default App;
