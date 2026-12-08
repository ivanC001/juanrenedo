document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const mensajeDiv = document.getElementById('mensaje-form');
    const formData = new FormData(this);

    // Feedback visual
    mensajeDiv.style.display = 'block';
    mensajeDiv.style.backgroundColor = '#f0f0f0';
    mensajeDiv.innerHTML = 'Enviando mensaje...';

    // Llamamos al archivo PHP que acabas de crear
    fetch('enviar.php', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (response.ok) {
            mensajeDiv.style.backgroundColor = '#d4edda'; // Verde éxito
            mensajeDiv.style.color = '#155724';
            mensajeDiv.innerHTML = '✅ ¡Mensaje enviado con éxito!';
            this.reset(); // Limpiar campos
        } else {
            throw new Error();
        }
    })
    .catch(() => {
        mensajeDiv.style.backgroundColor = '#f8d7da'; // Rojo error
        mensajeDiv.style.color = '#721c24';
        mensajeDiv.innerHTML = '❌ Error al enviar. Intenta de nuevo.';
    });
});