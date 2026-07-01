import { createPage } from "../page/utils.js"

export function createProjectList(projects) {
    let html = ""

    
    html += "<nav style='margin-bottom: 20px; padding: 10px; background: #f4f4f4;'>"
    html += "   <strong>Filtrar por sección: </strong>"
    html += "   <a href='/api/projects' style='margin-right: 10px;'>Todos</a> | "
    html += "   <a href='/api/projects?section=mobile' style='margin-right: 10px;'>Mobile</a> | "
    html += "   <a href='/api/projects?section=landingpage' style='margin-right: 10px;'>Landing Page</a> | "
    html += "   <a href='/api/projects?section=webapp' style='margin-right: 10px;'>Web App</a> | "
    html += "   <a href='/api/projects?section=ecommerce' style='margin-right: 10px;'>e-Commerce</a> | "
    html += "   <a href='/api/projects?section=games' style='margin-right: 10px;'>Games</a>"
    html += "</nav>"



    html += "<h1>Listado de Proyectos</h1>"
    html += "<a href='/projects/agregar'>Nuevo Proyecto</a>"
    html += "<ul>"
    projects.forEach(project => {
        html += "<li>" + project.name + 
                ` <a href="/projects/${project._id}">Ver</a>` + 
                ` | <a href="/projects/editar/${project._id}">Editar</a>` + 
                ` | <a href="/projects/borrar/${project._id}">Borrar</a>` + 
                "</li>"
    })
    html += "</ul>"
    return createPage(html)
}

export function createProjectPage(project) {
    let html = ""
    html += "<h1>Detalle del Proyecto</h1>"
    html += "<p>ID: " + project._id + "</p>"
    html += "<h2>" + project.name + "</h2>"
    html += "<p><strong>Descripción:</strong> " + project.description + "</p>"
    html += "<p><strong>Sección:</strong> " + project.section + "</p>"
    html += "<p><strong>Link:</strong> <a href='" + project.link + "' target='_blank'>" + project.link + "</a></p>"
    html += "<p><strong>Tecnologías:</strong> " + (Array.isArray(project.technologies) ? project.technologies.join(", ") : project.technologies) + "</p>"
    html += "<img src='" + project.img + "' alt='" + project.name + "' style='max-width: 400px; display: block; margin: 10px 0;' />"
    html += "<a href='/projects'>Volver</a>"
    return createPage(html)
}

export function create404Page() {
    let html = ""
    html += "<h1>404 Page Not Found</h1>"
    html += "<p>No pudimos encontrar el proyecto que buscas.</p>"
    html += "<a href='/projects'>Volver</a>"
    return createPage(html)
}

export function createProjectForm() {
    let html = ""
    html += "<h2>Agregar Nuevo Proyecto</h2>"
    html += "<form action='/projects/agregar' method='post'>"
    html += "<div><label>Nombre</label><input type='text' name='name' required /></div>"
    html += "<div><label>Descripción</label><textarea name='description' required></textarea></div>"
    html += "<div><label>Link</label><input type='text' name='link' /></div>"
    html += "<div><label>Imagen (URL)</label><input type='text' name='img' /></div>"
    html += "<div><label>Tecnologías (separadas por coma)</label><input type='text' name='technologies' /></div>"
    html += "<div><label>Sección</label><input type='text' name='section' /></div>"
    html += "<input type='submit' value='Agregar' />"
    html += "</form>"
    html += "<a href='/projects'>Volver</a>"
    return createPage(html)
}

export function editProjectForm(project) {
    let html = ""
    html += "<h2>Editar Proyecto</h2>"
    html += `<form action='/projects/editar/${project._id}' method='post'>`
    html += "<div><label>Nombre</label>"
    html += `<input type='text' name='name' value='${project.name}' required /></div>`
    html += "<div><label>Descripción</label>"
    html += `<textarea name='description' required>${project.description}</textarea></div>`
    html += "<div><label>Link</label>"
    html += `<input type='text' name='link' value='${project.link}' /></div>`
    html += "<div><label>Imagen (URL)</label>"
    html += `<input type='text' name='img' value='${project.img}' /></div>`
    html += "<div><label>Tecnologías (separadas por coma)</label>"
    html += `<input type='text' name='technologies' value='${Array.isArray(project.technologies) ? project.technologies.join(", ") : project.technologies}' /></div>`
    html += "<div><label>Sección</label>"
    html += `<input type='text' name='section' value='${project.section}' /></div>`
    html += "<button type='submit'>Guardar Cambios</button>"
    html += "</form>"
    html += "<a href='/projects'>Volver</a>"
    return createPage(html)
}

export function deleteProjectPage(project) {
    let html = ""
    html += "<h1>¿Estás seguro de que quieres borrar este proyecto?</h1>"
    html += `<form action='/projects/borrar/${project._id}' method='post'>`
    html += "<p>ID: " + project._id + "</p>"
    html += "<h2>" + project.name + "</h2>"
    html += "<input type='submit' value='Confirmar Borrado'>"
    html += "</form>"
    html += "<a href='/projects'>Cancelar</a>"
    return createPage(html)
}