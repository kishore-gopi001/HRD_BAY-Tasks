let stories = JSON.parse(localStorage.getItem("stories")) || [];
let currentStory = "";
let isFavorite = false;

const templates = [
    (a, b, c) => `Once upon a time, a ${a} decided to ${b} while searching for a mysterious ${c}.`,
    (a, b, c) => `In a distant land, ${a} and ${b} discovered that ${c} could change their destiny.`,
    (a, b, c) => `Everyone laughed when ${a} tried to ${b}, but the ${c} proved them wrong.`,
    (a, b, c) => `The world was peaceful until ${a} met ${b}, and everything revolved around ${c}.`
];

function generateStory() {
    const w1 = document.getElementById("word1").value.trim();
    const w2 = document.getElementById("word2").value.trim();
    const w3 = document.getElementById("word3").value.trim();

    if (!w1 || !w2 || !w3) {
        alert("Please enter all three words!");
        return;
    }

    const template = templates[Math.floor(Math.random() * templates.length)];
    currentStory = template(w1, w2, w3);
    isFavorite = false;

    document.getElementById("storyText").innerText = currentStory;
    document.getElementById("storyBox").classList.remove("hidden");
}

function saveStory() {
    stories.push({ text: currentStory, favorite: isFavorite });
    localStorage.setItem("stories", JSON.stringify(stories));
    renderStories();
}

function toggleFavorite() {
    isFavorite = !isFavorite;
    alert(isFavorite ? "⭐ Marked as favorite" : "❌ Removed from favorite");
}

function renderStories() {
    const ul = document.getElementById("storyList");
    ul.innerHTML = "";

    stories.forEach((story, index) => {
        const li = document.createElement("li");
        li.innerText = story.text;
        if (story.favorite) li.classList.add("favorite");

        li.onclick = () => {
            stories[index].favorite = !stories[index].favorite;
            localStorage.setItem("stories", JSON.stringify(stories));
            renderStories();
        };

        ul.appendChild(li);
    });
}

// Load saved stories on refresh
renderStories();
