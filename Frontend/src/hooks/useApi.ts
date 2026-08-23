import { useCallback, useEffect, useState } from 'react';
import { endpoints } from '@/services/api';
import type {
  Patient, AnalyticsSummary, PredictionRequest, PredictionResponse,
  ChatRequest, ChatResponse,
} from '@/types';

interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

/**
 * Fetch patients via GET /patients. Returns an empty list (never mock data)
 * when the backend is unreachable and no predictions have been submitted.
 * Refetches automatically when a new prediction is submitted.
 */
export function usePatients(): AsyncState<Patient[]> & { refetch: () => void } {
  const [state, setState] = useState<AsyncState<Patient[]>>({ data: null, loading: true, error: null });

  const run = useCallback(() => {
    let active = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    endpoints
      .getPatients()
      .then((data) => active && setState({ data, loading: false, error: null }))
      .catch((err) => active && setState({ data: [], loading: false, error: err instanceof Error ? err.message : String(err) }));
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => run(), [run]);

  useEffect(() => {
    const refetch = () => run();
    window.addEventListener('glucoguide:prediction-complete', refetch);
    window.addEventListener('glucoguide:records-changed', refetch);
    return () => {
      window.removeEventListener('glucoguide:prediction-complete', refetch);
      window.removeEventListener('glucoguide:records-changed', refetch);
    };
  }, [run]);

  return { ...state, refetch: run };
}

/** Fetch aggregated analytics via GET /analytics, falling back to mock data. */
export function useAnalytics(): AsyncState<AnalyticsSummary> & { refetch: () => void } {
  const [state, setState] = useState<AsyncState<AnalyticsSummary>>({ data: null, loading: true, error: null });

  const run = useCallback(() => {
    let active = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    endpoints
      .getAnalytics()
      .then((data) => active && setState({ data, loading: false, error: null }))
      .catch((err) => active && setState({ data: null, loading: false, error: err instanceof Error ? err.message : String(err) }));
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => run(), [run]);
  useEffect(() => {
    const refetch = () => run();
    window.addEventListener('glucoguide:records-changed', refetch);
    window.addEventListener('glucoguide:prediction-complete', refetch);
    return () => {
      window.removeEventListener('glucoguide:records-changed', refetch);
      window.removeEventListener('glucoguide:prediction-complete', refetch);
    };
  }, [run]);
  return { ...state, refetch: run };
}

interface MutationState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

/** POST /predict — runs the XGBoost model. Never fabricates a result. */
export function usePredict() {
  const [state, setState] = useState<MutationState<PredictionResponse>>({ data: null, loading: false, error: null });

  const mutate = useCallback(async (payload: PredictionRequest) => {
    setState({ data: null, loading: true, error: null });
    try {
      const data = await endpoints.predict(payload);
      setState({ data, loading: false, error: null });
      return data;
    } catch (err) {
      const error = err instanceof Error ? err.message : String(err);
      setState({ data: null, loading: false, error });
      throw err;
    }
  }, []);

  const reset = useCallback(() => setState({ data: null, loading: false, error: null }), []);
  return { ...state, mutate, reset };
}

/** POST /chat — AI medical assistant. Never fabricates a reply. */
export function useChat() {
  const [state, setState] = useState<MutationState<ChatResponse>>({ data: null, loading: false, error: null });

  const mutate = useCallback(async (payload: ChatRequest) => {
    setState({ data: null, loading: true, error: null });
    try {
      const data = await endpoints.chat(payload);
      setState({ data, loading: false, error: null });
      return data;
    } catch (err) {
      const error = err instanceof Error ? err.message : String(err);
      setState({ data: null, loading: false, error });
      throw err;
    }
  }, []);

  const reset = useCallback(() => setState({ data: null, loading: false, error: null }), []);
  return { ...state, mutate, reset };
}
