const questions = {
    js: [
        "Explain event delegation in JavaScript.",
        "Difference between let, var, and const.",
        "What is closure? Give an example.",
        "Explain async/await internally.",
        "What is the event loop?"
    ],
    html: [
        "What are semantic HTML elements?",
        "Difference between div and span.",
        "Explain accessibility in HTML.",
        "What is the purpose of meta tags?"
    ],
    css: [
        "Difference between display: none and visibility: hidden.",
        "Explain flexbox vs grid.",
        "What is specificity?",
        "What are pseudo-elements?"
    ],
    dsa: [
        "Explain time and space complexity.",
        "Difference between stack and queue.",
        "Explain binary search.",
        "What is a hash map?"
    ],
    hr: [
        "Tell me about yourself.",
        "What are your strengths and weaknesses?",
        "Why should we hire you?",
        "Where do you see yourself in 5 years?"
    ]
};

function generateQuestion() {
    const category = document.getElementById("category").value;
    const list = questions[category];
    const randomIndex = Math.floor(Math.random() * list.length);
    document.getElementById("question").innerText = list[randomIndex];
}
