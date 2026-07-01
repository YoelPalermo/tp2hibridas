import * as service from "../../services/personajes.service.js"

export function getPersonajes(req, res) {
    const filter = req.query
    return service.getPersonajes(filter)
        .then(personajes => res.status(200).json(personajes))
        .catch(err => res.status(500).json({ message: "No se pueden obtener los productos" }))
}
export function asignarFavorito(req, res){
    const idPersonaje = req.params.id
    const idPro = req.body.idProj

    return service.asignarFavorito(idPersonaje, idPro)
        .then( respuesta => res.status(201).json(respuesta) )
        .catch( err => res.status(500).json({ message: "No se puede asignar el producto" }) )
}


export function getPersonajeById(req, res) {
    const id = req.params.id;
    return service.getPersonajeById(id)
        .then(personaje => {
            if (!personaje) {
                return res.status(404).json({ message: 'personaje no encontrado' });
            }
            res.status(200).json({ data: personaje });
        })
        .catch(err => res.status(500).json({ message: "Error interno del servidor" }))
}

export function borrarPersonaje(req, res){
    const id = req.params.id
    service.deletePersonaje( id )
        .then((personaje) => {
            if(Object.keys(personaje).length !=0){
                res.status(202).json(personaje)
                return
            }
            res.status(404).json({ message: "no se pudo encontrar el personaje"})
        })
        .catch(err => res.status(500).json({message: "no se pudo borrar el personaje"}))
    }


//      export function guardarPersonaje(req, res) {
//      const personaje = {
// "superhero":req.body.superhero,
// "publisher":req.body.publisher,
// "alter_ego":req.body.alter_ego,
// "first_appearance":req.body.first_appearance,
// "characters":req.body.characters,
// "projects":[]
//      }
//      service.savePersonaje(personaje)
//          .then(personaje => res.status(201).json(personaje))
//          .catch(err => res.status(500).json({ message: "Error a interntar guardar el personaje" }))
//  }
export function guardarPersonaje(req, res) {
    console.log(req.body)
    const personaje = {
        // "superhero": req.body.superheroe,
        // "publisher": req.body.editorial,
        // "alter_ego": req.body.alterEgo,
        // "first_appearance": req.body.firstAppearance,
        superhero: req.body.superhero,
publisher: req.body.publisher,
alter_ego: req.body.alter_ego,
first_appearance: req.body.first_appearance,
        "characters": req.body.characters,
        "projects": [],
        "portada": req.file?.filename
    }
    service.savePersonaje(personaje)
        .then(personaje => res.status(201).json(personaje))
        .catch(err => res.status(500).json({ message: "Error a interntar guardar el producto" }))
}

export function reemplazarPersonaje(req, res) {
    
    // console.log(req.params.id)
    // console.log(req.body)
    const id = req.params?.id
    console.log("archivo",req.file)
    const personaje = {
        "_id": id,
        "superhero": req.body?.superhero,
        "publisher": req.body?.publisher,
        "alter_ego": req.body?.alter_ego,
        "first_appearance": req.body?.first_appearance,
        "characters": req.body?.characters,
        "projects": req.body?.projects,
        "portada": req.file?.filename
    }
    // console.log(personaje, req.file)
    service.editPersonajeById(personaje)
        .then(personaje => {
            if (Object.keys(personaje) != 0) {
                res.status(202).json(personaje)
                return
            }
            res.status(404).json({ message: "No pude encontrar el personaje" })
        })
        .catch(err => res.status(500).json({ message: "No se puede reemplazar el personaje" }))
}



export async function actualizarPersonaje(req, res) {
    const id = req.params.id

    const personajeAntiguo = await service.getPersonajeById(id)
    const personaje =     {
        "_id": id,
        "superhero": req.body?.superhero ? req.body?.superhero : personajeAntiguo.superhero,
        "publisher": req.body?.publisher ? req.body?.publisher : personajeAntiguo.publisher,
        "alter_ego": req.body?.alter_ego ? req.body?.alter_ego : personajeAntiguo.alter_ego,
        "first_appearance": req.body?.first_appearance ? req.body?.first_appearance : personajeAntiguo.first_appearance,
        "characters":req.body?.characters ? req.body?.characters : personajeAntiguo.characters,
        "projects": req.body?.projects ? req.body?.projects : personajeAntiguo.projects
    }
    service.editPersonajeById(personaje)
        .then(producto => {
            if (Object.keys(producto) != 0) {
                res.status(202).json(producto)
                return
            }
            res.status(404).json({ message: "No pude encontrar el producto" })
        })
        .catch(err => res.status(500).json({ message: "No se puede reemplazar el producto" }))
}



// export async function crearProject(req, res) {
//     const id = req.params.id
//     const project = req.body
//     service.crearProject(id, project)
//         .then(producto => {
//             if (Object.keys(producto) != 0) {
//                 res.status(201).json(producto)
//                 return
//             }
//             res.status(404).json({ message: "No pude crear el producto" })
//         })
//         .catch(err => res.status(500).json({ message: "No se puede reemplazsssar el producto" }))
// }
export async function crearProject(req, res) {
    const id = req.params.id
    const project = req.body

    service.crearProject(id, project)
        .then(producto => {
            if (Object.keys(producto).length != 0) {
                res.status(201).json(producto)
                return
            }
            res.status(404).json({ message: "No pude crear el producto" })
        })
        .catch(err => {
            console.log(err)
            res.status(500).json({
                message: "No se puede crear el proyecto",
                error: err.message
            })
        })
}



export async function getProjectCreado(req, res) {
    const id = req.params.id
    service.getProjectCreado(id)
        .then(productos => {
            res.status(200).json(productos)
        })
        .catch(err => res.status(500).json({ message: "No se puede reemplazar el producto" }))
}