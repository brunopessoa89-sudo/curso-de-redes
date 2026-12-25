/**
 * IPv4 Master — Banco de dados da Biblioteca no Google Drive (F89)
 * Cole este arquivo inteiro em script.google.com (Novo projeto → Code.gs) e publique como App da Web:
 *   Executar como: eu · Quem tem acesso: qualquer pessoa
 * Antes de publicar: Configurações do projeto → Propriedades do script → adicione CHAVE = <chave gerada no app>.
 * Os dados ficam em: Meu Drive / IPv4 Master / Biblioteca / biblioteca.json (+ backups/).
 * Versão 2 (F92): acrescenta o registro central de MACs (ações macRegistrar e macReservar), em
 *   Meu Drive / IPv4 Master / MAC / registro-mac.json (+ backups/). As ações da Biblioteca não mudaram.
 * Versão 3 (24/12/2026): recupera um arquivo danificado, desfaz gravação incompleta, guarda também o primeiro backup de
 *   cada dia por 30 dias, recusa redução brusca da Biblioteca sem confirmação e identifica o registro de MACs (macStatus).
 *   Funciona com o app publicado antes dela. Para recuperar o registro de MACs danificado, abra este projeto,
 *   escolha a função RECUPERAR_REGISTRO_MAC na barra do editor e clique em Executar.
 */
var PASTA_RAIZ = 'IPv4 Master', PASTA_BIB = 'Biblioteca', PASTA_BKP = 'backups', ARQUIVO = 'biblioteca.json';
var MAX_BACKUPS = 20, DIAS_BACKUP = 30, MAX_BYTES = 20 * 1024 * 1024, VERSAO_SERVICO = 3;
var MAX_ARQUIVO = 10 * 1024 * 1024; // limite do Google para gravar um arquivo por script
var PASTA_MAC = 'MAC', ARQUIVO_MAC = 'registro-mac.json', MAX_ITENS_MAC = 5000, MAX_RESERVA_MAC = 65536;

function doGet() { return saida_({ ok: true, servico: 'ipv4master-biblioteca', versao: VERSAO_SERVICO }); }

function doPost(e) {
  try {
    var corpo = e && e.postData && e.postData.contents;
    if (!corpo || corpo.length > MAX_BYTES + 4096) return saida_({ ok: false, erro: 'requisição vazia ou grande demais' });
    var req; try { req = JSON.parse(corpo); } catch (e0) {}
    if (!req || typeof req !== 'object') return saida_({ ok: false, erro: 'requisição inválida' });
    var chave = PropertiesService.getScriptProperties().getProperty('CHAVE');
    if (!chave || chave.length < 20) return saida_({ ok: false, erro: 'CHAVE não configurada nas Propriedades do script (mínimo 20 caracteres)' });
    if (!iguais_(String(req.chave || ''), chave)) return saida_({ ok: false, erro: 'não autorizado' });
    switch (req.acao) {
      case 'status': return saida_(status_());
      case 'ler': return saida_(ler_());
      case 'gravar': return saida_(comTrava_(function () { return gravar_(req); }));
      case 'backups': return saida_(listarBackups_());
      case 'restaurar': return saida_(comTrava_(function () { return restaurar_(String(req.backup || '')); }));
      case 'macStatus': return saida_(macStatus_());
      case 'macRegistrar': return saida_(comTrava_(function () { return macRegistrar_(req); }));
      case 'macReservar': return saida_(comTrava_(function () { return macReservar_(req); }));
      default: return saida_({ ok: false, erro: 'ação desconhecida' });
    }
  } catch (err) { return saida_({ ok: false, erro: 'falha no script: ' + (err && err.message || err) }); }
}

