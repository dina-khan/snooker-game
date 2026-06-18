//Class for the red balls
class RedBalls
{
    //Initializing properties
    constructor(tableHeight, tableWidth)
    {
        //This array stores the current 
        //Matter.js red balls bodies
        this.bodies = [];
        
        //Storing the height and width of the table
        this.height = tableHeight;
        this.width = tableWidth
        
        //Storing the size of the balls
        this.size = this.width/36;
        
        //This array stores a backup of all 15 red ball bodies.
        //When a red ball is pocketed, it is removed
        //from the array this.bodies. Therefore, this.allBodies
        //is useful for repopulating this.bodies when the game is reset.
        this.allBodies = [];
        
        //Creating variables to store the x and y positions
        //of the leading red ball. This is useful for calculating
        //the designated positions of other red balls relative to
        //the leading red ball.
        var firstX = 3 * this.height/4 + 2 * this.size;
        var firstY = this.width/2;
        
        //Storing the designated positions of
        //the coloured balls
        this.positions = 
        [
            {x: firstX,
             y: firstY},
            
            {x: firstX + this.size,
             y: firstY - 0.5 * this.size},
            
            {x: firstX + this.size,
            y: firstY + 0.5 * this.size},
            
            {x: firstX + 2 * this.size,
             y: firstY},
            
            {x: firstX + 2 * this.size,
             y: firstY  - this.size},
            
            {x: firstX + 2 * this.size,
             y: firstY  + this.size},
            
            {x: firstX + 3 * this.size,
             y: firstY  - 0.5 * this.size},
            
            {x: firstX + 3 * this.size,
             y: firstY  + 0.5 * this.size},
            
            {x: firstX + 3 * this.size,
             y: firstY  - 1.5 * this.size},
            
            {x: firstX + 3 * this.size,
             y: firstY  + 1.5 * this.size},
            
            {x: firstX + 4 * this.size,
             y: firstY},
            
            {x: firstX + 4 * this.size,
             y: firstY - this.size},
            
            {x: firstX + 4 * this.size,
             y: firstY + this.size},
            
            {x: firstX + 4 * this.size,
             y: firstY + 2 * this.size},
            
            {x: firstX + 4 * this.size,
             y: firstY - 2 * this.size}
        ];
    }
    
    //This function creates the Matter.js bodies
    //for the red balls
    start()
    {
        //Clearing the array of red ball bodies
        this.bodies = [];
        
        //Defining properties for the red ball bodies
        const properties = {restitution: 1, 
                           friction: 0.05,
                            //assigning a print property
                            //which will be printed when 
                            //a red ball collides 
                            //with the cue ball
                           print: "red ball",
                           collisionFilter: 
                           {category: Ball, 
                            //ensuring that the red
                            //balls collide with the cue
                            //stick, table cushions, as
                            //well as other balls
                            mask: Stick|Ball|Cushion}};
        
        //This for loop creates and adds 15 
        //circular bodies to the array for 
        //red ball bodies
        for (var i = 0; i < 15; i ++)
        {
            this.bodies.push(Bodies.circle(0,0,
                                           this.size/2,
                                           properties));
        }
        
        //Adding the red ball bodies to the Matter.js world
        World.add(engine.world, this.bodies);
        
        //Storing all red ball bodies in a backup array.
        this.allBodies = [...this.bodies];
    }
    
    //When the game is reset, this function
    //repopulates the array this.bodies with all
    //the red ball bodies from the backup array.
    reset()
    {
        this.bodies = [...this.allBodies];
    }
    
    //This function takes a pocket position as input,
    //and iterates over all the red ball bodies to 
    //check if any of the red balls are in the pocket. 
    //If so, the red ball is removed from the array this.bodies.
    //Note that the removed ball still exists in 
    //the backup array this.allBodies
    checkPocketed(pocketPosition)
    {
        //Iterating over all the red ball bodies
        for (var i = 0; i < this.bodies.length; i++)
        {
            //If the red ball is in the pocket
            if (dist(this.bodies[i].position.x,
                     this.bodies[i].position.y,
                     pocketPosition.x,
                     pocketPosition.y) < (this.size/2))
            {
                //Removing the pocketed red ball from
                //the array this.bodies
                this.bodies.splice(i,1);
                return true;
            }
        }
    }
    
