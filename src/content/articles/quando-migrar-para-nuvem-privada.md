---
title: Quando vale a pena migrar para nuvem privada?
description: Avalie cargas da AWS e do Google Cloud, compare custos e dependências e decida o que manter, mover ou redesenhar.
---

Uma nuvem privada merece avaliação quando há uma necessidade concreta de controle, conectividade, capacidade ou previsibilidade e uma equipe ou parceiro pode operar e recuperar o ambiente. A decisão deve ser feita **por carga de trabalho**: algumas podem ser boas candidatas à migração, enquanto outras fazem mais sentido na AWS ou no Google Cloud.

Antes de escolher uma plataforma, compare também a permanência otimizada na nuvem atual e, quando relevante, infraestrutura hospedada por terceiros. O custo da máquina virtual é apenas uma parte da conta.

## O que significa manter, mover ou redesenhar?

- **Manter:** a carga continua onde está; pode haver oportunidades para ajustar recursos e custos sem uma migração.
- **Mover:** uma carga é candidata a executar no novo ambiente com adaptações avaliadas e testadas. A candidatura não garante suporte, economia ou ausência de parada.
- **Redesenhar:** dependências, dados ou componentes precisam mudar antes de uma possível migração. Se o esforço não compensar, manter a carga pode ser a melhor decisão.

O primeiro passo é levantar consumo normal e picos, armazenamento, rede, integrações, requisitos de recuperação, licenças e responsáveis por cada aplicação. O inventário deve incluir bancos de dados, filas, identidade e outros serviços de apoio, como recomenda a [documentação de avaliação de workloads do Google Cloud](https://docs.cloud.google.com/architecture/migration-to-gcp-assessing-and-discovering-your-workloads).

## Exemplo fictício: uma decisão diferente para cada carga

Uma empresa usa AWS e Google Cloud. Ela quer entender se uma nuvem privada permitiria maior controle sobre parte da infraestrutura. Os exemplos abaixo são ilustrativos; não são recomendações universais nem um caso de cliente.

| Carga | Decisão inicial | Por quê? | O que confirmar antes de avançar |
| --- | --- | --- | --- |
| **Manter: aplicação na AWS com banco Amazon RDS** | Manter na AWS e avaliar otimização. | O banco gerenciado e suas rotinas fazem parte da operação; separar a aplicação do banco pode criar dependência de rede. | Uso, contratos e descontos, custo total, latência, recuperação e responsáveis. |
| **Mover: VMs de processamento no Compute Engine** | Avaliar migração seletiva para nuvem privada. | A carga tem demanda estável e dependências conhecidas no exemplo. | Compatibilidade e suporte, capacidade, backup, teste de restauração, janela e custo de operação no destino. |
| **Redesenhar: serviço orientado a eventos na AWS** | Analisar as integrações antes de decidir onde executar. | A aplicação depende de serviços gerenciados e não deve ser tratada como uma VM isolada. | APIs, filas, identidade, observabilidade, mudanças na aplicação e quem operará os componentes substitutos. |
| **Manter ou redesenhar: aplicação no Google Cloud com Cloud SQL** | Manter o conjunto inicialmente; estudar mudanças se houver justificativa. | O banco gerenciado é uma dependência operacional e funcional da aplicação. | Suporte do fornecedor, tarefas de banco, disponibilidade, desempenho e custo de uma alternativa. |

Se uma VM for movida e continuar acessando um banco na nuvem pública, teste a latência e o comportamento em caso de falha do enlace. Considere também o custo de transferência recorrente e de migração; as cobranças dependem do serviço, do percurso e do contrato. Consulte as referências de transferência da [AWS](https://docs.aws.amazon.com/cur/latest/userguide/cur-data-transfers-charges.html) e de [conectividade do Google Cloud](https://docs.cloud.google.com/architecture/migration-to-google-cloud-building-your-foundation).

## Compare alternativas com os mesmos requisitos

Compare, para o mesmo período, a nuvem pública atual **depois de possíveis otimizações**, uma nuvem privada e, quando adequada, uma opção hospedada. Use requisitos equivalentes de desempenho, disponibilidade, segurança e recuperação.

- **Nuvem atual:** consumo, descontos e compromissos contratuais, serviços gerenciados, tráfego e operação.
- **Nuvem privada:** servidores, armazenamento, rede, energia ou colocation, conectividade, licenças, capacidade de reserva, backups e equipe.
- **Transição:** preparação, migração de dados, testes, operação em paralelo, treinamento e retorno ao ambiente anterior.
- **Depois da mudança:** manutenção, atualizações, suporte e substituição de hardware ao longo do período escolhido.

Veja um [exemplo de TCO em 36 meses](/artigos/quanto-custa-nuvem-privada/). Registre cotações e premissas e teste como a decisão muda se os custos de operação aumentarem ou se a migração atrasar. Nuvem privada não é automaticamente mais barata; uma análise sem dados suficientes deve apresentar suas limitações.

## Quando é melhor esperar ou manter na nuvem pública?

Pode ser melhor permanecer no ambiente atual quando a aplicação depende de serviços gerenciados difíceis de substituir, quando o fornecedor não confirma suporte no destino, ou quando a equipe ainda não tem capacidade de operar e recuperar a infraestrutura. Uma demanda variável também merece comparação com as opções de dimensionamento da nuvem atual antes de reservar capacidade própria.

OpenStack pode ser útil quando há necessidade de organizar recursos, automatizar o provisionamento e atender diferentes equipes. Se a empresa precisa apenas executar algumas VMs, uma plataforma de virtualização mais simples pode ser suficiente. Escolha a tecnologia depois de identificar os requisitos e as responsabilidades.

## O que provar antes de migrar uma carga?

1. **Suporte e dependências:** confirme com o responsável pela aplicação e seu fornecedor se o destino é suportado e quais integrações precisam ser mantidas.
2. **Recuperação:** defina o tempo de indisponibilidade e a perda de dados aceitáveis; execute e registre um teste de restauração no destino.
3. **Operação:** nomeie quem cuida de atualizações, alertas, backups, capacidade e recuperação e inclua esse custo na comparação.
4. **Piloto e retorno:** teste uma carga representativa, registre critérios de aceite e interrupção e defina responsáveis e procedimentos de retorno antes da mudança em produção.

O estudo pode recomendar otimizar a nuvem atual, manter um ambiente híbrido ou avançar para um piloto. Para avaliar as cargas da sua empresa, conheça o [estudo de viabilidade de OpenStack](/servicos/cloud-privada-openstack/#estudo-de-viabilidade). Se a necessidade de uma plataforma de nuvem privada já estiver clara, veja [como escolher entre OpenStack e Apache CloudStack](/artigos/openstack-ou-cloudstack/).
