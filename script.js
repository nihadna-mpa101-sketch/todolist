const addButton = document.querySelector('.btn');
const inputField = document.querySelector('.find');
const taskList = document.querySelector('.task-list');
addButton.addEventListener('click', () => {
    const li = document.createElement('li');
    li.textContent = inputField.value;
    taskList.appendChild(li);

const deleteBtn = document.createElement('button');
deleteBtn.textContent = 'Delete';
li.appendChild(deleteBtn);
deleteBtn.addEventListener('click', () => {
    li.remove();
});
inputField.value = '';
});

