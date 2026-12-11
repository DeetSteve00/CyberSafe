import {useState} from 'react';
import {correoPractica} from '../content';

const pistas={
    urgencia:'La amenaza de suspensión busca que actúes sin pensar. La urgencia es una señal para verificar el mensaje.',
    remitente:'El nombre dice Banco Ejemplo, pero el correo usa validacion-cuentas.example. Comprueba la dirección completa con una fuente oficial.',
    enlace:'El dominio es validacion-cuentas.example; banco-ejemplo es solo un subdominio. Que aparezca el nombre del banco no demuestra que el enlace sea oficial.',
    datos:'Pedir tu contraseña y tu código de verificación por correo es una señal de peligro. No los compartas.'
};

export default function PhishingGame({onComplete}) {
    const [encontrados,setEncontrados]=useState([]);
    const [feedback,setFeedback]=useState('Selecciona una parte del correo para revisarla.');
    const completo=encontrados.length===4;
    
    function seleccionar(e){
        const el=e.target.closest('[data-senal]');
        if(!el)return;
        const senal=el.dataset.senal;
        if(!Object.prototype.hasOwnProperty.call(pistas,senal)) {
            setFeedback('Esa frase por sí sola no demuestra phishing. Revisa el remitente, el enlace, la presión para actuar y los datos que solicita.');
            return
        }
        const ya=encontrados.includes(senal);
        if(!ya) setEncontrados(prev=>[...prev,senal]);
        setFeedback((ya?'Ya encontraste esta señal. ':'✓ ')+pistas[senal])
    }
    
    function teclado(e) {
        if((e.key==='Enter'||e.key===' ') && e.target.closest('[data-senal]')) {
            e.preventDefault();
            seleccionar(e)
        }
    }
            
    return (<>
        <p className="ayuda">Día 1 · Actividad</p>
        <h1>¿Puedes detectar el engaño?</h1>
        <p>Toca directamente las partes sospechosas del correo. Encuentra las <strong>4 señales de phishing</strong> y descubre por qué son una alerta.</p>
        <div className="phishing-stats">
            <span>Señales encontradas: <strong id="aciertos">{encontrados.length} de 4</strong></span>
            <button type="button" onClick={()=>{setEncontrados([]);setFeedback('Selecciona una parte del correo para revisarla.')}}>Reiniciar</button>
        </div>
        <div 
            onClick={seleccionar}
            onKeyDown={teclado}
            ref={node=>{
                if(node) node.querySelectorAll('[data-senal]').forEach(el=>{
                    const ok=encontrados.includes(el.dataset.senal);
                    el.classList.toggle('encontrado',ok);
                    el.setAttribute('aria-pressed',String(ok))
                })
            }}
            dangerouslySetInnerHTML={{__html:correoPractica}}
        />
        
        <p id="explicacion" className="phishing-feedback" role="status" aria-live="polite">{feedback}</p>
        {completo && <section id="resumenPhishing" className="panel lectura">
            <h2>¡Encontraste las 4 señales!</h2>
            <p>No respondas ni uses el enlace del mensaje. Abre el sitio oficial por tu cuenta para verificar la solicitud.</p>
            </section>
        }
        <button id="continuar" disabled={!completo} onClick={onComplete}>{completo?'Continuar al quiz →':'Encuentra las 4 señales para continuar'}</button>
    </>)
}
