---
title: "Renovação VMware: manter, Proxmox ou OpenStack?"
description: Compare renovar o VMware, migrar para Proxmox ou avaliar OpenStack. Veja custos, dependências e testes antes do vencimento.
---

Se a sua empresa precisa continuar executando máquinas virtuais e está avaliando trocar de hipervisor, comece comparando a renovação do VMware com um piloto de Proxmox. Se várias equipes precisam provisionar máquinas, redes e armazenamento por conta própria, avalie também uma plataforma de nuvem privada, como OpenStack.

**Você não precisa escolher o mesmo destino para todas as aplicações.** Uma migração seletiva pode manter no VMware as cargas cujo suporte ainda não foi confirmado em outro ambiente e levar outras para uma plataforma diferente. A escolha depende do contrato, das aplicações, do custo completo e da capacidade de operar e recuperar cada ambiente.

## Três caminhos para avaliar antes da renovação

| Caminho | Quando considerar | O que precisa ser confirmado | O que pode impedir a escolha |
| --- | --- | --- | --- |
| **Renovar ou ajustar o VMware** | Há aplicações com suporte restrito ao ambiente atual, pouco tempo para testes ou uma proposta competitiva de renovação. | Data, preço, escopo e suporte na proposta; capacidade e vida útil da infraestrutura. | Renovação incompatível com o orçamento ou com o escopo necessário. |
| **Migrar cargas selecionadas para Proxmox** | O objetivo principal é executar e administrar VMs, sem necessidade clara de uma plataforma de nuvem privada. | Compatibilidade, suporte das aplicações, backup, restauração e custo de operar os ambientes. | Falta de suporte, recuperação fora do prazo aceitável ou ausência de responsável pela operação. |
| **Avaliar OpenStack para nuvem privada** | Há demanda por autosserviço, automação por API, isolamento entre projetos ou controle do provisionamento. | Arquitetura, custos de implantação e operação, responsável pela plataforma e resultado do piloto. | Complexidade e custo operacional superiores aos benefícios para as necessidades reais. |

Esses caminhos podem coexistir. Por exemplo, uma empresa pode renovar um ambiente VMware reduzido para aplicações específicas e migrar outras cargas gradualmente, desde que a proposta e a operação simultânea caibam no plano.

