import React from 'react';
import '../styles/pages/EspecialidadesPage.css'; 
const EspecialidadesPage = (props) => {
    return (
        <section className="holder">
            <h2>Especialidades</h2>
            <div className="Especialidades">
                <h3>Musculacion y Fuerza</h3>
                 <img src="img/especialidades/musculacion.jpg" ></img> 
                 <p>Enfocada en el desarrollo muscular y el aumento de la fuerza. Se trabaja con pesas libres, máquinas y rutinas personalizadas para lograr resultados efectivos.</p>
                <hr />
            </div>
            <div className="Especialidades">
                <h3>Entrenamiento Funcional</h3>
                 <img src="img/especialidades/entrenamiento.jpg" ></img>
                <p>Basado en ejercicios que simulan movimientos cotidianos, mejora la resistencia, la coordinación y la movilidad. Ideal para quienes buscan un acondicionamiento integral.</p>
                <hr />
            </div>
            <div className="Especialidades">
                <h3>Clases de Cardio</h3>
                 <img src="img/especialidades/cardio.jpg"></img> 
                <p>Incluye actividades como spinning, aeróbicos y HIIT. Son perfectas para quemar calorías, mejorar la salud cardiovascular y aumentar la energía diaria. </p>
                <hr />
            </div>
        </section>
    );
}

export default EspecialidadesPage;