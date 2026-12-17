import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { getPreviewDataState, setPreviewDataState, subscribeToPreviewState } from '../api/previewState';
import type { PreviewDataState } from '../types';

const PreviewStateContext = createContext<PreviewDataState>('data');

export function PreviewStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PreviewDataState>(getPreviewDataState);

  useEffect(() => subscribeToPreviewState(setState), []);

  return (
    <PreviewStateContext.Provider value={state}>
      {children}
    </PreviewStateContext.Provider>
  );
}

export function usePreviewState(): PreviewDataState {
  return useContext(PreviewStateContext);
}

export { setPreviewDataState };
