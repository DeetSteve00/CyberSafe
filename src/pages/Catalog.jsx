import {Link} from 'react-router-dom';
import HomeLink from '../components/HomeLink';
import {TOTAL_DIAS,DIAS_HABILITADOS,diaDisponible,terminado} from '../storage';

const conf={clase:['Tu progreso','Avanza un día a la vez.','video'],videos:['Videos','Vuelve a ver los videos de los días desbloqueados.','video'],actividades:['Actividades','Abre las actividades de tus días disponibles.','actividad'],quiz:['Quizzes de repaso','Repasa los quizzes de los días que ya terminaste.','quiz']};

export default function Catalog({tipo}) {
    const [titulo,descripcion,paso]=conf[tipo];
    const completos=Array.from({length:DIAS_HABILITADOS},(_,i)=>i+1).filter(d=>terminado(d,'quiz')).length;
    return (<>
    <HomeLink/>
    <main>
        <h1>{titulo}</h1>
        <p>{descripcion}</p>
        <ol className={tipo==='videos'||tipo==='actividades'?'grid catalogo':'timeline recorrido'} aria-label="Días de aprendizaje">
            {Array.from({length:TOTAL_DIAS},(_,i)=>i+1).map(d=>{const disponible=diaDisponible(d)&&(tipo!=='quiz'||terminado(d,'quiz'));
                const completo=terminado(d,'quiz');
                const destino=`/${paso}/${d}${tipo==='quiz'?'?repaso=1':''}`;
                return (
                <li key={d} className="item">
                    {disponible ? 
                        <Link className={'circle '+(completo?'completado':'actual')} to={destino} aria-label={'Abrir Día '+d}>{completo?'✓':d}</Link>
                        :
                        <button className="circle bloqueado" disabled aria-label={'Día '+d+' bloqueado'}>🔒</button>
                    }
                    <span>Día {d}</span>
                </li>)
                })}
        </ol>
        <p role="status" id="estadoRecorrido">
            {tipo==='quiz'&&completos===0?'Termina el primer día para desbloquear su quiz de repaso.':completos===DIAS_HABILITADOS?'¡Completaste los 3 días disponibles! Los próximos estarán disponibles más adelante.':''}
        </p>
        </main>
    </>)
}
