document.addEventListener("DOMContentLoaded", () => {
 const track = document.getElementById("projectTrack");
 if (!track) return;

 const slides = document.querySelectorAll(".infinite-slide");
 let currentIndex = 0;
 const slideCount = slides.length;

 function moveNext() {
 currentIndex++;
 
 // If we reach the end, instantly reset to 0
 if (currentIndex >= slideCount) {
 currentIndex = 0;
 // Temporarily remove transition for instant snap back
 track.style.transition = "none"; 
 track.style.transform = `translateX(0%)`;
 
 // Force the browser to register the snap before turning transition back on
 setTimeout(() => {
 track.style.transition = "transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)";
 currentIndex = 1; // Move to the second slide
 track.style.transform = `translateX(-${currentIndex * 100}%)`;
 }, 50);
 return;
 }

 // Normal slide
 track.style.transform = `translateX(-${currentIndex * 100}%)`;
 }

 // Set the "forever loop" interval (3000 = 3 seconds)
 setInterval(moveNext, 3000);
});