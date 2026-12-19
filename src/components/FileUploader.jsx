export default function FileUploader({onUpload}){
    function handleChange(e){
        const file = e.target.files[0];

        if (!file) return;

        if(!file.name.toLowerCase().endsWith(".mp3")){
            alert("Please select a MP3 file");
            return;
        }
        onUpload(file);
    }
    return (
        <div>
            <input 
            type="file"
            accept=".mp3,audio/mpeg"
            onChange={handleChange}
                     />
        </div>
    );
}