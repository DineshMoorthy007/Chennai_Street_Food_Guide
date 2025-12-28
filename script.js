// Chennai Guide JavaScript functionality

class ChennaiGuide {
    constructor() {
        this.chatMessages = document.getElementById('chatMessages');
        this.userInput = document.getElementById('userInput');
        
        // Local slang mapping
        this.slangMap = {
            'coffee': 'filter kaapi',
            'tea': 'tea kadai',
            'snacks': 'bajji and sundal',
            'breakfast': 'tiffin',
            'rickshaw': 'auto',
            'restaurant': 'kadai',
            'fritters': 'bajji',
            'chickpeas': 'sundal',
            'bread': 'porotta',
            'brother': 'anna',
            'sir': 'anna',
            'curry': 'salna',
            'gravy': 'salna',
            'temple food': 'prasadam'
        };
        
        // Location-based recommendations
        this.locations = {
            'marina beach': {
                'food': ['sundal', 'ice cream', 'murukku'],
                'vibe': 'evening crowd, sea breeze, perfect for sunset kaapi',
                'tip': 'Best enjoyed while watching the waves'
            },
            'besant nagar': {
                'food': ['bajji', 'vada', 'filter kaapi'],
                'vibe': 'youth hangout, beachside stalls',
                'tip': 'Try the chili bajji - it\'s legendary here'
            },
            'sholinganallur': {
                'food': ['porotta with salna', 'late-night tea'],
                'vibe': 'IT hub, techie crowd, 24/7 tea kadais',
                'tip': 'Perfect for post-work hunger pangs'
            },
            'mylapore': {
                'food': ['authentic filter kaapi', 'temple prasadam'],
                'vibe': 'traditional, spiritual, morning temple visits',
                'tip': 'Visit after morning prayers for the best kaapi'
            },
            't nagar': {
                'food': ['porotta', 'quick snacks', 'street chaats'],
                'vibe': 'shopping district, fast-paced',
                'tip': 'Grab a quick bite between shopping sprees'
            },
            'central railway station': {
                'food': ['railway biriyani', 'masala chai', 'samosa'],
                'vibe': 'transit hub, bustling crowds, 24/7 energy',
                'tip': 'Famous for authentic railway biriyani and round-the-clock chai stalls'
            }
        };
        
        // Random local tips
        this.localTips = [
            "🚗 Auto drivers are your best food guides - they know every hidden gem!",
            "☕ Filter kaapi strength matters more than fancy preparations",
            "🌅 Tea kadais are social hubs for gossip, cricket talk, and politics",
            "🍴 Evening snacks are more popular than lunch street food",
            "🏖️ Marina Beach sundal tastes best at sunset",
            "🌶️ Besant Nagar's chili bajji is legendary among locals",
            "💻 Sholinganallur has the best late-night porotta for techies",
            "🛕 Mylapore filter kaapi is strongest after morning prayers"
        ];
        
        // Seasonal recommendations
        this.seasonalFoods = {
            'summer': ['jigarthanda', 'ice gola', 'tender coconut'],
            'monsoon': ['hot bajji', 'steaming tea', 'pakoras'],
            'winter': ['temple prasadam', 'pongal', 'sakkarai pongal']
        };
    }
    