    //This function takes an input array of portal positions
    //and checks if any of the red balls are in any of the portals.
    //If so, it is transported to the corresponding portal
    checkPortal(portalPositions)
    {
        //Iterating over all the portal positions
        for (var j = 0; j < portalPositions.length; j++)
        {
            //Iterating over all the red ball bodies
            for (var i = 0; i < this.bodies.length; i++)
            {
                //If the red ball is in the portal
                if (dist(this.bodies[i].position.x,
                         this.bodies[i].position.y,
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

                    //When transporting the red ball, 
                    //I changed the x position slightly. 
                    //This ensures that it does not 
                    //immediately fall back into the portal

                    //If the x velocity of the ball is positive,
                    //changeX must be positive, so that the ball
                    //does not immediately head back to the portal
                    if (this.bodies[i].velocity.x > 0)
                    {
                        //Storing a small positive value in changeX
                        var changeX = this.size;
                    }
                    else
                    {
                        //Storing a small negative value in changeX
                        var changeX = -this.size;
                    }
                    
                    //Transporting the red ball to the 
                    //corresponding portal position
                    Body.setPosition(this.bodies[i],
                                     //Changing the x position of the 
                                     //red ball slightly form the
                                     //corresponding portal's position.
                                     //Otherwise, the ball would
                                     //immediately fall back into the portal //after materializing from it
                                     {x: portalPositions[n].x + changeX,
                                      y: portalPositions[n].y});
                    
                    //Increasing the velocity of the red ball
                    //when it reaches the corresponding portal 
                    Body.setVelocity(this.bodies[i],
                                     //Increasing the velocity by 5 times
                                     {x: this.bodies[i].velocity.x * 5,
                                      y: this.bodies[i].velocity.y * 5});
                }
            }
        }
    }
    
    //This function returns the array of Matter.js 
    //red ball bodies
    getBodies()
    {
        return this.bodies;
    }
    
    //This function returns the designated positions
    //for the red ball bodies
    getFixedPositions()
    {
        return this.positions;
    }
    
    //This function returns an array of the 
    //current positions of the red ball bodies
    getCurrentPositions()
    {
        //Creating an array to store the current
        //positions of the red ball bodies
        var currentPositions = [];
        
        //This for loop iterates over all the red ball bodies
        for (var i = 0; i < this.bodies.length; i++)
        {
            //Adding the body's current position to 
            //the array of current positions
            currentPositions.push(this.bodies[i].position);
        }
        
        //Returning the array of current positions
        return currentPositions;
    }
    
    //This function sets all the red balls in their
    //designated positions, and sets their velocity to 0
    setBallsFixed()
    {
        //Iterating over all the red ball bodies
        for (var i = 0; i < this.bodies.length; i ++)
        {
            //Setting the ball velocity to 0
            Body.setVelocity(this.bodies[i],
                             {x: 0, y: 0});
            
            //Placing the ball in its designated position
            Body.setPosition(this.bodies[i],
                             this.positions[i]); 
        }
    }
    
    //This function positions all the red balls randomly
    //on the table, and sets their velocity to 0
    setBallsRandom()
    {
        //Iterating over all the red ball bodies
        for (var i = 0; i < this.bodies.length; i++)
        {
            //Setting the ball velocity to 0
            Body.setVelocity(this.bodies[i], 
                             {x: 0, y: 0});
            
            //Space as much as the ball's size is 
            //given at each side of the table when setting 
            //the ball's position to a random position on
            //table, so that it is not initially placed 
            //too close to the cushions/pockets
            Body.setPosition(this.bodies[i],
                             {x: random(this.size,
                                        this.height - this.size),
                              y: random(this.size,
                                        this.width - this.size)});  
        }
    }
}
