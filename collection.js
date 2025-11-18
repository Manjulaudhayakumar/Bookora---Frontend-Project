// Sample data (you can later fetch this from a JSON or API)
const books = {
  fiction: [
    { title: "The Great Gatsby", img: "./assests/Gatsby.jpg" },
    { title: "To Kill a Mockingbird", img: "assests/mocking.jpeg" },
    { title: "1984", img: "assests/1984.jpg" },
    { title: "The Catcher in the Rye", img: "assests/catcher.jpeg" },
    { title: "Brave New World", img: "assests/brave.jpg" },
    { title: "Jane Eyre", img: "assests/jane.jpeg" },
    { title: "Wuthering Heights", img: "assests/heights.jpg" },
    { title: "The Alchemist", img: "assests/alchemist.jpg" },
    { title: "Little Women", img: "assests/women.jpg" },
    { title: "The Picture of Dorian Gray", img: "assests/gray.jpg" }
  ],

  scifi: [
    { title: "Dune", img: "assests/dune.jpg" },
    { title: "Foundation", img: "assests/foundation.jpg" },
    { title: "Neuromancer", img: "assests/neuromancer.webp" },
    { title: "Snow Crash", img: "assests/snowcrash.jpeg" },
    { title: "Ender's Game", img: "assests/endersgame.jpg" },
    { title: "Hyperion", img: "assests/hyperion.jpg" },
    { title: "The Martian", img: "assests/martian.jpg" },
    { title: "Ready Player One", img: "assests/readyplayerone.jpeg" },
    { title: "The Left Hand of Darkness", img: "assests/left.jpg" },
    { title: "Altered Carbon", img: "assests/alteredcarbon.webp" }
  ],

  romance: [
    { title: "Pride and Prejudice", img: "assests/pride.webp" },
    { title: "Me Before You", img: "assests/mebeforeyou.jpg" },
    { title: "The Notebook", img: "assests/notebook.jpg" },
    { title: "Outlander", img: "assests/outlander.jpg" },
    { title: "Twilight", img: "assests/twilight.jpeg" },
  ],

  history: [
    { title: "Sapiens", img: "assests/sapiens.jpeg" },
    { title: "Guns, Germs, and Steel", img: "assests/guns.jpg" },
    { title: "The Silk Roads", img: "assests/silk.jpg" },
    { title: "The Wright Brothers", img: "assests/wright.jpg" },
    { title: "The Immortal Life of Henrietta Lacks", img: "assests/immortal.jpg" },
    { title: "1776", img: "assests/1776.jpeg" },
    { title: "Team of Rivals", img: "assests/teamofrivals.jpg" },
    { title: "The Diary of Samuel Pepys", img: "assests/samuel.jpg" },
    { title: "The Rise and Fall of the Third Reich", img: "assests/reich.jpg" },
    { title: "SPQR: A History of Ancient Rome", img: "assests/spqr.jpeg" }
  ],

  selfhelp: [
    { title: "Atomic Habits", img: "assests/atomic.avif" },
    { title: "The 7 Habits of Highly Effective People", img: "assests/habits.jpeg" },
    { title: "Deep Work", img: "assests/deepwork.jpg" },
    { title: "Think and Grow Rich", img: "assests/think.jpg" },
    { title: "How to Win Friends and Influence People", img: "assests/win.jpg" },
    { title: "The Power of Now", img: "assests/power.jpeg" },
    { title: "Can’t Hurt Me", img: "assests/canthurtme.png" },
    { title: "Mindset: The New Psychology of Success", img: "assests/mindset.jpg" }
  ],

  mystery: [
    { title: "The Silent Patient", img: "assests/pat.jpg" },
    { title: "Big Little Lies", img: "assests/lies.jpg" },
    { title: "In the Woods", img: "assests/woods.jpg" },
    { title: "The Da Vinci Code", img: "assests/vinci.jpg" },
    { title: "And Then There Were None", img: "assests/none.jpeg" },
    { title: "Sharp Objects", img: "assests/sharp.jpeg" },
    { title: "Before I Go to Sleep", img: "assests/sleep.jpeg" },
    { title: "The Woman in the Window", img: "assests/window.jpeg" }
  ],

  fantasy: [
    { title: "Harry Potter and the Sorcerer’s Stone", img: "assests/harry.jpg" },
    { title: "The Hobbit", img: "assests/hobbit.jpg" },
    { title: "A Game of Thrones", img: "assests/thrones.jpeg" },
    { title: "The Name of the Wind", img: "assests/wind.jpeg" },
    { title: "Mistborn: The Final Empire", img: "assests/empire.jpeg" },
    { title: "The Way of Kings", img: "assests/kings.jpeg" },
    { title: "American Gods", img: "assests/gods.jpeg" },
    { title: "The Lion, the Witch and the Wardrobe", img: "assests/lion.jpeg" },
    { title: "The Priory of the Orange Tree", img: "assests/orange.jpg" },
    { title: "Eragon", img: "assests/eragon.jpeg" }
  ],

  biography: [
    { title: "Long Walk to Freedom - Nelson Mandela", img: "assests/walk.jpg" },
    { title: "Steve Jobs by Walter Isaacson", img: "assests/steve.jpeg" },
    { title: "Educated by Tara Westover", img: "assests/edu.jpg" },
    { title: "Becoming by Michelle Obama", img: "assests/become.jpg" },
    { title: "Elon Musk by Ashlee Vance", img: "assests/elon.webp" },
    { title: "Alexander Hamilton by Ron Chernow", img: "assests/alex.jpeg" },
    { title: "Churchill: Walking with Destiny", img: "assests/destiny.jpeg" },
    { title: "Benjamin Franklin by Walter Isaacson", img: "assests/benjamin.jpeg" },
    { title: "The Story of My Experiments with Truth - Gandhi", img: "assests/truth.jpeg" }
  ]
};

// Selectors
const categoryButtons = document.querySelectorAll(".category-card");
const bookSection = document.getElementById("book-section");

// Load books by category
function loadBooks(category) {
  bookSection.innerHTML = ""; // clear old books
  if (books[category]) {
    books[category].forEach(book => {
      let bookCard = document.createElement("div");
      bookCard.classList.add("book-card");
      bookCard.innerHTML = `
        <img src="${book.img}" alt="${book.title}">
        <h3>${book.title}</h3>
      `;
      bookSection.appendChild(bookCard);
    });
  } else {
    bookSection.innerHTML = "<p>No books available in this category.</p>";
  }
}

// Add click events
categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;
    loadBooks(category);
  });
});
