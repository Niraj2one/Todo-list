function get_todos() {
    let todos = [];
    let todos_str = localStorage.getItem('todo');

    if (todos_str !== null) {
        todos = JSON.parse(todos_str);
    }

    return todos;
}

function add() {
    let taskInput = document.getElementById('task');
    let task = taskInput.value.trim();

    if (task === "") return;

    let todos = get_todos();
    todos.push(task);
    localStorage.setItem('todo', JSON.stringify(todos));

    taskInput.value = "";
    show();
}

function remove() {
    let id = this.getAttribute('data-id');
    let todos = get_todos();

    todos.splice(id, 1);
    localStorage.setItem('todo', JSON.stringify(todos));

    show();
}

function show() {
    let todos = get_todos();

    let html = '<ul class="list-group">';

    for (let i = 0; i < todos.length; i++) {
        html += `
            <li class="list-group-item">
                <span>${todos[i]}</span>
                <button class="btn btn-sm btn-remove" data-id="${i}">
                    <i class="bi bi-trash"></i>
                </button>
            </li>
        `;
    }

    html += '</ul>';

    document.getElementById('todos').innerHTML = html;

    let buttons = document.getElementsByClassName('btn-remove');

    for (let btn of buttons) {
        btn.onclick = remove;
    }
}

document.getElementById('add').onclick = add;

document.getElementById('task').addEventListener("keypress", function(e) {
    if (e.key === "Enter") add();
});

show();