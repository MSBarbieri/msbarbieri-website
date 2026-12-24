---
title: "CPD próprio, colocation ou nuvem: onde sua empresa deve rodar cada sistema?"
description: Compare custos, conectividade, recuperação e responsabilidades antes de escolher entre CPD próprio, colocation e nuvem.
---

A melhor localização depende de cada aplicação, de suas dependências e de quem pode operar e recuperar a infraestrutura. **Um CPD próprio, colocation e nuvem pública podem coexistir**: a empresa não precisa mover todos os sistemas para o mesmo lugar.

Comece identificando o que precisa ficar próximo aos usuários ou equipamentos, o que depende de uma conexão externa e quais custos e responsabilidades sua equipe consegue assumir. Compare os cenários com os mesmos requisitos de disponibilidade, desempenho e recuperação.

## O que cada alternativa significa?

- **CPD próprio:** servidores e equipamentos ficam em uma instalação da empresa. Ela precisa definir como serão sustentados espaço, energia, climatização, acesso físico, rede e manutenção.
- **Colocation:** os equipamentos ficam em um datacenter de terceiros. Espaço, energia e outros serviços dependem do contrato; propriedade e operação dos servidores podem continuar com a empresa ou outro fornecedor.
- **Nuvem pública:** a empresa contrata recursos de um provedor, como AWS ou Google Cloud. A divisão de responsabilidades varia conforme os serviços e contratos escolhidos.

Uma nuvem privada é um **modelo de infraestrutura**, que pode ser instalado em um CPD próprio, em colocation ou em infraestrutura hospedada, conforme a arquitetura e o contrato. Um servidor local ou um rack em colocation não se torna automaticamente uma nuvem privada. Veja também como comparar [infraestrutura compartilhada e dedicada](/artigos/infraestrutura-compartilhada-ou-dedicada/).

## Comparação por critérios

| Critério | CPD próprio | Colocation | Nuvem pública |
| --- | --- | --- | --- |
| **Custos a levantar** | Equipamentos, espaço, energia, climatização, manutenção, conectividade e equipe. | Equipamentos próprios ou contratados, rack, energia, conectividade, deslocamento, suporte e equipe. | Consumo, compromissos e descontos, serviços gerenciados, armazenamento, tráfego e equipe. |
| **Conectividade** | A proximidade do escritório pode ajudar cargas locais, mas filiais e serviços externos dependem da rede e dos enlaces. | Considere os enlaces entre escritório, datacenter e demais ambientes; meça latência e capacidade. | Considere a conexão dos usuários e dependências até a região escolhida, além de tráfego e disponibilidade dos enlaces. |
| **Infraestrutura física** | A empresa organiza as condições prediais e a manutenção, com os fornecedores contratados. | O datacenter fornece o que estiver contratado; servidores e componentes podem permanecer sob responsabilidade do cliente. | O provedor opera a infraestrutura subjacente do serviço contratado; o cliente continua responsável por aspectos definidos no contrato. |
| **Operação e recuperação** | Defina quem monitora, atualiza, executa backups e recupera cada camada. | Divida tarefas entre cliente, datacenter e demais fornecedores; teste a restauração no local previsto. | Verifique o que o provedor gerencia e quem cuida de dados, configuração, aplicações e recuperação. |

Nenhuma dessas alternativas garante recuperação, menor latência ou menor custo por si só. Verifique a arquitetura, as medições, o contrato e os resultados dos testes.

## Exemplo fictício: uma decisão para cada carga

Uma empresa possui escritório, filiais e aplicações na nuvem. O objetivo é melhorar a continuidade e entender onde cada sistema deve funcionar. Os exemplos abaixo são ilustrativos, sem preço ou resultado garantido.

| Carga | Hipótese inicial | O que confirmar |
| --- | --- | --- |
| Sistema ligado a equipamentos do escritório | Avaliar permanência local se precisar funcionar durante falha do enlace. | Dependências reais de internet, energia, rede local, backup e recuperação. |
| ERP usado por escritório e filiais | Comparar colocation e nuvem com a opção atual. | Latência até usuários e banco, suporte do fornecedor, integrações e tempo de recuperação aceito. |
| Aplicação que usa serviços gerenciados | Avaliar permanência otimizada na nuvem pública. | Custos, descontos, integrações, tráfego e esforço de substituir serviços. |
| Backup do ERP | Manter cópia e recuperação planejadas fora da falha que se quer enfrentar. | Retenção, acesso, isolamento, tempo de recuperação e teste de restauração. |

