import React from 'react';
import '../styles/pages/NosotrosPage.css'; 
const NosotrosPage = (props) => {
    return (
        <main className="holder">
            <div className="staff">
                <h2>Staff</h2>
                <div className="personas">
                    <div className="persona">
                        <img src="img/nosotros/nosotros1.jpg" alt="Martin Benitez" />
                        <h5>Martin Benitez</h5>
                        <p>"Especialista en fuerza y acondicionamiento físico. Te guiaré a superar tus límites con entrenamientos personalizados que se adaptan a tus objetivos."</p>
                    </div>
                     <div className="persona">
                        <img src="img/nosotros/nosotros2.jpg" alt="Camila Bermudez" />
                        <h5>Camila Bermudez</h5>
                        <p>"Entrenadora en bienestar integral. Combino rutinas dinámicas con hábitos saludables para que logres un estilo de vida equilibrado."</p>
                    </div>
                     <div className="persona">
                        <img src="img/nosotros/nosotros3.jpg" alt="Laura Robledo" />
                        <h5>Laura Robledo</h5>
                        <p>"Entrenadora certificada en fitness funcional. Mi misión es ayudarte a transformar tu energía en resultados reales y duraderos."</p>
                     </div>
                     <div className="persona">
                        <img src="img/nosotros/nosotros4.jpg" alt="Diego Romero" />
                        <h5>Diego Romero</h5>
                        <p>"Coach de musculación y rendimiento. Trabajo contigo para lograr un progreso constante, seguro y motivador."</p>
                    </div>
                </div>
           </div>
        </main>
    );
}

export default NosotrosPage;