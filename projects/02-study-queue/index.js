const studyQueue = [
  { id: 1, topic: "Branching (if/else)", minutes: 20, done: true },
  { id: 2, topic: "Logical operators", minutes: 25, done: false },
  { id: 3, topic: "Arrays basics", minutes: 30, done: false },
];

function addTask(queue, topic, minutes) {
  const cleanTopic = (topic ?? "").trim();
  if (!cleanTopic || minutes <= 0) {
    return queue;
  }
  const nextId = queue.length > 0 ? queue[queue.length - 1].id + 1 : 1;
  queue.push({ id: nextId, topic: cleanTopic, minutes, done: false });
  return queue;
}

function completeTask(queue, id) {
  const task = queue.find((item) => item.id === id);
  if (task) {
    task.done = true;
  }
  return task ?? null;
}

function getStats(queue) {
  const total = queue.length;
  const completed = queue.filter((item) => item.done).length;
  const remainingMinutes = queue
    .filter((item) => !item.done)
    .reduce((sum, item) => sum + item.minutes, 0);

  return { total, completed, pending: total - completed, remainingMinutes };
}

addTask(studyQueue, "Array methods", 35);
completeTask(studyQueue, 2);

console.log("Queue:", studyQueue);
console.log("Stats:", getStats(studyQueue));
if (typeof document !== "undefined") {
  const form = document.getElementById("taskForm");
  const topicInput = document.getElementById("topicInput");
  const minutesInput = document.getElementById("minutesInput");
  const statsEl = document.getElementById("stats");
  const listEl = document.getElementById("taskList");

  function renderQueue() {
    const stats = getStats(studyQueue);
    statsEl.innerHTML = `
      <div class="stat-box"><div class="stat-value">${stats.total}</div><div class="stat-label">Total</div></div>
      <div class="stat-box"><div class="stat-value">${stats.completed}</div><div class="stat-label">Completed</div></div>
      <div class="stat-box"><div class="stat-value">${stats.pending}</div><div class="stat-label">Pending</div></div>
      <div class="stat-box"><div class="stat-value">${stats.remainingMinutes}m</div><div class="stat-label">Remaining</div></div>
    `;

    listEl.innerHTML = studyQueue
      .map(
        (task) => `
        <li class="task-item ${task.done ? "done" : ""}">
          <div class="task-info">
            <span class="task-title">${task.topic}</span>
            <span class="task-meta">#${task.id} • ${task.minutes} min</span>
          </div>
          ${
            task.done
              ? `<span class="done-badge">Done</span>`
              : `<button class="done-btn" data-id="${task.id}">Mark done</button>`
          }
        </li>
      `
      )
      .join("");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const topic = topicInput.value;
    const minutes = Number(minutesInput.value);
    addTask(studyQueue, topic, minutes);
    topicInput.value = "";
    minutesInput.value = "";
    renderQueue();
  });

  listEl.addEventListener("click", (event) => {
    if (event.target.matches(".done-btn")) {
      const id = Number(event.target.dataset.id);
      completeTask(studyQueue, id);
      renderQueue();
    }
  });

  renderQueue();
}
