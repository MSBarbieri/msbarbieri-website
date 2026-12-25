---
title: "Quanto custa uma nuvem privada? Exemplo de TCO em 36 meses"
description: Compare os custos de nuvem pública e privada em 36 meses, incluindo infraestrutura, operação, migração e recuperação.
---

O custo de uma nuvem privada depende da infraestrutura, da operação, dos requisitos de recuperação e das cargas que serão executadas nela. Para compará-la com AWS, Google Cloud ou outro ambiente, calcule o **custo total de propriedade (TCO)** no mesmo período e com requisitos equivalentes. Inclua a transição e compare também a opção de otimizar o ambiente atual.

O exemplo abaixo mostra como montar essa conta para 36 meses. **Os valores são fictícios:** não são cotações, preços de mercado ou promessa de economia.

## Antes de calcular: compare o mesmo serviço

Imagine uma empresa que quer avaliar um conjunto de VMs e suas dependências. Há duas alternativas: permanecer na nuvem pública após ajustar a capacidade e implantar uma nuvem privada em colocation. Em ambas, suponha a mesma demanda durante 36 meses e requisitos equivalentes de desempenho, disponibilidade, backup e recuperação.

A conta considera as mesmas cargas e o período inteiro em ambas as alternativas. Não inclui desconto a valor presente, inflação, reajustes, impostos adicionais, variação cambial, financiamento, valor residual ou benefícios fiscais. Em uma decisão real, avalie esses fatores conforme o contrato e a orientação financeira da empresa.

O exemplo considera que a capacidade e o suporte do hardware duram todo o período e que não há renovação de hardware durante os 36 meses. Os valores de nuvem pública já representam a permanência otimizada, com compromissos e descontos hipotéticos incorporados. Eles precisam ser substituídos por contratos e medições reais.

## Exemplo de TCO em 36 meses

| Componente | Nuvem pública otimizada | Nuvem privada em colocation |
| --- | ---: | ---: |
| Computação e armazenamento na nuvem pública | R$ 9.500/mês | — |
| Servidores, armazenamento e rede: compra inicial | — | R$ 80.000 |
| Colocation, energia e conectividade | — | R$ 3.500/mês |
| Suporte de hardware e plataforma | — | R$ 2.500/mês |
| Operação e administração | R$ 2.500/mês | R$ 2.500/mês |
| Backup e recuperação | R$ 1.500/mês | R$ 1.500/mês |
| Serviços e tráfego da nuvem pública necessários às cargas | R$ 1.500/mês | — |
| Preparação, piloto e migração | R$ 0 | R$ 25.000 |
| Operação paralela e demais custos de transição | R$ 0 | R$ 15.000 |
| **Total recorrente** | **R$ 15.000/mês** | **R$ 10.000/mês** |
| **Total inicial e de transição** | **R$ 0** | **R$ 120.000** |
| **TCO em 36 meses** | **R$ 540.000** | **R$ 480.000** |

Neste cenário simplificado, os R$ 15.000 de operação paralela são o custo **adicional** da transição, além dos valores recorrentes da tabela. Para facilitar a comparação, supõe-se o custo recorrente final de cada cenário durante todos os 36 meses; não some novamente a mesma despesa de nuvem ou de colocation dentro da transição. A conta não prevê serviços ou tráfego público remanescentes na alternativa privada. Se houver dependências que permaneçam, acrescente seus custos.

A fórmula é: **TCO = custos iniciais e de transição + soma dos custos recorrentes no período**. Quando os custos mudam por mês, some cada mês em vez de multiplicar um valor fixo.

- Nuvem pública: R$ 0 + 36 × R$ 15.000 = **R$ 540.000**.
- Nuvem privada: R$ 120.000 + 36 × R$ 10.000 = **R$ 480.000**.

A diferença ilustrativa é de R$ 60.000 a favor da alternativa privada. Ela só é relevante se as duas alternativas realmente atenderem aos mesmos requisitos e se os valores forem confirmados.

## O que pode inverter a conta?

| Mudança isolada no exemplo | TCO privado em 36 meses | Resultado |
| --- | ---: | --- |
| Sem alterações | R$ 480.000 | R$ 60.000 abaixo da nuvem pública. |
| R$ 1.000/mês adicionais de operação | R$ 516.000 | Diferença cai para R$ 24.000. |
| R$ 2.000/mês adicionais de operação | R$ 552.000 | R$ 12.000 acima da nuvem pública. |
| R$ 60.000 adicionais de transição | R$ 540.000 | Os cenários empatam. |

Mantidas as demais premissas, cerca de **R$ 1.666,67 por mês** adicionais no cenário privado eliminam a diferença de R$ 60.000 ao longo dos 36 meses. Esse limite não é preço de operação nem recomendação de investimento.

A diferença mensal recorrente inicial é de R$ 5.000. Dividindo os R$ 120.000 de investimento e transição por essa diferença, o empate simples ocorre em **24 meses**, sob a hipótese simplificada de custos recorrentes constantes desde o primeiro mês. Um cronograma real, com atrasos e pagamentos em datas diferentes, pode alterar esse prazo; faça o fluxo de caixa mês a mês.

## Quais custos devem entrar no seu cálculo?

**Na nuvem atual**, levante o faturamento das cargas selecionadas, os descontos e compromissos vigentes, serviços gerenciados, licenças, armazenamento, backup, tráfego e horas de operação. Confira quais custos continuam mesmo após uma migração parcial.

**Na nuvem privada**, inclua servidores, armazenamento e rede; energia ou colocation; conectividade; manutenção e suporte; licenças aplicáveis; capacidade de reserva; monitoramento; backup; recuperação; pessoal e substituição de hardware quando necessária.

**Na transição**, estime planejamento, piloto, migração de dados, alterações nas aplicações, testes, treinamento, operação paralela e eventual retorno. Registre quando cada despesa ocorre e evite contá-la duas vezes. Veja também os [custos que aparecem durante uma migração](/artigos/custos-durante-migracao/).

Transferência de dados pode gerar cobranças conforme serviço e percurso. Confira as condições específicas nas documentações da [AWS](https://docs.aws.amazon.com/cur/latest/userguide/cur-data-transfers-charges.html) e do [Google Cloud](https://docs.cloud.google.com/architecture/migration-to-google-cloud-building-your-foundation) e na sua proposta. Compare também uma alternativa hospedada quando fizer sentido, com custos e responsabilidades equivalentes.

## Quando a conta não basta?

Antes de aprovar uma migração, confirme o suporte das aplicações no destino, os limites aceitáveis de indisponibilidade e perda de dados, um teste de restauração e quem operará a infraestrutura. Se houver necessidade de automatizar o provisionamento para diferentes equipes, OpenStack pode merecer uma avaliação. Se o requisito for apenas executar algumas VMs, uma solução mais simples pode ser suficiente.

Para decidir quais cargas comparar, leia [quando vale a pena migrar para nuvem privada](/artigos/quando-migrar-para-nuvem-privada/). Se o ponto de partida for uma renovação, veja o [exemplo de decisão VMware](/artigos/renovacao-vmware-opcoes/).

O [estudo de viabilidade](/servicos/cloud-privada-openstack/#estudo-de-viabilidade) ajuda a organizar os dados do seu ambiente, comparar alternativas e identificar premissas que precisam ser validadas antes de investir.
