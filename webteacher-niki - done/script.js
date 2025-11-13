// script.js
document.addEventListener('DOMContentLoaded', ()=>{
    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Sticky nav color: persist active on click
    document.querySelectorAll('.nav .nav-item').forEach(btn=>{
        btn.addEventListener('click', ()=>{
            document.querySelectorAll('.nav .nav-item').forEach(b=>b.classList.remove('active'));
            btn.classList.add('active');
            const target = btn.dataset.target;
            const el = document.getElementById(target);
            if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
        });
    });

    // CTA jump to learn section
    document.getElementById('to-aprenda').addEventListener('click', ()=>{
        document.querySelector('[data-tab="abc"]').click();
        document.getElementById('aprenda').scrollIntoView({behavior:'smooth', block:'start'});
    });

    // Tabs functionality
    document.querySelectorAll('.tabs .tab').forEach(tab=>{
        tab.addEventListener('click', ()=>{
            document.querySelectorAll('.tabs .tab').forEach(t=>t.classList.remove('active'));
            tab.classList.add('active');
            const target = tab.dataset.tab;
            document.querySelectorAll('.tab-pane').forEach(p=>{
                if(p.id === 'pane-'+target){ 
                    p.hidden = false; 
                    p.classList.add('active'); 
                }
                else { 
                    p.hidden = true; 
                    p.classList.remove('active'); 
                }
            });
        });
    });

    // Text-to-Speech functionality
    const synth = window.speechSynthesis;
    
    function speak(text){ 
        if(!('speechSynthesis' in window)) {
            alert('Seu navegador não suporta síntese de voz. Tente usar Chrome, Firefox ou Edge.');
            return;
        }
        
        // Cancel any ongoing speech
        synth.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.volume = 1;
        
        // Add visual feedback while speaking
        utterance.onstart = function() {
            document.body.style.cursor = 'wait';
        };
        
        utterance.onend = function() {
            document.body.style.cursor = 'default';
        };
        
        synth.speak(utterance);
    }

    // ABC data and grid creation
    const abcData = [ 
        ['A','apple','🍎'],['B','bee','🐝'],['C','cat','🐱'],['D','dog','🐶'],
        ['E','egg','🥚'],['F','fish','🐟'],['G','girl','👧'],['H','hat','🎩'],
        ['I','ice','🧊'],['J','juice','🧃'],['K','kite','🪁'],['L','lion','🦁'],
        ['M','mouse','🐭'],['N','nose','👃'],['O','orange','🍊'],['P','pen','🖊️'],
        ['Q','queen','👑'],['R','rabbit','🐰'],['S','sun','☀️'],['T','tree','🌳'],
        ['U','umbrella','☂️'],['V','vase','🏺'],['W','window','🪟'],['X','x-ray','🩻'],
        ['Y','yacht','🛥️'],['Z','zebra','🦓'] 
    ];
    
    const abcGrid = document.getElementById('abc-grid');
    
    function createCard(letter, word, icon){ 
        const card = document.createElement('div'); 
        card.className = 'card'; 
        card.setAttribute('role','button');
        card.setAttribute('aria-label', `Letra ${letter}, palavra: ${word}`);
        card.innerHTML = `
            <div style="font-size:28px">${icon}</div>
            <div style="margin-left:6px">
                <div class="letter">${letter}</div>
                <div class="word">${word}</div>
            </div>
        `; 
        card.addEventListener('click', ()=> {
            // Add click animation
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
                card.style.transform = '';
            }, 150);
            speak(word);
        });
        abcGrid.appendChild(card); 
    }
    
    abcData.forEach(item => createCard(...item));

    // Tilt effect for cards
    function attachTilt(selector){ 
        document.querySelectorAll(selector).forEach(card=>{
            card.addEventListener('mousemove', e=>{ 
                const rect = card.getBoundingClientRect(); 
                const x = (e.clientX - rect.left) / rect.width; 
                const y = (e.clientY - rect.top) / rect.height; 
                const rotateX = (0.5 - y) * 8; 
                const rotateY = (x - 0.5) * 8; 
                card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`; 
            });
            card.addEventListener('mouseleave', ()=>{ 
                card.style.transform = ''; 
            });
        }); 
    }
    
    attachTilt('.grid.cards .card');
    attachTilt('.feature-cards .card');

    // Numbers functionality
    const smallNums = [
        "zero","one","two","three","four","five","six","seven","eight","nine",
        "ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen",
        "seventeen","eighteen","nineteen"
    ]; 
    
    const tens = [
        "","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"
    ];
    
    function numToWords(n){ 
        n = Number(n); 
        if(n < 20) return smallNums[n]; 
        if(n % 10 === 0) return tens[n/10]; 
        return `${tens[Math.floor(n/10)]}-${smallNums[n%10]}`; 
    }
    
    const numbersGrid = document.getElementById('numbers-grid'); 
    const numRange = document.getElementById('num-range'); 
    const numPreview = document.getElementById('num-preview'); 
    const numSay = document.getElementById('num-say');
    
    function fillNumbers(limit = 40){ 
        numbersGrid.innerHTML = ''; 
        for(let i = 0; i <= limit; i++){ 
            const card = document.createElement('div'); 
            card.className = 'card'; 
            card.setAttribute('role','button');
            card.setAttribute('aria-label', `Número ${i}: ${numToWords(i)}`);
            card.innerHTML = `
                <div>
                    <strong style="font-size:20px">${i}</strong>
                    <div class="word">${numToWords(i)}</div>
                </div>
            `; 
            card.addEventListener('click', ()=> {
                // Add click animation
                card.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    card.style.transform = '';
                }, 150);
                speak(numToWords(i));
            });
            numbersGrid.appendChild(card); 
        } 
    }
    
    fillNumbers(40);
    
    // Number range functionality
    if(numRange){ 
        numRange.addEventListener('input', e=>{ 
            const value = e.target.value;
            const word = numToWords(value);
            numPreview.textContent = `${value} — ${word}`; 
            numPreview.setAttribute('aria-label', `Número ${value}: ${word}`);
        }); 
    }
    
    if(numSay) {
        numSay.addEventListener('click', ()=> {
            if(numRange) {
                speak(numToWords(numRange.value));
            }
        });
    }

    // Phrases functionality
    const phrases = [
        {en:"Where is the bathroom?", pt:"Onde fica o banheiro?"},
        {en:"Please, I need a pharmacy.", pt:"Por favor, preciso de uma farmácia."},
        {en:"I'm hungry. Where can we eat?", pt:"Estou com fome. Onde podemos comer?"},
        {en:"Yes, I'd like a sandwich.", pt:"Sim, gostaria de um sanduíche."},
        {en:"A glass of orange juice, please.", pt:"Um suco de laranja, por favor."},
        {en:"How much does it cost?", pt:"Quanto custa?"},
        {en:"Excuse me, can you help me?", pt:"Com licença, você pode me ajudar?"},
        {en:"I need directions to the nearest hospital.", pt:"Preciso de direções para o hospital mais próximo."},
        {en:"Do you speak English?", pt:"Você fala inglês?"},
        {en:"Thank you, that's very helpful.", pt:"Obrigada, isso é muito útil."}
    ];
    
    const phrasesList = document.getElementById('phrases-list'); 
    
    function buildPhrases(){ 
        phrasesList.innerHTML = ''; 
        phrases.forEach((phrase, index)=>{ 
            const item = document.createElement('div'); 
            item.className = 'phrase-item'; 
            item.setAttribute('role', 'listitem');
            item.setAttribute('aria-label', `Frase ${index + 1}: ${phrase.en}. Tradução: ${phrase.pt}`);
            item.innerHTML = `
                <button class="play" aria-label="Ouvir frase: ${phrase.en}">▶</button>
                <div style="flex:1">
                    <div style="font-weight:900">${phrase.en}</div>
                    <div class="trans">${phrase.pt}</div>
                </div>
            `; 
            const playButton = item.querySelector('.play');
            playButton.addEventListener('click', ()=> {
                // Add click animation
                playButton.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    playButton.style.transform = '';
                }, 150);
                speak(phrase.en);
            });
            phrasesList.appendChild(item); 
        }); 
    }
    
    buildPhrases();

    // Contact form functionality
    const form = document.getElementById('contactForm'); 
    if(form){ 
        form.addEventListener('submit',(e)=>{ 
            e.preventDefault(); 
            const name = form.name.value;
            const email = form.email.value;
            const message = form.message.value;
            
            // Simple validation
            if(!name || !email || !message) {
                alert('Por favor, preencha todos os campos.');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if(!emailRegex.test(email)) {
                alert('Por favor, insira um email válido.');
                return;
            }
            
            // Show success message
            alert(`Obrigado ${name}! Sua mensagem foi enviada com sucesso. Entrarei em contato em breve pelo email ${email}.`);
            
            // Reset form
            form.reset();
            
            // Add some visual feedback
            const submitBtn = form.querySelector('.form-submit-btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = '✓ Enviado!';
            submitBtn.style.background = 'linear-gradient(90deg, #a8e23b, #7cf0f0)';
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = 'linear-gradient(90deg, var(--accent), var(--accent-2))';
            }, 2000);
        }); 
    }

    // Add smooth scrolling for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading animation
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });

    // Prewarm voices for better TTS performance
    if(window.speechSynthesis) {
        const prewarmVoices = () => {
            if(speechSynthesis.getVoices().length === 0) {
                const utterance = new SpeechSynthesisUtterance('');
                speechSynthesis.speak(utterance);
                speechSynthesis.cancel();
            }
        };
        
        // Try to prewarm voices
        setTimeout(prewarmVoices, 1000);
        
        // Some browsers load voices asynchronously
        if(speechSynthesis.onvoiceschanged !== undefined) {
            speechSynthesis.onvoiceschanged = prewarmVoices;
        }
    }

    // Add keyboard navigation for accessibility
    document.addEventListener('keydown', (e) => {
        // Tab key navigation for cards
        if(e.key === 'Tab') {
            const focusableElements = document.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
            focusableElements.forEach(el => {
                el.addEventListener('focus', () => {
                    el.style.outline = '2px solid var(--accent-2)';
                    el.style.outlineOffset = '2px';
                });
                
                el.addEventListener('blur', () => {
                    el.style.outline = 'none';
                });
            });
        }
    });

    // Add intersection observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe sections for fade-in animation
    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    console.log('🚀 Monique English & NeuroTech carregado com sucesso!');
});