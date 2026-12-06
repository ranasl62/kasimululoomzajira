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
