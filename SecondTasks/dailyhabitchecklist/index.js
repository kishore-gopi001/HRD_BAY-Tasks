const today = new Date().toISOString().split("T")[0];

let data = JSON.parse(localStorage.getItem("habits")) || {};
data[today] = data[today] || [];

const suggestions = {
    study: "reading",
    exercise: "meditation",
    reading: "note-taking",
    meditation: "journaling"
};

function addHabit() {
    const input = document.getElementById("habitInput");
    const habit = input.value.trim().toLowerCase();

    if (!habit) return;

    data[today].push({ name: habit, done: false });
    localStorage.setItem("habits", JSON.stringify(data));
    input.value = "";

    showSuggestion(habit);
    renderHabits();
}

function showSuggestion(habit) {
    const suggestion = suggestions[habit];
    document.getElementById("suggestion").innerText =
        suggestion ? `💡 Suggested habit: ${suggestion}` : "";
}

function toggleHabit(index) {
    data[today][index].done = !data[today][index].done;
    localStorage.setItem("habits", JSON.stringify(data));
    renderHabits();
}

function renderHabits() {
    const ul = document.getElementById("habitList");
    ul.innerHTML = "";

    data[today].forEach((habit, i) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span class="${habit.done ? 'done' : 'not-done'}">
                ${habit.name}
            </span>
            <button onclick="toggleHabit(${i})">
                ${habit.done ? "Undo" : "Done"}
            </button>
        `;
        ul.appendChild(li);
    });

    renderHistory();
}

function renderHistory() {
    const ul = document.getElementById("history");
    ul.innerHTML = "";

    const dates = Object.keys(data).slice(-5).reverse();

    dates.forEach(date => {
        const completed = data[date].filter(h => h.done).length;
        ul.innerHTML += `<li>${date} → ${completed}/${data[date].length} completed</li>`;
    });
}

renderHabits();
