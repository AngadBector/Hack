// INNOVENGERS - AI Chatbot with Voice Support

class InnovengersAIChatbot {
    constructor() {
        this.isOpen = false;
        this.currentLanguage = 'en';
        this.isListening = false;
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        this.voices = [];
        this.isTyping = false;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.initSpeechRecognition();
        this.loadVoices();
        this.showWelcomeBadge();
    }
    
    setupEventListeners() {
        // Float button
        const floatBtn = document.getElementById('chatbotFloatBtn');
        if (floatBtn) {
            floatBtn.addEventListener('click', () => this.toggleChatbot());
        }
        
        // Close button
        const closeBtn = document.querySelector('.chatbot-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeChatbot());
        }
        
        // Language selector
        const languageSelect = document.getElementById('chatbotLanguage');
        if (languageSelect) {
            languageSelect.addEventListener('change', (e) => {
                this.currentLanguage = e.target.value;
                this.sendSystemMessage(`Language changed to ${this.getLanguageName(e.target.value)}`);
            });
        }
        
        // Voice toggle
        const voiceToggle = document.getElementById('voiceToggle');
        if (voiceToggle) {
            voiceToggle.addEventListener('click', () => this.toggleVoiceMode());
        }
        
        // Chat input
        const chatInput = document.getElementById('chatInput');
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            });
        }
        
        // Send button
        const sendBtn = document.getElementById('sendChatBtn');
        if (sendBtn) {
            sendBtn.addEventListener('click', () => this.sendMessage());
        }
        
        // Voice input button
        const voiceBtn = document.getElementById('voiceInputBtn');
        if (voiceBtn) {
            voiceBtn.addEventListener('click', () => this.toggleVoiceInput());
        }
        
        // Close modal when clicking outside
        const modal = document.getElementById('aiChatbotModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeChatbot();
                }
            });
        }
    }
    
    initSpeechRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = this.getLanguageCode(this.currentLanguage);
            
            this.recognition.onstart = () => {
                this.isListening = true;
                this.showVoiceIndicator();
                document.getElementById('voiceInputBtn').classList.add('recording');
            };
            
            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                document.getElementById('chatInput').value = transcript;
                this.sendMessage();
            };
            
            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.hideVoiceIndicator();
                this.isListening = false;
                document.getElementById('voiceInputBtn').classList.remove('recording');
            };
            
            this.recognition.onend = () => {
                this.isListening = false;
                this.hideVoiceIndicator();
                document.getElementById('voiceInputBtn').classList.remove('recording');
            };
        }
    }
    
    loadVoices() {
        this.voices = this.synthesis.getVoices();
        
        // Reload voices when they change (some browsers load them asynchronously)
        this.synthesis.onvoiceschanged = () => {
            this.voices = this.synthesis.getVoices();
        };
    }
    
    toggleChatbot() {
        const modal = document.getElementById('aiChatbotModal');
        if (this.isOpen) {
            this.closeChatbot();
        } else {
            this.openChatbot();
        }
    }
    
    openChatbot() {
        const modal = document.getElementById('aiChatbotModal');
        const badge = document.getElementById('chatbotBadge');
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
        
        this.isOpen = true;
        
        // Hide notification badge
        if (badge) {
            badge.style.display = 'none';
        }
        
        // Focus on input
        setTimeout(() => {
            document.getElementById('chatInput').focus();
        }, 300);
    }
    
    closeChatbot() {
        const modal = document.getElementById('aiChatbotModal');
        
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 300);
        
        this.isOpen = false;
        
        // Stop any ongoing speech
        if (this.isListening) {
            this.recognition.stop();
        }
        this.synthesis.cancel();
    }
    
    toggleVoiceMode() {
        const voiceToggle = document.getElementById('voiceToggle');
        const isEnabled = voiceToggle.classList.contains('active');
        
        if (isEnabled) {
            voiceToggle.classList.remove('active');
            this.synthesis.cancel();
        } else {
            voiceToggle.classList.add('active');
            this.speak("Voice mode enabled. I'll now read my responses aloud.");
        }
    }
    
    toggleVoiceInput() {
        if (!this.recognition) {
            alert('Speech recognition is not supported in your browser. Please use Chrome, Edge, or Safari.');
            return;
        }
        
        if (this.isListening) {
            this.recognition.stop();
        } else {
            this.recognition.lang = this.getLanguageCode(this.currentLanguage);
            this.recognition.start();
        }
    }
    
    sendMessage() {
        const input = document.getElementById('chatInput');
        const message = input.value.trim();
        
        if (!message) return;
        
        // Add user message to chat
        this.addMessage(message, 'user');
        input.value = '';
        
        // Show typing indicator
        this.showTypingIndicator();
        
        // Send to AI backend
        this.sendToAI(message);
    }
    
    sendQuickMessage(message) {
        document.getElementById('chatInput').value = message;
        this.sendMessage();
    }
    
    sendToAI(message) {
        fetch('/chatbot-query', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message: message,
                language: this.currentLanguage
            })
        })
        .then(response => response.json())
        .then(data => {
            this.hideTypingIndicator();
            
            if (data.success) {
                this.addMessage(data.response, 'bot');
                
                // Speak response if voice mode is enabled
                const voiceToggle = document.getElementById('voiceToggle');
                if (voiceToggle.classList.contains('active')) {
                    this.speak(data.response);
                }
            } else {
                this.addMessage('Sorry, I encountered an error. Please try again.', 'bot');
            }
        })
        .catch(error => {
            console.error('Chatbot error:', error);
            this.hideTypingIndicator();
            this.addMessage('Sorry, I\'m having trouble connecting. Please check your internet connection and try again.', 'bot');
        });
    }
    
    addMessage(text, sender) {
        const messagesContainer = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${sender}-message`;
        
        const avatar = sender === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-avatar">${avatar}</div>
            <div class="message-content">
                <div class="message-text">
                    <p>${this.formatMessage(text)}</p>
                    <div class="message-time">${timestamp}</div>
                </div>
            </div>
        `;
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    sendSystemMessage(text) {
        const messagesContainer = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chat-message system-message';
        messageDiv.innerHTML = `
            <div class="system-message-text">
                <span>ℹ️ ${text}</span>
            </div>
        `;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    formatMessage(text) {
        // Convert URLs to links
        text = text.replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank">$1</a>');
        
        // Convert line breaks to <br>
        text = text.replace(/\n/g, '<br>');
        
        return text;
    }
    
    showTypingIndicator() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) {
            indicator.classList.add('active');
        }
        this.isTyping = true;
    }
    
    hideTypingIndicator() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) {
            indicator.classList.remove('active');
        }
        this.isTyping = false;
    }
    
    showVoiceIndicator() {
        const indicator = document.getElementById('voiceIndicator');
        if (indicator) {
            indicator.classList.add('active');
        }
    }
    
    hideVoiceIndicator() {
        const indicator = document.getElementById('voiceIndicator');
        if (indicator) {
            indicator.classList.remove('active');
        }
    }
    
    speak(text) {
        if (!this.synthesis) return;
        
        // Cancel any ongoing speech
        this.synthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = this.getLanguageCode(this.currentLanguage);
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.volume = 0.8;
        
        // Try to find a voice for the current language
        const voice = this.voices.find(v => v.lang.startsWith(this.getLanguageCode(this.currentLanguage)));
        if (voice) {
            utterance.voice = voice;
        }
        
        this.synthesis.speak(utterance);
    }
    
    getLanguageCode(lang) {
        const codes = {
            'en': 'en-US',
            'hi': 'hi-IN',
            'es': 'es-ES',
            'fr': 'fr-FR',
            'de': 'de-DE',
            'pt': 'pt-BR',
            'ja': 'ja-JP',
            'ko': 'ko-KR'
        };
        return codes[lang] || 'en-US';
    }
    
    getLanguageName(lang) {
        const names = {
            'en': 'English',
            'hi': 'हिंदी (Hindi)',
            'es': 'Español (Spanish)',
            'fr': 'Français (French)',
            'de': 'Deutsch (German)',
            'pt': 'Português (Portuguese)',
            'ja': '日本語 (Japanese)',
            'ko': '한국어 (Korean)'
        };
        return names[lang] || 'English';
    }
    
    showWelcomeBadge() {
        const badge = document.getElementById('chatbotBadge');
        if (badge) {
            badge.style.display = 'flex';
            badge.textContent = 'AI';
        }
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add chatbot HTML to page
    const chatbotHTML = `
        <!-- AI Chatbot Modal -->
        <div id="aiChatbotModal" class="modal chatbot-modal">
            <div class="modal-content chatbot-content">
                <div class="modal-header chatbot-header">
                    <div class="chatbot-title">
                        <div class="chatbot-avatar"><i class="fas fa-robot"></i></div>
                        <div class="chatbot-info">
                            <h3><i class="fas fa-brain"></i> INNOVENGERS AI Chatbot</h3>
                            <div class="chatbot-status">
                                <span class="status-indicator online"></span>
                                <span>AI Chatbot Online - Ready to help</span>
                            </div>
                        </div>
                    </div>
                    <div class="chatbot-controls">
                        <select id="chatbotLanguage" class="language-select">
                            <option value="en">🇺🇸 English</option>
                            <option value="hi">🇮🇳 हिंदी</option>
                            <option value="es">🇪🇸 Español</option>
                            <option value="fr">🇫🇷 Français</option>
                            <option value="de">🇩🇪 Deutsch</option>
                            <option value="pt">🇧🇷 Português</option>
                            <option value="ja">🇯🇵 日本語</option>
                            <option value="ko">🇰🇷 한국어</option>
                        </select>
                        <button class="voice-toggle" id="voiceToggle" title="Toggle Voice">
                            <span class="voice-icon">🎤</span>
                        </button>
                        <span class="modal-close chatbot-close">&times;</span>
                    </div>
                </div>
                
                <div class="chatbot-body">
                    <div class="chat-messages" id="chatMessages">
                        <div class="chat-message bot-message welcome-message">
                            <div class="message-avatar"><i class="fas fa-robot"></i></div>
                            <div class="message-content">
                                <div class="message-text">
                                    <p><strong>🤖 Hello! I'm your INNOVENGERS AI Chatbot.</strong></p>
                                    <p>I'm an intelligent assistant powered by AI to help you with environmental tasks:</p>
                                    <ul>
                                        <li>🌱 Environmental task guidance and completion</li>
                                        <li>🌍 Air pollution and water conservation tips</li>
                                        <li>📋 Step-by-step task instructions</li>
                                        <li>🏆 Rewards system and points tracking</li>
                                        <li>📝 Environmental issue reporting guidance</li>
                                    </ul>
                                    <p><i class="fas fa-brain"></i> <strong>Ask me anything about environmental protection!</strong></p>
                                </div>
                                <div class="message-actions">
                                    <button class="quick-action" onclick="sendQuickMessage('How do I complete environmental tasks?')">
                                        📋 Task Help
                                    </button>
                                    <button class="quick-action" onclick="sendQuickMessage('Tell me about air pollution')">
                                        🌬️ Air Pollution
                                    </button>
                                    <button class="quick-action" onclick="sendQuickMessage('How do I earn rewards?')">
                                        🏆 Rewards
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="voice-indicator" id="voiceIndicator">
                        <div class="voice-animation">
                            <div class="voice-bar"></div>
                            <div class="voice-bar"></div>
                            <div class="voice-bar"></div>
                            <div class="voice-bar"></div>
                            <div class="voice-bar"></div>
                        </div>
                        <span class="voice-text">Listening...</span>
                    </div>
                </div>
                
                <div class="chatbot-footer">
                    <div class="chat-input-container">
                        <input type="text" id="chatInput" class="chat-input" 
                               placeholder="Ask me about environmental tasks, pollution, or rewards..." 
                               maxlength="500">
                        <button id="voiceInputBtn" class="voice-input-btn" title="Voice Input">
                            🎤
                        </button>
                        <button id="sendChatBtn" class="send-chat-btn" title="Send Message">
                            📤
                        </button>
                    </div>
                    <div class="chat-footer-info">
                        <span class="typing-indicator" id="typingIndicator">
                            <span class="typing-dots">
                                <span></span>
                                <span></span>
                                <span></span>
                            </span>
                            AI is typing...
                        </span>
                        <div class="chat-info">
                            <span>🔒 Your conversations are private</span>
                            <span>•</span>
                            <span>🌍 Multilingual support</span>
                            <span>•</span>
                            <span>🎤 Voice enabled</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Chatbot Floating Button -->
        <div class="chatbot-float-btn" id="chatbotFloatBtn" title="Open AI Chatbot Assistant">
            <div class="float-btn-icon"><i class="fas fa-robot"></i></div>
            <div class="float-btn-pulse"></div>
            <div class="notification-badge" id="chatbotBadge">AI</div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', chatbotHTML);
    
    // Initialize chatbot
    window.innovengersAI = new InnovengersAIChatbot();
});

// Add CSS for system messages
const style = document.createElement('style');
style.textContent = `
    .system-message {
        align-self: center;
        margin: 1rem 0;
    }
    
    .system-message-text {
        background: rgba(255, 255, 255, 0.1);
        border-radius: 1rem;
        padding: 0.5rem 1rem;
        font-size: 0.75rem;
        opacity: 0.8;
        text-align: center;
    }
    
    .message-time {
        font-size: 0.7rem;
        opacity: 0.6;
        margin-top: 0.5rem;
        text-align: right;
    }
`;
document.head.appendChild(style);