// ---------- armazenamento ----------
function primeiro_(it) { while (it.hasNext()) { var x = it.next(); if (!x.isTrashed || !x.isTrashed()) return x; } return null; }
// criar = false (consultas, sem trava): pasta ausente devolve null, para duas chamadas juntas não criarem pastas repetidas
function pasta_(pai, nome, criar) { return pai && (primeiro_(pai.getFoldersByName(nome)) || (criar ? pai.createFolder(nome) : null)); }
function pastas_(criar) { var raiz = pasta_(DriveApp.getRootFolder(), PASTA_RAIZ, criar), bib = pasta_(raiz, PASTA_BIB, criar); return { bib: bib, bkp: pasta_(bib, PASTA_BKP, criar) }; }
function arquivo_(p) { return p.bib ? primeiro_(p.bib.getFilesByName(ARQUIVO)) : null; }
// { doc, bruto }: doc = null com bruto preenchido significa arquivo presente, mas ilegível ou de outro formato
function abrir_(f) {
  if (!f) return { doc: null, bruto: null };
  var t = f.getBlob().getDataAsString('UTF-8'), d = null; try { d = JSON.parse(t); } catch (e) {}
  return { doc: d && d.formato === 'ipv4master-biblioteca-drive' && typeof d.dados === 'string' ? d : null, bruto: t };
}
var ERRO_ILEGIVEL = 'o arquivo ' + ARQUIVO + ' do Drive está danificado ou em outro formato; restaure um backup ou use "Enviar para o Drive" (uma cópia do arquivo atual será guardada em ' + PASTA_BKP + ')';
function meta_(d) { return d ? { ok: true, existe: true, revisao: d.revisao, hash: d.hash, salvoEm: d.salvoEm, registros: d.registros, dispositivo: d.dispositivo || '' } : { ok: true, existe: false, revisao: 0, hash: '', salvoEm: '', registros: 0 }; }
function status_() { var a = abrir_(arquivo_(pastas_(false))); return a.bruto !== null && !a.doc ? { ok: false, ilegivel: true, erro: ERRO_ILEGIVEL } : meta_(a.doc); }
function ler_() { var a = abrir_(arquivo_(pastas_(false))); if (a.bruto !== null && !a.doc) return { ok: false, ilegivel: true, erro: ERRO_ILEGIVEL }; var m = meta_(a.doc); m.dados = a.doc ? a.doc.dados : null; return m; }

