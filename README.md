# Presale

Implementação em Next.js de uma página de apresentação de fases de pré-venda. A interface combina conteúdo, FAQ, visualização de distribuição e integração com adaptadores de carteira.

![Visão das principais áreas do frontend.](docs/preview.webp)

<sub>Visão das principais áreas do frontend.</sub>

[Página principal](app/page.tsx) · [Componentes](components/) · [Whitepaper](app/whitepaper/)

## Onde revisar

- **Composição:** página principal e seções responsivas de apresentação.
- **Dados e estado:** hooks de consulta de fases e autenticação.
- **Interface de carteira:** estados de entrada, etapas de interação e feedback.

## Rodar localmente

~~~sh
npm ci
npm run dev
npm run build
~~~

Abra [localhost:3000](http://localhost:3000). Dados da pré-venda e operação de carteiras precisam de serviços de teste configurados.
