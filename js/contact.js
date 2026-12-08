
//----------------------------------------------------------
// -------------------- Mailing contact --------------------
//----------------------------------------------------------
import sweetalert2 from 'https://cdn.jsdelivr.net/npm/sweetalert2@11.9.0/+esm'
const formContact = document.querySelector('#contactForm')

formContact.onsubmit = (e) => {
    e.preventDefault()
    var templateParams = {
        nombre: formContact.nombre.value,
        email: formContact.email.value,
        telefono: formContact.telefono.value,
        asunto: formContact.asunto.value,
        medio: formContact.medio.value,
        comentario: formContact.texto.value
    }

    for (const input of formContact) {
        if (input.type === 'submit') continue
        input.value = ''
    }

    emailjs.send('service_2ttedek', 'template_ejhl5m8', templateParams, "bLhROvqg6o2al98ka")
    .then(function (response) {
        sweetalert2.fire({
            title: 'Genial!',
            text: 'Datos enviados correctamente',
            icon: 'success',
            confirmButtonText: '👍'
        })
    }, function (error) {
        sweetalert2.fire({
            title: 'Error',
            text: `Se produjo un error: ${error}`,
            icon: 'error',
            confirmButtonText: 'Ok'
        })
    })
}