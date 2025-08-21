let config = {
  renderer: Phaser.AUTO,
  width: 800,
  height: 600,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 300 },
      debug: false
    }
  },
  scene: {
    preload: preload,
    create: create,
    update: update
  }
};

let game = new Phaser.Game(config);


function preload () {
  this.load.image('bg', 'assets/bg.png');
  this.load.image('road', 'assets/road.png');
  this.load.image('coluna', 'assets/coluna.png');
  this.load.spritesheet('cat', 'assets/cat2.png', { frameWidth: 64, frameHeight: 96 });

}

let cat; 
let hasLanded = false;
let cursors;
let hasBumped = false;
let isGameStarted = false; 
let MessageToPlayer;


function create () {

  const background = this.add.image(0, 0, 'bg').setOrigin(0, 0); 
  const topColumns = this.physics.add.staticGroup({
        key: 'coluna',
        repeat: 1,
        setXY: { x:200, y: 0, stepX: 300 }
    });

    const bottomColumns = this.physics.add.staticGroup({
  key: 'coluna',
  repeat: 1,
  setXY: { x: 350, y: 400, stepX: 300 },
});

  const roads = this.physics.add.staticGroup();
  const road = roads.create(400, 568, 'road').setScale(2).refreshBody();

  cat = this.physics.add.sprite(0, 50, 'cat').setScale(2);
  cat.setBounce(0.2);
  cat.setCollideWorldBounds(true);
  this.physics.add.collider(cat, road);

  this.physics.add.overlap(cat, road, () => hasLanded = true, null, this);
  this.physics.add.collider(cat, road);
  cursors = this.input.keyboard.createCursorKeys();

    this.physics.add.overlap(cat, topColumns, ()=>hasBumped=true,null, this);
    this.physics.add.overlap(cat, bottomColumns, ()=>hasBumped=true,null, this);
    this.physics.add.collider(cat, topColumns);
    this.physics.add.collider(cat, bottomColumns);

    this.physics.add.collider(cat, topColumns);
    this.physics.add.collider(cat, bottomColumns);
    messageToPlayer = this.add.text(0, 0, `Pressione espaço para iniciar !`, { fontFamily: '"Comic Sans MS", Times, serif', fontSize: "20px", color: "white", backgroundColor: "black" });
    Phaser.Display.Align.In.BottomCenter(messageToPlayer, background, 0, 50);
}




function update () {
    if (cursors.up.isDown && !hasLanded && !hasBumped) {
    cat.setVelocityY(-160);
}
  
    if (!hasLanded && !hasBumped) {
    cat.body.velocity.x = 50;
}
    else {
    cat.body.velocity.x = 0;
  }

if (cursors.space.isDown && !isGameStarted) {
    isGameStarted = true;
  }

if (!isGameStarted) {
    cat.setVelocityY(-160);
    cat.setVelocityX(-160);
  }

if (hasLanded || hasBumped) {
    messageToPlayer.text = `Bateu !`;
    location.reload();
  }
  
if (cat.x > 750) {
    cat.setVelocityY(40);
    messageToPlayer.text = `Boa!`;
    location.reload();

  } 
  
}


