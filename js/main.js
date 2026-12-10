  let i = 0;
  let text = "Save the Date";
  let speed = 150;

window.onload = (event) => {
  setLinkID();
  typeWriter();
};

function setLinkID() {
  const jewelLink = document.querySelector("#jewelLink");

  // Parameter der aktuellen Seite auslesen
  const currentParams = new URLSearchParams(window.location.search);

  const targetUrl = new URL(jewelLink.href);
  const name = "guest";

  // Gewünschte ID-Parameter übernehmen
    for (const value of currentParams.getAll(name)) {
      targetUrl.searchParams.set(name, value);
    }
  jewelLink.href = targetUrl;  
}

function typeWriter() {
  if (i < text.length) {
    if(i == 0) {
      document.getElementById("headline").innerHTML = text.charAt(i);
    }
    else {
    document.getElementById("headline").innerHTML += text.charAt(i);
    }
    i++;
    setTimeout(typeWriter, speed);
  }
}