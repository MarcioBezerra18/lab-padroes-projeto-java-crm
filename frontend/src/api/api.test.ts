import { beforeEach, describe, expect, it } from 'vitest';
import { api } from './index';
import { setPreviewDataState } from './previewState';

describe('mock API seam', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState({}, '', '/');
  });

  it('auto-seeds Ana Silva and preserves all approved client records', async () => {
    await expect(api.getCurrentUser()).resolves.toMatchObject({
      name: 'Ana Silva',
      email: 'ana.silva@crm.com',
    });

    await expect(api.listClients()).resolves.toEqual(
      expect.arrayContaining([
        expect.objectContaining({ name: 'Ana Paula Souza', city: 'São Paulo' }),
        expect.objectContaining({ name: 'Bruno Almeida', city: 'Recife' }),
        expect.objectContaining({ name: 'Carolina Mendes', city: 'Curitiba' }),
        expect.objectContaining({ name: 'Eduardo Martins', city: 'Belo Horizonte' }),
      ]),
    );
  });

  it('filters clients through the API client contract', async () => {
    await expect(api.listClients({ search: 'Recife', strategy: 'city' })).resolves.toEqual([
      expect.objectContaining({ name: 'Bruno Almeida' }),
    ]);
  });

  it('exposes empty and error states through the mock API seam', async () => {
    setPreviewDataState('empty');
    await expect(api.getCurrentUser()).resolves.toMatchObject({ name: 'Ana Silva' });
    await expect(api.listClients()).resolves.toEqual([]);

    setPreviewDataState('error');
    await expect(api.listClients()).rejects.toThrow('Não foi possível carregar os dados.');
  });
});
