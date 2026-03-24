import { createServer } from "node:http";

const datos = [
    {
        correo: "bulma@capsulecorp.com",
        mensaje: "Hola Maestro, busco las esferas..."
    }
]

/* GET localhost:3001/datos  ---> obtener todo el array/listado */
/* GET               /datos/1 ---> obtener la información de la posición 1*/
/* POST              /datos   ---> crea un nuevo objeto y lo guarda en "datos" */

const servidor = createServer(function(peticion, respuesta) {
    respuesta.setHeader('Access-Control-Allow-Origin', '*');
    respuesta.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
    respuesta.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');

    if (peticion.method === 'OPTIONS') {
        respuesta.writeHead(204);
        return respuesta.end();
    }

    console.log(peticion.method, peticion.statusCode);

    if (peticion.url === "/" && peticion.method === "GET") {
        respuesta.end("el punto final es /datos");
    }

    if (peticion.url === "/datos" && peticion.method === "GET") {
        respuesta.writeHead(200, { 'Content-Type': 'application/json' });
        respuesta.end(JSON.stringify(datos));
    }

    if (peticion.url === "/datos" && peticion.method === "POST") {
        let body = '';
        peticion.on('data', function (chunk) {
            body += chunk.toString();            
        });

        peticion.on('end', function () {
            const {correo: correo , mensaje: mensaje} = JSON.parse(body)
            const guardar = {
                correo: correo,
                mensaje: mensaje,
                formulario: body
            }
            datos.push(guardar);
            respuesta.writeHead(201, { 'Content-Type': 'application/json' });
            respuesta.end(JSON.stringify(guardar));            
        });
    }
    
});

servidor.listen(3001)