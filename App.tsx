
import React, { useState } from 'react';
import ImageSlot from './components/ImageSlot';
import { geminiService } from './services/geminiService';
import { CollageStatus } from './types';

const App: React.FC = () => {
  const [image1, setImage1] = useState<{ url: string; base64: string; mimeType: string } | null>(null);
  const [image2, setImage2] = useState<{ url: string; base64: string; mimeType: string } | null>(null);
  const [name1, setName1] = useState('');
  const [name2, setName2] = useState('');
  const [notes, setNotes] = useState('');
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [status, setStatus] = useState<CollageStatus>(CollageStatus.IDLE);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = (index: 1 | 2) => async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      const data = {
        url: URL.createObjectURL(file),
        base64: base64String,
        mimeType: file.type
      };
      if (index === 1) setImage1(data);
      else setImage2(data);
    };
    reader.readAsDataURL(file);
  };

  const handleCreateCollage = async () => {
    if (!image1 || !image2) return;
    if (!name1.trim() || !name2.trim()) {
      setError("Please enter names for both partners.");
      return;
    }

    setStatus(CollageStatus.GENERATING);
    setError(null);

    try {
      const result = await geminiService.createLovelyCollage(
        [
          { base64: image1.base64, mimeType: image1.mimeType },
          { base64: image2.base64, mimeType: image2.mimeType }
        ],
        name1,
        name2,
        notes
      );
      setResultImage(result);
      setStatus(CollageStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to generate your romantic collage. Please try again.");
      setStatus(CollageStatus.ERROR);
    }
  };

  const reset = () => {
    setImage1(null);
    setImage2(null);
    setName1('');
    setName2('');
    setNotes('');
    setResultImage(null);
    setStatus(CollageStatus.IDLE);
    setError(null);
  };

  const isFormValid = image1 && image2 && name1.trim() && name2.trim();

  return (
    <div className="min-h-screen bg-[#fffafa] pb-20 selection:bg-rose-200">
      {/* Header */}
      <header className="px-6 py-12 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 opacity-10 pointer-events-none">
           <svg width="400" height="400" viewBox="0 0 24 24" fill="currentColor" className="text-rose-300">
             <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
           </svg>
        </div>
        <h1 className="text-4xl md:text-6xl font-serif text-rose-900 mb-4 tracking-tight drop-shadow-sm">Eternal Love Collage</h1>
        <p className="text-rose-700/60 font-medium max-w-lg mx-auto italic text-lg">
          Personalize your story with names and a special message.
        </p>
      </header>

      <main className="max-w-4xl mx-auto px-6 space-y-10 relative z-10">
        {/* Upload Section */}
        {status !== CollageStatus.SUCCESS && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div>
                  <label className="block text-rose-800 font-medium mb-2 text-sm uppercase tracking-wider">Partner 1</label>
                  <input
                    type="text"
                    placeholder="Enter her/his name"
                    value={name1}
                    onChange={(e) => setName1(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-rose-100 focus:border-rose-300 focus:outline-none bg-white text-rose-900 placeholder-rose-200 transition-colors shadow-sm"
                  />
                </div>
                <ImageSlot
                  label="Photo of Partner 1"
                  image={image1?.url || null}
                  onUpload={handleFileUpload(1)}
                  onClear={() => setImage1(null)}
                />
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-rose-800 font-medium mb-2 text-sm uppercase tracking-wider">Partner 2</label>
                  <input
                    type="text"
                    placeholder="Enter her/his name"
                    value={name2}
                    onChange={(e) => setName2(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-rose-100 focus:border-rose-300 focus:outline-none bg-white text-rose-900 placeholder-rose-200 transition-colors shadow-sm"
                  />
                </div>
                <ImageSlot
                  label="Photo of Partner 2"
                  image={image2?.url || null}
                  onUpload={handleFileUpload(2)}
                  onClear={() => setImage2(null)}
                />
              </div>
            </div>

            {/* Custom Notes Section */}
            <div className="max-w-2xl mx-auto w-full bg-white p-6 rounded-2xl border-2 border-rose-100 shadow-sm space-y-3">
              <label className="block text-rose-800 font-semibold text-lg">Your Love Note</label>
              <textarea
                placeholder="Add special notes, like your anniversary date or a favorite quote..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full h-24 px-4 py-3 rounded-xl border border-rose-50 bg-rose-50/30 focus:bg-white focus:outline-none focus:border-rose-200 text-rose-900 placeholder-rose-300 transition-all resize-none"
              />
            </div>
          </>
        )}

        {/* Action Button */}
        {status !== CollageStatus.SUCCESS && (
          <div className="flex flex-col items-center">
            <button
              onClick={handleCreateCollage}
              disabled={!isFormValid || status === CollageStatus.GENERATING}
              className={`px-12 py-5 rounded-full font-bold text-xl shadow-2xl transition-all transform active:scale-95 flex items-center gap-3 ${
                !isFormValid || status === CollageStatus.GENERATING
                  ? 'bg-rose-100 text-rose-300 cursor-not-allowed shadow-none'
                  : 'bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:shadow-rose-300/60 hover:-translate-y-1'
              }`}
            >
              {status === CollageStatus.GENERATING ? (
                <>
                  <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Weaving Your Story...</span>
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                  <span>Create Romantic Collage</span>
                </>
              )}
            </button>
            {error && <p className="mt-4 text-rose-600 text-sm font-semibold bg-