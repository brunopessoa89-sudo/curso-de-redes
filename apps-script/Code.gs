/**
 * IPv4 Master — Banco de dados da Biblioteca no Google Drive (F89)
 * Cole este arquivo inteiro em script.google.com (Novo projeto → Code.gs) e publique como App da Web:
 *   Executar como: eu · Quem tem acesso: qualquer pessoa
 * Antes de publicar: Configurações do projeto → Propriedades do script → adicione CHAVE = <chave gerada no app>.
 * Os dados ficam em: Meu Drive / IPv4 Master / Biblioteca / biblioteca.json (+ backups/).
 * Versão 2 (F92): acrescenta o registro central de MACs (ações macRegistrar e macReservar), em
 *   Meu Drive / IPv4 Master / MAC / registro-mac.json (+ backups/). As ações da Biblioteca não mudaram.
 */
var PASTA_RAIZ = 'IPv4 Master', PASTA_BIB = 'Biblioteca', PASTA_BKP = 'backups', ARQUIVO = 'biblioteca.json';
var MAX_BACKUPS = 20, MAX_BYTES = 20 * 1024 * 1024, VERSAO_SERVICO = 2;
var PASTA_MAC = 'MAC', ARQUIVO_MAC = 'registro-mac.json', MAX_ITENS_MAC = 5000, MAX_RESERVA_MAC = 65536;

function doGet() { return saida_({ ok: true, servico: 'ipv4master-biblioteca', versao: VERSAO_SERVICO, acoes: ['status', 'ler', 'gravar', 'backups', 'restaurar', 'macRegistrar', 'macReservar'] }); }

function doPost(e) {
  try {
    var corpo = e && e.postData && e.postData.contents;
    if (!corpo || corpo.length > MAX_BYTES + 4096) return saida_({ ok: false, erro: 'requisição vazia ou grande demais' });
    var req = JSON.parse(corpo);
    var chave = PropertiesService.getScriptProperties().getProperty('CHAVE');
    if (!chave || chave.length < 20) return saida_({ ok: false, erro: 'CHAVE não configurada nas Propriedades do script (mínimo 20 caracteres)' });
    if (!iguais_(String(req.chave || ''), chave)) return saida_({ ok: false, erro: 'não autorizado' });
    switch (req.acao) {
      case 'status': return saida_(status_());
      case 'ler': return saida_(ler_());
      case 'gravar': return saida_(comTrava_(function () { return gravar_(req); }));
      case 'backups': return saida_(listarBackups_());
      case 'restaurar': return saida_(comTrava_(function () { return restaurar_(String(req.backup || '')); }));
      case 'macRegistrar': return saida_(comTrava_(function () { return macRegistrar_(req); }));
      case 'macReservar': return saida_(comTrava_(function () { return macReservar_(req); }));
      default: return saida_({ ok: false, erro: 'ação desconhecida' });
    }
  } catch (err) { return saida_({ ok: false, erro: 'falha no script: ' + (err && err.message || err) }); }
}

// ---------- armazenamento ----------
function pasta_(pai, nome) { var it = pai.getFoldersByName(nome); return it.hasNext() ? it.next() : pai.createFolder(nome); }
function pastas_() { var raiz = pasta_(DriveApp.getRootFolder(), PASTA_RAIZ), bib = pasta_(raiz, PASTA_BIB); return { bib: bib, bkp: pasta_(bib, PASTA_BKP) }; }
function arquivo_(p) { var it = p.bib.getFilesByName(ARQUIVO); return it.hasNext() ? it.next() : null; }
function lerDoc_(f) { if (!f) return null; var t = f.getBlob().getDataAsString('UTF-8'); var d = JSON.parse(t); return d && d.formato === 'ipv4master-biblioteca-drive' ? d : null; }
function meta_(d) { return d ? { ok: true, existe: true, revisao: d.revisao, hash: d.hash, salvoEm: d.salvoEm, registros: d.registros, dispositivo: d.dispositivo || '' } : { ok: true, existe: false, revisao: 0, hash: '', salvoEm: '', registros: 0 }; }
function status_() { return meta_(lerDoc_(arquivo_(pastas_()))); }
function ler_() { var d = lerDoc_(arquivo_(pastas_())); var m = meta_(d); m.dados = d ? d.dados : null; return m; }

