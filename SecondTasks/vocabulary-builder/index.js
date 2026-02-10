const dictionary = {
    happy: {
        meaning: "Feeling pleasure or contentment",
        synonyms: ["joyful", "cheerful", "pleased"],
        sentence: "She felt happy after completing her work."
    },
    brave: {
        meaning: "Ready to face danger or pain",
        synonyms: ["courageous", "fearless"],
        sentence: "The brave soldier protected his country."
    }
};

let currentWord = "";
let favorites = [];

function addWord() {
    const word = document.getElementById("wordInput").value.toLowerCase();

    if (!dictionary[word]) {
        alert("Word not found in demo dictionary!");
        return;
    }

    currentWord = word;
    const data = dictionary[word];

    document.getElementById("wordTitle").innerText = word;
    document.getElementById("meaning").innerText = data.meaning;
    document.getElementById("synonyms").innerText = data.synonyms.join(", ");
    document.getElementById("sentence").innerText = data.sentence;

    document.getElementById("wordCard").classList.remove("hidden");
    document.getElementById("quiz").classList.add("hidden");
}

function favoriteWord() {
    if (!favorites.includes(currentWord)) {
        favorites.push(currentWord);
        renderFavorites();
    }
}

function renderFavorites() {
    const ul = document.getElementById("favorites");
    ul.innerHTML = "";
    favorites.forEach(word => {
        const li = document.createElement("li");
        li.innerText = word;
        ul.appendChild(li);
    });
}

function startQuiz() {
    const sentence = dictionary[currentWord].sentence;
    const blankSentence = sentence.replace(currentWord, "_____");

    document.getElementById("quizQuestion").innerText = blankSentence;
    document.getElementById("quizAnswer").value = "";
    document.getElementById("quizResult").innerText = "";

    document.getElementById("quiz").classList.remove("hidden");
}

function checkAnswer() {
    const ans = document.getElementById("quizAnswer").value.toLowerCase();
    document.getElementById("quizResult").innerText =
        ans === currentWord ? "✅ Correct!" : "❌ Try again";
}
