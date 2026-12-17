class Sprite {
    constructor(img) {
        this.srcX =55
        this.srcY = 0 
        this.width = 55
        this.height = 62
        this.posx = 0
        this.posy = 0
        this.img = img
        this.speed = 1;
        this.cauter = 0
        this.armaAtual = "faca"
        this.rotacao = 0
        this.raio = 42
        this.vida = 10;

    }

    draw(context){
        context.drawImage(this.img,this.srcX, this.srcY,this.width, this.height,-this.width / 2, -this.height / 2,this.width, this.height)
    }
     VidaMaxPlayer(dano){
      this.vida -= dano

      if(this.vida <= 0){
        jogador.posx = 10
        jogador.posy = 10
      }
      return false
    }
   CenterX(){
        return this.posx  + this.width/2
       }
    
    CenterY(){
        return this.posy + this.height/2
       }

    limites() {
        return {
            esquerda: this.posx,
            direita: this.posx + this.width,
            topo: this.posy,
            fundo: this.posy + this.height
        }
    }

       CenterArmaX(){
        return this.posx  + this.width/2 -10
       }
    
      CenterArmaY(){
        return this.posy + this.height/2 - 10
       }

    acao(){
        if (this.armaAtual === "pistola") {
            this.srcX = 15 * this.width;
        } else if (this.armaAtual === "rifle") {
            this.srcX = 30 * this.width;       
        } else if (this.armaAtual === "dose") {
            this.srcX = 50 * this.width;        
        } else if (this.armaAtual === "faca") {
            this.srcX = 0 * this.width;   
        }
    }

    carregar(){
        this.cauter++;
        if (this.armaAtual === "pistola") {
            if (this.cauter >= 60 ) this.cauter = 0;
            this.srcX = (Math.floor(this.cauter / 4) + 15) * this.width;
        } else if (this.armaAtual === "rifle") {
            if (this.cauter >= 84) this.cauter = 0;
            this.srcX = (Math.floor(this.cauter / 4) + 30) * this.width;
         } else if (this.armaAtual === "dose") {
            if (this.cauter >= 84) this.cauter = 0;
            this.srcX = Math.floor((this.cauter / 4) + 50) * this.width;
        }
    }

    facada() {
        if (this.armaAtual === "faca") {
            
            this.cauter++;
            if (this.cauter >= 45) this.cauter = 0;
            this.srcX = Math.floor(this.cauter / 3)* this.width;
     }
    
}
   
}

class Zombies{
    constructor(img){
        this.srcX = 55
        this.srcY = 0 
        this.width = 55
        this.height = 62
        this.posx = 0
        this.posy = 0
        this.img = img
        this.speed = 1;
        this.cauter = 0
        this.rotacao = 0
        this.raio = 22;
        this.vida = 100;
      this.knockbackX = 0;
this.knockbackY = 0;
this.friccao = 0.85;
       // Exemplo de onde você cria as propriedades do zumbi:
this.IntervalAtack = 0;
this.jaAtacouNesseCiclo = false; // Adicione esta linha no seu objeto/classe Zombie
    }
   draw(context){
        context.drawImage(this.img,this.srcX, this.srcY,this.width, this.height,-this.width / 2, -this.height / 2,this.width, this.height)
    }

    VidaMax(dano){
      this.vida -= dano

      if(this.vida <= 0){
        return true
      }
      return false
    }

     CenterX(){
        return this.posx  + this.width/2
       }
    
    CenterY(){
        return this.posy + this.height/2
       }

    limites() {
        return {
            esquerda: this.posx,
            direita: this.posx + this.width,
            topo: this.posy,
            fundo: this.posy + this.height
        }
    }

    acaoAtack(){
this.cauter++;
if (this.cauter >= 36) this.cauter = 0;

this.srcX = Math.floor(this.cauter / 4) * this.width;
}
    acaoAndar(){
this.cauter++;
if (this.cauter >= 72) this.cauter = 0; 

this.srcX = Math.floor((this.cauter / 4) + 8) * this.width;
}
}



class Bala {
    constructor(x, y, width, height, color, velocity) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color; // Geralmente #FFFFFF ou #FFFF00
        this.velocity = velocity;
        this.danoBala = 0
        this.trail = [];
        this.trailLength = 20; // Rastro um pouco mais longo
    }

    draw(context) {
        // --- DESENHO DO RASTRO (LINHA CONTÍNUA) ---
        if (this.trail.length > 1) {
            context.save();
            context.beginPath();
            
            // Move para o início do rastro (a cauda)
            context.moveTo(this.trail[0].x, this.trail[0].y);

            // Desenha a linha passando por todas as posições salvas
            for (let i = 1; i < this.trail.length; i++) {
                context.lineTo(this.trail[i].x, this.trail[i].y);
            }

            // Conecta o rastro à posição atual da bala
            context.lineTo(this.x, this.y);

            // Estilo do rastro .io
            context.strokeStyle = this.color;
            context.lineWidth = this.width * 0.5; // Linha um pouco mais fina que a bala
            context.globalAlpha = 0.3; // Rastro bem sutil
            context.stroke();
            context.restore();
        }

        // --- DESENHA A BALA (O PROJÉTIL) ---
        context.save();
        context.fillStyle = this.color;
        // Desenha a bala como um círculo ou quadrado pequeno
        context.fillRect(this.x - this.width/2, this.y - this.height/2, this.width, this.height);
        context.restore();
       
    }

    update() {
        // Adiciona a posição ao rastro
        this.trail.push({ x: this.x, y: this.y });

        if (this.trail.length > this.trailLength) {
            this.trail.shift();
        }

        this.x += this.velocity.x;
        this.y += this.velocity.y;
    }
    limites() {
        return {
            esquerda: this.x - this.width / 2,
            direita: this.x + this.width / 2,
            topo: this.y - this.height / 2,
            fundo: this.y + this.height / 2
        };
    }
}


   
class Municao{
constructor(posx,posy,width,height,color){
    this.posx = posx
    this.posy = posy
    this.width = width
    this.height = height
    this.color = color
}
   draw(context){
        context.fillStyle = this.color
        context.fillRect (this.posx,this.posy,this.width,this.height)

        context.strokeStyle = "rgb(0, 0, 0)"; // Cor da borda (Preto)
        context.lineWidth = 2;                // Grossura da borda em pixels
        context.strokeRect(this.posx, this.posy, this.width, this.height);
}
limites() {
        return {
            esquerda: this.posx,
            direita: this.posx + this.width,
            topo: this.posy,
            fundo: this.posy + this.height
        };
    }
}

class Blod{
constructor(posx,posy,width,height,color){
    this.posx = posx
    this.posy = posy
    this.width = width
    this.height = height
    this.color = color
}
   draw(context){
        context.fillStyle = this.color
        context.fillRect (this.posx,this.posy,this.width,this.height)

       
}
    limites() {
        return {
            esquerda: this.posx,
            direita: this.posx + this.width,
            topo: this.posy,
            fundo: this.posy + this.height
        }
    }
}

class ObjectMessage{
    constructor(x,y,text,color){
	this.x = x;
	this.y = y;
	this.text = text;
	this.visible = true;
	this.font = "normal bold 20px emulogic";
	this.color = color;
	this.baseline = "top";
}
}





    