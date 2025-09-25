
import React from 'react';
import '../styles/pages/ContactoPage.css'; 
const ContactoPage = (props) => {
    return (
        <main className="holder contacto">
            <div>
                <h2>Contacto Rápido</h2>
                <form action="" method="" className="formulario">
                    <p>
                        <label htmlFor="nombre">Nombre</label>
                        <input type="text" />
                    </p>
                    <p>
                        <label htmlFor="email">Email</label>
                        <input type="text" />
                    </p>
                    <p>
                        <label htmlFor="telefono">Telefono</label>
                        <input type="text" />
                    </p>
                    <p>
                        <label htmlFor="mensaje">Mensaje</label>
                        <textarea></textarea>
                    </p>
                    <p className="acciones">
                        <input type="submit" value="Enviar" />
                    </p>
                </form>
            </div>
            <div className="datos">
                
            </div>
        </main>
    );
}

export default ContactoPage;