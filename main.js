import Menu from "./scenes/Menu.js";
import Level2 from "./scenes/Level2.js";
import Level1 from "./scenes/Level1.js";
import End from "./scenes/End.js";


// Create a new Phaser config object
const config = {
  type: Phaser.AUTO,
  width: 1134,
  height: 768,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    min: {
      width: 1134,
      height: 768,
    },
    max: {
      width: 1134,
      height: 768,
    },
  },
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 0 },
      debug: false,
    },
  },
  // List of scenes to load
  // Only the first scene will be shown
  // Remember to import the scene before adding it to the list
  scene: [Menu, Level2, Level1, End],
};

// Create a new Phaser game instance
window.game = new Phaser.Game(config);
