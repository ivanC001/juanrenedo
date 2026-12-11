// Inicio — pestañas de conferencias, franja de empresas,
// presentación en ventana y año del pie.
(() => {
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

  // Presentación en ventana: solo se reproduce (con sonido) cuando el
  // visitante la abre; al cerrar se pausa.
  const dialog = document.getElementById('video-dialog')
  const presentacion = document.getElementById('video-presentacion')
  const abrir = document.querySelector('[data-video-open]')
  if (dialog && presentacion && abrir && typeof dialog.showModal === 'function') {
    abrir.addEventListener('click', () => {
      dialog.showModal()
      presentacion.play().catch(() => {})
    })
    dialog.querySelector('[data-video-close]').addEventListener('click', () => dialog.close())
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close() })
    dialog.addEventListener('close', () => presentacion.pause())
  } else if (abrir) {
    abrir.hidden = true
  }

  const year = document.querySelector('#year')
  if (year) year.textContent = new Date().getFullYear()
})()
