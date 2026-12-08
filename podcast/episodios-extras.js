// 1. Base de datos de tus nuevos episodios
const episodiosExtra = [
    {
        numero: 6,
        fecha: "Febrero 20, 2026",
        titulo: "Líderes saboteadores y otras especies de extinción",
        imagen: "./images/diseños banners podcast/06/Líderes saboteadores 16.6.jpeg",
        spotifyId: "02lAOFFlO1GbfUR26f1ZKz", // El ID final de la URL de Spotify
        descripcion: "El talento sin dirección es solo ruido, pero el talento con dinámicas tóxicas es un peligro. Juan Renedo explora los perfiles psicológicos que habitan cada sala de juntas: 'el ninja silencioso', 'el entusiasta tóxico' y el verdadero líder natural que compite por resultados, no por el micrófono. Aprende a identificar las negociaciones de identidad que ocurren detrás de cada idea y entiende por qué dominar la fauna organizacional es la única forma de dejar de sobrevivir en la jungla y empezar a liderarla."
    },
    {
        numero: 7,
        fecha: "Febrero 24, 2026",
        titulo: "Si nadie te escucha es tu culpa",
        imagen: "images/diseños banners podcast/07/si nadie te escucha es tu culpa 16-6.jpeg",
        spotifyId: "3mdufNj93vdIj86YDGUJao",
        descripcion: "Hablar en público no es simplemente decir cosas; es lograr que los demás quieran escucharte. En este episodio, Juan Renedo destruye los vicios del orador amateur —como el inicio tibio o la lectura de diapositivas— y nos entrega 6 principios de alto impacto para dominar cualquier auditorio. Aprende por qué la comunicación efectiva no es masiva sino íntima, y cómo usar el silencio y el cuerpo para proyectar un poder real que las palabras solas no pueden alcanzar."
    },
    {
        numero: 8,
        fecha: "Febrero 27, 2026",
        titulo: "El sendero que parece más largo... y vale millones",
        imagen: "images/diseños banners podcast/08/El sendero que parece más largo... y vale millones (16-6).jpeg",
        spotifyId: "0UjV18TKU1lclstqzbIV4M",
        descripcion: "No es casualidad que el camino al castillo sea más largo por la derecha. Es diseño intencional para controlar el ritmo, evitar embotellamientos y masificar la experiencia visual. Juan Renedo desglosa los principios de Crowd Control y cómo la inclinación de un suelo o la posición de un producto pueden determinar el éxito de una marca. Deja de diseñar por estética y empieza a diseñar por intención. En la jungla del mercado, los que entienden el flujo son los que lideran el juego."
    },
    {
        numero: 9,
        fecha: "Marzo 3, 2026",
        titulo: "27.000 Acres de silencio",
        imagen: "images/diseños banners podcast/09/27.000 Acres de silencio (16-6).jpeg",
        spotifyId: "3ws6DKtvEGS0uIjPGCrA0E",
        descripcion: "¿Por qué los grandes proyectos fracasan antes de empezar? Muchas veces, por hablar de más. Disney compró hectáreas de pantano a 80 dólares el acre, moviéndose bajo el radar hasta asegurar su independencia total. Juan explora la mentalidad de Walt y su hermano Roy para transformar la adversidad en un distrito autónomo. Descubre cómo controlar tu entorno, aprender de tus errores pasados y por qué la verdadera libertad empresarial se construye comprando el terreno antes de que el mundo note que estás ahí."
    },
    {
        numero: 19,
        fecha: "Marzo 6, 2026",
        titulo: "Bueno NO extraordinario",
        imagen: "images/diseños banners podcast/10/Bueno NO Extraordinario.jpg",
        spotifyId: "2HHpGLet3g8jRfQJF7K3zz",
        descripcion: "Si crees que tu producto está 'bien así', este episodio no es para ti. Juan Renedo revela la filosofía de Disney para llevar cualquier idea a un nivel superextraordinario. Descubre la diferencia entre Disney University y Disney Institute, y cómo aplicar el concepto de 'añadir intensidad' a tu liderazgo y a tu negocio. No se trata de rehacer, se trata de plusar. ¿La meta? Que tu trabajo no solo sea consumido, sino que sea recordado para siempre."
    }
];

let indiceCarga = 0;
const cantidadPorCarga = 2; // Cuántos episodios se muestran por cada clic

const contenedor = document.querySelector('.podcast-episodes');
const boton = document.getElementById('btn-load-more');

boton.addEventListener('click', () => {
    // Efecto visual de carga
    const originalText = boton.innerHTML;
    boton.innerHTML = '<i class="flaticon-reload"></i> Cargando...';

    setTimeout(() => {
        // Seleccionamos los siguientes episodios del array
        const proximaTanda = episodiosExtra.slice(indiceCarga, indiceCarga + cantidadPorCarga);

        proximaTanda.forEach(ep => {
            const podcastHTML = `
                <div class="podcast-epd animated fadeIn">
                    <div class="row align-items-center">
                        <div class="col-lg-4">
                            <div class="podcast-thumb">
                                <img src="${ep.imagen}" alt="podcast juan renedo" class="w-100">
                            </div>
                        </div>
                        <div class="col-lg-8">
                            <div class="podcast-ep-info">
                                <ul class="pod-meta">
                                    <li><i class="flaticon-playlist"></i> Episodio ${ep.numero}</li>
                                    <li><i class="flaticon-date"></i> ${ep.fecha}</li>
                                </ul>
                                <h2>${ep.titulo}</h2>
                                <div class="music-player">
                                    <iframe style="border-radius:12px" 
                    src="https://open.spotify.com/embed/episode/${ep.spotifyId}?utm_source=generator" 
                    width="100%" height="152" frameBorder="0" 
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                    loading="lazy">
            </iframe>
                                </div>
                                <p>${ep.descripcion}</p> <br>
                                <a href="">Ver más detalles del <span class="text-podcast">PodCast</span></a>
                            </div>
                        </div>
                    </div>
                </div>`;
            
            contenedor.insertAdjacentHTML('beforeend', podcastHTML);
        });

        indiceCarga += cantidadPorCarga;
        boton.innerHTML = originalText;

        // Si ya no hay más episodios en el array, ocultamos el botón
        if (indiceCarga >= episodiosExtra.length) {
            boton.parentElement.style.display = 'none';
        }
    }, 600); // Pequeño delay para realismo
});