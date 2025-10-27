import {formatCurrency} from "../helpers";
import type {OrderItem} from "../types";
import {useMemo} from "react";
type OrderContentProps = {
    order: OrderItem[],
    tip:number
};
export default function OrderTotals({order,tip}:OrderContentProps) {
    const subtotalAmout = useMemo( () => order.reduce((total, item) => total + item.price * item.quantity, 0),[order] );
    const propina = (subtotalAmout * tip);

    const total = subtotalAmout + propina;
    return(
        <>
            <tfoot className="bg-teal-400 text-gray-800 font-semibold">
            <tr>
                <td colSpan={4} className="px-4 py-3 text-right">
                    Subtotal
                </td>
                <td className="px-4 py-3 text-right">{formatCurrency(subtotalAmout)}</td>
            </tr>
            <tr>
                <td colSpan={4} className="px-4 py-3 text-right">
                    Propina
                </td>
                <td className="px-4 py-3 text-right">{formatCurrency(propina)}</td>
            </tr>
            <tr>
                <td colSpan={4} className="px-4 py-3 text-right">
                    Total a Pagar
                </td>
                <td className="px-4 py-3 text-right">{formatCurrency(total)}</td>
            </tr>
            </tfoot>
        </>
    )
}