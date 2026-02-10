const fs = require("fs");
const path = require("path");

const TASK_FILE = path.join(__dirname, "tasks.json");

// Load tasks
function loadTasks() {
  if (!fs.existsSync(TASK_FILE)) {
    return [];
  }
  const data = fs.readFileSync(TASK_FILE, "utf-8");
  return JSON.parse(data);
}

// Save tasks
function saveTasks(tasks) {
  fs.writeFileSync(TASK_FILE, JSON.stringify(tasks, null, 2));
}

// Add task
function addTask(description) {
  const tasks = loadTasks();

  const task = {
    id: tasks.length + 1,
    description: description,
    status: "todo",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  tasks.push(task);
  saveTasks(tasks);

  console.log(`✅ Task added (ID: ${task.id})`);
}

function listTasks(filterStatus = null) {
  const tasks = loadTasks();

  if (tasks.length === 0) {
    console.log("📭 No tasks found.");
    return;
  }

  const filteredTasks = filterStatus
    ? tasks.filter(task => task.status === filterStatus)
    : tasks;

  if (filteredTasks.length === 0) {
    console.log(`📭 No tasks with status "${filterStatus}".`);
    return;
  }

  filteredTasks.forEach(task => {
    console.log(`
🆔 ID: ${task.id}
📝 Task: ${task.description}
📌 Status: ${task.status}
🕒 Created: ${task.createdAt}
🔄 Updated: ${task.updatedAt}
---------------------------
`);
  });
}

function updateTask(id, newDescription) {
  const tasks = loadTasks();
  const task = tasks.find(t => t.id === id);

  if (!task) {
    console.log(`❌ Task with ID ${id} not found`);
    return;
  }

  task.description = newDescription;
  task.updatedAt = new Date().toISOString();

  saveTasks(tasks);
  console.log(`✏️ Task ${id} updated successfully`);
}

function markTaskStatus(id, status) {
  const tasks = loadTasks();
  const task = tasks.find(t => t.id === id);

  if (!task) {
    console.log(`❌ Task with ID ${id} not found`);
    return;
  }

  task.status = status;
  task.updatedAt = new Date().toISOString();

  saveTasks(tasks);
  console.log(`✅ Task ${id} marked as "${status}"`);
}



// CLI logic
const args = process.argv.slice(2);
const command = args[0];

switch (command) {
  case "add":
    if (!args[1]) {
      console.log('Usage: node task.js add "task description"');
      return;
    }
    addTask(args[1]);
    break;

  case "list":
    const status = args[1] || null;
    listTasks(status);
    break;

  default:
    console.log("Unknown command");

    case "update":
  if (!args[1] || !args[2]) {
    console.log('Usage: node task.js update <id> "new description"');
    return;
  }
  updateTask(parseInt(args[1]), args[2]);
  break;

  case "mark-done":
  markTaskStatus(parseInt(args[1]), "done");
  break;

case "mark-in-progress":
  markTaskStatus(parseInt(args[1]), "in-progress");
  break;

case "mark-todo":
  markTaskStatus(parseInt(args[1]), "todo");
  break;


}

 
