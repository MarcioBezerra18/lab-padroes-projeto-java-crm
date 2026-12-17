import { Button, Tooltip } from '@fluentui/react-components';
import { usePreviewState, setPreviewDataState } from '../contexts/PreviewStateContext';
import type { PreviewDataState } from '../types';

const states: { value: PreviewDataState; label: string }[] = [
  { value: 'data', label: 'Dados' },
  { value: 'loading', label: 'Carregando' },
  { value: 'empty', label: 'Vazio' },
  { value: 'error', label: 'Erro' },
];

export function PreviewStateSwitcher() {
  const selectedState = usePreviewState();
  if (!import.meta.env.DEV) return null;

  return (
    <aside className="preview-switcher" aria-label="Estados de visualização">
      <span className="preview-switcher__label">Prévia</span>
      {states.map((state) => (
        <Tooltip key={state.value} content={`Exibir estado: ${state.label}`} relationship="label">
          <Button
            size="small"
            appearance={selectedState === state.value ? 'primary' : 'subtle'}
            aria-pressed={selectedState === state.value}
            onClick={() => setPreviewDataState(state.value)}
          >
            {state.label}
          </Button>
        </Tooltip>
      ))}
    </aside>
  );
}
