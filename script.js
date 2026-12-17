window.onload = () => {
    const canvas = document.querySelector('canvas');
    const context = canvas.getContext("2d"); 
    const botaoReset = document.getElementById('botao');
        const botaoInicio = document.getElementById('botaoInico');

    function ajustarTela() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    ajustarTela(); 

    //------VARIAVEIS UTEIS
    let up = 87, down = 83, left = 65, right = 68, regaregar = 82;
    let tecla1 = 49, tecla2 = 50, tecla3 = 51, tecla4 = 52;
    let movercima = false, movecesquerda = false, movebaixo = false, movedireita = false, Rp= false,Rr= false,Rd = false;
    let atacando = false;
    let poderaatacar = true
    let carregamentoP = true; 
    let carregamentoR = true; 
    let carregamentoD = true;
    let shootingSpeed = 15;
    let TamanhoBala = 8; 
    let TamanhoBalaHeight = 8
    let cooldownTiro = 0; // Tempo restante para o próximo tirose
    let podeatirar = false
    let gameOver = false; 
    let inicio = false
    let danoPistola = 40;
    let danoRifle = 50; 
    let danoDoze = 30 ; 
    let dano = 0
    let danoFaca = 50; 
    let danoZomie = 1;
    let BalaRifle = 10;
    let BalaPistola = 5;
    let BalaDose = 4
    let PenteRifle = 0;
    let PentePistola = 0; 
    let PenteDose = 0;
    let MaxPistola = 12;
    let MaxDoze = 8;
    let MaxRifle = 30

    //arrays uteis
    let projectile = [];
    let zombies = [];
    let particle = [];
    let municao = [];
    
    //------IMGS---------
    let xVida = canvas.width * 0.80
    let yVida = canvas.height * 0.05
    let vidaWidth = canvas.width * 0.5
    let vidaHeight = canvas.height * 0.10

 function RubVida(){
    context.save();
context.beginPath()
context.strokeStyle = "rgb(255, 255, 255)"; 
context.fillStyle= "#f00"

context.lineWidth = 2; 

//Define a posição (x, y) e o tamanho (largura, altura) do bloco
context.rect(xVida,yVida,jogador.vida* 25,25);
context.rect(xVida,yVida,jogador.vida* 25,25);

context.fill()
context.strokeStyle = "rgb(255, 255, 255)"; 
context.lineWidth = 2; 
context.rect(xVida,yVida,10 * 25,25);
context.stroke();

context.textAlign = "right";
context.textBaseline = "bottom";
context.fillStyle = "white";
context.font = "40px Arial";

let x = canvas.width - 20;  // 20 pixels de margem da borda direita
let y = canvas.height - 20;

if(jogador.armaAtual === "pistola"){
context.fillText(PentePistola + "/" + BalaPistola, x, y)
}
else if(jogador.armaAtual === "dose"){
context.fillText(PenteDose + "/" + BalaDose, x, y)
}
else if(jogador.armaAtual === "rifle"){
context.fillText(PenteRifle + "/" + BalaRifle, x, y)
}
else{

}

context.restore();
    }

    let mapa = new Image();
    mapa.src = "mpa.png";
    let imagemJogador = new Image();
    imagemJogador.src = "pnsg1.png";
    
    let jogador = new Sprite(imagemJogador);
    jogador.posx = window.innerWidth / 2 - jogador.width / 2;
    jogador.posy = window.innerHeight / 2 - jogador.height / 2;

    // Carregando a imagem do zumbi uma vez globalmente para os clones usarem
    let imagemZombie = new Image();
    imagemZombie.src = "Zombie.png";

    function SpawmZombie(){
       
        let zombie = new Zombies(imagemZombie);
        spawmRamdom(zombie);
        zombies.push(zombie);
    }

        //array de colisão mapa
    let objetosColisao = [
{ 
 pontos: [
            { px: 0.6250, py: 0.3000 },
            { px: 0.6750, py: 0.3400 },
            { px: 0.6550, py: 0.4100 },
            { px: 0.6050, py: 0.3800 }
        ]
    },
    // CAIXA 2 (Centro Esquerda)
    {
        pontos: [
            { px: 0.3200, py: 0.3300 },
            { px: 0.3850, py: 0.3350 },
            { px: 0.3800, py: 0.4400 },
            { px: 0.3150, py: 0.4250 }
        ]
    },
    // CAIXA 3 (Inferior Direita)
    {
        pontos: [
            { px: 0.8150, py: 0.6250 },
            { px: 0.8750, py: 0.6300 },
            { px: 0.8700, py: 0.7300 },
            { px: 0.8100, py: 0.7250 }
        ]

    },
    // CAIXA 4 (Lado Esquerdo )
{
    pontos: [
        { px: 0.1973, py: 0.6200 },
        { px: 0.2400, py: 0.5446 }, 
        { px: 0.1946, py: 0.4700 }, 
        { px: 0.1500, py: 0.5524 } 
    ]
},
  // CAIXA 5 (Lado Esquerdo baixo)
{ 
    pontos: [
        { px: 0.2619, py: 0.8263 }, 
        { px: 0.3094, py: 0.8232 },
        { px: 0.3049, py: 0.9984 }, 
        { px: 0.2664, py: 0.9953 }  
    ]
},
// CAIXA 6 
{
pontos: [
        { px: 0.2224, py: 0.5477 },
        { px: 0.1991, py: 0.5947 }, 
        { px: 0.1731, py: 0.5493 },
        { px: 0.1955, py: 0.5055 } 
    ]
},
{

    pontos: [
        { px: 0.3138, py: 0.3631 }, // Aumentado (era 0.2888)
        { px: 0.3237, py: 0.2363 }, // Aumentado (era 0.2987)
        { px: 0.1587, py: 0.1894 }, // Mantido
        { px: 0.1471, py: 0.3130 }  // Mantido
    ]
},
{

    pontos: [
        { px: 0.0914, py: 0.3552 }, // Aumentado (era 0.0664)
        { px: 0.1039, py: 0.2175 }, // Aumentado (era 0.0789)
        { px: 0.0018, py: 0.1909 }, // Mantido
        { px: 0.0000, py: 0.3302 }  // Mantido
    ]
},
// CARRO 3 (Proporções Originais)
{
    pontos: [
        { px: 0.7022, py: 0.4851 },
        { px: 0.7605, py: 0.4382 },
        { px: 0.8197, py: 0.6745 },
        { px: 0.7605, py: 0.7121 }
    ]
},
// CARRO 4 (Canto Direito)
{
    pontos: [
        { px: 0.9166, py: 0.7105 },
        { px: 0.9067, py: 0.6025 },
        { px: 0.9982, py: 0.5603 },
        { px: 0.9973, py: 0.6823 }
    ]
},
// CARRO 5 (Canto Superior Direito)
{
    pontos: [
        { px: 0.8224, py: 0.2457 },
        { px: 0.8332, py: 0.3568 },
        { px: 0.9955, py: 0.3005 },
        { px: 0.9803, py: 0.1753 }
    ]
},
// carro 6 (Inferior Central)
{
    pontos: [
        { px: 0.5857, py: 0.8545 },
        { px: 0.6395, py: 0.8905 },
        { px: 0.6206, py: 0.9953 },
        { px: 0.5534, py: 0.9953 }
    ]
},
// CARRO 7 (Borda Esquerda Inferior)
{
    pontos: [
        { px: 0.0206, py: 0.7199 }, // Canto Direito Inferior
        { px: 0.0341, py: 0.6244 }, // Canto Direito Superior
        { px: 0.0000, py: 0.6025 }, // Borda Esquerda Superior
        { px: 0.0000, py: 0.7167 }  // Borda Esquerda Inferior
    ]
},
]

// COLISAO DOS OBJETOS 
function verificarColisaoMapa(jogador) {
    // Percorre todos os polígonos que você cadastrar
    for (let obj of objetosColisao) {
        let path = new Path2D();
        
        // Começa o desenho no primeiro ponto
        path.moveTo(obj.pontos[0].px * canvas.width, obj.pontos[0].py * canvas.height);
        
        // Liga os outros pontos
        for (let i = 1; i < obj.pontos.length; i++) {
            path.lineTo(obj.pontos[i].px * canvas.width, obj.pontos[i].py * canvas.height);
        }
        path.closePath();

        // Checa se o centro do jogador está dentro dessa forma
        if (context.isPointInPath(path, jogador.CenterX(), jogador.CenterY())) {
            return true; // Bateu!
        }
    }
    return false; // Caminho livre
}

//SPAWM ALETORIO DOS ZOMBIES
function spawmRamdom(zombie){
    if(inicio){
const alturaRua = canvas.height * 0.3;
const ruaYInicial = (canvas.height / 2) - (alturaRua / 2);
const ruaYFinal = (canvas.height / 2) + (alturaRua / 2);

const alturaRuaX = canvas.width * 0.3;
const ruaXInicial = (canvas.width / 2) - (alturaRuaX / 2);
const ruaXFinal = (canvas.width / 2) + (alturaRuaX / 2);

const offsetW = zombie.width; 
const offsetH = zombie.height;

if (Math.random() < 0.5) {
 
    if (Math.random() < 0.5) {
    
        zombie.posx = -offsetW; 
    } else {
        zombie.posx = canvas.width + offsetW
    }

   zombie.posy = ruaYInicial + Math.random() * (ruaYFinal - ruaYInicial) ;

} else {

    if (Math.random() < 0.5) {
         zombie.posy = -offsetH; 
    } else {
        zombie.posy = canvas.height + offsetH; 
    }
    
   zombie.posx = ruaXInicial + Math.random() * (ruaXFinal - ruaXInicial) ;
}
}
}

    // ---------EVENTOS DE TECLAS-----------

    canvas.addEventListener("click",function(e) {
        canvas.requestPointerLock();

    });


 //FUNÇÂO DE GAME OVER
function jogadorMorreu() {
   
    document.getElementById('tela-game-over').classList.add('ativo');
    gameOver=== true
    document.exitPointerLock();
  
}
    //reinicia o jogo
botaoReset.addEventListener('click', () => {
    // Recarrega a página atual, resetando o jogo do zero
    location.reload();  
});
function InicioGame(){
    document.getElementById('tela-inicio').classList.add('ativo'); 
    document.exitPointerLock();
}

botaoInicio.addEventListener('click', () => {
 botaoInicio.addEventListener('click', () => {
    inicio = true; // Ativa o jogo nas outras funções
    canvas.requestPointerLock(); // Trava o mouse direto no jogo ao iniciar
    
    // Esconde a tela de início (remove a classe 'ativo' ou adiciona uma classe de esconder)
    document.getElementById('tela-inicio').classList.remove('ativo'); 
});
});
    
    let vMouse = { x: 100, y: 0 }; 

//window.addEventListener('mouseup', function(e) {},false)

    window.addEventListener('mousedown', function(e) {
        if (!inicio) return
        if (e.button === 0 && poderaatacar && jogador.armaAtual === "faca") {
            for (let i = zombies.length - 1; i >= 0; i--) {
            JapodeAtacar(zombies[i], i);
        }
           
        }
        if(jogador.armaAtual === "pistola" || jogador.armaAtual === "rifle" || jogador.armaAtual === "dose" ){
        let dx = (jogador.posx + vMouse.x) - jogador.CenterX();
        let dy = (jogador.posy + vMouse.y) - jogador.CenterY();
        let angle = Math.atan2(dy, dx);

        
        let distanciaPontaArma = 16;
 
       let offsetLateral = 10; 
       let balaX = jogador.CenterX() + Math.cos(angle) * distanciaPontaArma - Math.sin(angle) * offsetLateral;
       let balaY = jogador.CenterY() + Math.sin(angle) * distanciaPontaArma + Math.cos(angle) * offsetLateral;

       let velocity = {
        x: Math.cos(angle) * shootingSpeed,
        y: Math.sin(angle) * shootingSpeed
    } 
  podeatirar = true

 //PISTOLA
if (jogador.armaAtual === "pistola") {
    if(PentePistola > 0){
    if (cooldownTiro <= 0) {
      if(carregamentoP === true){
      projectile.push(new Bala(balaX, balaY, TamanhoBala,TamanhoBalaHeight,"rgb(255, 145, 0)", velocity));
 PentePistola --
 cooldownTiro = 20;
    }
      }else{
  
} 
   
    //dano da pistola
    dano = danoPistola
        
    }
}

    //RIFLE
      if(jogador.armaAtual === "rifle"){
        if(PenteRifle > 0){
   if (cooldownTiro <= 0) {
     if(carregamentoR === true){ 
         projectile.push(new Bala(balaX, balaY, TamanhoBala,TamanhoBalaHeight,"rgb(255, 145, 0)", velocity));
          PenteRifle --
          cooldownTiro = 1; 
      }else{
  
      }
     
}
//dano do Rifle
    dano = danoRifle
    }else{

        } 
       }

    //DOZE
      if(jogador.armaAtual === "dose"){
        if(PenteDose > 0){
   if (cooldownTiro <= 0) {
    for(let i = 0; i < 12; i++){
        const grau = 30 * (Math.PI / 180)

        const randomOffset = (Math.random() - 0.5) * grau;
        const speedVariation = shootingSpeed * (0.9 + Math.random() * 0.2);

    const finalAngle = angle + randomOffset;
  const velocity = {
    
        x: Math.cos(finalAngle) * speedVariation,
        y: Math.sin(finalAngle) * speedVariation
        };
 if(carregamentoD === true){ 
    projectile.push(new Bala(balaX, balaY, 6,6,"rgb(255, 145, 0)", velocity)); 
    if(i === 11){
     PenteDose --
    } 
    cooldownTiro = 1; 
      }else{
       
}
}
}
        }
//dano da DOze
    dano = danoDoze
    }
    }      
    });

    window.addEventListener('keydown', function(e){
        if(inicio){
        let key = e.keyCode;
        switch (key) {
        case right: movedireita = true; 
        break;
        case up: movercima = true; 
        break;
        case left: movecesquerda = true; 
        break;
        case down: movebaixo = true; 
        break;
      case regaregar: 
                // Só ativa a recarga se a arma atual precisar e não estiver carregando
                if (jogador.armaAtual === "pistola" && carregamentoP){

                 Rp = true;
                }
                if (jogador.armaAtual === "rifle"  && carregamentoR) {
                    Rr = true;
                }
                if (jogador.armaAtual === "dose"  && carregamentoD) {
                    Rd = true;}
                break;
        break;
        case tecla1: jogador.armaAtual = "faca"; 
        break;
        case tecla2: jogador.armaAtual = "pistola"; 
        break;
        case tecla3: jogador.armaAtual = "rifle"; 
        break;
        case tecla4: jogador.armaAtual = "dose"; 
        break;
        }
    }
    }, false);

    window.addEventListener('keyup', function(e){
        if(inicio){
        let key = e.keyCode;
        switch (key) {
        case right: movedireita = false;
         break;
        case up: movercima = false; 
        break;
        case left: movecesquerda = false; 
        break;
        case down: movebaixo = false;
        break;
        }
    }
    }, false); 

    //função de atacar com a faca
   // Função de atacar com a faca
let podeFacada = true;
let naoAtacar = false;

function JapodeAtacar(zombie, index) {

    // Ativa o estado de ataque no jogador
    atacando = true;
    poderaatacar = false;
    // Define o dano da faca
    let danofaca = danoFaca; 

    setTimeout(() => {
        atacando = false;
        poderaatacar = true;
    }, 750);

    // 1. Vetor de distância entre o jogador e o zumbi
    let zrX = zombie.CenterX() - jogador.CenterX();
    let zrY = zombie.CenterY() - jogador.CenterY();
    let distancia = Math.sqrt(zrX * zrX + zrY * zrY);

    // 2. Define o alcance máximo da faca em pixels
    let alcanceFaca = 70; 
let empurrar = 10
    // 3. Verifica se o zumbi está perto o suficiente
    if(gameOver === false){
    if (distancia <= alcanceFaca) {
        
        // 4. Verifica se o zumbi está na FRENTE do jogador (Cone de ataque de ~90 graus)
        // Criamos um vetor unitário para a direção que o jogador está olhando
        let olharX = Math.cos(jogador.rotacao);
        let olharY = Math.sin(jogador.rotacao);

        // Criamos um vetor unitário para a direção onde o zumbi está
        let direcaoZumbiX = zrX / distancia;
        let direcaoZumbiY = zrY / distancia;

        // Produto escalar: diz o quão alinhados os dois vetores estão (varia de -1 a 1)
        let alinhamento = (olharX * direcaoZumbiX) + (olharY * direcaoZumbiY);

        // 0.707 significa aproximadamente 45 graus para cada lado (totalizando 90 graus de área de corte)
        if (alinhamento > 0.707) {
          
            zombie.knockbackX = olharX * empurrar
            zombie.knockbackY = olharY * empurrar
              setTimeout(() => {
            // Aplica o dano usando o sistema que você já criou
            if (zombie.VidaMax(danofaca)) {
                DropBala(zombie)
                // Se o zumbi morreu, remove ele do array
                zombies.splice(index, 1);
                verificarFimDeOnda();
            }
        },350)
        }
    }
}
}

function RecargaPentes(Capacidade) {
    if(inicio){
    let MaxPente = Capacidade;
    let balasNecessaria = 0;

    if (jogador.armaAtual === "pistola") {
        balasNecessaria = MaxPente - PentePistola;
        if (balasNecessaria > 0 && BalaPistola > 0) {
            if (BalaPistola >= balasNecessaria) {
                PentePistola += balasNecessaria;
                BalaPistola -= balasNecessaria;
            } else {
                PentePistola += BalaPistola;
                BalaPistola = 0;
            }
        }
    } 
    else if (jogador.armaAtual === "dose") {
        balasNecessaria = MaxPente - PenteDose;
        if (balasNecessaria > 0 && BalaDose > 0) {
            if (BalaDose >= balasNecessaria) {
                PenteDose += balasNecessaria;
                BalaDose -= balasNecessaria;
            } else {
                PenteDose += BalaDose;
                BalaDose = 0;
            }
        }
    } 
    else if (jogador.armaAtual === "rifle") {
        balasNecessaria = MaxPente - PenteRifle;
        if (balasNecessaria > 0 && BalaRifle > 0) {
            if (BalaRifle >= balasNecessaria) {
                PenteRifle += balasNecessaria;
                BalaRifle -= balasNecessaria;
            } else {
                PenteRifle += BalaRifle;
                BalaRifle = 0;
            }
        }
    }
}
 }

 //função de recarregar
 let Rpistola = 1000;
 let Routras = 1230;
 
function japodeRecarregar(){
    if(inicio){
        if (jogador.armaAtual === "pistola" && Rp) {
            carregamentoP = false; // Trava apenas a pistola
            setTimeout(() => {
                RecargaPentes(MaxPistola);
                Rp = false;
                carregamentoP = true;
            }, Rpistola);
        } 
        else if (jogador.armaAtual === "dose" && Rd) {
            carregamentoD = false; // Trava apenas a doze
            setTimeout(() => {
                RecargaPentes(MaxDoze);
                Rd = false;
                carregamentoD = true;
            }, Routras);
        }
        else if (jogador.armaAtual === "rifle" && Rr) {
            carregamentoR = false; // Trava apenas o rifle
            setTimeout(() => {
                RecargaPentes(MaxRifle);
                Rr = false;
                carregamentoR = true;
            }, Routras);
        }
    }
}
    
//função que ataca o playr
function acaoZOmbie(zombie){
let danoPlayer = 1
    let zrX = zombie.CenterX() - jogador.CenterX() 
    let zrY = zombie.CenterY() - jogador.CenterY() 

    let distancia = Math.sqrt(zrX * zrX + zrY * zrY)
   
    if (distancia < jogador.raio){
        
        zombie.IntervalAtack++;

    if(zombie.IntervalAtack > 25){
         zombie.acaoAtack(); 
    }
    
if (zombie.IntervalAtack === 27) {
            jogador.vida -= danoPlayer;

            if (jogador.vida <= 0) {
                gameOver === true
                   jogadorMorreu() 
            }
        }

     if(zombie.IntervalAtack >=61){
       zombie.IntervalAtack = 0
         }

    }else{
        zombie.acaoAndar()
      zombie.IntervalAtack = 0
    }
}

//função que zombie vai em direção ao player
    function DiresaoZombie(zombie){
  zombie.posx += zombie.knockbackX;
    zombie.posy += zombie.knockbackY;

    // 2. Reduz o knockback gradualmente (fricção)
    zombie.knockbackX *= zombie.friccao;
    zombie.knockbackY *= zombie.friccao;

    // Se a força ficar muito pequena, zeramos ela de vez
    if (Math.abs(zombie.knockbackX) < 0.1) zombie.knockbackX = 0;
    if (Math.abs(zombie.knockbackY) < 0.1) zombie.knockbackY = 0;

       let zrX = zombie.CenterX() - jogador.CenterX() 
       let zrY = zombie.CenterY() - jogador.CenterY() 

       zombie.rotacao = Math.atan2(zrY,zrX)
       
       let distancia = Math.sqrt(zrX * zrX + zrY * zrY)

     let velocity = jogador.speed - 0.2

  
       
      if(distancia ){
        zombie.posx -= (zrX / distancia) * velocity;
        zombie.posy -= (zrY / distancia) * velocity;
      }         
    }

    canvas.addEventListener("mousemove", function(e){
         
        if (document.pointerLockElement === canvas) {
            vMouse.x += e.movementX;
            vMouse.y += e.movementY;
        }
    }, false);

    function update(){
        if(inicio){
        let posAnteriorX = jogador.posx;
    let posAnteriorY = jogador.posy;
        
    if(gameOver === false){

        if(movebaixo) { 
            jogador.posy += 5; 
        }
        if(movercima) { 
            jogador.posy -= 5;
         }
        if(movecesquerda) { 
            jogador.posx -= 5;
         }
        if(movedireita) {
             jogador.posx += 5; 
            }  
        }else{

        }      
            
         if (verificarColisaoMapa(jogador)) {
        // Se bateu, "teleporta" ele de volta para onde estava
        jogador.posx = posAnteriorX;
        jogador.posy = posAnteriorY;

         }
            
            //tempo ate o proximo tiro
     if (cooldownTiro > 0) {
        cooldownTiro--; 
    }

        // 7. Rotação agora segue a mira virtual (vMouse)
        let miraX = jogador.posx + vMouse.x;
        let miraY = jogador.posy + vMouse.y;

        let dx = miraX - jogador.CenterX();
        let dy = miraY - jogador.CenterY();


        jogador.rotacao = Math.atan2(dy, dx);
        

       if ((jogador.armaAtual === "pistola" && Rp) || 
    (jogador.armaAtual === "rifle" && Rr) || 
    (jogador.armaAtual === "dose" && Rd)) {
    
    japodeRecarregar(); 
    jogador.carregar(); // Executa a animação/sprite de recarga
}
        else if (atacando && jogador.armaAtual === "faca") {
            jogador.facada();
            
        } else {
            jogador.acao();
        }
for (let i = projectile.length - 1; i >= 0; i--) {
        balaCanvas(projectile[i], i);
    }

    checarBala();
    colisaoMunicao();

    // Atualização de cada zumbi
    zombies.forEach(zombie => {
        resolverColisao(zombie, jogador);
        DiresaoZombie(zombie);
        acaoZOmbie(zombie);
    });
   
        }
    }

  //---------------funções para colisao e tiro---------------//
  //colisao do zombie versao circular(bem interessante)
  function colisaoBalaCircular(bala, zombie) {
    // Calcula a distância entre o centro da bala e o centro do zumbi
    let dx = bala.x - zombie.CenterX();
    let dy = bala.y - zombie.CenterY();
    let distancia = Math.sqrt(dx * dx + dy * dy);

    // Colisão acontece se a distância for menor que o raio do zumbi
    return distancia < zombie.raio;
}

//função para matar o zombie
function checarBala() {
        for (let i = projectile.length - 1; i >= 0; i--) {
            const p = projectile[i];
            let colidiu = false;

            for (let eIndex = zombies.length - 1; eIndex >= 0; eIndex--) {
                const enemy = zombies[eIndex];
                
                if (colisaoBalaCircular(p, enemy)) {
                    projectile.splice(i, 1);
                    colidiu = true;

                    if(enemy.VidaMax(dano)){
                          zombies.splice(eIndex, 1); 
                           DropBala(enemy)
                
                           // Chama o validador de fim de onda sempre que um zumbi morre
                          verificarFimDeOnda()
                    }    
                    break; 
                }
            }           
        }
    }
function DropBala(zombie) {
    let sorteio = Math.random(); 

    let x = zombie.CenterX();
    let y = zombie.CenterY();

    if (sorteio < 0.40) {
        municao.push(new Municao(x, y, 10, 10, "rgb(50, 156, 237)"));
    } 

    else if (sorteio < 0.70) {
        municao.push(new Municao(x, y, 10, 10, "rgb(255, 115, 0)"));
    } 

    else if (sorteio < 0.80) {
        municao.push(new Municao(x, y, 10, 10, "rgb(159, 13, 13)"));
    }


}
//------------Coilsao que quadrado normal(deixei porque achei interessante,primeira colisao)-------------------//
function colisaoBala(bala, zombie) { 
    let b = bala.limites();
    let z = zombie.limites();

    return (
        b.esquerda < z.direita &&
        b.direita > z.esquerda &&
        b.topo < z.fundo &&
        b.fundo > z.topo
    );
}

function colisaoMunicao() {
    for (let i = municao.length - 1; i >= 0; i--) {
        const m = municao[i];

        let J = jogador.limites();
        let M = m.limites();

        if (
            J.esquerda < M.direita &&
            J.direita > M.esquerda &&
            J.topo < M.fundo &&
            J.fundo > M.topo
        ) {

if (m.color === "rgb(50, 156, 237)") {
    municao.splice(i, 1);
    BalaPistola += 10;
} 
            else if (m.color === "rgb(255, 115, 0)") {
                municao.splice(i, 1);
                BalaRifle += 10;
            } 
            else if (m.color === "rgb(159, 13, 13)") {
                municao.splice(i, 1);
                BalaDose += 12;
                
            }
        }
    }
}


//--------------------------------------------------------//

//tira bala se a bala sair do canvas
function balaCanvas(projectiles,index){
 if( projectiles.x + projectiles.width < -250||
  projectiles.x - projectiles.width > canvas.width +250||
  projectiles.y + projectiles.height < -250||
  projectiles.y - projectiles.height > canvas.height + 250
 ){
    projectile.splice(index, 1);
 }
}

function danoBala(){
    if(jogador.armaAtual === "pistora"){
dano = 20
    }
        if(jogador.armaAtual === "rifle"){
dano = 40
    }
        if(jogador.armaAtual === "dose"){
dano = 20
    }
 
}
    
    function render(){
        context.clearRect(0,0,canvas.width,canvas.height);
        context.drawImage(mapa,0,0,mapa.width,mapa.height,0,0,canvas.width,canvas.height);
    if(gameOver === false){
          municao.forEach(municao => {
            municao.draw(context)
        });

        projectile.forEach(p => {
        p.draw(context); 
        p.update();
    });
    }else{

    }

        let mouseX = jogador.posx - 10 + vMouse.x;
        let mouseY = jogador.posy - 10 + vMouse.y;
        
if(gameOver === false){
        context.save();
        context.translate(jogador.CenterX(), jogador.CenterY());
        context.rotate(jogador.rotacao); 
        jogador.draw(context);
        context.restore();
}else{

}
      
zombies.forEach(zombie => {
    context.save();
    context.translate(zombie.CenterX(), zombie.CenterY());
    context.rotate(zombie.rotacao + Math.PI); 
    zombie.draw(context);
    context.restore();
});
     
        context.fillStyle = "red";
        context.beginPath();
        context.arc(mouseX, mouseY, 5, 0, Math.PI * 2);
        context.fill();

        RubVida()
    }

    function loop(){
        update();
        render();
        requestAnimationFrame(loop);
    }

//variaveis para a onda zombies
let geradorDeZumbis; 
let NovosZombie = 5;
let naceZombie = 10
let tempoNovaOrda = 500
let tempoFimOrda = 3000
let ondaZombie = 0;
iniciarNovaOnda();

//Função para criar a orda
function iniciarNovaOnda() {
    ondaZombie = 0;
    
    geradorDeZumbis = setInterval(() => {
        SpawmZombie();
        ondaZombie++;
        
        if (ondaZombie === naceZombie) {
            clearInterval(geradorDeZumbis); 
        }
    }, tempoNovaOrda);

}

//função para recriar a onda com masi zombies
function verificarFimDeOnda() {
        if (zombies.length === 0 && ondaZombie === naceZombie) {  
            naceZombie += NovosZombie;

            setTimeout(() => {
                iniciarNovaOnda();
            }, tempoFimOrda);
        }
    }

    InicioGame();

    loop();

    window.addEventListener('resize', ajustarTela);
  };