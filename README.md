# juanrenedo

Sitio estático de **juanrenedo.com** (HTML/CSS/JS + formularios PHP), tal como vive en `public_html` del hosting.

## Qué incluye

| Carpeta | Contenido |
|---|---|
| `index.html`, `css/`, `js/`, `assets/` | Home y recursos globales |
| `pages/` | About, contacto, podcast y demás páginas (`enviar.php` = formulario de contacto) |
| `conferences/` | Landings de conferencias |
| `educacion/`, `gym/`, `idiomas/`, `restaurantes/` | Landings por sector |
| `podcast/`, `training/`, `training-nuevo/` | Subsitios |

No se incluye `richspeakers/` (es un WordPress que se gestiona aparte en el servidor).

## Credenciales

Las contraseñas SMTP y la API key de Mailchimp **no están en el repositorio**. Todos los PHP las leen de `config/credenciales.php`, que está en `.gitignore`.

Para desplegar o trabajar en local:

1. Copia `config/credenciales.example.php` como `config/credenciales.php`.
2. Rellena los valores (cuentas SMTP de Gmail, Hostinger y API key de Mailchimp).
3. Sube `config/credenciales.php` al servidor dentro de `public_html/config/` (la carpeta trae un `.htaccess` que bloquea el acceso web).

Si actualizas en el servidor algún `smtp-config.php`, `order-form.php`, `popup-form.php` o `pages/enviar.php` con la versión de este repositorio, ese archivo de credenciales debe existir; si no, el formulario dará error.
