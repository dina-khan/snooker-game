//Class for the portals
class Portals
{
    //Initializing properties
    constructor(height, width) 
    {
        //Storing the height and width of the table
        this.height = height;
        this.width = width;
        
        //Setting the size of portals
        this.portalSize = 1.5 * this.width/36;
        
        //This array stores the portal positions
        this.positions = [];
    }
    
    //This function populates the array of portal
    //positions with unique random positions, 
    //different from the ball positions.
    //It takes an input array of positions from the 
    //balls class,to ensure that the portals are not 
    //initially positioned colliding with the balls. 
    //It also ensures that all portals have unique positions.
    start(array)
    {
        //Clearing the positions array
        this.positions = [];
        
        //This loop iterates until 6 unique positions
        //are added to the positions array
        while (this.positions.length < 6)
        {
            //This space is given on each table side when generating
            //a random position on the table. This ensures that portals
            //arent positioned too close to the table cushions or pockets
            var space = this.portalSize * 3;
            
            //Generating a random position
            var randomPosition = {x: random(space, this.height - space),
                                  y: random(space, this.width - space)};
            
            //If the generated position is different from
            //all the positions in the input array
            if (this.checkPosition(array, randomPosition))
            {
                //The random position is added to the positions array
                this.positions.push(randomPosition);
                //The random position is also added to the 
                //input array of ball positions. This ensures that 
                //positions generated afterwards are also compared
                //to existing portal positions, along with the ball
                //positions.
                array.push(randomPosition);
            }
        }
    }
    
    //This function takes an input of a generated random
    //portal position, and an array containing ball positions 
    //and existing portal positions. It returns true if 
    //the generated position is at a distance from all the
    //positions in the array
    checkPosition(array, randomPosition)
    {
        //This for loop iterates over the array of preoccupied positions
        for (var j = 0; j < array.length; j++)
        {
            //If the generated position is too close
            //to the preoccupied position, the function
            //returns false
            if (dist(array[j].x,
                     array[j].y,
                     randomPosition.x,
                     randomPosition.y) < this.portalSize)
            {
                return false;
            }
        }
        
        //If the generated input position is not too 
        //close to any of the preoccupied positions,
        //the function returns true
        return true;
    }
    
    //This function draws pairs of corresponding
    //colour coded portals at the generated positions
    //It also prints instructions about how to enable/disable
    //the portals extension
    draw()
    {
        //Printing instructions about how to 
        //enable/disable the portals extension
        this.printInstructions();
        
        push();
            //Setting a black outline to distinguish
            //the portals
            stroke(0);
            strokeWeight(3);

            //Checking if portals are enabled
            //(if the array of portal positions is not empty)
            if (this.positions.length > 0)
            {
                //Drawing a light pink pair of portals
                fill(255,170,215);
                this.drawPortalsPair(0);

                //Drawing a light blue pair of portals
                fill(100,255,255);
                this.drawPortalsPair(2);

                //Drawing a light green pair of portals
                fill(100,255,100);
                this.drawPortalsPair(4);
            }   
        pop();
    }
    
    //This function draws a pair of corresponding portals
    //It takes the index of the first portal position as input,
    //and draws that portal and the next one.
    drawPortalsPair(n)
    {
        //This for loop iterates over the input index
        //and the next index in the positions array
        for (var i = n; i <= n + 1; i++)
        {
            //Drawing a circular portal at the position
            //at the given index in the positions array
            ellipse(this.positions[i].x,
                    this.positions[i].y,
                    this.portalSize);
        }
    }
    
    //This function draws the text instructions
    printInstructions()
    {
        push();
            //Colouring the text white
            stroke(255);
            fill(255);
        
            //Setting an appropriate text size
            textSize(this.height/40);
        
            //Drawing the text instructions
            text("Portals \nextension: \n\nPress 'Y' \nto enable \n\nPress 'N' \nto disable",
                 //Positioning the text 
                 //relative to the left
                 //of the table
                 -this.height/4, 0,
                 this.height/4,this.width);
        pop();
    }
    
    //This function accesses the portal positions
    //It is useful for detecting balls in the portals
    getPortalPositions()
    {
        return this.positions;
    }
    
    //This function clears all the portal positions from the array
    //It is called when the user disables the portals extension
    remove()
    {
        this.positions = [];
    }
}
