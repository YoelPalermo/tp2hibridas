import { MongoClient, ObjectId } from "mongodb"
import { getProjectById, saveProject } from "./projects.services.js"
import fs from "fs/promises"
const client = new MongoClient("mongodb+srv://admin:admin@dwn4av.df7ljkr.mongodb.net/")
const db = client.db("AH20232CP1")                                                        //se conectaron a la db


export async function getPersonajes(filter = {}) {
    const filterMongo = { eliminado: { $ne: true } }
    if (filter?.nombre) filterMongo.$text = { $search: filter.nombre }
    if (filter?.publicado) filterMongo.publisher = filter.publicado
    if (filter?.eliminado) filterMongo.eliminado = true
    return db.collection("personajes").find(filterMongo).toArray()
}


export async function asignarFavorito(idPersonaje, idProj) {
    try {
        await client.connect()

        const project = await getProjectById(idProj)

        // Si projects es null lo convierto en []
        await db.collection("personajes").updateOne(
            {
                _id: new ObjectId(idPersonaje),
                projects: null
            },
            {
                $set: { projects: [] }
            }
        )

        return await db.collection("personajes").updateOne(
            { _id: new ObjectId(idPersonaje) },
            {
                $push: {
                    projects: { ...project }
                }
            }
        )

    } catch (error) {
        throw error
    }
}

export async function getPersonajeById(idPersonaje) {
    console.log(idPersonaje)
    try {
        await client.connect()
        return db.collection("personajes").findOne({ _id: new ObjectId(idPersonaje) })
    } catch (error) {
        throw new Error(error)
    }
}


export async function deletePersonaje(idPersonaje) {
    await client.connect()
    const personaje = await getPersonajeById(idPersonaje)
    const respuesta = await db.collection("personajes").updateOne(
        { _id: new ObjectId(idPersonaje) },
        {
            $set: { eliminado: true }
        }
    )
    if (personaje?.portada) await fs.unlink("uploads/" + personaje.portada)
    return respuesta
}



export async function savePersonaje(personaje) {
    try {
        await client.connect()
        return db.collection("personajes").insertOne(personaje)
    } catch (error) {
        throw new Error(error)
    }
}

export async function editPersonajeById(personaje) {
    console.log(personaje)
    const personajeAnterior = await getPersonajeById(personaje._id)
    try {
        await client.connect()
        const { _id, ...personajeSinId } = personaje
        console.log(_id, personajeSinId)
        await db.collection("personajes").updateOne({ _id: new ObjectId(_id) }, {
            $set: personajeSinId
        })
        // if (personaje?.portada) {
        //     await fs.unlink("uploads/" + personajeAnterior.portada)
        // }
        if (personaje.portada && personajeAnterior.portada) {
    try {
        await fs.unlink("uploads/" + personajeAnterior.portada)
    } catch (err) {
        console.log("No se pudo borrar la imagen anterior");
    }
}

        return personaje._id
    } catch (error) {
        throw new Error(error)
    }
}





// export async function crearProject(id, project) {
//     try {
//         await client.connect()
//         project.duenio = id
//         const resultado = await saveProject(project)
//         await db.collection("personajes").updateOne(
//             { _id: new ObjectId(id) },
//             {
//                 $addToSet: { projectsCreados: { ...project } }       //https://www.mongodb.com/es/docs/manual/reference/operator/update/push/
//                 //https://www.mongodb.com/es/docs/manual/reference/operator/update/addToSet/
//             })
//         return project
//     } catch (error) {
//         throw new Error(error)
//     }
// }



export async function crearProject(id, project) {
    try {
        await client.connect()

        await db.collection("Projects").updateOne(
            { _id: new ObjectId(project._id) },
            {
                $set: { duenio: new ObjectId(id) }
            }
        )

        await db.collection("personajes").updateOne(
            { _id: new ObjectId(id) },
            {
                $addToSet: { projectsCreados: project }
            }
        )

        return project
    } catch (error) {
        throw new Error(error)
    }
}







export async function getProjectCreado(id) {
    try {
        await client.connect()
        const projects = await db.collection("personajes").findOne({ _id: new ObjectId(id) })
        return projects?.projectsCreados ? projects?.projectsCreados : []
    } catch (error) {
        throw new Error(error)
    }
}