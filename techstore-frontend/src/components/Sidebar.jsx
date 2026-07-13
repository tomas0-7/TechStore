import { Truck, ShieldCheck, Wrench, HeadphonesIcon } from 'lucide-react';

export default function Sidebar() {
    return (
        <aside className="sidebar">
        <h3>Beneficios</h3>
        <ul>
            <li><Truck size={20} /> Envíos rápidos</li>
            <li><ShieldCheck size={20} /> Pago seguro</li>
            <li><Wrench size={20} /> Garantía extendida</li>
            <li><HeadphonesIcon size={20} /> Soporte técnico</li>
        </ul>
        </aside>
    );
}