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
