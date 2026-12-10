// Inicio — menú móvil, pestañas de conferencias, franja de empresas,
// video de fondo con "Activa el sonido" y año del pie.
(() => {
  // Menú móvil
  const menuButton = document.querySelector('.menu-toggle')
  const nav = document.querySelector('#main-nav')
  if (menuButton && nav) {
    const setMenu = open => {
      menuButton.setAttribute('aria-expanded', String(open))
      menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú')
      nav.classList.toggle('is-open', open)
    }
    menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'))
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)))
    document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false) })
  }

  // Pestañas de conferencias (flechas, Inicio y Fin para moverse)
  const tabs = [...document.querySelectorAll('[role="tab"]')]
  const activate = (tab, moveFocus = false) => {
    tabs.forEach(item => {
      const selected = item === tab
      item.setAttribute('aria-selected', String(selected))
      item.tabIndex = selected ? 0 : -1
      document.getElementById(item.getAttribute('aria-controls')).hidden = !selected
    })
    if (moveFocus) tab.focus()
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab))
    tab.addEventListener('keydown', event => {
      let next
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length
      else if (event.key === 'Home') next = 0
      else if (event.key === 'End') next = tabs.length - 1
      else return
      event.preventDefault()
      activate(tabs[next], true)
    })
  })

  // Franja de empresas: se duplica para un desplazamiento continuo.
  // Sin JS o con "movimiento reducido" queda como una grilla estática.
  const band = document.querySelector('.logos-band')
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (band && !reduce) {
    const track = band.querySelector('.logos-track')
    const originals = [...track.children]
    originals.forEach(img => {
      const copy = img.cloneNode(true)
      copy.setAttribute('aria-hidden', 'true')
      track.appendChild(copy)
    })
    track.style.setProperty('--dur', (originals.length * 3.2) + 's')
    band.classList.add('animado')
  }

  // Video de presentación de fondo + "Activa el sonido"
  // El video corre silenciado y atenuado; el botón le da audio desde el
  // inicio y permite volver a silenciarlo.
  const botonSonido = document.querySelector('.btn-sonido')
  const presentacion = document.getElementById('video-presentacion')
  if (botonSonido && presentacion) {
    const texto = botonSonido.querySelector('.btn-sonido-texto')
    const barra = botonSonido.querySelector('.btn-sonido-barra span')
    let escuchada = false
    const conSonido = () => !presentacion.muted && !presentacion.paused
    const actualizar = () => {
      botonSonido.setAttribute('aria-pressed', String(conSonido()))
      texto.textContent = conSonido() ? 'Silenciar presentación' : 'Activa el sonido'
    }
    botonSonido.addEventListener('click', () => {
      if (conSonido()) {
        presentacion.muted = true
      } else {
        if (!escuchada) {
          presentacion.currentTime = 0
          escuchada = true
        }
        presentacion.muted = false
        presentacion.play().catch(() => {})
      }
      actualizar()
    })
    ;['play', 'pause', 'volumechange'].forEach(evento => presentacion.addEventListener(evento, actualizar))
    presentacion.addEventListener('timeupdate', () => {
      if (barra && presentacion.duration) {
        barra.style.width = (100 * presentacion.currentTime / presentacion.duration) + '%'
      }
    })
    // Con "movimiento reducido" el video no se reproduce solo
    if (reduce) presentacion.pause()
  }

  const year = document.querySelector('#year')
  if (year) year.textContent = new Date().getFullYear()
})()
