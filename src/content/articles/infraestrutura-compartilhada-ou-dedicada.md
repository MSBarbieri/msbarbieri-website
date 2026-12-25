---
title: "Infraestrutura compartilhada ou dedicada: como escolher?"
description: Compare isolamento lógico e físico, custos e responsabilidades para decidir entre infraestrutura compartilhada ou dedicada.
---

Infraestrutura compartilhada pode atender uma carga quando o isolamento lógico, o desempenho e os controles oferecidos cumprem seus requisitos. Infraestrutura dedicada pode merecer avaliação quando há uma necessidade comprovada de exclusividade física ou de controle sobre determinados recursos. **A escolha depende da aplicação, do contrato e de quem opera e recupera o ambiente.**

Nenhuma das opções garante segurança, desempenho ou menor custo por si só. Antes de decidir, confirme quais componentes são exclusivos, o que permanece compartilhado e como os controles serão testados.

## O que significa compartilhada ou dedicada?

Em uma infraestrutura **compartilhada**, recursos físicos podem atender mais de um cliente ou equipe. A separação entre ambientes pode ser feita por controles lógicos, como permissões, segmentação de rede e políticas de armazenamento, conforme a arquitetura.

Em uma infraestrutura **dedicada**, determinados recursos são reservados a um cliente ou ambiente. A exclusividade pode abranger, por exemplo, servidores físicos, mas não necessariamente rede, armazenamento, local, energia ou equipe de operação. Peça que a proposta especifique cada camada.

Por exemplo, uma proposta pode reservar servidores físicos a um cliente e manter redes ou instalações compartilhadas. Outra pode usar os mesmos servidores para diversos clientes, com separação lógica. Confirme as camadas e os controles em cada oferta.

## Isolamento lógico e isolamento físico

**Isolamento lógico** usa controles configurados na plataforma para separar acessos, redes e dados mesmo quando componentes físicos são compartilhados. Avalie como a solução implementa permissões, limites de recursos, segmentação, proteção de dados e registro de atividades. A configuração e os testes importam.

**Isolamento físico** reserva componentes físicos definidos no contrato. Isso pode atender uma exigência de exclusividade, mas não substitui controles de acesso, atualização, monitoramento, backup ou recuperação. Mesmo com servidores exclusivos, verifique se rede, armazenamento, energia e instalações são compartilhados.

Nuvem privada, colocation e infraestrutura dedicada também não são sinônimos: uma nuvem privada é um modelo de infraestrutura; colocation descreve onde equipamentos são hospedados; e dedicado descreve uma reserva que precisa ter seu escopo especificado. Veja [CPD próprio, colocation ou nuvem](/artigos/cpd-colocation-ou-nuvem/) para comparar locais.

## Compare as duas alternativas com o mesmo requisito

| Critério | Compartilhada | Dedicada |
| --- | --- | --- |
| **Separação** | Avaliar controles lógicos, permissões, segmentação e limites contratados. | Identificar o que é fisicamente exclusivo e o que continua compartilhado. |
| **Capacidade e desempenho** | Confirmar recursos garantidos, limites, variação aceitável e resposta em horários de pico. | Confirmar dimensionamento, capacidade de reserva, crescimento e manutenção dos recursos reservados. |
| **Custos** | Levantar mensalidade ou consumo, franquias, tráfego, suporte e serviços adicionais. | Levantar compra ou locação, capacidade reservada, instalação, manutenção, suporte, energia ou colocation. |
| **Operação** | Conferir tarefas do provedor e do cliente para plataforma, sistemas e aplicações. | Definir quem mantém equipamentos, plataforma, sistemas e aplicações, inclusive quando a infraestrutura é hospedada por terceiros. |
| **Recuperação** | Confirmar local das cópias, responsabilidade, testes e limites de recuperação. | Verificar os mesmos pontos; hardware exclusivo não é um plano de recuperação. |

As condições dependem da proposta. Compartilhada não é sempre mais barata, e dedicada não é sempre mais rápida. Compare custos e desempenho para o mesmo período e os mesmos requisitos de disponibilidade, segurança e recuperação.

