class Todo {
    constructor(
        title,
        description,
        isComplete = false,
        dueDate,
        priority = 0,
        project = "home"
    ) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.project = project;
    }
}

const addToProject = function(project_array, todo_object) {
    project_array.push(todo_object);
}

export {Todo, addToProject}