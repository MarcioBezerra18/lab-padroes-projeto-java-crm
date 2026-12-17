# CRM Central e padrões GoF em Java

Projeto didático que reúne exemplos dos padrões de projeto GoF e uma aplicação CRM em evolução. O CRM permite autenticação e operações CRUD de clientes, com frontend React e API Java.

> **Estado importante:** o backend Spring Boot e o banco SQLite já existem, mas o frontend ainda usa uma API simulada em memória (`mockClient`). Portanto, a interface pode ser visualizada e testada sem o backend, mas os dados manipulados no navegador ainda não são persistidos no SQLite. O frontend e o backend precisam ser integrados para formar o fluxo completo.

## Objetivos

- Aprender Singleton, Strategy e Facade com exemplos Java.
- Demonstrar o padrão Strategy numa necessidade real do CRM.
- Construir uma interface para login, cadastro e gerenciamento de clientes.
- Expor endpoints REST em Java.
- Persistir dados localmente usando SQLite.
- Manter frontend, regras de negócio e acesso a dados separados.

## Tecnologias

### Frontend

| Tecnologia | Uso |
|---|---|
| React 19 | Construção da interface em componentes |
| TypeScript | Tipos para dados e contratos da interface |
| Vite 7 | Servidor de desenvolvimento e build |
| React Router 7 | Navegação entre páginas |
| Fluent UI v9 | Componentes visuais acessíveis e consistentes |
| Framer Motion | Animações da interface, respeitando preferência por movimento reduzido |
| Vitest e Testing Library | Testes de frontend |
| npm | Gerenciamento de dependências e scripts |

O frontend está em [`frontend/`](frontend/). As páginas incluem login, criação de conta, lista de clientes e detalhes do cliente. Há também controles para visualizar estados de dados como carregando, vazio e erro.

**Por que React, TypeScript e Vite:** React favorece a composição de telas em componentes; TypeScript antecipa erros de tipo e deixa os contratos mais claros; Vite oferece desenvolvimento e build rápidos com pouca configuração.

**Por que Fluent UI:** fornece componentes consistentes e acessíveis, apropriados para uma aplicação CRM de uso interno.

### Backend

| Tecnologia | Uso |
|---|---|
| Java 25 | Linguagem e runtime |
| Spring Boot 3.5.7 | Inicialização da aplicação e API REST |
| Spring Web | Controllers HTTP e respostas JSON |
| Spring Validation | Validação de requisições |
| Spring JDBC / `JdbcTemplate` | Acesso SQL ao banco |
| SQLite JDBC | Driver de conexão com SQLite |
| BCrypt (`spring-security-crypto`) | Hash e verificação de senhas |
| Maven | Dependências, compilação e testes |
| Spring Boot Test / JUnit | Base para testes de backend |

O backend está em [`src/main/java/one/digitalinnovation/gof/`](src/main/java/one/digitalinnovation/gof/). A aplicação inicia em `http://localhost:8080`.

**Por que Spring Boot:** simplifica a criação de APIs Java, integração com validação e JDBC, e configuração de dependências. Maven centraliza o build e as bibliotecas do backend.

### Banco de dados

O banco local é **SQLite**. A URL padrão é `jdbc:sqlite:crm.db`, configurada em [`application.properties`](src/main/resources/application.properties). O esquema de usuários e clientes é criado na inicialização.

SQLite é uma escolha prática para desenvolvimento e aprendizado: não exige serviço de banco separado e armazena os dados em arquivo. Para produção ou maior concorrência, avalie PostgreSQL ou Azure SQL.

## Arquitetura

```text
Navegador
  └── React + TypeScript + Fluent UI
        └── cliente de API frontend
              ├── atualmente: mockClient em memória
              └── integração planejada: HTTP/JSON
                    └── Spring Boot REST API
                          ├── Controllers
                          ├── Services e regras de negócio
                          ├── Repositories com JDBC
                          └── SQLite (crm.db)
```

No backend, **Controllers** recebem requisições; **Services** aplicam regras da aplicação; **Repositories** executam as operações SQL. Essa separação facilita testes e reduz o acoplamento entre HTTP, lógica de negócio e persistência.

## Padrões de projeto

### Strategy no CRM

O backend aplica **Strategy** para variar a lógica de busca de clientes:

