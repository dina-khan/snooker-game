//Class for the balls 
//(including red balls, coloured balls, and the cue ball)
class Balls
{
    constructor(height, width)
    {
        //Storing the height and width of the table
        this.height = height;
        this.width = width;
        
        //Storing the size of the balls
        this.size = width/36;
        
        //Creating instances of the classes for red balls, 
        //coloured balls, and the cue ball
        this.redBalls = new RedBalls(this.height, this.width);
        this.colouredBalls = new ColouredBalls(this.height, this.width);
        this.cueBall = new CueBall(this.height, this.width);
        
        //This variable is set to true 
        //when the cue ball is pocketed
        this.cueBallPocketed = false;
        
        //This variable stores the number 
        //of consecutively pocketed coloured balls
        this.consecutivePocketedColouredBalls = 0;
    }
    
    //This function creates Matter.js bodies for
    //the red balls, coloured balls, and the cue ball.
    //Additionally, it places the balls in their designated
    //positions by setting the game to the first mode
    start ()
    {
        //Creating the Matter.js coloured ball bodies
        this.colouredBalls.start();
        //Creating the Matter.js red ball bodies
        this.redBalls.start();
        //Creating the Matter.js cue ball bodies
        this.cueBall.start();
        //Setting the game to the first mode
        this.setModeOne();
    }
    
    //This function draws all the balls with their
    //correct positions and colours.
    //Additionally, it prints text indicating collisions
    //of the cue ball, as well as the instructions.
    //It takes the pocket positions and portal positions
    //as input, to check collisions.
    draw(pocketPostions, portalPositions)
    {
        //Checks if any balls are pocketed
        this.checkPocketed(pocketPostions);
        
        //Checks if any balls are in the portals
        this.checkPortal(portalPositions);
        
        //This function prints text indicating collisions
        //of the cue ball (at the bottom of the screen in green)
        this.cueBallCollisionText();
        
        //This function prints text instructions for handling
        //the cue ball (at the top of the screen in red)
        this.printInstructions();
        
        //Accessing the current positions of the red ball bodies
        var redPositions = this.redBalls.getCurrentPositions();
        
        //Iterating over all red ball positions
        for (var i = 0; i < redPositions.length; i++)
        {
            //Calling this.drawBall with an input
            //colour of red, and input position of 
            //the red ball. This draws a red ball at
            //the given position.
            this.drawBall(color(255,0,0),
                          redPositions[i].x,
                          redPositions[i].y);
        }
        
        //Accessing the array of colours for the coloured balls
        var colours = this.colouredBalls.getColours();
        
        //Accessing the current positions of the coloured ball bodies
        var colouredPositions = this.colouredBalls.getCurrentPositions();
        
        //Iterating over all coloured ball positions
        for (var i = 0; i < colouredPositions.length; i++)
        {
            //Calling this.drawBall with an input
            //colour from the colours array, and
            //a corresponding input position from the 
            //colouredPositions array. 
            //This draws the coloured ball at
            //its corresponding position.
            this.drawBall(colours[i],
                          colouredPositions[i].x,
                          colouredPositions[i].y);
        }
        
        //Accessing the current position of the cueball
        var cueBallPosition = this.cueBall.getCurrentPosition();
        
        //Calling this.drawBall with an input
        //colour of white, and input position of 
        //the cue ball. This draws the cue ball at
        //its current position
        this.drawBall(color(255,255,255),
                      cueBallPosition.x,
                      cueBallPosition.y);
    }
    
    //This function prints text indicating collisions
    //of the cue ball, at the bottom of the screen in green
    cueBallCollisionText()
    {
        push();
            //Colouring the text green
            fill(0,255,0);
            stroke(0,255,0);
            
            //Setting an appropriate text size,
            //relative to the table height
            textSize(this.height/40);
        
            textAlign(CENTER);
            
            //Drawing the text
            text("Cue ball collided with: " +
                 //concatenating with the text accessed 
                 //from the cue ball instance
                 this.cueBall.getCollisionText(),
                 //Setting an appropriate text position,
                 //relative to the table dimensions
                 0, 9 * this.width/8,
                 this.height, this.width/4);
        pop();
    }
    
