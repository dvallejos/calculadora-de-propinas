import type {MenuItem} from "../types";

type MenuItemProps = {
    item:MenuItem,
    addItem: (item:MenuItem) => void /* El void no retorna nada */
}
export default function MenuItem({item,addItem}:MenuItemProps){
    return(<button className="border-2 border-teal-400 w-full hover:bg-teal-200 cursor-pointer p-3 flex justify-between my-1 rounded-2xl"
                   onClick={ () => addItem(item) }>
        <p>{item.name}</p>
        <p className="font-black">$ {item.price}</p>
    </button>)
}