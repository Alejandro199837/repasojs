document.addEventListener('DOMContentLoaded', () => {
    console.log("Bienvenido al repaso de JavaScript");
    
    // Ejemplo de una función que podrías usar para cargar contenido dinámicamente
    const menuLinks = document.querySelectorAll('nav ul li a');

    menuLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault(); // Prevenir el comportamiento por defecto del enlace
            const page = link.getAttribute('href');
            loadPage(page);
        });
    });

    function loadPage(page) {
        // Aquí puedes implementar la lógica para cargar contenido dinámico
        console.log(`Cargando ${page}...`);
        // Esto podría ser una llamada AJAX o simplemente redireccionar
        window.location.href = page; // Redirige a la página seleccionada
    }
});
