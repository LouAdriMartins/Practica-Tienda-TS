/*********************************************************************************
                        PRACTICA 'CREAR UNA TIENDA' - POO-TS
**********************************************************************************
I) class Item, que contenga las siguientes propiedades:
    - nombre
    - precio
    - id
    - descripcion

    * Crear un método:
        1- Mostrar item: Mostrará por consola el mensaje: {nombre} es {descripcion} y cuesta ${precio} Rupias

II) Herencia ItemTienda extends Item: Agregar las siguientes propiedades:
    - stock

    * Crear métodos:
        1- setStock(nuevo_stock) y va a guardar el nuevo stock como valor de stock

IIi) class Tienda, que contenga las siguientes propiedades:
    - nombre
    - cantidad_dinero_en_cuenta
    - items: ItemTienda[]
    - id

    * Crear métodos:
        1- buscarItemPorId(id_item_buscado)
            - Buscar en la lista de items el item buscado y devolverá el mismo, sino devolverá null
        2- eliminarPorId(id_item_buscado): boolean
            - Eliminar el item con el id recibido
        3- modificarStockItem(item : ItemTienda, cantidad)
            -checkear que la cantidad a decrementar sea menor o igual que el stock del item con el id buscado
            -Si es menor decrementar el stock del item utilizando setStock
                item = this.buscarItemPorId(id)
                if(item.stock >= cantidad_decrementar){
                    item.setStock(item.setStock - cantidad)
                }
        4- vender(id_item_a_vender cantidad_vendida)
            -Buscar el item en la lista de items, si existe lo va a decrementar usando modificarStockItem y incrementara su cantidad de dinero por la (cantidad_vendida * precio * margen_ganancia)
            -Si no hay item con ese id lanzar mensaje de error "Producto no encontrado"
            -Si el stock del item es 0 lanzar mensaje de error "Producto agotado"
        5- comprar(nuevo_item: Item, cantidad: number, margen_gancia: number)
            -Calcular el costo de la operacion y en caso de ser mayor a la cantidad de dinero en cuenta lanzar un error por consola diciendo, no se puede realizar la operacion, motivo: no hay dinero suficiente
            -Crear un ItemTienda a partir de Item
            -pushear a la lista de items
*/

console.log("ACTIVIDAD 3: Herencia de clases")

// **** Creo mi clase Item ****
class Item {
    nombre: string
    precio: number
    id: number
    descripcion: string
    constructor(nombre: string, precio: number, id: number, descripcion: string) {
        this.nombre = nombre
        this.precio = precio
        this.id = id
        this.descripcion = descripcion
    }
    
    mostrarItem(): void {
        console.log(`${this.nombre} es ${this.descripcion} y cuesta $${this.precio} Rupias`)
    }
}

// *** Creo mi herencia de clase item con las nuevas propiedades ***
// Esta nueva clase hereda entonces las propiedades de la clase Item y también sus métodos. Pero es especial porque agrega una nueva propiedad 'stock' y un nuevo método 'setStock' para actualizar el stock del item.
// La principal idea de esto es que ahora la tienda ya no va a tener los items de la clase Item, sino que va a tener los items de la clase ItemTienda, que son los mismos pero con una propiedad adicional (stock) y un método adicional (setStock).
class ItemTienda extends Item {
    // Agrego las propiedades especiales (adicionales) que va a tener la clase ItemTienda
    stock: number
    // Creo igualmente la funcion constructora para inicializar las propiedades de la clase padre y las de la clase hija
    constructor(nombre: string, precio: number, id: number, descripcion: string, stock: number) {
        super(nombre, precio, id, descripcion) // Llamo al constructor de la clase padre Item para inicializar sus propiedades
        this.stock = stock // Inicializo la nueva propiedad 'stock'
    }
    // Método para establecer el stock
    setStock(nuevo_stock: number): void {
        this.stock = nuevo_stock // Actualizo el stock con el nuevo valor
        console.log(`Nuevo stock para ${this.nombre}: ${this.stock}`)
    }
}
// Instancio mi clase ItemTienda (ya no usaría Item porque ahora la tienda va a tener items de tipo ItemTienda)
const itemTienda_1 = new ItemTienda ('Remera', 15000, 1, 'Remera de algodón', 20)
const itemTienda_2 = new ItemTienda ('Pantalón', 25000, 2, 'Pantalón de gabardina', 15)
const itemTienda_3 = new ItemTienda ('Vestido', 30000, 3, 'Vestido de seda', 5)
const itemTienda_4 = new ItemTienda ('Campera', 40000, 4, 'Campera de cuero', 10)

// *** Creo mi clase Tienda ***
// Ahora quiero que la tienda tenga items de tipo ItemTienda, por lo que en vez de usar Item como tipo de los items, uso ItemTienda
class Tienda {
    nombre: string
    cantidad_dinero_en_cuenta: number
    id: number
    items: ItemTienda[] = []
    constructor(nombre: string, cantidad_dinero_en_cuenta: number, id: number) {
        this.nombre = nombre
        this.cantidad_dinero_en_cuenta = cantidad_dinero_en_cuenta
        this.id = id
    }

    // Método para buscar un item por su id
    buscarItemPorId(id_item_buscado: number) : ItemTienda | null {
        for (const item of this.items) {
            if (item.id === id_item_buscado) {
                return item
            }
        }
        return null
    }

    // Método para eliminar un item por su id
    eliminarPorId(id_item_buscado: number): boolean {
        const itemEliminado = this.items.find(item => item.id === id_item_buscado)
        const cantidadInicial = this.items.length
        this.items = this.items.filter(item => item.id !== id_item_buscado)
        if (this.items.length < cantidadInicial) {
            console.log(`Item ${itemEliminado?.nombre} con id ${id_item_buscado} eliminado correctamente.`)
            return true
        } else {
            console.error(`Error: No se encontró un item con id ${id_item_buscado}.`)
            return false
        }
    }

    // Método para modificar el stock de un item por su id
    // Este método busca el item por su id y modifica su stock usando el método setStock
    modificarStockItemPorId(item: ItemTienda, cantidad: number): boolean {
        if (item.stock >= cantidad) {
            item.setStock(item.stock - cantidad) // Uso el método setStock de la clase ItemTienda para actualizar el stock
            console.log(`Stock actualizado para ${item.nombre}: ${item.stock}`)
            return true
        }
        else {
            console.error(`Error: No se puede reducir el stock de ${item.nombre} a ${cantidad}. Stock actual: ${item.stock}`)
            return false
        }
    }

    // Método para vender un item (va a ser modificado para usar ItemTienda)
    /*
    vender(id_item_a_vender: number): void {
        const item = this.buscarItemPorId(id_item_a_vender)
        if (!item) {
            console.error("Producto no encontrado")
            return
        }
        this.eliminarPorId(id_item_a_vender)
        this.cantidad_dinero_en_cuenta += item.precio
        console.log(`Vendido: ${item.nombre} por $${item.precio} Rupias, dinero en cuenta actualizado: $${this.cantidad_dinero_en_cuenta}`)
    }
    */
}

// Instancio mi clase Tienda
const tienda_1 = new Tienda('Tienda de Ropa', 100000, 1)

// pusheo mis items de tipo ItemTienda a la tienda para tenerlos disponibles
tienda_1.items.push(itemTienda_1)
tienda_1.items.push(itemTienda_2)
tienda_1.items.push(itemTienda_3)
tienda_1.items.push(itemTienda_4)

console.log("Detalles de la tienda:")
console.log(tienda_1)