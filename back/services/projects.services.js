import { MongoClient, ObjectId } from "mongodb"

const client = new MongoClient("mongodb+srv://admin:admin@dwn4av.df7ljkr.mongodb.net/")
const db = client.db("AH20232CP1")



export async function getProjects(filter = {}) {
    try {
        await client.connect()

        const filterMongo = { borrado: { $ne: true } }

        // filtro por sección
        if (filter?.section) {
            filterMongo.section = filter.section
        }

        // filtro por tecnologia
        if (filter?.technology) {
            filterMongo.technologies = filter.technology
        }

        return db.collection("Projects").find(filterMongo).toArray()
    } catch (error) {
        console.error(error)
        return []
    }
}


export async function getProjectById(id) {
    try {
        await client.connect()
        return db.collection("Projects").findOne({ _id: new ObjectId(id) })
    } catch (error) {
        return {}
    }
}


export async function saveProject(project) {
    try {
        await client.connect()

        return db.collection("Projects").insertOne(project)
    } catch (error) {
        throw new Error(error)
    }
}


export async function editProjectById(project) {
    try {
        await client.connect()

        const { _id, ...projectSinId } = project

        await db.collection("Projects").updateOne(
            { _id: new ObjectId(_id) },
            { $set: projectSinId }
        )

        return project._id
    } catch (error) {
        throw new Error(error)
    }
}



export async function deleteProject(id) {
    try {
        await client.connect()

        await db.collection("Projects").updateOne(
            { _id: new ObjectId(id) },
            {
                $set: { borrado: true }
            }
        )

        return id
    } catch (error) {
        throw new Error(error)
    }
}