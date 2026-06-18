//////////START OF COMMENTARY//////////

/** To make the app user-friendly, I included interactive instructions. For example, a different instruction is printed for when the cue stick is picked up/put down.

When the game starts/resets, the cue ball is placed off the table. First, the user must press the spacebar to place the cue ball on the table. Then, the user may adjust the cue ball’s position in the D area using the four arrow keys. The user is disabled from moving the cue ball to an invalid position (outside the D/touching other balls). The user is alerted about invalid positions. The user must press the ‘enter’ key to fix the cue ball’s position. 

If the cue ball’s position has been fixed, the user must press the key ‘s’ to pick up/put down the cue stick. According to snooker rules, it is a foul to hit balls other than the cue ball with the cue stick. Therefore, it makes sense to disable users from manipulating the cue stick until they have fixed the cue ball on the table. 

If the cue stick is picked up, its velocity mimics the mouse movements. This helps the user control the cue stick in a natural manner. However, the mouse movements may not be completely mimicked, as the cue stick has a speed limit. The functionality of picking up/putting down the cue stick is included to prevent unwanted cue stick movements.
The user may rotate the cue stick clockwise/anticlockwise by pressing the keys ‘c’/‘a’ respectively. The angle of the cue stick is incremented/decremented by a small amount, offering a precise way of controlling the angle of the cue stick. 

This app contains modes to set balls at fixed positions/random positions. To generate random x positions, I used the Math.random function, passing arguments of the x position of the left end and right end of the table surface. Similarly, to generate the random y positions, I passed arguments of the y position of the top and bottom of the table surface. 
If a red ball is pocketed, it is removed from the table. Pocketed red balls are retrieved from a backup array when the game is reset. If a coloured ball is pocketed, it is set back to its designated position. Finally, if the cue ball is pocketed, it is placed off the table and the cue stick is automatically put down. 

I added a portals extension to my app, which the user may enable/disable with the keys ‘y’/‘n’. When enabled, three pairs of colour-coded portals appear at random positions on the table surface. It is ensured that the portals are not initially colliding with balls or with each other. Whenever a ball falls through a portal, it materializes from the corresponding portal, and its speed increases. I added logic to ensure that the ball does not immediately fall back into a portal after materializing from it. The idea of portals or speed powerups may have been used before, but the combination of these two makes my extension unique. */

 //////////END OF COMMENTARY//////////


//variables to store class instances
var table;
var balls;
var cueStick;
var portals;

//variables to store table dimensions
var tableX;
var tableY;
var tableHeight;
var tableWidth;

var Engine = Matter.Engine;
var World = Matter.World;
var Bodies = Matter.Bodies;
var Body = Matter.Body;
var Events = Matter.Events;

var engine;

//Creating different collision filter categories
//for the balls, cuestick and cushions
let Ball = 1;
let Stick = 2;
let Cushion = 3;


//This function creates a P5.js canvas and 
//a Matter.js engine and world. It also creates
//instances of the classes for the table, balls
//cuestick and portals.Furthermore, it creates 
//the Matter.js bodies for the table cushions, 
//balls and cuestick
function setup()
{
    
    engine = Engine.create();
    
    
    /////I learnt how to disable gravity in the Matter.js engine from
    /////https://stackoverflow.com/questions/29466684/disabling-gravity-in-matter-js
    engine.world.gravity.y = 0;
    
    
    //Creating the canvas
    createCanvas(1400, 700);
    
    //Storing the top left
    //position of the table
    tableX = 250;
    tableY = 125;
    
    //Storing the height and
    //and width of the table
    tableHeight = 900;
    tableWidth = 450;
    
    //Initializing variables with instances of the classes
    //for the table, balls, cue stick, and portals
    table = new Table(tableHeight, tableWidth);
    balls = new Balls(tableHeight, tableWidth);
    cueStick = new CueStick(tableHeight, tableWidth);
    portals = new Portals(tableHeight, tableWidth);
    
    //Creating the Matter.js bodies for the
    //cushions, cuestick and balls
    table.startCushions();
    cueStick.start();
    balls.start();
}

