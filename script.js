const themeBtn = document.getElementById("theme-btn");
const card = document.querySelector(".card");
const skillsList = document.getElementById("skills-list"); // Select the UL once
const skills = ["HTML", "CSS", "JS", "React", "Node"];

themeBtn.onclick = function() {
    card.classList.toggle("dark-mode");
};

// The Logic
skills.forEach(function(item) {
    // 1. Create the <li> element
    const li = document.createElement("li");
    // 2. Set the text inside it
    li.textContent = item;
    // 3. Put it inside the <ul>
    skillsList.appendChild(li);
});