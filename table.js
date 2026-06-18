//Class for the table
class Table 
{
    //Initializing properties
    constructor(height, width) 
    {
        //Storing the table height and width
        this.height = height;
        this.width = width;
        
        //The pocket size is 1.5 times the ball 
        //size, which is 1/36 of the table width.
        this.pocketSize = 1.5 * this.width/36;
        
        //This array stores the Matter.js cushion bodies
        this.cushions = [];
        
        //This array stores the positions of the pockets
        this.pocketPositions = 
        [   //top left pocket
            {x:-this.pocketSize/2,
            y:-this.pocketSize/2},

            //top middle pocket
            {x:this.height/2,
            y:-this.pocketSize/2},

            //top right pocket
            {x:this.height + this.pocketSize/2,
            y:-this.pocketSize/2},

            //bottom left pocket
            {x:-this.pocketSize/2,
            y:this.width  + this.pocketSize/2},

            //bottom middle pocket
            {x:this.height/2,
            y:this.width  + this.pocketSize/2},

            //bottom right pocket
            {x:this.height + this.pocketSize/2,
            y:this.width  + this.pocketSize/2},
        ];
    }
    
    //This function draws the snooker table bed,
    //rails, cushions, pockets, baulk line, and D area
    draw() 
    {
        //drawing the mustard area around the pockets
        this.drawPocketSurroundings();
        
        //drawing the green table surface
        this.drawTableBed();
        
        //drawing the rails
        this.drawRails();
        
        //drawing the cushions
        this.drawCushions();
        
        //drawing the pockets
        this.drawPockets();
        
        //drawing the baulk line
        this.drawBaulkLine();
        
        //drawing the D area
        this.drawD();
    }
    
    //This function draws the mustard pocket surroundings
    drawPocketSurroundings()
    {
        //Colouring the surroundings of the pockets mustard
        fill(250, 176, 5);
        
        //This rectangle is drawn below the table bed
        rect(-this.pocketSize * 3/2, 
             -this.pocketSize * 3/2,
             this.height + this.pocketSize * 3,
             this.width + this.pocketSize * 3,
             //Rounding the borders with a radius of the pocket size
             this.pocketSize);
    }

    //This function draws the green table bed
    drawTableBed()
    {
        //Colouring the table cloth dark green
        fill(0, 100, 0);
        
        //Note: Although the playing area starts at (0,0),
        //half a pocket size of space is given at each side
        //to accomodate the cushions.
        rect(-this.pocketSize/2, 
             -this.pocketSize/2, 
             this.height + this.pocketSize, 
             this.width + this.pocketSize);
    }

    //This function draws the rails
    drawRails()
    {
        //initializing a variable with a dark brown colour
        var darkBrown = color(90,50,0);
        //initializing a variable with a light brown colour
        var lightBrown = color(200,105,0);
        
        //For loop to achieve gradient effect on rails.
        //Iterations draw smaller, lighter coloured 
        //rectangles in the center of darker rectangles. 
        //Note: The railings are as thick as the pocket size, 
        //so the number of rectangles drawn are half of the pocket size
        for (var i = 0; i <= this.pocketSize/2; i++)
        {
            //This ratio is used in the lerpColor function to
            //get an intermediate shade of brown.
            //Initially, the ratio is 0.
            //When i increases, the ratio increases.
            //If i reaches half of the railing size, 
            //the ratio becomes 1.
            var ratio = 2 * i/this.pocketSize;
            
            //Using the lerpColor function to get an 
            //intermediate shade of brown. 
            //Initially, the colour is dark brown.
            //As the ratio increases, the colour becomes lighter
            var brownShade = lerpColor(darkBrown, 
                                       lightBrown, 
                                       ratio);
            
            //setting the fill colour to the intermediate shade
            fill(brownShade);
            
            //This function draws a smaller, lighter
            //rectangle in the center of the horizontal rails
            this.drawHorizontalRails(i);

            //This function draws a smaller, lighter 
            //rectangle in the center of the vertical rails
            this.drawVerticalRails(i);
        }
    }