function valida_(dados) {
  if (typeof dados !== 'string' || !dados.length) return 'dados ausentes';
  if (dados.length > MAX_BYTES) return 'Biblioteca maior que 20 MB';
  var st; try { st = JSON.parse(dados); } catch (e) { return 'JSON inválido'; }
  if (!st || st.schemaVersion !== 1 || !Array.isArray(st.records)) return 'formato da Biblioteca inválido (schemaVersion 1 + records)';
  var ids = Object.create(null); for (var i = 0; i < st.records.length; i++) { var r = st.records[i]; if (!r || !r.id) return 'registro sem id (posição ' + i + ')'; if (ids[r.id]) return 'id repetido: ' + r.id; ids[r.id] = 1; }
  return null;
}
function gravar_(req) {
  var erro = valida_(req.dados); if (erro) return { ok: false, erro: erro };
  var p = pastas_(true), f = arquivo_(p), a = abrir_(f), atual = a.doc, m = meta_(atual);
  if (f && !atual && !req.forcar) return { ok: false, ilegivel: true, erro: ERRO_ILEGIVEL };
  var h = hash_(req.dados), n = JSON.parse(req.dados).records.length;
  if (atual && h === atual.hash && atual.dados === req.dados) return { ok: true, semMudanca: true, revisao: m.revisao, hash: m.hash, salvoEm: m.salvoEm, registros: m.registros };
  // mesma revisão com outro conteúdo (arquivo recriado ou trocado à mão) também é conflito; hashBase só vem do app novo
  if (!req.forcar && (Number(req.revisaoBase || 0) !== Number(m.revisao || 0) || (atual && req.hashBase && String(req.hashBase) !== atual.hash))) { m.ok = false; m.conflito = true; m.erro = 'conflito: a Biblioteca no Drive mudou (revisão ' + m.revisao + ')'; return m; }
  if (atual && !req.forcar && !req.confirmarReducao && ((n === 0 && m.registros > 0) || (m.registros >= 10 && n < m.registros / 2)))
    return { ok: false, reducao: true, erro: 'a Biblioteca passaria de ' + m.registros + ' para ' + n + ' registros.' };
  var doc = { formato: 'ipv4master-biblioteca-drive', versao: 1, revisao: Math.max(Number(m.revisao || 0), maiorRevisao_(p)) + 1, salvoEm: new Date().toISOString(), hash: h,
              registros: n, dispositivo: String(req.dispositivo || '').slice(0, 60), dados: req.dados };
  var txt = JSON.stringify(doc);
  if (bytes_(txt) > MAX_ARQUIVO) return { ok: false, erro: 'a Biblioteca passou de 10 MB, o limite do Google para gravar por script; nada foi alterado' };
  if (atual) backup_(p, a.bruto, atual); else if (f) p.bkp.createFile('ilegivel-' + carimbo_() + '.json', a.bruto, 'application/json');
  erro = trocar_(f, a.bruto, txt, function () { f = p.bib.createFile(ARQUIVO, txt, 'application/json'); return f; }); if (erro) return { ok: false, erro: erro };
  return { ok: true, revisao: doc.revisao, hash: h, salvoEm: doc.salvoEm, registros: doc.registros };
}
// grava, relê e confere; se a gravação falhar ou ficar incompleta, devolve o texto anterior
function trocar_(f, antes, txt, criar) {
  var novo = !f, erro = '';
  try { if (novo) f = criar(); else f.setContent(txt); if (f.getBlob().getDataAsString('UTF-8') === txt) return null; erro = 'verificação após gravar falhou'; }
  catch (e) { erro = 'falha ao gravar: ' + (e && e.message || e); }
  if (novo) { if (f) f.setTrashed(true); return erro + '; nada foi alterado'; }
  try { f.setContent(antes); if (f.getBlob().getDataAsString('UTF-8') === antes) return erro + '; o arquivo anterior foi mantido'; } catch (e2) {}
  return erro + '; o arquivo pode ter ficado incompleto: restaure o backup mais recente';
}
function carimbo_() { return new Date().toISOString().replace(/[:.]/g, '-'); }
function maiorRevisao_(p) { var n = 0, it = p.bkp.getFiles(); while (it.hasNext()) { var k = /^biblioteca-r(\d+)-/.exec(it.next().getName()); if (k) n = Math.max(n, Number(k[1])); } return n; }
function backup_(p, bruto, atual) {
  p.bkp.createFile('biblioteca-r' + ('00000' + atual.revisao).slice(-6) + '-' + carimbo_() + '.json', bruto, 'application/json');
  limpar_(p.bkp, /^biblioteca-r\d+-/);
}
// ficam os 20 backups mais recentes e, dos últimos 30 dias, o primeiro de cada dia
function limpar_(pasta, padrao) {
  var lista = [], it = pasta.getFiles(); while (it.hasNext()) { var x = it.next(); if (padrao.test(x.getName())) lista.push({ f: x, n: x.getName() }); }
  lista.sort(function (a, b) { return a.n < b.n ? 1 : -1; });
  var dia = function (n) { var k = /-(\d{4}-\d\d-\d\d)T/.exec(n); return k ? k[1] : ''; }, limite = new Date(Date.now() - DIAS_BACKUP * 86400000).toISOString().slice(0, 10);
  for (var i = MAX_BACKUPS; i < lista.length; i++) { var d = dia(lista[i].n), primeiroDoDia = !lista[i + 1] || dia(lista[i + 1].n) !== d;
    if (!(d && d >= limite && primeiroDoDia)) lista[i].f.setTrashed(true); } // vai para a lixeira do Drive (recuperável)
}
function listarBackups_() {
  var p = pastas_(false), lista = []; if (!p.bkp) return { ok: true, backups: lista };
  var it = p.bkp.getFiles();
  while (it.hasNext()) { var x = it.next(); if (/^biblioteca-r\d+-/.test(x.getName())) lista.push({ nome: x.getName(), bytes: x.getSize(), em: x.getLastUpdated().toISOString() }); }
  lista.sort(function (a, b) { return a.nome < b.nome ? 1 : -1; });
  return { ok: true, backups: lista };
}
function restaurar_(nome) {
  var p = pastas_(true), x = /^biblioteca-r\d+-[\w-]+\.json$/.test(nome) ? primeiro_(p.bkp.getFilesByName(nome)) : null; if (!x) return { ok: false, erro: 'backup não encontrado' };
  var b = abrir_(x).doc; if (!b || hash_(b.dados) !== b.hash) return { ok: false, erro: 'backup inválido' };
  return gravar_({ dados: b.dados, forcar: true, dispositivo: 'restauração de ' + nome });
}

