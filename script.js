// CHARACTER PAGE INTERACTION — click a tab to reveal a different part of Wolly's profile.
const tabContent = document.getElementById("tab-content");
const tabButtons = document.querySelectorAll(".tab");

const characterInfo = {
  traits: {
    title: "Curious by nature",
    text: "Wolly is optimistic, resourceful and almost physically incapable of leaving a mysterious button unpressed."
  },
  skills: {
    title: "A puzzle-solving survivor",
    text: "He notices tiny details, thinks on his feet and can improvise a solution with whatever happens to be lying around."
  },
  weakness: {
    title: "Spectacularly unlucky",
    text: "If there is a trap in a room, Wolly will find it. If there are two traps, he will somehow activate both."
  }
};

function selectCharacterTab(button) {
  const selectedTab = button.dataset.tab;
  const selectedInfo = characterInfo[selectedTab];

  // Ignore an unknown tab key rather than allowing an undefined value to break the page.
  if (!selectedInfo || !tabContent) return;

  tabButtons.forEach((tab) => {
    const isSelected = tab === button;
    tab.classList.toggle("active", isSelected);
    tab.setAttribute("aria-selected", String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
  });

  // Build the content with DOM methods instead of inserting HTML strings.
  const heading = document.createElement("h3");
  heading.textContent = selectedInfo.title;
  tabContent.replaceChildren(heading, document.createTextNode(selectedInfo.text));
  tabContent.setAttribute("aria-labelledby", button.id);
}

tabButtons.forEach((button, index) => {
  button.addEventListener("click", () => selectCharacterTab(button));

  // Allow keyboard users to move between tabs with the arrow keys, Home and End.
  button.addEventListener("keydown", (event) => {
    let nextIndex = index;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % tabButtons.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabButtons.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextButton = tabButtons[nextIndex];
    nextButton.focus();
    selectCharacterTab(nextButton);
  });
});

// FORM LOGIC — variables, data types, validation, switch/case and if/else.
const missionForm = document.getElementById("mission-form");
const feedback = document.getElementById("feedback");

function showFeedback(message, isError = false) {
  if (!feedback) return;
  feedback.textContent = message;
  feedback.classList.toggle("error", isError);
  feedback.style.display = "block";
}

if (missionForm) {
  missionForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // STRING variables: text entered or selected by the visitor.
    const visitorName = document.getElementById("visitorName").value.trim();
    const visitorEmail = document.getElementById("visitorEmail").value.trim();
    const destination = document.getElementById("destination").value;
    const puzzle = document.getElementById("puzzle").value;

    // NUMBER variable: convert the input text into a number for comparisons.
    const dangerInput = document.getElementById("danger").value.trim();
    const dangerLevel = Number(dangerInput);

    // BOOLEAN variable: checkbox is either true or false.
    const hasLuckyCharm = document.getElementById("luckyCharm").checked;

    // IF / ELSE validation: stop the form if required information is missing or invalid.
    if (visitorName === "") {
      showFeedback("Please enter your name before sending Wolly on an adventure.", true);
      document.getElementById("visitorName").focus();
      return;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(visitorEmail)) {
      showFeedback("Please enter a valid email address, such as you@example.com.", true);
      document.getElementById("visitorEmail").focus();
      return;
    } else if (destination === "") {
      showFeedback("Choose a destination for Wolly first.", true);
      document.getElementById("destination").focus();
      return;
    } else if (
      dangerInput === "" ||
      !Number.isInteger(dangerLevel) ||
      dangerLevel < 1 ||
      dangerLevel > 10
    ) {
      showFeedback("Danger level must be a whole number between 1 and 10.", true);
      document.getElementById("danger").focus();
      return;
    }

    // SWITCH / CASE: each destination creates a different story detail.
    let destinationMessage = "";
    switch (destination) {
      case "jungle":
        destinationMessage = "the Lost Jungle, where the trees are hiding more than just birds";
        break;
      case "desert":
        destinationMessage = "the Whispering Desert, where the sand seems to move by itself";
        break;
      case "ice":
        destinationMessage = "the Frozen Labyrinth, where every wrong turn makes the ice crack";
        break;
      case "temple":
        destinationMessage = "the Sunken Temple, where the floor is definitely not as solid as it looks";
        break;
      default:
        destinationMessage = "somewhere suspiciously quiet";
    }

    // IF / ELSE: danger level changes the mission warning.
    let dangerMessage = "";
    if (dangerLevel <= 3) {
      dangerMessage = "It sounds almost manageable. Almost.";
    } else if (dangerLevel <= 7) {
      dangerMessage = "Expect hidden switches, narrow escapes and at least one unpleasant surprise.";
    } else {
      dangerMessage = "This is a terrible idea. Wolly has already stepped on the pressure plate.";
    }

    // SWITCH / CASE: the selected puzzle changes the challenge description.
    let puzzleMessage = "";
    switch (puzzle) {
      case "riddle":
        puzzleMessage = "An ancient riddle blocks the exit.";
        break;
      case "mechanism":
        puzzleMessage = "A huge mechanical lock is counting down.";
        break;
      case "pattern":
        puzzleMessage = "A strange pattern must be decoded before the walls close in.";
        break;
      case "escape":
        puzzleMessage = "A timed escape challenge has begun. Wolly is already running.";
        break;
      default:
        puzzleMessage = "A mysterious challenge awaits.";
    }

    let charmMessage = "";
    if (hasLuckyCharm) {
      charmMessage = " His lucky charm is packed. It will probably make things worse.";
    } else {
      charmMessage = " He is travelling light — and relying on actual problem-solving for once.";
    }

    const missionMessage = `MISSION ACCEPTED, ${visitorName.toUpperCase()}! Wolly is heading to ${destinationMessage}. ${puzzleMessage} ${dangerMessage}${charmMessage} (Mission danger: ${dangerLevel}/10.)`;
    showFeedback(missionMessage);
  });
}

// Subtle reveal-on-scroll effect. The CSS also keeps content visible for reduced-motion users.
const revealItems = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}
