import "./style.css";

document.querySelector("#app").innerHTML = `

<div class="container">

    <header>
        <h1>Weather & Study Planner</h1>
        <p>Check the weather and organize your daily studies.</p>
    </header>


    <!-- WEATHER SECTION -->

    <section>

        <h2>Weather Dashboard</h2>

        <label for="city">Select City:</label>

        <select id="city">
            <option value="guntur">Guntur</option>
            <option value="hyderabad">Hyderabad</option>
        </select>

        <button id="retryBtn" type="button">
            Retry
        </button>

        <p id="weatherStatus"
           role="status"
           aria-live="polite"></p>

        <div id="weatherResult"
             class="weather-card"
             aria-live="polite"
             hidden>
        </div>

    </section>


    <!-- TASK SECTION -->

    <section>

        <h2>My Study Tasks</h2>

        <form id="taskForm">

            <label for="taskInput">Enter a task:</label>

            <input
                type="text"
                id="taskInput"
                placeholder="Example: Complete Java assignment"
                required
            >

            <button type="submit">
                Add Task
            </button>

        </form>

        <p id="taskMessage"
           role="status"
           aria-live="polite"></p>


        <!-- TASK FILTERS -->

        <div class="task-controls">

            <button class="filter-btn active"
                    data-filter="all">
                All
            </button>

            <button class="filter-btn"
                    data-filter="open">
                Open
            </button>

            <button class="filter-btn"
                    data-filter="completed">
                Completed
            </button>

        </div>


        <!-- TASK LIST -->

        <div id="taskList"></div>

    </section>


    <footer>
        Weather data is simulated using local JSON fixtures.
    </footer>

</div>

`;

const citySelect = document.getElementById("city");

const weatherStatus = document.getElementById("weatherStatus");

const weatherResult = document.getElementById("weatherResult");

const retryBtn = document.getElementById("retryBtn");

let currentWeatherPath = "/weather/guntur.json";

// FUNCTION TO LOAD WEATHER

async function loadWeather(path) {
  currentWeatherPath = path;

  // Hide previous weather information

  weatherResult.hidden = true;

  // Display loading message

  weatherStatus.textContent = "Loading weather...";
  weatherStatus.className = "loading";

  try {
    // Small delay so loading state is visible

    await new Promise((resolve) => setTimeout(resolve, 300));

    const response = await fetch(path);

    // Check whether the file exists

    if (!response.ok) {
      throw new Error("Weather file not found");
    }

    // Convert response into JSON

    const data = await response.json();

    // Check required fixture information

    if (
      typeof data.city !== "string" ||
      typeof data.temperature !== "number" ||
      typeof data.condition !== "string" ||
      typeof data.humidity !== "number" ||
      typeof data.windSpeed !== "number"
    ) {
      throw new Error("Invalid weather data");
    }

    // Display weather information

    displayWeather(data);

    weatherStatus.textContent = "Weather loaded successfully!";
    weatherStatus.className = "status";
  } catch (error) {
    weatherResult.hidden = true;

    weatherStatus.textContent = "Unable to load weather. " + error.message;

    weatherStatus.className = "error";
  }
}

// DISPLAY WEATHER FUNCTION

function displayWeather(data) {
  weatherResult.replaceChildren();

  const title = document.createElement("h3");
  title.textContent = data.city;

  const temperature = document.createElement("p");
  temperature.className = "temperature";
  temperature.textContent = data.temperature + "°C";

  const condition = document.createElement("p");
  condition.textContent = data.condition;

  const description = document.createElement("p");
  description.textContent = data.description || "";

  const details = document.createElement("div");
  details.className = "weather-details";

  const humidity = document.createElement("div");
  humidity.textContent = "Humidity: " + data.humidity + "%";

  const wind = document.createElement("div");
  wind.textContent = "Wind Speed: " + data.windSpeed + " km/h";

  details.append(humidity, wind);

  weatherResult.append(title, temperature, condition, description, details);

  weatherResult.hidden = false;
}

// CITY SELECTION

citySelect.addEventListener("change", function () {
  const city = citySelect.value;

  currentWeatherPath = `/weather/${city}.json`;

  loadWeather(currentWeatherPath);
});

// RETRY BUTTON

retryBtn.addEventListener("click", function () {
  loadWeather(currentWeatherPath);
});

