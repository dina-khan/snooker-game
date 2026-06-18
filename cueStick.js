//Class for the cue stick
class CueStick
{
    //Initializing properties
    constructor (tableHeight, tableWidth)
    {
        //Storing the table height and width
        this.tableHeight = tableHeight;
        this.tableWidth = tableWidth;
        
        //Storing the length and width of the cue stick
        this.length = tableWidth;
        this.width = tableWidth/35;
        
        //Initializing the angle of the cue stick to 0
        this.angle = 0;
        
        //This boolean indicates if the cue stick is in use.
        //Initializing it to false.
        this.inUse = false;
        
        //Declaring variables to store the Matter.js 
        //bodies for the stick end and stick tip
        this.stickEnd;
        this.stickTip;
        
        //This variable stores the current instructions text 
        this.instructionsText;
    }

    //This function creates the Matter.js bodies for
    //the two parts of the cue stick (stick end and stick tip)
    start()
    {
        //This function creates the body for 
        //the stick end (long portion of the stick)
        this.startStickEnd();
        
        //This function creates the body for the 
        //small stick tip
        this.startStickTip();
    }
    
    //This function creates the stick tip body, and assigns properties
    startStickTip()
    {
        //Defining the properties for the stick tip
        const stickTipProperties = {restitution:1,
                                    friction: 1,
                                    //assigning a print property
                                    //which will be printed when 
                                    //the cue stick collides 
                                    //with the cue ball
                                    print: "cue stick",
                                    collisionFilter: 
                                    {category: Stick, 
                                     //ensuring the stick tip
                                     //collides with balls only
                                      mask: Ball}};
        
        //Creating the stick tip body
        this.stickTip = Bodies.rectangle(0,0,
                                         this.width/2,
                                         this.length/30,
                                         stickTipProperties);
        
        //Adding the stick tip to the Matter.js world
        World.add(engine.world, this.stickTip);
    }
    
    //This function creates the body for the stick end,
    //and assigns properties
    startStickEnd()
    {
        //Defining the vertices for stick end (long portion)
        const stickEndVertices = 
        [
            {x:0.3 * this.width, y: 0},
            {x:0.7 * this.width, y: 0},
            {x:this.width, y:9 * this.length/10},
            {x:0, y: 9 * this.length/10},
        ];
        
        //Setting the properties of the cue stick end
        const stickEndProperties = {collisionFilter:
                                    {category: Stick,
                                     //ensuring the stick end
                                     //does not collide with any body
                                      mask: 0}};
        
        //Creating the body for the stick end
        this.stickEnd = Bodies.fromVertices(0, 0, 
                                            stickEndVertices,
                                            stickEndProperties);
        
        //Adding the stick end to the Matter.js world
        World.add(engine.world, this.stickEnd);
    }
    
    //This function draws the cue stick end,
    //stick tip, and instructions text
    draw()
    {
        //This function sets the position and velocity of
        //the cue stick depending on whether it is in use
        //or not
        this.checkUsed();
        
        //Drawing the instructions text stored in this.instructionsText.
        this.drawInstructions(); 
        
        //This function limits the speed of
        //the cue stick to the input value
        this.limitStickSpeed(12);
        
        //Colouring the stick end skin
        fill(250,190,90);
        //Drawing the stick end
        this.drawStickPart(this.stickEnd.vertices);
       
        //Colouring the stick tip brown
        fill(150,0,0);
        //Drawing the stick tip
        this.drawStickPart(this.stickTip.vertices); 
    }
    
    //This function limits the speed of the stick
    //to the input value
    limitStickSpeed(limit)
    {
        //Getting the speed of the stick
        var speed = sqrt(this.stickTip.velocity.x * this.stickTip.velocity.x +
                         this.stickTip.velocity.y * this.stickTip.velocity.y);

        //This loop runs until the speed is below the limit
        while (speed > limit)
        {
            //Decreasing the speed of the stick tip
            //by 0.1 times
            Body.setVelocity(this.stickTip,
                             {x: this.stickTip.velocity.x * 0.9,
                              y: this.stickTip.velocity.y * 0.9});
            
            //Recalculating the speed
            speed = sqrt(this.stickTip.velocity.x * this.stickTip.velocity.x +
                         this.stickTip.velocity.y * this.stickTip.velocity.y);
        }
    }   
    
    //This function draws the instructions text stored in this.instructionsText.
    drawInstructions()
    {
        push();
            //Colouring the text white
            stroke(255,0,0);
            fill(255,0,0);
            
            textAlign(CENTER);
        
            //Setting an appropriate text size
            //relative to the table dimensions
            textSize(this.tableHeight/40);
            
            //Drawing the instructions text
            text(this.instructionsText,
                 //Positioning the text
                 //relative to the table dimensions
                 0,-this.length/5,
                 this.tableHeight, this.length/6);
        pop();
    }
    
