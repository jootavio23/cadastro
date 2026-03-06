// ===============================
// CLASSE USUARIO
// ===============================

// Classe = molde para criar objetos do tipo Usuario
class Usuario {

  // Constructor é executado automaticamente quando usamos "new Usuario()"
  constructor(nome, idade, foto, latitude, longitude) {

    // Atributos do objeto
    this.nome = nome;           // Armazena o nome
    this.idade = idade;         // Armazena a idade
    this.foto = foto;           // Armazena a imagem em Base64
    this.latitude = latitude;   // Armazena latitude
    this.longitude = longitude; // Armazena longitude
  }

  // Método interno da classe
  // Responsável por gerar o HTML do card do usuário
  gerarCard() {
    return `
      <div class="card">
        <img src="${this.foto}">
        <h3>${this.nome}</h3>
        <p>${this.idade} anos</p>
        <p>📍 Lat: ${this.latitude}</p>
        <p>📍 Long: ${this.longitude}</p>
        <a href="https://www.google.com/maps?q=${this.latitude},${this.longitude}" target="_blank">
          Ver no Google Maps
        </a>
      </div>
    `;
  }
}

// ===============================
// VARIÁVEIS GLOBAIS
// ===============================

// Array que armazenará todos os usuários cadastrados
let usuarios = [];

// Armazena a foto capturada temporariamente
let fotoAtual = "";

// Armazena localização temporária
let latitudeAtual = "";
let longitudeAtual = "";


// ===============================
// CÂMERA (API getUserMedia)
// ===============================

// Função que ativa a câmera do usuário
function ativarCamera() {

  // Solicita acesso à câmera
  navigator.mediaDevices.getUserMedia({ video: true })

    // Se o usuário permitir
    .then(stream => {
      // Conecta o vídeo capturado ao elemento <video>
      document.getElementById("video").srcObject = stream;
    })

    // Se o usuário negar
    .catch(() => {
      alert("Permissão de câmera negada.");
    });
}


// Função que captura uma foto do vídeo
function capturarFoto() {

  let video = document.getElementById("video");
  let canvas = document.getElementById("canvas");
  let context = canvas.getContext("2d");

  // Ajusta tamanho do canvas ao tamanho real do vídeo
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  // Desenha o frame do vídeo dentro do canvas
  context.drawImage(video, 0, 0);

  // Converte a imagem do canvas em Base64
  fotoAtual = canvas.toDataURL("image/png");

  // Mostra a imagem capturada na área de drag
  let dragArea = document.getElementById("dragArea");
  dragArea.innerHTML = `<img src="${fotoAtual}" width="100">`;
}


// ===============================
// GEOLOCALIZAÇÃO (API Geolocation)
// ===============================

// Função que captura latitude e longitude
function capturarLocalizacao(){

  let status = document.getElementById("statusLocalizacao");

  // Verifica se o navegador suporta geolocalização
  if(navigator.geolocation){

    status.innerHTML = "Capturando localização...";

    // Solicita posição atual
    navigator.geolocation.getCurrentPosition(

      // Se funcionar
      function(posicao){

        // Armazena coordenadas com 6 casas decimais
        latitudeAtual = posicao.coords.latitude.toFixed(6);
        longitudeAtual = posicao.coords.longitude.toFixed(6);

        status.innerHTML = "Localização capturada com sucesso!";
      },

      // Se der erro
      function(){
        alert("Não foi possível capturar a localização.");
      }

    );

  }else{
    alert("Geolocalização não suportada.");
  }
}


// ===============================
// CADASTRO
// ===============================

// Função chamada ao clicar em "Cadastrar"
function cadastrar() {

  // Pega valores digitados
  let nome = document.getElementById("nome").value;
  let idade = document.getElementById("idade").value;

  // Validação básica
  if(!nome || !idade || !fotoAtual || !latitudeAtual){
    alert("Preencha todos os campos, capture a foto e a localização.");
    return; // Interrompe execução
  }

  // Cria objeto a partir da classe Usuario
  let usuario = new Usuario(
    nome,
    idade,
    fotoAtual,
    latitudeAtual,
    longitudeAtual
  );

  // Adiciona no array
  usuarios.push(usuario);

  // Atualiza tela
  atualizarLista();

  // Limpa campos
  document.getElementById("nome").value="";
  document.getElementById("idade").value="";
  fotoAtual="";
  latitudeAtual="";
  longitudeAtual="";
  document.getElementById("dragArea").innerHTML="Arraste a foto capturada aqui";
  document.getElementById("statusLocalizacao").innerHTML="";
}


// ===============================
// ATUALIZAR LISTA DE USUÁRIOS
// ===============================

function atualizarLista(){

  let lista = document.getElementById("listaUsuarios");

  // Limpa lista antes de redesenhar
  lista.innerHTML="";

  // Para cada usuário do array
  usuarios.forEach(u=>{

    // Adiciona o card gerado pela classe
    lista.innerHTML += u.gerarCard();
  });
}