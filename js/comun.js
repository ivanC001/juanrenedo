// Cabecera y pie comunes: menú móvil (botón .menu-toggle + nav#main-nav)
// y año actual en el pie.
(() => {
  document.querySelectorAll('.jr-anio').forEach(el => { el.textContent = new Date().getFullYear() })

  const boton = document.querySelector('.site-header .menu-toggle')
  const nav = document.querySelector('#main-nav')
  if (!boton || !nav) return
  const abrir = abierto => {
    boton.setAttribute('aria-expanded', String(abierto))
    boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú')
    nav.classList.toggle('is-open', abierto)
  }
  boton.addEventListener('click', () => abrir(boton.getAttribute('aria-expanded') !== 'true'))
  nav.querySelectorAll('a').forEach(enlace => enlace.addEventListener('click', () => abrir(false)))
  document.addEventListener('keydown', evento => { if (evento.key === 'Escape') abrir(false) })
})()
