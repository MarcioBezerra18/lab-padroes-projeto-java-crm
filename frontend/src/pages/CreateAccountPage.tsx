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
import { ArrowLeftRegular, PersonAddRegular } from '@fluentui/react-icons';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export function CreateAccountPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/" replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setError(null);
    if (password.length < 8) {
      setError('Sua senha precisa ter pelo menos 8 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setError('As senhas não correspondem.');
      return;
    }

    setBusy(true);
    try {
      await register(email.trim(), name.trim(), password);
      navigate('/');
    } catch (cause: unknown) {
      setError(cause instanceof Error ? cause.message : 'Não foi possível criar sua conta.');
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
        <span className="auth-eyebrow">SEU PRÓXIMO PASSO</span>
        <Title1>Crie sua conta</Title1>
        <Body1 className="auth-description">Acesse o espaço de relacionamento com seus clientes.</Body1>
        {error && <MessageBar intent="error"><MessageBarBody>{error}</MessageBarBody></MessageBar>}
        <form className="auth-form" onSubmit={(event) => void handleSubmit(event)}>
          <Field label="Nome completo">
            <Input autoComplete="name" value={name} onChange={(_, data) => setName(data.value)} required />
          </Field>
          <Field
            label="E-mail"
            validationState={email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'error' : undefined}
            validationMessage={email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Informe um e-mail válido.' : undefined}
          >
            <Input type="email" autoComplete="email" value={email} onChange={(_, data) => setEmail(data.value)} required />
          </Field>
          <Field label="Senha" hint="Use pelo menos 8 caracteres.">
            <Input type="password" autoComplete="new-password" value={password} onChange={(_, data) => setPassword(data.value)} required />
          </Field>
          <Field label="Confirme sua senha">
            <Input type="password" autoComplete="new-password" value={confirmPassword} onChange={(_, data) => setConfirmPassword(data.value)} required />
          </Field>
          <Button type="submit" appearance="primary" icon={<PersonAddRegular />} disabled={busy} className="auth-submit">
            {busy ? 'Criando sua conta…' : 'Criar conta CRM'}
          </Button>
        </form>
        <Button appearance="subtle" icon={<ArrowLeftRegular />} onClick={() => navigate('/login')}>
          Voltar para entrar
        </Button>
      </Card>
    </main>
  );
}
