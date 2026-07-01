import express from 'express'
import * as controllers from "../controllers/personajes.controllers.js"
import { personajeValidate } from '../../middlewares/personajes.validate.js'
import { validateRolAdmin, validateToken } from '../../middlewares/token.validate.js'
import multer from 'multer'
import upload, { resizeImage } from '../../middlewares/imagenes.upload.js'


const router = express.Router()

router.get("/personajes",[validateToken],  controllers.getPersonajes)
router.post("/personajes/:id", [validateToken], controllers.asignarFavorito)
 
router.post("/personajes/:id/project", [validateToken], controllers.crearProject)
router.get("/personajes/:id/project",[validateToken],  controllers.getProjectCreado)

router.get("/personajes/:id",[validateToken], controllers.getPersonajeById)
router.post("/personajes",[upload.single("file"), validateToken, personajeValidate],controllers.guardarPersonaje)

router.delete("/personajes/:id",[validateToken, validateRolAdmin,], controllers.borrarPersonaje)
router.patch("/personajes/:id",[validateToken], [personajeValidate], controllers.actualizarPersonaje)
router.put("/personajes/:id",[upload.single("file"), resizeImage, validateToken, personajeValidate],controllers.reemplazarPersonaje)

export default router