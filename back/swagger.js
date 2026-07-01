import swaggerAutogen from "swagger-autogen"

const doc = {
    info: {
        title: "Api de personajes y apps",
        description: "Esta es una api de pruebas"
    },
    host: "localhost:3333",
    basePath: "/api",
    schemes: ["http"]
}

const endpointsFiles = [

    "./api/routes/projects.routes.js",
    "./api/routes/personajes.routes.js"
]

const swagger = swaggerAutogen()
swagger( "swagger.json", endpointsFiles, doc )