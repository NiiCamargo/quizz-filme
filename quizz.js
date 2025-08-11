const perguntas = [
  // Fase 1
  [
    {
      pergunta: "Que gênero esse filme pertence?",
      imagem: "img/marrowbone.jpg",
      opcoes: ["Drama", "Ação", "Terror", "Ficção científica"],
      correta: 2
    },
    {
      pergunta: "Qual foi o primeiro filme a ser lançado no mundo?",
      imagem: "img/cinema.jpg",
      opcoes: ["Casablanca", "Sortie de L'Usine Lumière à Lyon", "The Gentleman Tramp", "Os setes samurais"],
      correta: 1
    },
    {
      pergunta: "Qual o filme com mais bilheteria do mundo?",
      imagem: "img/bilheteria.jpg",
      opcoes: ["Titanic", "Barbie", "Top Gun: Maverick", "Avatar"],
      correta: 3
    },
    {
      pergunta: "Quem interpreta o personagem principal em “Piratas do Caribe”?",
      imagem: "img/johnnydeep.jpg",
      opcoes: ["Brad Pitt", "Johnny Depp", "Orlando Bloom", "Tom Cruise"],
      correta: 1
    },
    {
      pergunta: "Qual desses filmes é uma animação da Pixar?",
      imagem: "img/pixar.jpg",
      opcoes: ["Shrek", "Meu Malvado Favorito", "Procurando Nemo", "Madagascar"],
      correta: 2
    },
    {
      pergunta: "Em que ano foi lançado o primeiro filme de “Harry Potter”",
      imagem: "img/hp.jpg",
      opcoes: ["1999", "2000", "2001", "2002"],
      correta: 2
    },
    {
      pergunta: "Quem é o vilão principal em “Vingadores: Guerra Infinita”?",
      imagem: "img/vingadores.jpeg",
      opcoes: ["Loki", "Ultron", "Thanos", "Magneto"],
      correta: 2
    },
    {
      pergunta: "Qual desses filmes é baseado em um livro de Stephen King?",
      imagem: "img/livro.jpg",
      opcoes: ["It – A Coisa", "Jogos Vorazes", "O Código Da Vinci", "O Exorcista"],
      correta: 0
    },
    {
      pergunta: "Qual é o brinquedo cowboy em “Toy Story”?",
      imagem: "img/andy.jpg",
      opcoes: ["Woody", "Buzz", "Andy", "Rex"],
      correta: 0
    },
    {
      pergunta: "Em “O Rei Leão”, qual é o nome do pai de Simba?",
      imagem: "img/reileao.jpg",
      opcoes: ["Mufasa", "Rafiki", "Scar", "Zazu"],
      correta: 0
    },
  ],
  // Fase 2 (adicione outras 10 perguntas)
  [
    {
      pergunta: "Em “Matrix”, o que Neo escolhe tomar?",
      imagem: "img/matrix.jpg",
      opcoes: ["Cápsula verde", "Pílula azul", "Pílula vermelha", "Xarope amarelo"],
      correta: 2
    },
    {
      pergunta: "Em que franquia aparece o personagem Legolas?",
      imagem: "img/legolas.jpg",
      opcoes: ["Harry Potter", "Star Wars", "O Senhor dos Anéis", "Percy Jackson"],
      correta: 2
    },
    {
      pergunta: "Qual é o animal que está sempre com a Rapunzel?",
      imagem: "img/rapunzel.jpg",
      opcoes: ["Sapo", "Lagarto", "Camaleão", "Jacaré"],
      correta: 2
    },
    {
      pergunta: "Qual é o nome do vilão em “Pantera Negra”?",
      imagem: "img/pantera negra.jpg",
      opcoes: ["Killmonger", "Red Skull", "Ultron", "Kang"],
      correta: 0
    },
    {
      pergunta: "Em qual cidade se passa “Ratatouille”?",
      imagem: "img/ratatouille.jpg",
      opcoes: ["Roma", "Nova York", "Paris", "Londres"],
      correta: 2
    },
    {
      pergunta: "Qual é o nome do boneco assassino em um famoso filme de terror?",
      imagem: "img/chucky.jpg",
      opcoes: ["Jason", "Chucky", "Freddy", "Michael"],
      correta: 1
    },
    {
      pergunta: "Em “Os Incríveis”, qual é o poder da Violeta?",
      imagem: "img/violeta.jpg",
      opcoes: ["Super força", "Super velocidade", "Invisibilidade e campo de força", "Fogo"],
      correta: 2
    },
    {
      pergunta: "Em “Star Wars”, qual é o nome verdadeiro de Darth Vader?",
      imagem: "img/Darth Vader.jpeg",
      opcoes: ["Luke Skywalker", "Han Solo", "Anakin Skywalker", "Obi-Wan Kenobi"],
      correta: 2
    },
    {
      pergunta: "Qual desses filmes NÃO é de animação?",
      imagem: "img/animacao.jpg",
      opcoes: ["Divertida Mente", "Shrek", "O Rei Leão (1994)", "A Origem"],
      correta: 3
    },
    {
      pergunta: "Em “Shrek”, qual animal é o melhor amigo do ogro?",
      imagem: "img/shrek.jpg",
      opcoes: ["Gato", "Dragão", "Burro", "Cavalo"],
      correta: 2
    },
  ],
  // Fase 3 (adicione outras 10 perguntas)
  [
    {
      pergunta: "Em “Moana”, quem é o semideus que ajuda a protagonista?",
      imagem: "img/moana.jpg",
      opcoes: ["Maui", "Zeus", "Hércules", "Poseidon"],
      correta: 0
    },
    {
      pergunta: "Qual desses filmes é sobre um grupo de mágicos que cometem roubos usando ilusões?",
      imagem: "img/magico.jpg",
      opcoes: ["Truque de Mestre", "O Grande Truque", "Ilusionista", "Olhos da Justiça"],
      correta: 0
    },
    {
      pergunta: "Em “Encanto”, qual é o único membro da família Madrigal que não tem poderes mágicos?",
      imagem: "img/encanto.jpg",
      opcoes: ["Isabela", "Mirabel", "Camilo", "Dolores"],
      correta: 1
    },
    {
      pergunta: "Qual desses filmes é estrelado por Tom Cruise como um agente secreto?",
      imagem: "img/missao impossivel.jpg",
      opcoes: ["Missão Impossível", "O Código Da Vinci", "O Protetor", "Kingsman"],
      correta: 0
    },
    {
      pergunta: "Em “O Mágico de Oz”, o que Dorothy diz ao bater os calcanhares?",
      imagem: "img/magico de oz.jpg",
      opcoes: ["Não há lugar como o lar.", "Siga a estrada de tijolos amarelos.", "Eu quero voltar para Kansas.", "O lar é onde o coração está."],
      correta: 0
    },
    {
      pergunta: "Qual ator interpretou Deadpool nos cinemas?",
      imagem: "img/deadpool.jpg",
      opcoes: ["Ryan Gosling", "Chris Pratt", "Ryan Reynolds", "Hugh Jackman"],
      correta: 2
    },
     {
      pergunta: "Quem foi o vilão principal em “A Bela Adormecida”?",
      imagem: "img/bela adormecida.jpeg",
      opcoes: ["Úrsula", "Malévola", "Cruella", "Rainha Má"],
      correta: 1
    },
     {
      pergunta: "Em “Doutor Estranho”, o que o personagem aprende a manipular?",
      imagem: "img/dr estranho.jpg",
      opcoes: ["O tempo", "O espaço sideral", "Elementos da natureza", "A mente das pessoas"],
      correta: 0
    },
    {
      pergunta: "Qual é o nome da heroína em “Jogos Vorazes”?",
      imagem: "img/jogos vorazes.jpg",
      opcoes: ["Tris Prior", "Katniss Everdeen", "Bella Swan", "Clary Fray"],
      correta: 1
    },
    {
      pergunta: "Quem é o parceiro de relutância de Mike Wazowski em “Monstros S.A.”?",
      imagem: "img/mike.jpg",
      opcoes: ["Randall", "Sulley", "Boo", "George Sanderson"],
      correta: 1
    },
  ]
];

