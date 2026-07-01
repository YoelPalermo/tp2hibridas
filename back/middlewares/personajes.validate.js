//  import { personajeSchema } from "../schemas/personajes.js";

//  export function personajeValidate(req, res, next) {
//      console.log(req.body);

//      const personaje = {
//          superhero: req.body.superhero,
//          publisher: req.body.publisher,
//          alter_ego: req.body.alter_ego,
//          first_appearance: req.body.first_appearance,
//          characters: req.body.characters,
//          projects: [],
//          portada: req.file?.filename
//      };

//      personajeSchema.validate(personaje, {
//          abortEarly: false,
//          stripUnknown: true
//      })
//      .then(() => next())
//      .catch(err => res.status(400).json({ message: err.errors }));
//  }
import { personajeSchema } from "../schemas/personajes.js";

export function personajeValidate(req, res, next) {
    console.log("Validando...", req.body)
    // const personaje = {
    //     superhero: req.body.superheroe,
    //     publisher: req.body.editorial,
    //     alter_ego: req.body.alterEgo,
    //     first_appearance: req.body.firstAppearance,
    //     characters: req.body.characters,
    //     projects: [],
    // portada: req.file?.filename
    // }

    const personaje = {
superhero: req.body.superhero,
publisher: req.body.publisher,
alter_ego: req.body.alter_ego,
first_appearance: req.body.first_appearance,
    characters: req.body.characters,
    projects: [],
    portada: req.file?.filename
}




    personajeSchema.validate(personaje, { abortEarly: false, stripUnknown: true })
        .then(() => next())
        .catch(err => res.status(400).json({ message: err.errors }))
}