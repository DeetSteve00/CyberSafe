import {Link} from 'react-router-dom';
import HomeLink from '../components/HomeLink';
export default function Guide(){
    return (
    <>
        <HomeLink/>
        <main>
            <h1>Guía rápida</h1>
            <div className="panel lectura">
                <h2>Cuida tus cuentas</h2>
                <p>Usa contraseñas diferentes para cada cuenta y activa la verificación en dos pasos.</p>
                <h2>Revisa los mensajes</h2>
                <p>Si un mensaje pide tus datos con urgencia, verifica quién lo envió. Abre la aplicación o el sitio oficial por tu cuenta.</p>
                <h2>Antes de compartir</h2>
                <p>Revisa si una foto muestra tu dirección, escuela, placas u otros datos personales.</p>
                <Link className="enlace-boton" to="/actividades">Practicar</Link>
            </div>
        </main>
    </>
    )
}
