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

//********************************************************************************/
//******************************--- CLASE 4: POO ---******************************/
//********************************************************************************/

/* Actividad 1: Creación de clases:
Crear una class Item, que contenga las siguientes propiedades:
    - nombre
    - precio
    - id
    - descripcion
Crear otra clase Tienda, que contenga las siguientes propiedades:
    - nombre
    - cantidad_dinero_en_cuenta
    - items: Item[]
    - id
*/

// Inicio de código de la actividad 1
/* 
// Comento la actividad 1 para no repetir el código y poder hacer la dos sin perder el proceso
console.log("ACTIVIDAD 1: Creación de clases Item y Tienda")

// **** Creo mi clase Item ****
class Item {
    nombre: string       // Nombre del producto
    precio: number       // Precio del producto
    id: number           // Identificador único del producto (código de barras)
    descripcion: string  // Descripción del producto
    constructor(nombre: string, precio: number, id: number, descripcion: string) {
        if (!nombre || !precio || !id || !descripcion) {
            console.error("Error: Todos los campos son obligatorios")
        }
        this.nombre = nombre
        this.precio = precio
        this.id = id
        this.descripcion = descripcion
    }
}
// Instancio mi clase Item
const item_1 = new Item ('Remera', 15000, 1, 'Remera de algodón')
const item_2 = new Item ('Pantalón', 25000, 2, 'Pantalón de gabardina')
const item_3 = new Item ('Vestido', 30000, 3, 'Vestido de seda')
const item_4 = new Item ('Campera', 40000, 4, 'Campera de cuero')
// Imprimo una lista de los items creados para verlos en consola
console.log("Lista de Items creados:")
console.log(item_1)
console.log(item_2)
console.log(item_3)
console.log(item_4)

// *** Creo mi clase Tienda ***
class Tienda {
    nombre: string                     // Nombre de la tienda
    cantidad_dinero_en_cuenta: number  // Cantidad de dinero en la cuenta
    id: number                         // Identificador único de la tienda
    items: Item[] = []                 // Lista de items en venta inicalmente esta vacía (una buena práctica es colocar estos valores que ya tienen un valor por defecto al final del tipado de propiedades)
    constructor(nombre: string, cantidad_dinero_en_cuenta: number, id: number) {
        if (!nombre || !cantidad_dinero_en_cuenta || !id) {
            console.error("Error: Todos los campos son obligatorios")
        }
        this.nombre = nombre
        this.cantidad_dinero_en_cuenta = cantidad_dinero_en_cuenta
        this.id = id
    }
}
// Instancio mi clase Tienda
const tienda_1 = new Tienda('Tienda de Ropa', 100000, 1)
// Agrego los items a la tienda usando el método push
tienda_1.items.push(item_1)
tienda_1.items.push(item_2)
tienda_1.items.push(item_3)
tienda_1.items.push(item_4)
// Imprimo la tienda para ver sus detalles
console.log("Detalles de la tienda:")
console.log(tienda_1) */

// Fin de código de la actividad 1

//********************************************************************************/
/* Actividad 2: Creación de métodos:
Crear una class Item, que contenga las siguientes propiedades:
    - nombre
    - precio
    - id
    - descripcion
    * Crear un método:
        - Mostrar item: Mostrará por consola el mensaje: {nombre} es {descripcion} y cuesta ${precio} Rupias
Crear otra clase Tienda, que contenga las siguientes propiedades:
    - nombre
    - cantidad_dinero_en_cuenta
    - items: Item[]
    - id
    * Crear métodos:
    - buscarItemPorId(id_item_buscado)
        - Buscar en la lista de items el item buscado y devolverá el mismo, sino devolverá null
    - eliminarPorId(id_item_buscado): boolean
        - Eliminar el item con el id recibido
    - vender(id_item_vendido)
        - Buscar el item en la lista de items, si existe lo va a eliminar y aumentará su cantidad de dinero en cuenta igual al precio del item vendido
        - Si no hay item con ese id lanzar mensaje de error "Producto no encontrado"
*/

