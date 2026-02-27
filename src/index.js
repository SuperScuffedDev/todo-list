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
    },
    {
        name: "a",
        content: [
            {
                title: "Do 1",
                description: " substances",
                isComplete: false,
                dueDate: "some time",
                priority: 0,
                project: "home"
            }
        ]
    },
    {
        name: "home",
        content: [
            {
                title: "Do DrugsDrugsDrugsDrugsDrugs",
                description: "consume copius copius copius copius copius amounts of illegal substances",
                isComplete: false,
                dueDate: "some time",
                priority: 1,
                project: "home"
            }
        ]
    },
]

const notes = []

loadContent(projects[0].content)