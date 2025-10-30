// Form.js

import React, { useState } from 'react';
import { Preferences, Features, RecommendationType } from './Fields';
import { SubmitButton } from './SubmitButton';
import useProducts from '../../hooks/useProducts';
import useForm from '../../hooks/useForm';
import useRecommendations from '../../hooks/useRecommendations';

function Form({ onRecommendationsChange }) {
  const { preferences, features, products } = useProducts();
  const { formData, handleChange } = useForm({
    selectedPreferences: [],
    selectedFeatures: [],
    selectedRecommendationType: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const { getRecommendations } = useRecommendations(products);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setShowSuccess(false);

    // Validações
    if (!formData.selectedRecommendationType) {
      setError('Por favor, selecione o tipo de recomendação.');
      return;
    }

    if (formData.selectedPreferences.length === 0 && formData.selectedFeatures.length === 0) {
      setError('Por favor, selecione pelo menos uma preferência ou funcionalidade.');
      return;
    }

    setIsLoading(true);

    // Simula um pequeno delay para melhorar UX
    setTimeout(() => {
      const dataRecommendations = getRecommendations(formData);
      onRecommendationsChange(dataRecommendations);
      setIsLoading(false);
      setShowSuccess(true);
      
      // Remove mensagem de sucesso após 3 segundos
      setTimeout(() => setShowSuccess(false), 3000);
    }, 300);
  };

  const handleClear = () => {
    handleChange('selectedPreferences', []);
    handleChange('selectedFeatures', []);
    handleChange('selectedRecommendationType', '');
    onRecommendationsChange([]);
    setError('');
    setShowSuccess(false);
  };

  return (
    <form
      className="max-w-md mx-auto p-4 bg-white rounded-lg shadow-md"
      onSubmit={handleSubmit}
    >
      {error && (
        <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      {showSuccess && (
        <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative">
          <span className="block sm:inline">✓ Recomendações atualizadas com sucesso!</span>
        </div>
      )}

      <Preferences
        preferences={preferences}
        onPreferenceChange={(selected) =>
          handleChange('selectedPreferences', selected)
        }
      />
      <Features
        features={features}
        onFeatureChange={(selected) =>
          handleChange('selectedFeatures', selected)
        }
      />
      <RecommendationType
        selectedType={formData.selectedRecommendationType}
        onRecommendationTypeChange={(selected) =>
          handleChange('selectedRecommendationType', selected)
        }
      />
      
      <div className="flex gap-3 mt-6">
        <SubmitButton 
          text={isLoading ? "Processando..." : "Obter recomendação"} 
          disabled={isLoading}
        />
        <button
          type="button"
          onClick={handleClear}
          className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded transition-colors"
        >
          Limpar
        </button>
      </div>
    </form>
  );
}

export default Form;
