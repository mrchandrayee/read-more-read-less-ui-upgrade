(() => {
  const basicButton = document.querySelector(".basic-toggle");
  const basicExtra = document.querySelector(".basic-extra");
  basicButton.addEventListener("click", () => {
    const expanded = basicButton.getAttribute("aria-expanded") === "true";
    basicExtra.hidden = expanded;
    basicButton.setAttribute("aria-expanded", String(!expanded));
    basicButton.textContent = expanded ? "Read More" : "Read Less";
  });

  const premiumCard = document.querySelector("#premium-card");
  const premiumButton = premiumCard.querySelector(".premium-toggle");
  const premiumLabel = premiumCard.querySelector(".premium-label");
  const premiumText = premiumCard.querySelector(".premium-copy");
  const setExpanded = expanded => {
    premiumCard.classList.toggle("expanded", expanded);
    premiumButton.setAttribute("aria-expanded", String(expanded));
    premiumLabel.textContent = expanded ? "Read Less" : "Read More";
    premiumText.style.maxHeight = expanded
      ? `${premiumText.scrollHeight}px`
      : "78px";
  };
  premiumButton.addEventListener("click", () => {
    setExpanded(premiumButton.getAttribute("aria-expanded") !== "true");
  });
  window.addEventListener("resize", () => {
    if (premiumButton.getAttribute("aria-expanded") === "true") {
      premiumText.style.maxHeight = `${premiumText.scrollHeight}px`;
    }
  });
  setExpanded(false);
})();