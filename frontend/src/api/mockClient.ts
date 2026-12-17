import type { ApiClient } from './types';
import { getPreviewDataState } from './previewState';
import { seedClients, seedUser, seedUsers } from '../mocks/data';
import type { Client, ClientInput, ClientQuery, CreateAccountInput, User } from '../types';

const clients = seedClients.map((client) => ({ ...client }));
const accounts = new Map<string, User>([[seedUser.email, seedUser]]);
const pause = (milliseconds = 220): Promise<void> =>
  new Promise((resolve) => window.setTimeout(resolve, milliseconds));

async function beforeAction(): Promise<void> {
  const state = getPreviewDataState();
  if (state === 'loading') await pause(4500);
  if (state === 'error') throw new Error('Não foi possível concluir a operação. Tente novamente.');
}

async function applyPreviewState<T>(data: T, emptyValue?: T): Promise<T> {
  const state = getPreviewDataState();
  if (state === 'loading') await pause(4500);
  if (state === 'error') throw new Error('Não foi possível carregar os dados. Tente novamente.');
  if (state === 'empty' && emptyValue !== undefined) return emptyValue;
  return data;
}

function copyClient(client: Client): Client {
  return { ...client };
}

export const mockClient: ApiClient = {
  async login(email, password) {
    await beforeAction();
    if (password !== 'demo-only' || !accounts.has(email)) {
      throw new Error('E-mail ou senha inválidos. Use ana.silva@crm.com e demo-only.');
    }
    return { ...accounts.get(email)! };
  },

  async logout() {
    await pause(100);
  },

  async getCurrentUser() {
    await pause(100);
    return { ...seedUser };
  },

  async createAccount(input: CreateAccountInput) {
    await beforeAction();
    if (accounts.has(input.email)) throw new Error('Já existe uma conta com este e-mail.');
    const user = { id: `user-${Date.now()}`, name: input.name.trim(), email: input.email.trim() };
    accounts.set(user.email, user);
    return { ...user };
  },

  async listClients(query: ClientQuery = {}) {
    const filteredClients = clients.filter((client) => {
      const field = query.strategy === 'city'
        ? client.city
        : query.strategy === 'status'
          ? client.status
          : client.name;
      return !query.search || field.toLocaleLowerCase('pt-BR').includes(query.search.toLocaleLowerCase('pt-BR'));
    });
    const state = getPreviewDataState();
    return applyPreviewState(state === 'empty' ? [] : filteredClients, []);
  },

  async getClient(id: string) {
    const client = clients.find((item) => item.id === id);
    if (!client) throw new Error('Cliente não encontrado.');
    return applyPreviewState(copyClient(client));
  },

  async createClient(input: ClientInput) {
    await beforeAction();
    await pause();
    const client: Client = { ...input, id: `client-${Date.now()}` };
    clients.unshift(client);
    return copyClient(client);
  },

  async updateClient(id: string, input: ClientInput) {
    await beforeAction();
    await pause();
    const index = clients.findIndex((client) => client.id === id);
    if (index < 0) throw new Error('Cliente não encontrado.');
    clients[index] = { ...input, id };
    return copyClient(clients[index]);
  },

  async deleteClient(id: string) {
    await beforeAction();
    await pause();
    const index = clients.findIndex((client) => client.id === id);
    if (index < 0) throw new Error('Cliente não encontrado.');
    clients.splice(index, 1);
  },

  async listUsers() {
    return applyPreviewState(seedUsers.map((user) => ({ ...user })), []);
  },
};
