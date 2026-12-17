import { useState, type FormEvent } from 'react';
import {
  Body1,
  Button,
  Card,
  Field,
  Input,
  MessageBar,
  MessageBarBody,
  Title1,
} from '@fluentui/react-components';
import { ArrowRightRegular, LockClosedRegular, PersonAddRegular } from '@fluentui/react-icons';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export function LoginPage() {
  const { user, signIn, error: authError } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('ana.silva@crm.com');
  const [password, setPassword] = useState('demo-only');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/" replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await signIn(email.trim(), password);
      navigate('/');
    } catch (cause: unknown) {
      setError(cause instanceof Error ? cause.message : 'Confira seus dados e tente novamente.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <Card className="auth-card">
        <div className="brand-lockup auth-brand">
          <span className="brand-lockup__mark">C</span>
          <span>CRM Central</span>
        </div>
        <span className="auth-eyebrow">RELACIONAMENTOS EM FOCO</span>
        <Title1>Acesse sua conta</Title1>
        <Body1 className="auth-description">Entre para gerenciar sua carteira de clientes.</Body1>
        {(error || authError) && (
          <MessageBar intent="error">
            <MessageBarBody>{error ?? authError}</MessageBarBody>
          </MessageBar>
        )}
        <form className="auth-form" onSubmit={(event) => void handleSubmit(event)}>
          <Field
            label="E-mail"
            validationState={email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'error' : undefined}
            validationMessage={email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Informe um e-mail válido.' : undefined}
          >
            <Input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(_, data) => setEmail(data.value)}
              contentBefore={<LockClosedRegular />}
              required
            />
          </Field>
          <Field label="Senha">
            <Input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(_, data) => setPassword(data.value)}
              required
            />
          </Field>
          <Button
            type="submit"
            appearance="primary"
            icon={<ArrowRightRegular />}
            iconPosition="after"
            disabled={busy}
            className="auth-submit"
          >
            {busy ? 'Validando acesso…' : 'Entrar no CRM'}
          </Button>
        </form>
        <div className="auth-divider"><span>Ainda não tem acesso?</span></div>
        <Button
          appearance="secondary"
          icon={<PersonAddRegular />}
          onClick={() => navigate('/create-account')}
          className="auth-submit"
        >
          Criar uma conta
        </Button>
        <p className="auth-hint">Acesso de demonstração: ana.silva@crm.com · demo-only</p>
        <Link className="auth-back-link" to="/">Voltar para a carteira</Link>
      </Card>
    </main>
  );
}
