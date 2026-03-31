let alunos = JSON.parse(localStorage.getItem("alunos")) || [];
let atual = Number(localStorage.getItem("atual")) || 0;
let ultimoNivel = 0;

const pokemons = {
  fogo: {
    nome: "Charmander",
    tipo: "Fogo",
    imgs: [
      "https://img.pokemondb.net/sprites/black-white/anim/normal/charmander.gif",
      "https://img.pokemondb.net/sprites/black-white/anim/normal/charmeleon.gif",
      "https://img.pokemondb.net/sprites/black-white/anim/normal/charizard.gif"
    ]
  },
  fogo2: {
  nome: "Cyndaquil",
  tipo: "Fogo",
  imgs: [
    "https://img.pokemondb.net/sprites/black-white/anim/normal/cyndaquil.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/quilava.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/typhlosion.gif"
  ]
},

fogo3: {
  nome: "Torchic",
  tipo: "Fogo",
  imgs: [
    "https://img.pokemondb.net/sprites/black-white/anim/normal/torchic.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/combusken.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/blaziken.gif"
  ]
},

fogo4: {
  nome: "Chimchar",
  tipo: "Fogo",
  imgs: [
    "https://img.pokemondb.net/sprites/black-white/anim/normal/chimchar.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/monferno.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/infernape.gif"
  ]
},

fogo5: {
  nome: "Tepig",
  tipo: "Fogo",
  imgs: [
    "https://img.pokemondb.net/sprites/black-white/anim/normal/tepig.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/pignite.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/emboar.gif"
  ]
},

  agua: {
    nome: "Squirtle",
    tipo: "Água",
    imgs: [
      "https://img.pokemondb.net/sprites/black-white/anim/normal/squirtle.gif",
      "https://img.pokemondb.net/sprites/black-white/anim/normal/wartortle.gif",
      "https://img.pokemondb.net/sprites/black-white/anim/normal/blastoise.gif"
    ]
  },
  agua2: {
  nome: "Totodile",
  tipo: "Água",
  imgs: [
    "https://img.pokemondb.net/sprites/black-white/anim/normal/totodile.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/croconaw.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/feraligatr.gif"
  ]
},

agua3: {
  nome: "Mudkip",
  tipo: "Água",
  imgs: [
    "https://img.pokemondb.net/sprites/black-white/anim/normal/mudkip.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/marshtomp.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/swampert.gif"
  ]
},

agua4: {
  nome: "Piplup",
  tipo: "Água",
  imgs: [
    "https://img.pokemondb.net/sprites/black-white/anim/normal/piplup.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/prinplup.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/empoleon.gif"
  ]
},

agua5: {
  nome: "Oshawott",
  tipo: "Água",
  imgs: [
    "https://img.pokemondb.net/sprites/black-white/anim/normal/oshawott.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/dewott.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/samurott.gif"
  ]
},

  planta: {
    nome: "Bulbasaur",
    tipo: "Planta",
    imgs: [
      "https://img.pokemondb.net/sprites/black-white/anim/normal/bulbasaur.gif",
      "https://img.pokemondb.net/sprites/black-white/anim/normal/ivysaur.gif",
      "https://img.pokemondb.net/sprites/black-white/anim/normal/venusaur.gif"
    ]
  },

  planta2: {
  nome: "Chikorita",
  tipo: "Planta",
  imgs: [
    "https://img.pokemondb.net/sprites/black-white/anim/normal/chikorita.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/bayleef.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/meganium.gif"
  ]
},

planta3: {
  nome: "Treecko",
  tipo: "Planta",
  imgs: [
    "https://img.pokemondb.net/sprites/black-white/anim/normal/treecko.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/grovyle.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/sceptile.gif"
  ]
},

planta4: {
  nome: "Turtwig",
  tipo: "Planta",
  imgs: [
    "https://img.pokemondb.net/sprites/black-white/anim/normal/turtwig.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/grotle.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/torterra.gif"
  ]
},

planta5: {
  nome: "Snivy",
  tipo: "Planta",
  imgs: [
    "https://img.pokemondb.net/sprites/black-white/anim/normal/snivy.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/servine.gif",
    "https://img.pokemondb.net/sprites/black-white/anim/normal/serperior.gif"
  ]
},
};

function salvar(){
  localStorage.setItem("alunos", JSON.stringify(alunos));
  localStorage.setItem("atual", atual);
}

function getPontos(a){
  return (a.notas || []).reduce((acc,n)=>acc + Number(n || 0),0);
}

function getNivel(p){
  return Math.floor(p / 100) + 1;
}

// ==========================
// 🧬 ADICIONAR ALUNO + HISTÓRICO
// ==========================
function addAluno(){
  let matricula = document.getElementById("matricula").value;
  let nome = document.getElementById("nome").value;
  let tipo = document.getElementById("pokemonSelect").value;
  let nota = Number(document.getElementById("nota").value);

  if(!nome || !matricula || isNaN(nota)) return;
  if(alunos.some(a => a.matricula === matricula)){
  alert("Já existe um aluno com essa matrícula!");
  return;
}

  alunos.push({
    matricula,
    nome,
    pokemon: tipo,
    notas: [nota],
    historico: [{
      data: new Date().toLocaleString(),
      nota: nota
    }]
  });

  atual = alunos.length - 1;

  document.getElementById("matricula").value = "";
  document.getElementById("nome").value = "";
  document.getElementById("nota").value = "";

  salvar();
  atualizarTudo();
}

