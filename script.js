// الجدول الزمني السينمائي للشاشات بالملي ثانية
const timeline = [
    { id: 'screen1', duration: 0 },       
    { id: 'screen2', duration: 4500 },    
    { id: 'screen3', duration: 7000 },    
    { id: 'screen4', duration: 5500 },    
    { id: 'screen5', duration: 8000 },    
    { id: 'screen6', duration: 0 },       
    { id: 'screen7', duration: 5500 },    // شاشة التورتة الفخمة
    { id: 'screen8', duration: 4500 },    
    { id: 'screen9', duration: 999999 }   
];

let currentStep = 0;
const music = document.getElementById('bg-music');

// بدء التجربة بالكامل
function startExperience() {
    music.play().catch(err => console.log("Audio gesture unlocked."));
    startPinkFallingEffects(); // مطر الورد والقلوب الوردي المكثف
    nextScreen();
}

// الانتقال السينمائي
function nextScreen() {
    if (currentStep >= timeline.length - 1) return;

    const currentId = timeline[currentStep].id;
    document.getElementById(currentId).classList.remove('active');

    currentStep++;
    const nextId = timeline[currentStep].id;
    document.getElementById(nextId).classList.add('active');

    if (nextId === 'screen3') {
        typeWriterLux("Every beautiful moment becomes unforgettable because of you...", "typewriter");
    }

    if (nextId === 'screen5') {
        runBookAnimation();
    }

    if (timeline[currentStep].duration > 0) {
        setTimeout(nextScreen, timeline[currentStep].duration);
    }
}

// أنيميشن تقليب صفحات الكتاب الـ 3D
function runBookAnimation() {
    const page1 = document.getElementById('p1');
    const page2 = document.getElementById('p2');

    setTimeout(() => {
        page1.classList.add('flipped');
    }, 2500);

    setTimeout(() => {
        page2.classList.add('flipped');
    }, 5000);
}

// كليك فتح الهدية وتفجير جزيئات الورد المكثفة
function openGift() {
    // زيادة عدد الجزيئات المتفجرة لشكل فاجر ومبهر
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            createFallingParticle(true);
        }, i * 40);
    }
    nextScreen();
}

// تأثير الكتابة
function typeWriterLux(text, elementId) {
    let i = 0;
    const element = document.getElementById(elementId);
    element.innerHTML = "";
    
    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, 65);
        }
    }
    typing();
}

// نظام تساقط الجزيئات باللون الوردي السائد (ورد وقلوب مكثفة)
function startPinkFallingEffects() {
    setInterval(() => {
        createFallingParticle(false);
    }, 150); // تسريع التوليد عشان المطر يكون غزير ومبهر جداً
}

function createFallingParticle(isExplosion = false) {
    const container = document.getElementById('effect-container');
    const particle = document.createElement('div');
    particle.classList.add('falling-particle');
    
    // قائمة غنية بالورود والقلوب الوردية والمُشعة
    const pinkItems = ['🌸', '🌹', '💖', '✨', '❤️', '💝', '💐', '🌺'];
    particle.innerText = pinkItems[Math.floor(Math.random() * pinkItems.length)];
    
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.fontSize = Math.random() * 28 + 16 + 'px'; // تكبير حجم الورد والقلوب المتساقطة
    
    const fallDuration = Math.random() * 2.5 + 3.5; // سقوط انسيابي ناعم
    particle.style.animationDuration = fallDuration + 's';
    particle.style.opacity = Math.random() * 0.9 + 0.3;

    if (isExplosion) {
        // تأثير انفجار ليزر وردي عند فتح صندوق الهدية ودخول التورتة
        particle.style.left = '50vw';
        particle.style.top = '45vh';
        particle.style.transform = `translate(${Math.random() * 600 - 300}px, ${Math.random() * 600 - 300}px) scale(1.8)`;
        particle.style.transition = "all 1.6s cubic-bezier(0.1, 0.8, 0.3, 1)";
        particle.style.textShadow = "0 0 20px #ff007f, 0 0 10px #fff";
    }

    container.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, fallDuration * 1000);
}