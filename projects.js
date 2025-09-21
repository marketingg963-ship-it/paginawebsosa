//1. definir los datos de los proyectos utilizando un arreglo de objecto
// id, titulo,descripcion...
export let proyectos =[
     {
         id:"Landing-page",
         titulo:"Proyecto 1: Landig page",
         descripcion:"Una pagina de aterrizaje responsive para un producto ficticio. Dessarrollada en html5 y css",
         imagen:"imagenes/blog2.jpg",
         enlace:"#"
     },
     {
         id:"Clon-blog",
         titulo:"Proyecto 2: Clon de blog",
         descripcion:"Una pagina hecha por un programador de desarrolo de software",
         imagen:"imagenes/Que-es-un-blog.png",
         enlace:"#"
     },
     {
         id:"Tienda-online",
         titulo:"Proyecto 3 Tienda en linea",
         descripcion:"Es un hecho comprobado que el contenido legible de una página distrae al lector al observar su diseño",
         imagen:"https://elgen.edu.pe/wp-content/uploads/2022/09/tiendas-online.jpg",
         enlace:"#"
     }
]

// 1. Definir los datos iniciales de los proyectos
// Cargar proyectos desde LocalStorage si existen

if (localStorage.getItem('proyectos')) {

  proyectos = JSON.parse(localStorage.getItem('proyectos'));
}
// Función para guardar proyectos en LocalStorage
export function guardarProyectos() {
  localStorage.setItem('proyectos', JSON.stringify(proyectos));
}
// El resto del código se encarga de mostrar los detalles de un proyecto específico
document.addEventListener('DOMContentLoaded', function () {
  // Función para obtener los parámetros de la URL
  function obtenerParametroURL(nombre) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(nombre);
  }
  const proyectoId = obtenerParametroURL('id');
  if (document.getElementById('Detalles-Proyecto') && proyectoId) {
    const proyectoActual = proyectos.find(proyecto => proyecto.id === proyectoId);
    if (proyectoActual) {
      const projectDetalleContainer = document.getElementById('Detalles-Proyecto');
      document.getElementById('project-title').textContent = proyectoActual.titulo;
      projectDetalleContainer.innerHTML = `
        <div class="card shadow-sm">
          <img src="${proyectoActual.imagen}" class="card-img-top" alt="${proyectoActual.titulo}">
          <div class="card-body">
            <h2 class="card-title text-primary">${proyectoActual.titulo}</h2>
            <p class="card-text">${proyectoActual.descripcion}</p>
            <a href="${proyectoActual.enlace}" class="btn btn-primary">Ver Proyecto</a>
          </div>
        </div>
      `;
    } else {
      const projectDetalleContainer = document.getElementById('Detalles-Proyecto');
      projectDetalleContainer.innerHTML = `<div class="alert alert-danger" role="alert">Proyecto no encontrado.</div>`;
    }
  }
});