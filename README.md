# Curso de Redes

Aplicativo de estudo e projeto de redes de computadores, alinhado às certificações **CCST Networking** e **CCNA** da Cisco. Ele roda inteiro no navegador, sem instalação e sem criar conta. Antes, o app se chamava IPv4 Master.

**Acesse:** https://brunopessoa89-sudo.github.io/curso-de-redes/

## Funcionalidades

O app tem sete áreas, no menu superior.

| Área | O que faz |
|---|---|
| **Início** | Ponto de partida, com atalhos para cada área e a "Minha jornada": progresso e insígnias, guardados só no seu navegador. A gamificação pode ser desligada. |
| **Calculadora** | Faz cálculos de IPv4, IPv6, FLSM, VLSM e sumarização de rotas: rede, broadcast, hosts e máscara, explicando cada etapa. |
| **Módulos** | O **Curso de Redes de Computadores**, com 13 módulos e 101 aulas: dos fundamentos e da Ethernet até OSPF, BGP, redes sem fio, segurança e automação. Cada aula tem texto, de 17 a 23 slides, PDF, animações e exercícios. A narração está pronta em 3 aulas (4.1 a 4.3); nas outras, o app mostra que a videoaula está incompleta. Cada módulo traz a carga estimada, e há 5 apêndices de consulta. |
| **Projetista** | Monta o projeto de uma rede passo a passo: endereçamento, equipamentos, topologia e configuração, com auditoria do resultado. A topologia pode ser exportada em SVG ou PNG, ou aberta no draw.io. |
| **Exercícios** | Questões de sub-redes com correção comentada. |
| **Flashcards** | Cartões de frente e verso com máscaras de sub-rede e faixas das classes. |
| **Biblioteca** | Biblioteca técnica de equipamentos (revisão 32, com 49 registros verificados) e a compatibilidade de cada recurso no Packet Tracer e no EVE-NG. O que você acrescentar fica salvo no seu navegador. |

Também há tema claro e escuro, e o contraste segue o padrão WCAG AA.

## Como usar

### Pelo navegador (recomendado)

Abra o endereço https://brunopessoa89-sudo.github.io/curso-de-redes/ em um navegador atual (Chrome, Edge, Firefox ou Safari).

### No seu computador

1. Aqui no repositório, use **Code → Download ZIP** e extraia tudo em uma pasta.
2. Dê dois cliques em `index.html`. Ele abre direto no navegador.

Mantenha a pasta `aulas` junto do `index.html`. Sem ela, o app funciona, mas os slides, os PDFs e as animações das aulas não abrem.

### Requisitos

- **Navegador:** um navegador atual.
- **Sem instalação:** não precisa instalar nada, nem servidor, banco de dados ou dependências.
- **Internet:** só os vídeos recomendados do Módulo 1 (no YouTube), o painel do draw.io e a sincronização opcional com o Google Drive precisam de conexão.

## Configuração (opcional): sincronização com o Google Drive

O app funciona sem nenhuma configuração. Se quiser manter a Biblioteca e o registro central de MACs no seu próprio Google Drive, use o script da pasta [`apps-script/`](apps-script/Code.gs).

O registro de MACs evita que dois aparelhos deem o mesmo MAC a equipamentos diferentes.

1. **Crie o projeto.** Em script.google.com, crie um **Novo projeto** e cole o conteúdo de `apps-script/Code.gs`.
2. **Cadastre a chave.** Em **Configurações do projeto → Propriedades do script**, adicione a propriedade `CHAVE`, com uma chave de pelo menos 20 caracteres. A chave é gerada no próprio app.
3. **Publique como App da Web.** Escolha **Executar como: eu** e **Quem tem acesso: qualquer pessoa**.
4. **Conecte o app.** No Curso de Redes, informe o endereço do App da Web (termina em `/exec`) e a mesma chave.

A chave e o endereço ficam só no seu navegador e nas propriedades do seu script. **Nenhuma credencial vem neste repositório.** Por isso não há arquivo `.env`: o app não usa variáveis de ambiente.

## Estrutura do repositório

```
index.html          o aplicativo
aulas/              slides, PDFs, narração, animações e arquivos das 101 aulas
apps-script/Code.gs script opcional de sincronização com o Google Drive
README.md           este arquivo
LICENSE             termos de uso
.gitignore          arquivos que não devem ir para o repositório
```

## Tecnologias

- **Interface:** HTML, CSS e JavaScript, com React e Tailwind CSS embutidos no próprio arquivo.
- **Sincronização opcional:** Google Apps Script.

## Privacidade

Progresso, preferências e registros que você acrescentar ficam no armazenamento local do seu navegador. O app não envia seus dados para servidores, com duas exceções: o diagrama que você abre no painel do draw.io e a sua própria sincronização com o Google Drive, se você configurá-la.

## Licença

**Todos os direitos reservados.** Você pode usar o aplicativo pelo navegador. Copiar, modificar ou redistribuir o código ou o conteúdo exige autorização do autor. Veja o arquivo [LICENSE](LICENSE).

Cisco, CCNA, CCST e Packet Tracer são marcas da Cisco Systems, Inc. Este projeto não é afiliado à Cisco.