    //This function prints instructions about how
    //to handle the cue ball, at the top of the screen in red
    printInstructions()
    {
        push();
            //Colouring the text red
            stroke(255,0,0);
            fill(255,0,0);
        
            //Setting an appropriate text size,
            //relative to the table height
            textSize(this.height/40);
        
            textAlign(CENTER);
        
            text(//Printing text instructions accessed
                //from the cue ball instance
                this.cueBall.getInstructionsText(),
                //Setting an appropriate text position,
                //relative to the table dimensions
                0, -this.width/4,
                this.height, this.width/5);
        pop();
    }
    
    //This function draws a ball of the 
    //input colour with a gradient effect 
    //at the input x and y coordinates. 
    drawBall(colour, x, y)
    {
        //Storing a light grey colour
        //This colour will appear in the 
        //middle of the balls with a gradient
        var light = color(200,200,200);
        
        //This for loop starts at the ball size,
        //and reduces the size until it reaches 0.
        //With each iteration, it draws a smaller,
        //lighter circle on top of a darker one.
        //This creates a gradient effect with light 
        //in the middle of the ball
        for (var i = this.size; i > 0; i--)
        {
            //Using the funcion lerpColor to get an
            //intermediate shade between the ball colour
            //and the light colour
            var shade = lerpColor(light,
                                  colour,
                                  //this ratio decreases
                                  //with each iteration
                                  //to get a lighter colour
                                  i/this.size);
            
            //Setting the fill colour to the intermediate shade
            fill(shade);
            
            //Drawing a circle with center (x,y) and size i
            //The size reduces with each loop iteration
            ellipse(x, y, i, i);
        } 
    }
    
    //This function is called when the table is reset
    //It resets the red balls and the cue ball
    reset()
    {
        //This function adds all the pocketed
        //red balls back
        this.redBalls.reset();
        
        //This function hands the cue ball
        //back to the user, to its original position.
        //The user must set the cue ball on the table again
        this.cueBall.reset();
    }
    
    //This function sets the balls in the first mode
    //It places the red balls and coloured balls in 
    //their designated positions
    setModeOne()
    {
        //Resetting the balls
        this.reset();
        
        //Placing the red balls in their designated positions
        this.redBalls.setBallsFixed();
    
        //Placing the coloured balls in their designated positions
        this.colouredBalls.setBallsFixed();
    }
    
    //This function sets the balls in the second mode
    //It red balls and coloured balls at random positions
    //on the table surface
    setModeTwo()
    {
        //Resetting the balls
        this.reset();
        
        //Placing the red balls randomly
        this.redBalls.setBallsRandom();
    
        //Placing the coloured balls randomly
        this.colouredBalls.setBallsRandom();
    }
    
    //This function sets the balls in the third mode
    //It places the coloured balls in their designated
    //positions and the red balls at random positions
    setModeThree()
    {
        //Resetting the balls
        this.reset();
        
        //Placing the red balls randomly
        this.redBalls.setBallsRandom();
        
        //Placing the coloured balls in their designated positions
        this.colouredBalls.setBallsFixed();  
    }
    
    //This function takes an input array of portal positions,
    //and handles balls in the portals.
    checkPortal(portalPositions)
    {
        //Handling red balls in the portals
        this.redBalls.checkPortal(portalPositions);
        
        //Handling coloured balls in the portals
        this.colouredBalls.checkPortal(portalPositions);
        
        //Handling the cue ball in the portals
        this.cueBall.checkPortal(portalPositions);
    }
    
