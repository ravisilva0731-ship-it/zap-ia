# ZAP IA

Plataforma de atendimento e operação para pizzarias, hamburguerias, lanchonetes e restaurantes.

## Estrutura atual

- Site institucional em `/`.
- Acesso por e-mail e senha em `/acesso`.
- Cadastro do espaço da empresa em `/configurar`.
- Central de pedidos, cardápio e configurações em `/operacao`.
- Configuração do atendente IA e base de conhecimento em `/agente`.
- Modelo de banco multiempresa com políticas RLS em `database/schema.sql`.

## Configuração do Supabase

1. Crie um projeto Supabase exclusivo para o ZAP IA.
2. No SQL Editor do projeto, execute o conteúdo completo de `database/schema.sql`.
3. Em Project Settings / API Keys, copie a Project URL e a Publishable key.
4. Configure estas variáveis no ambiente de hospedagem (Vercel) e no desenvolvimento local:

```env
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sua_chave_publicavel
```

5. Ative a confirmação de e-mail no Supabase Auth conforme a política de cadastro desejada.
6. Cadastre uma conta em `/acesso`, confirme o e-mail se solicitado e crie a empresa em `/configurar`.

A chave publishable pode estar no navegador porque o acesso aos dados é protegido por Row Level Security. Nunca coloque a chave `service_role` ou uma secret key em variáveis `NEXT_PUBLIC_*`.

## Modelo de dados

O schema cria organizações, membros, configurações comerciais, produtos, clientes, pedidos, itens de pedido, zonas de entrega, configurações do agente, conversas, mensagens e base de conhecimento. Os registros de cada empresa são isolados por RLS e associação do usuário à organização.

## Estado das integrações

- O cadastro e a configuração do agente usam Supabase quando as variáveis e o schema estiverem configurados.
- O painel de operação ainda contém partes em modo demonstração; pedidos, cardápio e configurações precisam ser ligados integralmente ao banco antes de uso comercial.
- WhatsApp/Instagram ainda não estão conectados. A ativação exige credenciais oficiais da Meta, configuração de webhook, número comercial aprovado e serviço de IA com chave própria.
- Não utilizar os dados de demonstração como pedidos reais.

## Desenvolvimento

```bash
npm install
npm run dev
```
