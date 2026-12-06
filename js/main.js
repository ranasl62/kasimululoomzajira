const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
const donationPopup = document.getElementById("donationPopup");
const donationClose = donationPopup?.querySelector(".donation-close");

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

function openDonation() {
  if (!donationPopup) return;
  donationPopup.hidden = false;
  donationPopup.classList.add("is-open");
}

function closeDonation() {
  if (!donationPopup) return;
  donationPopup.classList.remove("is-open");
  donationPopup.hidden = true;
}

setTimeout(openDonation, 10000);

donationClose?.addEventListener("click", closeDonation);

donationPopup?.addEventListener("click", (event) => {
  if (event.target === donationPopup) closeDonation();
});

donationPopup?.querySelector('a[href="#donation"]')?.addEventListener("click", closeDonation);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeDonation();
});

async function copyText(value) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const input = document.createElement("textarea");
  input.value = value;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  input.select();
  document.execCommand("copy");
  input.remove();
}

document.querySelectorAll(".copy-btn").forEach((button) => {
  button.addEventListener("click", async () => {
    const value = button.getAttribute("data-copy");
    if (!value) return;

    try {
      await copyText(value);
      button.classList.add("is-copied");
      const previous = button.getAttribute("aria-label");
      button.setAttribute("aria-label", "Copied");
      button.setAttribute("title", "Copied");
      window.setTimeout(() => {
        button.classList.remove("is-copied");
        if (previous) button.setAttribute("aria-label", previous);
        button.setAttribute("title", "Copy");
      }, 1500);
    } catch (_) {
      button.setAttribute("title", "Copy failed");
    }
  });
});
