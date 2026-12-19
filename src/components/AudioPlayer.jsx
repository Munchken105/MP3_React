import { useState } from 'react';
import useAudioPlayer from '../hooks/useAudioPlayer';

export default function AudioPlayer({ song }) {
    const {
        audioRef,
        isPlaying,
        togglePlay,
        setIsPlaying,
    } = useAudioPlayer();

    if (!song) return <p>No song selected...</p>;
    
    return (
        <div className="audio-player">
            <h2>(song.name)</h2>

            <audio
            key={song.url}
            ref={audioRef}
            src={song.url}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            />
            <button onClick={togglePlay}>\
                {isPlaying ? "Pause" : "Play"}
            </button>
        </div>
    );
}

