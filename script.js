  const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const tasksList = document.getElementById("tasks");

addTaskBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if (!taskText) return;

    const li = document.createElement("li");
    li.textContent = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
        tasksList.removeChild(li);
    });

    li.appendChild(deleteBtn);
    tasksList.appendChild(li);
    taskInput.value = "";

    // Placeholder for AI suggestion (can integrate OpenAI API later)
    // Example: console.log("AI Suggestion: Prioritize this task");
});