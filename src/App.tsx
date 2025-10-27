import { menuItems } from "./data/db.ts";
import MenuItem from "./components/MenuItem.tsx";
import useOrder from "./hooks/useOrder.ts";
import OrderContent from "./components/OrderContent.tsx";
import TipPercentageForm from "./components/TipPercentageForm.tsx";
function App() {
    const { addItem, removeItem,order,tip,setTip} = useOrder();

    return (
        <>
            <header className="bg-teal-400 py-5">
                <h1 className="text-center text-4xl font-black"> Calculadora de Propinas y Consumo </h1>
            </header>

            <main className="max-w-7xl mx-auto py-20 grid 2xl md:grid-cols-2 gap-2">
                <div>
                    <h2 className="text-4xl font-black">Menú</h2>
                    {menuItems.map( item => (
                        <MenuItem
                            key={item.id}
                            item={item}
                            addItem={addItem}
                        />
                    ))}
                </div>
                <div className="pt-10 pl-4">

                    <OrderContent
                        order={order}
                        removeItem={removeItem}
                        tip={tip}
                    />
                    <TipPercentageForm
                        setTip={setTip}
                    />
                </div>
            </main>
        </>
    )
}

export default App
