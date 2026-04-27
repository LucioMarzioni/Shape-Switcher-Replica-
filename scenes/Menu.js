export default class Menu extends Phaser.Scene {
    constructor() {
      super("main");
    }
    init(){ 
    this.music = true
    }

    preload(){
    this.load.image("fmenu", "./public/fmenu.png");
    this.load.image("botonp", "./public/botonp.png")
    }

    create(){     
    this.menu1 = this.add.image(567, 384, "fmenu");
    this.botonp = this.add.image(220, 700, "botonp");
     
    this.botonp.setInteractive();
          this.botonp.on("pointerdown", () =>{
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

    }

    update () {
  }

}   