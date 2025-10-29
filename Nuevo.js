let contador  = 0;
let finPrograma =true
let menu =["Ingresar producto", "Ver lista de productos"];
let categorias = ["Acidos", "Dulces", "Chiclosos", "Rellenos", "Picoso"];
let productos = [];
let cap = []
console.log ("Bienvenido al catalogo de productos");
do {
    for (let i = 0; i < menu.length; i++) {
  console.log((i + 1) + ". " + menu[i]);
}
let m = parseFloat(prompt("Elige la categoria que deseas utilizar "));
switch (m) {
    case 1:
        let ing = prompt("Agrega el producto que deseas agregar ");
        productos.push(ing);
        for (let i = 0; i < categorias.length; i++) {
  console.log((i + 1) + ". " + categorias[i]);
}
        let met = parseFloat(prompt("En que categoria deseas ingresar tu producto "));
        cap.push(categorias[met-1]);
    break;
    case 2:
         for (let i = 0; i < productos.length; i++) {
  console.log(productos[i]+" y es "+cap[i]);
}
        finPrograma=false
     break;   
}
} while (finPrograma);