let faseAtual = 0;
let perguntaAtual = 0;
let pontos = 0;
let tempoRestante = 30;
let timer;

const perguntaEl = document.getElementById("pergunta");
const imagemEl = document.getElementById("imagem-pergunta");
const respostasEl = document.getElementById("respostas");
const tempoEl = document.getElementById("tempo");
const pontosEl = document.getElementById("pontos");
const faseEl = document.getElementById("fase");
const proximaBtn = document.getElementById("proxima");
const mensagemEl = document.getElementById("mensagem");

function carregarPergunta() {
  clearInterval(timer);
  tempoRestante = 30;
  tempoEl.textContent = `Tempo: ${tempoRestante}`;

  const perguntaObj = perguntas[faseAtual][perguntaAtual];
  perguntaEl.textContent = perguntaObj.pergunta;
  imagemEl.src = perguntaObj.imagem;
  respostasEl.innerHTML = "";
  mensagemEl.textContent = "";
  proximaBtn.style.display = "none";

  perguntaObj.opcoes.forEach((texto, index) => {
    const btn = document.createElement("button");
    btn.className = "resposta";
    btn.textContent = texto;
    btn.onclick = () => verificarResposta(index);
    respostasEl.appendChild(btn);
  });

  timer = setInterval(() => {
    tempoRestante--;
    tempoEl.textContent = `Tempo: ${tempoRestante}`;
    if (tempoRestante <= 0) {
      clearInterval(timer);
      mostrarResultado(null);
    }
  }, 1000);
}

function verificarResposta(indice) {
  clearInterval(timer);
  const correta = perguntas[faseAtual][perguntaAtual].correta;
  const botoes = document.querySelectorAll(".resposta");
  botoes.forEach((btn, i) => {
    btn.disabled = true;
    if (i === correta) btn.classList.add("correta");
    else if (i === indice) btn.classList.add("errada");
  });

  if (indice === correta) {
    pontos += 5;
    mensagemEl.textContent = "✅ Resposta correta!";
  } else if (indice !== null) {
    pontos -= 3;
    mensagemEl.textContent = "❌ Resposta errada.";
  } else {
    mensagemEl.textContent = "⏱️ Tempo esgotado.";
  }

  pontosEl.textContent = `Pontos: ${pontos}`;
  proximaBtn.style.display = "inline-block";
}

proximaBtn.onclick = () => {
  perguntaAtual++;
  if (perguntaAtual >= 10) {
    if (pontos >= 20) {
      faseAtual++;
      if (faseAtual < 3) {
        alert("Parabéns! Próxima fase.");
        perguntaAtual = 0;
        faseEl.textContent = `Fase ${faseAtual + 1}`;
        carregarPergunta();
      } else {
        alert("🎉 Você completou o quiz!");
        location.reload();
      }
    } else {
      alert("😢 Pontuação insuficiente. Fim de jogo.");
      location.reload();
    }
  } else {
    carregarPergunta();
  }
};

// Inicia o quiz ao carregar a página
window.onload = carregarPergunta;
