//console.log("Hola mundo");

/* 
Pais:
nombre
cantidad_hab
continente
territorio
moneda
capital
Hagan 3 paises con typescript
*/

/*interface PaisInterface {
    nombre: string;
    cantidad_hab: number;
    continente: string;
    territorio: number;
    moneda: string;
    capital: string;
}

const pais1: PaisInterface = {
    nombre: "Argentina",
    cantidad_hab: 45000000,
    continente: "América",
    territorio: 2780000,
    moneda: "Peso argentino",
    capital: "Buenos Aires"
}

const pais2: PaisInterface = {
    nombre: "España",
    cantidad_hab: 48000000,
    continente: "Europa",
    territorio: 506030,
    moneda: "Euro",
    capital: "Madrid"
}

const pais3: PaisInterface = {
    nombre: "Japón",
    cantidad_hab: 126000000,
    continente: "Asia",
    territorio: 377974,
    moneda: "Yen",
    capital: "Tokio"
}

console.log(pais1)
console.log(pais2)
console.log(pais3)*/

/*crear dos objetos item:
nombre
valor
nivel

cada personaje contiene un item
personaje:
nombre
item
dinero

interface ItemInterface {
    nombre: string;
    valor: number;
    nivel: number;
    id?: number; // Propiedad opcional para el id del item
}

interface PersonajeInterface {
    nombre: string;
    item: ItemInterface;
    dinero: number;
}

const item1: ItemInterface = {
    nombre: "Espada",
    valor: 150,
    nivel: 1
}

const item2: ItemInterface = {
    nombre: "Escudo",
    valor: 100,
    nivel: 2
}

const personaje1: PersonajeInterface = {
    nombre: "Guerrero",
    item: item1,
    dinero: 200
}

const personaje2: PersonajeInterface = {
    nombre: "Mago",
    item: item2,
    dinero: 300
}
console.log(personaje1)
console.log(personaje2)*/

/* 
Agregar a la interface de Item la propiedad id
Tienda:
-nombre
-dinero_en_cuenta
-items_en_venta (Lista de items)
-id
Crear una tienda que tenga 5 items
Crear una funcion llamada vender(tienda (el objeto tienda), id_item )
    -Si el item no existe lazar un error por consola ("Error: Item no existe")
    -Debera eliminar el item de la lista items en venta
    -Debera incrementar el dinero en cuenta por el valor del item vendido
*/
/* 
const kiosco_1 = {
    id: 1,
    nombre,
    dinero_en_cuenta: 10,
    items_en_venta: [
        {
        name: 'Pipas 150gr',
        valor: 1000,
        nivel: 1,
        id: 344
        }
    ]
}
vender(kiosco_1, 344)
-Eliminar las pipas del objeto kiosko_1
-Aumentar el dinero en cuenta de la tienda en 1000
*/

/*interface ItemInterface {
    nombre: string;
    valor: number;
    nivel: number;
    id: number;
}

interface TiendaInterface {
    nombre: string;
    dinero_en_cuenta: number;
    items_en_venta: ItemInterface[];
    id: number;
}


function buscarItem(tienda: TiendaInterface, id_item: number): null | ItemInterface {
    for (const item of tienda.items_en_venta) {
        if (item.id === id_item) {
        return item
        }
    }
    return null
}

function vender(tienda: TiendaInterface, id_item: number): void {
    const item_buscado: null | ItemInterface = buscarItem(tienda, id_item)
    //Buscar en tienda el item con el id buscado, si no existe tirar mensaje de error por consola
    if (!item_buscado) {
        console.error('Item no existe')
        return
    }
    //Eliminar item de la tienda
    tienda.items_en_venta = tienda.items_en_venta.filter(item => item.id !== id_item)
    //Incrementar el dinero_en_cuenta
    tienda.dinero_en_cuenta += item_buscado.valor

}

const maxikiosko: TiendaInterface = {
    id: 2,
    nombre: "Maxikiosko",
    dinero_en_cuenta: 10,
    items_en_venta: [
        {
        name: 'Pipas 150gr',
        valor: 1000,
        nivel: 1,
        id: 344
        }
    ]
}

vender(maxikiosko, 344)
console.log(maxikiosko)*/

