# msbarbieri-website

Site corporativo da M de S Barbieri Soluções Tecnológicas, gerado com Astro e TypeScript. Apresenta serviços de nuvem privada, operação de AWS e Google Cloud, infraestrutura corporativa e consultoria, além de guias técnicos.

- [Estrutura dos sites](docs/estrutura-dos-sites.md) — rotas, fontes de conteúdo e revisão antes da publicação.
- [Glossário](GLOSSARY.md) — vocabulário de avaliação, migração e suporte.
- [ADR 0001](docs/adr/0001-separar-atendimento-local.md) — separação entre o site corporativo e o atendimento local.

## Desenvolvimento

Para reproduzir o ambiente do GitHub Actions, use Node.js 24 e instale as dependências do arquivo de lock.

```sh
npm ci
npm run dev
```

Abra o endereço exibido no terminal. Para verificar tipos e schemas e gerar o site em `dist/`:

```sh
npm run build
npm run preview
```

## Conteúdo e configuração

O comando `npm run build` executa `astro check` antes de `astro build`. Para verificar o projeto sem gerar o site, use `npm run check`.

Para adicionar um artigo, crie um arquivo Markdown em `src/content/articles/` com `title` e `description` no frontmatter. O nome do arquivo define a URL em `/artigos/`. O artigo entra no índice e no sitemap no próximo build.

- `src/content/business/business.yaml`: registro `company` com nome, descrição, e-mail e telefone. O layout usa esse identificador para localizar a empresa.
- `src/content/services/*.md`: cada arquivo gera uma página em `/servicos/`. Informe `title` e `description` no frontmatter. O catálogo ordena por `order` crescente (padrão 100) e desempata pelo identificador do serviço.
- `src/pages/index.astro`: destaques da página inicial, editados manualmente. Adicionar um serviço ao catálogo não cria um destaque.
- `src/content.config.ts`: schemas validados pelo Astro durante a verificação e o build.
- `src/layouts/Base.astro` e `src/styles/global.css`: estrutura e tema compartilhados.
- `src/pages/robots.txt.ts` e `src/pages/llms.txt.ts`: o primeiro aponta para o sitemap e o segundo lista a empresa e os serviços. `llms.txt` é opcional e pode ser removido; sua presença não garante indexação nem citações por sistemas de IA.

Antes de publicar, configure `SITE_URL` com a origem pública real no ambiente de build (por exemplo, `SITE_URL=https://seu-dominio.com npm run build`). O padrão `https://example.com` é apenas um placeholder e aparece nos links canônicos, JSON-LD, sitemap, robots.txt e llms.txt. `.env.example` documenta a variável; o arquivo `.env` não é carregado automaticamente pela configuração, portanto exporte a variável no terminal ou configure-a na plataforma de hospedagem.

Os textos e dados comerciais ainda precisam de confirmação antes da publicação. O Astro gera o sitemap automaticamente. Qualquer hospedagem estática pode servir o diretório `dist/`.

## SEO e descoberta em mecanismos de busca e IA

As páginas são geradas em HTML, com título e descrição próprios, URLs canônicas, links internos, metadados de compartilhamento e JSON-LD coerente com o conteúdo visível. Os serviços têm navegação de contexto e dados estruturados de serviço e caminho. O arquivo `robots.txt` permite rastreamento e aponta para o sitemap; a hospedagem também precisa permitir acesso aos rastreadores e servir respostas HTTP corretas.

Antes de publicar:

1. Confirme o domínio e configure `SITE_URL` no build. Verifique as URLs geradas no HTML, sitemap, `robots.txt` e `llms.txt`.
2. Revise nome, descrição e serviços. Confirme os campos `email` e `telephone` já preenchidos no YAML da empresa e os links diretos de contato antes de publicar. Os dados do YAML aparecem no rodapé e nos dados estruturados. Não invente endereço, região atendida, experiência, clientes ou depoimentos.
3. Complete as páginas com informações próprias e verificáveis: escopo real, exemplos de projetos autorizados, limitações, experiência e respostas às dúvidas dos clientes. Priorize clareza e utilidade, sem repetição artificial de palavras-chave.
4. Depois de publicar, confira as páginas no Search Console e envie o sitemap. Use a inspeção de URL e os testes de dados estruturados para investigar problemas; acompanhe buscas e páginas ao longo do tempo.

O `llms.txt` é experimental. Metadados e dados estruturados ajudam a descrever o site, mas não garantem indexação, posição em resultados ou citações por assistentes de IA.

## Publicação no GitHub Pages

O fluxo em `.github/workflows/deploy.yml` verifica, gera e publica o site quando há alterações na branch padrão ou quando executado manualmente. A origem configurada para produção é `https://solucoes.msbarbieri.dev`; se ela mudar, atualize `SITE_URL` no fluxo e o domínio personalizado nas configurações do Pages. O endereço precisa estar configurado no GitHub Pages e no DNS para funcionar; não altere o domínio do site principal.
