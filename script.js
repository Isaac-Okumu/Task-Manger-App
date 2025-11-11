document.addEventListener('DOMContentLoaded', () => {
  const taskInput = document.getElementById('taskInput');
  const addBtn = document.getElementById('addBtn');
  const taskList = document.getElementById('taskList');

  addBtn.addEventListener('click', () => {
    const taskText = taskInput.value;
    // ⚠️ Bug 1: No trim() check (allows empty spaces)
    if (taskText === "") {
      alert("Please enter a task!");
      return;
    }

    const li = document.createElement('li');
    li.textContent = taskText;

    // ⚠️ Bug 2: No save to localStorage (tasks vanish on refresh)

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.classList.add('editBtn');

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('deleteBtn');

    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    taskInput.value = '';

    // Mark complete
    li.addEventListener('click', () => {
      li.classList.toggle('completed');
    });

    // Edit task
    editBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const newText = prompt("Edit your task:", li.firstChild.textContent);
      // ⚠️ Bug 3: If user presses cancel, text becomes 'null'
      li.firstChild.textContent = newText;
    });

    // Delete task
    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      li.remove();
    });
  });
});
