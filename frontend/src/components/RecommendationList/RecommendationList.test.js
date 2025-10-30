import React from 'react';
import { render, screen } from '@testing-library/react';
import RecommendationList from './RecommendationList';

describe('RecommendationList', () => {
  test('renderiza mensagem quando não há recomendações', () => {
    render(<RecommendationList recommendations={[]} />);

    expect(screen.getByText(/Nenhuma recomendação encontrada/i)).toBeInTheDocument();
    expect(screen.getByText(/Selecione suas preferências e funcionalidades acima/i)).toBeInTheDocument();
  });

  test('renderiza lista de recomendações', () => {
    const recommendations = [
      {
        id: 1,
        name: 'RD Station CRM',
        category: 'Vendas',
        score: 4,
        preferences: [
          'Integração fácil com ferramentas de e-mail',
          'Personalização de funis de vendas',
        ],
        features: [
          'Gestão de leads e oportunidades',
          'Automação de fluxos de trabalho de vendas',
        ],
      },
    ];

    render(<RecommendationList recommendations={recommendations} />);

    expect(screen.getByText('RD Station CRM')).toBeInTheDocument();
    expect(screen.getByText('Vendas')).toBeInTheDocument();
    expect(screen.getByText('Score: 4')).toBeInTheDocument();
  });

  test('renderiza múltiplas recomendações', () => {
    const recommendations = [
      {
        id: 1,
        name: 'RD Station CRM',
        category: 'Vendas',
        score: 4,
        preferences: ['Preference 1'],
        features: ['Feature 1'],
      },
      {
        id: 2,
        name: 'RD Station Marketing',
        category: 'Marketing',
        score: 3,
        preferences: ['Preference 2'],
        features: ['Feature 2'],
      },
    ];

    render(<RecommendationList recommendations={recommendations} />);

    expect(screen.getByText('RD Station CRM')).toBeInTheDocument();
    expect(screen.getByText('RD Station Marketing')).toBeInTheDocument();
  });

  test('renderiza preferências e funcionalidades', () => {
    const recommendations = [
      {
        id: 1,
        name: 'Test Product',
        category: 'Test',
        score: 2,
        preferences: ['Test Preference'],
        features: ['Test Feature'],
      },
    ];

    render(<RecommendationList recommendations={recommendations} />);

    expect(screen.getByText('Preferências:')).toBeInTheDocument();
    expect(screen.getByText('Funcionalidades:')).toBeInTheDocument();
    expect(screen.getByText('Test Preference')).toBeInTheDocument();
    expect(screen.getByText('Test Feature')).toBeInTheDocument();
  });

  test('limitando preferências e funcionalidades a 2 itens', () => {
    const recommendations = [
      {
        id: 1,
        name: 'Test Product',
        category: 'Test',
        score: 2,
        preferences: ['Pref 1', 'Pref 2', 'Pref 3'],
        features: ['Feat 1', 'Feat 2', 'Feat 3'],
      },
    ];

    render(<RecommendationList recommendations={recommendations} />);

    const preferences = screen.getAllByText(/Pref \d/);
    const features = screen.getAllByText(/Feat \d/);

    expect(preferences).toHaveLength(2);
    expect(features).toHaveLength(2);
  });

  test('não renderiza score quando não está presente', () => {
    const recommendations = [
      {
        id: 1,
        name: 'Test Product',
        category: 'Test',
        preferences: ['Pref 1'],
        features: ['Feat 1'],
      },
    ];

    render(<RecommendationList recommendations={recommendations} />);

    expect(screen.queryByText(/Score:/i)).not.toBeInTheDocument();
  });

  test('usa índice como key quando id não está presente', () => {
    const recommendations = [
      {
        name: 'Product Without ID',
        category: 'Test',
      },
    ];

    render(<RecommendationList recommendations={recommendations} />);

    expect(screen.getByText('Product Without ID')).toBeInTheDocument();
  });
});

