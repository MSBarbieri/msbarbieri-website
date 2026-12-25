---
title: "Modelo de parecer e checklist para liderança: decisão sobre nuvem privada"
description: Registre alternativas, custos, premissas, riscos, responsáveis e critérios de aprovação antes de decidir sobre nuvem privada.
---

Use este modelo para organizar uma decisão sobre nuvem privada, renovação de infraestrutura ou migração de cargas. Ele ajuda a liderança a enxergar **o que está sendo decidido, o que precisa ser comprovado e quem aprova cada etapa**.

Copie as seções, substitua os campos entre colchetes e adapte a profundidade ao ambiente. O modelo não aprova uma migração por si só: os responsáveis devem validar os dados, as condições comerciais e os testes aplicáveis. Para ver uma decisão preenchida com dados ilustrativos, consulte o [parecer fictício de viabilidade](/artigos/exemplo-parecer-viabilidade-nuvem/).

## 1. Identificação e decisão solicitada

| Campo | Preencher |
| --- | --- |
| Organização, área e responsável pelo parecer | [Nome e contato] |
| Data e versão | [Data e versão do documento] |
| Decisão solicitada | [Manter, otimizar, realizar piloto, planejar implantação ou outra decisão] |
| Prazo e motivo | [Data de renovação, necessidade de capacidade ou outro motivo] |
| Cargas e período avaliados | [Aplicações, ambientes e horizonte da comparação] |
| Quem decide | [Nome ou função com autoridade para aprovar] |

**Limite da aprovação:** [Descreva exatamente o que pode começar após a decisão e o que exige nova aprovação. Por exemplo, aprovar o planejamento de um piloto não aprova a migração para produção.]

## 2. Resumo executivo

**Recomendação:** [Opção recomendada e por quê, em duas ou três frases.]

**O que permanece no ambiente atual:** [Cargas e justificativa.]

**O que pode avançar para avaliação ou piloto:** [Cargas e condições.]

**Principais pendências:** [Informações, testes ou aprovações que faltam.]

**Quando rever a decisão:** [Mudança de custo, prazo, requisito ou resultado de teste que exige nova avaliação.]

## 3. Alternativas e custo completo

Use o mesmo período e requisitos equivalentes de capacidade, desempenho, disponibilidade, backup e recuperação. Inclua a permanência otimizada quando for uma alternativa viável.

| Alternativa | Escopo e cargas | Inicial e transição | Recorrente no período | Total e fonte da estimativa | Principal ressalva |
| --- | --- | ---: | ---: | --- | --- |
| Manter ou otimizar | [Preencher] | [R$] | [R$] | [R$; cotação, contrato ou estimativa] | [Preencher] |
| Mudança seletiva | [Preencher] | [R$] | [R$] | [R$; fonte] | [Preencher] |
| Nuvem privada | [Preencher] | [R$] | [R$] | [R$; fonte] | [Preencher] |

Registre o que está incluído: infraestrutura, licenças, suporte, equipe, conectividade, transferência, backup, migração, operação paralela e retorno. Informe impostos, reajustes, câmbio, financiamento e desconto a valor presente quando forem relevantes. Evite contabilizar a mesma despesa duas vezes.

**Sensibilidade:** [Quanto o custo pode mudar antes de alterar a recomendação? Que efeito teria um atraso?] O [exemplo de TCO em 36 meses](/artigos/quanto-custa-nuvem-privada/) mostra como apresentar essa comparação.

## 4. Decisão por carga de trabalho

| Carga e responsável | Decisão proposta | Motivo e dependências | Suporte no destino | Condição para avançar |
| --- | --- | --- | --- | --- |
| [Aplicação ou grupo] | [Manter, mover, redesenhar ou investigar] | [Preencher] | [Confirmado, pendente ou não aplicável; fonte] | [Teste ou aprovação necessária] |
| [Aplicação ou grupo] | [Preencher] | [Preencher] | [Preencher] | [Preencher] |

Uma carga sem suporte confirmado, responsável ou recuperação validada deve permanecer como pendência para a decisão correspondente. Não trate o sucesso de um piloto como evidência automática para todas as aplicações.

## 5. Premissas, incertezas e riscos

| Item | Evidência ou premissa | Impacto se estiver incorreta | Responsável e data de revisão |
| --- | --- | --- | --- |
| Custos e contratos | [Cotação, desconto, validade e premissa] | [Preencher] | [Preencher] |
| Capacidade e conectividade | [Medição ou estimativa] | [Preencher] | [Preencher] |
| Suporte das aplicações | [Confirmação ou pendência] | [Preencher] | [Preencher] |
| Recuperação e dados | [Objetivos e resultado do teste, se houver] | [Preencher] | [Preencher] |
| Operação e atendimento | [Equipe, fornecedor, cobertura e limites] | [Preencher] | [Preencher] |

**Riscos que permanecem:** [Descreva impacto, medida de tratamento, responsável e quem aceita o risco. Não marque uma pendência como concluída sem evidência.]

## 6. Checklist de aprovação

Marque cada item apenas quando a evidência e o responsável estiverem registrados:

- [ ] O objetivo, as cargas avaliadas e a decisão solicitada estão claros.
- [ ] As alternativas consideram requisitos equivalentes e incluem a permanência otimizada quando aplicável.
- [ ] Custos, fontes, validade das propostas e premissas foram revisados; despesas de transição não foram contadas duas vezes.
- [ ] O responsável por cada aplicação confirmou suas dependências e o suporte necessário para a etapa proposta.
- [ ] O negócio definiu limites de indisponibilidade e perda de dados para as cargas críticas.
- [ ] Os testes exigidos para **esta etapa** estão documentados. Antes de migrar produção, a restauração e os fluxos críticos foram validados e aceitos.
- [ ] Quem opera infraestrutura, plataforma, backup, recuperação e aplicações está nomeado; cobertura e escalonamento estão acordados.
- [ ] Há plano de virada e retorno apropriado para a etapa, incluindo tratamento de dados gravados no destino quando aplicável.
- [ ] Riscos e pendências têm responsáveis, prazos e decisão registrada; nenhuma condição obrigatória permanece sem aceite.
- [ ] Orçamento, janela e limite desta aprovação estão registrados; etapas posteriores exigirão a aprovação necessária.

Para preparar os testes de uma migração VMware, use o [checklist de piloto](/artigos/checklist-piloto-migracao-vmware/). Para registrar a recuperação de um sistema crítico, consulte a [ficha de aceite de recuperação do ERP](/artigos/recuperacao-erp-antes-de-migrar/).

## 7. Registro da decisão

| Campo | Preencher |
| --- | --- |
| Resultado | [Aprovado, aprovado com condições ou não aprovado] |
| Escopo autorizado | [Etapa, cargas e orçamento autorizados] |
| Condições obrigatórias antes de avançar | [Pendências, responsáveis e prazos] |
| Riscos aceitos e por quem | [Preencher ou registrar que não há riscos aceitos] |
| Próxima revisão ou aprovação | [Data, evento e responsáveis] |
| Decisor e data | [Nome, função e data] |

Se o resultado for **aprovado com condições**, registre o que pode começar agora e impeça as atividades dependentes até que as condições sejam cumpridas e aceitas. Se faltar informação essencial para a decisão solicitada, registre a pendência e adie essa aprovação.

## Próximo passo

O [estudo de viabilidade de OpenStack](/servicos/cloud-privada-openstack/#estudo-de-viabilidade) pode ajudar a preencher as alternativas, premissas, custos e responsabilidades para seu ambiente. O estudo é contratado separadamente; piloto, implantação e execução de testes dependem de escopo e aprovação próprios.
