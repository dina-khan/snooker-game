//Class for the cue ball
class CueBall
{
    //Initializing properties
    constructor(height, width)
    {
        //This variable stores the Matter.js cue ball body 
        this.body;
        //Storing the height and width of the table
        this.height = height;
        this.width = width;
        
        //Storing the size of the balls
        this.size = width/36;
        
        //This variable stores the current text
        //instructions which are drawn on the screen
        this.instructionsText;
        
        //This variable stores the string name of the 
        //body which currently collides with the cue ball
        this.collisionText;
        
        //This variable indicates if the user has fixed
        //the cue ball's position in the D
        this.fixed = false;
        
        //This variable indicates if the user
        //has put the cue ball on the table or not.
        //The cue ball is not on the table when the game starts/resets
        this.cueBallOnTable = false;
    }
    
    //This function creates the Matter.js body
    //for the coloured balls
    start ()
    {
        //Defining properties for the cue ball body
        var properties = {restitution: 1,
                          friction: 0.05,
                          //assigning a print property
                          //which will be used to  
                          //identify if two colliding 
                          //bodies include the cue ball
                          print: "cue ball",
                          collisionFilter: 
                          {category: Ball,
                           //ensuring that the cue
                           //ball collides with the cue
                           //stick, table cushions, as 
                           //well as other balls
                           mask: Stick|Ball|Cushion}
                         };
        
        //Creating a circular Matter.js body for the cue ball
        this.body = Bodies.circle(//Initially, the cue
                                  //ball is positioned
                                  //off the table, relative
                                  //to the table dimensions
                                    -this.height/20,
                                    this.width/2,
                                    this.size/2,
                                    properties);
        
        //Adding the cue ball body to the Matter.js world
        World.add(engine.world, this.body);
        
        //Printing the first instruction at the start of the game
        this.instructionsText = "Press space to place the cue ball on the table";
        
        //This function attaches a callback to 
        //a collision event. If one of the colliding
        //bodies include the cue ball, it sets the collision
        //text to the name of the other colliding body.
        this.setCollisionText();
    }
    
    //This function attaches a callback to 
    //a collision event. It checks if one 
    //of the colliding bodies include the 
    //cue ball. If so, it stores the name
    //of the other colliding body.
    setCollisionText()
    {
        //The cue ball does not collide 
        //with anything initially
        this.collisionText = "";
        
        //Inside the callback function for the 
        //collision event, 'this' does not mean 
        //the cue ball instance. Therefore, I am
        //storing a reference to the cue ball 
        //instance in the variable cueBall.
        const cueBall = this;
        
        //I learnt about this event from 
        //https://github.com/liabru/matter-js/blob/acb99b6f8784c809b940f1d2cf745427e088e088/examples/events.js#L82
        
        //Event listener for when a collision ends
        Events.on(engine, 'collisionEnd', 
        //callback
        function(e) 
        {
            //Iterating over all the pairs of bodies that collided
            for (var i = 0; i < e.pairs.length; i++)
            {
                //If bodyA is the cue ball
                if (e.pairs[i].bodyA.print == "cue ball")
                {
                    //Storing the name of the body 
                    //that collided with the cue ball
                    cueBall.collisionText = e.pairs[i].bodyB.print;
                }
                //If bodyB is the cue ball
                if (e.pairs[i].bodyB.print == "cue ball")
                {
                    //Storing the name of the body 
                    //that collided with the cue ball
                    cueBall.collisionText = e.pairs[i].bodyA.print;
                } 
            }      
        });
    }
    
    //This function returns the text name of the 
    //last body that collided with the cue ball
    getCollisionText()
    {
        return this.collisionText;
    }
    
    //This function returns the current text instructions
    getInstructionsText()
    {
        return this.instructionsText;
    }
    
