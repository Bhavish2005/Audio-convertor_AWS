import { useState, useRef, ChangeEvent } from 'react';
import { Upload, Music, Download, FileAudio, CheckCircle, Loader2 } from 'lucide-react';

const SUPPORTED_FORMATS = ['mp3', 'wav', 'ogg', 'aac', 'm4a', 'flac', 'wma', 'opus'];

function AudioConverter() {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string>('');
  const [selectedFormat, setSelectedFormat] = useState<string>('mp3');
  const [converting, setConverting] = useState(false);
  const [converted, setConverted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [downloadUrl, setDownloadUrl] = useState("");


  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('audio/')) {
      setAudioFile(file);
      setAudioUrl(URL.createObjectURL(file));
      setConverted(false);
    }
  };
  const sendToBackend = async () => {
  if (!audioFile) return;

  const formData = new FormData();
  formData.append("file", audioFile);
  formData.append("contentType", audioFile.type);
  formData.append("target-format", selectedFormat);

  const response = await fetch("http://13.60.10.200:8080/upload", {
    method: "POST",
    body: formData,
  });

  return await response.json();
};



  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('audio/')) {
      setAudioFile(file);
      setAudioUrl(URL.createObjectURL(file));
      setConverted(false);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleConvert = async () => {
  setConverting(true);

  try {
    const result = await sendToBackend();

    if (result.status === "completed") {
      setConverted(true);
      setDownloadUrl(result.downloadUrl);
    } else {
      alert("Conversion failed or not completed");
    }
  } catch (error) {
    alert("Error communicating with backend");
  }

  setConverting(false);
  };


  const getFileExtension = (filename: string) => {
    return filename.split('.').pop()?.toLowerCase() || '';
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 animate-scaleIn">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Upload Your Audio File</h2>
          <p className="text-slate-600">Support for all major audio formats</p>
        </div>

        {!audioFile ? (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-300 rounded-xl p-12 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all duration-300 group"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-6 rounded-full group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Upload className="w-10 h-10 text-white" />
              </div>
              <div>
                <p className="text-lg font-semibold text-slate-700 mb-1">
                  Drop your audio file here
                </p>
                <p className="text-sm text-slate-500">
                  or click to browse (MP3, WAV, OGG, AAC, M4A, FLAC, WMA, OPUS)
                </p>
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        ) : (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <FileAudio className="w-8 h-8 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-800 mb-1">{audioFile.name}</h3>
                  <p className="text-sm text-slate-600">
                    Size: {(audioFile.size / 1024 / 1024).toFixed(2)} MB • Format:{' '}
                    {getFileExtension(audioFile.name).toUpperCase()}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-sm font-medium text-slate-700 mb-3">Audio Preview:</p>
                <audio
                  src={audioUrl}
                  controls
                  className="w-full rounded-lg shadow-sm"
                  style={{ height: '54px' }}
                />
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Convert to:
              </label>
              <div className="grid grid-cols-4 gap-3">
                {SUPPORTED_FORMATS.map((format) => (
                  <button
                    key={format}
                    onClick={() => setSelectedFormat(format)}
                    className={`py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                      selectedFormat === format
                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg scale-105'
                        : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
                    }`}
                  >
                    {format.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleConvert}
                disabled={converting}
                className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-4 rounded-xl font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {converting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Converting...
                  </>
                ) : converted ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Converted!
                  </>
                ) : (
                  'Convert Audio'
                )}
              </button>

              {converted && downloadUrl && (
                    <a
                      href={downloadUrl}
                      download
                      className="bg-green-500 text-white px-6 py-4 rounded-xl font-semibold hover:bg-green-600 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2 animate-scaleIn"
                    >
                      <Download className="w-5 h-5" />
                      Download
                    </a>
                  )}


              <button
                onClick={() => {
                  setAudioFile(null);
                  setAudioUrl('');
                  setConverted(false);
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                className="bg-slate-200 text-slate-700 px-6 py-4 rounded-xl font-semibold hover:bg-slate-300 transition-all duration-300"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
          <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
            <Music className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="font-semibold text-slate-800 mb-2">Universal Support</h3>
          <p className="text-sm text-slate-600">
            Convert between all major audio formats including MP3, WAV, FLAC, and more
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
          <div className="bg-cyan-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
            <CheckCircle className="w-6 h-6 text-cyan-600" />
          </div>
          <h3 className="font-semibold text-slate-800 mb-2">High Quality</h3>
          <p className="text-sm text-slate-600">
            Maintain audio quality with advanced conversion algorithms
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
          <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
            <Download className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="font-semibold text-slate-800 mb-2">Fast Processing</h3>
          <p className="text-sm text-slate-600">
            Cloud-powered conversion for instant results
          </p>
        </div>
      </div>
    </div>
  );
}

export default AudioConverter;
