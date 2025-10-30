import { renderHook, act } from '@testing-library/react';
import useForm from './useForm';

describe('useForm', () => {
  test('inicializa com o estado fornecido', () => {
    const initialState = {
      selectedPreferences: [],
      selectedFeatures: [],
      selectedRecommendationType: '',
    };

    const { result } = renderHook(() => useForm(initialState));

    expect(result.current.formData).toEqual(initialState);
  });

  test('atualiza o estado quando handleChange é chamado', () => {
    const initialState = {
      selectedPreferences: [],
      selectedFeatures: [],
      selectedRecommendationType: '',
    };

    const { result } = renderHook(() => useForm(initialState));

    act(() => {
      result.current.handleChange('selectedRecommendationType', 'SingleProduct');
    });

    expect(result.current.formData.selectedRecommendationType).toBe('SingleProduct');
    expect(result.current.formData.selectedPreferences).toEqual([]);
  });

  test('atualiza apenas o campo especificado mantendo os outros valores', () => {
    const initialState = {
      selectedPreferences: ['Preference 1'],
      selectedFeatures: ['Feature 1'],
      selectedRecommendationType: '',
    };

    const { result } = renderHook(() => useForm(initialState));

    act(() => {
      result.current.handleChange('selectedRecommendationType', 'MultipleProducts');
    });

    expect(result.current.formData.selectedRecommendationType).toBe('MultipleProducts');
    expect(result.current.formData.selectedPreferences).toEqual(['Preference 1']);
    expect(result.current.formData.selectedFeatures).toEqual(['Feature 1']);
  });

  test('pode atualizar arrays corretamente', () => {
    const initialState = {
      selectedPreferences: [],
      selectedFeatures: [],
      selectedRecommendationType: '',
    };

    const { result } = renderHook(() => useForm(initialState));

    act(() => {
      result.current.handleChange('selectedPreferences', ['Pref 1', 'Pref 2']);
    });

    expect(result.current.formData.selectedPreferences).toEqual(['Pref 1', 'Pref 2']);
  });

  test('pode fazer múltiplas atualizações', () => {
    const initialState = {
      selectedPreferences: [],
      selectedFeatures: [],
      selectedRecommendationType: '',
    };

    const { result } = renderHook(() => useForm(initialState));

    act(() => {
      result.current.handleChange('selectedRecommendationType', 'SingleProduct');
    });

    act(() => {
      result.current.handleChange('selectedPreferences', ['Pref 1']);
    });

    act(() => {
      result.current.handleChange('selectedFeatures', ['Feat 1']);
    });

    expect(result.current.formData).toEqual({
      selectedRecommendationType: 'SingleProduct',
      selectedPreferences: ['Pref 1'],
      selectedFeatures: ['Feat 1'],
    });
  });

  test('inicializa com objeto vazio quando nenhum estado é fornecido', () => {
    const { result } = renderHook(() => useForm({}));

    expect(result.current.formData).toEqual({});
  });
});

