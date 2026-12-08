import { Link, NavLink } from 'react-router';
import ShopIcon from '../../icons/ShopIcon';
import CartIcon from '../../icons/CartIcon';

function SiteHeader({ itemsCount }: { itemsCount: number }) {
    return (
        <header className = "bg-blue-200 shadow-sm">
            <div className = "mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
                <Link to="/" className = "text-blue-500 text-lg font-bold flex items-center gap-2">
                    <ShopIcon className = "w-6 h-6"/>
                    Mini Shop
                </Link>
                <nav className = "flex items-center gap-4 text-sm">
                    <NavLink
                        to="/"
                        className = {({ isActive }) =>
                            isActive ? 'font-semibold underline' : 'hover: underline'
                        }
                    >
                        Shop
                    </NavLink>
                    <NavLink
                        to="/cart">
                            className = {({ isActive }) =>
                                `flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-full ${isActive ? 'font-semibold underline' : 'hover:underline'}`
                        }
                        <CartIcon className = "w-4 h-4" />({itemsCount})
                    </NavLink>
                </nav>
            </div>
        </header>
    )
}

export default SiteHeader;