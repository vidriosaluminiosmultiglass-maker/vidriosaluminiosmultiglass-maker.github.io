/* REEMPLAZA el script de FLIP CARDS anterior
   con este nuevo bloque en 'inicio.js' y 'nosotros.js'
*/

// --- INICIO CÓDIGO PARA FLIP CARDS (v2) ---

// 1. Lógica para voltear la tarjeta al hacer clic en ELLA
const flipCards = document.querySelectorAll('.flip');
flipCards.forEach(card => {
  card.addEventListener('click', function(event) {
    // Solo alterna la clase en la tarjeta clickeada
    card.classList.toggle('is-flipped');
    // Detiene el evento aquí para que no lo capture el 'document'
    event.stopPropagation();
  });
});

// 2. Lógica para voltear DE REGRESO si se hace clic AFUERA
document.addEventListener('click', function(event) {
  // Busca TODAS las tarjetas que estén volteadas
  const flippedCards = document.querySelectorAll('.flip.is-flipped');
  
  flippedCards.forEach(card => {
    // Si el clic NO fue dentro de esta tarjeta...
    if (!card.contains(event.target)) {
      // ... quítale la clase 'is-flipped' para que regrese
      card.classList.remove('is-flipped');
    }
  });
});

// --- FIN CÓDIGO PARA FLIP CARDS (v2) ---