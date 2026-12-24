---
title: "Custos que aparecem durante uma migração de infraestrutura"
description: Planeje operação paralela, equipe, conectividade, backup e recuperação antes de migrar cargas para um novo ambiente.
---

O custo de uma migração vai além da infraestrutura de destino. Durante a transição, sua empresa pode precisar manter dois ambientes, dedicar horas da equipe, transferir dados, preservar backups e testar a recuperação. **Esses custos precisam entrar na decisão antes da aprovação da mudança.**

Comece por carga de trabalho e monte um cronograma com os valores de origem e destino mês a mês. Separe os custos que já existiriam sem a migração dos gastos adicionais; isso ajuda a comparar alternativas sem contar uma despesa duas vezes.

## Onde os custos aparecem?

| Componente | O que pode gerar custo adicional | O que confirmar |
| --- | --- | --- |
| **Operação paralela** | Ambiente de destino ativo enquanto a origem continua contratada, replicação, licenças e manutenção simultâneas. | Quando cada ambiente será necessário e quando a origem poderá ser desativada ou reduzida. |
| **Equipe e fornecedores** | Planejamento, inventário, piloto, alteração de aplicações, virada, validação e treinamento. | Horas das equipes internas, terceiros, disponibilidade e trabalho fora da janela normal. |
| **Conectividade e dados** | Ampliação de enlace, conexões entre ambientes, tráfego de saída e transferência inicial ou incremental. | Volume, caminho, janela, cotações e cobranças de cada serviço. |
| **Backup e recuperação** | Cópias adicionais, retenção da origem, armazenamento, ferramentas e testes de restauração. | Prazos de retenção, local das cópias, acesso, limites de recuperação e responsáveis. |
| **Preparação e mudanças** | Ambiente de teste, licenças, ajustes de rede, compatibilidade e adaptações das aplicações. | Suporte dos fornecedores, integrações, critérios de aceite e necessidade de capacidade temporária. |
| **Retorno e encerramento** | Preservar a origem, tratar dados novos se houver retorno, desligar recursos e encerrar contratos. | Prazo de reversão, condições contratuais, tarefas pendentes e responsável pelo encerramento. |

## Exemplo fictício: R$ 90 mil de custos adicionais

Imagine uma migração seletiva com três meses de sobreposição. O valor abaixo representa **somente os gastos adicionais da transição**, além do custo normal da origem que a empresa já teria caso não migrasse. Os números são fictícios; não são preços de mercado, uma cotação ou promessa de economia.

| Item | Premissa ilustrativa | Custo adicional |
| --- | --- | ---: |
| Equipe e validação | Horas específicas de planejamento, acompanhamento e aceite. | R$ 30.000 |
| Operação paralela | Recursos adicionais do destino: 3 meses × R$ 8.000. | R$ 24.000 |
| Conectividade e transferência | Enlace temporário e movimentação de dados estimados. | R$ 12.000 |
| Backup e recuperação | Cópias temporárias e teste de restauração. | R$ 9.000 |
| Preparação e piloto | Ferramentas e serviços externos definidos para o teste. | R$ 15.000 |
| **Total adicional de transição** |  | **R$ 90.000** |

Os itens de equipe e fornecedores foram separados para não contar as mesmas horas duas vezes. O custo normal da origem continua existindo nos dois cenários e **não está somado à tabela**. Se o TCO já incluir os recursos do destino nos mesmos meses, não adicione novamente os R$ 24.000 de operação paralela: ajuste o fluxo de caixa para contar cada despesa apenas uma vez.

Se a sobreposição durar **um mês a mais**, mantendo os demais valores e supondo mais R$ 8.000 de destino adicional, o total de transição sobe para **R$ 98.000**. Custos extras de equipe, contratos de origem, tráfego ou backups podem elevar a conta ainda mais. Se os recursos do destino já estiverem incluídos na projeção mensal, recalcule o adicional em vez de somá-los novamente.

## Operação paralela: quando o ambiente antigo pode ser desligado?

Defina o marco de aceite por aplicação, o tempo de observação e o período em que a origem precisa continuar disponível para retorno. Confirme também a data mínima de renovação ou cancelamento dos contratos. Uma migração técnica concluída não significa necessariamente que o custo antigo desaparecerá no mesmo dia.

O plano de custos deve acompanhar as ondas reais de migração e a desativação de cada serviço. Um [guia técnico de planejamento](https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/detailed-business-case.html) recomenda refinar os custos de operação paralela conforme as datas de virada e desativação.

## Equipe, conectividade e backup: perguntas antes de aprovar

1. **Equipe:** quem fará o inventário, o piloto, a virada e a validação da aplicação? Há horas previstas para treinamento, incidentes e trabalho fora do horário?
2. **Conectividade:** qual é o volume inicial e incremental de dados, por onde ele passará e qual é a janela? A proposta inclui tráfego recorrente se uma parte da aplicação permanecer na origem?
3. **Backup:** quais cópias da origem precisam ser mantidas, por quanto tempo e a que custo? Quem executa o teste de restauração no destino e quem valida a aplicação?
4. **Retorno:** se houver falha após novas gravações no destino, como os dados serão tratados? Quanto tempo e capacidade precisam ficar reservados para o retorno?
5. **Encerramento:** quem confirma que recursos, licenças e contratos antigos podem ser reduzidos ou encerrados sem afetar outras cargas?

O [checklist de piloto VMware](/artigos/checklist-piloto-migracao-vmware/) ajuda a registrar os testes e o plano de retorno. Para detalhar o aceite de recuperação de uma aplicação crítica, veja [quanto tempo sua empresa pode ficar sem o ERP](/artigos/recuperacao-erp-antes-de-migrar/).

## Como incluir a transição no TCO

Compare as alternativas no mesmo período e com requisitos equivalentes. Some, para cada mês, os custos que permanecem na origem, os recursos do destino e os gastos adicionais previstos para aquele período. Depois acrescente apenas despesas que ainda não estejam nessa soma, como um serviço pontual de piloto.

Registre descontos e compromissos vigentes, impostos e reajustes quando aplicáveis, responsáveis e incertezas. Teste pelo menos um cenário de atraso e outro com operação mais cara. O [exemplo de TCO em 36 meses](/artigos/quanto-custa-nuvem-privada/) mostra como comparar custos recorrentes e transição com premissas explícitas.

## Perguntas frequentes

<details class="faq-item">
<summary>Preciso manter os dois ambientes durante a migração?</summary>
<p>Depende do plano e da aplicação. Quando há operação paralela ou necessidade de retorno, registre por quanto tempo cada ambiente será necessário e quanto custará mantê-lo.</p>
</details>

<details class="faq-item">
<summary>O backup existente pode ser usado no novo ambiente?</summary>
<p>Depende da ferramenta, do formato e da configuração. Confirme o suporte, teste a restauração e valide a aplicação antes da virada.</p>
</details>

<details class="faq-item">
<summary>A economia prevista compensa uma migração?</summary>
<p>Somente uma comparação com os custos de transição, operação e recuperação pode apoiar essa resposta. Considere também suporte das aplicações, riscos e capacidade da equipe.</p>
</details>

## Próximo passo

No [estudo de viabilidade de OpenStack](/servicos/cloud-privada-openstack/#estudo-de-viabilidade), custos, dependências e responsabilidades podem ser comparados antes de contratar uma mudança. Piloto, implantação e testes práticos dependem de escopo e contratação específicos.
