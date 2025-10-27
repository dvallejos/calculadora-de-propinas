import { type Dispatch, type SetStateAction } from "react";

const tipOptions = [
    {
        id:'tipo-0',
        value:0,
        label:'no por el momento'
    },
    {
        id:'tipo-10',
        value:0.10,
        label:'10%'
    },
    {
        id:'tipo-20',
        value:0.20,
        label:'20%'
    },
    {
        id:'tipo-50',
        value:0.50,
        label:'50%'
    }
];

type TipPercentageFormProps = {
    setTip: Dispatch<SetStateAction<number>>
}

export default function TipPercentageForm({setTip}:TipPercentageFormProps ){
    return(
        <>
            <h3 className="font-black text-2xl">Seleccione su propina</h3>
            <form>
                {tipOptions.map( tip => (
                    <div key={tip.id} className="flex gap-2">
                        <label htmlFor={tip.id}>{tip.label}</label>
                        <input
                            id={tip.id}
                            type="radio"
                            name="tip"
                            value={tip.value}
                            onChange={ e => setTip(+e.target.value)}
                        />
                    </div>
                ))}
            </form>
        </>
    )
}