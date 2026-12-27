/* Aula do professor — Aula 13.6. Uma seção por slide. Base: Aula 13.6 da cópia de revisão (v2_revisao/modulo-13.md), com o lote L13f.
   Fontes: docs.ansible.com (instalação, check e diff, estratégias, vault, cisco.ios.ios_config, network). Testes: ficha aula-13.6.md. */
window.AULA=[
{t:"A receita de bolo",html:`<p>Uma receita escrita sai igual em qualquer cozinha. Já a receita de cabeça muda um pouco a cada vez.</p>
<p>Configurar cem roteadores à mão é cozinhar de cabeça. O <b>Ansible</b> é a receita escrita: você descreve o que quer num arquivo, e ele aplica igual em todos.</p>
<p>Junto com o Git, isso vira a <b>infraestrutura como código</b>: a rede descrita em arquivos que se revisam, se comparam e se desfazem.</p>`},
{t:"Quem faz o quê",html:`<p>O Ansible roda num computador só, o <b>nó de controle</b>. Os roteadores não recebem programa nenhum: ele entra por SSH, como você entraria. Por isso se diz que ele não usa <b>agente</b>.</p>
<p>Esse nó precisa ser Linux, macOS ou outro sistema parecido. No Windows, só por dentro do WSL, o subsistema do Windows para Linux, ou de um contêiner.</p>
<p>O <b>inventário</b> diz quem será gerenciado, em grupos. O <b>playbook</b> diz o que fazer.</p>`},
{t:"O playbook",html:`<p>O playbook é um arquivo YAML. Dentro dele, uma <i>play</i> escolhe um grupo de equipamentos e lista <b>tarefas</b>.</p>
<p>Cada tarefa chama um <b>módulo</b>, a ferramenta que sabe fazer uma coisa. O <code>ios_config</code> configura, o <code>ios_command</code> roda um comando de leitura.</p>
<p>Os módulos da Cisco vêm em <b>coleções</b>, como a <code>cisco.ios</code>. Elas se instalam à parte do Ansible básico.</p>`},
{t:"Ensaie antes",html:`<p>Antes da estreia, o teatro faz o ensaio geral. Ninguém paga ingresso, mas tudo acontece como no dia.</p>
<p>O <code>--check</code> é o ensaio: o Ansible conta o que mudaria, sem mudar. O <code>--diff</code> mostra as linhas.</p>
<p>Depois do ensaio, aplique primeiro num roteador só, com <code>--limit R1</code>. Deu certo? Aí sim, nos outros.</p>`},
{t:"Rodar de novo não estraga",html:`<p>Apertar o botão do elevador duas vezes não chama dois elevadores. Isso é <b>idempotência</b>: repetir dá o mesmo resultado.</p>
<p>O <code>ios_config</code> compara as linhas pedidas com a configuração em uso e só envia as que faltam. Na segunda execução, nada falta, e o resumo diz <code>changed=0</code>.</p>
<p>Se ele disser que mudou toda vez, desconfie. Algo está errado no playbook.</p>`},
{t:"A armadilha da abreviação",html:`<p>No teclado, você digita <code>logg host 10.3.3.20</code>, e o roteador entende. Mas ele guarda a linha por extenso: <code>logging host 10.3.3.20</code>.</p>
<p>Testamos isso num roteador. Se o playbook pedir a forma curta, o Ansible procura <code>logg host</code>, não acha e envia de novo. Para sempre.</p>
<p>Às vezes, até o comando completo muda. Numa lista de acesso padrão, <code>permit host 10.3.3.40</code> foi guardado como <code>10 permit 10.3.3.40</code>.</p>
<p>A documentação do módulo avisa: escreva as linhas exatamente como o <code>show running-config</code> as mostra.</p>`},
{t:"Um molde, muitos equipamentos",html:`<p>Pense num carimbo de data: o carimbo é o mesmo, a data muda.</p>
<p>O <b>Jinja2</b> é o carimbo. Você escreve o modelo uma vez, com lacunas, e os dados de cada switch preenchem as lacunas.</p>
<p>A lista de VLANs muda de prédio para prédio. O modelo, não.</p>`},
{t:"O cofre",html:`<p>Ninguém deixa a chave de casa colada na porta. A senha dos roteadores também não pode ficar no inventário, à vista.</p>
<p>O <b>Ansible Vault</b> é o cofre: guarda as senhas num arquivo cifrado com AES de 256 bits. Na hora de rodar, você digita a senha do cofre.</p>
<p>O inventário só aponta para a variável, como <code>{{ vault_senha_admin }}</code>. E o Git só vê o arquivo cifrado.</p>`},
{t:"Devagar com a frota",html:`<p>O Ansible trabalha em 5 equipamentos ao mesmo tempo, se você não disser outra coisa. Esse número se chama <code>forks</code>.</p>
<p>Numa mudança arriscada, o <code>serial</code> divide a frota em lotes, e o primeiro lote vai sozinho. Atenção: se um equipamento falhar, o Ansible segue com os outros. Ele só para sozinho quando o lote inteiro falha. Para parar já na primeira falha, acrescente <code>any_errors_fatal</code>. Para parar só quando as falhas do lote passarem de uma porcentagem, use <code>max_fail_percentage</code>.</p>
<p>Ao final, o <code>PLAY RECAP</code> resume cada equipamento: <code>ok</code>, <code>changed</code>, <code>unreachable</code> e <code>failed</code>.</p>`}
];
