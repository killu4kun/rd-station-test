import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SubmitButton from './SubmitButton';

describe('SubmitButton', () => {
  test('renderiza com o texto fornecido', () => {
    render(<SubmitButton text="Obter recomendação" />);

    expect(screen.getByText('Obter recomendação')).toBeInTheDocument();
  });

  test('desabilita o botão quando disabled é true', () => {
    render(<SubmitButton text="Processando..." disabled={true} />);

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  test('habilita o botão quando disabled é false', () => {
    render(<SubmitButton text="Obter recomendação" disabled={false} />);

    const button = screen.getByRole('button');
    expect(button).not.toBeDisabled();
  });

  test('habilita o botão por padrão quando disabled não é fornecido', () => {
    render(<SubmitButton text="Obter recomendação" />);

    const button = screen.getByRole('button');
    expect(button).not.toBeDisabled();
  });

  test('tem type submit', () => {
    render(<SubmitButton text="Obter recomendação" />);

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('type', 'submit');
  });

  test('renderiza com diferentes textos', () => {
    render(<SubmitButton text="Enviar" />);
    expect(screen.getByText('Enviar')).toBeInTheDocument();

    render(<SubmitButton text="Processar" />);
    expect(screen.getByText('Processar')).toBeInTheDocument();
  });

  test('muda a classe CSS quando está desabilitado', () => {
    const { rerender } = render(<SubmitButton text="Button" disabled={false} />);
    let button = screen.getByRole('button');
    expect(button).toHaveClass('bg-blue-500');

    rerender(<SubmitButton text="Button" disabled={true} />);
    button = screen.getByRole('button');
    expect(button).toHaveClass('bg-blue-300');
  });
});