## Exemplos fictícios por carga

| Carga | Hipótese a avaliar | Evidência necessária |
| --- | --- | --- |
| Ambiente de desenvolvimento que varia durante o mês | Compartilhada, se a capacidade e o isolamento atenderem ao requisito. | Permissões, rede, limites, custo no pico e procedimento de remoção de recursos. |
| Aplicação com requisito contratual de servidores exclusivos | Dedicada para a camada exigida, se a exclusividade física estiver documentada. | Escopo da exclusividade, componentes compartilhados, acesso físico e comprovação contratual. |
| ERP com recuperação crítica | Comparar as duas opções; a necessidade de recuperação não define, por si só, o tipo de infraestrutura. | Suporte da aplicação, backup, teste de restauração, tempo e perda de dados aceitos. |

Os exemplos são ilustrativos, não casos de clientes ou recomendações universais. Para o ERP, use também a [ficha de validação da recuperação](/artigos/recuperacao-erp-antes-de-migrar/).

## Quais custos e responsabilidades registrar?

Compare o **custo total no mesmo período**: infraestrutura ou consumo, licenças, conectividade e tráfego, suporte, pessoal, backup, recuperação, testes, migração e operação paralela. Inclua capacidade ociosa ou de reserva quando necessária e peça cotações para requisitos equivalentes. O [exemplo de TCO em 36 meses](/artigos/quanto-custa-nuvem-privada/) mostra como documentar premissas e testar mudanças na conta.

Em cada proposta, registre quem compra ou contrata a infraestrutura, quem aplica atualizações, monitora alertas e responde a incidentes. Separe quem executa o backup de quem restaura os dados e valida a aplicação. Horários de atendimento, cobertura, escalonamento e exclusões precisam estar no contrato. A [matriz de responsabilidades](/artigos/responsabilidades-nuvem-privada/) ajuda a organizar essa conversa.

## Checklist antes de contratar

1. **Exclusividade:** quais servidores, redes, armazenamento e instalações são compartilhados ou dedicados?
2. **Isolamento e acesso:** quais controles são usados, quem os configura e como serão verificados?
3. **Capacidade:** quais limites e recursos são contratados, como crescer e o que ocorre em falhas ou picos?
4. **Recuperação:** quem faz as cópias, executa a restauração e valida os limites de parada e perda de dados?
5. **Operação:** quem atualiza cada camada, recebe alertas e coordena incidentes entre fornecedores?
6. **Custos e saída:** quais são os valores, prazos, reajustes, custos de transferência e condições para migrar ou encerrar o contrato?

Registre as respostas por aplicação e teste os requisitos críticos antes de aprovar uma migração.

## Perguntas frequentes

<details class="faq-item">
<summary>Infraestrutura dedicada é sempre mais segura?</summary>
<p>Não. A exclusividade de uma camada pode atender um requisito específico, mas segurança também depende de configuração, acesso, atualização, monitoramento e recuperação.</p>
</details>

<details class="faq-item">
<summary>Um servidor dedicado significa que tudo é exclusivo?</summary>
<p>Não necessariamente. Rede, armazenamento, local e serviços de operação podem ser compartilhados. Peça a relação de componentes exclusivos e compartilhados na proposta.</p>
</details>

<details class="faq-item">
<summary>Compartilhada significa que meus dados ficam acessíveis a outros clientes?</summary>
<p>O objetivo dos controles lógicos é separar ambientes e acessos. Confirme como são configurados e verificados, quais responsabilidades são suas e quais evidências o fornecedor disponibiliza.</p>
</details>

## Próximo passo

Se a empresa precisa avaliar quais cargas mover e quem assumirá cada camada, conheça o [estudo de viabilidade de OpenStack](/servicos/cloud-privada-openstack/#estudo-de-viabilidade). O estudo compara requisitos, custos e responsabilidades; serviços e infraestrutura posteriores dependem de propostas específicas.