    //This function takes input vertices for 
    //the stick end/stick tip and draws the body
    drawStickPart(vertices)
    {
        beginShape();
            //Iterating over the vertices
            for (var i = 0; i < vertices.length; i ++)
            {
                //Adding the vertex to the shape
                vertex(vertices[i].x, vertices[i].y);
            }
        endShape(CLOSE);
    }
    
    //This function increases the cue stick angle
    setAngleClockwise()
    {
        this.angle += 1/10;
    }
    
    //This function decreases the cue stick angle
    setAngleAnticlockwise()
    {
        this.angle -= 1/10;
    }
    
    //This function toggles the boolean this.inUse which indicates
    //if the cue stick is in use or not. 
    setUsed()
    {
        this.inUse = !this.inUse;
    }
    
    //This function checks if the cue stick is in use or not.
    //Accordingly, it calls functions to move/put down the cue stick.
    checkUsed()
    {
        //If the cue stick is in use
        if (this.inUse)
        {
            //This function sets the velocity 
            // of the cue stick according to 
            //the mouse movement, and the angle 
            //according to the user input
            this.move();
        }
        //If the cue stick is not in use
        else 
        {
            //This function sets the position and angle of
            //the cue stick back to its resting state
            this.reset();
        } 
    }
    
    //This function handles the movement of the cuestick.
    //It sets the velocity according to the mouse movement,
    //and the angle according to the user input angle.
    move()
    {
        //Updating the instructions text
        this.instructionsText = "The cue stick follows your mouse \n Press 'C' and 'A' to rotate the cue stick clockwise and anticlockwise, respectively";
        
        //Setting the velocity of the stick tip according
        //to the mouse movement. As only the stick tip collides
        //with the balls and not the stick end, there is no need
        //to set the velocity of the stick end.
        Body.setVelocity(this.stickTip,
                        //Setting the velocity to the 
                         //difference between the mouse
                         //position and the current stick
                         //tip position, so the stick tip
                         //follows the mouse
                         {x: mouseX-this.stickTip.position.x,
                          y: mouseY-this.stickTip.position.y});
    
        //Getting the x and y components of the center
        //of the stick end
        var stickEndX = this.getComponents()[0];
        var stickEndY = this.getComponents()[1];
        
        //Setting the position of the stick end,
        //with the obtained components
        Body.setPosition(this.stickEnd,
                         {x: stickEndX,
                          y: stickEndY});
        
        //Setting the angle of the stick end and tip
        //equal to the user input angle
        Body.setAngle(this.stickTip, this.angle);
        Body.setAngle(this.stickEnd, this.angle);
    }
    
    //This function returns the current
    //x and y position components of the 
    //center of the stick end
    getComponents()
    {
        //Initially storing the position of the stick tip
        var stickEndX = this.stickTip.position.x;
        var stickEndY = this.stickTip.position.y;
        
        //The stick end center position is at a distance of 
        //half the length of the stick from the stick tip.
        //When the stick rotates, the x and y components
        //of the center position of the stick end display
        //sin and cosine behaviour respectively. 
        var distance = this.length/2;
        
        //When the stick is horizontal, the x component 
        //is at its maximum distance from the stick tip.
        //When the stick is vertical, the x component is 
        //at 0 distance from the stick tip.
        //The x component displays sine behaviour.
        stickEndX -= distance * sin(this.angle);  
        
        //When the stick is horizontal, the y component 
        //is at its 0 distance from the stick tip.
        //When the stick is vertical, the y component is 
        //at maximum distance from the stick tip.
        //The y component displays cosine behaviour.
        stickEndY += distance * cos(this.angle);
        
        //Returning the x and y component of 
        //the center position of the stick end
        return [stickEndX, stickEndY];
    }
    
    //This function sets the position and angle of
    //the cue stick back to its resting state, when it 
    //is not in use
    reset()
    {
        //Clearing the instructions text
        this.instructionsText = "";
        
        //Indicating that the cue stick is not in use
        this.inUse = false;
        
        //Setting the position of the stick to its
        //original position
        Body.setPosition(this.stickEnd,
                        {x: -5 * this.width,
                         y: 9 * this.length/20});
        Body.setPosition(this.stickTip,
                        {x: -5 * this.width,
                         y: -this.length/20});

        //Setting the angle of the stick to 0
        this.angle = 0;
        Body.setAngle(this.stickTip, this.angle);
        Body.setAngle(this.stickEnd, this.angle);
    }
    
}