
import React from 'react';

interface ImageSlotProps {
  image: string | null;
  label: string;
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClear: () => void;
}

const ImageSlot: React.FC<ImageSlotProps> = ({ image, label, onUpload, onClear }) => {
  return (
    <div className="relative group">
      <div className={`w-full aspect-square rounded-2xl border-2 border-dashed transition-all duration-300 overflow-hidden flex flex-col items-center justify-center ${image ? 'border-pink-300' : 'border-gray-200 hover:border-pink-300 bg-white'}`}>
        {image ? (
          <div className="relative w-full h-full">
            <img src={image} alt="Uploaded preview" className="w-full h-full object-cover" />
            <button
              onClick={onClear}
              className="absolute top-2 right-2 p-1 bg-white/90 text-red-500 rounded-full shadow-sm hover:bg-red-50 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        ) : (
          <label className="cursor-pointer flex flex-col items-center p-4 text-center">
            <div className="w-12 h-12 bg-pink-50 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <span className="text-sm font-medium text-gray-600">{label}</span>
            <span className="text-xs text-gray-400 mt-1">Tap to upload</span>
            <input type="file" className="hidden" accept="image/*" onChange={onUpload} />
          </label>
        )}
      </div>
    </div>
  );
};

export default ImageSlot;
