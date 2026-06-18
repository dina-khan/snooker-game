//Class for the coloured balls
class ColouredBalls
{
    //Initializing properties
    constructor(height, width)
    {
        //This array stores the Matter.js coloured balls bodies
        this.bodies = [];
        
        //Storing the height and width of the table
        this.height = height;
        this.width = width;
        
        //Storing the size of the balls
        this.size = this.width/36;
        
        //Storing the designated positions of
        //the coloured balls
        this.positions = [
            //blue
            {x:this.height/2,
             y:this.width/2},
            
            //pink
            {x: 3 * this.height/4,
             y: this.width/2},
            
            //black
            {x: 10 * this.height/11,
             y: this.width/2},
            
            //brown
            {x: this.height/5,
             y: this.width/2},
            
            //green
            {x: this.height/5,
             y: this.width/3},
            
            //yellow
            {x: this.height/5,
             y: 2 * this.width/3} 
        ];
        
        //Storing the designated colours of the coloured balls
        //Note that the elements at the same index in the 
        //this.positions, this.bodies and this.colours correspond
        //to each other
        this.colours = [//blue
                        color(0, 0, 255),
                        //pink
                        color(255, 0, 115),
                        //black
                        color(0, 0, 0),
                        //brown 
                        color(140,20,0),
                        //green
                        color(0, 255, 0),
                        //yellow
                        color(255, 255, 0)];
    }
    
    //This function creates the Matter.js bodies
    //for the coloured balls
    start()
    {
        //Defining properties for the coloured ball bodies
        const properties = { restitution: 1, 
                            friction: 0.05,
                            //assigning a print property
                            //which will be printed when 
                            //a coloured ball collides 
                            //with the cue ball
                            print: "coloured ball",
                            collisionFilter: 
                            {category: Ball, 
                             //ensuring that the coloured
                             //balls collide with the cue
                             //stick, table cushions, as 
                             //well as other balls
                            mask: Stick|Ball|Cushion}};
        
        //This for loop creates and adds 6 
        //circular bodies to the array for 
        //coloured ball bodies
        for (var i = 0; i < 6; i ++)
        {
            this.bodies.push(Bodies.circle(0,0,
                                           this.size/2,
                                           properties));
        }
        
        //Adding the coloured ball bodies to the Matter.js world
        World.add(engine.world, this.bodies);
    }
    
    //This function takes a pocket position as input,
    //and iterates over all the coloured ball bodies to 
    //check if any of the coloured balls are in the pocket. 
    //If so, the coloured ball's position is set to its original position.
    checkPocketed(pocketPosition)
    {
        //Iterating over all the coloured ball bodies
        for (var i = 0; i < this.bodies.length; i++)
        {
            //If the coloured ball is in the pocket
            if (dist(this.bodies[i].position.x,
                     this.bodies[i].position.y,
                     pocketPosition.x,
                     pocketPosition.y) < (this.size/2))
            {
                //Setting the position of the pocketed coloured
                //ball to its original position.
                Body.setPosition(//The pocketed ball
                                this.bodies[i],
                                //Its original position
                                this.positions[i]);
                
                Body.setVelocity(this.bodies[i],
                                 {x:0, y: 0});
                return true;
            }
        }
    }
    
    //This function takes an input array of portal positions
    //and checks if any of the coloured balls are in any of the portals.
    //If so, it is transported to the corresponding portal
    checkPortal(portalPositions)
    {
        //Iterating over all the portal positions
        for (var j = 0; j < portalPositions.length; j++)
        {
            //Iterating over all the coloured ball bodies
            for (var i = 0; i < this.bodies.length; i++)
            {
                //If the coloured ball is in the portal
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

                    //When transporting the coloured ball, 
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
                    
                    //Transporting the coloured ball to the 
                    //corresponding portal position
                    Body.setPosition(this.bodies[i],
                                     //Changing the x position of the 
                                     //coloured ball slightly form the
                                     //corresponding portal's position.
                                     //Otherwise, the ball would
                                     //immediately fall back into the portal //after materializing from it
                                     {x: portalPositions[n].x + changeX,
                                      y: portalPositions[n].y});
                    
                    //Increasing the velocity of the coloured ball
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
    //coloured ball bodies
    getBodies()
    {
        return this.bodies;
    }
    
    //This function returns the designated positions
    //for the coloured ball bodies
    getFixedPositions()
    {
        return this.positions;
    }
    
    //This function returns the array of designated
    //colours for the coloured balls
    getColours()
    {
        return this.colours;
    }
    
    //This function returns an array of the 
    //current positions of the coloured ball bodies
    getCurrentPositions()
    {
        //Creating an array to store the current
        //positions of the coloured ball bodies
        var currentPositions = [];
        
        //This for loop iterates over all the coloured ball bodies
        for (var i = 0; i < this.bodies.length; i++)
        {
            //Adding the body's current position to 
            //the array of current positions
            currentPositions.push(this.bodies[i].position);
        }
        
        //Returning the array of current positions
        return currentPositions;
    }
    
    //This function sets all the coloured balls in their
    //designated positions, and sets their velocity to 0
    setBallsFixed()
    {
        //Iterating over all the coloured ball bodies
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
    
    //This function positions all the coloured balls randomly
    //on the table, and sets their velocity to 0
    setBallsRandom()
    {
        //Iterating over all the coloured ball bodies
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
