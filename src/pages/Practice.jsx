import {useState} from 'react';
import {useParams,Link,useNavigate} from 'react-router-dom';
import HomeLink from '../components/HomeLink';
import PhishingGame from '../components/PhishingGame';

const preguntas=[
    {servicio:'Banco en línea',descripcion:'Acceso a pagos, dinero y datos personales',correcta:'personal'},
    {servicio:'Instagram',descripcion:'Red social para compartir fotos',correcta:'social'},
    {servicio:'Google Classroom',descripcion:'Plataforma para tareas y clases',correcta:'escolar'},
    {servicio:'Página desconocida de descargas',descripcion:'Sitio poco confiable',correcta:'alternativa'}
];

function Cuentas() {
    const [indice,setIndice]=useState(0),
        [puntos,setPuntos]=useState(0),
        [resultado,setResultado]=useState(''),
        [respondida,setRespondida]=useState(false);

    const p=preguntas[indice%preguntas.length];
    
    function elegir(op) {
        if(respondida) return;
        setRespondida(true);
        const bien=op===p.correcta;
        setPuntos(v=>v+(bien?1:0));
        setResultado(bien?'✔ Correcto':'❌ Incorrecto')
    }
    return (<>
        <h1>¿Qué cuenta usarías?</h1>
        <div className="panel">
            <h3>{p.servicio}</h3>
            <p>{p.descripcion}</p>
        </div>
        <div style={{marginTop:16}}>
            {
                ['personal','social','escolar','alternativa']
                .map(x => 
                    <button
                        key={x}
                        style={{margin:4}}
                        disabled={respondida}
                        onClick={()=>elegir(x)}
                    >
                        {x[0].toUpperCase()+x.slice(1)}
                    </button>
                )
            }
        </div>
        <h2>{resultado}</h2>
        <h3>Puntos: {puntos}</h3>
        {respondida && <button onClick={()=>{setIndice(v=>v+1);setRespondida(false);setResultado('')}}>Siguiente pregunta →</button>}
    </>)
}

function Medidor() {
    const [clave,setClave]=useState('');
    const fuerza=[clave.length>=8,/[A-Z]/.test(clave),/[0-9]/.test(clave),/[^A-Za-z0-9]/.test(clave)].filter(Boolean).length;
    return (<>
        <h1>Comprobador de contraseña ficticia</h1>
        <p>No ingreses contraseñas reales. El indicador es únicamente un ejercicio simplificado.</p>
        <input className="password-input" type="password" value={clave} onChange={e=>setClave(e.target.value)}/>
        <div style={{height:18,background:'#edf2f7',borderRadius:10,overflow:'hidden'}}>
            <div style={{height:'100%',width:clave?(fuerza||1)*25+'%':'0%',background:['red','red','orange','yellow','lime'][fuerza]}}/>
        </div>
        <p>{clave?['Contraseña débil','Contraseña débil','Contraseña media','Contraseña buena','Contraseña fuerte'][fuerza]:''}</p>
    </>)
}

export default function Practice() {
    const {type}=useParams(),
        navigate=useNavigate();
    
    return (<>
        <HomeLink/>
        <main>
            {type==='phishing' ?
            <PhishingGame onComplete={()=>navigate('/')}/>
            : type==='cuentas' ? <Cuentas/>
            : type==='contrasena' ? <Medidor/>
            : (<>
                <h1>Prácticas</h1>
                <p><Link to="/practica/phishing">Phishing</Link></p>
                <p><Link to="/practica/cuentas">Cuentas</Link></p>
                <p><Link to="/practica/contrasena">Contraseñas</Link></p>
            </>)
            }
        </main>
    </>)
}