- [`ClientSearchStrategy`](src/main/java/one/digitalinnovation/gof/crm/ClientSearchStrategy.java) define o contrato comum.
- [`NameSearchStrategy`](src/main/java/one/digitalinnovation/gof/crm/NameSearchStrategy.java) busca por nome.
- [`CitySearchStrategy`](src/main/java/one/digitalinnovation/gof/crm/CitySearchStrategy.java) busca por cidade.
- [`StatusSearchStrategy`](src/main/java/one/digitalinnovation/gof/crm/StatusSearchStrategy.java) busca por status.
- [`ClientService`](src/main/java/one/digitalinnovation/gof/crm/ClientService.java) seleciona a estratégia de acordo com os parâmetros da consulta.

Isso permite adicionar outra forma de busca sem concentrar todos os casos em uma grande sequência de `if/else` no controller.

Exemplo de chamada:

```http
GET /api/clients?q=São Paulo&strategy=city
```

### Exemplos GoF originais

O projeto também preserva os exemplos originais em `src/one/digitalinnovation/gof/`:

- **Singleton:** versões lazy, eager e lazy holder, que demonstram diferentes formas de controlar uma instância.
- **Strategy:** robô que pode mudar entre comportamentos normal, defensivo e agressivo.
- **Facade:** [`Facade.java`](src/one/digitalinnovation/gof/facade/Facade.java) coordena a consulta simulada de CEP e o serviço CRM, apresentando uma operação simples ao chamador.

O ponto de entrada dessa demonstração é [`Test.java`](src/one/digitalinnovation/gof/Test.java).

## Funcionalidades do CRM

- Login e logout.
- Criação de conta.
- Listagem e busca de clientes por nome, cidade ou status.
- Criação, consulta, atualização e exclusão de clientes.
- Tela de detalhes do cliente.
- Health check do backend.

### API disponível no backend

| Método | Endpoint | Finalidade |
|---|---|---|
| `POST` | `/api/auth/register` | Criar usuário e iniciar sessão |
| `POST` | `/api/auth/login` | Autenticar e iniciar sessão |
| `GET` | `/api/auth/me` | Consultar usuário da sessão |
| `POST` | `/api/auth/logout` | Encerrar sessão |
| `GET` | `/api/clients` | Listar clientes; aceita `q` e `strategy` |
| `POST` | `/api/clients` | Criar cliente |
| `GET` | `/api/clients/{id}` | Consultar cliente |
| `PUT` | `/api/clients/{id}` | Atualizar cliente |
| `DELETE` | `/api/clients/{id}` | Excluir cliente |
| `GET` | `/api/health` | Verificar estado da aplicação |

As rotas de clientes e as rotas de sessão protegidas exigem usuário autenticado. O backend usa sessão HTTP e BCrypt; isso é uma base didática, não uma avaliação de segurança para produção.

## Executar localmente

Pré-requisitos: JDK 25, Maven, Node.js e npm.

### Frontend

Na raiz do repositório, abra um terminal:

```powershell
Set-Location .\frontend
npm install
npm run dev
```

Abra `http://localhost:5173`.

O mock atual aceita:

- E-mail: `ana.silva@crm.com`
- Senha: `demo-only`

Essas credenciais são **somente para a demonstração do frontend**. Contas e clientes do mock ficam em memória e não são os dados do SQLite.

### Backend

Em outro terminal, na raiz do repositório:

```powershell
mvn spring-boot:run
```

A API ficará disponível em `http://localhost:8080`; o arquivo local padrão do banco é `crm.db`.

Para testar o build e os testes disponíveis:

```powershell
mvn test
```

```powershell
Set-Location .\frontend
npm test
npm run build
```

O `mvn test` compila o backend, mas ainda não há testes Java em `src/test/`. Os três testes atuais do frontend estão em `frontend/src/api/api.test.ts`.

> Executar frontend e backend separadamente não conecta automaticamente a interface ao banco. O frontend atualmente seleciona `mockClient` em [`frontend/src/api/index.ts`](frontend/src/api/index.ts); a troca para um cliente HTTP ligado à API ainda é necessária para persistência real pela interface.

## Segurança e limitações

- Senhas do backend são armazenadas como hashes BCrypt, não em texto simples.
- A autenticação backend usa sessão HTTP.
- O frontend de demonstração mantém usuários e clientes em memória.
- Não use a senha de demonstração como credencial real.
- Configure HTTPS, cookies, gestão de segredos, CORS e proteção contra ataques conforme o ambiente antes de qualquer implantação.
- O projeto não requer Azure; hospedagem em nuvem é uma possibilidade futura.

