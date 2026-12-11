import { useState } from 'react';
const reglas = ['Al menos 8 caracteres', 'Una letra mayúscula', 'Un número', 'Un símbolo'];

export default function PasswordGame({ onComplete }) {
    const [clave, setClave] = useState(''),
          [mostrar, setMostrar] = useState(false); 

    const checks = [clave.length >= 8, /[A-Z]/.test(clave), /[0-9]/.test(clave), /[^A-Za-z0-9\s]/.test(clave)];
    const total = checks.filter(Boolean).length;
    
    return (<>
        <h1>Practica con una contraseña ficticia</h1>
        <p>Día 2 · Actividad</p>
        <section className="panel lectura">
            <p>No escribas contraseñas reales. Este ejercicio solo revisa algunas características; no garantiza seguridad.</p>
            <label htmlFor="password">Contraseña ficticia</label>
            <input className="password-input" type={mostrar ? 'text' : 'password'} id="password" autoComplete="off" placeholder="Inventa una contraseña para practicar" value={clave} onChange={e => setClave(e.target.value)} />
            <label className="mostrar-clave">
                <input type="checkbox" checked={mostrar} onChange={e => setMostrar(e.target.checked)} /> 
                Mostrar contraseña
            </label>
            <p>Completa las cuatro características del ejercicio:</p>
            <ul id="requisitosClave">
                {reglas.map((r, i) => <li key={r}>{checks[i] ? '✓ ' : '○ '}{r}</li>)}
            </ul>
            <progress id="progresoClave" max="4" value={total} aria-label="Características completadas" />
            <p id="resultadoClave" role="status">{total} de 4 características</p>
        </section>
        
        {total === 4 && 
            <section id="resumenClave" className="panel">
                <h2>¡Ejercicio completado!</h2>
                <p>Ya puedes continuar al quiz.</p>
            </section>
        }

        <button id="continuar" disabled={total !== 4} onClick={onComplete}>
            {total === 4 ? 'Continuar al quiz →' : 'Completa el ejercicio para continuar'}
        </button>
    </>)
}