// Load initial city

loadWeather("/weather/guntur.json");

// Expose a fixture loader for manual testing in browser console

window.loadWeatherFixture = loadWeather;

const STORAGE_KEY = "studyTasks";

let tasks = [];

// LOAD TASKS FROM LOCAL STORAGE

function loadTasks() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData === null) {
      return [];
    }

    const parsedData = JSON.parse(savedData);

    // Make sure the stored data is an array

    if (!Array.isArray(parsedData)) {
      throw new Error("Invalid task storage");
    }

    // Check the structure of each task

    return parsedData.filter((task) => {
      return (
        task &&
        typeof task.id === "string" &&
        typeof task.name === "string" &&
        typeof task.completed === "boolean"
      );
    });
  } catch (error) {
    console.error("Unable to read saved tasks:", error);

    return [];
  }
}

// SAVE TASKS

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Unable to save tasks:", error);

    document.getElementById("taskMessage").textContent =
      "Tasks cannot be saved. They are available temporarily.";
  }
}

// INITIALIZE TASKS

tasks = loadTasks();

const taskForm = document.getElementById("taskForm");

const taskInput = document.getElementById("taskInput");

const taskMessage = document.getElementById("taskMessage");

// ADD TASK

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskName = taskInput.value.trim();

  // Reject blank input

  if (taskName === "") {
    taskMessage.textContent = "Please enter a valid task.";

    return;
  }

  // Generate unique ID

  const newTask = {
    id: crypto.randomUUID(),

    name: taskName,

    completed: false,
  };

  // Add task to array

  tasks.push(newTask);

  // Save updated array

  saveTasks();

  // Clear input

  taskInput.value = "";

  taskMessage.textContent = "Task added successfully!";

  // Refresh task display

  renderTasks();
});

function filterTasks(taskArray, filter) {
  if (filter === "open") {
    return taskArray.filter((task) => task.completed === false);
  } else if (filter === "completed") {
    return taskArray.filter((task) => task.completed === true);
  }

  return taskArray.filter((task) => true);
}

const taskList = document.getElementById("taskList");

let currentFilter = "all";

// DISPLAY TASKS

function renderTasks() {
  // Get filtered tasks

  const filteredTasks = filterTasks(tasks, currentFilter);

  // Clear old task elements

  taskList.replaceChildren();

  if (filteredTasks.length === 0) {
    const message = document.createElement("p");

    message.textContent = "No tasks found.";

    taskList.appendChild(message);

    return;
  }

  filteredTasks.forEach((task) => {
    const taskItem = document.createElement("div");

    taskItem.className = "task-item";

    if (task.completed) {
      taskItem.classList.add("completed");
    }

    // Task name

    const name = document.createElement("span");

    name.textContent = task.name;

    // Action buttons

    const actions = document.createElement("div");

    actions.className = "task-actions";

    // Toggle button

    const toggleBtn = document.createElement("button");

    toggleBtn.textContent = task.completed ? "Mark Open" : "Complete";

    toggleBtn.dataset.action = "toggle";

    toggleBtn.dataset.id = task.id;

    // Delete button

    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.className = "delete-btn";

    deleteBtn.dataset.action = "delete";

    deleteBtn.dataset.id = task.id;

    actions.append(toggleBtn, deleteBtn);

    taskItem.append(name, actions);

    taskList.appendChild(taskItem);
  });
}

// HANDLE TASK ACTIONS

taskList.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-action]");

  if (!button || !taskList.contains(button)) {
    return;
  }

  const taskId = button.dataset.id;

  const action = button.dataset.action;

  // FIND TASK USING ITS ID

  const task = tasks.find((task) => task.id === taskId);

  if (!task) {
    return;
  }

  // TOGGLE COMPLETION

  if (action === "toggle") {
    task.completed = !task.completed;
  }

  // DELETE TASK
  else if (action === "delete") {
    tasks = tasks.filter((task) => task.id !== taskId);
  }

  // SAVE CHANGES

  saveTasks();

  renderTasks();
});

// FILTER BUTTONS

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((button) => {
  button.addEventListener("click", function () {
    currentFilter = button.dataset.filter;

    // Update active button

    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    renderTasks();
  });
});

// DISPLAY SAVED TASKS WHEN PAGE LOADS

renderTasks();
