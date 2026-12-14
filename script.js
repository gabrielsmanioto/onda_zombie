window.onload = () => {
    const canvas = document.querySelector('canvas');
    const context = canvas.getContext("2d"); 

    function ajustarTela() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    ajustarTela(); 

    //------VARIAVEIS UTEIS
    let up = 87, down = 83, left = 65, right = 68, regaregar = 82;
    let tecla1 = 49, tecla2 = 50, tecla3 = 51, tecla4 = 52;
    let movercima = false, movecesquerda = false, movebaixo = false, movedireita = false, R = false;
    let atacando = false;
    let poderaatacar = true;
    let carregamento = true;
    let shootingSpeed = 15;
    let TamanhoBala = 8
    let TamanhoBalaHeight = 8
    let cooldownTiro = 0; // Tempo restante para o próximo tirose
    let podeatirar = false
    let danoPistola = 40
    let danoRifle = 50
    let danoDoze = 30
    let dano = 0

    //arrays uteis
    let projectile = []
    let zombies = [];
    let particle = [];
    
    //------IMGS---------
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

    // ---------EVENTOS DE TECLAS-----------
    // FERRAMENTA DE AJUDA (Remover quando o jogo estiver pronto)
window.addEventListener("mousedown", (e) => {
    // Pega a posição do mouse relativa ao Canvas
    const rect = canvas.getBoundingClientRect();
    const xPixel = e.clientX - rect.left;
    const yPixel = e.clientY - rect.top;

    // Transforma em porcentagem (0.0 a 1.0) baseado no tamanho ATUAL do canvas
    const pctX = (xPixel / canvas.width).toFixed(4);
    const pctY = (yPixel / canvas.height).toFixed(4);

    // Cospe no console a linha prontinha para o seu código
    console.log(`{ x: canvas.width * ${pctX}, y: canvas.height * ${pctY} },`);
});
    canvas.addEventListener("click",function(e) {
        canvas.requestPointerLock();

    });
    
    let vMouse = { x: 100, y: 0 }; 

//window.addEventListener('mouseup', function(e) {},false)

    window.addEventListener('mousedown', function(e) {
        if (e.button === 0 && poderaatacar && jogador.armaAtual === "faca") {
            JapodeAtacar();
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
    if (cooldownTiro <= 0) {
      if(!carregamento){
      }else{
        projectile.push(new Bala(balaX, balaY, TamanhoBala,TamanhoBalaHeight,"rgb(255, 145, 0)", velocity));
    cooldownTiro = 20;
    }
    //dano da pistola
    dano = danoPistola
        
    }
}

    //RIFLE
      if(jogador.armaAtual === "rifle"){
   if (cooldownTiro <= 0) {
     if(!carregamento){
      }else{
    projectile.push(new Bala(balaX, balaY, TamanhoBala,TamanhoBalaHeight,"rgb(255, 145, 0)", velocity));
    cooldownTiro = 1; 
      }
}
//dano do Rifle
    dano = danoRifle
    }


    //DOZE
      if(jogador.armaAtual === "dose"){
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
 if(!carregamento){
      }else{
  projectile.push(new Bala(balaX, balaY, 6,6,"rgb(255, 145, 0)", velocity));
}
 cooldownTiro = 1; 
}
}
//dano da DOze
    dano = danoDoze
    }
    }      
    });

    window.addEventListener('keydown', function(e){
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
        case regaregar: R = true; 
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
    }, false);

    window.addEventListener('keyup', function(e){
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
    }, false);    atacando = true;
         poderaatacar = false;

        setTimeout (() =>{
            atacando = false;
            poderaatacar = true;
        },1000);

    //função de atacar com a faca
    function JapodeAtacar(){
         atacando = true;
         poderaatacar = false;

        setTimeout (() =>{
            atacando = false;
            poderaatacar = true;
        },1000);
    }

       //função de recarregar
    function japodeRecarregar(){
         carregamento = false;
         setTimeout (() =>{
            R = false;
            carregamento = true;
        },1000);
    }
    
//função que ataca o playr
function acaoZOmbie(zombie){
let danoPlayer = 10
    let zrX = zombie.CenterX() - jogador.CenterX() 
    let zrY = zombie.CenterY() - jogador.CenterY() 

    let distancia = Math.sqrt(zrX * zrX + zrY * zrY)
    if (distancia < jogador.raio){
        zombie.IntervalAtack++;

    if(zombie.IntervalAtack > 25){
         zombie.acaoAtack(); 
    }
    
if (zombie.IntervalAtack === 26) {
            jogador.vida -= danoPlayer;

            if (jogador.vida <= 0) {
                jogador.posx = 10;
                jogador.posy = 10;
                jogador.vida = 100;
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
        let posAnteriorX = jogador.posx;
    let posAnteriorY = jogador.posy;
        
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

        if (R) {
            if(carregamento)
                 { 
                    japodeRecarregar(); 
                }
            jogador.carregar(); 
        } 
        else if (atacando && jogador.armaAtual === "faca") {
            jogador.facada();
        } else {
            jogador.acao();
        }

checarBala()

zombies.forEach(zombie => {
    resolverColisao(zombie,jogador)
    DiresaoZombie(zombie)
    acaoZOmbie(zombie)
    })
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
                           // Chama o validador de fim de onda sempre que um zumbi morre
                          verificarFimDeOnda()
                    }    
                    break; 
                }
            }           
        }
    }
//------------Coisao que quadrado normal(deixei porque achei interessante,primeira colisao)-------------------//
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
    
function ChecarArrays(Array,objeto){
Array.forEach(objeto => {
    objeto.draw(context);
    objeto.update();
})
}

    function render(){
        context.clearRect(0,0,canvas.width,canvas.height);
        context.drawImage(mapa,0,0,mapa.width,mapa.height,0,0,canvas.width,canvas.height);

        projectile.forEach(p => {
        p.draw(context); 
        p.update();
    });

        let mouseX = jogador.posx - 10 + vMouse.x;
        let mouseY = jogador.posy - 10 + vMouse.y;

        context.save();
        context.translate(jogador.CenterX(), jogador.CenterY());
        context.rotate(jogador.rotacao); 
        jogador.draw(context);
        context.restore();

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
    }


    function loop(){
        update();
        render();
        requestAnimationFrame(loop);
    }

   
//variaveis para a onda zombies
let geradorDeZumbis; 
let NumberOndas = 10;
let naceZombie = 10;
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
    }, 1);

}

//função para recriar a onda com masi zombies
function verificarFimDeOnda() {
        if (zombies.length === 0 && ondaZombie === naceZombie) {  
            naceZombie += NumberOndas;

            setTimeout(() => {
                iniciarNovaOnda();
            }, 3000);
        }
    }

    loop();

    window.addEventListener('resize', ajustarTela);
  };