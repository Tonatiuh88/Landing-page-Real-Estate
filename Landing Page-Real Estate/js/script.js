document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('leadForm');
    const submitBtn = document.getElementById('submitBtn');
    const statusMsg = document.getElementById('formStatus');

    // WEBHOOK URL - ÚNICO CAMBIO REQUERIDO
    const WEBHOOK_URL = "https://agent.elimsoftai.com/webhook-test/510ff272-f8f2-498d-90c9-36a5d8d0093f";

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            // UI Loading state
            submitBtn.innerHTML = "Enviando...";
            submitBtn.style.opacity = "0.7";
            submitBtn.disabled = true;

            // Collect Data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());

            try {
                // Si el usuario no ha puesto su webhook real, simulamos éxito para que vea la experiencia
                if (WEBHOOK_URL === "Aquí tu Webhook") {
                    console.warn("Estás usando la URL de prueba. Configura tu Webhook real en el código.");
                    await new Promise(r => setTimeout(r, 1500)); // Simulamos retardo de red
                    // Lanzamos éxito simulado
                    throw new Error("SimulacionExistosa");
                }

                const response = await fetch(WEBHOOK_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data)
                });

                if (response.ok) {
                    showSuccess();
                } else {
                    showError();
                }
            } catch (error) {
                if (error.message === "SimulacionExistosa") {
                    showSuccess();
                } else {
                    console.error('Error:', error);
                    showError();
                }
            }
        });
    }

    function showSuccess() {
        form.reset();
        submitBtn.innerHTML = "SOLICITAR MI PLAN IA";
        submitBtn.style.opacity = "1";
        submitBtn.disabled = false;

        statusMsg.style.display = "block";
        statusMsg.style.color = "#10B981";
        statusMsg.textContent = "¡Solicitud recibida! Te contactaremos en breve.";

        // Redirigir a página de gracias
        window.location.href = "gracias.html";
    }

    function showError() {
        submitBtn.innerHTML = "SOLICITAR MI PLAN IA";
        submitBtn.style.opacity = "1";
        submitBtn.disabled = false;

        statusMsg.style.display = "block";
        statusMsg.style.color = "#EF4444";
        statusMsg.textContent = "Hubo un error. Por favor intenta de nuevo o contáctanos por WhatsApp.";
    }
});
