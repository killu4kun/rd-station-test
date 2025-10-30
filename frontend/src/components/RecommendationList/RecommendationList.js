import React from 'react';

function RecommendationList({ recommendations }) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-gray-800">Recomendações</h2>

      {recommendations.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <svg
            className="mx-auto h-12 w-12 text-gray-400 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <p>Nenhuma recomendação encontrada.</p>
          <p className="text-sm mt-2">Selecione suas preferências e funcionalidades acima.</p>
        </div>
      )}

      {recommendations.length > 0 && (
        <div className="space-y-4">
          {recommendations.map((recommendation, index) => (
            <div
              key={recommendation.id || index}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">
                  {recommendation.name}
                </h3>
                {recommendation.score && (
                  <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                    Score: {recommendation.score}
                  </span>
                )}
              </div>
              {recommendation.category && (
                <span className="inline-block bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded mb-3">
                  {recommendation.category}
                </span>
              )}
              {recommendation.preferences && recommendation.preferences.length > 0 && (
                <div className="mt-3">
                  <h4 className="text-sm font-semibold text-gray-700 mb-1">
                    Preferências:
                  </h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {recommendation.preferences.slice(0, 2).map((pref, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-blue-500 mr-2">✓</span>
                        {pref}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {recommendation.features && recommendation.features.length > 0 && (
                <div className="mt-3">
                  <h4 className="text-sm font-semibold text-gray-700 mb-1">
                    Funcionalidades:
                  </h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {recommendation.features.slice(0, 2).map((feat, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RecommendationList;
