import {
  Body1,
  Button,
  Card,
  MessageBar,
  MessageBarBody,
  MessageBarTitle,
  Skeleton,
  SkeletonItem,
  Title3,
} from '@fluentui/react-components';
import { ArrowClockwiseRegular, BoxRegular } from '@fluentui/react-icons';
import type { ReactNode } from 'react';
import type { PreviewDataState } from '../types';

interface StatePanelProps {
  state: PreviewDataState;
  error: string | null;
  onRetry: () => void;
  onCreate?: () => void;
  children: ReactNode;
}

export function StatePanel({ state, error, onRetry, onCreate, children }: StatePanelProps) {
  if (state === 'loading') {
    return (
      <Card className="state-card loading-state" aria-label="Carregando clientes">
        <Skeleton aria-hidden="true">
          <div className="skeleton-row"><SkeletonItem shape="circle" size={40} /><SkeletonItem size={24} /></div>
          <SkeletonItem size={24} />
          <SkeletonItem size={24} />
          <SkeletonItem size={24} />
          <SkeletonItem size={24} />
        </Skeleton>
      </Card>
    );
  }

  if (state === 'error') {
    return (
      <MessageBar intent="error" className="state-error">
        <MessageBarBody>
          <MessageBarTitle>Não foi possível carregar os clientes</MessageBarTitle>
          {error ?? 'Use novamente em instantes.'}
          <Button appearance="primary" icon={<ArrowClockwiseRegular />} onClick={onRetry}>
            Tentar carregar clientes novamente
          </Button>
        </MessageBarBody>
      </MessageBar>
    );
  }

  if (state === 'empty') {
    return (
      <Card className="state-card empty-state">
        <BoxRegular className="empty-state__icon" aria-hidden="true" />
        <Title3>Nenhum cliente encontrado</Title3>
        <Body1>Adicione o primeiro cliente ou ajuste sua busca para continuar.</Body1>
        {onCreate && (
          <Button appearance="primary" onClick={onCreate}>Adicionar primeiro cliente</Button>
        )}
      </Card>
    );
  }

  return <>{children}</>;
}
