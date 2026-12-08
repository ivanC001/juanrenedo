document.addEventListener('DOMContentLoaded', () => {
    // 1. Configura tu fecha aquí
    const targetDate = new Date("October 6, 2026 10:00:00").getTime();

    const updateTimer = () => {
        const now = new Date().getTime();
        const diff = targetDate - now;

        if (diff <= 0) {
            document.getElementById("counter").innerHTML = "<h3>¡EL EVENTO COMENZÓ!</h3>";
            return;
        }

        // Cálculos
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        // Inyectar en el HTML (con el 0 delante si es unidad)
        document.getElementById("days").innerText = d.toString().padStart(2, '0');
        document.getElementById("hours").innerText = h.toString().padStart(2, '0');
        document.getElementById("minutes").innerText = m.toString().padStart(2, '0');
        document.getElementById("seconds").innerText = s.toString().padStart(2, '0');
    };

    // Ejecutar cada segundo
    setInterval(updateTimer, 1000);
    updateTimer(); // Ejecución inicial para evitar el "00" al cargar
});