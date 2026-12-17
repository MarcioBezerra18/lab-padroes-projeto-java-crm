import type { PreviewDataState } from '../types';

const STORAGE_KEY = 'previewState';
const validStates: PreviewDataState[] = ['data', 'loading', 'empty', 'error'];

export function getPreviewDataState(): PreviewDataState {
  if (!import.meta.env.DEV) return 'data';

  const queryValue = new URLSearchParams(window.location.search).get('previewState');
  if (isPreviewDataState(queryValue)) return queryValue;

  const storedValue = window.localStorage.getItem(STORAGE_KEY);
  return isPreviewDataState(storedValue) ? storedValue : 'data';
}

export function setPreviewDataState(state: PreviewDataState): void {
  if (!import.meta.env.DEV) return;

  window.localStorage.setItem(STORAGE_KEY, state);
  const url = new URL(window.location.href);
  url.searchParams.set('previewState', state);
  window.history.replaceState({}, '', url);
  window.dispatchEvent(new CustomEvent('preview-state-change', { detail: state }));
}

function isPreviewDataState(value: string | null): value is PreviewDataState {
  return value !== null && validStates.includes(value as PreviewDataState);
}

export function subscribeToPreviewState(listener: (state: PreviewDataState) => void): () => void {
  const handleChange = (event: Event): void => {
    const state = (event as CustomEvent<PreviewDataState>).detail;
    listener(state);
  };
  window.addEventListener('preview-state-change', handleChange);
  return () => window.removeEventListener('preview-state-change', handleChange);
}
