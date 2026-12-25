# Consultoria em nuvem e infraestrutura corporativa

A M de S Barbieri Soluções Tecnológicas ajuda empresas a decidir onde executar cada carga, como fazer a transição e quem ficará responsável pela operação.

## Vocabulário

### Ambiente e plataforma

**Carga de trabalho (carga)**  
Unidade que a empresa avalia para manter, adaptar ou migrar. Pode reunir uma aplicação, seu banco de dados e outras dependências, ou um grupo de máquinas com a mesma função.

**Ambiente de origem**  
Conjunto de recursos e serviços dos quais a carga depende antes da mudança. Pode continuar em uso durante a transição ou receber a carga de volta em caso de reversão.

**Nuvem pública**  
Ambiente de um provedor, como AWS ou Google Cloud, onde a empresa consome recursos e serviços gerenciados. Uma carga pode permanecer ali mesmo quando outras migram para uma nuvem privada.

**Nuvem privada**  
Ambiente de uso exclusivo de uma organização, com provisionamento de computação, rede e armazenamento sob políticas comuns. Pode funcionar em CPD próprio ou em colocation.  
_Evitar como sinônimos_: servidor dedicado, virtualização, on-premises.

**OpenStack**  
Plataforma de nuvem que, na oferta da empresa, organiza o provisionamento de máquinas virtuais e redes e integra os volumes de armazenamento.

**Ceph**  
Sistema de armazenamento distribuído que fornece volumes à nuvem privada com OpenStack.

**CPD próprio**  
Espaço da empresa destinado a servidores, equipamentos de rede e armazenamento, como uma sala de servidores no escritório.

**Colocation**  
Modalidade em que a empresa instala seus equipamentos no datacenter de um terceiro. O local de instalação, por si só, não define quem opera a plataforma e as aplicações.

### Avaliação e mudança

**Estudo de viabilidade**  
Serviço pago, contratado separadamente, que compara alternativas por carga com base em dependências, custos, riscos e capacidade de operação. A recomendação pode ser manter o ambiente atual.  
_Evitar como sinônimos_: conversa inicial, implantação.

**Parecer de viabilidade**  
Documento que apresenta as alternativas avaliadas no estudo, as premissas, os riscos, as pendências e a recomendação por carga.  
_Evitar como sinônimos_: proposta comercial, cotação.

**Implantação**  
Preparação e validação da infraestrutura e da plataforma de destino. A plataforma pode estar pronta antes da transferência das cargas de produção.

**Migração seletiva**  
Transferência de apenas parte das cargas para outro ambiente, conforme as condições de cada uma. Por exemplo, uma empresa pode mover o processamento em lote e manter o ERP na origem.

**Piloto de migração**  
Ensaio controlado com uma carga representativa para verificar funcionamento, recuperação e condições de retorno antes da mudança em produção.

**Critérios de aceite**  
Condições observáveis que os responsáveis pela aplicação, infraestrutura e negócio usam para aprovar o resultado de uma mudança.

**Plano de reversão**  
Acordo sobre quando interromper uma mudança, quem decide pelo retorno e como retomar a operação na origem com os dados consistentes.

### Operação e suporte

**Matriz de responsabilidades**  
Registro de quem executa, acompanha e valida cada atividade. Na recuperação de um ERP, por exemplo, uma equipe pode restaurar os dados e outra confirmar que o sistema voltou a funcionar.

**Apoio sob demanda**  
Atendimento pontual agendado para uma necessidade específica, com escopo e disponibilidade acordados previamente.

**Suporte recorrente**  
Atendimento remoto contratado com horas mensais, horários e atividades definidos. Cobertura 24 horas, execução de backups e administração de aplicações exigem previsão expressa.

**Operação gerenciada**  
Delegação de rotinas operacionais mais amplas, avaliada em proposta própria conforme a criticidade do ambiente, os alertas e a capacidade de atendimento.

**Prazo de resposta**  
Tempo acordado para iniciar o atendimento de uma solicitação. O prazo de resolução, quando contratado, se refere à conclusão do atendimento.
