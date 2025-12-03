//hamburguesa//
// Obtener elementos
const hamburger = document.getElementById('hamburger');
const navList = document.getElementById('nav-list');

// Agregar evento para abrir/cerrar el menú
hamburger.addEventListener('click', () => {
    navList.classList.toggle('active'); // Agrega o elimina la clase 'active'
});
//                                              tienda //
// Espera a que todo el HTML esté cargado
document.addEventListener("DOMContentLoaded", () => {
  
  // Selecciona todas las tarjetas de productos (los .item)
  const productItems = document.querySelectorAll('.item');

  // Configuración del observador
  const observerOptions = {
    root: null, // Observa en relación al viewport
    rootMargin: '0px',
    threshold: 0.2 // Se activa cuando el 20% del item es visible
  };

  // Función que se ejecuta cuando un item entra o sale de la vista
  const observerCallback = (entries, observer) => {
    entries.forEach(entry => {
      // Si el item está entrando en la vista
      if (entry.isIntersecting) {
        // Añade la clase 'show-item' para activar la animación CSS
        entry.target.classList.add('show-item');
        
        // (Opcional) Deja de observar el item una vez que se ha mostrado
        observer.unobserve(entry.target);
      }
    });
  };

  // Crea el observador
  const itemObserver = new IntersectionObserver(observerCallback, observerOptions);

  // Le dice al observador qué elementos vigilar
  productItems.forEach(item => {
    itemObserver.observe(item);
  });

});

// imagenes //
document.addEventListener('DOMContentLoaded', function () {
  // 1) Marcar automáticamente texto e imagen de cada .container
  document.querySelectorAll('.container').forEach(section => {
    const text = section.querySelector('.text-side');
    const img  = section.querySelector('.image-side');
    if (text) text.classList.add('reveal', 'reveal-left');
    if (img)  img.classList.add('reveal', 'reveal-right');
  });

  // 2) Observer para activar la animación de aparición
  const targets = document.querySelectorAll('.reveal');

  // Fallback si el navegador no soporta IO
  if (!('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('in-view'));
  } else {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          // Anima solo una vez; si quieres que se repita al volver a entrar, comenta la siguiente línea:
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });

    targets.forEach(el => io.observe(el));
  }

  // 3) (Opcional) Activar tu animación de tarjetas .item -> .show-item
  const cards = document.querySelectorAll('.item');
  if (cards.length) {
    if (!('IntersectionObserver' in window)) {
      cards.forEach(c => c.classList.add('show-item'));
    } else {
      const ioCards = new IntersectionObserver((entries, obs) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('show-item');
            obs.unobserve(e.target);
          }
        });
      }, { threshold: 0.1 });
      cards.forEach(c => ioCards.observe(c));
    }
  }
});

document.addEventListener('DOMContentLoaded', () => {
    
    // --- CONFIGURACIÓN ---
    // Coloca aquí tu número con el código de país (Ej: 51 para Perú)
    const miNumeroTelefono = "51932094598"; 
    
    // Seleccionamos todas las tarjetas
    const tarjetas = document.querySelectorAll('.item');

    tarjetas.forEach(tarjeta => {
        tarjeta.addEventListener('click', function(e) {
            
            // 1. Evitamos comportamientos extraños
            e.preventDefault();
            
            // 2. Agregamos la clase que hace la animación (Zoom y Desvanecer)
            // Esto activa el CSS que pusimos arriba
            this.classList.add('enviando-efecto');

            // 3. Capturamos el nombre del producto
            // Buscamos la etiqueta h2 que está DENTRO de la tarjeta clickeada
            const tituloProducto = this.querySelector('.info-product h2').innerText;
            
            // 4. Preparamos el mensaje
            const mensaje = `Hola, me interesa el producto: *${tituloProducto}*. ¿Me da más información, por favor?`;
            const mensajeCodificado = encodeURIComponent(mensaje);
            const urlWhatsApp = `https://wa.me/${miNumeroTelefono}?text=${mensajeCodificado}`;

            // 5. ESPERAMOS a que termine la animación antes de abrir WhatsApp
            // 600 milisegundos coincide con el "0.6s" del CSS
            setTimeout(() => {
                
                // Opción A: Abrir en la misma pestaña (te saca de la página)
                // window.location.href = urlWhatsApp; 

                // Opción B: Abrir en nueva pestaña (Recomendado para no perder al cliente)
                window.open(urlWhatsApp, '_blank');

                // Opcional: Quitar la animación por si el usuario regresa a la pestaña
                this.classList.remove('enviando-efecto');
                
            }, 600); // Tiempo de espera
        });
    });
});   