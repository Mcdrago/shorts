const words = [
  "Junior Accountant",
  "ACCA Student",
  "Xero Specialist",
  "Freelance Video Editor"
];

let i = 0;
let j = 0;
let deleting = false;

function type() {
  let word = words[i];

  if (!deleting) j++;
  else j--;

  document.querySelector(".typing").textContent = word.substring(0, j);

  if (!deleting && j === word.length) {
    deleting = true;
    setTimeout(type, 1000);
    return;
  }

  if (deleting && j === 0) {
    deleting = false;
    i = (i + 1) % words.length;
  }

  setTimeout(type, deleting ? 60 : 100);
}

type();

/* scroll */
window.addEventListener("scroll", () => {
  document.querySelectorAll(".reveal").forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
});