//This function draws the table, balls, cuestick
//and portals (if the extension is enabled)
//It handles collision detection and game logic as well
function draw()
{
    
    Engine.update(engine);
    
    
    //Colouring the canvas black
    background(0);

    //Translating to the position of the table
    translate(tableX, tableY);
    
    //Drawing the table
    table.draw();
    
    //If the cue ball is pocketed,
    //it is given to the user and the 
    //cue stick is reset
    if (balls.getCueBallPocketed())
    {
        //Resetting the cue stick
        //The player must fix the cue
        //ball in the D area again before
        //they can use the cue stick
        cueStick.reset();
    }
    
    //Drawing the portals
    portals.draw();
    
    //Drawing the balls
    balls.draw(//Accessing and passing the pocket positions
                //as input for collision detection of the 
                //balls with the pockets
                table.getPocketPositions(),
                //Accessing and passing the portal positions
                //as input for collision detection of the 
                //balls with the portals
                portals.getPortalPositions()); 
    
    //Drawing the cue stick
    cueStick.draw(); 
    
}


//Contains conditional statements for key presses
//to handle the cue ball and the cue stick,
//to enable/disable the portals extension,
//and to set the balls in three modes
function keyPressed()
{
    //Pressing 1 sets the balls in 
    //the first mode, and resets the cuestick
    if (keyCode == 49)
    {
        balls.setModeOne();
        cueStick.reset();
    }
    
    //Pressing 2 sets the balls in 
    //the second mode, and resets the cuestick
    if (keyCode == 50)
    {
        balls.setModeTwo();
        cueStick.reset();
    }
    
    //Pressing 3 sets the balls in 
    //the third mode, and resets the cuestick
    if (keyCode == 51)
    {
        balls.setModeThree();
        cueStick.reset();
    }
    
    //Pressign y enables the portals extension
    if (key == "y" || key == "Y")
    {
        //Concatenating the current positions of the red balls,
        //coloured balls and cue ball into an array
        var ballPositions = balls.redBalls.getCurrentPositions().concat
                          (balls.colouredBalls.getCurrentPositions(),
                           balls.cueBall.getCurrentPosition());
        
        //Starting the portals extension,
        //passing the ball positions as input so the 
        //portals do not initially collide with the balls
        portals.start(ballPositions);
    }
    
    //Pressing n disables the portals extension
    if (key == "n" || key == "N")
    {
        //Removing all the portals
        portals.remove();
    }
    
    //Pressing the spacebar puts the cue ball 
    //on the table (if it is off the table)
    if (keyCode == 32)
    {
        balls.setCueBallOnTable();
    }

    //Note: the arrow keys adjust the cue ball's
    //position in the D area if it has been set on 
    //the table, its position has not been fixed yet, 
    //and if the input position is valid
    
    //The left arrow key moves the cue ball left in 
    //the D area
    if (keyCode == 37)
    {
        balls.adjustCueBallPosition(-3,0);
    }
    
    //The up arrow key moves the cue ball up in 
    //the D area
    if (keyCode == 38)
    {
        balls.adjustCueBallPosition(0,-3);
    }
    
    //The right arrow key moves the cue ball right
    //in the D area
    if (keyCode == 39)
    {
        balls.adjustCueBallPosition(3,0);
    }
    
    //The down arrow key moves the cue ball down
    //in the D area
    if (keyCode == 40)
    {
        balls.adjustCueBallPosition(0,3);
    }
    
    //If the cue ball is on the table,
    //pressing the enter key fixes the cue ball's
    //position in the D area
    if (keyCode == 13)
    {
        balls.fixCueBallPosition();
    }
    
    //After the user has fixed the cue ball in the D area,
    //they can press s to pick up/put down the cue stick
    if (key == "s" || key == "S")
    {
        //If the user has fixed the cue ball in the 
        //D area
        if (balls.getCueBallFixed())
        {
            //This function toggles the state of the 
            //cue stick between used and not used
            cueStick.setUsed();
        }
    }
    
    //Pressing c rotates the cuestick clockwise
    if (key == "c" || key == "C")
    {
        cueStick.setAngleClockwise();
    }
    
    //Pressing a rotates the cuestick anticlockwise
    if (key == "a" || key == "A")
    {
        cueStick.setAngleAnticlockwise();
    }
}
