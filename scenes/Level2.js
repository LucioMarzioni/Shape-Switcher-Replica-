export default class Level2 extends Phaser.Scene {
    constructor() {
      super("Level2");
    }
     init(data){ 
        this.music = data.music
        this.victory = false
        this.canMove = false;
        this.orange = false
        this.purple = false
        this.lblue = true
        this.hexagon = false
        this.rombo = true
        this.elipse = false
        this.soundPlayed = false;
        this.touchingObject = false;
        ///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
        this.iz = false
        this.de = true
        this.changedSprite = false
        }

    preload(){
        this.load.image("fondoj", "./public/fondoj.png");
        this.load.image("playerfin", "./public/playerfin.png");
        this.load.image("prog2", "./public/prog2.png");
        this.load.image("rombo1", "./public/rombo1.png");
        this.load.image("rombo2", "./public/rombo2.png");
        this.load.image("rombo3", "./public/rombo3.png");
        this.load.image("hexa3", "./public/hexa3.png");
        this.load.image("hexa2", "./public/hexa2.png");
        this.load.image("hexa1", "./public/hexa1.png");
        this.load.image("elipse3", "./public/elipse3.png");
        this.load.image("elipse2", "./public/elipse2.png");
        this.load.image("elipse1", "./public/elipse1.png");
        this.load.image("star", "./public/star.png");
        this.load.image("stagec", "./public/stagec.png");
        this.load.image("bloc5", "./public/bloc5.png");
        this.load.image("bloc2", "./public/bloc2.png");
        this.load.image("bloc3", "./public/bloc3.png");
        this.load.image("bloc1", "./public/bloc1.png");
        this.load.image("elipsem", "./public/elipsem.png");
        this.load.image("pentam", "./public/pentam.png");
        this.load.image("rombom", "./public/rombom.png");
        this.load.image("moradom", "./public/moradom.png");
        this.load.image("celestem", "./public/celestem.png");
        this.load.image("naranjm", "./public/naranjm.png");
        this.load.image("blanco", "./public/blanco.png");
        this.load.image("blanco2", "./public/blanco2.png");
        this.load.image("youwill2", "./public/youwill2.png");
        this.load.image("prog3", "./public/prog3.png");
        this.load.image("botonm", "./public/botonm.png");
        this.load.image("botonme", "./public/botonme.png");
        this.load.image("botonr", "./public/botonr.png");
        this.load.image("puerxa", "./public/puerxa.png");
        this.load.image("puerxa2", "./public/puerxa2.png");
        this.load.image("pueranja", "./public/pueranja.png");
        this.load.image("pueranja2", "./public/pueranja2.png");
        this.load.image("puerado", "./public/puerado.png");
        this.load.image("puerlipse", "./public/puerlipse.png");
        this.load.image("puerlipse2", "./public/puerlipse2.png");
        this.load.image("pueromb", "./public/pueromb.png");
        this.load.image("pueromb2", "./public/pueromb2.png");
        this.load.image("puerleste2", "./public/puerleste2.png");
        this.load.image("puerleste", "./public/puerleste.png");
        this.load.image("puerlipsem", "./public/puerlipsem.png");
        this.load.audio("Music3", ["./music/Music3.mp3"]);
        this.load.audio("Musicfinish", ["./music/Musicfinish.mp3"]);
        this.load.audio("Musictrans", ["./music/Musictrans.mp3"]);
        this.load.audio("Musicdoor", ["./music/Musicdoor.mp3"]);
        //this.load.audio("Lvl1", ["./music/Nvl1.mp3"]);
        //this.load.spritesheet("anim1", "./public/Animacion1N.png", { frameWidth: 30, frameHeight: 48});
        //this.load.spritesheet("anim2", "./public/Animacion2N.png", { frameWidth: 30, frameHeight: 48});
    ///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
        this.load.image("rombo1iz", "./public/rombo1iz.png");  
        this.load.image("rombo3iz", "./public/rombo3iz.png"); 
        this.load.image("rombo2iz", "./public/rombo2iz.png");
        this.load.image("hexa1iz", "./public/hexa1iz.png");  
        this.load.image("hexa3iz", "./public/hexa3iz.png"); 
        this.load.image("hexa2iz", "./public/hexa2iz.png"); 
        this.load.image("elipse3iz", "./public/elipse3iz.png"); 
        this.load.image("elipse2iz", "./public/elipse2iz.png"); 
        this.load.image("elipse1iz", "./public/elipse1iz.png");
        this.load.spritesheet("animpuer", "./public/animpuer.png", { frameWidth: 92, frameHeight: 39});
        this.load.spritesheet("animpuer1", "./public/animpuer1.png", { frameWidth: 39, frameHeight: 92}); 
      }

    create(){
        this.speed = 300;
        //this.music = this.sound.add("click");  

        this.music = true;

        this.Music3 = this.sound.add('Music3', {
        loop: true,
        volume: 0.8
        });

        this.fondoj = this.add.image(567, 384, "fondoj");
        this.youwill2 = this.add.image(567, 740, "youwill2").setScale(0.55)
        this.prog2 = this.add.image(988, 330, "prog2")
        this.star = this.physics.add.staticSprite(147, 510, "star").setSize(10, 33)
        this.blancos = this.physics.add.staticGroup();
        this.blancos.create(500, 10, "blanco").body.setSize(1000, 50);
        this.blancos.create(500, 720, "blanco").body.setSize(1000, 50);
        this.blancos.create(12, 500, "blanco2").body.setSize(50, 1000);
        this.blancos.create(866, 500, "blanco2").body.setSize(50, 1000);
        this.botonme = this.add.image(995, 620, "botonme");
        this.botonm = this.add.image(995, 545, "botonm");
        this.botonr = this.add.image(995, 470, "botonr");

        this.botonme.setInteractive();
          this.botonme.on("pointerdown", () =>{
            this.Music3.stop();
            this.scene.start("main", { music: this.music })
          })

        this.botonm.setInteractive();
          this.botonm.on("pointerdown", () =>{
            if (this.music) {
            this.music = false }
          else if (!this.music) {
            this.music = true 
          }
          })  

        this.botonr.setInteractive();
          this.botonr.on("pointerdown", () =>{
             this.Music3.stop();
            this.scene.start("Level2", { music: this.music })
          })   

        this.input.on('gameobjectover', (pointer, gameObject) =>
            {
             gameObject.setScale(1.05)    
            });
        this.input.on('gameobjectout', (pointer, gameObject) =>
            {
                gameObject.setScale(1);
            });

        this.muros = this.physics.add.staticGroup();
        this.muros.create(110, 146, "bloc2");
        this.muros.create(694, 146, "bloc2");
        this.muros.create(512, 72, "bloc1");
        this.muros.create(402, 218, "bloc2");
        this.muros.create(622, 218, "bloc2");
        this.muros.create(148, 291, "bloc1");
        this.muros.create(512, 510, "bloc1");
        this.muros.create(658, 510, "bloc1");
        this.muros.create(658, 658, "bloc1");
        this.muros.create(512, 438, "bloc1");
        this.muros.create(512, 364, "bloc1");
        this.muros.create(366, 658, "bloc1");
        this.muros.create(366, 510, "bloc1");
        this.muros.create(366, 584, "bloc1");
        this.muros.create(330, 364, "bloc2");
        this.muros.create(366, 290, "bloc1");
        this.muros.create(512, 658, "bloc1");
        this.muros.create(366, 145, "bloc1");
        this.muros.create(804, 510, "bloc1");
        this.muros.create(658, 291, "bloc1");
        this.muros.create(731, 364, "bloc3");
        this.muros.create(183, 584, "bloc2");
        this.muros.create(147, 438, "bloc3");
        this.muros.create(220, 510, "bloc1");
       
        this.elipsemar = this.physics.add.staticGroup();
        this.elipsemar.create(222, 659, "elipsem").setSize(50, 50).setOffset(25, 23);
        this.elipsemar.create(731, 294, "elipsem").setSize(50, 50).setOffset(25, 23);
        this.elipsemar.create(805, 659, "elipsem").setSize(50, 50).setOffset(25, 23);
        this.pentamar = this.physics.add.staticGroup();
        this.pentamar.create(586, 654, "pentam").setSize(50, 50).setOffset(25, 29);
        this.pentamar.create(76, 215, "pentam").setSize(50, 50).setOffset(25, 29);
        this.rombomar = this.physics.add.staticGroup();
        this.rombomar.create(442, 656, "rombom").setSize(50, 50).setOffset(23, 26).setScale(1.05)
        this.rombomar.create(296, 291, "rombom").setSize(40, 40).setOffset(28, 31).setScale(1.05)
        this.rombomar.create(223, 145, "rombom").setSize(40, 40).setOffset(28, 31).setScale(1.05)
        this.moradomar = this.physics.add.staticGroup();
        this.moradomar.create(806, 437, "moradom")
        this.moradomar.create(295, 511, "moradom")
        this.celestemar = this.physics.add.staticGroup();
        this.celestemar.create(76, 74, "celestem");
        this.naranjmar = this.physics.add.staticGroup();
        this.naranjmar.create(806, 585, "naranjm");
        this.naranjmar.create(76, 365, "naranjm");

        ///////PUERTAS
        this.puertahexa = this.physics.add.staticGroup();
        this.puertahexa.create(732, 510, "puerxa")
        this.puertahexa2 = this.physics.add.staticGroup();
        this.puertahexa2.create(368, 438, "puerxa2")
        this.puertahexa2.create(150, 364, "puerxa2")
        this.puertaranja = this.physics.add.staticGroup();
        this.puertaranja.create(512, 219, "pueranja")
        this.puertaranja2 = this.physics.add.staticGroup();
        this.puertaranja2.create(512, 584, "pueranja2")
        this.puertarado = this.physics.add.staticGroup();
        this.puertarado.create(586, 510, "puerado")
        this.puertalipse = this.physics.add.staticGroup();
        this.puertalipse.create(10050, 218, "puerlipse")
        this.puertalipse2 = this.physics.add.staticGroup();
        this.puertalipse2.create(150, 218, "puerlipse2")
        this.puertalipse2.create(659, 583, "puerlipse2")
        this.puertaromb = this.physics.add.staticGroup();
        this.puertaromb.create(440, 510, "pueromb")
        this.puertaromb.create(586, 360, "pueromb")
        this.puertaromb2 = this.physics.add.staticGroup();
        this.puertaromb2.create(150, 73, "pueromb2")
        this.puertaleste = this.physics.add.staticGroup();
        this.puertaleste.create(78, 287, "puerleste")
        this.puertaleste2 = this.physics.add.staticGroup();
        this.puertaleste2.create(660, 73, "puerleste2")
        this.puertalipsem = this.physics.add.staticGroup();
        this.puertalipsem.create(78, 580, "puerlipsem")

        this.alldoors = [this.puertahexa, this.puertahexa2, this.puertalipse, this.puertalipse2, this.puertaleste, this.puertaleste2, this.puertarado, this.puertaranja, this.puertaranja2, this.puertaromb, this.puertaromb2, this.puertalipsem];

        this.player = this.physics.add.sprite(443, 340, "rombo3")
        this.player.body.setAllowGravity(false)
        this.player.body.setSize(50, 20);
        this.player.body.setOffset(25, 75);
       
        this.puertahexaC = this.physics.add.collider(this.player, this.puertahexa);
        this.puertahexaC2 = this.physics.add.collider(this.player, this.puertahexa2);
        this.puertaranjaC = this.physics.add.collider(this.player, this.puertaranja);
        this.puertaranjaC2 = this.physics.add.collider(this.player, this.puertaranja2);
        this.puertaradoC = this.physics.add.collider(this.player, this.puertarado);
        this.puertalipseC = this.physics.add.collider(this.player, this.puertalipse);
        this.puertalipseC2 = this.physics.add.collider(this.player, this.puertalipse2);
        this.puertarombC = this.physics.add.collider(this.player, this.puertaromb);
        this.puertarombC2 = this.physics.add.collider(this.player, this.puertaromb2);
        this.puertalesteC = this.physics.add.collider(this.player, this.puertaleste);
        this.puertalesteC2 = this.physics.add.collider(this.player, this.puertaleste2);
        this.puertalipsemC = this.physics.add.collider(this.player, this.puertalipsem);

        this.physics.add.collider(this.player, this.muros);
        this.physics.add.collider(this.player, this.blancos);
        
        this.cursor = this.input.keyboard.createCursorKeys();
        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

    this.physics.add.overlap(this.player, this.star, this.finish, null, this);
    this.physics.add.overlap(this.player, this.elipsemar, this.elipsetrans, null, this);
    this.physics.add.overlap(this.player, this.pentamar, this.pentatrans, null, this);
    this.physics.add.overlap(this.player, this.rombomar, this.rombotrans, null, this);
    this.physics.add.overlap(this.player, this.celestemar, this.celestetrans, null, this);
    this.physics.add.overlap(this.player, this.moradomar, this.moradotrans, null, this);
    this.physics.add.overlap(this.player, this.naranjmar, this.naranjtrans, null, this);

    this.physics.add.overlap(this.player, this.alldoors, this.doorsound, null, this)

    this.physics.add.overlap(this.player, this.puertalipse, this.tocarPuerta1, null, this);
    this.physics.add.overlap(this.player, this.puertahexa, this.tocarPuerta2, null, this);
    this.physics.add.overlap(this.player, this.puertahexa2, this.tocarPuerta3, null, this);
    this.physics.add.overlap(this.player, this.puertaleste, this.tocarPuerta4, null, this);
    this.physics.add.overlap(this.player, this.puertaleste2, this.tocarPuerta5, null, this);
    this.physics.add.overlap(this.player, this.puertarado, this.tocarPuerta6, null, this);
    this.physics.add.overlap(this.player, this.puertaranja, this.tocarPuerta7, null, this);
    this.physics.add.overlap(this.player, this.puertaranja2, this.tocarPuerta8, null, this);
    this.physics.add.overlap(this.player, this.puertalipse2, this.tocarPuerta9, null, this);
    this.physics.add.overlap(this.player, this.puertaromb, this.tocarPuerta10, null, this);
    this.physics.add.overlap(this.player, this.puertaromb2, this.tocarPuerta11, null, this);
    this.physics.add.overlap(this.player, this.puertalipsem, this.tocarPuerta12, null, this);


        //this.anims.create({
            //key: 'animation1',
           //frames: this.anims.generateFrameNumbers('anim1', { start: 0, end: 1 }),
            //frameRate: 15,
            //repeat: 0
            //});

 this.anims.create({
            key: 'animpuer',
            frames: this.anims.generateFrameNumbers('animpuer', { start: 0, end: 2 }),
            frameRate: 25,
            repeat: 0,
            }); 

    this.anims.create({
            key: 'animpuer1',
            frames: this.anims.generateFrameNumbers('animpuer1', { start: 0, end: 2 }),
            frameRate: 25,
            repeat: 0,
            });     

    }

    update(){
     // Reiniciar velocidad cada frame
  this.player.setVelocity(0);
  
  if (this.canMove){

    if (!this.changedSprite){

      this.player.setTexture('playerfin');
      this.changedSprite = true;
    }
this.time.delayedCall(1800, () => {
   if (Phaser.Input.Keyboard.JustDown(this.spaceKey)){
      this.scene.start('End');} })
    return; // 🔥 ESTO ES LA CLAVE
  }


  if (this.cursor.left.isDown && !this.canMove) {
    this.iz = true
    this.de = false
    this.player.setVelocityX(-this.speed);
  }
  if (this.cursor.right.isDown && !this.canMove) {
    this.iz = false
    this.de = true
    this.player.setVelocityX(this.speed);
  }
  if (this.cursor.up.isDown && !this.canMove) {
    this.player.setVelocityY(-this.speed);
  }
  if (this.cursor.down.isDown && !this.canMove) {
    this.player.setVelocityY(this.speed);
  }
  if (this.victory) {
    this.prog3 = this.add.image(987, 329, "prog3")
    this.time.delayedCall(1800, () => {
   this.stagec = this.add.image(440, 354, "stagec").setScale(0.4) 
  })
  }
  if (this.hexagon){
    this.puertahexaC.active = false;
    this.puertahexaC2.active = false;
  } if (!this.hexagon) {
    this.puertahexaC.active = true;
    this.puertahexaC2.active = true;
  }
  if (this.orange){
    this.puertaranjaC.active = false;
    this.puertaranjaC2.active = false;
  } if (!this.orange) {
    this.puertaranjaC.active = true;
    this.puertaranjaC2.active = true;
  }
  if (this.purple){
    this.puertaradoC.active = false;
  } if (!this.purple) {
    this.puertaradoC.active = true;
  }
  if (this.elipse){
    this.puertalipseC.active = false;
    this.puertalipseC2.active = false;
  } if (!this.elipse) {
    this.puertalipseC.active = true;
    this.puertalipseC2.active = true;
  }
  if (this.rombo){
    this.puertarombC.active = false;
    this.puertarombC2.active = false;
  } if (!this.rombo) {
    this.puertarombC.active = true;
    this.puertarombC2.active = true;
  }
  if (this.lblue){
    this.puertalesteC.active = false;
    this.puertalesteC2.active = false;
  } if (!this.lblue) {
    this.puertalesteC.active = true;
    this.puertalesteC2.active = true;
  }
  if (this.purple && this.elipse){
    this.puertalipsemC.active = false;
  } if (!this.purple && this.elipse) {
    this.puertalipsemC.active = true;
  }

  if (this.music && !this.Music3.isPlaying){
    this.Music3.play();
  }
  if (!this.music && this.Music3.isPlaying){
    this.Music3.stop();
  }
 if (this.victory) {
    this.Music3.stop();
    this.time.delayedCall(1800, () => {
      if (this.spaceKey.isDown) {
        this.scene.start("End", { music: this.music })
      }})
  }

///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA  
if (this.rombo && this.purple && this.iz) {
this.player.setTexture('rombo1iz'); 
} else if (this.rombo && this.purple && this.de) {
this.player.setTexture('rombo1');   
}

if (this.rombo && this.lblue && this.iz) {
this.player.setTexture('rombo3iz'); 
} else if (this.rombo && this.lblue && this.de) {
this.player.setTexture('rombo3');   
}

if (this.rombo && this.orange && this.iz) {
this.player.setTexture('rombo2iz'); 
} else if (this.rombo && this.orange && this.de) {
this.player.setTexture('rombo2');   
}

if (this.hexagon && this.purple && this.iz) {
this.player.setTexture('hexa1iz'); 
} else if (this.hexagon && this.purple && this.de) {
this.player.setTexture('hexa1');   
}

if (this.hexagon && this.lblue && this.iz) {
this.player.setTexture('hexa3iz'); 
} else if (this.hexagon && this.lblue && this.de) {
this.player.setTexture('hexa3');   
}

if (this.hexagon && this.orange && this.iz) {
this.player.setTexture('hexa2iz'); 
} else if (this.hexagon && this.orange && this.de) {
this.player.setTexture('hexa2');   
}

if (this.elipse && this.lblue && this.iz) {
this.player.setTexture('elipse3iz'); 
} else if (this.elipse && this.lblue && this.de) {
this.player.setTexture('elipse3');   
}

if (this.elipse && this.orange && this.iz) {
this.player.setTexture('elipse2iz'); 
} else if (this.elipse && this.orange && this.de) {
this.player.setTexture('elipse2');   
}

if (this.elipse && this.purple && this.iz) {
this.player.setTexture('elipse1iz'); 
} else if (this.elipse && this.purple && this.de) {
this.player.setTexture('elipse1');   
}



  if(!this.physics.overlap(this.player, this.alldoors)){
        this.touchingObject = false;
    }

this.puertalipse.children.iterate(puertalipse => {
  if(!this.physics.overlap(this.player, puertalipse)){
    if(puertalipse.getData('touching')){
      puertalipse.anims.playReverse('animpuer');
      puertalipse.setData('touching', false);
      puertalipse.once('animationcomplete', () => {
  puertalipse.setTexture('puerlipse'); // 👈 sprite original
});
}}
});

this.puertalipsem.children.iterate(puertalipsem => {
  if(!this.physics.overlap(this.player, puertalipsem)){
    if(puertalipsem.getData('touching')){
      puertalipsem.anims.playReverse('animpuer');
      puertalipsem.setData('touching', false);
      puertalipsem.once('animationcomplete', () => {
  puertalipsem.setTexture('puerlipsem'); // 👈 sprite original
});
}}
});

this.puertalipse2.children.iterate(puertalipse2 => {
  if(!this.physics.overlap(this.player, puertalipse2)){
    if(puertalipse2.getData('touching')){
      puertalipse2.anims.playReverse('animpuer1');
      puertalipse2.setData('touching', false);
      puertalipse2.once('animationcomplete', () => {
  puertalipse2.setTexture('puerlipse2'); // 👈 sprite original
});
}}
});


this.puertahexa.children.iterate(puertahexa => {
  if(!this.physics.overlap(this.player, puertahexa)){
    if(puertahexa.getData('touching')){
      puertahexa.anims.playReverse('animpuer');
      puertahexa.setData('touching', false);
      puertahexa.once('animationcomplete', () => {
  puertahexa.setTexture('puerxa'); // 👈 sprite original
});
}}
});

this.puertahexa2.children.iterate(puertahexa2 => {
  if(!this.physics.overlap(this.player, puertahexa2)){
    if(puertahexa2.getData('touching')){
      puertahexa2.anims.playReverse('animpuer1');
      puertahexa2.setData('touching', false);
      puertahexa2.once('animationcomplete', () => {
  puertahexa2.setTexture('puerxa2'); // 👈 sprite original
});
}}
});

this.puertaleste.children.iterate(puertaleste => {
  if(!this.physics.overlap(this.player, puertaleste)){
    if(puertaleste.getData('touching')){
      puertaleste.anims.playReverse('animpuer');
      puertaleste.setData('touching', false);
      puertaleste.once('animationcomplete', () => {
  puertaleste.setTexture('puerleste'); // 👈 sprite original
});
}}
});

this.puertaleste2.children.iterate(puertaleste2 => {
  if(!this.physics.overlap(this.player, puertaleste2)){
    if(puertaleste2.getData('touching')){
      puertaleste2.anims.playReverse('animpuer1');
      puertaleste2.setData('touching', false);
      puertaleste2.once('animationcomplete', () => {
  puertaleste2.setTexture('puerleste2'); // 👈 sprite original
});
}}
});

this.puertarado.children.iterate(puertarado => {
  if(!this.physics.overlap(this.player, puertarado)){
    if(puertarado.getData('touching')){
      puertarado.anims.playReverse('animpuer');
      puertarado.setData('touching', false);
      puertarado.once('animationcomplete', () => {
  puertarado.setTexture('puerado'); // 👈 sprite original
});
}}
});

this.puertaranja.children.iterate(puertaranja => {
  if(!this.physics.overlap(this.player, puertaranja)){
    if(puertaranja.getData('touching')){
      puertaranja.anims.playReverse('animpuer');
      puertaranja.setData('touching', false);
      puertaranja.once('animationcomplete', () => {
  puertaranja.setTexture('pueranja'); // 👈 sprite original
});
}}
});

this.puertaranja2.children.iterate(puertaranja2 => {
  if(!this.physics.overlap(this.player, puertaranja2)){
    if(puertaranja2.getData('touching')){
      puertaranja2.anims.playReverse('animpuer1');
      puertaranja2.setData('touching', false);
      puertaranja2.once('animationcomplete', () => {
  puertaranja2.setTexture('pueranja2'); // 👈 sprite original
});
}}
});

this.puertaromb.children.iterate(puertaromb => {
  if(!this.physics.overlap(this.player, puertaromb)){
    if(puertaromb.getData('touching')){
      puertaromb.anims.playReverse('animpuer');
      puertaromb.setData('touching', false);
      puertaromb.once('animationcomplete', () => {
  puertaromb.setTexture('pueromb'); // 👈 sprite original
});
}}
});

this.puertaromb2.children.iterate(puertaromb2 => {
  if(!this.physics.overlap(this.player, puertaromb2)){
    if(puertaromb2.getData('touching')){
      puertaromb2.anims.playReverse('animpuer1');
      puertaromb2.setData('touching', false);
      puertaromb2.once('animationcomplete', () => {
  puertaromb2.setTexture('pueromb2'); // 👈 sprite original
});
}}
});
  }

tocarPuerta1(player, puertalipse){
  if(!puertalipse.getData('touching')){
    puertalipse.anims.play('animpuer');
    puertalipse.once('animationcomplete', () => {
      puertalipse.anims.stop(); // queda en último frame
    });
    puertalipse.setData('touching', true);
  }
}

tocarPuerta9(player, puertalipse2){
  if(!puertalipse2.getData('touching')){
    puertalipse2.anims.play('animpuer1');
    puertalipse2.once('animationcomplete', () => {
      puertalipse2.anims.stop(); // queda en último frame
    });
    puertalipse2.setData('touching', true);
  }
}

tocarPuerta2(player, puertahexa){
  if(!puertahexa.getData('touching')){
    puertahexa.anims.play('animpuer');
    puertahexa.once('animationcomplete', () => {
      puertahexa.anims.stop(); // queda en último frame
    });
    puertahexa.setData('touching', true);
  }
}

tocarPuerta3(player, puertahexa2){
  if(!puertahexa2.getData('touching')){
    puertahexa2.anims.play('animpuer1');
    puertahexa2.once('animationcomplete', () => {
      puertahexa2.anims.stop(); // queda en último frame
    });
    puertahexa2.setData('touching', true);
  }
}

tocarPuerta4(player, puertaleste){
  if(!puertaleste.getData('touching')){
    puertaleste.anims.play('animpuer');
    puertaleste.once('animationcomplete', () => {
      puertaleste.anims.stop(); // queda en último frame
    });
    puertaleste.setData('touching', true);
  }
}

tocarPuerta5(player, puertaleste2){
  if(!puertaleste2.getData('touching')){
    puertaleste2.anims.play('animpuer1');
    puertaleste2.once('animationcomplete', () => {
      puertaleste2.anims.stop(); // queda en último frame
    });
    puertaleste2.setData('touching', true);
  }
}

tocarPuerta6(player, puertarado){
  if(!puertarado.getData('touching')){
    puertarado.anims.play('animpuer');
    puertarado.once('animationcomplete', () => {
      puertarado.anims.stop(); // queda en último frame
    });
    puertarado.setData('touching', true);
  }
}

tocarPuerta7(player, puertaranja){
  if(!puertaranja.getData('touching')){
    puertaranja.anims.play('animpuer');
    puertaranja.once('animationcomplete', () => {
      puertaranja.anims.stop(); // queda en último frame
    });
    puertaranja.setData('touching', true);
  }
}

tocarPuerta8(player, puertaranja2){
  if(!puertaranja2.getData('touching')){
    puertaranja2.anims.play('animpuer1');
    puertaranja2.once('animationcomplete', () => {
      puertaranja2.anims.stop(); // queda en último frame
    });
    puertaranja2.setData('touching', true);
  }
}

tocarPuerta10(player, puertaromb){
  if(!puertaromb.getData('touching')){
    puertaromb.anims.play('animpuer');
    puertaromb.once('animationcomplete', () => {
      puertaromb.anims.stop(); // queda en último frame
    });
    puertaromb.setData('touching', true);
  }
}

tocarPuerta11(player, puertaromb2){
  if(!puertaromb2.getData('touching')){
    puertaromb2.anims.play('animpuer1');
    puertaromb2.once('animationcomplete', () => {
      puertaromb2.anims.stop(); // queda en último frame
    });
    puertaromb2.setData('touching', true);
  }
}

tocarPuerta12(player, puertalipsem){
  if(!puertalipsem.getData('touching')){
    puertalipsem.anims.play('animpuer');
    puertalipsem.once('animationcomplete', () => {
      puertalipsem.anims.stop(); // queda en último frame
    });
    puertalipsem.setData('touching', true);
  }
}

  finish(player, star) {
     if(!this.soundPlayed){
        this.sound.play('Musicfinish');
        this.soundPlayed = true;
    }
    this.victory = true 
    this.time.delayedCall(70, () => {
    this.canMove = true; })
  }

  elipsetrans(player, elipsem) {
    if (!this.elipse) {
    this.sound.play('Musictrans');  
    this.hexagon = false
    this.rombo = false
    this.elipse = true
    if (this.orange) {
    this.player.setTexture('elipse2');  
    } else if (this.purple) {
    this.player.setTexture('elipse1');   
    } else if (this.lblue) {
    this.player.setTexture('elipse3');   
    }
 console.log("lo tocaste");
}}

  pentatrans(player, pentam) {
    if (!this.hexagon) {
    this.sound.play('Musictrans');  
    this.hexagon = true
    this.rombo = false
    this.elipse = false
    if (this.orange) {
    this.player.setTexture('hexa2');  
    } else if (this.purple) {
    this.player.setTexture('hexa1');   
    } else if (this.lblue) {
    this.player.setTexture('hexa3');   
    }  
 console.log("lo tocaste"); 
}}

rombotrans(player, rombom) {
    if (!this.rombo) {
    this.sound.play('Musictrans');  
    this.hexagon = false
    this.rombo = true
    this.elipse = false
    if (this.orange) {
    this.player.setTexture('rombo2');  
    } else if (this.purple) {
    this.player.setTexture('rombo1');   
    } else if (this.lblue) {
    this.player.setTexture('rombo3');   
    }  
 console.log("lo tocaste"); 
}}

  celestetrans(player, celestem) {
    if (!this.lblue) {
 this.sound.play('Musictrans');     
 this.orange = false
 this.purple = false
 this.lblue = true
 if (this.rombo) {    
 this.player.setTexture('rombo3'); 
} else if (this.elipse) {
 this.player.setTexture('elipse3'); 
} else if (this.hexagon) {
 this.player.setTexture('hexa3');  
}
 console.log("lo tocaste"); 
}}

  moradotrans(player, moradom) {
    if (!this.purple) {
 this.sound.play('Musictrans');     
 this.orange = false
 this.purple = true
 this.lblue = false
 if (this.rombo) {
  this.player.setTexture('rombo1'); 
 } else if (this.elipse) {
 this.player.setTexture('elipse1'); 
} else if (this.hexagon) {
 this.player.setTexture('hexa1');  
}   
 console.log("lo tocaste"); 
}}

  naranjtrans(player, naranjm) {
    if (!this.orange) {
 this.sound.play('Musictrans');     
 this.orange = true
 this.purple = false
 this.lblue = false 
 if (this.rombo) {   
 this.player.setTexture('rombo2'); 
} else if (this.elipse) {
 this.player.setTexture('elipse2'); 
} else if (this.hexagon) {
 this.player.setTexture('hexa2');  
}    
 console.log("lo tocaste"); 
}}

doorsound() {
if(!this.touchingObject){
        this.sound.play('Musicdoor', { volume: 0.6 });
        this.touchingObject = true; 
}}

}
