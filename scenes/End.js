export default class Menu extends Phaser.Scene {
    constructor() {
      super("End");
    }
    init(){ 
    this.music = true
    }
    preload(){
    this.load.image("fondofinal", "./public/fondofinal.png");
    this.load.image("botonme", "./public/botonme.png")
    }
    create(){     
    this.fondofinal = this.add.image(567, 384, "fondofinal");
    this.botonme = this.add.image(945, 660, "botonme");

    this.botonme.setInteractive();
          this.botonme.on("pointerdown", () =>{
            this.scene.start("main", { music: this.music })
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
}