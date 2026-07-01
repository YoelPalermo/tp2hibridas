import express from 'express'
import * as controllers from "../controllers/projects.controllers.js"
import { validateProducto } from '../../middlewares/producto.validate.js'
import { validateToken } from '../../middlewares/token.validate.js'


const router = express.Router()
router.get("/projects"  ,controllers.getProjects)
router.get("/projects/:id", controllers.getProjectById)
router.post("/projects", [validateProducto], controllers.projectSave)
router.delete("/projects/:id",[validateProducto], controllers.deleteProject)
router.patch("/projects/:id",[validateProducto], controllers.projectUpdate)
router.put("/projects/:id",[validateProducto] ,controllers.projectEdit)

export default router