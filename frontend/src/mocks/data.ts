import type { Client, User } from '../types';

export const seedUser: User = {
  id: 'user-ana-silva',
  name: 'Ana Silva',
  email: 'ana.silva@crm.com',
};

export const seedClients: Client[] = [
  {
    id: 'ana-paula-souza',
    name: 'Ana Paula Souza',
    city: 'São Paulo',
    status: 'Ativo',
    owner: 'Camila Reis',
    company: 'Acqua Vida',
    role: 'Diretora Comercial',
    email: 'ana.souza@acquavida.com',
    phone: '(11) 99844-2210',
    zipCode: '01001-000',
  },
  {
    id: 'bruno-almeida',
    name: 'Bruno Almeida',
    city: 'Recife',
    status: 'Em contato',
    owner: 'Rafael Lima',
    company: 'Maré Digital',
    role: 'Gerente de Operações',
    email: 'bruno.almeida@maredigital.com',
    phone: '(81) 98765-4321',
    zipCode: '50030-230',
  },
  {
    id: 'carolina-mendes',
    name: 'Carolina Mendes',
    city: 'Curitiba',
    status: 'Prospect',
    owner: 'Ana Torres',
    company: 'Verde Horizonte',
    role: 'Fundadora',
    email: 'carolina@verdes.com',
    phone: '(41) 99912-3060',
    zipCode: '80010-000',
  },
  {
    id: 'eduardo-martins',
    name: 'Eduardo Martins',
    city: 'Belo Horizonte',
    status: 'Ativo',
    owner: 'Camila Reis',
    company: 'Minas Engenharia',
    role: 'Diretor de Projetos',
    email: 'eduardo@minaseng.com',
    phone: '(31) 98872-1044',
    zipCode: '30130-110',
  },
];

export const seedUsers: User[] = [
  seedUser,
  { id: 'owner-camila', name: 'Camila Reis', email: 'camila@crm.com' },
  { id: 'owner-rafael', name: 'Rafael Lima', email: 'rafael@crm.com' },
  { id: 'owner-ana', name: 'Ana Torres', email: 'ana.torres@crm.com' },
];
