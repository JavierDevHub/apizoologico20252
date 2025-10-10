const express = require("express");
const router = express.Router(); //manejador de rutas de express
const animalSchema = require("../models/animalModel");
//Nuevo animal
// Aqui ya se podra realizar una peticion de insertar en la API
            // RUTA                 // FUNCION FLECHA PARA PODER HACER PETICIONES
router.post("/animalitos", (req, res) => {
    const animal = animalSchema(req.body); // Aqui se esta consultando en el body y se esta llevando
// como los datos, el contenido de animalModel (nombre, tipo, edad, fecha)

    animal // ahora con ese modelo esta usando:
        .save() // Funcion save

// Luego Imaginese un try catch, para la siguiente estructura
            // Aqui abajo transforma los datos que jalo de la peticion para botar la informacion de animalModel
        .then((data) => res.json(data))
        .catch((error) => res.json({ message: error }));
});

// El siguiente exports es para permitir que usted pueda llamar el archivo desde otro
// Trate de que siempre quede al final de la peticion, despues del "";""
module.exports = router;


// A lo siguiente tambien se le llama ENDPOINTS

// Fijese en el siguiente ejemplo:
                      /*Funcion flecha*/
router.post ("/ruta", (/*Requ, Rest*/) => {

});

// Request --> Peticion (Es como una pagina HTML, Imaginese una cabecera o informacion general
// de la peticion y un body o contenido de la peticion (datos) )


// Response --> Respuesta