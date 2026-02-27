import "./styles.css";
import {Todo, addToProject} from "./modules/todo-gen.js";
import {Project} from "./modules/project-gen.js";
import {loadContent} from "./modules/load-project.js"

const new_todo = document.querySelector("#new_todo");
const new_project = document.querySelector("#new_todo");
const new_note = document.querySelector("#new_todo");

const todo_object = {
    title: "wash dishes",
    description: "wash the fucking dishes",
    isComplete: false,
    dueDate: "some time",
    priority: 2,
    project: "home"
}

const projects = [
    {
        name: "home",
        content: [
            {
                title: "Do Drugs",
                description: "consume copius amounts of illegal substances",
                isComplete: false,
                dueDate: "some time",
                priority: 2,
                project: "home"
            }
        ]
    },
    {
        name: "this one",
        content: []
    }
]

const notes = []

new_todo.addEventListener("click", )

loadContent(projects[1].content)