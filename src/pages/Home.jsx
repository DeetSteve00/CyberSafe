import {Link} from 'react-router-dom';
import {useState} from 'react';
import {actualizarRacha} from '../storage';

export default function Home() {
    const [racha]=useState(actualizarRacha);
    return <main>
        <div className="top">
            <span className="fire" aria-hidden="true">🔥</span>
            <div className="rachaText">
                <strong>¡Sigue así!</strong>
                <br/>
                Racha de: <span id="streak">{racha}</span> días
            </div>
        </div>
        <header className="presentacion">
            <h1>Cyber App</h1>
            <p>Aprende a cuidarte en internet, paso a paso.</p>
        </header>
        <nav className="menu" aria-label="Menú principal">
            <Link className="continuar" to="/clase">▶ Continuar clase</Link>
            <Link to="/videos">Videos</Link>
            <Link to="/actividades">Actividades</Link>
            <Link to="/quiz">Quizzes de repaso</Link>
            <Link to="/guia">Guía</Link>
        </nav>
    </main>
}
