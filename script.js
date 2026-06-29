function actualizarCountdown() {

    const fechaEvento = new Date("August 27, 2026 20:00:00").getTime();

    const ahora = new Date().getTime();

    const diferencia = fechaEvento - ahora;

    if (diferencia <= 0) {

        document.getElementById("dias").textContent = "00";
        document.getElementById("horas").textContent = "00";
        document.getElementById("minutos").textContent = "00";
        document.getElementById("segundos").textContent = "00";

        return;
    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

    const horas = Math.floor(
        (diferencia % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutos = Math.floor(
        (diferencia % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const segundos = Math.floor(
        (diferencia % (1000 * 60)) /
        1000
    );

    document.getElementById("dias").textContent = String(dias).padStart(2, "0");
    document.getElementById("horas").textContent = String(horas).padStart(2, "0");
    document.getElementById("minutos").textContent = String(minutos).padStart(2, "0");
    document.getElementById("segundos").textContent = String(segundos).padStart(2, "0");

}

actualizarCountdown();

setInterval(actualizarCountdown, 1000);

// --- Lógica cliente: modal de confirmación y envío a WhatsApp (sin servidor)
document.addEventListener('DOMContentLoaded', function () {
    const openBtn = document.getElementById('openConfirm');
    const modal = document.getElementById('confirmModal');
    const closeBtn = document.getElementById('closeModal');
    const backdrop = document.getElementById('modalBackdrop');
    const form = document.getElementById('confirmForm');
    const phone = '50582915786'; // número para confirmación actualizado

    function showModal() {
        modal.setAttribute('aria-hidden', 'false');
        modal.classList.add('open');
        const nameInput = document.getElementById('name');
        if (nameInput) nameInput.focus();
    }

    function hideModal() {
        modal.setAttribute('aria-hidden', 'true');
        modal.classList.remove('open');
    }

    if (openBtn) openBtn.addEventListener('click', showModal);
    if (closeBtn) closeBtn.addEventListener('click', hideModal);
    if (backdrop) backdrop.addEventListener('click', hideModal);

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') hideModal();
    });

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = (document.getElementById('name').value || '').trim();
            const attend = form.querySelector('input[name="attend"]:checked')?.value || 'yes';
            const guests = (document.getElementById('guests').value || '').trim();

            if (!name) {
                alert('Por favor ingresa tu nombre.');
                return;
            }

            const attendText = attend === 'yes' ? 'Sí' : 'No';
            let message = `Confirmación de asistencia:\nNombre: ${name}\nAsistirá: ${attendText}`;
            if (guests) message += `\nAcompañantes: ${guests}`;

            const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
            hideModal();
        });
    }
});
