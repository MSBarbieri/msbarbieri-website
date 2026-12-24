# msbarbieri-website

Site estático inicial para M de S Barbieri Soluções Tecnológicas, construído com Astro e TypeScript. O conteúdo de exemplo deve ser revisado antes da publicação: serviços, descrição e dados comerciais não foram confirmados.

## Desenvolvimento

Use uma versão de Node.js compatível com o Astro indicado em `package-lock.json` e execute:

```sh
npm install
npm run dev
```

Abra o endereço exibido no terminal. Para verificar tipos e schemas e gerar o site em `dist/`:

```sh
npm run check
npm run build
npm run preview
```

## Conteúdo e configuração

Para adicionar um artigo, crie um arquivo Markdown em `src/content/articles/` com `title` e `description` no frontmatter. O nome do arquivo define a URL em `/artigos/`. O artigo entra no índice e no sitemap no próximo build.

- `src/content/business/business.yaml`: nome e descrição da organização.
- `src/content/services/*.md`: serviços, com metadados no frontmatter YAML e corpo em Markdown. Cada arquivo gera uma página em `/servicos/`.
- `src/content.config.ts`: schemas validados pelo Astro durante a verificação e o build.
- `src/layouts/Base.astro` e `src/styles/global.css`: estrutura e tema compartilhados.
- `src/pages/robots.txt.ts` e `src/pages/llms.txt.ts`: arquivos gerados a partir da configuração e do conteúdo. `llms.txt` é opcional e pode ser removido; sua presença não garante indexação nem citações por sistemas de IA.

Antes de publicar, configure `SITE_URL` com a origem pública real no ambiente de build (por exemplo, `SITE_URL=https://seu-dominio.com npm run build`). O padrão `https://example.com` é apenas um placeholder e aparece nos links canônicos, JSON-LD, sitemap, robots.txt e llms.txt. `.env.example` documenta a variável; o arquivo `.env` não é carregado automaticamente pela configuração, portanto exporte a variável no terminal ou configure-a na plataforma de hospedagem.

Revise os serviços e inclua meios de contato, localização e demais informações apenas quando confirmados. O sitemap é gerado automaticamente pelo Astro. O site é estático e pode ser hospedado em qualquer serviço que sirva o diretório `dist/`.

## SEO e descoberta em mecanismos de busca e IA

As páginas são geradas em HTML, com título e descrição próprios, URLs canônicas, links internos, metadados de compartilhamento e JSON-LD coerente com o conteúdo visível. Os serviços têm navegação de contexto e dados estruturados de serviço e caminho. O arquivo `robots.txt` permite rastreamento e aponta para o sitemap; a hospedagem também precisa permitir acesso aos rastreadores e servir respostas HTTP corretas.

Antes de publicar:

1. Confirme o domínio e configure `SITE_URL` no build. Verifique as URLs geradas no HTML, sitemap, `robots.txt` e `llms.txt`.
2. Revise nome, descrição e serviços. Acrescente ao YAML da empresa `email` e `telephone` apenas quando confirmados; eles aparecem no rodapé e nos dados estruturados. Não invente endereço, região atendida, experiência, clientes ou depoimentos.
3. Complete as páginas com informações próprias e verificáveis: escopo real, exemplos de projetos autorizados, limitações, experiência e respostas às dúvidas dos clientes. Priorize clareza e utilidade, sem repetição artificial de palavras-chave.
4. Depois de publicar, confira as páginas no Search Console e envie o sitemap. Use a inspeção de URL e os testes de dados estruturados para investigar problemas; acompanhe buscas e páginas ao longo do tempo.

O `llms.txt` é experimental. Metadados e dados estruturados ajudam a descrever o site, mas não garantem indexação, posição em resultados ou citações por assistentes de IA.

## Publicação no GitHub Pages

O fluxo em `.github/workflows/deploy.yml` verifica, gera e publica o site quando há alterações na branch padrão ou quando executado manualmente. A origem configurada para produção é `https://solucoes.msbarbieri.dev`; se ela mudar, atualize `SITE_URL` no fluxo e o domínio personalizado nas configurações do Pages. O endereço precisa estar configurado no GitHub Pages e no DNS para funcionar; não altere o domínio do site principal.

## Organização dos sites

Consulte a [estrutura dos sites](docs/estrutura-dos-sites.md) para escopo, rotas e cuidados de publicação.
