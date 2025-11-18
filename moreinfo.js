
// const books = {
//   1: {
//     title: "The Great Gatsby",
//     author: "F. Scott Fitzgerald",
//     price: "$12.99",
//     description: "Classic novel set in the Jazz Age, exploring themes of wealth, love, and the American Dream.",
//     image: "./assests/Gatsby.jpg"
//   },
//   2: {
//     title: "1984",
//     author: "George Orwell",
//     price: "$9.99",
//     description: "A dystopian novel about a totalitarian regime that uses surveillance and control to oppress society.",
//     image: "./assests/1984.jpg"
//   },
//   3: {
//     title: "Atomic Habits",
//     author: "James Clear",
//     price: "$15.50",
//     description: "A guide to building good habits and breaking bad ones, with practical strategies for lasting change.",
//     image: "./assests/atomic.avif"
//   },
//   4: {
//     title: "Educated",
//     author: "Tara Westover",
//     price: "$14.75",
//     description: "A memoir about a woman who grows up in a strict and abusive household in rural Idaho but eventually escapes to learn about the wider world through education.",
//     image: "./assests/edu.jpg"
//   },
//   5: {
//     title: "Becoming",
//     author: "Michelle Obama",
//     price: "$16.00",
//     description: "An intimate, powerful, and inspiring memoir by the former First Lady of the United States.",
//     image: "./assests/become.jpg"
//   },
//   6: {
//     title: "The Silent Patient",
//     author: "Alex Michaelides",
//     price: "$13.25",
//     description: "A psychological thriller about a woman who stops speaking after committing a shocking act of violence.",
//     image: "./assests/pat.jpg"
//   },
//   7: {
//     title: "It Ends With Us",
//     author: "Colleen Hoover",
//     price: "$14.99",
//     description: "A romance novel that explores love, resilience, and the painful realities of domestic abuse.",
//     image: "./assests/ends with us.jpg"
//   },
//   8: {
//     title: "The Psychology of Money",
//     author: "Morgan Housel",
//     price: "$18.50",
//     description: "Timeless lessons on wealth, greed, and happiness, exploring how people think about money.",
//     image: "./assests/money.jpg"
//   }
// };

// moreinfo.js

// 1. Get book ID from URL
// 
const books = {
  "1": { title: "The Great Gatsby", 
         author: "F. Scott Fitzgerald",
         price: "$12.99", image: "./assests/Gatsby.jpg",
         description: "A classic novel set in the Jazz Age, The Great Gatsby tells the story of Jay Gatsby, a mysterious millionaire, and his obsession with the beautiful Daisy Buchanan. It explores themes of wealth, love, the American Dream, and the illusion of happiness. Fitzgerald’s lyrical prose paints a vivid portrait of 1920s high society and its moral decay." },
  "2": { title: "1984", 
         author: "George Orwell", 
         price: "$9.99", image: "./assests/1984.jpg",
         description: "1984 is a dystopian masterpiece depicting a totalitarian regime ruled by Big Brother. The story follows Winston Smith, a low-ranking member of the Party, who begins to question the oppressive government and seeks truth and freedom. Orwell’s vision warns of the dangers of surveillance, censorship, and the loss of individuality in a society dominated by propaganda." },
  "3": { title: "Atomic Habits", 
         author: "James Clear", 
         price: "$15.50",
         image: "./assests/atomic.avif",
         description: "A practical guide to transforming your life through small, consistent changes, Atomic Habits shows how tiny habits compound into remarkable results. James Clear offers strategies for breaking bad habits, building good ones, and designing an environment that encourages success. This book is ideal for anyone looking to improve productivity, health, and personal growth." },
  "4": { title: "Educated",
         author: "Tara Westover",
         price: "$14.75", 
         image: "./assests/edu.jpg",
         description: "In this compelling memoir, Tara Westover recounts her journey from growing up in a strict, survivalist family in rural Idaho with no formal schooling to earning a PhD from Cambridge University. Educated explores themes of family loyalty, self-discovery, and the transformative power of education, showing the struggle to reconcile her past with her future." },
  "5": { title: "Becoming",
         author: "Michelle Obama",
         price: "$16.00", 
         image: "./assests/become.jpg",
         description: "Becoming is the deeply personal memoir of the former First Lady of the United States. Michelle Obama shares her journey from growing up on the South Side of Chicago to becoming a lawyer, mother, and influential public figure. The book offers insight into her personal life, career, advocacy work, and lessons on resilience, leadership, and empowerment." },
  "6": { title: "The Silent Patient",
         author: "Alex Michaelides",
         price: "$13.25", 
         image: "./assests/pat.jpg",
         description: "A psychological thriller about Alicia Berenson, a famous painter who shoots her husband and then stops speaking. Theo Faber, a psychotherapist obsessed with uncovering the reason behind Alicia’s silence, takes on her case. The Silent Patient is a gripping story of secrets, suspense, and shocking twists that keeps readers on the edge of their seat until the final reveal." },
  "7": { title: "It Ends With Us",
         author: "Colleen Hoover",
         price: "$14.99", 
         image: "./assests/ends with us.jpg",
         description: "A poignant romance novel that explores love, domestic abuse, and difficult choices. Lily Bloom’s journey is one of resilience and self-discovery as she navigates a complicated relationship with Ryle Kincaid while confronting her past and family history. Hoover’s novel is emotionally charged, delivering a powerful message about the importance of breaking cycles of abuse." },
  "8": { title: "The Psychology of Money", 
         author: "Morgan Housel", 
         price: "$18.50",
         image: "./assests/money.jpg",
         description: "This insightful book explores how people think about money, wealth, and financial decision-making. Morgan Housel emphasizes behavioral psychology over formulas and teaches lessons about patience, risk, and long-term thinking. The book is filled with stories, practical advice, and reflections that help readers understand the hidden forces shaping financial success and failure." }
};

const params = new URLSearchParams(window.location.search);
const bookId = params.get('id');

const book = books[bookId];

if (book) {
  document.getElementById('book-image').src = book.image;
  document.getElementById('book-title').innerText = book.title;
  document.getElementById('book-author').innerText = `Author: ${book.author}`;
  document.getElementById('book-price').innerText = `Price: ${book.price}`;
  document.getElementById('book-description').innerText = book.description;
} else {
  document.getElementById('book-title').innerText = "Book not found";
  document.getElementById('book-image').style.display = "none";
  document.getElementById('book-author').innerText = "";
  document.getElementById('book-price').innerText = "";
  document.getElementById('book-description').innerText = "";
}


