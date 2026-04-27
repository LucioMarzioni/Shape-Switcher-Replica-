export default class Level1 extends Phaser.Scene {
    constructor() {
      super("Level1");
    }
    init(data){ 
        this.music = data.music
        this.victory = false
        this.canMove = false;
        this.orange = false
        this.purple = true
        this.lblue = false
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
        this.load.image("prog1", "./public/prog1.png");
        this.load.image("playerfin", "./public/playerfin.png");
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
        this.load.image("moradom", "./public/moradom.png");
        this.load.image("celestem", "./public/celestem.png");
        this.load.image("naranjm", "./public/naranjm.png");
        this.load.image("blanco", "./public/blanco.png");
        this.load.image("blanco2", "./public/blanco2.png");
        this.load.image("youwill", "./public/youwill.png");
        this.load.image("prog2", "./public/prog2.png");
        this.load.image("botonm", "./public/botonm.png");
        this.load.image("botonme", "./public/botonme.png");
        this.load.image("botonr", "./public/botonr.png");
        this.load.image("puerxa", "./public/puerxa.png");
        this.load.image("puerlipse", "./public/puerlipse.png");
        this.load.image("puerlipse2", "./public/puerlipse2.png");
        this.load.image("puerleste", "./public/puerleste.png");
        this.load.image("puerado", "./public/puerado.png");
        this.load.image("pueranja2", "./public/pueranja2.png");
        this.load.audio("Music2", ["./music/Music2.mp3"]);
        this.load.audio("Musicfinish", ["./music/Musicfinish.mp3"]);
        this.load.audio("Musictrans", ["./music/Musictrans.mp3"]);
        this.load.audio("Musicdoor", ["./music/Musicdoor.mp3"]);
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
        
        this.music = true;

        this.Music2 = this.sound.add('Music2', {
        loop: true,
        volume: 0.8
        });

        this.fondoj = this.add.image(567, 384, "fondoj");
        this.youwill = this.add.image(567, 740, "youwill").setScale(0.55)
        this.prog1 = this.add.image(988, 330, "prog1")
        this.star = this.physics.add.staticSprite(803, 73, "star").setSize(10, 33)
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
            this.Music2.stop();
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
             this.Music2.stop();
            this.scene.start("Level1", { music: this.music })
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
        this.muros.create(366, 72, "bloc5");
        this.muros.create(184, 146, "bloc2");
        this.muros.create(731, 146, "bloc3");
        this.muros.create(439, 146, "bloc1");
        this.muros.create(111, 218, "bloc2");
        this.muros.create(402, 218, "bloc2");
        this.muros.create(585, 218, "bloc1");
        this.muros.create(74, 291, "bloc1");
        this.muros.create(292, 291, "bloc1");
        this.muros.create(767, 291, "bloc2");
        this.muros.create(622, 364, "bloc2");
        this.muros.create(804, 364, "bloc1");
        this.muros.create(804, 438, "bloc1");
        this.muros.create(622, 438, "bloc2");
        this.muros.create(292, 438, "bloc1");
        this.muros.create(74, 438, "bloc1");
        this.muros.create(111, 510, "bloc2");
        this.muros.create(329, 510, "bloc2");
        this.muros.create(512, 510, "bloc1");
        this.muros.create(658, 510, "bloc1");
        this.muros.create(804, 510, "bloc1");
        this.muros.create(804, 583, "bloc1");
        this.muros.create(658, 583, "bloc1");
        this.muros.create(74, 583, "bloc1");
        this.muros.create(439, 583, "bloc3");
       
        this.elipsemar = this.physics.add.staticGroup();
        this.elipsemar.create(440, 512, "elipsem").setSize(50, 50).setOffset(25, 23);
        this.elipsemar.create(731, 367, "elipsem").setSize(50, 50).setOffset(25, 23);
        this.pentamar = this.physics.add.staticGroup();
        this.pentamar.create(440, 653, "pentam").setSize(50, 50).setOffset(25, 29);
        this.pentamar.create(367, 141, "pentam").setSize(50, 50).setOffset(25, 29);
        //this.rombomar = this.physics.add.staticGroup();
        //this.rombomar.create(440, 653, "rombom").setSize(50, 50).setOffset(25, 29);
        this.moradomar = this.physics.add.staticGroup();
        this.moradomar.create(806, 219, "moradom")
        this.celestemar = this.physics.add.staticGroup();
        this.celestemar.create(76, 658, "celestem");
        this.naranjmar = this.physics.add.staticGroup();
        this.naranjmar.create(586, 512, "naranjm");

        ///////PUERTAS
        this.puertahexa = this.physics.add.staticGroup();
        this.puertahexa.create(221, 510, "puerxa")
        this.puertalipse = this.physics.add.staticGroup();
        this.puertalipse.create(586, 580, "puerlipse")
        this.puertalipse2 = this.physics.add.staticGroup();
        this.puertalipse2.create(586, 290, "puerlipse2")
        this.puertaleste = this.physics.add.staticGroup();
        this.puertaleste.create(732, 580, "puerleste")
        this.puertarado = this.physics.add.staticGroup();
        this.puertarado.create(512, 219, "puerado")
        this.puertaranja = this.physics.add.staticGroup();
        this.puertaranja.create(295, 364, "pueranja2")

        this.alldoors = [this.puertahexa, this.puertalipse, this.puertalipse2, this.puertaleste, this.puertarado, this.puertaranja];

        this.player = this.physics.add.sprite(78, 340, "rombo1")
        this.player.body.setAllowGravity(false)
        this.player.body.setSize(50, 20);
        this.player.body.setOffset(25, 75);
        
       this.puertahexaC = this.physics.add.collider(this.player, this.puertahexa);
       this.puertalipseC = this.physics.add.collider(this.player, this.puertalipse);
       this.puertalipseC2 = this.physics.add.collider(this.player, this.puertalipse2);
       this.puertalesteC = this.physics.add.collider(this.player, this.puertaleste);
       this.puertaradoC = this.physics.add.collider(this.player, this.puertarado);
       this.puertaranjaC = this.physics.add.collider(this.player, this.puertaranja);
        //this.pausa = this.add.image(-10000, 600, "pausa").setScale(2)
        //this.pausa.setDepth(10)

        this.physics.add.collider(this.player, this.muros);
        this.physics.add.collider(this.player, this.blancos);
        
        this.cursor = this.input.keyboard.createCursorKeys();
        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

    this.physics.add.overlap(this.player, this.star, this.finish, null, this);
    this.physics.add.overlap(this.player, this.elipsemar, this.elipsetrans, null, this);
    this.physics.add.overlap(this.player, this.pentamar, this.pentatrans, null, this);
    //this.physics.add.overlap(this.player, this.rombomar, this.rombotrans, null, this);
    this.physics.add.overlap(this.player, this.celestemar, this.celestetrans, null, this);
    this.physics.add.overlap(this.player, this.moradomar, this.moradotrans, null, this);
    this.physics.add.overlap(this.player, this.naranjmar, this.naranjtrans, null, this);

    this.physics.add.overlap(this.player, this.alldoors, this.doorsound, null, this)

    this.physics.add.overlap(this.player, this.puertalipse, this.tocarPuerta1, null, this);
    this.physics.add.overlap(this.player, this.puertahexa, this.tocarPuerta2, null, this);
    this.physics.add.overlap(this.player, this.puertaleste, this.tocarPuerta3, null, this);
    this.physics.add.overlap(this.player, this.puertarado, this.tocarPuerta4, null, this);
    this.physics.add.overlap(this.player, this.puertaranja, this.tocarPuerta5, null, this);
    this.physics.add.overlap(this.player, this.puertalipse2, this.tocarPuerta6, null, this);

        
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
      this.scene.start('Level2');} })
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
    this.prog2 = this.add.image(987, 329, "prog2")
    this.time.delayedCall(1800, () => {
   this.stagec = this.add.image(440, 354, "stagec").setScale(0.4) 
  })
  }
  if (this.hexagon){
    this.puertahexaC.active = false;
  } if (!this.hexagon) {
    this.puertahexaC.active = true;
  }
  if (this.elipse){
    this.puertalipseC.active = false;
    this.puertalipseC2.active = false;
  } if (!this.elipse) {
    this.puertalipseC.active = true;
    this.puertalipseC2.active = true;
  }
  if (this.lblue){
    this.puertalesteC.active = false;
  } if (!this.lblue) {
    this.puertalesteC.active = true;
  }
  if (this.purple){
    this.puertaradoC.active = false;
  } if (!this.purple) {
    this.puertaradoC.active = true;
  }
  if (this.orange){
    this.puertaranjaC.active = false;
  } if (!this.orange) {
    this.puertaranjaC.active = true;
  }
  
  if (this.music && !this.Music2.isPlaying){
    this.Music2.play();
  }
  if (!this.music && this.Music2.isPlaying){
    this.Music2.stop();
  }

  if (this.victory) {
    this.Music2.stop();
    this.time.delayedCall(1800, () => {
      if (this.spaceKey.isDown) {
        
        this.scene.start("Level2", { music: this.music })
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
      puertaranja.anims.playReverse('animpuer1');
      puertaranja.setData('touching', false);
      puertaranja.once('animationcomplete', () => {
  puertaranja.setTexture('pueranja2'); // 👈 sprite original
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

 tocarPuerta2(player, puertahexa){
  if(!puertahexa.getData('touching')){
    puertahexa.anims.play('animpuer');
    puertahexa.once('animationcomplete', () => {
      puertahexa.anims.stop(); // queda en último frame
    });
    puertahexa.setData('touching', true);
  }
}

 tocarPuerta3(player, puertaleste){
  if(!puertaleste.getData('touching')){
    puertaleste.anims.play('animpuer');
    puertaleste.once('animationcomplete', () => {
      puertaleste.anims.stop(); // queda en último frame
    });
    puertaleste.setData('touching', true);
  }
}

 tocarPuerta4(player, puertarado){
  if(!puertarado.getData('touching')){
    puertarado.anims.play('animpuer');
    puertarado.once('animationcomplete', () => {
      puertarado.anims.stop(); // queda en último frame
    });
    puertarado.setData('touching', true);
  }
}

 tocarPuerta5(player, puertaranja){
  if(!puertaranja.getData('touching')){
    puertaranja.anims.play('animpuer1');
    puertaranja.once('animationcomplete', () => {
      puertaranja.anims.stop(); // queda en último frame
    });
    puertaranja.setData('touching', true);
  }
}

 tocarPuerta6(player, puertalipse2){
  if(!puertalipse2.getData('touching')){
    puertalipse2.anims.play('animpuer1');
    puertalipse2.once('animationcomplete', () => {
      puertalipse2.anims.stop(); // queda en último frame
    });
    puertalipse2.setData('touching', true);
  }
}

  finish(player, star) {
    if(!this.soundPlayed){
        this.sound.play('Musicfinish');
        this.soundPlayed = true;
    }
    this.victory = true 
    this.time.delayedCall(70, () => {
    this.canMove = true;
    
  })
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

//rombotrans(player, rombom) {
//    if (!this.rombo) {
    //this.hexagon = false
    //this.rombo = true
    //this.elipse = false
    //if (this.orange) {
    //this.player.setTexture('rombo2');  
    //} else if (this.purple) {
    //this.player.setTexture('rombo1');   
    //} else if (this.lblue) {
    //this.player.setTexture('rombo3');   
    //}  
// console.log("lo tocaste"); 
//}}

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
}
}
}
