import { ShoppingCart } from 'lucide-react';

export default function Cart({ cartCount }) {
    return (
        <div className="cart-icon">
        <ShoppingCart size={24} />
        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </div>
    );
    }