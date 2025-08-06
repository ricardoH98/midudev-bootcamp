console.log('Hola mundo');

// Concepto de inmutablidad de los datos primitivos

const firstName = 'Ricardo'
firstName.toUpperCase()
console.log(firstName) // imprime 'Ricardo' porque el tipo de dato string es inmutable

const firstNameWithUpperCase = firstName.toUpperCase() // Asignamos a una nueva variable la transformación a mayúsculas
console.log(firstNameWithUpperCase) // imprime 'RICARDO'

// un array si puede mutar, cuando declaramos con const no significa que el valor no cambie, el valor del objeto puede cambiar, sin embargo no podemos reasignar la variable
const list = []
list.push(157)

// Añade el elemento pero crea otra lista
const anotherList = list.concat(190)

console.log(list) // [157]
console.log(anotherList) // [157, 190]

const persona = {
    name: 'Miguel',
    twitter: '@midudev',
    age: 18,
    isDeveloper: true,
    links: ['https://midu.tube', 'https://midu.live']
}

console.log(persona.name)
console.log(persona.links[0])

const field = 'twitter'

console.log(persona[field])

// Expresión de una función
const sumar = (a, b) => {
    console.log(a)
    console.log(b)
    return a + b
}

// Declaración de una función
function restar(a, b) {
    return a - b
}


const op1 = 8
const op2 = 2

console.log(sumar(op1, op2))