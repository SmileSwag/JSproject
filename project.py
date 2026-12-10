import os
import random
from flask import Flask, render_template, redirect, url_for, session

app = Flask(__name__)
app.secret_key = os.environ.get("SECRET_KEY", "dev-only-gold-rush-key")

WINNING_SQUARE = 30
TELEPORTS = {
    15: 5,
    29: 2,
    8: 27,
}
GAME_OVER_SQUARES = {28, 19, 11}


@app.route("/")
def index():
    position = session.get("position", 1)
    status_message = session.pop("status_message", "Roll number")
    won = session.pop("won", False)

    return render_template(
        "index.html",
        position=position,
        status_message=status_message,
        won=won,
        teleports=TELEPORTS,
        game_over_squares=GAME_OVER_SQUARES,
    )


@app.route("/roll", methods=["POST"])
def roll_dice():
    position = session.get("position", 1)
    dice = random.randint(1, 6)
    next_pos = position + dice

    if next_pos > WINNING_SQUARE:
        session["status_message"] = f"Rolled {dice} — need exact roll for {WINNING_SQUARE}!"
        return redirect(url_for("index"))

    if next_pos in GAME_OVER_SQUARES:
        session.pop("position", None)
        session.pop("status_message", None)
        return redirect(url_for("game_over"))

    if next_pos in TELEPORTS:
        destination = TELEPORTS[next_pos]
        session["position"] = destination
        session["status_message"] = f"Rolled {dice}: teleported {next_pos} to {destination}!"
    else:
        session["position"] = next_pos
        session["status_message"] = f"Rolled {dice} — now on square {next_pos}."

    if session["position"] == WINNING_SQUARE:
        session["won"] = True
        session["position"] = 1

    return redirect(url_for("index"))


@app.route("/reset", methods=["POST"])
def reset_game():
    session.clear()
    return redirect(url_for("index"))


@app.route("/gameover")
def game_over():
    return render_template("gameover.html")


if __name__ == "__main__":
    app.run(debug=True)