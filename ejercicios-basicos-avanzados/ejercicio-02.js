const jedi = {};
jedi.edad = 25;

const nombre = "Leia";
const apellido = "Organa";
const edad = 20;

console.log("Soy " + nombre + " " + apellido + ", tengo " + edad + " años y");

const sable1 = {nombre: "Shoto de Yoda", precio:1500};
const sable2 = {nombre: "Sable de Darth Vader", precio:2500};

const precioTotal = sable1.precio + sable2.precio;


let precioBaseGlobal = 10000;
precioBaseGlobal = 10500;

const nave1 = {precioBase: 50000};
const nave2 = {precioBase: 67000};

nave1.precioBase = nave1.precioBase + precioBaseGlobal;
nave2.precioBase = nave2.precioBase + precioBaseGlobal;