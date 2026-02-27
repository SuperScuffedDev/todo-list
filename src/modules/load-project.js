const todo_container = document.querySelector("#todo-container")

const getPriority = function(value) {
    switch (value) {
        case 0:
            return "LOW"
        case 1:
            return "MED"
        case 2:
            return "HIGH"
    }
}

const clearContent = function() {
    while (todo_container.hasChildNodes()) {
        todo_container.removeChild(todo_container.firstChild)
    }
}

const loadContent = function(content) {
    clearContent()
    if (content.length === 0) {
        loadEmptyContent()
        return
    } 
    content.forEach(todo => {
        const container = document.createElement("div");
        container.setAttribute("class", "todo");

        const title = document.createElement("p");
        title.setAttribute("class", "title");
        title.textContent = todo.title;

        const description = document.createElement("p");
        description.setAttribute("class", "description");
        description.textContent = todo.description;

        const priority = document.createElement("p");
        priority.setAttribute("class", "priority");
        priority.textContent = `Priority ${getPriority(todo.priority)}`;

        const due_date = document.createElement("p");
        due_date.setAttribute("class", "due-date");
        due_date.textContent = "placeholder"

        const checkbox = document.createElement("p");
        checkbox.setAttribute("class", "checkbox");

        const structure_div1 = document.createElement("div");
        const structure_div2 = document.createElement("div");
        const structure_div3 = document.createElement("div");

        structure_div1.append(priority, due_date);
        structure_div2.append(description, structure_div1);
        structure_div3.append(structure_div2, checkbox);

        container.append(title, structure_div3);

        todo_container.append(container);
    });
}

const loadEmptyContent = function() {
        const empty_project = document.createElement("h1");
        empty_project.setAttribute("class", "todo");

        empty_project.textContent = "Nothing here yet :("

        todo_container.append(empty_project);
}

const loadProjects = function() {

}

export {loadContent, loadEmptyContent}