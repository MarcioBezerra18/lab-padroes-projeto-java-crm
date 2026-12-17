import type {
  Client,
  ClientInput,
  ClientQuery,
  CreateAccountInput,
  User,
} from '../types';

export interface ApiClient {
  login(email: string, password: string): Promise<User>;
  logout(): Promise<void>;
  getCurrentUser(): Promise<User | null>;
  createAccount(input: CreateAccountInput): Promise<User>;
  listClients(query?: ClientQuery): Promise<Client[]>;
  getClient(id: string): Promise<Client>;
  createClient(input: ClientInput): Promise<Client>;
  updateClient(id: string, input: ClientInput): Promise<Client>;
  deleteClient(id: string): Promise<void>;
  listUsers(): Promise<User[]>;
}