    //This function iterates over an input array 
    //of the pocket positions, checking if any balls
    //are pocketed
    checkPocketed(pocketPositions)
    {
        //Iterating over all pocket positions
        for (var i = 0; i < pocketPositions.length; i++)
        {
            //If a red ball is at the pocket position 
            if (this.redBalls.checkPocketed(pocketPositions[i]))
            {
                //If a red ball is pocketed, the number storing
                //consecutively pocketed coloured balls is set to 0
                this.consecutivePocketedColouredBalls = 0;
            }
            
            //If the cue ball is at the pocket position 
            if (this.cueBall.checkPocketed(pocketPositions[i]))
            {
                //If the cue ball is pocketed, the number storing
                //consecutively pocketed coloured balls is set to 0
                this.consecutivePocketedColouredBalls = 0;
                
                //This boolean indicates that the cue ball is pocketed
                this.cueBallPocketed = true;
            }
            
            //If a coloured ball is at the pocket position 
            if (this.colouredBalls.checkPocketed(pocketPositions[i]))
            {
                //If a coloured ball is pocketed, this.consecutive 
                //increments the number storing consecultively 
                //pocketed coloured balls. It also alerts
                //the user if this number is 2 or more.
                this.increaseConsecutivePocketedColouredBalls();
            }
        }
    }
    
    //This function returns true if the cue
    //ball is pocketed
    getCueBallPocketed()
    {
        //Checking if the cue ball is pocketed
        if (this.cueBallPocketed)
        {
            //Resetting this to false so that 
            //it can be set to true the next time
            //the cue ball is pocketed
            this.cueBallPocketed = false;
            
            //Indicating that the cue ball
            //is pocketed
            return true;
        }
    }
    
    //This function is called when a coloured ball is pocketed
    //It increments the number storing consecutively pocketed 
    //coloured balls. It alerts the user if the number is two or more
    increaseConsecutivePocketedColouredBalls()
    {
        //Incrementing the number storing consecutively
        //pocketed coloured balls
        this.consecutivePocketedColouredBalls += 1;
        
        //If two or more coloured balls are pocketed consecutively
        if (this.consecutivePocketedColouredBalls >= 2)
        {
            //Alerting the user 
            alert("Mistake: You pocketed " + 
                  //Concatenating the text with the stored
                  //number of consecutively pocketed coloured balls
                  this.consecutivePocketedColouredBalls +
                  " consecutive coloured balls!");
        }
    }
    
    //This function is called when the user wants
    //to place the cue ball on the table 
    setCueBallOnTable()
    {
        //Setting the cue ball on the table
        this.cueBall.setCueBallOnTable();
    }
    
    //This function is called after the user has placed
    //the cue ball on the table.
    //It adjusts the cue ball's position in the D area 
    //according to the user input change in x and y coordinates
    adjustCueBallPosition(x, y)
    {
        //Concatenating the current positions of the red balls
        //and coloured balls into an array
        var ballPositions = this.redBalls.getCurrentPositions().concat
                          (this.colouredBalls.getCurrentPositions());
        
        //this.cueBall.checkCueInD checks if the user input 
        //change in x and y coordinates results in a 
        //valid position. The position is invalid if 
        //it is outside the D area, or if it touches
        //other balls
        var valid = this.cueBall.checkCueInD
                    (x, y, 
                     //Passing the other ball positions
                     //as input. The function checks
                     //if the input position touches
                     //any of the balls.
                     ballPositions);
        
        //If the input position is valid
        if (valid)
        {
            //This function sets the cue ball position to 
            //the input position
            this.cueBall.adjustCueBallPosition(x,y);
        }
    }  
    
    //This function is called after the user has
    //adjusted the cue ball position in the D, and 
    //wants to fix the position.
    fixCueBallPosition()
    {
        this.cueBall.fixCueBallPosition();
    }
    
    //This function returns true if the 
    //user has fixed the cue ball's position 
    //in the D area. It is used to enable the user
    //to pick up the cue stick, if the cue ball is fixed.
    getCueBallFixed()
    {
        return this.cueBall.getFixed();
    }
}

