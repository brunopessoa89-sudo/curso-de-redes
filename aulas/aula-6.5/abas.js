/* Explicação do professor própria de cada recurso — Aula 6.5. A teoria está em aula.js; aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>O mapa liga o tamanho dos pacotes ao que acontece quando eles não cabem: fragmentar, avisar ou sumir, e como corrigir.</p>`,
anim:`<p><b>Fragmentador.</b> Informe o datagrama (ou o tamanho do ping do Windows) e o MTU; veja cada fragmento com dados, comprimento, deslocamento e MF. Ligue o DF para ver o descarte.</p>
<p><b>MTU e MSS.</b> Empilhe encapsulamentos sobre o enlace e veja o MTU efetivo, o MSS e os tamanhos certos de ping em cada sistema.</p>
<p><b>Detetive do caminho.</b> Monte um caminho com MTUs diferentes, bloqueie ou não o aviso ICMP e teste com o ping DF ou com uma varredura, como no IOS.</p>`,
info:`<p>Consulta rápida: os tamanhos, os campos da fragmentação e os comandos de teste e de correção.</p>`,
sim:`<p>Chamados de suporte com cara de MTU. Em cada um, pergunte: o pacote grande passa, recebe aviso ou some?</p>`,
pratica:`<p>A prática é o Lab 6.3, executado no Windows (fragmentos capturados) e no EVE-NG (DF, varredura, buraco negro e correção).</p>`};
