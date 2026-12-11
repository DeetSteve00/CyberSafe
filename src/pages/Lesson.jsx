import {useEffect,useState} from 'react';
import {useNavigate,useParams,useLocation} from 'react-router-dom';
import HomeLink from '../components/HomeLink';
import {diaDisponible,terminado,leer,guardar,clavePaso} from '../storage';
import {resumenDia2} from '../content';
import PhishingGame from '../components/PhishingGame';
import PasswordGame from '../components/PasswordGame';

function Plantilla({tipo}) {
    return (<>
        <h1>Día pendiente</h1>
        <p>Video → Actividad → Quiz</p>
        <section className="panel lectura">
            <h2>{tipo==='actividad'?'Actividad':'Quiz'}</h2>
            <div className="plantilla">
                {tipo==='actividad'?
                    (<>
                        <p><strong>Título:</strong> pendiente.</p>
                        <p><strong>Instrucciones:</strong> agrega aquí las instrucciones.</p>
                        <p><strong>Ejercicio:</strong> agrega aquí tu actividad.</p>
                    </>)
                        :
                    (<>
                        <p><strong>Pregunta:</strong> pendiente de agregar.</p>
                        <p>Opción A: pendiente.</p><p>Opción B: pendiente.</p>
                        <p>Opción C: pendiente.</p>
                    </>)
                }
            </div>
            </section>
    </>)
}

export default function Lesson({tipo}) {
    const {day}=useParams(),
        dia=Number(day),
        navigate=useNavigate(),
        location=useLocation(),
        repaso = tipo==='quiz' && new URLSearchParams(location.search).get('repaso')==='1';

    const [notas,setNotas] = useState(()=>leer(clavePaso(dia,'notas'))),
        [notasEstado,setNotasEstado]=useState(''),
        [videoEstado,setVideoEstado]=useState('Video pendiente de agregar.'),
        [error,setError]=useState('');
    
    const valido=diaDisponible(dia) && (!repaso||terminado(dia,'quiz'));
    useEffect(()=>{
        if(!valido) {
            navigate(repaso ? '/quiz' : '/clase', {replace:true});
            return
        }
        if(!repaso&&tipo!=='video'&&!terminado(dia,'video'))
            navigate('/video/'+dia,{replace:true});
        else if(!repaso&&tipo==='quiz'&&!terminado(dia,'actividad'))
            navigate('/actividad/'+dia,{replace:true})
    },[dia,tipo,valido,repaso,navigate]);

    if(!valido)return null;
    if(!repaso&&tipo!=='video'&&!terminado(dia,'video'))
        return null;

    if(!repaso&&tipo==='quiz'&&!terminado(dia,'actividad'))
        return null;

    function continuar() {
        if(repaso) {
            navigate('/quiz');
            return
        }
        
        const paso=tipo==='quiz'?'quiz':tipo;
        if(!guardar(clavePaso(dia,paso),'si')) {
            setError('No se pudo guardar el progreso. Permite el almacenamiento del navegador para continuar.');
            return
        }
        navigate(tipo==='video'?'/actividad/'+dia:tipo==='actividad'?'/quiz/'+dia:'/clase')
    }
    
    return (<>
        <HomeLink/>
        <main>
            {tipo==='video'?
            (<>
                <h1>Día {dia}</h1>
                <p>Video → Actividad → Quiz</p>
                <section className="panel lectura">
                    <h2>Video</h2>
                    <p>Espacio reservado para el video de este día.</p>
                    <div className="video-con-info">
                        <div className="video-columna">
                            <div className="videoBox">
                                <video 
                                    key={dia}
                                    id="leccion"
                                    controls
                                    preload="none"
                                    onError={()=>setVideoEstado(`Video pendiente: agrega video${dia}.mp4 a public/.`)} 
                                    onLoadedMetadata={()=>setVideoEstado('Video listo para reproducir.')}
                                    onEnded={()=>setVideoEstado('Video terminado. Continúa a la actividad.')}
                                >
                                    <source src={`/video${dia}.mp4`} type="video/mp4"/>
                                </video>
                            </div>
                            <p id="videoEstado" role="status">{videoEstado}</p>
                        </div>
                        {dia===2 ? 
                            (<div dangerouslySetInnerHTML={{__html:resumenDia2}}/>)
                            : 
                            (<aside className="info-video" aria-labelledby="titulo-info">
                                <h3 id="titulo-info">Información del día {dia}</h3>
                                <p>Agrega aquí la explicación escrita del tema.</p>
                                <h4>Puntos importantes</h4>
                                <ul>
                                    <li>Escribe una idea principal.</li>
                                    <li>Agrega un consejo o un ejemplo.</li>
                                </ul>
                            </aside>)
                        }
                    </div>
                </section>
                <label className="notasTitulo" htmlFor="notas">Tus notas</label>
                <textarea
                    id="notas"
                    placeholder="Escribe tus notas de este día..."
                    value={notas} 
                    onChange={e=>{
                        setNotas(e.target.value);
                        setNotasEstado(
                            guardar(clavePaso(dia,'notas'),e.target.value) ?
                            'Notas guardadas.'
                            :
                            'No se pudieron guardar. Copia tus notas antes de salir.'
                        )}
                    }
                />
                
                <p role="status" id="notasEstado">{notasEstado}</p>
                <p className="ayuda">Mientras completas la plantilla, puedes probar el recorrido con el botón.</p>
                <button id="continuar" onClick={continuar}>Continuar a la actividad →</button>
            </>)
            :
            tipo==='actividad' ?
                dia===1 ?
                    <PhishingGame onComplete={continuar}/> :
                dia===2 ?
                    <PasswordGame onComplete={continuar}/> : 
                    (<>
                        <Plantilla tipo="actividad"/>
                            <p className="ayuda">El botón permite probar el siguiente paso.</p>
                            <button id="continuar" onClick={continuar}>Continuar al quiz →</button>
                    </>) :
                    (<>
                        <h1>Día {dia}</h1>
                        <p>Video → Actividad → Quiz</p>
                        <section className="panel lectura">
                            <h2>Quiz</h2>
                            <div className="plantilla">
                                <p><strong>Pregunta:</strong> pendiente de agregar.</p>
                                <p>Opción A: pendiente.</p>
                                <p>Opción B: pendiente.</p>
                                <p>Opción C: pendiente.</p>
                            </div>
                        </section>
                        <p className="ayuda" id="ayudaQuiz">{repaso?'Modo repaso. Las preguntas de este día están pendientes de agregar a la plantilla.':'El quiz está pendiente. Este botón simula su finalización para probar el desbloqueo.'}</p>
                        <button id="continuar" onClick={continuar}>{repaso?'Volver a quizzes de repaso':'Terminar día y volver a la línea de tiempo'}</button>
                    </>)
                    }
                    <p id="estadoPaso" role="status">{error}</p>
        </main>
    </>)
}