A hipótese deve ser revista se uma dependência, custo ou teste contrariar as premissas. Uma aplicação que parece local pode depender de autenticação, licenças ou banco de dados acessíveis apenas pela rede externa.

## Conectividade: o que acontece se o enlace cair?

Desenhe o caminho entre usuários, aplicações, dados e fornecedores. Para cada percurso, registre latência aceitável, volume e horário de tráfego, capacidade, criptografia e o comportamento esperado em caso de falha. Verifique se os caminhos redundantes são realmente independentes, incluindo equipamentos, operadoras e instalações.

Uma VPN pela internet ou uma conexão dedicada pode ser adequada dependendo dos requisitos e do contrato. Teste a disponibilidade e o desempenho necessários antes de escolher; a [orientação de redes híbridas da AWS](https://docs.aws.amazon.com/wellarchitected/latest/hybrid-networking-lens/cost-effective-resources.html) recomenda dimensionar a conectividade por carga de trabalho. Em ambientes distribuídos, a latência também depende do caminho e da distância entre os locais, conforme a [documentação do Google Cloud](https://docs.cloud.google.com/architecture/hybrid-multicloud-patterns-and-practices/distributed-patterns).

Para uma integração entre locais, combine quem administra os enlaces, as configurações de rede, os acessos e o atendimento a falhas. Em um piloto, teste a indisponibilidade de cada caminho de forma controlada e valide se a aplicação continua atendendo aos requisitos.

## Compare o custo completo no mesmo período

Para cada alternativa, registre custos iniciais, recorrentes e de transição: compra ou substituição de equipamentos, espaço e energia, contratos de conectividade, licenças, serviços gerenciados, backups, operação, migração, operação paralela e testes. Inclua impostos e reajustes quando aplicáveis e evite contar duas vezes a mesma despesa.

Compare propostas com os mesmos requisitos de capacidade, disponibilidade e recuperação. Em nuvem, considere descontos e compromissos atuais e quaisquer custos que continuem após a migração. Tráfego entre ambientes pode gerar cobranças; consulte os contratos e as condições do serviço. Veja um [exemplo de TCO em 36 meses](/artigos/quanto-custa-nuvem-privada/) com premissas e análise de sensibilidade.

## Quem cuida do quê?

Antes da contratação, defina quem compra e mantém os servidores, administra a rede e a plataforma, recebe alertas, executa backups e restaurações e valida as aplicações. Se houver vários fornecedores, nomeie quem coordena o incidente e como ocorre o escalonamento.

O artigo [quem cuida do quê em uma nuvem privada](/artigos/responsabilidades-nuvem-privada/) traz uma matriz ilustrativa para adaptar aos seus contratos. Confirme também quem realiza serviços prediais, elétricos e de climatização: essas atividades não estão incluídas automaticamente em um projeto de infraestrutura de TI.

## Ficha para comparar cada aplicação

| Pergunta | Registrar para a decisão |
| --- | --- |
| Onde estão usuários, dados e integrações? | Locais, dependências e caminhos de rede. |
| O que ocorre sem conectividade ou energia? | Impacto no negócio e operação possível durante a falha. |
| O que é aceitável perder? | Tempo máximo de indisponibilidade, perda de dados e responsável pelo aceite. |
| Quanto custa cada cenário? | Valores iniciais, recorrentes e de transição, período e premissas. |
| Quem executa e quem valida? | Responsáveis por infraestrutura, aplicação, backup, recuperação e incidentes. |
| O que precisa ser testado? | Latência, capacidade, falha de enlace, restauração, aplicação e retorno. |

## Próximo passo

Para planejar o ambiente físico e a conectividade entre locais, conheça os serviços de [CPD, colocation e redes corporativas](/servicos/infraestrutura-de-redes/). Se a dúvida incluir uma plataforma de nuvem privada, o [estudo de viabilidade de OpenStack](/servicos/cloud-privada-openstack/#estudo-de-viabilidade) ajuda a comparar cargas, custos e responsabilidades antes da decisão.
