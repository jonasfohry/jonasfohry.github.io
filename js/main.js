window.onload = (event) => {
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
};