function valida_(dados) {
  if (typeof dados !== 'string' || !dados.length) return 'dados ausentes';
  if (dados.length > MAX_BYTES) return 'Biblioteca maior que 20 MB';
  var st; try { st = JSON.parse(dados); } catch (e) { return 'JSON inválido'; }
  if (!st || st.schemaVersion !== 1 || !Array.isArray(st.records)) return 'formato da Biblioteca inválido (schemaVersion 1 + records)';
  var ids = {}; for (var i = 0; i < st.records.length; i++) { var r = st.records[i]; if (!r || !r.id) return 'registro sem id (posição ' + i + ')'; if (ids[r.id]) return 'id repetido: ' + r.id; ids[r.id] = 1; }
  return null;
}
function gravar_(req) {
  var erro = valida_(req.dados); if (erro) return { ok: false, erro: erro };
  var p = pastas_(), f = arquivo_(p), atual = lerDoc_(f), m = meta_(atual);
  var h = hash_(req.dados);
  if (atual && h === atual.hash) return { ok: true, semMudanca: true, revisao: m.revisao, hash: m.hash, salvoEm: m.salvoEm, registros: m.registros };
  if (!req.forcar && Number(req.revisaoBase || 0) !== Number(m.revisao || 0)) { m.ok = false; m.conflito = true; m.erro = 'conflito: a Biblioteca no Drive mudou (revisão ' + m.revisao + ')'; return m; }
  if (atual) backup_(p, f, atual);
  var doc = { formato: 'ipv4master-biblioteca-drive', versao: 1, revisao: Number(m.revisao || 0) + 1, salvoEm: new Date().toISOString(), hash: h,
              registros: JSON.parse(req.dados).records.length, dispositivo: String(req.dispositivo || '').slice(0, 60), dados: req.dados };
  var txt = JSON.stringify(doc);
  if (f) f.setContent(txt); else f = p.bib.createFile(ARQUIVO, txt, 'application/json');
  var conf = lerDoc_(f); if (!conf || conf.hash !== h || hash_(conf.dados) !== h) return { ok: false, erro: 'verificação após gravar falhou' };
  return { ok: true, revisao: doc.revisao, hash: h, salvoEm: doc.salvoEm, registros: doc.registros };
}
function backup_(p, f, atual) {
  var nome = 'biblioteca-r' + ('00000' + atual.revisao).slice(-6) + '-' + new Date().toISOString().replace(/[:.]/g, '-') + '.json';
  p.bkp.createFile(nome, f.getBlob().getDataAsString('UTF-8'), 'application/json');
  var lista = [], it = p.bkp.getFiles(); while (it.hasNext()) { var x = it.next(); if (/^biblioteca-r\d+-/.test(x.getName())) lista.push(x); }
  lista.sort(function (a, b) { return a.getName() < b.getName() ? 1 : -1; });
  for (var i = MAX_BACKUPS; i < lista.length; i++) lista[i].setTrashed(true); // vai para a lixeira do Drive (recuperável)
}
function listarBackups_() {
  var p = pastas_(), lista = [], it = p.bkp.getFiles();
  while (it.hasNext()) { var x = it.next(); if (/^biblioteca-r\d+-/.test(x.getName())) lista.push({ nome: x.getName(), bytes: x.getSize(), em: x.getLastUpdated().toISOString() }); }
  lista.sort(function (a, b) { return a.nome < b.nome ? 1 : -1; });
  return { ok: true, backups: lista };
}
function restaurar_(nome) {
  var p = pastas_(), it = p.bkp.getFilesByName(nome); if (!/^biblioteca-r\d+-[\w-]+\.json$/.test(nome) || !it.hasNext()) return { ok: false, erro: 'backup não encontrado' };
  var b = lerDoc_(it.next()); if (!b) return { ok: false, erro: 'backup inválido' };
  var f = arquivo_(p), atual = lerDoc_(f);
  return gravar_({ dados: b.dados, forcar: true, revisaoBase: atual ? atual.revisao : 0, dispositivo: 'restauração de ' + nome });
}

