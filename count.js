const prompt = require("prompt-sync")();
var p0 = prompt("Player 1, what is your name?");
var p1 = prompt("Player 2, what is your name?");
var winner = "a12sd34fg56hj78kl90";
var test = "a12sd34fg56hj78kl90";
var cnum = 0;
var cplayer = 0;
var nex = 0;
function ipi(n) {
  return Number.isInteger(n) && Math.abs(n) == n;
}
while (winner == test) {
  cnum = Number(
    prompt(
      [p0, p1][cplayer] +
        ", would you like to go to " +
        (nex + 1) +
        ", " +
        (nex + 2) +
        ", or " +
        (nex + 3) +
        "?",
    ),
  );
  function attempt(next) {
    if (!ipi(next) || next < cnum || next > cnum + 2 || next > 21) {
      next = prompt("Try again!");
    }
    return next;
  }
  cnum = attempt(cnum);
  console.log("Current number: " + cnum);
  nex = cnum;
  cplayer = 1 - cplayer;
  if (cnum == 21) {
    winner = [p0, p1][cplayer];
    console.log(winner + " is the winner!!");
  }
}
