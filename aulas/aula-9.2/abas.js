/* Explicação do professor própria de cada recurso — Aula 9.2. A teoria está em aula.js; aqui não se repete. */
window.AULA_ABAS={
mapa:`<p>O mapa vai do cabeçalho de 8 bytes ao checksum com pseudocabeçalho, aos motivos para escolher o UDP e ao que a aplicação precisa fazer quando o escolhe.</p>`,
anim:`<p><b>Montar um datagrama UDP.</b> Preencha endereços, portas e dados e veja o pseudocabeçalho, o cabeçalho e o checksum, palavra por palavra. Depois, entregue o datagrama a um host com outro endereço e veja a conta do receptor falhar.</p>
<p><b>Checksum passo a passo.</b> Digite palavras de 16 bits, ou um texto, e acompanhe cada soma e cada vai-um. Com um checksum recebido, a ferramenta faz a verificação do receptor.</p>
<p><b>Tamanho e fragmentação.</b> Informe o tamanho dos dados, o MTU e a perda e veja se o datagrama cabe, em quantos fragmentos o IP o divide e quanto a perda cresce.</p>`,
info:`<p>Consulta rápida: campos do cabeçalho, pseudocabeçalho, limites de tamanho, portas e o que a aplicação assume.</p>`,
sim:`<p>Situações com UDP. Escolha a melhor resposta.</p>`,
pratica:`<p>O passo do UDP no Lab 9.3 e a função de checksum da Trilha Python, com o que foi medido num Ubuntu em 09/12.</p>`};