    //This function resets the cue ball off the table
    reset()
    {
        //Positioning the cue ball off the table,
        //relative to the table dimensions
        Body.setPosition(this.body,
                        {x:-this.height/20,
                         y:this.width/2});
        
        //Setting the cue ball's velocity to 0
        Body.setVelocity(this.body,
                        {x:0,
                         y:0});
        
        //Indicating that the user has not fixed
        //the cue ball's position in the D area
        this.fixed = false;
        
        //Indicating that the cue ball is not on the table
        this.cueBallOnTable = false;
        
        //Setting the instructions text back to the first instruction
        this.instructionsText = "Press the spacebar to place the cue ball on the table";
    }
    
    //This function takes a pocket position as input,
    //and checks if the cue ball is in the pocket. 
    //If so, the user is alerted, and the cue ball is
    //reset (off the table, back to the user). The 
    //user must set the cue ball on the table again.
    checkPocketed(pocketPosition)
    {
        //If the cue ball is in the pocket
        if (dist(this.body.position.x,
                 this.body.position.y,
                 pocketPosition.x,
                 pocketPosition.y) < (this.size/2))
        {
            //Alerting the user
            alert("Mistake: You pocketed the cue ball!");
            
            //This function resets the cue ball off the table
            this.reset();

            return true;
        }
    }
    
    //This function takes an input array of portal positions
    //and checks if the cue ball is in any of the portals.
    //If so, it is transported to the corresponding portal
    checkPortal(portalPositions)
    {
        //Iterating over all the portal positions
        for (var j = 0; j < portalPositions.length; j++)
        {
            //If the cue ball is in the portal
            if (dist(this.body.position.x,
                     this.body.position.y,
                     portalPositions[j].x,
                     portalPositions[j].y) < this.size)
            {
                //If this is the first portal in the 
                //pair of corresponding portals
                //(portal position index is even)
                if (j % 2 == 0)
                {
                    //Storing the index of the 
                    //corresponding portal
                    var n = j + 1;
                }
                
                //If this is the second portal in the 
                //pair of corresponding portals
                //(portal position index is odd)
                else
                {
                    //Storing the index of the
                    //corresponding portal
                    var n = j - 1;
                }
                
                //When transporting the cue ball, 
                //I changed the x position slightly. 
                //This ensures that it does not 
                //immediately fall back into the portal
                
                //If the x velocity of the ball is positive,
                //changeX must be positive, so that the ball
                //does not immediately head back to the portal
                if (this.body.velocity.x > 0)
                {
                    //Storing a small positive value in changeX
                    var changeX = this.size;
                }
                //If the x velocity of the ball is negative,
                //changeX must be negative, so that the ball
                //does not immediately head back to the portal
                else
                {
                    //Storing a small negative value in changeX
                    var changeX = -this.size;
                }

                //Transporting the cue ball to the 
                //corresponding portal position
                Body.setPosition(this.body,
                                 //Changing the x position of the 
                                 //cue ball slightly form the
                                 //corresponding portal's position.
                                 //Otherwise, the cue ball would
                                 //immediately fall back into the portal //after materializing from it
                                 {x: portalPositions[n].x + changeX,
                                  y: portalPositions[n].y});
                
                //Increasing the velocity of the cue ball
                //when it reaches the corresponding portal 
                Body.setVelocity(this.body,
                                //Increasing velocity by 5 times
                                 {x: this.body.velocity.x * 5,
                                  y: this.body.velocity.y * 5});
            }
            
        }
    }
    
    //This function returns the 
    //Matter.js cue ball body
    getBody()
    {
        return this.body;
    }
    
    //This function returns the current position
    //of the cue ball body
    getCurrentPosition()
    {
        return this.body.position;
    }
    
    //This function is called when the user wants to 
    //place the cue ball on the table. After setting 
    //the cue ball on the table, the user can adjust its
    //position in the D area
    setCueBallOnTable()
    {
        //If the cue ball is off the table
        if (!this.cueBallOnTable)
        {
            //Setting the cue ball's position to 
            //a point in the D area
            Body.setPosition(this.body,
                             //position inside the D area
                            {x:this.height/6,
                             y:this.width/2}); 
            
            //Updating the instructions text now that the user
            //has set the cue ball on the table.
            this.instructionsText = "Use the four arrow keys to adjust the cue ball position in the D area \n Press 'enter' when you have fixed the position";

            //Indicating that the cue ball is on the table
            this.cueBallOnTable = true;
        }
    }
    
