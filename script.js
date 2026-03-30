const header = document.querySelector(".site-header");
const revealItems = document.querySelectorAll(".reveal");

const onScroll = () => {
  header.classList.toggle("is-sticky", window.scrollY > 40);
};

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("load", onScroll);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${(index % 6) * 70}ms`;
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -40px 0px",
  }
);

revealItems.forEach((item) => observer.observe(item));
