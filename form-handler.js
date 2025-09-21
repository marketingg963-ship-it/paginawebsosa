import { proyectos, guardarProyectos } from './projects.js';
//rutas obsolutos 
//forma local no uso ./
//ruta definida ./....

// Esperar a que el DOM esté completamente cargado para ejecutar el script
document.addEventListener('DOMContentLoaded', function () {
  // Obtenemos el formulario y el contenedor para el mensaje de respuesta
  const form = document.getElementById('formularioProyectos');
  const responseMessage = document.getElementById('response-message');
  // Añade un event listener para cuando el formulario sea enviado
  form.addEventListener('submit', function (event) {
    // Previene la acción por defecto del formulario (recargar la página)
    event.preventDefault();
    // 1. Recolectamos datos del formulario
    const formData = new FormData(form);
    const proyectoData = Object.fromEntries(formData.entries());
    // Asegurarse de que el valor del checkbox se maneje correctamente
    proyectoData.activo = form.querySelector('#proyectoActivo').checked;
    // 2. Añadimos el nuevo proyecto al arreglo
    proyectos.push(proyectoData);
    // 3. Guardamos el arreglo actualizado en LocalStorage
    guardarProyectos();
    console.log("Nuevo proyecto agregado:", proyectoData);
    console.log("Arreglo de proyectos actualizado:", proyectos);
    // 4. Mostramos un mensaje de éxito y limpiamos el formulario
    responseMessage.innerHTML = `
      <div class="alert alert-success" role="alert">
        ¡Proyecto registrado con éxito!
      </div>`;
    form.reset();
    // Opcional: Limpiar el mensaje después de unos segundos
    setTimeout(() => {
      responseMessage.innerHTML = '';
    }, 3000);
  });
});