    //This function creates the Matter.js bodies
    //for the cushion
    startCushions()
    {
        //setting the thickness of the cushions to half of the pocket size
        var cushionThickness = this.pocketSize/2;
        
        //Defining cushion properties
        var cushionProperties = {restitution: 0.8,
                                friction: 0.5,
                                //assigning a print property
                                //which will be printed when 
                                //the cue ball collides with
                                //a cushion
                                print: "cushion",
                                //ensuring the cushions do not move
                                isStatic:true,
                                collisionFilter: 
                                {category: Cushion,
                                 //ensuring that the red
                                 //balls collide with the cue
                                 //stick, table cushions, as
                                 //well as other balls
                                 mask: Ball}};
        
        //Defining the vertices of the vertical cushion bodies
        var verticalCushionVertices = 
        [
            {x: -cushionThickness, 
             y: this.width},

            {x: 0,
             y: this.width - 2 * cushionThickness},

            {x: 0, 
             y: 2 * cushionThickness},

            {x: -cushionThickness, 
             y: 0} 
        ];
        
        //Creating the cushion bodies from the vertices
        var leftCushion = Bodies.fromVertices (
                            //center x-coordinate
                            -cushionThickness/2,
                            //center y-coordinate
                            this.width/2,
                            //array of vertices for vertical cushions
                            verticalCushionVertices, 
                            //body properties
                            cushionProperties
                        );
        
        var rightCushion = Bodies.fromVertices (
                                //center x-coordinate
                                this.height + cushionThickness/2,
                                //center y-coordinate
                                this.width/2,
                                //array of vertices for vertical cushions
                                verticalCushionVertices, 
                                //body properties
                                cushionProperties
                            );
        
        //rotating the right cushion by 180 degrees (PI radians)
        Body.setAngle(rightCushion, PI);
        
        //Defining the vertices of the horizontal cushion bodies
        var horizontalCushionVertices = 
        [
            {x: 0, 
             y: -cushionThickness },
            
            {x: 2 * cushionThickness,
             y: 0 },
            
            {x: -3 * cushionThickness + this.height/2,
             y: 0 },
            
            {x: -cushionThickness + this.height/2 ,
             y: -cushionThickness}
        ];
        
        //creating the horizontal cushion bodies from the vertices
        var topLeftCushion = Bodies.fromVertices (
                                //center x-coordinate
                                this.height/4-cushionThickness/2,
                                //center y-coordinate
                                -cushionThickness/2,
                                //array of vertices for horizontal cushions
                                horizontalCushionVertices,
                                //body properties
                                cushionProperties
                            );
        
        var topRightCushion = Bodies.fromVertices (
                                //center x-coordinate
                                3 * this.height/4 + cushionThickness/2,
                                //center y-coordinate
                                -cushionThickness/2, 
                                //array of vertices for horizontal cushions
                                horizontalCushionVertices,
                                //body properties
                                cushionProperties
                            );
        
        var bottomRightCushion = Bodies.fromVertices (
                                //center x-coordinate
                                3 * this.height/4 + cushionThickness/2,
                                //center y-coordinate
                                this.width + cushionThickness/2,
                                //array of vertices for horizontal cushions
                                horizontalCushionVertices,
                                //body properties
                                cushionProperties
                            );
        
        var bottomLeftCushion = Bodies.fromVertices (
                                //center x-coordinate
                                this.height/4 - cushionThickness/2,
                                //center y-coordinate
                                this.width + cushionThickness/2,
                                //array of vertices for horizontal cushions
                                horizontalCushionVertices,
                                //body properties
                                cushionProperties
                            );
        
        //rotating the bottom cushions by 180 degrees (PI radians)
        Body.setAngle(bottomRightCushion, PI);
        Body.setAngle(bottomLeftCushion, PI);
        
        //Adding the cushion bodies to the array
        this.cushions.push(rightCushion);
        this.cushions.push(leftCushion);
        this.cushions.push(topLeftCushion);
        this.cushions.push(topRightCushion);
        this.cushions.push(bottomRightCushion);
        this.cushions.push(bottomLeftCushion);

        //Adding the cushion bodies to the Matter.js world
        World.add(engine.world, this.cushions);
    }
    
