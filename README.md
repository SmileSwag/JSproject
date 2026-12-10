# ⚒ Gold Rush: The Great Treasure Adventure

Gold Rush is a browser-based dice board game. Roll the dice, move across a 30-square board and be the first to reach **square 30**, but watch out for teleports and bombs. Your result is saved on a leaderboard.

Built with plain **HTML, CSS and JavaScript**. No server, framework or install is needed.

## How to play

1. Open `main.html` and click **Start**.
2. Enter your name and click **Play**.
3. Click **ROLL DICE**. Your character moves forward by the number you rolled.
4. Reach **square 30** to win. You must land on 30 **exactly**. If your roll takes you past 30, you stay where you are and roll again.
5. After winning, your name and number of moves are saved. **Fewer moves is better.**

### Special squares

| Square | What happens |
|--------|--------------|
| 15 | Teleport to **5** |
| 29 | Teleport to **2** |
| 8 | Teleport to **27** |
| 11 | **Bomb**: game over|
| 19 | **Bomb**: game over|

The squares are not marked on the board, so they are a surprise.

## Pages

| File | Purpose |
|------|---------|
| `main.html` | Start menu: Start, How to Play, Leaderboard |
| `info.html` | Rules of the game |
| `name.html` | Player enters their name |
| `index.html` | The game board and dice |
| `winning.html` | Win screen with the number of moves |
| `gameover.html` | Game over screen after a bomb |
| `scoreboard.html` | Leaderboard with the top 3 players |

Page flow: `main.html` → `name.html` → `index.html` → `winning.html` or `gameover.html` → `scoreboard.html`

## Project structure

```
.
├── main.html
├── info.html
├── name.html
├── index.html
├── winning.html
├── gameover.html
├── scoreboard.html
├── project.js          # all game logic
├── css/
│   └── style.css       # styles for all pages
└── assets/
    ├── six sided die.png      # dice sprite sheet
    └── Warrior_Idle_01.png    # player token
```

## How to run

1. Download or clone the project and keep the folder structure as shown above.
2. Open `main.html` in any modern web browser (Chrome, Firefox, Edge, Safari).

## Team

- **Hamid:** HTML and CSS
- **Krevor:** CSS
- **Paisley:** JAVASCRIPT

## Ideas for the future

- Multiplayer on one board, with turns
- More special squares (lose a turn, step back, bonus)
- Difficulty levels with a bigger board and more traps
- Sound effects, walking animation and a better mobile layout