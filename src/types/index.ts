export type MenuItem = {
    id:number,
    name:string,
    price:number
}
/*
* MenuItem & al agregar de esta manera tomamos todo lo que tiene MenuItem
* y lo asignamos la nuevo type
* */
export type OrderItem = MenuItem & {
    quantity: number,
}