// ==========================
// ➕ ADICIONAR NOTA + HISTÓRICO
// ==========================
function addNota(){
  if(alunos.length === 0) return;

  let nota = Number(document.getElementById("novaNota").value);
  if(isNaN(nota)) return;

  alunos[atual].notas.push(nota);

  if(!alunos[atual].historico){
    alunos[atual].historico = [];
  }

  alunos[atual].historico.push({
    data: new Date().toLocaleString(),
    nota: nota
  });

  document.getElementById("novaNota").value = "";

  salvar();
  atualizarTudo();
}

function editarNota(index){
  let a = alunos[atual];

  let atualNota = a.notas[index];

  let nova = prompt(`Editar nota (ou deixe vazio para remover):`, atualNota);

  if(nova === null) return; // cancelou

  if(nova === ""){
    // remover
    a.notas.splice(index,1);

    if(a.historico && a.historico[index]){
      a.historico.splice(index,1);
    }
  } else {
    nova = Number(nova);

    if(isNaN(nova)){
      alert("Valor inválido!");
      return;
    }

    a.notas[index] = nova;

    if(a.historico && a.historico[index]){
      a.historico[index].nota = nova;
      a.historico[index].data = new Date().toLocaleString();
    }
  }

  salvar();
  atualizarTudo();
}
// ==========================
// 🎮 ATUALIZA POKEDEX
// ==========================
function atualizarAtual(){
  if(alunos.length === 0) return;

  let a = alunos[atual];
  let p = pokemons[a.pokemon];

  let pontos = getPontos(a);
  let nivel = getNivel(pontos);

  let img = document.getElementById("pokemonImg");

  if(nivel > ultimoNivel){
    let evo = document.getElementById("evolucao");

    evo.style.display = "flex";

    img.classList.add("flash", "shake");

    setTimeout(()=>{
      img.classList.remove("shake");
      img.classList.add("glow");
    }, 200);

    setTimeout(()=>{
      evo.style.display = "none";
      img.classList.remove("flash", "glow");
    }, 800);
  }

  ultimoNivel = nivel;

  document.getElementById("alunoAtual").textContent = a.nome;
  document.getElementById("tipo").textContent = "Tipo: " + p.tipo;
  document.getElementById("pontos").textContent = "Pontos: " + pontos;
  document.getElementById("nivel").textContent = "Nível: " + nivel;

  let stage = Math.min(nivel - 1, 2);

  img.classList.add("troca");
  img.src = p.imgs[stage];

  setTimeout(()=> img.classList.remove("troca"), 300);

  document.getElementById("notas").innerHTML =
    a.notas.map((n,i)=>`<span onclick="editarNota(${i})">n${i+1}: ${n}</span>`).join("  ")

  atualizarXP(pontos);
}

// ==========================
// 📊 RANKINGS
// ==========================
function atualizarRanking(){
  let tbody = document.getElementById("ranking");
  tbody.innerHTML = "";

  let ordenado = [...alunos].sort((a,b)=>getPontos(b)-getPontos(a));

  ordenado.forEach((a,index)=>{
    let indexReal = alunos.indexOf(a);
    let pontos = getPontos(a);
    let nivel = getNivel(pontos);

    let destaque = "";
    if(index===0) destaque="style='background:rgba(255,215,0,0.3)'";     // ouro
else if(index===1) destaque="style='background:rgba(192,192,192,0.3)'"; // prata
else if(index===2) destaque="style='background:rgba(205,127,50,0.3)'";  // bronze

    let tr = document.createElement("tr");
    tr.innerHTML = `
      <td ${destaque}>${a.matricula}</td>
      <td ${destaque} onclick="irParaAluno(${indexReal})" style="cursor:pointer">
        <b>${a.nome}</b>
      </td>
      <td ${destaque}>${pokemons[a.pokemon].nome}</td>
      <td ${destaque}>
      ${a.notas.map((n,i)=>`n${i+1}: ${n}`).join(" | ")}
      </td>
      <td ${destaque}>${pontos}</td>
      <td ${destaque}>${nivel}</td>
    `;
    tbody.appendChild(tr);
  });
}

