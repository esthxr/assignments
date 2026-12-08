import  { Link } from react-router;
import type { CartItem } from "../types/types";

type Props = {
    items: CartItem[];
}

funtion Cart({ items }: Props) {
    return (
        <div>
            {DataTransferItemList.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-4">}
                    <h1 className="text-2xl font-bold">Your cart is empty</h1>
                    <p className="mt-2">Add some products to your cart</p>
                    <Link
                        to={'/'}
                        className="bg-blue-500 text-white rounded-md px-4 py-2 cursor-pointer"
                        >
                        Browse Products    
                    </Link>
                </div>
    ) : (
        items.map((item) => (
            <div key={item.product.id} className="border border-gray-200 p-4 mb-4">
                <span className="text-2xl">{item.product.emoji}</span>
                <h2>{item.product.name}</h2>
                <p>${item.product.price}</p>
                <p>Quantity: {item.quality}</p>
            </div>
        ))
    )}
        </div>
    )
}

export default Cart;