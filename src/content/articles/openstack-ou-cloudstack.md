---
title: Como escolher entre OpenStack e Apache CloudStack?
description: Compare OpenStack e Apache CloudStack com os mesmos requisitos e testes de isolamento, automação, operação e recuperação.
---

OpenStack e Apache CloudStack permitem criar uma infraestrutura de nuvem para provisionar computação, rede e armazenamento. A escolha depende dos requisitos que a empresa precisa atender, das integrações disponíveis e de quem vai sustentar a plataforma. **Compare as duas com o mesmo cenário e registre o resultado de um piloto antes de decidir.**

Se a necessidade for apenas executar algumas máquinas virtuais, uma solução de virtualização mais simples pode ser suficiente. Antes de escolher uma plataforma de nuvem, confira [quando vale a pena migrar para nuvem privada](/artigos/quando-migrar-para-nuvem-privada/).

## O que muda entre as plataformas?

O OpenStack organiza a infraestrutura em serviços: por exemplo, Nova para computação, Neutron para rede e Cinder para volumes em bloco. A arquitetura, os componentes e a forma de implantação escolhidos determinam o trabalho de integração e operação. Consulte a [documentação oficial do OpenStack](https://docs.openstack.org/).

O Apache CloudStack usa um servidor de gerenciamento para orquestrar recursos como hosts, redes e armazenamento, oferecendo interfaces para administradores e usuários e uma API. A [documentação oficial do CloudStack](https://docs.cloudstack.apache.org/en/latest/conceptsandterminology/concepts.html) descreve sua arquitetura e as tecnologias suportadas.

Essas diferenças não definem uma vencedora por si só. A dificuldade, a compatibilidade e o custo dependem da versão, da arquitetura, das integrações e da experiência da equipe. Confirme o suporte para as versões e componentes propostos antes de contratar ou implantar.

## Um cenário para comparar as duas

Imagine uma empresa que precisa disponibilizar VMs para duas equipes. Cada equipe deve acessar apenas seus próprios recursos, criar uma VM a partir de uma imagem aprovada, conectá-la à rede autorizada e usar um volume persistente. A empresa precisa automatizar esse fluxo, atualizar a plataforma e recuperar a aplicação depois de uma falha.

Este cenário é **ilustrativo, não um teste já realizado**. Antes do piloto, defina os limites reais de indisponibilidade e perda de dados, o responsável pelo aceite e o orçamento. Use as mesmas condições nas duas avaliações:

- Capacidade equivalente de computação, armazenamento, rede e reserva, com os mesmos requisitos de redundância.
- Mesma aplicação de teste, imagem, volume de dados, perfis de usuários e fluxos de rede.
- Mesmos requisitos de backup, recuperação, segurança e integração com as ferramentas existentes.
- Versões, hipervisor, configuração, infraestrutura, ferramentas de implantação e equipe registrados. Se não forem idênticos, documente a diferença e seu impacto.
- Mesmo tempo de preparação permitido e mesmos critérios de aceite. Registre horas de implantação e aprendizado para compará-las depois.

Um laboratório isolado reduz o impacto dos testes. Não use dados de produção nem simule falhas em sistemas ativos sem um plano aprovado.

## Cinco testes iguais para OpenStack e CloudStack

| Teste | Execute nas duas plataformas | Aceite e evidência a registrar |
| --- | --- | --- |
| **1. Isolamento e permissões** | Crie dois projetos ou domínios equivalentes e usuários com permissões definidas. Tente acessar recursos da outra equipe e executar ações não autorizadas. | Acesso negado ou permitido conforme a matriz aprovada; guarde perfis, comandos, resultados e exceções. |
| **2. Rede, volume e capacidade** | Crie a VM, conecte-a à rede autorizada, associe um volume persistente e execute uma carga representativa. Verifique acesso permitido e bloqueado, desempenho e capacidade disponível. | Funcionamento e isolamento dentro dos limites previamente definidos; registre topologia, medições, erros e recursos utilizados. |
| **3. Provisionamento por API** | Automatize o mesmo fluxo de criação e remoção de VM, rede e volume para uma equipe autorizada. Repita o fluxo e trate falhas. | Fluxo reproduzível, sem privilégios além dos necessários; registre scripts, permissões, tempo, etapas manuais e falhas. |
| **4. Atualização** | Em cada laboratório, siga o procedimento de atualização apropriado à versão e arquitetura escolhidas. Planeje janela, verificação e retorno antes de iniciar. | Serviços e fluxo de provisionamento validados após a mudança; registre interrupção, horas, intervenções e resultado do retorno, se necessário. |
| **5. Falha e recuperação** | Em condições controladas, simule a mesma falha de host prevista no plano. Restaure o backup da aplicação e valide dados e serviço com o responsável. | Registre tempo de recuperação e perda de dados observados e compare-os aos limites aceitos. Anote passos manuais e problemas. |

Os testes de falha e restauração têm objetivos diferentes: a recuperação após uma falha de host não comprova, sozinha, que um backup pode ser restaurado. Repita o teste de restauração nas duas alternativas e guarde o aceite do responsável pela aplicação.

## Como transformar os resultados em decisão

Para cada teste, marque **atende, atende com ressalvas ou não atende**. Uma forma de organizar o parecer:

| Critério | OpenStack | CloudStack | Decisão |
| --- | --- | --- | --- |
| Isolamento e permissões | Resultado e evidência | Resultado e evidência | Atende ao requisito obrigatório? |
| Provisionamento e integrações | Resultado e ressalvas | Resultado e ressalvas | O fluxo pode ser sustentado pela equipe? |
| Atualização e recuperação | Tempo, perda e horas observados | Tempo, perda e horas observados | Cumpre os limites acordados? |
| Custo e operação | Cotação e responsáveis | Cotação e responsáveis | Qual alternativa é viável no período? |

Não atribua uma nota apenas pela quantidade de funcionalidades. Um requisito obrigatório não atendido — como isolamento ou recuperação — precisa ser resolvido antes da aprovação. Se as duas atenderem, compare integrações, disponibilidade de suporte, capacitação e esforço da equipe.

Para os custos, use a mesma capacidade, disponibilidade e período: inclua infraestrutura, licenças e suporte quando aplicáveis, implantação, migração, operação, backup e atualização. O artigo [quanto custa uma nuvem privada](/artigos/quanto-custa-nuvem-privada/) mostra uma comparação ilustrativa em 36 meses.

## Perguntas frequentes

<details class="faq-item">
<summary>Qual é mais fácil de operar?</summary>
<p>Depende da experiência da equipe, da arquitetura, dos componentes e das ferramentas escolhidas. Meça o tempo de implantação, atualização e recuperação no mesmo cenário; inclua o aprendizado necessário.</p>
</details>

<details class="faq-item">
<summary>Qual é mais barato?</summary>
<p>Não há resposta única. Compare custos e esforço ao longo do mesmo período e com requisitos equivalentes. Uma plataforma sem custo de licença ainda exige infraestrutura, operação e, quando contratados, suporte e serviços especializados.</p>
</details>

<details class="faq-item">
<summary>O piloto garante que a produção terá o mesmo resultado?</summary>
<p>Não. Um piloto ajuda a identificar riscos, mas pode não reproduzir a escala, as integrações ou as falhas de produção. Registre essas diferenças e valide a arquitetura final antes de avançar.</p>
</details>

## Próximo passo

Se você precisa decidir se uma nuvem privada faz sentido para suas cargas, conheça o [estudo de viabilidade de OpenStack](/servicos/cloud-privada-openstack/#estudo-de-viabilidade). O estudo considera requisitos, alternativas, custos e responsabilidades; sua recomendação pode ser manter o ambiente atual.
