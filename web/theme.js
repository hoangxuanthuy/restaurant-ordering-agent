// Loaded before the page is drawn, so a customer who chose the dark theme never sees a light
// flash first. The page opens light; the header switch (app.js) changes it and remembers it.
try {
  if (localStorage.getItem("bnm-theme") === "dark") document.documentElement.dataset.theme = "dark";
} catch {
  // storage blocked: the page stays light
}
