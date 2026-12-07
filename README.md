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

- `src/content/business/business.yaml`: nome e descrição da organização.
- `src/content/services/*.md`: serviços, com metadados no frontmatter YAML e corpo em Markdown. Cada arquivo gera uma página em `/servicos/`.
- `src/content.config.ts`: schemas validados pelo Astro durante a verificação e o build.
- `src/layouts/Base.astro` e `src/styles/global.css`: estrutura e tema compartilhados.
- `src/pages/robots.txt.ts` e `src/pages/llms.txt.ts`: arquivos gerados a partir da configuração e do conteúdo. `llms.txt` é opcional e pode ser removido; sua presença não garante indexação nem citações por sistemas de IA.

Antes de publicar, configure `SITE_URL` com a origem pública real no ambiente de build (por exemplo, `SITE_URL=https://seu-dominio.com npm run build`). O padrão `https://example.com` é apenas um placeholder e aparece nos links canônicos, JSON-LD, sitemap, robots.txt e llms.txt. `.env.example` documenta a variável; o arquivo `.env` não é carregado automaticamente pela configuração, portanto exporte a variável no terminal ou configure-a na plataforma de hospedagem.

Revise os serviços e inclua meios de contato, localização e demais informações apenas quando confirmados. O sitemap é gerado automaticamente pelo Astro. O site é estático e pode ser hospedado em qualquer serviço que sirva o diretório `dist/`.
