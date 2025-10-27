
import type { OrderItem, MenuItem } from "../types";
import { formatCurrency } from "../helpers";
import { Trash2 } from "lucide-react";
import OrderTotals from "./OrderTotals.tsx";

type OrderContentProps = {
    order: OrderItem[],
    removeItem: (id: MenuItem['id']) => void,
    tip:number
};

export default function OrderContent({ order,removeItem,tip }: OrderContentProps) {


    return (
        <>
            <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-teal-400 text-gray-700 uppercase text-sm">
                <tr>
                    <th className="text-left px-4 py-3 font-semibold">Product</th>
                    <th className="text-center px-4 py-3 font-semibold">Quantity</th>
                    <th className="text-left px-4 py-3 font-semibold">Price</th>
                    <th className="text-right px-4 py-3 font-semibold">Subtotal</th>
                    <th className="text-center px-4 py-3 font-semibold">Remove</th>
                </tr>
                </thead>

                <tbody className="divide-y divide-gray-200">
                {order.length === 0 ? (
                    <tr className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 text-gray-800 text-center" colSpan={5}>
                            Aún no hay elementos agregados
                        </td>
                    </tr>
                ) : (
                    order.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-4 py-3 text-gray-800">{item.name}</td>

                            <td className="px-4 py-3 text-center">
                                <div className="inline-flex items-center border rounded-md overflow-hidden">
                                    <button
                                        className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold transition cursor-pointer"

                                    >
                                        -
                                    </button>
                                    <span className="px-4 py-1 text-gray-900 font-medium select-none ">
                                            {item.quantity}
                                        </span>
                                    <button
                                        className="px-3 py-1 bg-teal-400 hover:bg-teal-600 text-white font-semibold transition cursor-pointer"
                                    >
                                        +
                                    </button>
                                </div>
                            </td>

                            <td className="px-4 py-3 text-gray-800">{formatCurrency(item.price)}</td>
                            <td className="px-4 py-3 text-right text-gray-900 font-medium">
                                {formatCurrency(item.price * item.quantity)}
                            </td>

                            <td className="px-4 py-3 text-center">
                                <button
                                    className="p-2 bg-red-100 hover:bg-red-200 rounded-md text-red-600 hover:text-red-700 transition cursor-pointer"
                                    onClick={() => removeItem(item.id)}
                                    title="Eliminar producto"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </td>
                        </tr>
                    ))
                )}
                </tbody>
                <OrderTotals
                    order={order}
                    tip={tip}
                />
            </table>

        </>
    );
}