    //This function adjusts the cue ball's position in the D area 
    //according to the user input change in x and y coordinates
    adjustCueBallPosition(x,y)
    {
        //If the user has not yet fixed the 
        //cue ball's position in the D area
        if (!this.fixed)
        {
            //Adding the input change in x and y coordinates
            //to the cue ball position
            Body.setPosition(this.body,
                            {x:this.body.position.x + x,
                             y:this.body.position.y + y});  
        }     
    }
    
    //This function is called when the user
    //is adjusting the cue ball's position in
    //the D area. It checks if the user input 
    //change in x and y coordinates results in a 
    //valid position inside the D area. 
    //The function also takes an input array of 
    //ball positions, and checks if the 
    //input position touches any of the balls. 
    //It alerts the user of invalid positions.
    checkCueInD(changeX, changeY, array)
    {
        //Adding the change in x and y coordinates
        //to the cue ball position. 
        var cueX = changeX + this.body.position.x;
        var cueY = changeY + this.body.position.y;
        
        //The D area is half of an ellipse. 
        //Therefore, I am using the equation 
        //of the ellipse to determine if the 
        //proposed point lies inside the D.
        //I learnt about this equation from 
        //https://www.geeksforgeeks.org/check-if-a-point-is-inside-outside-or-on-the-ellipse/
        
        //Center x and y coordinates of the ellipse
        var centerX = this.height/5;
        var centerY = this.width/2;
        
        //Minor and major radius of the ellipse
        var majorRadius = (this.height/5)/2;
        var minorRadius = (this.width/3)/2;
        
        //Iterating over all the current ball positions
        for (var i = 0; i < array.length; i++)
        {
            //If the input cue ball position is too 
            //close to a ball
            if (dist(cueX,cueY,
                     array[i].x,
                     array[i].y) < this.size + 3)
            {
                //Alerting the user
                alert("You cannot place the cue ball touching another ball");
                
                //Indicating that the input position is invalid
                return false;
            }
        }
        
        //If the proposed position is to the
        //left of the baulk line
        if (cueX < centerX)
        {
            //Using the equation of the ellipse to check if 
            //the proposed point is inside the ellipse
            if (((cueX - centerX)**2/majorRadius**2 + 
                (cueY - centerY)**2/minorRadius**2) < 1)
            {
                //Indicating that the input position is valid
                return true;
            }
            //If the proposed point is outside the ellipse
            else
            {
                //Alerting the user
                alert("You cannot place the cue ball outside the D");
                
                //Indicating that the proposed position is invalid
                return false;
            }
        }
        //If the proposed position is outside the D,
        //to the right of the baulk line
        else 
        {
            //Alerting the user
            alert("You cannot place the cue ball to the right");
            
            //Indicating that the proposed positin is invalid
            return false;
        }      
    }
    
    //This function is called when the user wants 
    //to fix the cue ball's position in the D area.
    //After this, the user can not adjust the cue
    //ball's position in the D area with the arrow keys.
    fixCueBallPosition()
    {
        //Checking if the cue ball is on the table,
        //so that the user can not accidentally
        //fix the ball's position off the table
        if (this.cueBallOnTable)
        {
            //Indicating that the cue ball position is fixed
            this.fixed = true;
            //Updating the instructions text. 
            //instructing the user how to pick up
            //the cue stick after they have fixed the cue ball
            this.instructionsText = "Press 'S' to pick up/put down the cue stick"
        }
    }
    
    //This function returns true if the 
    //user has fixed the cue ball's position 
    //in the D area. It is used to enable the user
    //to pick up the cue stick, if the cue ball is fixed.
    getFixed()
    {
        return this.fixed;
    }
}

