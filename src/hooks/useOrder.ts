import {useState} from "react";
import type {OrderItem,MenuItem} from '../types';

/*
En React con TypeScript, los custom hooks (o hooks personalizados) son funciones reutilizables que
te permiten extraer lógica de estado o efectos de un componente para usarla en otros componentes,
sin repetir código.

🧠 Concepto

Un custom hook:
Es una función JavaScript/TypeScript cuyo nombre debe empezar con use (por ejemplo, useFetch, useForm, useAuth).
Puede usar otros hooks de React como useState, useEffect, useMemo, etc.
No puede ser llamado dentro de bucles, condiciones o funciones anidadas — sigue las mismas reglas que los hooks normales.

*/
export default function useOrder(){

    const [order,setOrder] = useState<OrderItem[]>([]);
    const [tip,setTip] = useState(0);

    const addItem = ( item:MenuItem ) => {
        const itemExist = order.find( orderitem => orderitem.id === item.id);
        if(itemExist){
            const updateOrder = order.map( orderitem => orderitem.id === item.id ? {...orderitem,quantity: orderitem.quantity + 1 }: orderitem);
            setOrder(updateOrder);
        }else{
            const newItem = {...item,quantity:1};
            setOrder([...order,newItem]);
        }
    }

    const removeItem = (id:MenuItem['id']) => {
        setOrder(order.filter( item => item.id != id));
    }


    return{
        addItem,
        removeItem,
        order,
        tip,
        setTip
    }
}