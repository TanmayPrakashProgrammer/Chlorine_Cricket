const config = {
    type: Phaser.AUTO,
    width: 1400,
    height: 700,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: { preload, create }
};

new Phaser.Game(config);

function preload() {
    this.load.image('Ground', 'assets/Chlorine_cricket_stadium.png');
    this.load.image('Batsman1', 'assets/Batting1.png');
    this.load.image('wkt_kep', 'assets/Wicket_Keeper.png');
    this.load.image('bowler', 'assets/Bowling.png');
    this.load.image('R_ball', 'assets/RedBall.png');
}

function create() {
    // Place image centered on screen
    this.add.image(675,325, 'Ground');
    // this.add.image(200, 325, 'Batsman1');
        // Force visible size and position
    const batsman = this.add.image(710, 242, 'Batsman1');
    batsman.setDisplaySize(100, 150);   // exact pixel size
    batsman.setDepth(10);       


    //WickeetKeeper
    const wicketKeeper = this.add.image(680, 222, 'wkt_kep');
    wicketKeeper.setDisplaySize(100, 150);   // exact pixel size
    wicketKeeper.setDepth(10);
    
    //bowling
    const bowler_c = this.add.image(670, 358, 'bowler');
    bowler_c.setDisplaySize(170, 200);   // exact pixel size
    bowler_c.setDepth(10);

    // Red Ball
    const redBall = this.add.image(700, 300, 'R_ball');
    redBall.setDisplaySize(20, 20);   // exact pixel size
    redBall.setDepth(10);
}