/* 
Crear la class Item
    -nombre
    -precio
    -id
    -descripcion

    -Crear un metodo:
        -Mostrar item: Mostrara por consola el mensaje: {nombre} es {descripcion} y cuesta ${precio} Rupias

Crear la class Tienda
    -nombre
    -cantidad_dinero_en_cuenta
    -items: Item[],
    -id

    -Crear metodos:
    -buscarItemPorId(id_item_buscado) 
        -buscar en la lista de items el item buscado y devolvera el mismo, sino devolvera null
    -eliminarPorId(id_item_buscado): boolean
        -eliminar el item con el id recibido
    -vender(id_item_vendido) 
        -Buscar el item en la lista de items, si existe lo va a eliminar y incrementara su cantidad de dinero en cuenta igual al precio del item
        -Si no hay item con ese id lanzar mensaje de error "Producto no encontrado"
    
    Crear una herencia ItemTienda extends Item
    -stock
    -setStock(nuevo_stock) y va a guardar el nuevo stock como valor de stock

    - modificarStockItemPorId(id_item_buscado, cantidad)
        -checkear que la cantidad a decrementar sea menor o igual que el stock del item con el id buscado
        -Si es menor decrementar el stock del item utilizando setStock
        item = this.buscarItemPorId(id)
        if(item.stock >= cantidad_decrementar){
            item.setStock(item.stock - cantidad_decrementar)
        }



*/

/*class Item {
    // propiedades de la clase Item
    nombre: string
    precio: number
    id: number
    descripcion: string
    // El constructor se usa para inicializar las propiedades de la clase
    constructor(nombre: string, precio: number, id: number, descripcion: string) {
        // Los condicionales se crean antes de asignar las propiedades para validar que no estén vacías
        if (!nombre || !precio || !id || !descripcion) {
            console.error("Error: Todos los campos son obligatorios")
        }
        this.nombre = nombre
        this.precio = precio
        this.id = id
        this.descripcion = descripcion
    }
    // Las clases además de tener propiedades, pueden tener métodos que realicen acciones
    mostrarItem(): void {
        console.log(`${this.nombre} es ${this.descripcion} y cuesta $${this.precio} Rupias`)
    }
}*/

/*class Tienda {
    nombre: string
    dinero_en_cuenta: number
    id: number
    items_en_venta: Item[] = []
    constructor(nombre: string, dinero_en_cuenta: number, id: number) {
        if (!nombre || !dinero_en_cuenta || !id) {
            console.error("Error: Todos los campos son obligatorios")
        }
        this.nombre = nombre
        this.dinero_en_cuenta = dinero_en_cuenta
        this.id = id
    }
    buscarItemPorId(id_item_buscado: number): Item | null {
        for (const item of this.items_en_venta) {
            if (item.id === id_item_buscado) {
                return item
            }
        }
        return null
    }
    eliminarPorId(id_item_buscado: number): boolean {
        const item_existente = this.buscarItemPorId(id_item_buscado)
        if (!item_existente) {
            return false
        }
        this.items_en_venta = this.items_en_venta.filter(
            item => item.id !== id_item_buscado
        )
        return true
    }
    vender(id_item_vendido: number): void {
        const item_buscado = this.buscarItemPorId(id_item_vendido)
        if (!item_buscado) {
            console.error("Error: Producto no encontrado")
            return
        }
        this.eliminarPorId(id_item_vendido)
        console.log(`Vendido: ${item_buscado.nombre} por $${item_buscado.precio} Rupias`)
        this.dinero_en_cuenta += item_buscado.precio
    }
    modificarStockItemPorId(id_item_buscado: number, cantidad: number, tienda: Tienda): void {
        const item = tienda.buscarItemPorId(id_item_buscado)
        if (item && item instanceof ItemTienda) { // Verificar que el item existe y es de tipo ItemTienda
            if (item.stock >= cantidad) {
                item.setStock(item.stock - cantidad)
                console.log(`Stock de ${item.nombre} modificado. Nuevo stock: ${item.stock}`)
            } else {
                console.error("Error: No hay suficiente stock para decrementar")
            }
        } else {
            console.error("Error: Item no encontrado o no es de tipo ItemTienda")
        }
    }  
}

// Crear una clase ItemTienda que herede de Item
class ItemTienda extends Item {
    stock: number
    constructor(nombre: string, precio: number, id: number, descripcion: string, stock: number) {
        super(nombre, precio, id, descripcion) // Llamar al constructor de la clase padre Item heredada
        this.stock = stock
    }
    // Método para establecer el stock, asegurando que no sea negativo
    setStock(nuevo_stock: number): void {
        if (nuevo_stock < 0) {
            console.error("Error: El stock no puede ser negativo")
            return
        }
        this.stock = nuevo_stock
    }
}*/