// ---------- registro central de MACs (F92) ----------
// Um MAC pertence a uma única instância (key = equipamento + interface de um projeto). Regras:
// - MAC novo: registrado. MAC já registrado com a MESMA key: aceito de novo, sem mudança (reenvio do app).
// - MAC já registrado com OUTRA key (ou repetido no mesmo lote com outra key): devolvido em "conflitos"; nada é sobrescrito.
// - Nada é apagado: um MAC registrado nunca volta a ficar livre.
// - Registro ilegível: a ação falha e o arquivo NÃO é recriado vazio (execute RECUPERAR_REGISTRO_MAC no editor).
// - doc.id identifica o registro: se ele for recriado ou recuperado, o id muda e os aparelhos enviam os seus MACs de novo.
function pastasMac_(criar) { var raiz = pasta_(DriveApp.getRootFolder(), PASTA_RAIZ, criar), mac = pasta_(raiz, PASTA_MAC, criar); return { mac: mac, bkp: pasta_(mac, PASTA_BKP, criar) }; }
function lerMac_(p) {
  var f = p.mac ? primeiro_(p.mac.getFilesByName(ARQUIVO_MAC)) : null;
  if (!f) return { f: null, doc: { formato: 'ipv4master-mac-drive', versao: 1, revisao: 0, salvoEm: '', macs: {}, reserva: null } };
  var d; try { d = JSON.parse(f.getBlob().getDataAsString('UTF-8')); } catch (e) { d = null; }
  if (!d || d.formato !== 'ipv4master-mac-drive' || typeof d.macs !== 'object' || d.macs === null) throw new Error('registro de MAC ilegível em ' + PASTA_RAIZ + '/' + PASTA_MAC + '/' + ARQUIVO_MAC + '; no editor do script, execute a função RECUPERAR_REGISTRO_MAC');
  return { f: f, doc: d };
}
function novoId_() { var o = ''; for (var i = 0; i < 4; i++) o += ('0000' + Math.floor(Math.random() * 65536).toString(16)).slice(-4); return o; }
function gravarMac_(p, atual, doc) {
  doc.revisao = Number(doc.revisao || 0) + 1; doc.salvoEm = new Date().toISOString(); if (!doc.id) doc.id = novoId_();
  var txt = JSON.stringify(doc), f = atual.f, antes = null;
  if (bytes_(txt) > MAX_ARQUIVO) return { ok: false, erro: 'registro de MAC maior que 10 MB, o limite do Google para gravar por script' };
  if (f) {
    antes = f.getBlob().getDataAsString('UTF-8');
    p.bkp.createFile('registro-mac-r' + ('00000' + (doc.revisao - 1)).slice(-6) + '-' + carimbo_() + '.json', antes, 'application/json');
    limpar_(p.bkp, /^registro-mac-r\d+-/);
  }
  var erro = trocar_(f, antes, txt, function () { return p.mac.createFile(ARQUIVO_MAC, txt, 'application/json'); });
  return erro ? { ok: false, erro: 'registro de MAC: ' + erro } : null;
}
function macStatus_() { var d = lerMac_(pastasMac_(false)).doc; return { ok: true, registro: d.id || '', revisao: d.revisao, total: Object.keys(d.macs).length }; }
// Executar no editor do script, só quando o registro estiver ilegível. Usa o backup legível mais recente; a faixa de reserva
// recomeça com outro prefixo, para nenhum MAC já entregue depois desse backup ser repetido.
function RECUPERAR_REGISTRO_MAC() {
  var r = comTrava_(function () {
    var p = pastasMac_(true), f = primeiro_(p.mac.getFilesByName(ARQUIVO_MAC)), bom = true; try { lerMac_(p); } catch (e) { bom = false; }
    if (bom) return { ok: true, mensagem: 'O registro de MACs está legível. Nada foi alterado.' };
    var lista = [], it = p.bkp.getFiles(); while (it.hasNext()) { var x = it.next(); if (/^registro-mac-r\d+-/.test(x.getName())) lista.push(x); }
    lista.sort(function (a, b) { return a.getName() < b.getName() ? 1 : -1; });
    for (var i = 0; i < lista.length; i++) { var d = null; try { d = JSON.parse(lista[i].getBlob().getDataAsString('UTF-8')); } catch (e) {}
      if (!d || d.formato !== 'ipv4master-mac-drive' || typeof d.macs !== 'object' || d.macs === null) continue;
      var bruto = f.getBlob().getDataAsString('UTF-8'); p.bkp.createFile('ilegivel-' + carimbo_() + '.json', bruto, 'application/json');
      d.id = novoId_(); d.reserva = null; d.revisao = Number(d.revisao || 0) + 1; d.salvoEm = new Date().toISOString();
      var erro = trocar_(f, bruto, JSON.stringify(d)); if (erro) return { ok: false, erro: erro };
      return { ok: true, mensagem: 'Registro de MACs recuperado de ' + lista[i].getName() + ' com ' + Object.keys(d.macs).length + ' MACs.' }; }
    return { ok: false, erro: 'nenhum backup legível em ' + PASTA_RAIZ + '/' + PASTA_MAC + '/' + PASTA_BKP };
  });
  if (typeof Logger !== 'undefined') Logger.log(r.mensagem || r.erro); return r;
}
function normMac_(s) { var h = String(s || '').replace(/[^0-9a-f]/gi, '').toUpperCase(); return h.length === 12 ? h.match(/.{2}/g).join(':') : null; }
function macRegistrar_(req) {
  var itens = req.itens;
  if (!Array.isArray(itens) || !itens.length) return { ok: false, erro: 'itens ausentes' };
  if (itens.length > MAX_ITENS_MAC) return { ok: false, erro: 'lote grande demais (máximo ' + MAX_ITENS_MAC + ' itens)' };
  for (var i = 0; i < itens.length; i++) {
    var it = itens[i];
    if (!it || typeof it !== 'object') return { ok: false, erro: 'item inválido (posição ' + i + ')' };
    if (!normMac_(it.mac)) return { ok: false, erro: 'MAC inválido (posição ' + i + '): ' + String(it.mac).slice(0, 40) };
    if (typeof it.key !== 'string' || !it.key || it.key.length > 300) return { ok: false, erro: 'key inválida (posição ' + i + ')' };
  }
  var p = pastasMac_(true), atual = lerMac_(p), doc = atual.doc, disp = String(req.dispositivo || '').slice(0, 60), agora = new Date().toISOString();
  var novos = 0, repetidos = 0, conflitos = [], txt = function (v) { return v === undefined || v === null ? '' : String(v).slice(0, 300); };
  for (var j = 0; j < itens.length; j++) {
    var x = itens[j], m = normMac_(x.mac), reg = doc.macs[m];
    if (reg) {
      if (reg.key === x.key) { repetidos++; continue; }
      conflitos.push({ mac: x.mac, existente: reg.key + (reg.dispositivo ? ' (aparelho ' + reg.dispositivo + ')' : '') });
      continue;
    }
    doc.macs[m] = { key: x.key, projeto: txt(x.projeto), equipamento: txt(x.equipamento), interface: txt(x['interface']), em: txt(x.em), dispositivo: disp, registradoEm: agora };
    novos++;
  }
  if (novos) { var erro = gravarMac_(p, atual, doc); if (erro) return erro; }
  return { ok: true, registrados: novos, jaRegistrados: repetidos, conflitos: conflitos, registro: doc.id || '', revisao: doc.revisao, total: Object.keys(doc.macs).length };
}
function macReservar_(req) {
  var q = Number(req.quantidade);
  if (!(q >= 1 && q <= MAX_RESERVA_MAC && Math.floor(q) === q)) return { ok: false, erro: 'quantidade inválida (1 a ' + MAX_RESERVA_MAC + ')' };
  var p = pastasMac_(true), atual = lerMac_(p), doc = atual.doc;
  if (!doc.reserva) { // prefixo de 3 bytes localmente administrado e unicast (bit U/L = 1, bit I/G = 0), sorteado uma vez
    var b0 = (Math.floor(Math.random() * 256) & 0xFC) | 0x02, h2 = function (n) { return ('0' + n.toString(16)).slice(-2).toUpperCase(); };
    doc.reserva = { prefixo: h2(b0) + h2(Math.floor(Math.random() * 256)) + h2(Math.floor(Math.random() * 256)), proximo: 0, reservas: 0 };
  }
  var ini = Number(doc.reserva.proximo || 0);
  if (ini + q > 0xFFFFFF) return { ok: false, erro: 'faixa de MAC do prefixo ' + doc.reserva.prefixo + ' esgotada' };
  doc.reserva.proximo = ini + q; doc.reserva.reservas = Number(doc.reserva.reservas || 0) + 1;
  var erro = gravarMac_(p, atual, doc); if (erro) return erro;
  return { ok: true, prefixo: doc.reserva.prefixo, inicio: ini, fim: ini + q, revisao: doc.revisao };
}

// ---------- utilidades ----------
function comTrava_(fn) { var t = LockService.getScriptLock(); if (!t.tryLock(20000)) return { ok: false, erro: 'Drive ocupado, tente de novo' }; try { return fn(); } finally { t.releaseLock(); } }
function iguais_(a, b) { if (a.length !== b.length) return false; var d = 0; for (var i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }
function bytes_(s) { var n = 0; for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); n += c < 128 ? 1 : c < 2048 ? 2 : c >= 0xD800 && c < 0xE000 ? 2 : 3; } return n; }
function hash_(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ('00000000' + h.toString(16)).slice(-8) + '-' + s.length; }
function saida_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
  
