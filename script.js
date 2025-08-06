// Greet the visitor when they open the page
window.onload = function () {
  alert("Welcome to the Virtual Museum of Ancient Egypt! 🏺");
}
// Fun facts to display
const egyptFacts = [
  "The Great Pyramid of Giza is the oldest of the Seven Wonders of the Ancient World.",
  "Ancient Egyptians worshipped over 2,000 deities!",
  "Cleopatra VII was the last active pharaoh of Egypt.",
  "Hieroglyphics were a formal writing system used in temples and tombs.",
  "Cats were considered sacred and kept as pets.",
  "The Nile River was central to life in Ancient Egypt."
];

// Optional: Call this from a button in your HTML
function showRandomFact() {
  const fact = egyptFacts[Math.floor(Math.random() * egyptFacts.length)];
  alert("Did you know? 🤔\n\n" + fact);
}
// Pharaoh Toggle Functionality
document.addEventListener('DOMContentLoaded', function () {
  const pharaohCards = document.querySelectorAll('.pharaoh-card');

  pharaohCards.forEach(card => {
    card.addEventListener('click', function () {
      const moreInfo = this.querySelector('.extra-info');

      if (moreInfo) {
        moreInfo.style.display = moreInfo.style.display === 'none' ? 'block' : 'none';

        // Optional: Voice Narration (Tour Guide style)
        const text = moreInfo.innerText;
        const speech = new SpeechSynthesisUtterance(text);
        window.speechSynthesis.speak(speech);
      }

      // Simple visual effect
      this.classList.toggle('highlighted');
    });
  });
});
function revealInfo(btn) {
  const card = btn.parentElement;
  const infoDiv = card.querySelector('.info');

  if (infoDiv) {
    const isHidden = infoDiv.style.display === 'none' || !infoDiv.style.display;
    infoDiv.style.display = isHidden ? 'block' : 'none';
    card.classList.toggle('glow', isHidden);
  }
}


const templeDoors = document.querySelectorAll('.temple-door');

templeDoors.forEach(door => {
  door.addEventListener('click', () => {
    
    // Toggle the "clicked" class to show or hide the info
    door.classList.toggle('door-open');
  });
});

