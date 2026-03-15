const header = document.querySelector(".site-header");

const onScroll = () => {
  if (window.scrollY > 40) {
    header.classList.add("is-sticky");
  } else {
    header.classList.remove("is-sticky");
  }
};

window.addEventListener("scroll", onScroll);
window.addEventListener("load", onScroll);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
