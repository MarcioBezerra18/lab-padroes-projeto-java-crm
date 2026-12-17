import { useEffect, useState, type FormEvent } from 'react';
import {
  Avatar,
  Badge,
  Body1,
  Button,
  Card,
  Field,
  Input,
  MessageBar,
  MessageBarBody,
  Select,
  Title1,
  Title3,
} from '@fluentui/react-components';
import {
  ArrowLeftRegular,
  BuildingRegular,
  MailRegular,
  PersonRegular,
  PhoneRegular,
  SaveRegular,
} from '@fluentui/react-icons';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';
import { StatePanel } from '../components/StatePanel';
import { usePreviewState } from '../contexts/PreviewStateContext';
import type { Client, ClientInput, ClientStatus } from '../types';

const emptyDraft: ClientInput = {
  name: '',
  city: '',
  status: 'Prospect',
  owner: '',
  company: '',
  role: '',
  email: '',
  phone: '',
  zipCode: '',
};

function toInput(client: Client): ClientInput {
  return {
    name: client.name,
    city: client.city,
    status: client.status,
    owner: client.owner,
    company: client.company,
    role: client.role,
    email: client.email,
    phone: client.phone,
    zipCode: client.zipCode,
  };
}

export function ClientDetailPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const previewState = usePreviewState();
  const [client, setClient] = useState<Client | null>(null);
  const [draft, setDraft] = useState<ClientInput>(emptyDraft);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    api.getClient(id)
      .then((record) => {
        if (active) {
          setClient(record);
          setDraft(toInput(record));
        }
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : 'Não foi possível carregar o cliente.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id, previewState]);

  async function saveChanges(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setSaving(true);
    setSaveMessage(null);
    setError(null);
    try {
      const updated = await api.updateClient(id, draft);
      setClient(updated);
      setDraft(toInput(updated));
      setSaveMessage('As alterações do cliente foram salvas.');
    } catch (cause: unknown) {
      setError(cause instanceof Error ? cause.message : 'Não foi possível salvar as alterações.');
    } finally {
      setSaving(false);
    }
  }

  function updateDraft<Key extends keyof ClientInput>(key: Key, value: ClientInput[Key]): void {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function retry(): void {
    setError(null);
    setLoading(true);
    api.getClient(id)
      .then((record) => {
        setClient(record);
        setDraft(toInput(record));
      })
      .catch((cause: unknown) => setError(cause instanceof Error ? cause.message : 'Tente novamente.'))
      .finally(() => setLoading(false));
  }

  const state = error
    ? 'error'
    : loading
      ? 'loading'
      : previewState === 'empty'
        ? 'empty'
        : 'data';

  return (
    <div className="page-content detail-page">
      <div className="detail-breadcrumb">
        <Button appearance="subtle" icon={<ArrowLeftRegular />} onClick={() => navigate('/')}>
          Voltar para clientes
        </Button>
        <span>Carteira comercial</span>
        <span>/</span>
        <span>{client?.name ?? 'Detalhes'}</span>
      </div>
      {saveMessage && <MessageBar intent="success"><MessageBarBody>{saveMessage}</MessageBarBody></MessageBar>}
      <StatePanel
        state={state}
        error={error}
        onRetry={retry}
        onCreate={() => navigate('/')}
        children={(
          <>
            <section className="detail-heading">
              <div className="detail-heading__identity">
                <Avatar name={client?.name ?? ''} size={56} color="colorful" />
                <div>
                  <span className="section-eyebrow">PERFIL DO CLIENTE</span>
                  <Title1>{client?.name}</Title1>
                  <Body1>{client?.company} · {client?.role}</Body1>
                </div>
              </div>
              {client && <Badge color={client.status === 'Ativo' ? 'success' : client.status === 'Em contato' ? 'warning' : 'informative'} appearance="tint">{client.status}</Badge>}
            </section>
            <form onSubmit={(event) => void saveChanges(event)}>
              <Card className="detail-card">
                <div className="detail-sections">
                  <section className="detail-section" aria-labelledby="person-section">
                    <div className="detail-section__title">
                      <PersonRegular />
                      <div><Title3 id="person-section">Dados da pessoa</Title3><Body1>Informações principais do relacionamento</Body1></div>
                    </div>
                    <Field label="Nome completo" required>
                      <Input value={draft.name} onChange={(_, data) => updateDraft('name', data.value)} required />
                    </Field>
                    <Field label="Cargo">
                      <Input value={draft.role} onChange={(_, data) => updateDraft('role', data.value)} />
                    </Field>
                    <Field
                      label="E-mail"
                      required
                      validationState={draft.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email) ? 'error' : undefined}
                      validationMessage={draft.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email) ? 'Informe um e-mail válido.' : undefined}
                    >
                      <Input type="email" value={draft.email} onChange={(_, data) => updateDraft('email', data.value)} required />
                    </Field>
                  </section>
                  <section className="detail-section" aria-labelledby="contact-section">
                    <div className="detail-section__title">
                      <BuildingRegular />
                      <div><Title3 id="contact-section">Contato e endereço</Title3><Body1>Como e onde encontrar este cliente</Body1></div>
                    </div>
                    <Field label="Telefone">
                      <Input contentBefore={<PhoneRegular />} value={draft.phone} onChange={(_, data) => updateDraft('phone', data.value)} />
                    </Field>
                    <Field label="Empresa">
                      <Input contentBefore={<BuildingRegular />} value={draft.company} onChange={(_, data) => updateDraft('company', data.value)} />
                    </Field>
                    <div className="detail-inline-fields">
                      <Field label="Cidade">
                        <Input value={draft.city} onChange={(_, data) => updateDraft('city', data.value)} />
                      </Field>
                      <Field label="CEP">
                        <Input value={draft.zipCode} onChange={(_, data) => updateDraft('zipCode', data.value)} />
                      </Field>
                    </div>
                    <Field label="Status">
                      <Select value={draft.status} onChange={(_, data) => updateDraft('status', data.value as ClientStatus)}>
                        <option value="Ativo">Ativo</option>
                        <option value="Em contato">Em contato</option>
                        <option value="Prospect">Prospect</option>
                      </Select>
                    </Field>
                  </section>
                </div>
                <div className="detail-action-bar">
                  <Button appearance="secondary" onClick={() => navigate('/')}>Cancelar</Button>
                  <Button appearance="primary" icon={<SaveRegular />} type="submit" disabled={saving}>
                    {saving ? 'Salvando alterações…' : 'Salvar alterações'}
                  </Button>
                </div>
              </Card>
            </form>
            <div className="detail-contact-note"><MailRegular /><span>As informações são exibidas somente para a equipe autorizada.</span></div>
          </>
        )}
      />
    </div>
  );
}
