/* Slides da Aula 13.6. data-s = frase do roteiro em que o trecho aparece. */
(function(){const fig=k=>`<div class="fig">${FIG[k]}</div>`,li=(s,t)=>`<li data-s="${s}">${t}</li>`,tr=(s,...c)=>`<tr${s===""?"":` data-s="${s}"`}>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`,th=(...c)=>`<tr>${c.map(x=>`<th>${x}</th>`).join("")}</tr>`;
window.TELAS=[
{t:"Ansible e infraestrutura como código",g:1,html:`<p class="nota">Dois arquivos de automação fazem a mesma coisa. Um diz "nada mudou" na segunda vez. O outro diz "mudei" para sempre. A diferença são três letras.</p><p><b>Ao fim desta aula, você vai:</b></p><ul>${li(1,"dizer o papel de cada peça do Ansible;")}${li(1,"ler um inventário e um playbook;")}${li(2,"ensaiar antes de aplicar e ler o resultado;")}${li(2,"guardar senhas no cofre e avançar em lotes.")}</ul><p>Antes: YAML (13.2); idempotência, piloto e lotes (13.1); SSH e linhas vty (Módulo 12). Exame: CCNA v2.0 5.5 e 5.3.</p><p style="font-size:.74em">Ansible: programa que configura muitos equipamentos a partir de arquivos. Playbook: o arquivo que diz o que deve ficar configurado.</p>`},
{t:"A receita, peça por peça",g:1,html:`<table>${th("Na cozinha","No Ansible")}${tr(1,"Quais cozinhas vão preparar","<b>Inventário</b>: quais equipamentos")}${tr(2,"A receita escrita","<b>Playbook</b>: o que deve ficar configurado")}${tr(3,"Os utensílios","<b>Módulos</b>: as ferramentas de cada tarefa")}</table><p class="nota" data-s="4"><b>O limite:</b> uma receita faz um bolo novo a cada vez. O Ansible confere o que já está pronto e faz <b>só o que falta</b>.</p>`},
{t:"Quem fala com quem",html:`${fig("pecas")}<p style="font-size:.74em">SSH: acesso remoto cifrado. WSL: Windows Subsystem for Linux, um Linux dentro do Windows.</p>`},
{t:"O inventário: quem",g:1,html:`<pre style="font-size:.66em">all:
  children:
    roteadores:
      hosts:
        R1: { ansible_host: 10.0.13.1 }
        R2: { ansible_host: 10.0.23.1 }
        R3: { ansible_host: 10.3.3.1 }
      vars:
        ansible_connection: ansible.netcommon.network_cli
        ansible_network_os: cisco.ios.ios
        ansible_user: admin
        ansible_password: "{{ vault_senha_admin }}"</pre><ul>${li(1,"Um <b>grupo</b>, com três equipamentos e seus endereços.")}${li(2,"<b>vars</b>: vale para o grupo inteiro. Aqui, linha de comando por SSH, num Cisco IOS.")}${li(3,"A senha <b>não está aqui</b>: só o nome da variável, entre aspas.")}</ul>`},
{t:"O playbook por dentro",html:`${fig("hierarquia")}<p style="font-size:.74em">NTP: relógio. Syslog: registros. vty: as linhas de acesso remoto do IOS.</p>`},
{t:"Uma tarefa em YAML",g:1,html:`<pre style="font-size:.66em">- name: Configuração base
  hosts: roteadores
  gather_facts: false
  tasks:
    - name: NTP e syslog para o SRV-GER
      cisco.ios.ios_config:
        lines:
          - ntp server 10.3.3.20
          - logging host 10.3.3.20
        save_when: modified</pre><ul>${li(1,"<code>hosts</code>: em quem. <code>tasks</code>: o que fazer. SRV-GER: servidor de gerência.")}${li(2,"<code>lines</code>: as linhas que devem existir.")}${li(3,"<code>save_when: modified</code>: grava se a configuração em uso estiver diferente da salva.")}${li(4,"<code>gather_facts: false</code>: não coleta dados do equipamento antes de começar.")}</ul>`},
{t:"Ensaie antes",g:1,html:`<table>${th("Comando","Para quê")}${tr(1,"<code>--check</code>","Conta o que mudaria, sem mudar")}${tr(1,"<code>--diff</code>","Mostra as linhas")}${tr(2,"<code>--limit R1</code>","Só no R1: o piloto")}</table><pre style="font-size:.62em" data-s="3">ansible-playbook -i inventario.yml base.yml --ask-vault-pass --check --diff --limit R1
ansible-playbook -i inventario.yml base.yml --ask-vault-pass --limit R1
ansible-playbook -i inventario.yml base.yml --ask-vault-pass</pre><p data-s="3">Nesta ordem: ensaio, piloto, todos.</p><p class="nota" data-s="4">O ensaio não prova que o serviço vai funcionar. Depois do piloto, confira no roteador.</p><p style="font-size:.74em"><code>--ask-vault-pass</code> pede a senha do cofre, que aparece no slide 12.</p>`},
{t:"Rodar de novo não estraga",html:`${fig("comparar")}`},
{t:"Três letras que mudam tudo",html:`${fig("abrevia")}<p style="font-size:.74em">Num CSR 1000V, conferimos que <code>logg host</code> é guardado por extenso. O <code>changed</code> repetido segue da regra de comparação do módulo, simulada em Python na aba 8.</p>`},
{t:"Leia o PLAY RECAP",g:1,html:`<pre style="font-size:.66em">R1  : ok=3  changed=1  unreachable=0  failed=0  skipped=0
R2  : ok=0  changed=0  unreachable=1  failed=0  skipped=0
R3  : ok=2  changed=0  unreachable=0  failed=1  skipped=0</pre><table>${th("Host","O que houve","Próximo passo")}${tr(1,"R1","Uma tarefa mudou algo","Rode de novo: espere <code>changed=0</code>")}${tr(2,"R2","Não conectou","Rota, <code>access-class</code>, credencial")}${tr(3,"R3","Uma tarefa falhou","Leia a mensagem dela")}</table><p style="font-size:.78em" data-s="4">Saída ilustrativa. <code>ok</code> conta as tarefas que rodaram sem falha, com ou sem mudança. <code>access-class</code>: a lista que diz quem pode entrar por SSH.</p><p style="font-size:.74em"><code>skipped</code>: tarefas puladas.</p>`},
{t:"Um molde, muitos equipamentos",g:1,html:`<table>${th("Os dados (YAML)","O modelo (Jinja2)","O resultado")}<tr><td data-s="1"><pre style="font-size:.66em">vlans:
  - id: 10
    nome: USUARIOS
  - id: 20
    nome: VOZ</pre></td><td data-s="2"><pre style="font-size:.66em">{% for vlan in vlans %}
vlan {{ vlan.id }}
 name {{ vlan.nome }}
{% endfor %}</pre></td><td data-s="3"><pre style="font-size:.66em">vlan 10
 name USUARIOS
vlan 20
 name VOZ</pre></td></tr></table><p class="nota" data-s="4">Outro prédio, outras VLANs? Mudam os <b>dados</b>. O modelo é o mesmo.</p><p style="font-size:.74em">Jinja2 é o nome da linguagem de modelos. <code>{{ }}</code> é uma lacuna; <code>{% %}</code>, uma instrução.</p>`},
{t:"O cofre das senhas",g:1,html:`<pre style="font-size:.62em" data-s="1">ansible-vault create group_vars/roteadores/vault.yml
ansible-playbook -i inventario.yml base.yml --ask-vault-pass</pre><ul>${li(1,"O primeiro comando cria um arquivo <b>cifrado</b>, com a variável <code>vault_senha_admin</code>.")}${li(2,"O segundo pede a senha do cofre na hora de rodar.")}${li(3,"O Git só vê o arquivo cifrado.")}</ul><p class="nota" data-s="4">A senha já foi para o Git em texto claro? <b>Troque a senha.</b> O histórico guarda a versão antiga.</p><p style="font-size:.74em">Vault: cofre. Git: guarda cada versão dos arquivos.</p>`},
{t:"Um falhou. E os outros?",html:`${fig("lotes")}<p style="font-size:.74em"><code>serial: 4</code> faz os lotes. <code>max_fail_percentage</code> para quando as falhas do lote passam de uma porcentagem. Sem <code>serial</code>, ele trabalha em 5 equipamentos por vez.</p>`},
{t:"A mudança, do Git ao roteador",g:1,html:`<p>A tarefa: acrescentar um segundo servidor de NTP, 10.3.3.21.</p><table>${th("Passo","O que fazer")}${tr(1,"1. Ramo no Git","Acrescente a linha aos dados")}${tr(2,"2. Testes","<code>yamllint</code>, <code>ansible-lint</code> e <code>--check --diff</code> no laboratório")}${tr(3,"3. Revisão","Um colega lê a diferença")}${tr(4,"4. Piloto","<code>--limit R1</code>; confira com <code>show ntp associations</code>")}${tr(5,"5. O resto","Com <code>serial</code>")}${tr(6,"6. Auditoria","À noite, <code>--check --diff</code>, e a cópia de hoje comparada com a de ontem")}</table><p style="font-size:.74em">Lint: conferência automática do estilo e dos erros de um arquivo.</p>`},
{t:"Do sintoma à causa",g:1,html:`<table>${th("O que você vê","O que pensar")}${tr(1,"<code>unreachable=1</code>","Rota, <code>access-class</code> ou credencial: teste o SSH à mão")}${tr(2,"<code>failed=1</code>","Uma tarefa falhou: leia a mensagem")}${tr(3,"Sempre <code>changed=1</code>","Linha diferente da que o roteador guarda")}${tr(3,"<code>changed=0</code>, e há uma linha a mais","O módulo só procura o que <b>falta</b>")}${tr(4,"O módulo não é encontrado","Falta a coleção, ou o nome está errado")}${tr(5,"Erro numa linha com <code>{{ }}</code>","Faltaram as aspas em volta")}</table>`},
{t:"Sua vez: três questões",pausa:1,html:`<ol><li>O resumo mostra <code>SW7 : ok=4 changed=0 unreachable=0 failed=0</code>. O que aconteceu?<p class="resp nota">As quatro tarefas rodaram, e <b>nada precisou mudar</b>: ele já estava como pedido.</p></li><li>São 30 roteadores, com <code>serial: 10</code> e <code>any_errors_fatal: true</code>. O 4º falha. Quantos lotes começaram?<p class="resp nota"><b>Um.</b> O primeiro lote termina a tarefa em andamento, e a execução para.</p></li><li>O playbook pede <code>desc Enlace R2-R3</code>. Qual é o problema?<p class="resp nota">O roteador guarda <code>description Enlace R2-R3</code>. A linha curta <b>sempre parece faltar</b>.</p></li></ol><button class="ver" type="button">Mostrar respostas</button>`},
{t:"Resumo",g:1,html:`<ul>${li(1,"<b>Inventário</b> diz quem; <b>playbook</b> diz o quê; <b>módulo</b> faz.")}${li(2,"Ensaio, piloto e lotes. Na segunda vez, <code>changed=0</code>.")}${li(3,"Linhas <b>como o roteador as mostra</b>.")}${li(4,"Senhas no <b>Vault</b>. Dados separados do modelo.")}${li(5,"Uma falha não para tudo: defina a regra.")}${li(6,"<b>Próxima aula:</b> 13.7, IA nas operações.")}</ul><p style="font-size:.78em"><b>Fontes:</b> documentação do Ansible (docs.ansible.com), das coleções <code>cisco.ios</code> e <code>ansible.netcommon</code> e do Jinja2. Medidas: ficha da Aula 13.6, CSR 1000V.</p>`}
];
window.DECK={titulo:"Curso de Redes · Aula 13.6",arquivo:"Aula-13.6-slides",telas:TELAS,roteiro:ROTEIRO.R,tempos:TEMPOS,audio:"audio/",pdf:"slides.pdf"};
})();
