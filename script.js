
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert("Thanks for reaching out, Muwhip will contact you soon!");
  });
  
  
  const sections = document.querySelectorAll("section");
  
  const revealOnScroll = () => {
    const trigger = window.innerHeight * 0.85;
    sections.forEach(section => {
      const top = section.getBoundingClientRect().top;
      if (top < trigger) {
        section.classList.add("reveal");
      }
    });
  };
  
  window.addEventListener("scroll", revealOnScroll);
  window.addEventListener("load", revealOnScroll);
  