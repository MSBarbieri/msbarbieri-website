---
title: "Exemplo fictício de parecer: estudo de viabilidade de nuvem privada"
description: Veja como um parecer pode comparar alternativas, custos em 36 meses, riscos e recomendações por carga antes de uma migração.
---

**Este parecer é inteiramente fictício.** A empresa, os sistemas, os valores e os resultados foram criados para ilustrar como uma decisão pode ser apresentada. Não é um caso de cliente, uma cotação, uma garantia de economia ou um projeto executado.

## Decisão a tomar

Uma empresa fictícia usa infraestrutura em nuvem pública para três grupos de cargas. Sua liderança quer mais controle sobre o provisionamento e precisa decidir se deve manter o ambiente atual, migrar parte das cargas ou planejar uma nuvem privada em colocation.

A avaliação considera 36 meses. As três alternativas abaixo são hipóteses que precisam atender aos mesmos requisitos de capacidade, disponibilidade, backup e recuperação. Em um estudo real, seria necessário confirmar os dados com as equipes e fornecedores responsáveis.

## Recomendação executiva

**Avançar apenas para o planejamento de um piloto de migração seletiva**, sem aprovar uma implantação completa neste momento. Começar por uma carga de processamento representativa, manter o ERP onde o suporte está confirmado e avaliar separadamente as alterações exigidas por uma integração com serviços gerenciados.

No exemplo, a nuvem privada para todas as cargas tem o menor custo projetado. Mesmo assim, a opção depende de suporte das aplicações, restauração comprovada e responsabilidade operacional definida. O valor menor, sozinho, não é suficiente para recomendar a migração integral.

## Recomendação por carga

| Carga fictícia | Recomendação | Motivo | Condição antes de avançar |
| --- | --- | --- | --- |
| VMs de processamento com demanda estável | **Candidata ao piloto** | Consumo previsível e dependências inicialmente conhecidas. | Confirmar suporte no destino, capacidade, integração, backup e restauração. |
| ERP e banco de dados | **Manter no ambiente atual** na alternativa seletiva. | A recuperação e o suporte da aplicação são requisitos críticos ainda não comprovados no destino. | Validar suporte por escrito, testes funcionais, integridade e limites de recuperação antes de qualquer mudança. |
| Serviço de integração com dependências gerenciadas | **Redesenhar ou manter** até concluir a análise. | A migração pode exigir alterações na aplicação e na operação. | Mapear APIs e dados, estimar adaptações e testar o fluxo completo; se não compensar, manter. |

Na alternativa de nuvem privada integral, pressupõe-se que todas as cargas serão adaptadas e transferidas. Esse é um cenário para comparação, **não uma recomendação de mover o ERP ou a integração antes das validações**.

## Alternativas e custos em 36 meses

| Alternativa | Inicial e transição | Custo recorrente | Total em 36 meses |
| --- | ---: | ---: | ---: |
| **A. Manter e otimizar a nuvem pública** | R$ 0 | R$ 15.000/mês | **R$ 540.000** |
| **B. Migrar seletivamente** | R$ 90.000 | R$ 12.000/mês | **R$ 522.000** |
| **C. Nuvem privada para todas as cargas** | R$ 120.000 | R$ 10.000/mês | **R$ 480.000** |

Os valores são **ilustrativos**, não preços de mercado. O recorrente da alternativa B inclui as cargas que permanecem na nuvem pública, a infraestrutura privada, conectividade entre ambientes, operação e backup. Seus custos iniciais incluem preparação, piloto, migração e operação paralela adicionais. Na alternativa C, os R$ 120.000 incluem R$ 80.000 de infraestrutura, R$ 25.000 de preparação e migração e R$ 15.000 de transição adicional; seu recorrente inclui colocation, suporte, operação e recuperação.

As contas são A: 36 × R$ 15.000; B: R$ 90.000 + 36 × R$ 12.000; e C: R$ 120.000 + 36 × R$ 10.000. A permanência otimizada já incorpora descontos e compromissos hipotéticos. Não há custos comuns omitidos do conjunto analisado, nem serviços de nuvem pública remanescentes na alternativa C. Esses pressupostos precisam ser substituídos por informações reais.

Para facilitar a comparação, os custos recorrentes finais são considerados constantes desde o primeiro mês e a operação paralela é um custo adicional já incluído na transição. Não há desconto a valor presente, inflação, reajustes, impostos adicionais, câmbio, financiamento ou valor residual. Supõe-se que o hardware tenha capacidade e suporte por todo o período. Um cronograma real deve contabilizar cada mês e incluir essas variáveis quando relevantes.

No cenário B, a diferença para permanecer na nuvem pública é de **R$ 18.000 em 36 meses**. Se a operação seletiva custar mais **R$ 500 por mês**, os dois cenários empatam em R$ 540.000. Alterações em renovação, conectividade, migração ou capacidade também podem inverter a conclusão. Confira uma decomposição da alternativa integral no [exemplo de TCO](/artigos/quanto-custa-nuvem-privada/).

## Riscos e evidências necessárias

| Risco ou pendência | Evidência necessária | Responsável a designar |
| --- | --- | --- |
| Aplicação sem suporte no destino | Confirmação escrita de suporte, versões e licenças. | Responsável pela aplicação e fornecedor. |
| Recuperação fora do limite | Restauração em ambiente isolado, tempo observado, perda de dados e aceite dos fluxos críticos. | Infraestrutura, responsável pela aplicação e negócio. |
| Falha ou custo do enlace entre ambientes | Teste de latência e interrupção; cotações de conectividade e tráfego. | Redes e responsáveis pelas aplicações. |
| Operação sem cobertura definida | Matriz de atividades, horários, alertas, escalonamento e custos acordados. | Liderança de TI e fornecedores. |
| Migração ou retorno com dados inconsistentes | Plano de virada e retorno, incluindo tratamento de gravações feitas no destino. | Responsáveis por aplicação, dados e mudança. |

## Próximos passos recomendados

1. Confirmar inventário, requisitos, cotações e responsáveis; revisar a comparação financeira com dados reais.
2. Definir critérios de aceite, janela, limites de recuperação e procedimento de retorno para uma VM representativa.
3. Contratar e executar o piloto somente após aprovação específica; registrar testes, custos e pendências.
4. Revisar a recomendação para as demais cargas depois do piloto, sem assumir que seu resultado se aplica automaticamente ao ERP.

O [checklist de piloto VMware](/artigos/checklist-piloto-migracao-vmware/) mostra como registrar testes e retorno. A [matriz de responsabilidades](/artigos/responsabilidades-nuvem-privada/) ajuda a definir quem executa e valida cada atividade.

Para registrar uma decisão com seus próprios dados, use o [modelo de parecer e checklist para liderança](/artigos/modelo-parecer-checklist-lideranca/).

## Como seria um estudo para sua empresa?

No [estudo de viabilidade de OpenStack](/servicos/cloud-privada-openstack/#estudo-de-viabilidade), o escopo, as cargas analisadas e as entregas são definidos em proposta. A recomendação pode ser manter o ambiente atual, migrar parte das cargas ou avaliar um piloto. A implantação e a execução de testes são etapas contratadas separadamente.
