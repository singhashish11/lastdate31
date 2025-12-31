import { useState, useEffect, useRef } from "react";
import "./App.css";

import photo1 from "./assets/photo1.jpg";
import photo2 from "./assets/photo2.jpg";
import photo3 from "./assets/photo3.jpg";
import photo4 from "./assets/photo4.jpg";
import photo5 from "./assets/photo5.jpg";
import photo6 from "./assets/photo6.jpg";

import song from "./assets/song.mp3";

const photos = [photo1, photo2, photo3, photo4, photo5, photo6];

const messages = [
  "Thank you for being my safe place 💖",
  "Thank you for always believing in me 🌸",
  "Thank you for your smile that fixes everything 😊",
  "Thank you for staying with me in hard times 🤍",
  "Thank you for loving me the way you do 💕",
  "Thank you for every late-night talk 🌙",
  "Thank you for understanding me without words ✨",
  "Thank you for making my life beautiful 🌷",
  "Thank you for choosing me every day 💞",
  "Thank you for everything, Mishti ❤️"
];

// ============ Typing ============
function TypingText({ text, onComplete }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let cancelled = false;
    const chars = Array.from(text);
    setDisplayed("");

    function typeChar(index) {
      if (cancelled) return;
      if (index < chars.length) {
        setDisplayed((p) => p + chars[index]);
        setTimeout(() => typeChar(index + 1), 50);
      } else {
        onComplete && onComplete();
      }
    }

    typeChar(0);
    return () => (cancelled = true);
  }, [text]);

  return <p className="typing">{displayed}</p>;
}

// ============ App ============
export default function App() {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [showNext, setShowNext] = useState(false);
  const [playing, setPlaying] = useState(false);

  const audioRef = useRef(null);

  // message switching
  useEffect(() => {
    if (showNext) {
      const timeout = setTimeout(() => {
        if (currentMessageIndex < messages.length - 1) {
          setCurrentMessageIndex((p) => p + 1);
        }
        setShowNext(false);
      }, 1500);
      return () => clearTimeout(timeout);
    }
  }, [showNext, currentMessageIndex]);

  // play / pause music
  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.volume = 0.5;
      audioRef.current.play();
    }
    setPlaying(!playing);
  };

  return (
    <div className="container" onClick={() => !playing && toggleMusic()}>
      {/* Background Music */}
      <audio ref={audioRef} src={song} loop />

      {/* Background shapes */}
      <div className="background-shapes">
        <div className="shape shape1"></div>
        <div className="shape shape2"></div>
        <div className="shape shape3"></div>
        <div className="shape shape4"></div>
      </div>

      <div className="content">
        <h1 className="constant-title">THANK YOU, MISHTI ❤️</h1>
        <h2 className="year-title">
          2025 ends — I am thankful for all these ✨
        </h2>

        <TypingText
          text={messages[currentMessageIndex]}
          onComplete={() => setShowNext(true)}
        />

        <div className="photo-carousel">
          {photos.map((img, idx) => (
            <div key={idx} className="photo-slide">
              <img src={img} alt={`memory-${idx}`} />
            </div>
          ))}
        </div>

        {/* Music Button */}
        <button className="music-btn" onClick={toggleMusic}>
          {playing ? "⏸ Pause Music" : "▶ Play Music"}
        </button>
      </div>
    </div>
  );
}
