import React from 'react';
import '../styles/pages/HomePage.css'; 
const HomePage = (props) => {
    return (
        <main className="holder">
            <div className="bienvenidos"></div>
            <img src="img/lugar.png" width="700" class="imagen-centrada" alt='vital fitness'></img>
                <h1>¡BIENVENIDO A VITAL FITNESS! </h1>
                <p><h2>
Nos alegra que formes parte de nuestra comunidad dedicada al bienestar y la superación personal. Aquí encontrarás un espacio moderno, equipado con tecnología de punta y acompañado por entrenadores profesionales que te guiarán en cada paso de tu camino. Nuestro objetivo es ayudarte a alcanzar tus metas, mantenerte motivado y disfrutar del proceso. 
Tu transformación comienza hoy… y comienza en Vital Fitness.</h2></p>
        

           </main>
    );
}



export default HomePage;