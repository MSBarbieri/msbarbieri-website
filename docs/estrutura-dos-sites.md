# Estrutura dos sites

Este repositório mantém o site corporativo da M de S Barbieri Soluções Tecnológicas. O foco é a decisão de onde executar cada carga e como implantar, migrar e operar a infraestrutura. A mesma empresa atende casas e pequenos comércios em uma frente separada, conforme a [decisão sobre atendimento local](adr/0001-separar-atendimento-local.md).

Consulte o [glossário](../GLOSSARY.md) para distinguir as etapas do trabalho e as modalidades de suporte.

## Como o visitante encontra os serviços

A [página inicial](../src/pages/index.astro) destaca quatro necessidades. Migração e implantação levam à mesma página de nuvem privada, mas a primeira aponta diretamente para a seção `#estudo-de-viabilidade`. Os outros destaques levam ao suporte de nuvem privada e à gestão de nuvem pública.

O [catálogo completo](../src/pages/servicos/index.astro) em `/servicos/` inclui também infraestrutura de redes e consultoria. Cada linha abaixo aponta para o Markdown que gera a página.

| Rota pública | Conteúdo e limite do serviço |
| --- | --- |
| `/servicos/cloud-privada-openstack/` | [Nuvem privada com OpenStack e Ceph](../src/content/services/cloud-privada-openstack.md). O estudo de viabilidade é pago e independente. Planejamento, implantação e migração exigem escopo próprio. |
| `/servicos/operacao-suporte-nuvem-privada/` | [Operação e suporte de nuvem privada](../src/content/services/operacao-suporte-nuvem-privada.md). Distinguir apoio sob demanda, suporte recorrente e operação gerenciada. A cobertura depende do contrato. |
| `/servicos/operacao-e-otimizacao-cloud/` | [Operação e otimização de nuvem](../src/content/services/operacao-e-otimizacao-cloud.md). Diagnóstico de custos e confiabilidade na AWS e no Google Cloud. A execução das mudanças pode ser contratada separadamente. |
| `/servicos/infraestrutura-de-redes/` | [CPD, colocation e redes corporativas](../src/content/services/infraestrutura-de-redes.md). Inclui conectividade híbrida. Exclui obra civil, climatização e elétrica predial. |
| `/servicos/consultoria-em-tecnologia/` | [Consultoria em tecnologia](../src/content/services/consultoria-em-tecnologia.md). Avaliação de necessidades e alternativas com escopo definido por projeto. |

## Como os artigos apoiam a decisão

O [índice de artigos](../src/pages/artigos/index.astro) em `/artigos/` organiza os guias por título. Ao revisar uma página de serviço, confira se os exemplos e links relacionados continuam coerentes com a oferta.

- **Avaliação** — O [parecer fictício](../src/content/articles/exemplo-parecer-viabilidade-nuvem.md) ilustra uma recomendação por carga. Preserve a identificação de exemplo fictício ao citar valores ou resultados.
- **Migração** — O [checklist do piloto VMware](../src/content/articles/checklist-piloto-migracao-vmware.md) separa os testes de aplicação e recuperação da aprovação da mudança em produção.
- **Operação** — A [matriz de responsabilidades](../src/content/articles/responsabilidades-nuvem-privada.md) ajuda a definir quem executa e valida cada atividade. A proposta ou o contrato determina a cobertura efetiva.

## Revisão antes de publicar

1. Ao alterar títulos ou nomes de arquivos, preserve os endereços existentes e confira as referências na página inicial, nos serviços e nos artigos. Renomear um título de seção também pode quebrar links com fragmentos.
2. Ao alterar contatos, revise o [cadastro da empresa](../src/content/business/business.yaml) e procure por `wa.me` e `mailto:` em `src/`. O rodapé usa o cadastro, mas a página inicial e os textos dos serviços também contêm links diretos.
3. Siga as [instruções de build e publicação](../README.md). Confira os links e as âncoras no site gerado antes da integração à branch padrão.
4. Mantenha a origem configurada no [workflow](../.github/workflows/deploy.yml) até uma decisão explícita de migração. Se mudar o domínio, revise DNS, GitHub Pages, URLs canônicas, sitemap e redirecionamentos das páginas já publicadas. Preserve o domínio do site principal.
