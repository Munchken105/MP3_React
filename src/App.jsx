import { useState, useEffect } from 'react';
import AudioPlayer from './components/AudioPlayer';
import FileUploader from './components/FileUploader';
import './App.css';

function App() {
  const [song, setSong] = useState(null)

  function handleUpload(file){
    const url = URL.createObjectURL(file);

    setSong({
      name: file.name,
      url: url,
    });
  }

  useEffect(() => {
    return () => {
      if (song) URL.revokedObjectURL(song.url);
    };
  }, [song]);

  return (
    <div>
      <h1>MP3 Player</h1>
      
      <FileUploader onUpload={handleUpload} />

      {song && <AudioPlayer key={song.url} song={song} />}
    </div>
  );
}

export default App
