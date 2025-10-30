// getRecommendations.js

const getRecommendations = (
  formData = { selectedPreferences: [], selectedFeatures: [] },
  products
) => {
  const { selectedPreferences, selectedFeatures, selectedRecommendationType } = formData;

  // Se não há critérios selecionados, retorna array vazio
  if (selectedPreferences.length === 0 && selectedFeatures.length === 0) {
    return [];
  }

  // Calcula o score de cada produto baseado nas preferências e features
  const productsWithScore = products.map(product => {
    let score = 0;

    // Conta matches de preferências
    selectedPreferences.forEach(preference => {
      if (product.preferences.includes(preference)) {
        score += 1;
      }
    });

    // Conta matches de features
    selectedFeatures.forEach(feature => {
      if (product.features.includes(feature)) {
        score += 1;
      }
    });

    return {
      ...product,
      score
    };
  });

  // Filtra apenas produtos com score > 0
  const matchedProducts = productsWithScore.filter(product => product.score > 0);

  // Se não há matches, retorna array vazio
  if (matchedProducts.length === 0) {
    return [];
  }

  // Se é SingleProduct, retorna apenas o último produto com maior score
  if (selectedRecommendationType === 'SingleProduct') {
    // Ordena por score (maior primeiro) e mantém a ordem original em caso de empate
    const sorted = matchedProducts.sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      // Mantém ordem original (último no array é o mantido)
      return 0;
    });
    return [sorted[0]];
  }

  // Se é MultipleProducts, retorna todos os produtos com score > 0
  return matchedProducts;
};

export default { getRecommendations };
