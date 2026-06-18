# Snooker Game Simulation

> A browser-based snooker simulation built with p5.js and the Matter.js physics 
> engine, featuring all 22 balls, realistic cushion physics, a mouse-controlled 
> cue stick, and a portals extension.

**Tech Stack:** p5.js · Matter.js · JavaScript · OOP · HTML

🎮 **[Play in Browser](https://dina-khan.github.io/snooker-game/)** 

 🎬 **[Video Demo](https://drive.google.com/file/d/1dyxDX9pmyaXADebDI1ClrIqgzGa8d08j/view?usp=sharing)**

---

## Controls

| Key | Action |
|-----|--------|
| Space | Place cue ball on table |
| Arrow keys | Adjust cue ball position in D area |
| Enter | Fix cue ball position |
| S | Pick up / put down cue stick |
| C / A | Rotate cue stick clockwise / anticlockwise |
| Mouse | Move cue stick |
| 1 | Set balls to fixed snooker positions |
| 2 | Set all balls to random positions |
| 3 | Set coloured balls fixed, red balls random |
| Y / N | Enable / disable portals extension |

---

## Features

**Physics simulation** - Matter.js engine with custom collision filter categories 
(Ball, Stick, Cushion), restitution and friction per body type, gravity disabled

**Cue stick** - mouse-driven velocity, rotatable via keyboard, speed-limited to 
prevent tunnelling, two-part body (stick end and stick tip) with separate collision masks

**Cue ball placement** - ellipse equation used to validate positions inside the D 
area; alerts user if position touches another ball or falls outside the D

**Ball rendering** - gradient effect using lerpColor across decreasing concentric 
ellipses to simulate light reflection

**Pocketing logic** - red balls permanently removed on pocketing; coloured balls 
reset to designated positions; cue ball resets off-table with foul alert; 
consecutive coloured ball pocketing tracked and alerted

**Portals extension** - three colour-coded portal pairs spawned at random 
non-colliding positions; balls transported to corresponding portal with 5x velocity 
boost; anti-re-entry logic prevents immediate re-entry after materialising

---

## Architecture

Eight OOP classes: `Table`, `Balls`, `RedBalls`, `ColouredBalls`, `CueBall`, 
`CueStick`, `Portals` - each managing their own Matter.js bodies, drawing logic 
and game rules.
