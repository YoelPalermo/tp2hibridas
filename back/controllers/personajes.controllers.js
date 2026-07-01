import { createPage } from "../page/utils.js"
import * as service from "../services/personajes.service.js"
import * as view from "../views/personajes.views.js"

export function getPersonajes(req, res) {
    const filter = req.query
    service.getPersonajes(filter)
        .then(projects => res.send(view.createProductList(projects)))
        .catch(err => res.send("No se pudo leer el archivo"))
}
