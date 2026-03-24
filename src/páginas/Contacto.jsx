import { useId, useState, useRef } from "react"
import { Menu } from "../componentes/Menu.jsx"

export const Contacto = () => {
    const urlApi = "http://localhost:3001/datos" //"https://jsonplaceholder.typicode.com/posts"
    const nombre = useId()
    const mensaje = useId()

    const inputNombre = useRef("")
    const inputMensaje = useRef("")

    const [mensajes, setMensajes] = useState([])

    const handleSubmit = async (evento) => {
        evento.preventDefault();
       const usar = new FormData(evento.target)
        const formulario = {
            "userId": 1,
            "correo": usar.get(nombre),
            "mensaje": usar.get(mensaje)
        }

        /*const enviar = new FormData()
        for (const key in formulario) {
            enviar.append(key, formulario[key])
        }*/
        const envio = await fetch(urlApi, {
            method: "POST",
            body: JSON.stringify (formulario),
            headers: {
                "Content-Type": "application/json; charset=UTF-8"
            }
        });
        const { titulo, cuerpo } = await envio.json()
        const consulta = await fetch(`${urlApi}`, {method: "GET"})
        const datos = await consulta.json()
        console.log({datos});
        setMensajes(datos)
        evento.target.reset()
        
        
    }
    return (
        <>
            <Menu />
            <h1 className="db-title">Envía un mensaje al Maestro Roshi</h1>
            <form className="contacto" action="/" onSubmit={handleSubmit} method="post">
                <label htmlFor="correo">Tu Correo (Capsule Corp ID)</label>
                <input 
                    type="text" 
                    name={nombre}
                    ref={inputNombre} 
                    id="correo" 
                    placeholder="bulma@capsulecorp.com" 
                    required
                />
                
                <label htmlFor="mensaje">Mensaje para el Torneo de las Artes Marciales</label>
                <textarea 
                    name={mensaje}
                    ref={inputMensaje}  
                    id="mensaje"
                    placeholder="Hola Maestro, busco las esferas..."
                    rows="5"
                ></textarea>
                
                <button>¡Enviar con un Kamehameha!</button>
            </form>
            <div>
                {
                    mensajes.map(
                        m => {
                            return <div style={{ borderRadius: "50px", backgroundColor:"#1b2e5a", padding:"30px", minHeight:"5lh"}}>
                                {m.correo}
                                <hr />
                                {m.mensaje}
                            </div>
                        }
                    )
                }
            </div>
        </>
    )
}
