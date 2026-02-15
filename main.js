let reviewSlides = document.querySelectorAll(".review-slide");
let reviewIndex = 0;

function showReview(index){
  reviewSlides.forEach(slide => slide.classList.remove("active"));
  reviewSlides[index].classList.add("active");
}

document.getElementById("nextReview").onclick = function(){
  reviewIndex = (reviewIndex + 1) % reviewSlides.length;
  showReview(reviewIndex);
}

document.getElementById("prevReview").onclick = function(){
  reviewIndex = (reviewIndex - 1 + reviewSlides.length) % reviewSlides.length;
  showReview(reviewIndex);
}

// Auto Slide
setInterval(() => {
  reviewIndex = (reviewIndex + 1) % reviewSlides.length;
  showReview(reviewIndex);
}, 5000);




// Select all elements that need animation
const scrollElements = document.querySelectorAll('.app-container, .app-container img, .app-content h4, .app-content h2, .app-content p, .app-btn');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('active'); // Add animation class
            observer.unobserve(entry.target); // Animate only once
        }
    });
}, { threshold: 0.1 });

scrollElements.forEach(el => observer.observe(el));
