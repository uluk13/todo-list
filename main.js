

{
  /* <li class="task">
  <input type="checkbox" />
  <span>ewfwe</span>
  <button>x</button>
</li> */
}


const inputCreateElement = document.querySelector('#todo-input')
const buttonCreateElement = document.querySelector('#todo-form button')
const todoListElement = document.querySelector('#todo-list')

createElement = (event) => {
  event.preventDefault();
  const task = document.createElement('li');
  // task.setAttribute('class', 'task');
  task.classList.add('task');
  todoListElement.append(task);

  const checkbox = document.createElement('input');
  checkbox.setAttribute('type', 'checkbox');
  task.append(checkbox);

  const name = document.createElement('span');
  name.innerText = inputCreateElement.value;
  task.append(name);

  const deleteButton = document.createElement('button');
  deleteButton.innerText = 'x'
  task.append(deleteButton);

  deleteButton.addEventListener("click", () => {
    task.remove();
  })

  checkbox.addEventListener("change", () => {
    if(checkbox.checked) {
      task.setAttribute('class', 'completed')
      alert(`Задача ${name.innerText} успешно выполнена`)
    } else {
      task.classList.remove('completed')
    }
  })
  
};
buttonCreateElement.addEventListener("click", createElement)

