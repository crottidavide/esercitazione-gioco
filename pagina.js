function startGame() {
    myGameArea.start();
    animatedObject.loadImages();
}

var redSquare = {
    width: 20,
    height: 20,
    x: 10,
    y: 120,
    color: "red" // Cambiato in red come richiesto
};

var myGameArea = {
    canvas : document.createElement("canvas"),
    start : function() {
        this.canvas.width = 480;
        this.canvas.height = 270;
        this.context = this.canvas.getContext("2d");
        document.body.insertBefore(this.canvas, document.body.childNodes[0]);
        // Chiama la funzione updateGameArea ogni 20 millisecondi
        this.interval = setInterval(updateGameArea, 20);
    },
    draw: function(component) {
        this.context.fillStyle = component.color;
        this.context.fillRect(component.x, component.y, component.width, component.height);
    },
    clear: function() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    },
     drawGameObject: function(gameObject) {
    this.context.drawImage(
      gameObject.image,
      gameObject.x,
      gameObject.y,
      gameObject.width,
      gameObject.height
    );
}
};

// Funzioni di movimento (vengono chiamate dai tuoi pulsanti HTML)
function moveup() {
    redSquare.y -= 10;
}

function movedown() {
    redSquare.y += 10;
}

function moveleft() {
    redSquare.x -= 10;
}

function moveright() {
    redSquare.x += 10;
}

// Questa è la funzione che gira in loop
function updateGameArea() {
    myGameArea.clear();        // 1. Cancella la posizione precedente
    myGameArea.draw(redSquare); // 2. Disegna il quadrato nella nuova posizione
    myGameArea.drawGameObject(animatedObject); // Disegna l'oggetto animato
    animatedObject.update(); // Aggiorna la posizione e il frame dell'oggetto animato
}
var animatedObject = {
  speedX: 0,
  speedY: 0,
  width: 60,
  height: 60,
  x: 10,
  y: 120,
  imageList: [], //Vettore che conterrà tutte le immagini caricate
  contaFrame: 0, //Tiene conto di quanti frame sono passati
  actualFrame: 0, //Specifica quale frame disegnare

  update: function() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.contaFrame++;
    if (this.contaFrame == 50) {
      this.contaFrame = 0;
      this.actualFrame = (1 + this.actualFrame) % this.imageList.length;
      //console.log(this.actualFrame);
      this.image = this.imageList[this.actualFrame];
    }
  },
loadImages: function() {
    this.image = new Image(this.width, this.height);
    this.image.src = "https://i.ibb.co/CKLxTgtf/Attack-2.png"; //Qui metti una tua immagine
  },
loadImages: function() {
     for (imgPath of running) {
      var img = new Image(this.width, this.height);
      img.src = imgPath;
      this.imageList.push(img);
      //console.log(img);
    }
    this.image = this.imageList[this.actualFrame];
  }
};


  
  



    