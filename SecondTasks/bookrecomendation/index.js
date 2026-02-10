const books = [
    { title: "Atomic Habits", tags: ["self improvement", "habits", "productivity"] },
    { title: "The Alchemist", tags: ["inspiration", "fiction", "life"] },
    { title: "Clean Code", tags: ["programming", "software", "coding"] },
    { title: "Deep Work", tags: ["focus", "productivity", "self improvement"] },
    { title: "Rich Dad Poor Dad", tags: ["finance", "money", "business"] }
];

let saved = JSON.parse(localStorage.getItem("savedBooks")) || [];

function recommendBooks() {
    const input = document.getElementById("userInput").value.toLowerCase();
    const list = document.getElementById("recommendations");
    list.innerHTML = "";

    if (!input) {
        alert("Please describe what kind of book you want");
        return;
    }

    const matches = books.filter(book =>
        book.tags.some(tag => input.includes(tag))
    );

    if (matches.length === 0) {
        list.innerHTML = "<li>No recommendations found</li>";
        return;
    }

    matches.forEach(book => {
        const li = document.createElement("li");
        li.innerHTML = `
            <b>${book.title}</b>
            <button onclick="saveBook('${book.title}', 'Interested')">⭐ Interested</button>
            <button onclick="saveBook('${book.title}', 'Not Interested')">❌ Not Interested</button>
        `;
        list.appendChild(li);
    });
}

function saveBook(title, status) {
    saved.push({ title, status });
    localStorage.setItem("savedBooks", JSON.stringify(saved));
    renderSavedBooks();
}

function renderSavedBooks() {
    const ul = document.getElementById("savedBooks");
    ul.innerHTML = "";

    saved.forEach(book => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${book.title} -
            <span class="${book.status === 'Interested' ? 'interested' : 'not-interested'}">
                ${book.status}
            </span>
        `;
        ul.appendChild(li);
    });
}

// Load saved books on refresh
renderSavedBooks();
