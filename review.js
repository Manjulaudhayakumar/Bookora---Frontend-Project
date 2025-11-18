const reviewForm = document.getElementById("review-form");
const reviewsContainer = document.getElementById("reviews-container");

reviewForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const text = document.getElementById("review").value;
  const rating = document.getElementById("rating").value;

  // Create new review card
  const newCard = document.createElement("div");
  newCard.classList.add("review-card");
  newCard.innerHTML = `
    <p class="review-text">${text}</p>
    <h4 class="reviewer-name">- ${name}</h4>
    <div class="rating">${"⭐".repeat(rating)}</div>
  `;

  // Add to top
  reviewsContainer.prepend(newCard);

  // Reset form
  reviewForm.reset();
  alert("Thank you for your review!");
});

