/* Keeps the Qwen landing layout and applies the selected KMSIT brand locally. */
(() => {
  window.__qwenErrors = [];
  window.addEventListener("error", (event) => window.__qwenErrors.push(event.message || "resource error"));
  const scriptUrl = document.currentScript && document.currentScript.src;
  const logoUrl = scriptUrl
    ? new URL("../../brand/logo-original.png", scriptUrl).href
    : "../../brand/logo-original.png";

  function applyBrand() {
    if (!document.body) return;
    if (document.title !== "KMSIT Koperasi — Platform Digital Koperasi") {
      document.title = "KMSIT Koperasi — Platform Digital Koperasi";
    }
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue.includes("KoperasiOS")) {
        node.nodeValue = node.nodeValue.replaceAll("KoperasiOS", "KMSIT Koperasi");
      }
    }
    const brand = [...document.querySelectorAll("a")].find((link) =>
      link.textContent.includes("KMSIT Koperasi")
    );
    const mark = brand && brand.querySelector("div");
    if (!mark || mark.dataset.kmsitLogo === "true") return;
    mark.dataset.kmsitLogo = "true";
    mark.replaceChildren();
    mark.className = "w-10 h-10 rounded-xl flex items-center justify-center";
    mark.style.background = "rgba(255,255,255,.94)";
    const image = document.createElement("img");
    image.dataset.kmsitLogo = "true";
    image.src = logoUrl;
    image.alt = "Logo original KMSIT Koperasi";
    image.width = 40;
    image.height = 40;
    image.style.cssText = "width:40px;height:40px;object-fit:contain;border-radius:10px";
    mark.append(image);
  }

  const observer = new MutationObserver(applyBrand);
  observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  applyBrand();
})();
