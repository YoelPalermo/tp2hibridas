import { createPage } from "../page/utils.js"
import * as projectsService from "../services/projects.services.js"

import * as projectsView from "../views/projects.views.js"

export function getProjects(req, res) {
    projectsService.getProjects()
        .then(projects => res.send(projectsView.createProjectList(projects)))
        .catch(err => res.send("No se pudo leer el archivo"))
}

export function getProjectById(req, res) {
    const id = req.params.id

    // console.log("ID recibido:", id)

    projectsService.getProjectById(id)
        .then(project => {
            console.log("Proyecto:", project)
            res.send(projectsView.createProjectPage(project))
        })
        .catch(err => {
            console.log(err)
            res.send(projectsView.create404Page())
        })
}

export function projectForm(req, res) {
    res.send(projectsView.createProjectForm())
}
export function projectSave(req, res) {
    const project = {
        name: req.body.name,
        description: req.body.description,
        link: req.body.link,
        img: req.body.img,
        technologies: req.body.technologies
            ? req.body.technologies.split(",").map(t => t.trim())
            : [],
        section: req.body.section
    }

    projectsService.saveProject(project)
        .then(resultado => projectsService.getProjectById(resultado.insertedId))
        .then(project => res.send(projectsView.createProjectPage(project)))
        .catch(err => {
            console.error(err)
            res.send("No se pudo guardar")
        })
}

export function editProjectForm(req, res) {
    const id = req.params.id
    projectsService.getProjectById(id)
        .then(project => res.send(projectsView.editProjectForm(project)))
        .catch((err) => res.send("No se pudo editar el archivo"))
}

export function projectEdit(req, res) {
    const id = req.params.id
    const project = {
        _id: id,
        name: req.body.name,
        description: req.body.description,
        link: req.body.link,
        img: req.body.img,
        technologies: req.body.technologies ? req.body.technologies.split(",").map(t => t.trim()) : [],
        section: req.body.section
    }
    
    projectsService.editProjectById(project)
        .then(projectEdited => res.send(projectsView.createProjectPage(projectEdited)))
        .catch(err => res.send("No se pudo editar"))
}

export function deleteProjectForm(req, res) {
    const id = req.params.id
  projectsService.deleteProject(id)
    .then(() => res.redirect("/projects"))
    .catch(err => res.send("No se pudo borrar"))
}

export function deleteProject(req, res) {
    const id = req.params.id
    projectsService.deleteProject(id)
        .then(project => res.send(projectsView.createProjectPage(project)))
        .catch(err => res.send("No se pudo borrar"))
}