import {Routes,Route,Navigate,useLocation} from 'react-router-dom';
import {useEffect} from 'react';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Guide from './pages/Guide';
import Lesson from './pages/Lesson';
import Practice from './pages/Practice';
export default function App() {
    const location = useLocation();
    useEffect(()=>{document.body.className=location.pathname==='/'?'inicio':'';},[location.pathname]);
    return(
    <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/clase" element={<Catalog tipo="clase"/>}/>
        <Route path="/videos" element={<Catalog tipo="videos"/>}/>
        <Route path="/actividades" element={<Catalog tipo="actividades"/>}/>
        <Route path="/quiz" element={<Catalog tipo="quiz"/>}/>
        <Route path="/guia" element={<Guide/>}/>
        <Route path="/video/:day" element={<Lesson tipo="video"/>}/>
        <Route path="/actividad/:day" element={<Lesson tipo="actividad"/>}/>
        <Route path="/quiz/:day" element={<Lesson tipo="quiz"/>}/>
        <Route path="/practica/:type" element={<Practice/>}/>
        <Route path="*" element={<Navigate to="/" replace/>}/>
    </Routes>)
}
