export type ClientStatus = 'Ativo' | 'Em contato' | 'Prospect';

export interface Client {
  id: string;
  name: string;
  city: string;
  status: ClientStatus;
  owner: string;
  company: string;
  role: string;
  email: string;
  phone: string;
  zipCode: string;
}

export interface ClientInput {
  name: string;
  city: string;
  status: ClientStatus;
  owner: string;
  company: string;
  role: string;
  email: string;
  phone: string;
  zipCode: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface CreateAccountInput {
  name: string;
  email: string;
  password: string;
}

export interface ClientQuery {
  search?: string;
  strategy?: 'name' | 'city' | 'status';
}

export type PreviewDataState = 'data' | 'loading' | 'empty' | 'error';
