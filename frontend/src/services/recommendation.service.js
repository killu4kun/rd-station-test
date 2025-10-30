// getRecommendations.js

  const getRecommendations = (
  formData = { selectedPreferences: [], selectedFeatures: [] },
  products
) => {
  const { selectedPreferences, selectedFeatures, selectedRecommendationType } = formData;

  // Se não há critérios selecionados, retorna array vazio
  if ((!selectedPreferences || selectedPreferences.length === 0) && (!selectedFeatures || selectedFeatures.length === 0)) {
    return [];
  }

  // Garante que arrays existam
  const prefs = selectedPreferences || [];
  const features = selectedFeatures || [];

  // Calcula o score de cada produto baseado nas preferências e features
  const productsWithScore = products.map(product => {
    let score = 0;

    // Conta matches de preferências
    prefs.forEach(preference => {
      if (product.preferences.includes(preference)) {
        score += 1;
      }
    });

    // Conta matches de features
    features.forEach(feature => {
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
    // Ordena por score (maior primeiro) 
    const sorted = matchedProducts.sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      // Em caso de empate, retorna o último do array original (ordem inversa pelo índice)
      return b.id - a.id;
    });
    return [sorted[0]];
  }

  // Se é MultipleProducts, retorna todos os produtos com score > 0
  return matchedProducts;
};

const recommendationService = { getRecommendations };
export default recommendationService;
