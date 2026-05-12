const themeBtn = document.getElementById("theme-btn");
const card = document.querySelector(".card");
const skillsList = document.getElementById("skills-list");
const searchBar = document.getElementById("search-bar"); // Make sure your HTML has this ID!

const skills = ["HTML", "CSS", "JS", "React", "Node", "TypeScript", "AI Prompting"];

// --- FUNCTION: Renders the list to the screen ---
function renderSkills(skillsToDisplay) {
    // 1. Clear the list first so we don't just keep adding to the bottom
    skillsList.innerHTML = "";

    // 2. Loop through whichever array is passed in
    skillsToDisplay.forEach(function(item) {
        const li = document.createElement("li");
        li.textContent = item;
        skillsList.appendChild(li);
    });
}

// --- INITIAL LOAD ---
// Run the function once with ALL skills when the page first opens
renderSkills(skills);

// --- SEARCH LOGIC ---
searchBar.addEventListener("input", (e) => {
    const userInput = e.target.value.toLowerCase(); // What did the user type?

    // Filter the original skills array
    const filteredSkills = skills.filter((skill) => {
        return skill.toLowerCase().includes(userInput);
    });

    // Re-render the list with ONLY the filtered skills
    renderSkills(filteredSkills);
});

// --- THEME TOGGLE (Keep your existing logic) ---
themeBtn.onclick = function() {
    card.classList.toggle("dark-mode");
};