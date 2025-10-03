import axios from "axios";

//ejercicio 1
function sumaRecursiva(arr: number[]): number {

  if(arr.length===0){
    return 0;

  }else{
    let numero=0;
    numero=arr.at(arr.length-1) as number
    arr.pop();
    return numero+sumaRecursiva(arr);
  }
}


const numeros: number[] = [1,2,3,4,5];

const resultadoSuma = sumaRecursiva(numeros);
console.log(resultadoSuma)

// Ejercicio 2
interface Usuario {
  id: number;
  name: string;
  username: string;
  email: string;
}
 
function procesarUsuarios(usuarios: Usuario[]): string {
    
    const mayores:string = usuarios.reduce((acum,n) => {
        if(n.id<=5){
            console.log(n.id);
            return acum + "Name " + n.name + ", " + "Username " + n.username + ", ";
        }
        return acum;
    }, "")

    return mayores;
}
 
// Ejemplo de uso (puedes crear un array de usuarios de prueba):
const usuariosDePrueba = [
    { id: 1, name: 'Juan', username: 'juanito', email: 'juan@example.com' },
    { id: 5, name: 'Maria', username: 'mariita', email: 'maria@example.com' },
    { id: 6, name: 'Pedro', username: 'pedrito', email: 'pedro@example.com' }
];
 
const resultadoProcesado = procesarUsuarios(usuariosDePrueba);
console.log(`Resultado procesado: ${resultadoProcesado}`); // Debería imprimir "Nombre: Juan, Username: juanito, Nombre: Maria, Username: mariita"

//Ejercicio 3
async function obtenerTitulosDePosts(): Promise<string[]> {
  try {
    const title = await fetch("https://jsonplaceholder.typicode.com/posts");
    
    if (!title.ok) {
      throw new Error(`Error en la petición: ${title.status}`);
    }

    const data = await title.json();
    
    // Extraer títulos
    const titulos: string[] = data.map((post: { title: string }) => post.title + "\n");

    return titulos;
  } catch (error) {
    // Propagar el error para que lo manejen las llamadas
    throw new Error(`No se pudieron obtener los posts: ${(error as Error).message}`);
  }
}

// Ejemplo de uso con then/catch
obtenerTitulosDePosts()
  .then(titulos => {
    console.log(`Títulos de los posts: ${titulos}`);
  })
  .catch(error => {
    console.error(`Error al obtener los títulos: ${error}`);
  });

// Ejemplo con async/await
async function ejecutarObtenerTitulos() {
  try {
    const titulos = await obtenerTitulosDePosts();
    console.log(`Títulos de los posts (con async/await): ${titulos}`);
  } catch (error) {
    console.error(`Error al obtener los títulos (con async/await): ${error}`);
  }
}

ejecutarObtenerTitulos();
