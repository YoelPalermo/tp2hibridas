import express from "express"
import * as projectsController from "../controllers/projects.controllers.js"

const route = express.Router()

route.get("/projects", projectsController.getProjects)
route.get("/projects/agregar", projectsController.projectForm)
route.post("/projects/agregar", projectsController.projectSave)
route.get("/projects/editar/:id", projectsController.editProjectForm)
route.post("/projects/editar/:id", projectsController.projectEdit)
route.get("/projects/borrar/:id", projectsController.deleteProjectForm)
route.post("/projects/borrar/:id", projectsController.deleteProject)


route.get("/projects/:id", projectsController.getProjectById)

export default route