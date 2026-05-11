// src/components/MusicPlayer.jsx

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef(null);

  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.15;
    }
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setPlaying(!playing);
  };

  return (
    <>
      <audio ref={audioRef} loop>
        <source src="/audio/stadium-vibe.mp3" type="audio/mpeg" />
      </audio>

      <button
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-[80] flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-lime-400 text-black shadow-[0_0_35px_rgba(163,230,53,0.35)] transition hover:scale-110"
      >
        {playing ? <Pause size={24} /> : <Play size={24} />}
      </button>
    </>
  );
}