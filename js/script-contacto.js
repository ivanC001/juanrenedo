document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const form = this;
    const mensajeDiv = document.getElementById('mensaje-form');
    const formData = new FormData(form);

    fetch('enviar.php', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        mensajeDiv.style.display = 'block';
        if (response.ok) {
            mensajeDiv.style.backgroundColor = '#d4edda'; // Verde éxito
            mensajeDiv.style.color = '#155724';
            mensajeDiv.innerHTML = '¡Mensaje enviado con éxito!';
            form.reset();
        } else {
            throw new Error();
        }
    })
    .catch(() => {
        mensajeDiv.style.display = 'block';
        mensajeDiv.style.backgroundColor = '#f8d7da'; // Rojo error
        mensajeDiv.style.color = '#721c24';
        mensajeDiv.innerHTML = 'Ocurrió un error al enviar. Revisa tu conexión.';
    });
});