// email.js - VERSIÓN PRODUCCIÓN 3.0
// =============================================


// email.js - VERSIÓN FINAL SIMPLIFICADA
// =============================================

// CONFIGURACIÓN - ¡ACTUALIZA ESTA URL CON LA NUEVA!
const CONFIG = {
    SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbxheek2UCCelkSKC6sZTi0cjQF9mgGCSXQr71QnukbIk97uSvuYpyk5m_LFLSkdCzAsvA/exec'
};

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Newsletter cargado');
    initNewsletter();
});

function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    const mensajeDiv = document.getElementById('mensaje');
    
    if (!form) {
        console.error('❌ No se encontró el formulario #newsletter-form');
        return;
    }
    
    if (!mensajeDiv) {
        console.warn('⚠️ No se encontró #mensaje, creando uno...');
        const newDiv = document.createElement('div');
        newDiv.id = 'mensaje';
        form.parentNode.insertBefore(newDiv, form.nextSibling);
    }
    
    // Configurar validación en tiempo real
    setupValidation(form);
    
    // Manejar envío
    form.addEventListener('submit', handleSubmit);
    
    console.log('✅ Newsletter inicializado correctamente');
}

function setupValidation(form) {
    const nombreInput = document.getElementById('nombre');
    const emailInput = document.getElementById('email');
    
    if (nombreInput) {
        nombreInput.addEventListener('input', function() {
            if (this.value.length > 30) {
                this.value = this.value.substring(0, 30);
            }
            validateNombre(this);
        });
    }
    
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            validateEmail(this);
        });
    }
}

function validateNombre(input) {
    const value = input.value.trim();
    const isValid = value.length >= 2 && value.length <= 30 && /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s\-]+$/.test(value);
    
    input.style.borderColor = isValid ? '#4CAF50' : '#f44336';
    return isValid;
}

function validateEmail(input) {
    const value = input.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 50;
    
    input.style.borderColor = isValid ? '#4CAF50' : '#f44336';
    return isValid;
}

async function handleSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const nombreInput = document.getElementById('nombre');
    const emailInput = document.getElementById('email');
    const mensajeDiv = document.getElementById('mensaje');
    
    // Obtener valores
    const nombre = nombreInput.value.trim();
    const email = emailInput.value.trim();
    
    // Validar
    if (!validateNombre(nombreInput) || !validateEmail(emailInput)) {
        showMessage(mensajeDiv, '❌ Por favor, corrige los errores en el formulario', 'error');
        return;
    }
    
    // Deshabilitar botón
    const submitBtn = form.querySelector('[type="submit"]');
    const originalText = submitBtn.value;
    submitBtn.disabled = true;
    submitBtn.value = 'Enviando...';
    
    // Mostrar carga
    showMessage(mensajeDiv, '⏳ Enviando suscripción...', 'info');
    
    try {
        // Enviar a Google Apps Script
        const response = await fetch(CONFIG.SCRIPT_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nombre: nombre,
                email: email,
                timestamp: new Date().toISOString()
            })
        });
        
        // Verificar respuesta
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.result === 'success') {
            // ÉXITO
            showMessage(mensajeDiv, '✅ ¡Gracias por suscribirte!', 'success');
            form.reset();
            
            // Guardar en localStorage
            localStorage.setItem('newsletter_subscribed', 'true');
            localStorage.setItem('subscribed_email', email);
            
        } else {
            // ERROR DEL SERVIDOR
            showMessage(mensajeDiv, `❌ ${result.message}`, 'error');
        }
        
    } catch (error) {
        console.error('Error:', error);
        
        // Intentar método alternativo (no-cors)
        try {
            await fetch(CONFIG.SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({nombre, email})
            });
            
            // Con no-cors no podemos ver la respuesta, pero asumimos éxito
            showMessage(mensajeDiv, '✅ ¡Suscripción enviada!', 'success');
            form.reset();
            
        } catch (noCorsError) {
            // Error definitivo
            showMessage(mensajeDiv, '❌ Error de conexión. Intenta nuevamente.', 'error');
        }
        
    } finally {
        // Rehabilitar botón
        submitBtn.disabled = false;
        submitBtn.value = originalText;
    }
}

function showMessage(element, text, type) {
    if (!element) return;
    
    // Configurar colores según tipo
    const styles = {
        success: {
            bgColor: '#d4edda',
            borderColor: '#c3e6cb',
            color: '#155724'
        },
        error: {
            bgColor: '#f8d7da',
            borderColor: '#f5c6cb',
            color: '#721c24'
        },
        info: {
            bgColor: '#d1ecf1',
            borderColor: '#bee5eb',
            color: '#0c5460'
        }
    };
    
    const style = styles[type] || styles.info;
    
    // Mostrar mensaje
    element.innerHTML = text;
    element.style.cssText = `
        padding: 12px 16px;
        margin: 15px 0;
        border-radius: 6px;
        border: 1px solid ${style.borderColor};
        background-color: ${style.bgColor};
        color: ${style.color};
        font-size: 14px;
        font-weight: 500;
        text-align: center;
        transition: all 0.3s ease;
    `;
    
    // Auto-ocultar después de 8 segundos (excepto éxito)
    if (type !== 'success') {
        setTimeout(() => {
            element.innerHTML = '';
            element.style.cssText = '';
        }, 8000);
    }
}

// Verificar conexión al cargar
async function checkConnection() {
    try {
        const response = await fetch(CONFIG.SCRIPT_URL);
        if (response.ok) {
            console.log('✅ Conexión con servidor establecida');
        }
    } catch (error) {
        console.warn('⚠️ No se pudo verificar conexión con el servidor');
    }
}

// Ejecutar verificación
checkConnection();