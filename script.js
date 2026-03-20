let i = 0;

const text = "Dear Mema 💜\n\nEid Mubarak my love 🌙\n\nI don’t think you understand how much this Eid means to me…\nbecause it’s our first one together.\n\nAnd somehow… that makes everything feel more special.\n\nI keep thinking about you,\nabout your smile,\nabout the way you make my days feel lighter without even trying.\n\nYou became my comfort…\nmy safe place…\nand my favorite person all at once.\n\nEven on days when I feel off,\njust thinking about you fixes something inside me.\n\nI wish you were here with me right now…\nnot for anything big…\njust to sit close,\nto feel you next to me,\nand to hold you a little longer than I should.\n\nBecause with you…\neverything feels calm.\nEverything feels right.\n\nThis is our first Eid together…\nbut I promise you,\nI want this to be just the beginning.\n\nMore Eids,\nmore memories,\nmore moments where it’s just me and you.\n\nThank you for being in my life.\nThank you for being you.\n\nI love you more than I know how to explain.\n\n— your Momo 💜";

function nextScreen() {
  document.getElementById("screen1").classList.remove("active");
  document.getElementById("screen2").classList.add("active");

  document.getElementById("music").play();
  typeText();
}

function typeText() {
  if (i < text.length) {
    document.getElementById("text").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeText, 35);
  } else {
    showButton();
  }
}

function showButton() {
  const btn = document.createElement("button");
  btn.innerText = "Come closer… 💜";
  btn.onclick = () => {
    alert("If you were here right now… I wouldn’t let you go 😏");
  };
  document.getElementById("screen2").appendChild(btn);
}