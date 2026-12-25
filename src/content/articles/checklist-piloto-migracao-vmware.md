---
title: "Checklist de piloto de migração VMware: o que testar antes da virada"
description: Organize testes de aplicação e recuperação, critérios de aceite e plano de retorno antes de migrar uma carga VMware.
---

Antes de migrar uma carga VMware, teste uma VM representativa em ambiente controlado e combine como a aplicação será validada, recuperada e, se necessário, retornará ao ambiente de origem. **Uma VM iniciar no destino não comprova que a aplicação funciona ou que seus dados podem ser recuperados.**

Use este checklist como ponto de partida e adapte-o ao ambiente, à aplicação e à plataforma de destino. O piloto não substitui a aprovação da mudança em produção nem garante ausência de interrupção ou perda de dados.

## Registre os dados do piloto

| Informação | Preencher antes do teste |
| --- | --- |
| Aplicação e VM representativa | Nome, finalidade, versão e dependências. |
| Origem e destino | Ambiente VMware de origem; plataforma, versão e infraestrutura de destino. |
| Responsáveis | Infraestrutura, aplicação, backup, decisão de retorno e aprovação do negócio; substitutos e contatos. |
| Janela e prazo de decisão | Início e fim autorizados; horário limite para iniciar o retorno. |
| Recuperação | Tempo máximo aceitável de indisponibilidade e perda de dados aceitável, definidos pelo negócio. |
| Evidências e aceite | Local dos registros, responsável por cada teste e quem aprova o resultado. |

Antes de definir uma data, confirme o vencimento da renovação, a disponibilidade de suporte e a capacidade de manter a origem pelo período necessário. Veja também a [comparação de opções para a renovação VMware](/artigos/renovacao-vmware-opcoes/).

## Checklist antes do piloto

- [ ] Selecionar uma carga representativa, com responsável disponível, dependências conhecidas e dados de teste adequados.
- [ ] Confirmar por escrito o suporte da aplicação, do sistema operacional e das licenças no destino, com seus respectivos fornecedores.
- [ ] Inventariar discos, rede, endereços, DNS, identidade, integrações, certificados, monitoramento e requisitos de desempenho.
- [ ] Verificar capacidade e compatibilidade da infraestrutura de destino e do ambiente de origem durante a transição.
- [ ] Definir o tempo máximo de indisponibilidade, a perda de dados aceitável, os critérios de aceite e as condições de interrupção com o negócio.
- [ ] Confirmar backup disponível, ponto de recuperação, acesso e procedimento de restauração; registrar quem testa e quem aprova.
- [ ] Elaborar e ensaiar o plano de retorno, incluindo tratamento de dados gravados no destino e tempo necessário para regressar.
- [ ] Reservar uma janela que inclua validação e retorno; comunicar responsáveis, usuários e fornecedores.

Se não houver suporte confirmado, backup utilizável, responsável ou tempo suficiente para executar o retorno, **não avance para uma virada de produção**. Registre a pendência e revise o plano.

## Testes e critérios de aceite

Preencha os limites com o responsável pela aplicação antes de executar. Registre resultado, horário, evidência e aceite para cada item; uma falha deve ter responsável e prazo de resolução.

| Teste | Como verificar | Critério de aceite |
| --- | --- | --- |
| Inicialização e acesso | Inicialize a VM de teste no destino e verifique autenticação, permissões, rede e DNS necessários. | Acesso funciona apenas para os perfis autorizados; rede e dependências respondem conforme o plano. |
| Aplicação e integrações | O responsável executa os fluxos críticos e verifica banco de dados, serviços externos, tarefas agendadas e dados de teste. | Fluxos e integrações aprovados pelo responsável pela aplicação; diferenças e pendências registradas. |
| Desempenho e capacidade | Execute uma carga representativa e observe recursos e tempos de resposta. | Resultados dentro dos limites definidos antes do piloto, com capacidade para a operação prevista. |
| Backup e restauração | Restaure em local isolado a partir do ponto de recuperação escolhido, valide dados e execute os fluxos essenciais da aplicação. | Tempo de recuperação e perda de dados observados dentro dos limites aprovados; responsável pela aplicação aceita o resultado. |
| Operação e alertas | Verifique monitoramento, acesso operacional, notificações, atualização e responsáveis por atendimento. | Equipe designada recebe os alertas e sabe executar as rotinas previstas. |
| Retorno | Ensaie o procedimento aplicável, incluindo tráfego, dados e validação da aplicação de origem. | Retorno e consistência dos dados comprovados dentro da janela aprovada; decisão e evidências registradas. |

Para aprofundar os objetivos e o aceite de recuperação do ERP, veja [quanto tempo sua empresa pode ficar sem o ERP](/artigos/recuperacao-erp-antes-de-migrar/).

O tempo de recuperação deve ser medido desde a interrupção até a aplicação estar disponível e validada, incluindo detecção e acionamento conforme o critério acordado; a perda de dados é medida entre o último ponto recuperável e o momento da falha. Considere tarefas manuais e a disponibilidade das pessoas necessárias.

## Plano de retorno: o que precisa estar decidido

1. **Quem decide e quando:** registre a pessoa autorizada a interromper a mudança, os contatos e o horário limite que reserva tempo para o retorno.
2. **Quando interromper:** defina gatilhos mensuráveis, como teste crítico reprovado, restauração acima do limite, inconsistência de dados ou risco de ultrapassar a janela.
3. **Qual ambiente recebe os usuários:** preserve o ambiente de origem, suas configurações e acessos pelo período aprovado; documente como reverter DNS, balanceadores e integrações.
4. **Como tratar dados novos:** identifique o sistema que será a fonte de verdade em cada etapa. Se o destino já recebeu gravações, defina e teste como interrompê-las e reconciliar ou retornar essas transações para a origem. Ligue a origem somente depois de confirmar o procedimento para evitar dados divergentes.
5. **Como validar o retorno:** confirme integridade dos dados e fluxos críticos, obtenha aceite do responsável e comunique usuários e fornecedores. Registre o ocorrido antes de planejar nova tentativa.

O procedimento depende da aplicação e da tecnologia usada. A [orientação da AWS sobre planejamento de virada](https://docs.aws.amazon.com/prescriptive-guidance/latest/best-practices-migration-cutover/pre-cutover-stage.html) recomenda documentar contingências e tempo para retorno; sua [orientação sobre a virada](https://docs.aws.amazon.com/prescriptive-guidance/latest/best-practices-migration-cutover/cutover-stage.html) destaca que transações recebidas no destino podem exigir tratamento no retorno.

## Decisão após o piloto

| Resultado | Próximo passo |
| --- | --- |
| **Aprovado** | Responsáveis aceitam evidências e riscos; prepare uma proposta de mudança de produção com janela e retorno próprios. |
| **Aprovado com ressalvas** | Registre pendências, responsáveis e datas; não avance até resolver os itens obrigatórios. |
| **Reprovado** | Interrompa a evolução para produção, preserve a origem e reavalie a solução ou a continuidade do ambiente atual. |

Uma decisão de avanço exige a aprovação do negócio e das equipes responsáveis. Se não houver janela para concluir o piloto antes do vencimento VMware, avalie uma opção de continuidade com preço e suporte confirmados.

Para avaliar custos, cargas e responsabilidades antes de planejar uma mudança, conheça o [estudo de viabilidade de OpenStack](/servicos/cloud-privada-openstack/#estudo-de-viabilidade).