    processQuery(query) {
        query = query.toLowerCase().trim();
        
        // Location-based queries
        for (let loc in this.locations) {
            if (query.includes(loc) || this.locations[loc].food.some(food => query.includes(food))) {
                const data = this.locations[loc];
                const food = data.food[Math.floor(Math.random() * data.food.length)];
                return {
                    text: `🍴 For ${this.capitalizeWords(loc)}, try some ${food}!`,
                    details: `✨ Vibe: ${data.vibe}<br>💡 Local tip: ${data.tip}`
                };
            }
        }
        
        // Food type queries
        if (query.includes('coffee') || query.includes('kaapi')) {
            return {
                text: "☕ You mean filter kaapi! Head to Mylapore for the most authentic experience.",
                details: "Strong, aromatic, and served in a steel tumbler - that's how we do it in Chennai! Best enjoyed with some crispy vada."
            };
        }
        
        if (query.includes('snack') || query.includes('evening')) {
            return {
                text: "🥘 Evening time calls for bajji and sundal!",
                details: "Marina Beach has the best sundal vendors. The spiced chickpeas taste amazing with the sea breeze!"
            };
        }
        
        if (query.includes('breakfast') || query.includes('morning') || query.includes('tiffin')) {
            return {
                text: "🌅 Morning tiffin is the way to go!",
                details: "Idli, dosa, vada with sambar and chutney. Find a local tiffin center - they're everywhere and absolutely authentic."
            };
        }
        
        if (query.includes('auto') || query.includes('transport') || query.includes('driver')) {
            return {
                text: "🛺 Auto drivers are your best food guides!",
                details: "They know every hidden gem. Just ask them 'Anna, enga nalla tiffin kedaikum?' (Where can I get good tiffin?)"
            };
        }
        
        if (query.includes('season') || query.includes('weather')) {
            const season = this.getCurrentSeason();
            const seasonalFood = this.seasonalFoods[season][Math.floor(Math.random() * this.seasonalFoods[season].length)];
            return {
                text: `🌦️ This ${season} season, you must try ${seasonalFood}!`,
                details: "It's perfect for the current weather and very popular among locals."
            };
        }
        
        // Default response with local flavor
        return {
            text: "🙏 Welcome to Chennai's food scene!",
            details: "Try asking about specific areas like 'Marina Beach', 'Besant Nagar', or food types like 'filter kaapi', 'bajji', or 'tiffin'. I'll give you the real local experience!"
        };
    }
    
    getCurrentSeason() {
        const month = new Date().getMonth() + 1;
        if (month >= 4 && month <= 6) return 'summer';
        if (month >= 10 && month <= 11) return 'monsoon';
        return 'winter';
    }
    
    capitalizeWords(str) {
        return str.replace(/\b\w/g, l => l.toUpperCase());
    }
    
    addMessage(text, isUser = false, details = '') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
        
        const avatar = isUser ? '👤' : '🤖';
        const messageContent = `
            <div class="message-content">
                <span class="avatar">${avatar}</span>
                <div class="text">
                    <p>${text}</p>
                    ${details ? `<p style="margin-top: 10px; opacity: 0.8;">${details}</p>` : ''}
                </div>
            </div>
        `;
        
        messageDiv.innerHTML = messageContent;
        this.chatMessages.appendChild(messageDiv);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }
    
    sendMessage() {
        const message = this.userInput.value.trim();
        if (!message) return;
        
        // Add user message
        this.addMessage(message, true);
        
        // Clear input
        this.userInput.value = '';
        
        // Process and add bot response
        setTimeout(() => {
            const response = this.processQuery(message);
            this.addMessage(response.text, false, response.details);
        }, 500);
    }
    
    askQuestion(question) {
        this.userInput.value = question;
        this.sendMessage();
    }
    
    getRandomTip() {
        return this.localTips[Math.floor(Math.random() * this.localTips.length)];
    }
}

// Initialize the guide
const guide = new ChennaiGuide();

// Global functions for HTML onclick events
function sendMessage() {
    guide.sendMessage();
}

function askQuestion(question) {
    guide.askQuestion(question);
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function scrollToGuide() {
    document.getElementById('guide').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

function showRandomTip() {
    const tip = guide.getRandomTip();
    guide.addMessage(tip, false);
    scrollToGuide();
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add some initial animation
    setTimeout(() => {
        const heroContent = document.querySelector('.hero-content');
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
    }, 100);
});

// Add CSS for initial hero animation
document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
        .hero-content {
            opacity: 0;
            transform: translateY(30px);
            transition: all 1s ease-out;
        }
    `;
    document.head.appendChild(style);
});