const pages = {
  home: {
    id: "homePage",
    title: "WELCOME, LOVER!",
    subtitle: "A little place for love, letters and fate.",
    message: "♥ Waiting for someone special... ♥"
  },

  world: {
    id: "worldPage",
    title: "WORLD SETTING",
    subtitle: "A world made for love and fate.",
    message: "♡ Welcome to our little world... ♡"
  },

  rules: {
    id: "rulesPage",
    title: "PROJECT RULES",
    subtitle: "Please read before joining.",
    message: "♥ Let's make this a lovely place! ♥"
  },

  characters: {
    id: "charactersPage",
    title: "CHARACTER LIST",
    subtitle: "Meet the people in our story.",
    message: "♡ Everyone has a story to tell... ♡"
  },

  events: {
    id: "eventsPage",
    title: "EVENTS",
    subtitle: "Something special is waiting for you.",
    message: "♥ Stay tuned for our next event! ♥"
  }
};

function openPage(pageName) {
  const selectedPage = pages[pageName];

  if (!selectedPage) {
    return;
  }

  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(selectedPage.id).classList.add("active");

  document.getElementById("pageTitle").textContent = selectedPage.title;

  document.getElementById("pageSubtitle").textContent = selectedPage.subtitle;

  document.getElementById("message").textContent = selectedPage.message;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}
