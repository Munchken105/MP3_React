import { useRef, useState } from "react";

export default function useAudioPlayer() {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);

    async function togglePlay() {
        const audio = audioRef.current;

        if (!audio) return;

        if (audio.paused) {
            try {
                await audio.play();
            } catch (e) {
                console.error("Could not play audio:", e);
            }
        } else {
                audio.pause();
        }
    }
    return {
        audioRef,
        isPlaying,
        togglePlay,
        setIsPlaying,
    };
}