// Creando instancias de Item y Tienda
/*const item1 = new Item("Papas Fritas", 150, 1, "Papas fritas de 200g")
const item2 = new Item("Galletas", 200, 2, "Galletas de chocolate")
const item3 = new Item("Facturas", 100, 3, "Con crema o media luna")

const tienda1 = new Tienda("Almacen Felipe", 1000, 1)

const itemTienda1 = new ItemTienda("Bebida Energética", 250, 4, "Bebida energética de 500ml", 50)
const itemTienda2 = new ItemTienda("Chocolina", 300, 5, "Galleta de chocolate con crema", 30)

// Llamando al método mostrarItem de cada item para mostrar sus detalles
item1.mostrarItem()
item2.mostrarItem()
item3.mostrarItem()

// Ya que la lista de items_en_venta es un array que inicializamos como vacio, podemos usar el método push para agregar nuevos items a la tienda
tienda1.items_en_venta.push(item1)
tienda1.items_en_venta.push(item2)
tienda1.items_en_venta.push(item3)

tienda1.items_en_venta.push(itemTienda1) // Agregar un item de tipo ItemTienda a la tienda
tienda1.items_en_venta.push(itemTienda2) // Agregar otro item de tipo ItemTienda a la tienda

console.log(tienda1)

// Usar metodos de la tienda
tienda1.vender(1) // Vender el item con id 1 (Papas Fritas)
console.log(tienda1) // Ver el estado de la tienda después de la venta

tienda1.vender(4) // Intentar vender un item que no existe (id 4)
console.log(tienda1) // Ver el estado de la tienda después del intento de venta fallido

// Eliminar un item por id
tienda1.eliminarPorId(2) // Eliminar el item con id 2
console.log(tienda1) // Ver el estado de la tienda después de eliminar el item

// Buscar un item por id
const itemBuscado = tienda1.buscarItemPorId(3) // Buscar el item con id 3
if (itemBuscado) {
    console.log(`Item encontrado: ${itemBuscado.nombre}`) // Mostrar el nombre del item encontrado
}
else {
    console.log("Item no encontrado") // Mensaje si el item no existe
}

// Mostrar los items en venta de la tienda usando los items de tipo Item y ItemTienda
console.log("Items en venta en la tienda:")
// Mostrar los items en venta de la tienda
for (const item of tienda1.items_en_venta) {
    item.mostrarItem() // Llamar al método mostrarItem de cada item para mostrar sus detalles
}
// Mostrar el stock de los items de tipo ItemTienda
for (const item of tienda1.items_en_venta) {
    if (item instanceof ItemTienda) { // Verificar si el item es una instancia de ItemTienda
        console.log(`Stock de ${item.nombre}: ${item.stock}`)
    }
}
// Mostrar el stock de un item específico de tipo ItemTienda
if (itemTienda1 instanceof ItemTienda) {
    itemTienda1.mostrarItem() // Llamar al método mostrarItem de ItemTienda para mostrar sus detalles, incluyendo el stock
}*/

// ***************************** TAREA DE CREACION DE TIENDA ONLINE *******************************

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
        console.log(`${this.nombre} es ${this.descripcion} y cuesta ${this.precio}`)
    }
}

interface ItemTiendaConstructorParams {
    nombre: string, 
    precio: number, 
    id: number, 
    descripcion: string, 
    margen_ganancia: number, 
    stock: number
}

class ItemTienda extends Item {
    stock: number
    margen_ganancia: number
    constructor(
        {
            nombre, 
            precio, 
            id, 
            descripcion, 
            margen_ganancia, 
            stock
        } 
        : ItemTiendaConstructorParams
    ) {
        super(nombre, precio, id, descripcion)
        this.stock = stock
        this.margen_ganancia = margen_ganancia
    }
    setStock(nuevo_stock: number) {
        if (nuevo_stock < 0) {
            console.error('El Stock no puede ser negativo')
        }
        this.stock = nuevo_stock
    }
}

class Tienda {
    nombre: string
    cantidad_de_dinero_en_cuenta: number
    items: ItemTienda[] = []
    id: number
    constructor(nombre: string, cantidad_de_dinero_en_cuenta: number, id: number) {
        this.nombre = nombre
        this.cantidad_de_dinero_en_cuenta = cantidad_de_dinero_en_cuenta
        this.id = id
    }

    buscarItemPorId(id_item_buscado: number): null | ItemTienda {
        for (const item of this.items) {
            if (item.id === id_item_buscado) {
                return item
            }
        }
        return null
    }
    eliminarPorId(id_item_buscado: number): boolean {
        const index = this.items.findIndex(item => item.id === id_item_buscado)
        if (index !== -1) {
            this.items.splice(index, 1)
            return true
        }
        return false
    }

