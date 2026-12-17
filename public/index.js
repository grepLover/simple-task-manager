const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskSubmitBtn = document.getElementById("task-submit-btn");
const taskList = document.getElementById("task-list");

// <li>
//   <span class="task-title">Test Sample title!</span>
//   <div class="task-actions">
//     <button>Complete</button>
//     <button>Edit</button>
//     <button>Remove</button>
//   </div>
// </li>
const PORT = 3000;

const createList = (id, title, completed, createdAt) => {
  const newList = document.createElement("li");
  newList.dataset.id = id;

  const taskTitle = document.createElement("span");

  const taskActions = document.createElement("div");
  const taskCompleteButton = document.createElement("button");
  const taskEditButton = document.createElement("button");
  const taskRemoveButton = document.createElement("button");

  taskTitle.classList.add("task-title");
  taskActions.classList.add("task-actions");

  taskCompleteButton.classList.add("btn", "incomplete-btn");
  taskEditButton.classList.add("btn", "btn-primary");
  taskRemoveButton.classList.add("btn", "btn-secondary");

  taskTitle.textContent = title;
  taskCompleteButton.textContent = "Complete";
  taskEditButton.textContent = "Edit";
  taskRemoveButton.textContent = "Remove";

  taskActions.append(taskCompleteButton, taskEditButton, taskRemoveButton);

  newList.append(taskTitle, taskActions);

  return newList;
};

taskForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = taskInput.value;
  try {
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: title }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error(data.error);
      return;
    }
    const newList = createList(
      data.id,
      data.title,
      data.completed,
      data.createdAt,
    );
    taskList.appendChild(newList);
  } catch (err) {
    console.error(`Error has occured: ${err}`);
  }
});

const loadTasks = async () => {
  const res = await fetch("/api/tasks", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const fetchListData = await res.json();

  if (!res.ok) {
    console.error(fetchListData.error);
    return;
  }

  taskList.replaceChildren();

  fetchListData.forEach((task) => {
    const newList = createList(
      task.id,
      task.title,
      task.completed,
      task.createdAt,
    );
    taskList.appendChild(newList);
  });
};
loadTasks();
