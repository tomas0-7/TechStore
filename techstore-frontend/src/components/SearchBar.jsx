import { Search } from 'lucide-react';

export default function SearchBar({ busqueda, setBusqueda }) {
    return (
        <div className="search-bar">
        <input 
            type="text" 
            placeholder="Buscar productos..." 
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
        />
        <button><Search size={18} /></button>
        </div>
    );
}