    vender(id_item_a_vender: number, cantidad_vendida: number): void {
        const item = this.buscarItemPorId(id_item_a_vender)
        if (!item) {
            console.error("Producto no encontrado")
            return
        }
        if (cantidad_vendida <= 0) {
            console.error("La cantidad debe ser mayor a 0")
            return
        }
        if (cantidad_vendida > item.stock) {
            console.error("Producto agotado")
            return
        }
        item.setStock(item.stock - cantidad_vendida)
        this.cantidad_de_dinero_en_cuenta += (item.precio * cantidad_vendida)
    }
    comprar(nuevo_item: Item, cantidad: number, margen_ganancia: number): boolean {

        const costo_compra = nuevo_item.precio * cantidad
        if (this.cantidad_de_dinero_en_cuenta < costo_compra) {
            console.error("No hay dinero suficiente")
            return false
        }

        const item_existente = this.buscarItemPorId(nuevo_item.id)
        
        if (item_existente) {
            this.cantidad_de_dinero_en_cuenta -= costo_compra
            item_existente.setStock(item_existente.stock + cantidad)
            return true
        } 
        else {
            this.crearItemTienda({
                nombre: nuevo_item.nombre,
                precio: nuevo_item.precio,
                id: nuevo_item.id,
                descripcion: nuevo_item.descripcion,
                stock: cantidad,
                margen_ganancia: margen_ganancia
            })
            this.cantidad_de_dinero_en_cuenta -= costo_compra
            return true
        }
    }
    crearItemTienda(
        {
            nombre, 
            precio, 
            id, 
            descripcion, 
            stock, 
            margen_ganancia
        }: ItemTiendaConstructorParams
    ): void {
        const nuevo_item_tienda = new ItemTienda({nombre, precio, id, descripcion, stock, margen_ganancia})
        this.items.push(nuevo_item_tienda)
    }
}


// Creando instancias de Item y Tienda
const item1 = new Item("Papas Fritas", 150, 1, "Papas fritas de 200g")
const item2 = new Item("Galletas", 200, 2, "Galletas de chocolate")
const item3 = new Item("Facturas", 100, 3, "Con crema o media luna")

const tienda1 = new Tienda("Almacen Felipe", 1000, 1)

const itemTienda1 = new ItemTienda("Bebida Energética", 250, 4, "Bebida energética de 500ml", 50)
const itemTienda2 = new ItemTienda("Chocolina", 300, 5, "Galleta de chocolate con crema", 30)

// Llamando al método mostrarItem de cada item para mostrar sus detalles
item1.mostrarItem()
item2.mostrarItem()
item3.mostrarItem()

// Ya que la lista de items_en_venta es un array que inicializamos como vacio, podemos usar el método push para agregar nuevos items a la tienda
tienda1.items_en_venta.push(item1)
tienda1.items_en_venta.push(item2)
tienda1.items_en_venta.push(item3)

tienda1.items_en_venta.push(itemTienda1) // Agregar un item de tipo ItemTienda a la tienda
tienda1.items_en_venta.push(itemTienda2) // Agregar otro item de tipo ItemTienda a la tienda

console.log(tienda1)

// Usar metodos de la tienda
tienda1.vender(1) // Vender el item con id 1 (Papas Fritas)
console.log(tienda1) // Ver el estado de la tienda después de la venta

tienda1.vender(4) // Intentar vender un item que no existe (id 4)
console.log(tienda1) // Ver el estado de la tienda después del intento de venta fallido

// Eliminar un item por id
tienda1.eliminarPorId(2) // Eliminar el item con id 2
console.log(tienda1) // Ver el estado de la tienda después de eliminar el item

// Buscar un item por id
const itemBuscado = tienda1.buscarItemPorId(3) // Buscar el item con id 3
if (itemBuscado) {
    console.log(`Item encontrado: ${itemBuscado.nombre}`) // Mostrar el nombre del item encontrado
}
else {
    console.log("Item no encontrado") // Mensaje si el item no existe
}

// Mostrar los items en venta de la tienda usando los items de tipo Item y ItemTienda
console.log("Items en venta en la tienda:")
// Mostrar los items en venta de la tienda
for (const item of tienda1.items_en_venta) {
    item.mostrarItem() // Llamar al método mostrarItem de cada item para mostrar sus detalles
}
// Mostrar el stock de los items de tipo ItemTienda
for (const item of tienda1.items_en_venta) {
    if (item instanceof ItemTienda) { // Verificar si el item es una instancia de ItemTienda
        console.log(`Stock de ${item.nombre}: ${item.stock}`)
    }
}
// Mostrar el stock de un item específico de tipo ItemTienda
if (itemTienda1 instanceof ItemTienda) {
    itemTienda1.mostrarItem() // Llamar al método mostrarItem de ItemTienda para mostrar sus detalles, incluyendo el stock
}

/* 

ItemProveedor: Item
    -id_proveedor 

Proveedor
    -nombre
    -direccion
    -fecha_creacion
    -id
    -items : ItemProveedor

    comprar(id_producto, cantidad_comprada) : {precio_final, item_comprado : ItemProveedor}
    

*/

