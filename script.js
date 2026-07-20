document.addEventListener('DOMContentLoaded', () => {
    // Optimized Mouse trail effect (Throttled for performance)
    let lastTrailTime = 0;
    document.addEventListener('mousemove', (e) => {
        let now = Date.now();
        if (now - lastTrailTime < 40) return; // Throttle to ~25 particles/sec to prevent lag
        lastTrailTime = now;

        let trail = document.createElement('div');
        trail.className = 'mouse-trail';
        trail.style.left = e.pageX + 'px';
        trail.style.top = e.pageY + 'px';
        document.body.appendChild(trail);
        
        setTimeout(() => {
            trail.remove();
        }, 500);
    });

    // Generate floating particles
    const bgAnimation = document.querySelector('.background-animation');
    const particleCount = 25;

    for(let i = 0; i < particleCount; i++) {
        let particle = document.createElement('div');
        particle.classList.add('particle');
        
        // E-girl vibes: Add random cute emojis to some particles
        const emojis = ['🎀', '✨', '🌸', '🦋', '💗', ''];
        const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
        if (randomEmoji !== '') {
            particle.innerText = randomEmoji;
            particle.classList.add('emoji-particle');
        }
        
        // Randomize size, position, and animation delay
        let size = randomEmoji !== '' ? (Math.random() * 15 + 15) : (Math.random() * 20 + 5); // 5px to 25px
        let posX = Math.random() * 100; // 0 to 100vw
        let delay = Math.random() * 10; // 0 to 10s delay
        let duration = Math.random() * 10 + 10; // 10s to 20s
        
        particle.style.width = randomEmoji !== '' ? 'auto' : `${size}px`;
        particle.style.height = randomEmoji !== '' ? 'auto' : `${size}px`;
        particle.style.fontSize = `${size}px`;
        particle.style.left = `${posX}vw`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        
        bgAnimation.appendChild(particle);
    }

    const pageIntro = document.getElementById('page-intro');
    const pageForm = document.getElementById('page-form');
    const pageAdmin = document.getElementById('page-admin');
    const btnAccept = document.getElementById('btn-accept');
    const form = document.getElementById('application-form');
    const successModal = document.getElementById('success-modal');
    
    // Admin elements
    const adminLoginBtn = document.getElementById('admin-login-btn');
    const btnCloseAdmin = document.getElementById('btn-close-admin');
    const adminList = document.getElementById('admin-list');
    const btnClearData = document.getElementById('btn-clear-data');

    // Handle transition from Intro page to Form page
    btnAccept.addEventListener('click', () => {
        // Hide intro
        pageIntro.classList.remove('active');
        pageIntro.classList.add('hidden');

        // Show form after a slight delay to allow exit animation
        setTimeout(() => {
            pageForm.classList.remove('hidden');
            pageForm.classList.add('active');
        }, 300);
    });

    // Handle Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent page refresh

        // Save data to localStorage
        let formData = {
            name: document.getElementById('name').value,
            age: document.getElementById('age').value,
            height: document.getElementById('height').value,
            weight: document.getElementById('weight').value,
            hair: document.getElementById('hair').value,
            skin: document.getElementById('skin').value,
            activities: document.getElementById('activities').value,
            car: document.getElementById('car').value,
            games: document.getElementById('games').value,
            ranks: document.getElementById('ranks').value,
            voice: document.getElementById('voice').value,
            discord: document.getElementById('discord').value,
            date: new Date().toLocaleString('tr-TR')
        };
        
        let apps = JSON.parse(localStorage.getItem('deniz_applications')) || [];
        apps.push(formData);
        localStorage.setItem('deniz_applications', JSON.stringify(apps));
        
        // Show success modal
        successModal.classList.remove('hidden');
        
        // Optionally, reset the form
        form.reset();

        // Close after 3 seconds and return to home
        setTimeout(() => {
            successModal.classList.add('hidden');
            pageForm.classList.remove('active');
            pageForm.classList.add('hidden');
            
            // Go back to intro
            setTimeout(() => {
                pageIntro.classList.remove('hidden');
                pageIntro.classList.add('active');
            }, 300);
        }, 3000);
    });

    // Admin Login Logic
    adminLoginBtn.addEventListener('click', () => {
        let pass = prompt("Admin paneli şifrenizi girin:");
        if(pass === "domuz123") {
            // hide other pages
            pageIntro.classList.remove('active');
            pageIntro.classList.add('hidden');
            pageForm.classList.remove('active');
            pageForm.classList.add('hidden');
            
            // show admin page
            pageAdmin.classList.remove('hidden');
            pageAdmin.classList.add('active');
            
            renderAdminPanel();
        } else if (pass !== null) {
            alert("Yanlış şifre! (İpucu: domuz123)");
        }
    });

    // Render Admin Panel
    function renderAdminPanel() {
        adminList.innerHTML = '';
        let apps = JSON.parse(localStorage.getItem('deniz_applications')) || [];
        
        if (apps.length === 0) {
            adminList.innerHTML = '<div class="empty-state">Henüz kimse başvurmadı...</div>';
            return;
        }

        // List from newest to oldest
        apps.reverse().forEach((app, index) => {
            let div = document.createElement('div');
            div.className = 'app-item';
            div.innerHTML = `
                <h4>${app.name} (${app.age} Yaş)</h4>
                <div class="app-details">
                    <div class="app-detail"><span>Boy/Kilo:</span> ${app.height}cm / ${app.weight}kg</div>
                    <div class="app-detail"><span>Saç/Ten:</span> ${app.hair} / ${app.skin}</div>
                    <div class="app-detail"><span>Aktiviteler:</span> ${app.activities}</div>
                    <div class="app-detail"><span>Araba:</span> ${app.car}</div>
                    <div class="app-detail"><span>Oyunlar:</span> ${app.games}</div>
                    <div class="app-detail"><span>Ranklar:</span> ${app.ranks}</div>
                    <div class="app-detail"><span>Ses Kalınlığı:</span> ${app.voice}/10</div>
                    <div class="app-detail"><span>Discord:</span> ${app.discord}</div>
                    <div class="app-detail"><span>Başvuru Tarihi:</span> ${app.date}</div>
                </div>
            `;
            adminList.appendChild(div);
        });
    }

    // Close Admin Panel
    btnCloseAdmin.addEventListener('click', () => {
        pageAdmin.classList.remove('active');
        pageAdmin.classList.add('hidden');
        setTimeout(() => {
            pageIntro.classList.remove('hidden');
            pageIntro.classList.add('active');
        }, 300);
    });

    // Clear Applications Data
    btnClearData.addEventListener('click', () => {
        if(confirm("Tüm başvuruları silmek istediğinize emin misiniz? Bu işlem geri alınamaz.")) {
            localStorage.removeItem('deniz_applications');
            renderAdminPanel();
        }
    });
});