function atualizarRankingTipo(){
  let tipos = {};

  // soma pontos por tipo
  alunos.forEach(a=>{
    let tipo = pokemons[a.pokemon].tipo;
    if(!tipos[tipo]) tipos[tipo]=0;
    tipos[tipo]+=getPontos(a);
  });

  // transforma em array e ordena
  let ordenado = Object.keys(tipos)
    .map(t => ({ tipo: t, pontos: tipos[t] }))
    .sort((a,b)=>b.pontos - a.pontos);

  let tbody = document.getElementById("rankingTipo");
  tbody.innerHTML = "";

  ordenado.forEach((item, index)=>{

    let destaque = "";
    if(index===0) destaque="style='background:rgba(255,215,0,0.3)'";     // ouro
    else if(index===1) destaque="style='background:rgba(192,192,192,0.3)'"; // prata
    else if(index===2) destaque="style='background:rgba(205,127,50,0.3)'";  // bronze

    let medalha = "";
    if(index===0) medalha = "🥇";
    else if(index===1) medalha = "🥈";
    else if(index===2) medalha = "🥉";

    let tr = document.createElement("tr");

    tr.innerHTML = `
      <td ${destaque}><b>${medalha} ${item.tipo}</b></td>
      <td ${destaque}>${item.pontos}</td>
    `;

    tbody.appendChild(tr);
  });
}

// ==========================
// ⚡ XP
// ==========================
function atualizarXP(pontos){
  let xpAtual = pontos % 100;
  document.getElementById("xpFill").style.width = xpAtual + "%";
  document.getElementById("xpTexto").textContent = `XP: ${xpAtual}/100`;
}

// ==========================
function atualizarTudo(){
  if(alunos.length>0){
    atualizarXP(getPontos(alunos[atual]));
  }

  atualizarAtual();
  atualizarRanking();
  atualizarRankingTipo();
}

// ==========================
function irParaAluno(index){
  atual = index;
  salvar();
  atualizarAtual();
}

function resetarAlunos(){
  if(!confirm("Apagar todos os alunos?")) return;

  alunos=[];
  atual=0;

  localStorage.clear();

  atualizarTudo();
}

// ==========================
// 📥 EXPORTAR EXCEL (3 ABAS)
// ==========================
function exportarExcel(){
  if(alunos.length === 0){
    alert("Nenhum aluno para exportar!");
    return;
  }

  let wb = XLSX.utils.book_new();

  // ALUNOS
  let dadosAlunos = alunos.map(a=>{
    let pontos = getPontos(a);
    let nivel = getNivel(pontos);

    return {
      Matricula: a.matricula,
      Nome: a.nome,
      Pokemon: pokemons[a.pokemon].nome,
      Tipo: pokemons[a.pokemon].tipo,
      Notas: a.notas.join(", "),
      Pontos: pontos,
      Nivel: nivel
    };
  }).sort((a,b)=>b.Pontos-a.Pontos);

  let ws1 = XLSX.utils.json_to_sheet(dadosAlunos);
  ws1['!autofilter'] = { ref: "A1:G1" };

  // TIPOS
  let tipos = {};
  alunos.forEach(a=>{
    let tipo = pokemons[a.pokemon].tipo;
    if(!tipos[tipo]) tipos[tipo]=0;
    tipos[tipo]+=getPontos(a);
  });

  let ws2 = XLSX.utils.json_to_sheet(
    Object.keys(tipos).map(t=>({
      Tipo: t,
      Pontos: tipos[t]
    }))
  );

  // HISTÓRICO
  let hist = [];
  alunos.forEach(a=>{
    if(a.historico){
      a.historico.forEach(h=>{
        hist.push({
          Nome: a.nome,
          Data: h.data,
          Nota: h.nota
        });
      });
    }
  });

  let ws3 = XLSX.utils.json_to_sheet(hist);

  XLSX.utils.book_append_sheet(wb, ws1, "Alunos");
  XLSX.utils.book_append_sheet(wb, ws2, "Tipos");
  XLSX.utils.book_append_sheet(wb, ws3, "Historico");

  let data = new Date().toLocaleDateString("pt-BR").replace(/\//g,"-");
  XLSX.writeFile(wb, `pokenotas_${data}.xlsx`);
}

// ==========================
// 📤 IMPORTAR EXCEL
// ==========================
function importarExcel(){
  let file = document.getElementById("importarExcel").files[0];
  if(!file) return;

  let reader = new FileReader();

  reader.onload = function(e){
    let data = new Uint8Array(e.target.result);
    let wb = XLSX.read(data, { type: 'array' });

    let sheet = wb.Sheets["Alunos"];
    let json = XLSX.utils.sheet_to_json(sheet);

    alunos = json.map(a => ({
      matricula: a.Matricula,
      nome: a.Nome,
      pokemon: Object.keys(pokemons).find(p=>pokemons[p].nome === a.Pokemon),
      notas: a.Notas.split(",").map(n=>Number(n.trim())),
      historico: []
    }));

    salvar();
    atualizarTudo();
  };

  reader.readAsArrayBuffer(file);
}

// ==========================
function proximo(){
  if(alunos.length===0) return;
  atual = (atual + 1) % alunos.length;
  salvar();
  atualizarAtual();
}

function anterior(){
  if(alunos.length===0) return;
  atual = (atual - 1 + alunos.length) % alunos.length;
  salvar();
  atualizarAtual();
}

// ==========================
function init(){
  let select = document.getElementById("pokemonSelect");

  for(let tipo in pokemons){
    let opt=document.createElement("option");
    opt.value=tipo;
    opt.textContent=pokemons[tipo].nome;
    select.appendChild(opt);
  }

  atualizarTudo();
}

init();