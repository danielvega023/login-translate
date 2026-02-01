const container = document.querySelector(".container");
const btnRegistrarse = document.getElementById("sign-up-btn");
const btnIniciarSesion = document.getElementById("sign-in-btn");
const forms = document.querySelectorAll("form");

// Transición entre formularios
btnRegistrarse.addEventListener("click", () => {
    container.classList.add("sign-up-mode");
    playSoundEffect();
});

btnIniciarSesion.addEventListener("click", () => {
    container.classList.remove("sign-up-mode");
    playSoundEffect();
});

// Efectos de sonido
function playSoundEffect() {
    // Crear sonido sintético para transición
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.3);
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
}

// Validación de formularios
forms.forEach(form => {
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        
        const inputs = this.querySelectorAll("input[required]");
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.style.border = "1px solid #ff0000";
                input.style.boxShadow = "0 0 10px #ff0000";
                isValid = false;
                
                setTimeout(() => {
                    input.style.border = "";
                    input.style.boxShadow = "";
                }, 2000);
            }
        });
        
        if (isValid) {
            // Efecto de envío exitoso
            const btn = this.querySelector(".btn");
            const originalText = btn.value;
            
            btn.value = "PROCESANDO...";
            btn.disabled = true;
            btn.style.opacity = "0.7";
            
            // Simular envío
            setTimeout(() => {
                btn.value = "¡ÉXITO!";
                btn.style.background = "linear-gradient(45deg, #00ff88, #00d9ff)";
                
                setTimeout(() => {
                    btn.value = originalText;
                    btn.disabled = false;
                    btn.style.opacity = "1";
                    btn.style.background = "";
                    
                    // Mostrar mensaje de éxito
                    showNotification("Operación completada con éxito");
                }, 1500);
            }, 2000);
        }
    });
});

// Notificaciones
function showNotification(message) {
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 217, 255, 0.9);
        color: #0a0a0f;
        padding: 15px 25px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        gap: 10px;
        font-family: 'Orbitron', sans-serif;
        font-weight: 600;
        z-index: 1000;
        animation: slideIn 0.3s ease;
        border: 1px solid #00d9ff;
        box-shadow: 0 0 20px rgba(0, 217, 255, 0.5);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = "slideOut 0.3s ease";
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Efectos de entrada en inputs
document.querySelectorAll(".input-field input").forEach(input => {
    input.addEventListener("focus", function() {
        this.parentElement.style.transform = "scale(1.02)";
        this.parentElement.style.borderColor = "var(--accent-color)";
        this.parentElement.style.boxShadow = "0 0 15px var(--accent-color)";
    });
    
    input.addEventListener("blur", function() {
        this.parentElement.style.transform = "scale(1)";
        this.parentElement.style.borderColor = "";
        this.parentElement.style.boxShadow = "";
    });
});

// Animación del holograma
const hologram = document.getElementById("hologram");
if (hologram) {
    setInterval(() => {
        hologram.style.filter = `drop-shadow(0 0 15px ${Math.random() > 0.5 ? 'var(--primary-color)' : 'var(--secondary-color)'})`;
    }, 2000);
}

// Añadir estilos para las animaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);