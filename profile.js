// Supply a full LinkedIn URL, a relative PDF path and a plain email address.
// Leave an entry empty to display a short availability notice when selected.
const contact = {
  linkedin: "",
  cv: "",
  email: ""
};

const messages = {
  linkedin: "The LinkedIn profile is currently unavailable.",
  cv: "The CV is currently unavailable for download.",
  email: "An email address is currently unavailable."
};

const notice = document.querySelector("#notice");
function clearNotice() {
  notice.textContent = "";
}

for (const [id, value] of Object.entries(contact)) {
  const link = document.getElementById(id);
  const destination = value.trim();
  if (destination) {
    link.href = id === "email" ? "mailto:" + destination : destination;
    link.removeAttribute("aria-disabled");
    link.addEventListener("click", clearNotice);
  } else {
    const button = document.createElement("button");
    button.type = "button";
    button.id = id;
    button.append(...link.childNodes);
    button.addEventListener("click", () => {
      notice.textContent = messages[id];
    });
    button.addEventListener("blur", clearNotice);
    link.replaceWith(button);
  }
}
document.addEventListener("keydown", event => {
  if (event.key === "Escape") clearNotice();
});

// Older browsers support modal dialogs but not the commandfor attribute.
if (!("commandForElement" in HTMLButtonElement.prototype)) {
  for (const button of document.querySelectorAll('[command="show-modal"]')) {
    const dialog = document.getElementById(button.getAttribute("commandfor"));
    button.addEventListener("click", () => dialog.showModal());
  }
}

function trophyTier(score) {
  if (score >= 90) return "gold";
  if (score >= 80) return "silver";
  if (score >= 70) return "bronze";
  return "";
}

for (const assessment of document.querySelectorAll(".assessments li")) {
  const result = assessment.querySelector("p");
  const label = result.textContent.trim();
  const score = /^\d+(?:\.\d+)?%$/.test(label) ? parseFloat(label) : NaN;
  let symbol = label === "Awaiting result" ? "waiting" : "pending";

  if (score >= 0 && score <= 100) {
    assessment.classList.add("scored");
    const tier = trophyTier(score);
    if (tier) {
      assessment.classList.add(tier);
      symbol = "trophy";
      const description = document.createElement("span");
      description.className = "visually-hidden";
      description.textContent = ", " + tier + " trophy";
      result.append(description);
    } else {
      symbol = "recorded";
    }
  }

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const use = document.createElementNS(svg.namespaceURI, "use");
  svg.setAttribute("aria-hidden", "true");
  use.setAttribute("href", "#" + symbol);
  svg.append(use);
  assessment.prepend(svg);
}