// ---------- registro central de MACs (F92) ----------
// Um MAC pertence a uma única instância (key = equipamento + interface de um projeto). Regras:
// - MAC novo: registrado. MAC já registrado com a MESMA key: aceito de novo, sem mudança (reenvio do app).
// - MAC já registrado com OUTRA key (ou repetido no mesmo lote com outra key): devolvido em "conflitos"; nada é sobrescrito.
// - Nada é apagado: um MAC registrado nunca volta a ficar livre.
// - Registro ilegível: a ação falha e o arquivo NÃO é recriado vazio (restaure um backup em MAC/backups).
function pastasMac_() { var raiz = pasta_(DriveApp.getRootFolder(), PASTA_RAIZ), mac = pasta_(raiz, PASTA_MAC); return { mac: mac, bkp: pasta_(mac, PASTA_BKP) }; }
function lerMac_(p) {
  var it = p.mac.getFilesByName(ARQUIVO_MAC), f = it.hasNext() ? it.next() : null;
  if (!f) return { f: null, doc: { formato: 'ipv4master-mac-drive', versao: 1, revisao: 0, salvoEm: '', macs: {}, reserva: null } };
  var d; try { d = JSON.parse(f.getBlob().getDataAsString('UTF-8')); } catch (e) { d = null; }
  if (!d || d.formato !== 'ipv4master-mac-drive' || typeof d.macs !== 'object' || d.macs === null) throw new Error('registro de MAC ilegível em ' + PASTA_RAIZ + '/' + PASTA_MAC + '/' + ARQUIVO_MAC + '; restaure um backup da pasta ' + PASTA_BKP);
  return { f: f, doc: d };
}
function gravarMac_(p, atual, doc) {
  doc.revisao = Number(doc.revisao || 0) + 1; doc.salvoEm = new Date().toISOString();
  var txt = JSON.stringify(doc);
  if (txt.length > MAX_BYTES) return { ok: false, erro: 'registro de MAC maior que 20 MB' };
  var f = atual.f;
  if (f) {
    var nome = 'registro-mac-r' + ('00000' + (doc.revisao - 1)).slice(-6) + '-' + doc.salvoEm.replace(/[:.]/g, '-') + '.json';
    p.bkp.createFile(nome, f.getBlob().getDataAsString('UTF-8'), 'application/json');
    var lista = [], it = p.bkp.getFiles(); while (it.hasNext()) { var x = it.next(); if (/^registro-mac-r\d+-/.test(x.getName())) lista.push(x); }
    lista.sort(function (a, b) { return a.getName() < b.getName() ? 1 : -1; });
    for (var i = MAX_BACKUPS; i < lista.length; i++) lista[i].setTrashed(true); // vai para a lixeira do Drive (recuperável)
    f.setContent(txt);
  } else f = p.mac.createFile(ARQUIVO_MAC, txt, 'application/json');
  var conf = f.getBlob().getDataAsString('UTF-8');
  if (conf !== txt) return { ok: false, erro: 'verificação após gravar o registro de MAC falhou' };
  return null;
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
  var p = pastasMac_(), atual = lerMac_(p), doc = atual.doc, disp = String(req.dispositivo || '').slice(0, 60), agora = new Date().toISOString();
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
  return { ok: true, registrados: novos, jaRegistrados: repetidos, conflitos: conflitos, revisao: doc.revisao, total: Object.keys(doc.macs).length };
}
function macReservar_(req) {
  var q = Number(req.quantidade);
  if (!(q >= 1 && q <= MAX_RESERVA_MAC && Math.floor(q) === q)) return { ok: false, erro: 'quantidade inválida (1 a ' + MAX_RESERVA_MAC + ')' };
  var p = pastasMac_(), atual = lerMac_(p), doc = atual.doc;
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
function hash_(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ('00000000' + h.toString(16)).slice(-8) + '-' + s.length; }
function saida_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
  
