import express from "express"
import ProjectRoutes from "./routes/projects.routes.js"
import PersonajesRoutes from "./routes/personajes.routes.js"
import ProjectRoutesApi from "./api/routes/projects.routes.js"
import PersonajesRoutesApi from "./api/routes/personajes.routes.js"
import ChatRoutesApi from "./api/routes/chat.routes.js"
import UsuariosRoutesApi from "./api/routes/usuarios.routes.js"
import cors from 'cors'
import swaggerFile from "./swagger.json" with {type: "json"}
import swaggerUI from "swagger-ui-express"
import dotenv from "dotenv"
import { createServer } from 'node:http';
import { Server, Socket } from "socket.io"

dotenv.config() //Levantamos las variables de entorno
const app = express()

app.use("/", express.static('public'))
app.use("/portadas", express.static("uploads"))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cors())

app.use( "/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerFile) )

app.use(ProjectRoutes)
app.use(PersonajesRoutes)
app.use("/api", ProjectRoutesApi)
//app.use("/", PersonajesRoutesApi)
app.use("/api", PersonajesRoutesApi)


app.use("/", ChatRoutesApi)
app.use("/api/usuarios", UsuariosRoutesApi)

const server = createServer(app)

const io = new Server( server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
} )

io.on("connection", (socket) => {
    console.log("Cliente conectado: " + socket.id)

    socket.on( "nuevo-personaje", () => {
        console.log("Nuevo Personaje")
        socket.broadcast.emit( "nuevo-personaje" )
    } )

})

server.listen(3333, () => console.log("Servidor funcionando en http://localhost:3333"))