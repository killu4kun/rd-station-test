import React from 'react';
import Checkbox from '../../shared/Checkbox';

function RecommendationType({ onRecommendationTypeChange, selectedType = '' }) {
  return (
    <div className="mb-4">
      <h2 className="text-lg font-bold mb-3 text-gray-800">Tipo de Recomendação</h2>
      <div className="grid grid-cols-2 gap-3">
        <div 
          onClick={() => onRecommendationTypeChange('SingleProduct')}
          className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
            selectedType === 'SingleProduct'
              ? 'border-indigo-500 bg-indigo-50 shadow-md'
              : 'border-gray-200 bg-white hover:border-indigo-300 hover:bg-indigo-50'
          }`}
        >
          <Checkbox
            type="radio"
            name="recommendationType"
            value="SingleProduct"
            checked={selectedType === 'SingleProduct'}
            onChange={() => onRecommendationTypeChange('SingleProduct')}
            className="mr-2"
          />
          <label htmlFor="SingleProduct" className="cursor-pointer font-medium text-gray-800">
            Produto Único
          </label>
        </div>
        <div 
          onClick={() => onRecommendationTypeChange('MultipleProducts')}
          className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
            selectedType === 'MultipleProducts'
              ? 'border-indigo-500 bg-indigo-50 shadow-md'
              : 'border-gray-200 bg-white hover:border-indigo-300 hover:bg-indigo-50'
          }`}
        >
          <Checkbox
            type="radio"
            name="recommendationType"
            value="MultipleProducts"
            checked={selectedType === 'MultipleProducts'}
            onChange={() => onRecommendationTypeChange('MultipleProducts')}
            className="mr-2"
          />
          <label htmlFor="MultipleProducts" className="cursor-pointer font-medium text-gray-800">
            Múltiplos Produtos
          </label>
        </div>
      </div>
    </div>
  );
}

export default RecommendationType;
