import {Link} from 'react-router-dom';

export default function HomeLink() {
    return <nav><Link className="home" to="/" aria-label="Volver al inicio">🏠</Link></nav>
}
