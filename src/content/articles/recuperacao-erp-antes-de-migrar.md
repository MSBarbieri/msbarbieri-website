---
title: "Quanto tempo sua empresa pode ficar sem o ERP?"
description: Defina limites de parada e perda de dados e aprenda a validar a recuperação do ERP antes de migrar a infraestrutura.
---

Antes de migrar o ERP, combine com as áreas que dependem dele **quanto tempo a operação pode ficar parada e quantos dados podem ser perdidos**. Depois, teste uma restauração em ambiente isolado e peça ao responsável pelo sistema que valide as funções essenciais. Ter um backup registrado como concluído não prova, por si só, que o ERP voltará a operar dentro do prazo necessário.

O objetivo não é escolher um número padrão: faturamento, estoque, financeiro e integrações podem ter impactos diferentes. Os limites devem ser definidos pelo negócio e testados nas condições previstas para a recuperação.

## Duas perguntas para definir os limites

- **Quanto tempo o ERP pode ficar indisponível?** O objetivo de tempo de recuperação, ou **RTO**, é o intervalo máximo aceitável entre a interrupção e a restauração do serviço.
- **Quanto trabalho pode ser perdido?** O objetivo de ponto de recuperação, ou **RPO**, expressa o intervalo máximo aceitável entre o último ponto recuperável e a interrupção. Ele representa a perda de dados tolerada em tempo, não a duração da restauração.

Esses conceitos são detalhados na [documentação da AWS sobre objetivos de recuperação](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr-objectives.html). Além do tempo, avalie quais transações precisariam ser refeitas, quem poderá refazê-las e quais integrações serão afetadas.

## Exemplo fictício: o que precisa ser comprovado

Uma empresa define, para um cenário específico, **RTO de até 4 horas** e **RPO de até 30 minutos**. Em um teste controlado, a interrupção é registrada às 10h e a aplicação restaurada é validada às 12h20. O ponto de recuperação utilizado contém dados até 9h45.

| Medida | Objetivo | Resultado do teste | Avaliação |
| --- | --- | --- | --- |
| Tempo de recuperação | Até 4 horas | 2 horas e 20 minutos | Dentro do limite para esse teste. |
| Perda de dados em tempo | Até 30 minutos | 15 minutos entre o ponto recuperado e a interrupção | Dentro do limite para esse teste. |

Os números e o cenário são fictícios; não representam um ERP específico nem uma garantia. A aprovação também depende de confirmar a integridade dos dados, os fluxos de negócio e as integrações. Um resultado isolado não prova que todas as falhas futuras serão recuperadas da mesma forma.

## O que incluir no teste de recuperação

1. **Defina o cenário e os responsáveis.** Identifique a aplicação, banco de dados, integrações, ambiente de origem e destino, pessoa que executa o teste e responsável de negócio que dará o aceite.
2. **Confirme o ponto de recuperação.** Registre data e hora dos dados recuperáveis, onde a cópia está guardada, credenciais e chaves necessárias, além das condições de acesso.
3. **Prepare um ambiente isolado.** Evite que o ERP restaurado envie mensagens, processe pagamentos ou altere sistemas de produção. Use dados e acessos autorizados para o teste.
4. **Restaure os componentes necessários.** Inclua, conforme o caso, aplicação, banco de dados, arquivos, configurações, certificados e dependências. Registre a sequência e os comandos ou procedimentos usados.
5. **Meça o tempo completo.** Para comparar com o RTO, registre o momento simulado da interrupção, a detecção e o acionamento, a preparação do ambiente, a restauração e a validação do serviço pelo responsável. Não conte apenas a cópia dos arquivos.
6. **Valide dados e operação.** Confira a integridade da base e os fluxos críticos acordados, como consulta, lançamento ou fechamento de uma operação de teste. Verifique também as integrações necessárias.
7. **Registre a decisão.** Compare tempos, perda de dados e resultados funcionais com os limites. Guarde as evidências, pendências e o aceite ou reprovação.

O [Google Cloud recomenda avaliar integridade dos dados, RTO e RPO](https://docs.cloud.google.com/architecture/framework/reliability/perform-testing-for-recovery-from-data-loss) nos testes de recuperação. A configuração concreta, os procedimentos suportados e as dependências devem ser confirmados com os fornecedores da aplicação e da infraestrutura.

## Ficha de aceite para a equipe preencher

| Item | Registro |
| --- | --- |
| Aplicação e cenário de falha | ERP, componentes, ambiente e hipótese testada. |
| Responsáveis | Execução, validação da aplicação e aprovação do negócio. |
| Limites aprovados | RTO, RPO e fluxos críticos que precisam funcionar. |
| Ponto e origem da cópia | Data e hora dos dados recuperáveis, localização e método. |
| Medições | Horário da interrupção simulada, acionamento e validação; tempo total e perda de dados observados. |
| Evidências | Registros do teste, resultado das integrações, erros e localização da documentação. |
| Decisão | Aprovado ou reprovado, ressalvas, responsáveis, prazo de correção e data da próxima validação. |

Se algum limite obrigatório não for atendido, registre a falha e corrija o plano antes de aprovar a migração. Se o teste não incluiu detecção, acionamento ou alguma integração, declare essa limitação e planeje uma validação complementar; não trate o resultado como tempo completo de recuperação.

## O que muda antes de migrar?

Confirme se o fornecedor do ERP e os fornecedores das dependências dão suporte ao novo ambiente. Compare a recuperação na origem e no destino com os mesmos objetivos e documente quem será responsável por backup, restauração e operação após a mudança.

Se houver virada, defina também uma janela, condições de interrupção e um plano para tratar dados gravados no destino caso seja necessário voltar. O [checklist de piloto de migração VMware](/artigos/checklist-piloto-migracao-vmware/) ajuda a organizar esses testes e o plano de retorno.

Para avaliar o custo, as dependências e as responsabilidades antes de migrar, conheça o [estudo de viabilidade de OpenStack](/servicos/cloud-privada-openstack/#estudo-de-viabilidade). O estudo identifica requisitos e testes necessários; a execução da restauração depende de escopo contratado à parte.
