import * as service from "../../services/projects.services.js"

export function getProjects(req, res) {
    const filter = req.query

    return service.getProjects(filter)
        .then(projects => res.status(200).json(projects))
        .catch(err => res.status(500).json({
            message: "No se pueden obtener los projects"
        }))
}


export function getProjectById(req, res) {
    const id = req.params.id

    return service.getProjectById(id)
        .then(project => {
            if (!project) {
                return res.status(404).json({
                    message: 'Proyecto no encontrado'
                })
            }

            res.status(200).json({ data: project })
        })
        .catch(err => res.status(500).json({
            message: "Error interno del servidor"
        }))
}

export function projectSave(req, res) {
    const project = {
        name: req.body.name,
        description: req.body.description,
        link: req.body.link,
        img: req.body.img,
        technologies: req.body.technologies,
        section: req.body.section
    }
    service.saveProject(project)
        .then(projectCreated => res.status(201).json(projectCreated))
        .catch(err => res.status(500).json({ message: "Error al intentar guardar el proyecto" }))
}

export function deleteProject(req, res) {
    const id = req.params.id
    service.deleteProject(id)
        .then((project) => {
            if (project) {
                res.status(202).json(project)
                return
            }
            res.status(404).json({ message: "No se pudo encontrar el proyecto" })
        })
        .catch(err => res.status(500).json({ message: "No se pudo borrar el proyecto" }))
}


export function projectEdit(req, res) {
    const id = req.params.id

    const project = {
        id: id,
        name: req.body?.name,
        description: req.body?.description,
        link: req.body?.link,
        img: req.body?.img,
        technologies: req.body?.technologies ? req.body.technologies : projectOld.technologies,
        section: req.body?.section
    }

    service.editProjectById(project)
        .then(project => {
            if (project) {
                res.status(202).json(project)
                return
            }
            res.status(404).json({ message: "No pude encontrar el project" })
        })
        .catch(err => res.status(500).json({
            message: "No se puede reemplazar el project"
        }))
}

export async function projectUpdate(req, res) {
    const id = req.params.id

    try {
        const projectOld = await service.getProjectById(id)

        if (!projectOld) {
            return res.status(404).json({ message: "No pude encontrar el proyecto" })
        }

        const projectData = {
            _id: id,
            name: req.body?.name ? req.body.name : projectOld.name,
            description: req.body?.description ? req.body.description : projectOld.description,
            link: req.body?.link ? req.body.link : projectOld.link,
            img: req.body?.img ? req.body.img : projectOld.img,
            technologies: req.body?.technologies ? req.body.technologies : projectOld.technologies,
            section: req.body?.section ? req.body.section : projectOld.section
        }

        service.editProjectById(projectData)
            .then(project => {
                res.status(202).json(project)
            })
            .catch(err => res.status(500).json({ message: "No se puede actualizar el proyecto" }))

    } catch (error) {
        res.status(500).json({ message: "Error al obtener el proyecto original" })
    }
}