    //This function draws the Matter.js cushion bodies
    drawCushions()
    {
        //Colouring the cushions a dark shade of green
        fill(0, 50, 0);
        
        //Iterating over all the cushion bodies
        for (var j = 0; j < this.cushions.length; j ++) 
        {
            
            beginShape();
                //Iterating over all the cushion vertices
                for (let i = 0; i < this.cushions[j].vertices.length; i++) 
                {
                    //Adding the vertex to the shape
                    vertex(this.cushions[j].vertices[i].x,
                           this.cushions[j].vertices[i].y);
                }
            endShape(CLOSE);
            
        }       
    }

    
    //This function draws the six pockets
    drawPockets()
    {
        //Colouring the pockets black
        fill(0);
        
        //Iterating over all the pocket positions
        for (var i = 0; i < this.pocketPositions.length; i ++)
        {
            //Drawing a circle at the pocket position,
            //with a diameter of the pocket size
            ellipse(this.pocketPositions[i].x,
                    this.pocketPositions[i].y,
                    this.pocketSize);
        }
    }

    //This function draws the baulk line
    drawBaulkLine()
    {
        stroke(255);
        
        line(//top point of line
            this.height/5, 0,
            //bottom point of line
            this.height/5, this.width);
    }

    //This function draws the D area
    drawD()
    {
        //I learnt about the dimensions of the D area from
        //https://www.libertygames.co.uk/store/snooker_tables_info/buying-advice/buyers-guide/
        
        //Ensuring that the D area is not colour filled
        noFill();
        
        arc(//Center of arc
            this.height/5,
            this.width/2,
            //major diameter
            this.height/5,
            //minor diameter
            this.width/3,
            //start and end angle
            PI/2, 3*PI/2);
        
        //After the D area and baulk line are drawn,
        //setting stroke back to 0
        noStroke();
    } 
    
    //This function is called within the for loop in
    //the function drawRails. Whenever this function is
    //is called, a smaller, lighter rectangle is drawn
    //in the center of the horizontal rails
    drawHorizontalRails(i)
    {
        //Setting the length of the rail to half of the table height,
        //as there are two rails each on the longer table sides
        var railLength = this.height/2;
        
        //Subtracting half of the pocket size from the length
        //of the rail, to accomodate the pockets
        railLength -= this.pocketSize/2;
        
        //Setting the width of the rails to the pocket size
        var railWidth = this.pocketSize;
        
        //Subtracting 2 i units from the length and width
        //of the rail so that smaller rectangles are placed 
        //in the center of larger rectangles drawn beneath.
        railLength -= 2 * i;
        railWidth -= 2 * i
        
         //top left rail
        push();
            translate(0, -3/2 * this.pocketSize);
            rect(i, i, railLength, railWidth);
        pop();
            
        //top right rail
        push();
            translate(this.height/2 + this.pocketSize/2,
                      -3/2 * this.pocketSize);
            rect(i, i, railLength, railWidth);
        pop();


        //bottom left rail
        push();
            translate(0, this.width + this.pocketSize/2);
            rect(i, i, railLength, railWidth);
        pop();

        //bottom right rail
        push();
            translate(this.height/2 + this.pocketSize/2,
                      this.width + this.pocketSize/2)
            rect(i, i, railLength, railWidth);
        pop();
    }
    
    //This function is called within the for loop in
    //the function drawRails. Whenever this function is
    //is called, a smaller, lighter rectangle is drawn
    //in the center of the vertical rails
    drawVerticalRails(i)
    {
        //Setting the length of the rail to the entire table width,
        //as there is a single rail each on shorter table sides
        var railLength = this.width;
        
        //Setting the width of the rails to the pocket size
        var railWidth = this.pocketSize;
        
        //Subtracting 2 i units from the length and width
        //of the rail so that smaller rectangles are placed 
        //in the center of larger rectangles drawn beneath.
        railLength -= 2 * i;
        railWidth -= 2 * i;
        
        //left rail
        push();
            translate(-this.pocketSize * 3/2, 0)
            rect(i, i, railWidth, railLength);
        pop();

        //right rail
        push();
            translate(this.height + this.pocketSize/2, 0);
            rect(i, i, railWidth, railLength);
        pop();
    }
    
    //This function accesses the pocket positions
    //It is useful for detecting when the balls are in
    //the pockets
    getPocketPositions()
    {
        return this.pocketPositions;
    }
    
}
