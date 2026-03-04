const messages = [
  "Thank you for existing.",
  "YOU KNOW I HAVE U PINNED ON MY INSTA AND DISCORD U R ONE OF MY FAV PEPS.",
  "KISI DIN PINNI KHILAO.",
  "THANKS FOR CHATTING WITH ME BAJIIII."
];

let i = 0;

function nextMessage() {
  i = (i + 1) % messages.length;
  document.getElementById("message").textContent = messages[i];
}