Hyper-V pode entrar na comparação quando o modelo de operação e licenciamento fizer sentido para a equipe. Se o requisito for uma plataforma de nuvem privada, o Apache CloudStack é outra opção: sua [documentação](https://docs.cloudstack.apache.org/en/latest/conceptsandterminology/concepts.html) descreve provisionamento e API. Uma infraestrutura hospedada também pode ser considerada quando a empresa quer reduzir sua responsabilidade direta por servidores físicos; examine suporte, recuperação, conectividade e portabilidade no contrato.

## VMware ou Proxmox: o que testar?

Se a necessidade principal é substituir o hipervisor e continuar executando VMs, um piloto pode verificar se o destino atende às aplicações e à equipe. A Proxmox disponibiliza um [assistente de importação de VMs do VMware ESXi](https://proxmox.com/en/services/training-courses/videos/proxmox-virtual-environment/proxmox-ve-import-wizard-for-vmware), mas a existência do importador não comprova suporte da aplicação nem recuperação dentro do prazo necessário.

Antes de aprovar a migração, teste uma VM representativa e confirme o funcionamento da aplicação e de suas integrações, o suporte do fornecedor no destino, o backup, a restauração e quem operará o ambiente. Registre também o procedimento de retorno se a virada falhar.

## Quando OpenStack faz sentido — e quando pode ser excessivo

O OpenStack merece avaliação quando a empresa precisa oferecer infraestrutura como serviço para equipes ou projetos, com provisionamento por API, acesso delegado ou organização de recursos. A decisão envolve também rede, armazenamento, segurança e operação. O [guia de migração para OpenStack](https://www.openstack.org/vmware-migration-to-openstack/vmware-to-openstack-migration-guide/) apresenta questões de planejamento e dependências para essa mudança.

Por outro lado, **OpenStack pode ser excessivo se a empresa precisa apenas de um ambiente estável para executar algumas VMs** e não tem uma necessidade que justifique a camada adicional de serviços e operação. Se uma solução de virtualização atender aos requisitos de disponibilidade, suporte e recuperação, ela pode ser mais adequada.

Se a necessidade de uma plataforma de nuvem privada já estiver clara, veja [como escolher entre OpenStack e Apache CloudStack](/artigos/openstack-ou-cloudstack/).

## Exemplo fictício: renovar tudo ou migrar parte das cargas?

Uma empresa de médio porte precisa decidir antes da renovação. Seu ERP tem suporte confirmado apenas no VMware; outras VMs podem ser candidatas à migração. A TI precisa manter a recuperação operacional sem depender de uma equipe nova.

A recomendação inicial é **manter o ERP no VMware e testar uma VM representativa no Proxmox**. A migração das demais cargas só seria aprovada após confirmar o valor da renovação reduzida, o custo operacional e o teste de recuperação.

| Cenário | Transição | Custo recorrente | Total em 36 meses |
| --- | ---: | ---: | ---: |
| Renovar e manter o ambiente atual | R$ 0 | R$ 12.000/mês | **R$ 432.000** |
| Manter o ERP no VMware e migrar as demais cargas elegíveis | R$ 90.000 | R$ 8.500/mês | **R$ 396.000** |

A transição inclui piloto, migração e operação paralela. O valor recorrente inclui licenças remanescentes, operação das plataformas e backups. O exemplo pressupõe que ambos os cenários atendem aos mesmos requisitos de disponibilidade e recuperação e que o hardware tem capacidade e suporte suficientes por todo o período.

Para comparar outros componentes de infraestrutura, veja também [quanto custa uma nuvem privada](/artigos/quanto-custa-nuvem-privada/).

A diferença é de **R$ 36.000 em três anos**. Se o cenário misto exigir mais **R$ 1.000 por mês** de operação, os custos se igualam em R$ 432.000. Se a renovação do ambiente reduzido custar mais do que o previsto, a comparação deve ser refeita.

Os valores são ilustrativos: não representam cotação, preço de mercado ou promessa de economia e não incluem desconto a valor presente. Antes de decidir, confirme propostas, impostos, reajustes e eventual troca de hardware. A economia projetada não substitui suporte e recuperação validados.

Nesse exemplo, não há necessidade identificada de autosserviço, API ou isolamento entre equipes. Se esses requisitos surgirem, prepare uma terceira alternativa com cotação e testes próprios; não reutilize os custos atribuídos ao Proxmox como se fossem os do OpenStack.

## O que verificar antes de decidir

Comece pela data real de renovação e reserve tempo para propostas, piloto, recuperação e aprovação da mudança.

1. **Renovação:** obtenha por escrito data, preço e suporte. Se o plano depender de um ambiente menor, confirme que essa opção está disponível e quanto custa.
2. **Aplicações:** identifique fornecedores e integrações. Mantenha no ambiente atual as cargas cujo suporte no destino não foi confirmado.
3. **Recuperação:** combine com o responsável pela aplicação o tempo de indisponibilidade e a perda de dados aceitáveis; execute e registre uma restauração de uma carga representativa e obtenha o aceite.
4. **Operação:** nomeie responsáveis por atualizações, alertas, capacidade, backup e recuperação. Inclua essas horas ou contratos na conta.
5. **Virada e retorno:** documente janela, responsáveis, condições para interromper a mudança e procedimento de retorno ao ambiente anterior.

Use o [checklist de piloto de migração VMware](/artigos/checklist-piloto-migracao-vmware/) para registrar testes, critérios de aceite e plano de retorno.

Se não houver tempo para completar os testes antes do vencimento, procure uma opção de continuidade com preço e suporte confirmados.

## Perguntas frequentes

<details class="faq-item">
<summary>Preciso migrar tudo antes da renovação?</summary>
<p>Não necessariamente. Pode ser possível renovar um ambiente menor e migrar por etapas. Confirme por escrito as condições e o preço dessa opção.</p>
</details>

<details class="faq-item">
<summary>Posso reaproveitar os servidores atuais?</summary>
<p>Talvez. Verifique a compatibilidade com o destino, a capacidade, o suporte do hardware e a eventual substituição. Considere também a capacidade necessária durante a operação paralela.</p>
</details>

<details class="faq-item">
<summary>OpenStack é necessário para substituir VMware?</summary>
<p>Não. Se a necessidade principal é executar e administrar VMs, uma solução de virtualização pode ser suficiente. OpenStack merece avaliação quando requisitos como autosserviço, APIs e organização de recursos justificam sua operação.</p>
</details>

<details class="faq-item">
<summary>O importador de VMs preserva meu plano de recuperação?</summary>
<p>Não automaticamente. O plano depende da solução de backup, das configurações e de testes no destino. Faça uma restauração e obtenha o aceite do responsável pela aplicação antes da virada.</p>
</details>

## Converse sobre sua renovação

Um estudo de viabilidade ajuda a organizar as alternativas por carga, comparar custos e riscos e definir o que precisa ser comprovado. Para iniciar a conversa, informe o mês da renovação, a quantidade de servidores físicos e uma aplicação crítica. Não é necessário enviar credenciais ou exportações detalhadas de custos no primeiro contato.

[Conheça o estudo de viabilidade](/servicos/cloud-privada-openstack/#estudo-de-viabilidade).
