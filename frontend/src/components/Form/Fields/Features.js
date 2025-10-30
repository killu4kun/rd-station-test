import React, { useState } from 'react';
import Checkbox from '../../shared/Checkbox';

function Features({ features, selectedFeatures = [], onFeatureChange }) {
  const [currentFeatures, setCurrentFeatures] = useState(selectedFeatures)

  const handleFeatureChange = (feature) => {
    const updatedFeatures = currentFeatures.includes(feature)
      ? currentFeatures.filter((pref) => pref !== feature)
      : [...currentFeatures, feature];

    setCurrentFeatures(updatedFeatures);
    onFeatureChange(updatedFeatures);
  };

  return (
    <div className="mb-4">
      <h2 className="text-lg font-bold mb-3 text-gray-800">Funcionalidades</h2>
      <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className={`p-2 rounded-lg transition-colors cursor-pointer ${
              currentFeatures.includes(feature)
                ? 'bg-green-50 border-2 border-green-500'
                : 'bg-gray-50 border-2 border-transparent hover:bg-green-50'
            }`}
            onClick={() => handleFeatureChange(feature)}
          >
            <Checkbox
              value={feature}
              checked={currentFeatures.includes(feature)}
              onChange={() => handleFeatureChange(feature)}
              className="text-green-500"
            >
              {feature}
            </Checkbox>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Features;
