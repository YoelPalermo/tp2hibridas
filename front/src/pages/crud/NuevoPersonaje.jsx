import { useForm } from "react-hook-form"
import { usePersonajesService } from "../../services/personajes.service"
import { useNavigate } from "react-router-dom"
import { useToken } from "../../contexts/Session.context"
// import { io } from "socket.io-client"
import { useEffect } from "react"
import { toast } from "react-toastify"
import { socket } from "../../services/socket.service"

const NuevoPersonaje = () => {
    const {
        register,
        handleSubmit,
        watch,
        formState: { isValid, errors }
    } = useForm()
    const navigate = useNavigate()
    const { createPersonajes } = usePersonajesService()

    const token = useToken()
    const onSubmit = (formData) => {
        
        const data = new FormData()
        // data.append("superheroe", formData.superheroe)
        // data.append("editorial", formData.editorial)
        // data.append("alterEgo", formData.alterEgo)
        // data.append("firstAppearance", formData.firstAppearance)
        data.append("superhero", formData.superheroe)
data.append("publisher", formData.editorial)
data.append("alter_ego", formData.alterEgo)
data.append("first_appearance", formData.firstAppearance)



        if (formData.portada?.[0]) {
            data.append("file", formData.portada[0])
        }
        console.log(data)
        fetch("http://localhost:3333/api/personajes", {
            method: "POST",
            headers:{
                authorization: `Bearer ${token}`,
            },
            body: data
        })
            .then(res => {
                if( res.ok ) return res.json()
                throw new Error("Exploto!")
            })
            .then(data => {
                socket.emit("nuevo-personaje")
                navigate("/")
            })
            .catch(err => toast.error("Error al agregar un personaje"))
        // createPersonajes(formData.superheroe, formData.editorial, formData.alterEgo, formData.firstAppearance)
        //     .then(data => navigate("/"))
        //     .catch(err => console.log(err))
    }

    return (
        <div className="container">
            <div className="card mt-3 p-3">
                <p className="h1 mb-3 text-center" > Nuevo personaje </p>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-2" >
                        <label className="form-label" >Superheroe </label>
                        <input className="form-control" type="text" name="superheroe" {...register("superheroe")} />
                    </div>
                    <div className="mb-2">
                        <label className="form-label" >Editorial </label>
                        <input className="form-control" type="text" name="editorial" {...register("editorial")} />
                    </div>
                    <div className="mb-2">
                        <label className="form-label" >Alter Ego </label>
                        <input className="form-control" type="text" name="alterEgo" {...register("alterEgo")} />
                    </div>
                    <div className="mb-2">
                        <label className="form-label" >Primera aparicion </label>
                        <input className="form-control" type="date" name="firstAppearance" {...register("firstAppearance")} />
                    </div>
                    <div className="mb-2" >
                        <label className="form-label" >Portada:</label>
                        <input className="form-control" accept="image/*" type="file" name="portada" {...register("portada")} />
                    </div>
                    <button className="btn btn-primary" type="submit" >Guardar</button>
                </form>
            </div>
        </div>
    )
}

export default NuevoPersonaje