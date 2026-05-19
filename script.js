const app = {
    isLoggedIn: false,
    currentUser: 'Yordan',
    currentView: 'view-home',

    init() {
        this.cacheDOM();
        this.bindEvents();
        this.navigate('view-home');
    },

    cacheDOM() {
        // Navigation & Views
        this.views = document.querySelectorAll('.view-section');
        this.navBtns = document.querySelectorAll('.nav-btn');
        this.logo = document.getElementById('nav-logo');
        
        // Auth UI
        this.authGuest = document.getElementById('auth-guest');
        this.authLogged = document.getElementById('auth-logged');
        this.btnLogin = document.getElementById('btn-login');
        this.btnLogout = document.getElementById('btn-logout');
        
        // Modals
        this.loginModal = document.getElementById('login-modal');
        this.loginForm = document.getElementById('login-form');
        this.btnCloseModal = document.getElementById('btn-close-modal');
        this.modalOverlay = document.getElementById('modal-overlay');

        this.alertModal = document.getElementById('alert-modal');
        this.alertTitle = document.getElementById('alert-title');
        this.alertDesc = document.getElementById('alert-desc');
        this.btnCloseAlert = document.getElementById('btn-close-alert');
        this.alertOverlay = document.getElementById('alert-overlay');
        
        // Modules specific UI
        this.docsUnauth = document.getElementById('docs-unauth');
        this.docsAuth = document.getElementById('docs-auth');
        this.triggerLogins = document.querySelectorAll('.trigger-login');
        
        this.appointmentForm = document.getElementById('appointment-form');
        this.successMessage = document.getElementById('success-message');

        // Chat Widget
        this.btnToggleChat = document.getElementById('btn-toggle-chat');
        this.chatWindow = document.getElementById('chat-window');
        this.btnCloseChat = document.getElementById('btn-close-chat');
        this.chatFlow = document.getElementById('chat-flow');
        this.chatInput = document.getElementById('chat-input');
        this.btnSendChat = document.getElementById('btn-send-chat');
        this.btnMic = document.getElementById('btn-mic');
        this.initialOptions = document.getElementById('initial-options');

        // Simulated voice intents
        this.voiceIntents = [
            "quiero agendar una hora",
            "necesito descargar mi certificado",
            "quiero revisar mi solicitud",
            "no sé qué trámite hacer"
        ];
        this.voiceIntentIndex = 0;
    },

    bindEvents() {
        // Navigation Routing
        this.navBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const target = e.currentTarget.dataset.target;
                if(target) this.navigate(target);
            });
        });
        this.logo.addEventListener('click', () => this.navigate('view-home'));

        // Modal triggers
        this.btnLogin.addEventListener('click', () => this.openModal(this.loginModal));
        this.triggerLogins.forEach(btn => btn.addEventListener('click', () => this.openModal(this.loginModal)));
        this.btnCloseModal.addEventListener('click', () => this.closeModal(this.loginModal));
        this.modalOverlay.addEventListener('click', () => this.closeModal(this.loginModal));

        // Alert Modal
        this.btnCloseAlert.addEventListener('click', () => this.closeModal(this.alertModal));
        this.alertOverlay.addEventListener('click', () => this.closeModal(this.alertModal));

        document.querySelectorAll('.trigger-alert').forEach(card => {
            card.addEventListener('click', (e) => {
                const target = e.currentTarget;
                this.alertTitle.textContent = target.dataset.title;
                this.alertDesc.textContent = target.dataset.desc;
                this.openModal(this.alertModal);
            });
        });

        // Download simulation
        document.querySelectorAll('.action-download').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const oldText = e.target.textContent;
                e.target.textContent = "Descargando...";
                setTimeout(() => {
                    e.target.textContent = oldText;
                    alert("Documento descargado en su dispositivo (Simulación).");
                }, 1000);
            });
        });

        // Auth handling
        this.loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        this.btnLogout.addEventListener('click', () => this.handleLogout());
        document.getElementById('btn-crear-cuenta').addEventListener('click', () => {
            alert("Redirigiendo a formulario de creación de cuenta...");
        });

        // Appointment form
        if(this.appointmentForm) {
            this.appointmentForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const tramite = document.getElementById('tramite').value;
                const fecha = document.getElementById('fecha').value;
                const hora = document.getElementById('hora').value;

                if(!tramite || !fecha || !hora) {
                    alert("Por favor complete todos los campos.");
                    return;
                }

                const btn = this.appointmentForm.querySelector('button[type="submit"]');
                btn.textContent = 'Procesando reserva...';
                btn.disabled = true;

                setTimeout(() => {
                    document.getElementById('resumen-tramite').textContent = tramite;
                    document.getElementById('resumen-fecha').textContent = fecha;
                    document.getElementById('resumen-hora').textContent = hora;

                    this.appointmentForm.classList.add('hidden');
                    this.successMessage.classList.remove('hidden');
                    btn.textContent = 'Confirmar Reserva de Hora';
                    btn.disabled = false;
                }, 1000);
            });
        }

        // Chat events
        this.btnToggleChat.addEventListener('click', () => this.toggleChat());
        this.btnCloseChat.addEventListener('click', () => this.toggleChat(false));
        this.btnSendChat.addEventListener('click', () => this.handleChatInput(this.chatInput.value));
        this.chatInput.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') this.handleChatInput(this.chatInput.value);
        });

        // Chat quick actions
        document.querySelectorAll('.quick-action').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                let text = e.target.textContent;
                if(action === 'guia') text = 'No sé qué trámite hacer';
                this.handleChatInput(text);
            });
        });

        // Chat Mic Logic
        let isRecording = false;
        this.btnMic.addEventListener('click', () => {
            isRecording = !isRecording;
            if(isRecording) {
                this.btnMic.classList.add('active');
                this.chatInput.placeholder = "Escuchando su voz...";
                this.chatInput.disabled = true;
                
                // Simulate voice recognition
                setTimeout(() => {
                    this.btnMic.classList.remove('active');
                    this.chatInput.disabled = false;
                    this.chatInput.placeholder = "Escriba aquí...";
                    
                    // Cycle through intents for demo purposes
                    const recognizedText = this.voiceIntents[this.voiceIntentIndex];
                    this.voiceIntentIndex = (this.voiceIntentIndex + 1) % this.voiceIntents.length;
                    
                    this.handleChatInput(recognizedText);
                    isRecording = false;
                }, 2000);
            } else {
                this.btnMic.classList.remove('active');
                this.chatInput.placeholder = "Escriba aquí...";
                this.chatInput.disabled = false;
            }
        });
    },

    navigate(viewId) {
        // Hide all views
        this.views.forEach(view => view.classList.remove('active'));
        // Show target view
        const targetView = document.getElementById(viewId);
        if(targetView) targetView.classList.add('active');
        this.currentView = viewId;
        window.scrollTo(0, 0);

        // Update active state on nav links
        document.querySelectorAll('nav .nav-link').forEach(link => {
            link.classList.remove('active');
            if(link.dataset.target === viewId) link.classList.add('active');
        });
    },

    resetAppointmentForm() {
        this.appointmentForm.reset();
        this.appointmentForm.classList.remove('hidden');
        this.successMessage.classList.add('hidden');
    },

    openModal(modalElem) {
        modalElem.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    },

    closeModal(modalElem) {
        modalElem.classList.add('hidden');
        document.body.style.overflow = '';
    },

    handleLogin(e) {
        e.preventDefault();
        const btn = this.loginForm.querySelector('button[type="submit"]');
        btn.textContent = 'Autenticando...';
        
        setTimeout(() => {
            this.isLoggedIn = true;
            this.updateAuthUI();
            this.closeModal(this.loginModal);
            this.loginForm.reset();
            btn.textContent = 'Ingresar a mi cuenta';
        }, 800);
    },

    handleLogout() {
        this.isLoggedIn = false;
        this.updateAuthUI();
        if(this.currentView === 'view-documentos') {
            this.updateAuthUI(); 
        }
        alert("Sesión cerrada correctamente.");
    },

    updateAuthUI() {
        if(this.isLoggedIn) {
            this.authGuest.classList.add('hidden');
            this.authLogged.classList.remove('hidden');
            
            // Unhide documents
            this.docsUnauth.classList.add('hidden');
            this.docsAuth.classList.remove('hidden');
        } else {
            this.authGuest.classList.remove('hidden');
            this.authLogged.classList.add('hidden');
            
            // Hide documents
            this.docsUnauth.classList.remove('hidden');
            this.docsAuth.classList.add('hidden');
        }
    },

    toggleChat(forceState) {
        const isHidden = this.chatWindow.classList.contains('hidden');
        const shouldShow = forceState !== undefined ? forceState : isHidden;
        
        if(shouldShow) {
            this.chatWindow.classList.remove('hidden');
            this.btnToggleChat.classList.add('hidden');
            this.chatInput.focus();
        } else {
            this.chatWindow.classList.add('hidden');
            this.btnToggleChat.classList.remove('hidden');
        }
    },

    addChatMessage(text, sender = 'bot') {
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-message ${sender} mt-2`;
        
        let avatarHtml = '';
        if(sender === 'bot') {
            avatarHtml = `<div class="avatar"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg></div>`;
        }

        msgDiv.innerHTML = `
            ${avatarHtml}
            <div class="message-content">${text}</div>
        `;
        this.chatFlow.appendChild(msgDiv);
        this.chatFlow.scrollTop = this.chatFlow.scrollHeight;
    },

    handleChatInput(text) {
        if(!text.trim()) return;
        
        this.addChatMessage(text, 'user');
        this.chatInput.value = '';
        if(this.initialOptions) this.initialOptions.style.display = 'none';

        const lowerText = text.toLowerCase();
        
        setTimeout(() => {
            // Smart Routing Logic as requested
            if(lowerText.includes('agendar') || lowerText.includes('hora') || lowerText.includes('cita')) {
                this.addChatMessage("Comprendo. Le abriré el módulo de Agendamiento de Horas de inmediato.");
                setTimeout(() => this.navigate('view-agendamiento'), 1500);
            } 
            else if (lowerText.includes('documento') || lowerText.includes('certificado') || lowerText.includes('cartola')) {
                this.addChatMessage("Perfecto. Lo redirijo a la sección de Documentos Virtuales.");
                setTimeout(() => this.navigate('view-documentos'), 1500);
            }
            else if (lowerText.includes('solicitud') || lowerText.includes('tarjeta') || lowerText.includes('datos') || lowerText.includes('revisar')) {
                this.addChatMessage("Muy bien, vamos a la sección de Solicitudes y Trámites para que pueda gestionarlo.");
                setTimeout(() => this.navigate('view-solicitudes'), 1500);
            }
            else if (lowerText.includes('guia') || lowerText.includes('paso') || lowerText.includes('no sé') || lowerText.includes('ayuda')) {
                this.addChatMessage("No se preocupe, estoy para ayudarle. ¿Desea hacer un trámite relacionado con su cuenta bancaria, una tarjeta, o desea reservar una cita para ir a la sucursal?");
                const optionsDiv = document.createElement('div');
                optionsDiv.className = 'chat-options';
                ['Agendar hora', 'Ver documentos', 'Hacer una solicitud', 'Hablar con ejecutivo'].forEach(opt => {
                    const btn = document.createElement('button');
                    btn.className = 'chat-chip';
                    btn.textContent = opt;
                    btn.onclick = () => { this.handleChatInput(opt); optionsDiv.style.display = 'none'; };
                    optionsDiv.appendChild(btn);
                });
                this.chatFlow.appendChild(optionsDiv);
                this.chatFlow.scrollTop = this.chatFlow.scrollHeight;
            }
            else {
                this.addChatMessage("Entiendo. Para poder derivarlo al lugar correcto, ¿podría indicarme si busca agendar una visita, descargar un documento o hacer una solicitud en línea?");
            }
        }, 800);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
