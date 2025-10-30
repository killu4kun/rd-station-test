import React from 'react';

function SubmitButton({ text, disabled = false }) {
  return (
    <button 
      type="submit" 
      disabled={disabled}
      className={`font-bold py-2 px-4 rounded transition-colors ${
        disabled 
          ? 'bg-blue-300 cursor-not-allowed text-white' 
          : 'bg-blue-500 hover:bg-blue-700 text-white'
      }`}
    >
      {text}
    </button>
  );
}

export default SubmitButton;
