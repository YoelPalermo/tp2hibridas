import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { usePersonajesService } from "../../services/personajes.service"

const Detalle = () => {
    const [personaje, setPersonaje] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const { idPersonaje } = useParams()

    const { getPersonajesById } = usePersonajesService()

useEffect(() => {
    getPersonajesById(idPersonaje)
        .then(data => {
            console.log(data.data)
            setPersonaje(data.data)
        })
        .catch(err => setError(err.message))
        .finally(() => setLoading(false))
}, [])

    if (loading) return <div className="h1">Cargando...</div>
    if (error) return <div className="h1">No se encontró el personaje</div>

    return (
        <div className="container mt-4">
            <div className="card shadow">

                <div className="row g-0">

                    <div className="col-md-4 text-center p-3">
                        {
                            personaje.portada
                                ? (
                                    <img
                                        src={`http://localhost:3333/portadas/${personaje.portada}`}
                                        className="img-fluid rounded"
                                        alt={personaje.superhero}
                                    />
                                )
                                : (
                                    <div className="text-muted mt-5">
                                        Sin portada
                                    </div>
                                )
                        }
                    </div>

                    <div className="col-md-8">
                        <div className="card-body">

                            <h2 className="card-title mb-4">
                                {personaje.superhero}
                            </h2>

                            <p><strong>Editorial:</strong> {personaje.publisher}</p>

                            <p><strong>Alter Ego:</strong> {personaje.alter_ego}</p>

                            <p><strong>Primera aparición:</strong> {personaje.first_appearance}</p>

       

                            <p><strong>ID:</strong> {personaje._id}</p>

                            <hr />



<h4>Sus proyectos favoritos ❤️</h4>

{
    personaje.projects?.length > 0 ? (
        <div className="list-group">

            {personaje.projects.map((project, index) => (

                <div
                    key={project._id || index}
                    className="list-group-item"
                >
                    <h5>{project.name}</h5>

                    <p>{project.description}</p>

                    <p>
                        <strong>Tecnologías:</strong>{" "}
                        {Array.isArray(project.technologies)
                            ? project.technologies.join(", ")
                            : project.technologies}
                    </p>

                    <p>
                        <strong>Sección:</strong> {project.section}
                    </p>

                </div>

            ))}

        </div>
    ) : (
        <p className="text-muted">
            Este personaje todavía no tiene proyectos favoritos.
        </p>
    )
}




<h4> Proyectos propios ✳️</h4>

{
    personaje.projectsCreados?.length > 0 ? (
        <div className="list-group">

            {personaje.projectsCreados.map((project, index) => (

                <div
                    key={project.id || index}
                    className="list-group-item"
                >
                    <h5>{project.name}</h5>

                    <p>{project.description}</p>

                    <p>
                        <strong>Tecnologías:</strong>{" "}
                        {Array.isArray(project.technologies)
                            ? project.technologies.join(", ")
                            : project.technologies}
                    </p>

                    <p>
                        <strong>Sección:</strong> {project.section}
                    </p>

                </div>

            ))}

        </div>
    ) : (
        <p className="text-muted">
            Este personaje todavía no tiene proyectos creados.
        </p>
    )
}






                            <div className="mt-4">
                                <Link className="btn btn-info" to="/">
                                    Volver
                                </Link>
                            </div>

                        </div>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default Detalle