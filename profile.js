// Supply a full LinkedIn URL, a relative PDF path and a plain email address.
// Leave an entry empty to display a short availability notice when selected.
const contact = {
  linkedin: "https://www.linkedin.com/in/carterdavis03/",
  cv: "assets/Carter-Davis-CV.pdf",
  email: "carterdavis1928@gmail.com"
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

const awardNames = {
  medal: "bronze medal",
  bronze: "bronze trophy",
  silver: "silver trophy",
  gold: "gold trophy"
};

// An award is chosen for each result independently of its mark.
for (const item of document.querySelectorAll(".assessments li, .degree-year td[data-award]")) {
  const result = item.querySelector("p") || item;
  const tier = item.dataset.award;
  const label = result.textContent.trim();
  let symbol = "recorded";

  if (Object.hasOwn(awardNames, tier)) {
    item.classList.add(tier, "scored");
    symbol = tier === "medal" ? "medal" : "trophy";
    const description = document.createElement("span");
    description.className = "visually-hidden";
    description.textContent = (result === item ? "" : ", ") + awardNames[tier];
    result.append(description);
  } else if (label === "Awaiting result") {
    symbol = "waiting";
  } else if (label === "Pending" || item.dataset.status === "pending") {
    symbol = "pending";
  } else {
    item.classList.add("scored");
  }

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const use = document.createElementNS(svg.namespaceURI, "use");
  svg.setAttribute("aria-hidden", "true");
  use.setAttribute("href", "#" + symbol);
  svg.append(use);
  item.prepend(svg);
}

// Count down in whole days, rounding up so the last day reads "1 Day".
for (const timer of document.querySelectorAll(".countdown")) {
  const until = Date.parse(timer.dataset.until);
  let interval;
  const update = () => {
    const days = Math.ceil((until - Date.now()) / 86400000);
    if (days <= 0) {
      clearInterval(interval);
      timer.closest("li").querySelector("p").textContent = "Results Due";
      timer.remove();
      return;
    }
    timer.querySelector("b").textContent = days;
    timer.querySelector("span").textContent = days === 1 ? "Day" : "Days";
    timer.hidden = false;
  };
  interval = setInterval(update, 1000);
  update();
}

// Give each year its own disclosure while keeping the degree scale in one place.
const degreeGuide = document.getElementById("degree-guide");
for (const year of document.querySelectorAll(".degree-year")) {
  year.append(degreeGuide.content.cloneNode(true));
  const guide = year.querySelector("details");
  guide.addEventListener("toggle", () => {
    if (guide.open) guide.scrollIntoView({ block: "nearest" });
  });
}
