// Capturamos los elementos del HTML
const yesBtn = document.getElementById('yes');
const noBtn = document.getElementById('no');
const gif = document.getElementById('gif');
const text = document.getElementById('text');
const videoBg = document.querySelector('.video-background');
const video = document.getElementById('bg-video');

// Arreglo de opciones para cuando presionan "No"
const steps = [
    {
        gif: 'recursos/6.gif', // Cambia esto por el nombre de tu 1er GIF triste
        text: '¿Estás seguro? 😢',
        yesStyle: { height: '60px', width: '120px', fontSize: '1.4rem' },
        noStyle: { height: '40px', width: '80px', fontSize: '1rem' }
    },
    {
        gif: 'recursos/1.gif', // Cambia esto por tu 2do GIF
        text: 'Piénsalo bien... 💔',
        yesStyle: { height: '70px', width: '140px', fontSize: '1.6rem' },
        noStyle: { height: '30px', width: '60px', fontSize: '0.8rem' }
    },
    {
        gif: 'recursos/3.gif', // Cambia esto por tu 3er GIF
        text: 'Me vas a hacer llorar 😭',
        yesStyle: { height: '80px', width: '160px', fontSize: '1.8rem' },
        noStyle: { height: '20px', width: '40px', fontSize: '0.6rem' }
    },
    {
        gif: 'recursos/7.gif', // Cambia esto por tu 4to GIF
        text: 'Ya no tienes opción 😎',
        yesStyle: { height: '100%', width: '100%', fontSize: '2rem' },
        noStyle: { display: 'none' } // Aquí desaparecemos el botón "No"
    }
];

let stepIndex = 0;

// Acción para cuando presionan el botón "No"
noBtn.addEventListener('click', () => {
    if (stepIndex < steps.length) {
        const currentStep = steps[stepIndex];
        
        // Cambiamos la imagen y el texto
        gif.src = currentStep.gif;
        text.innerHTML = currentStep.text;
        
        // Hacemos que el botón "Sí" crezca y el "No" se encoja
        Object.assign(yesBtn.style, currentStep.yesStyle);
        Object.assign(noBtn.style, currentStep.noStyle);
        
        stepIndex++;
    }
});

// Acción para cuando presionan el botón "Sí"
yesBtn.addEventListener('click', () => {
    // Cambiamos al contenido de celebración
    gif.src = 'recursos/5.gif'; // Cambia esto por tu GIF de felicidad
    text.innerHTML = '¡Lo sabía! ❤️🥰';
    
    // Ocultamos el botón "No" por completo
    noBtn.style.display = 'none';
    
    // Hacemos que el botón "Sí" ocupe todo el espacio
    yesBtn.style.height = '90%';
    yesBtn.style.width = '96%';
    
    // Agregamos el enlace final (Pon tu Instagram o WhatsApp aquí)
    yesBtn.innerHTML = `<a href="https://wa.me/593993223151" class="boton-final" target="_blank">¡Escríbeme!</a>`;
    
    // Reproducimos el video de fondo si lo pusiste
    if (video) {
        videoBg.style.display = 'block';
        video.play().catch(error => console.log("Autoplay bloqueado", error));
        
        // El video desaparece después de 9 segundos
        setTimeout(() => {
            videoBg.style.display = 'none';
        }, 9000);
    }
});