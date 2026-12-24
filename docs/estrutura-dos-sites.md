# Estrutura dos sites

Este repositório mantém o site corporativo da M de S Barbieri Soluções Tecnológicas. O atendimento local terá código, apresentação e contato separados. A empresa operadora é a mesma.

## Escopo corporativo

- AWS e Google Cloud: implantação, diagnóstico de custos e confiabilidade, melhorias e manutenção com escopo definido.
- OpenStack: estudo de viabilidade, piloto e implantação de nuvem privada quando adequada.
- CPD de escritório e colocation: servidores, racks, switches, roteamento, cabeamento, redes corporativas, VPN híbrida e suporte contratado. Não inclui obra civil de data center.

O site local cobre Wi-Fi, redes, CFTV e automação para casas e pequenos comércios. Não misturar esses serviços na navegação corporativa.

## Rotas e publicação

- Preservar `/servicos/infraestrutura-de-redes/` e `/servicos/consultoria-em-tecnologia/`.
- Acrescentar `/servicos/operacao-e-otimizacao-cloud/` e `/servicos/cloud-privada-openstack/`.
- Manter o endereço de produção já configurado no workflow até uma decisão explícita de migração. Se o domínio mudar, revisar DNS, Pages, canonical, sitemap e redirecionamentos das URLs efetivamente publicadas.
- Validar a build e os links antes de integrar alterações à branch padrão, que aciona a publicação.