// Inicio de código de la actividad 2
/*
console.log("ACTIVIDAD 2: Creación de métodos en las clases Item y Tienda")

// **** Creo mi clase Item ****
class Item {
    nombre: string       // Nombre del producto
    precio: number       // Precio del producto
    id: number           // Identificador único del producto (código de barras)
    descripcion: string  // Descripción del producto
    constructor(nombre: string, precio: number, id: number, descripcion: string) {
        this.nombre = nombre
        this.precio = precio
        this.id = id
        this.descripcion = descripcion
    }
    // La creación de métodos se realiza dentro de la clase y después del contructor. Son funciones que pertenecen a la clase y pueden acceder a sus propiedades.
    // Método para mostrar el item por consola
    mostrarItem(): void {
        console.log(`${this.nombre} es ${this.descripcion} y cuesta $${this.precio} Rupias`)
    }
}
// Instancio mi clase Item (creo varios items de artículos que se pueden vender en mi tienda)
const item_1 = new Item ('Remera', 15000, 1, 'Remera de algodón')
const item_2 = new Item ('Pantalón', 25000, 2, 'Pantalón de gabardina')
const item_3 = new Item ('Vestido', 30000, 3, 'Vestido de seda')
const item_4 = new Item ('Campera', 40000, 4, 'Campera de cuero')

// Llamo al método mostrarItem de cada item para mostrar sus detalles en consola
console.log(" - Detalles de los items creados usando método mostrarItem:")
item_1.mostrarItem()
item_2.mostrarItem()
item_3.mostrarItem()
item_4.mostrarItem()

// *** Creo mi clase Tienda ***
class Tienda {
    nombre: string                     // Nombre de la tienda
    cantidad_dinero_en_cuenta: number  // Cantidad de dinero en la cuenta
    id: number                         // Identificador único de la tienda
    items: Item[] = []                 // Lista de items en venta inicalmente esta vacía (una buena práctica es colocar estos valores que ya tienen un valor por defecto al final del tipado de propiedades)
    constructor(nombre: string, cantidad_dinero_en_cuenta: number, id: number) {
        this.nombre = nombre
        this.cantidad_dinero_en_cuenta = cantidad_dinero_en_cuenta
        this.id = id
    }

    // Método para buscar un item por su id
    // Le asigno la popiedad de id_item_buscado (para buscar el artículo por su id) de Retorna el item si lo encuentra, o null si no lo encuentra. Este método se crea para ser usado en otros métodos de la clase Tienda, como eliminar o vender un item.
    buscarItemPorId(id_item_buscado: number) : Item | null {
        // Recorro la lista de items en venta y accedo al item que necesito
        for (const item of this.items) {
            if (item.id === id_item_buscado) {
                //console.log(`Item encontrado: ${item.nombre}`) // Mensaje de confirmación si se encuentra el item
                return item
            }
        }
        return null
    }

    // Método para eliminar un item por su id
    eliminarPorId(id_item_buscado: number): boolean {

        const itemEliminado = this.items.find(item => item.id === id_item_buscado) // variable que guarda el item que se va a eliminar, si no existe devuelve undefined
        // Creo un variable con la cantidad inicial de items para comparar después
        const cantidadInicial = this.items.length

        // Uso filter para crear un nuevo array con todos los items excepto el que tiene el id igual a id_item_buscado y guardo este nuevo array en this.items que es el array que contiene los items de la tienda
        // Si la cantidad de items del array this.items es menor que la cantidad inicial, significa que se eliminó un item
        // Si no se eliminó ningún item, devuelve false
        // Si se eliminó un item, devuelve true
        this.items = this.items.filter(item => item.id !== id_item_buscado)

        if (this.items.length < cantidadInicial) {
            // Uso '?' (conocido como operador de acceso opcional) para evitar errores si el item no existe
            console.log(`Item ${itemEliminado?.nombre} con id ${id_item_buscado} eliminado correctamente.`)
            return true
        } else {
            console.error(`Error: No se encontró un item con id ${id_item_buscado}.`)
            return false
        }
    }

    // Método para vender un item
    vender(id_item_a_vender: number): void {
        const item = this.buscarItemPorId(id_item_a_vender) // Busco el item por su id usando el método buscarItemPorId
        if (!item) {
            console.error("Producto no encontrado") // Si no se encuentra el item, lanza un error por consola
            return
        }
        // Si se encuentra el item, lo elimino de la lista de items y aumento la cantidad de dinero en cuenta de la tienda
        this.eliminarPorId(id_item_a_vender)
        this.cantidad_dinero_en_cuenta += item.precio // Aumento la cantidad de dinero en cuenta por el precio del item vendido
        console.log(`Vendido: ${item.nombre} por $${item.precio} Rupias, dinero en cuenta actualizado: $${this.cantidad_dinero_en_cuenta}`)
    }
}
// Instancio mi clase Tienda
const tienda_1 = new Tienda('Tienda de Ropa', 100000, 1)
// Agrego los items a la tienda usando el método push
tienda_1.items.push(item_1)
tienda_1.items.push(item_2)
tienda_1.items.push(item_3)
tienda_1.items.push(item_4)
// Imprimo la tienda para ver sus detalles
console.log("Detalles de la tienda:")
console.log(tienda_1)

// Uso los métodos de la tienda por separado para ver como funcionan
// 1. buscarItemPorId
const itemBuscado = tienda_1.buscarItemPorId(2)         // Busco el item con id 2
// 2. eliminarPorId
//const itemEliminado = tienda_1.eliminarPorId(2)         // Elimino el item con id 2
// imprimo la tienda para ver el estado después de eliminar el item
//console.log(" - Estado de la tienda después de eliminar el item:")
//console.log(tienda_1)
// 3. vender
tienda_1.vender(2) // Vendo el item con id 2
// imprimo la tienda para ver el estado después de vender el item
console.log(` - Estado de la tienda después de vender el item: ${itemBuscado?.nombre} con id ${itemBuscado?.id}`)
console.log(tienda_1)
*/
// Fin de código de la actividad 2

//********************************************************************************/
/* Actividad 3: Creación de Herencia:
I) Crear una class Item, que contenga las siguientes propiedades:
    - nombre
    - precio
    - id
    - descripcion

    * Crear un método:
        1- Mostrar item: Mostrará por consola el mensaje: {nombre} es {descripcion} y cuesta ${precio} Rupias

II) Crear una herencia ItemTienda extends Item: Agregar las siguientes propiedades:
    - stock

    * Crear métodos:
        1- setStock(nuevo_stock) y va a guardar el nuevo stock como valor de stock

IIi) Crear clase Tienda, que contenga las siguientes propiedades (AHORA VA A TENER ITEMS DE TIPO ItemTienda):
    - nombre
    - cantidad_dinero_en_cuenta
    - items: ItemTienda[]
    - id

    * Crear métodos:
        1- buscarItemPorId(id_item_buscado)
            - Buscar en la lista de items el item buscado y devolverá el mismo, sino devolverá null
        2- eliminarPorId(id_item_buscado): boolean
            - Eliminar el item con el id recibido

        NUEVOS METODOS USANDO HERENCIA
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

// Inicio de código de la actividad 3
/*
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

// Fin de código de la actividad 3
*/