/*
  script.js: the small bits of behavior on the page.
  The site works without this file; it only adds a few niceties:
    1. Puts the current year in the footer
    2. Highlights the nav link for the section you're reading
    3. Fades project cards in as they scroll into view
    4. Makes the "Copy" button copy the email address
*/

// Tell the CSS that JavaScript is running, so it can use the fade-in styles.
document.documentElement.classList.add("js");

// ---------- 1. Current year in the footer ----------
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ---------- 2. Highlight the nav link for the current section ----------
// An IntersectionObserver tells us when an element enters or leaves the screen.
const navLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("main section[id]");

const sectionWatcher = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach((link) => {
        // A link is "active" when its href (like "#about") matches the visible section.
        link.classList.toggle("active", link.getAttribute("href") === "#" + id);
      });
    });
  },
  // Count a section as "current" when it crosses a line ~40% down the screen.
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((section) => sectionWatcher.observe(section));

// ---------- 3. Fade cards in as they appear ----------
const revealItems = document.querySelectorAll(".reveal");

const revealWatcher = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealWatcher.unobserve(entry.target); // only animate once
      }
    });
  },
  { threshold: 0.12 }
);

revealItems.forEach((item) => revealWatcher.observe(item));

// ---------- 4. Copy the email address ----------
document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", async () => {
    const text = button.dataset.copy; // comes from data-copy="..." in the HTML
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied";
    } catch (error) {
      // Some browsers block the clipboard; fall back to telling the user.
      button.textContent = "Press Ctrl/Cmd+C";
    }
    // Put the label back after two seconds.
    setTimeout(() => {
      button.textContent = "Copy";
    }, 2000);
  });
});
