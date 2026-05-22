// Função para scroll suave
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Sistema de Gamificação - Simulação
class GamificationSystem {
    constructor() {
        this.userPoints = 2450;
        this.userBadges = 8;
        this.userRank = 15;
        this.challenges = [
            { id: 1, name: 'Compostagem', progress: 60, points: 100 },
            { id: 2, name: 'Conservação de Água', progress: 30, points: 150 },
            { id: 3, name: 'Bem-Estar Animal', progress: 100, points: 200 }
        ];
    }

    addPoints(amount) {
        this.userPoints += amount;
        this.updateDisplay();
    }

    completChallenge(challengeId) {
        const challenge = this.challenges.find(c => c.id === challengeId);
        if (challenge) {
            challenge.progress = 100;
            this.addPoints(challenge.points);
            this.addBadge();
        }
    }

    addBadge() {
        this.userBadges++;
        this.updateDisplay();
    }

    updateDisplay() {
        console.log(`Pontos: ${this.userPoints}, Badges: ${this.userBadges}`);
    }
}

// Inicializar sistema de gamificação
const gamification = new GamificationSystem();

// Sistema de Certificação Digital
class CertificationSystem {
    constructor() {
        this.certificates = [];
    }

    generateCertificate(producerName, practice) {
        const certId = 'CERT-' + new Date().getFullYear() + '-' + Math.floor(Math.random() * 100000);
        const certificate = {
            id: certId,
            producer: producerName,
            practice: practice,
            issueDate: new Date(),
            expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
            verified: true
        };
        this.certificates.push(certificate);
        return certificate;
    }

    verifyCertificate(certId) {
        return this.certificates.find(cert => cert.id === certId);
    }
}

const certification = new CertificationSystem();

// Mapa Interativo de Propriedades
class PropertiesMap {
    constructor() {
        this.properties = [
            { name: 'Sítio Verde Esperança', state: 'São Paulo', lat: -23.5505, lng: -46.6333 },
            { name: 'Fazenda Sustentável do Cerrado', state: 'Minas Gerais', lat: -19.8966, lng: -43.9345 },
            { name: 'Chácara Biodiversidade', state: 'Paraná', lat: -25.4284, lng: -49.2733 }
        ];
    }

    addProperty(name, state, lat, lng) {
        this.properties.push({ name, state, lat, lng });
    }

    getProperties() {
        return this.properties;
    }

    filterByState(state) {
        return this.properties.filter(prop => prop.state === state);
    }
}

const propertiesMap = new PropertiesMap();

// Blog System
class BlogSystem {
    constructor() {
        this.posts = [
            {
                id: 1,
                title: 'Compostagem: Ouro Negro do Solo',
                date: '2026-05-22',
                content: 'Descubra como transformar resíduos orgânicos em adubo rico em nutrientes...',
                category: 'Técnicas'
            },
            {
                id: 2,
                title: 'Rotação de Culturas: Sistema Inteligente',
                date: '2026-05-20',
                content: 'Como maximizar a produtividade mantendo a saúde do solo...',
                category: 'Técnicas'
            },
            {
                id: 3,
                title: 'Bem-Estar Animal na Agricultura',
                date: '2026-05-18',
                content: 'Padrões e práticas para garantir conforto e saúde dos animais...',
                category: 'Bem-Estar'
            }
        ];
    }

    addPost(title, content, category) {
        const post = {
            id: this.posts.length + 1,
            title: title,
            date: new Date().toISOString().split('T')[0],
            content: content,
            category: category
        };
        this.posts.push(post);
        return post;
    }

    getPosts() {
        return this.posts;
    }

    getPostsByCategory(category) {
        return this.posts.filter(post => post.category === category);
    }
}

const blog = new BlogSystem();

// Smooth scroll para links de navegação
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            scrollToSection(href.substring(1));
        }
    });
});

// Event listeners para os botões de desafio
document.querySelectorAll('.desafio-card').forEach((card, index) => {
    card.addEventListener('click', function() {
        if (gamification.challenges[index].progress < 100) {
            gamification.completChallenge(gamification.challenges[index].id);
            alert(`Desafio completado! +${gamification.challenges[index].points} pontos!`);
        }
    });
});

// Exemplo de uso
if (typeof console !== 'undefined') {
    console.log('🌱 Agrinho 2026 - Sistema de Agricultura Sustentável Carregado');
    console.log('Propriedades:', propertiesMap.getProperties());
    console.log('Posts do Blog:', blog.getPosts());
    console.log('Sistema de Gamificação Ativo');
    console.log('Sistema de Certificação Ativo');
}