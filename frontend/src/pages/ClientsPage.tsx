import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Avatar,
  Badge,
  Body1,
  Button,
  Card,
  CardHeader,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  Field,
  Input,
  MessageBar,
  MessageBarBody,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  Title1,
  Title3,
} from '@fluentui/react-components';
import {
  AddRegular,
  ArrowDownloadRegular,
  ArrowRightRegular,
  BuildingRegular,
  PeopleRegular,
  SearchRegular,
  SparkleRegular,
} from '@fluentui/react-icons';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { StatePanel } from '../components/StatePanel';
import { usePreviewState } from '../contexts/PreviewStateContext';
import type { Client, ClientInput, ClientStatus, ClientQuery, User } from '../types';

const initialClient: ClientInput = {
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

function getStatusAppearance(status: ClientStatus): 'success' | 'warning' | 'informative' {
  if (status === 'Ativo') return 'success';
  return status === 'Em contato' ? 'warning' : 'informative';
}

export function ClientsPage() {
  const navigate = useNavigate();
  const previewState = usePreviewState();
  const [clients, setClients] = useState<Client[]>([]);
  const [owners, setOwners] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [strategy, setStrategy] = useState<ClientQuery['strategy']>('name');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [draft, setDraft] = useState<ClientInput>(initialClient);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    api.listClients({ search, strategy })
      .then((items) => {
        if (active) setClients(items);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : 'Não foi possível carregar os clientes.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [search, strategy, previewState]);

  useEffect(() => {
    let active = true;
    api.listUsers()
      .then((items) => {
        if (active) setOwners(items);
      })
      .catch(() => {
        if (active) setOwners([]);
      });
    return () => {
      active = false;
    };
  }, [previewState]);

  const activeCount = useMemo(() => clients.filter((client) => client.status === 'Ativo').length, [clients]);
  const contactCount = useMemo(() => clients.filter((client) => client.status === 'Em contato').length, [clients]);
  const visibleState = previewState === 'data' && clients.length === 0 && !loading && !error
    ? 'empty'
    : error
      ? 'error'
      : loading
        ? 'loading'
        : previewState;

  async function handleCreateClient(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setSaveError(null);
    setSaving(true);
    try {
      const owner = draft.owner || owners[0]?.name || 'Ana Silva';
      const created = await api.createClient({ ...draft, owner });
      setClients((current) => [created, ...current]);
      setDialogOpen(false);
      setDraft(initialClient);
    } catch (cause: unknown) {
      setSaveError(cause instanceof Error ? cause.message : 'Não foi possível salvar o cliente.');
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
    api.listClients({ search, strategy })
      .then(setClients)
      .catch((cause: unknown) => setError(cause instanceof Error ? cause.message : 'Tente novamente.'))
      .finally(() => setLoading(false));
  }

  return (
    <div className="page-content">
      <section className="portfolio-hero" aria-labelledby="portfolio-title">
        <svg className="hero-mesh" aria-hidden="true" viewBox="0 0 800 360" preserveAspectRatio="none">
          <defs>
            <radialGradient id="hero-accent" cx="4%" cy="8%" r="80%">
              <stop offset="0%" stopColor="#0e8a77" stopOpacity=".48" />
              <stop offset="100%" stopColor="#0e8a77" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="hero-primary" cx="100%" cy="100%" r="80%">
              <stop offset="0%" stopColor="#115ea3" stopOpacity=".5" />
              <stop offset="100%" stopColor="#115ea3" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="360" fill="url(#hero-accent)" />
          <rect width="800" height="360" fill="url(#hero-primary)" />
        </svg>
        <div className="hero-content">
          <span className="hero-eyebrow"><span /> VISÃO GERAL DA CARTEIRA</span>
          <Title1 id="portfolio-title">Relacionamentos que movem o negócio.</Title1>
          <Body1>Acompanhe cada oportunidade e mantenha sua carteira comercial sempre por perto.</Body1>
          <div className="hero-actions">
            <Button appearance="primary" icon={<AddRegular />} onClick={() => setDialogOpen(true)}>
              Adicionar cliente
            </Button>
            <Button appearance="secondary" icon={<ArrowDownloadRegular />} onClick={() => window.print()}>
              Exportar carteira
            </Button>
          </div>
        </div>
        <div className="hero-side-note">
          <SparkleRegular />
          <span>Seu próximo relacionamento começa aqui</span>
        </div>
      </section>

      <section className="portfolio-heading">
        <div>
          <span className="section-eyebrow">ACOMPANHAMENTO</span>
          <Title3>Clientes</Title3>
          <Body1>Carteira comercial e acompanhamento de relacionamento</Body1>
        </div>
        <div className="portfolio-totals" aria-label="Resumo da carteira">
          <div><PeopleRegular /><span><strong>{clients.length}</strong><small>Clientes</small></span></div>
          <div><BuildingRegular /><span><strong>{activeCount}</strong><small>Ativos</small></span></div>
          <div><ArrowRightRegular /><span><strong>{contactCount}</strong><small>Em contato</small></span></div>
        </div>
      </section>

      {previewState === 'data' && (
        <MessageBar intent="warning" className="sales-notice">
          <MessageBarBody>
            <strong>Indicador de vendas indisponível.</strong> Não foi possível atualizar o indicador de vendas. Use novamente em instantes.
          </MessageBarBody>
        </MessageBar>
      )}

      <Card className="clients-card">
        <CardHeader
          header={<span className="card-title"><PeopleRegular /> Base de clientes</span>}
          description="Dados de relacionamento e acompanhamento"
          action={<Button appearance="primary" icon={<AddRegular />} onClick={() => setDialogOpen(true)}>Adicionar cliente</Button>}
        />
        <div className="client-toolbar">
          <div className="search-control">
            <SearchRegular aria-hidden="true" />
            <Input
              aria-label="Buscar clientes"
              placeholder="Buscar por nome, cidade ou status"
              value={search}
              onChange={(_, data) => setSearch(data.value)}
            />
          </div>
          <div className="filter-control">
            <Field label="Buscar em" size="small">
              <Select value={strategy} onChange={(_, data) => setStrategy(data.value as ClientQuery['strategy'])}>
                <option value="name">Nome</option>
                <option value="city">Cidade</option>
                <option value="status">Status</option>
              </Select>
            </Field>
          </div>
        </div>
        <div className="table-state">
          <StatePanel
            state={visibleState}
            error={error}
            onRetry={retry}
            onCreate={() => setDialogOpen(true)}
            children={(
              <div className="table-scroll">
                <Table aria-label="Lista de clientes" className="client-table">
                  <TableHeader>
                    <TableRow>
                      <TableHeaderCell>Cliente</TableHeaderCell>
                      <TableHeaderCell>Cidade</TableHeaderCell>
                      <TableHeaderCell>Status</TableHeaderCell>
                      <TableHeaderCell>Responsável</TableHeaderCell>
                      <TableHeaderCell aria-label="Ações" />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {clients.map((client) => (
                      <TableRow key={client.id}>
                        <TableCell>
                          <div className="client-name-cell">
                            <Avatar name={client.name} size={36} color="colorful" />
                            <span><strong>{client.name}</strong><small>{client.company}</small></span>
                          </div>
                        </TableCell>
                        <TableCell>{client.city}</TableCell>
                        <TableCell>
                          <Badge color={getStatusAppearance(client.status)} appearance="tint">{client.status}</Badge>
                        </TableCell>
                        <TableCell>{client.owner}</TableCell>
                        <TableCell>
                          <Button
                            appearance="subtle"
                            icon={<ArrowRightRegular />}
                            iconPosition="after"
                            onClick={() => navigate(`/clients/${client.id}`)}
                          >
                            Abrir
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          />
        </div>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={(_, data) => setDialogOpen(data.open)}>
        <DialogSurface>
          <form onSubmit={(event) => void handleCreateClient(event)}>
            <DialogBody>
              <DialogTitle>Adicionar cliente</DialogTitle>
              <DialogContent>
                {saveError && <MessageBar intent="error"><MessageBarBody>{saveError}</MessageBarBody></MessageBar>}
                <div className="dialog-fields">
                  <Field label="Nome completo" required>
                    <Input value={draft.name} onChange={(_, data) => updateDraft('name', data.value)} required />
                  </Field>
                  <Field label="Empresa" required>
                    <Input value={draft.company} onChange={(_, data) => updateDraft('company', data.value)} required />
                  </Field>
                  <Field
                    label="E-mail"
                    required
                    validationState={draft.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email) ? 'error' : undefined}
                    validationMessage={draft.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email) ? 'Informe um e-mail válido.' : undefined}
                  >
                    <Input type="email" value={draft.email} onChange={(_, data) => updateDraft('email', data.value)} required />
                  </Field>
                  <Field label="Cidade" required>
                    <Input value={draft.city} onChange={(_, data) => updateDraft('city', data.value)} required />
                  </Field>
                  <Field label="Responsável">
                    <Select value={draft.owner} onChange={(_, data) => updateDraft('owner', data.value)}>
                      <option value="">Selecione</option>
                      {owners.map((owner) => <option key={owner.id} value={owner.name}>{owner.name}</option>)}
                    </Select>
                  </Field>
                  <Field label="Status">
                    <Select value={draft.status} onChange={(_, data) => updateDraft('status', data.value as ClientStatus)}>
                      <option value="Ativo">Ativo</option>
                      <option value="Em contato">Em contato</option>
                      <option value="Prospect">Prospect</option>
                    </Select>
                  </Field>
                </div>
              </DialogContent>
              <DialogActions>
                <Button appearance="secondary" onClick={() => setDialogOpen(false)}>Cancelar</Button>
                <Button appearance="primary" type="submit" disabled={saving}>
                  {saving ? 'Salvando cliente…' : 'Salvar cliente'}
                </Button>
              </DialogActions>
            </DialogBody>
          </form>
        </DialogSurface>
      </Dialog>
    </div>
  );
}
