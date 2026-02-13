let selectedRating = 0;

// Star rating
document.querySelectorAll(".stars i").forEach(star => {
    star.addEventListener("click", () => {
        selectedRating = star.getAttribute("data-value");
        document.querySelectorAll(".stars i").forEach(s => s.classList.remove("active"));
        for (let i = 0; i < selectedRating; i++) {
            document.querySelectorAll(".stars i")[i].classList.add("active");
        }
    });
});

// Character counter
const message = document.getElementById("message");
const charCount = document.getElementById("charCount");

message.addEventListener("input", () => {
    charCount.innerText = message.value.length;
});

// Form validation
document.getElementById("feedbackForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;
    document.querySelectorAll(".error").forEach(err => err.innerText = "");

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let dept = document.getElementById("department").value.trim();

    if (name === "") {
        document.getElementById("nameError").innerText = "Name required";
        isValid = false;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        document.getElementById("emailError").innerText = "Invalid email";
        isValid = false;
    }

    if (dept === "") {
        document.getElementById("deptError").innerText = "Department required";
        isValid = false;
    }

    if (selectedRating == 0) {
        document.getElementById("ratingError").innerText = "Please select rating";
        isValid = false;
    }

    let checks = document.querySelectorAll('.checkbox-group input:checked');
    if (checks.length === 0) {
        document.getElementById("likeError").innerText = "Select at least one option";
        isValid = false;
    }

    if (isValid) {
        document.getElementById("feedbackForm").style.display = "none";
        document.getElementById("successMessage").style.display = "block";
    }
});

// Suggestions / Issues (simple todo list)
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addTaskBtn = document.getElementById("addTask");

addTaskBtn.addEventListener("click", () => {
    let taskText = taskInput.value.trim();

    if (taskText === "") return;

    let li = document.createElement("li");
    li.innerHTML = `
        <span>${taskText}</span>
        <button onclick="this.parentElement.remove()">X</button>
    `;

    taskList.appendChild(li);
    taskInput.value = "";
});
