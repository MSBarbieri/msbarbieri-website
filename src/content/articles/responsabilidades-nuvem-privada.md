---
title: "Quem cuida do quê em uma nuvem privada?"
description: Use uma matriz de responsabilidades para definir quem opera infraestrutura, plataforma, backup, recuperação e aplicações.
---

Em uma nuvem privada, a responsabilidade pela infraestrutura pode ser dividida entre a empresa, um fornecedor de infraestrutura e uma equipe de suporte. Antes de contratar ou migrar, registre **quem decide, quem executa e quem valida cada atividade** — especialmente backup, recuperação e operação das aplicações.

Uma matriz de responsabilidades ajuda a encontrar lacunas. Ela deve acompanhar o contrato e o ambiente real: contratar colocation, suporte à plataforma ou uma solução de backup não significa automaticamente que alguém testará a recuperação do ERP.

## Comece pelas camadas

- **Infraestrutura física:** servidores, armazenamento, equipamentos de rede, energia, espaço e conectividade.
- **Plataforma de nuvem:** serviços de gerenciamento, provisionamento, rede e armazenamento virtual, capacidade e atualizações da plataforma.
- **Sistemas e aplicações:** máquinas virtuais, sistemas operacionais, bancos de dados, ERP, integrações e dados.
- **Backup e recuperação:** políticas, execução das cópias, monitoramento, restauração, testes e aceite do negócio.

A mesma empresa pode assumir mais de uma camada; uma camada também pode envolver várias equipes. O importante é nomear responsáveis por atividades concretas e pelas passagens entre elas.

## Exemplo de matriz de responsabilidades

O exemplo abaixo é **ilustrativo**. Suponha que o cliente seja proprietário dos servidores em colocation, tenha contratado uma equipe para apoiar a plataforma e mantenha um fornecedor para o ERP. O contrato real pode distribuir as atividades de outra forma. “Cliente” representa alguém nomeado pela empresa, não uma pessoa específica presumida.

| Atividade | Quem executa neste exemplo | Quem valida ou decide | O que deixar registrado |
| --- | --- | --- | --- |
| Energia, espaço e acesso físico | Provedor de colocation | Cliente | Horários, acesso, limites e contato para incidentes. |
| Servidores e troca de componentes | Equipe de infraestrutura do cliente ou assistência contratada | Cliente | Garantia, peças, prazo contratado e quem autoriza a troca. |
| Conectividade externa | Provedor de conectividade | Cliente | Ponto de atendimento, cobertura e como escalar falhas. |
| Atualizações e saúde da plataforma | Equipe de plataforma contratada, conforme escopo | Cliente aprova janelas e riscos | Versões, atividades, janela, retorno e exclusões. |
| Rede virtual, permissões e capacidade | Equipe de plataforma ou cliente, conforme a tarefa acordada | Cliente aprova regras e capacidade | Quem solicita, aprova, executa e monitora cada mudança. |
| Sistema operacional e banco de dados | Equipe designada pelo cliente ou fornecedor contratado | Responsável pela aplicação | Atualizações, licenças, compatibilidade e janela. |
| Política e execução dos backups | Responsável pelo backup designado pelo cliente | Negócio define limites e aprova política | O que é copiado, frequência, retenção, local e alertas. |
| Restauração técnica | Responsável pelo backup designado pelo cliente | Responsável pela aplicação valida | Quem aciona e executa, acessos, procedimento e evidências. |
| Teste de recuperação do ERP | Equipe de backup restaura; responsável pelo ERP testa os fluxos | Responsável de negócio aceita ou reprova | Cenário, tempo observado, dados recuperados, pendências e aceite. |
| Aplicação, dados e integrações | Equipe do cliente e fornecedor do ERP conforme seus contratos | Responsável pelo ERP e pelo negócio | Suporte, alterações, validação, licenças e contatos. |
| Incidente entre camadas | Equipe que recebe o chamado aciona as demais | Coordenador designado pelo cliente | Canal inicial, escalonamento, comunicação e responsável pela coordenação. |

As funções dessa tabela são exemplos para uma conversa de escopo; elas não atribuem automaticamente essas obrigações à M de S Barbieri nem a qualquer provedor. Defina nomes ou funções, substitutos e contratos para seu ambiente.

## Backup: separar cópia, restauração e aceite

Uma política de backup deve indicar quais dados são protegidos, a frequência, a retenção, o local das cópias e quem acompanha falhas. Isso ainda deixa duas perguntas: **quem executa a restauração quando ela é necessária e quem confirma que a aplicação voltou a funcionar?**

O responsável pelo negócio deve definir os limites aceitáveis de indisponibilidade e perda de dados. A equipe técnica executa e documenta os testes previstos; o responsável pela aplicação valida os dados e os fluxos essenciais. Para uma ficha prática, veja [quanto tempo sua empresa pode ficar sem o ERP](/artigos/recuperacao-erp-antes-de-migrar/).

## Como fechar uma matriz para o seu ambiente

1. **Liste os serviços e as aplicações críticas.** Inclua dependências como banco de dados, rede, identidade, integrações e cópias de segurança.
2. **Nomeie quem decide e quem executa.** Para cada atividade, registre uma função responsável e um substituto; quando houver mais de uma equipe, divida as tarefas de forma explícita.
3. **Defina acionamento e cobertura.** Documente canal, horários, prioridades, escalonamento e quem coordena incidentes que envolvam vários fornecedores. Prazos de resposta e de resolução devem ser acordados separadamente.
4. **Combine evidência e validação.** Defina como serão aprovadas atualizações, registradas mudanças e testadas restaurações; inclua os responsáveis da aplicação e do negócio.
5. **Revise contrato e custos.** Confira o que está incluído, as exclusões, os serviços de terceiros e o custo das atividades que ficaram com o cliente. Atualize a matriz após mudanças no ambiente ou nos fornecedores.

Documente a divisão por camada e atividade e revise-a com todos os envolvidos. Uma matriz só é útil quando corresponde às obrigações e aos contatos efetivamente acordados.

## Perguntas frequentes

<details class="faq-item">
<summary>O provedor de colocation administra minha nuvem?</summary>
<p>Não necessariamente. Colocation pode envolver espaço, energia e acesso físico, enquanto servidores e software permanecem sob outras responsabilidades. Verifique o contrato e a proposta do fornecedor.</p>
</details>

<details class="faq-item">
<summary>Suporte à plataforma inclui backup e testes de restauração?</summary>
<p>Só se essas atividades estiverem previstas no escopo. Mesmo quando um fornecedor executa a restauração, confirme quem valida a aplicação e quem aprova o resultado.</p>
</details>

<details class="faq-item">
<summary>Quem responde se vários fornecedores estiverem envolvidos em uma falha?</summary>
<p>Defina previamente quem recebe o chamado, quem coordena o incidente e como cada fornecedor é acionado. Esses papéis, horários e limites dependem dos acordos firmados.</p>
</details>

## Próximo passo

O [estudo de viabilidade de OpenStack](/servicos/cloud-privada-openstack/#estudo-de-viabilidade) considera requisitos, custos e responsabilidades de operação antes de uma decisão. O estudo é contratado separadamente; implantação, execução de backups, testes e suporte contínuo dependem de escopo e contratação próprios.
