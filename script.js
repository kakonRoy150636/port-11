document.addEventListener('DOMContentLoaded', () => {
    
    // =====================
    // 1. MOUSE GLOW TRACKER
    // =====================
    const mouseGlow = document.getElementById('mouseGlow');
    document.addEventListener('mousemove', (e) => {
        gsap.to(mouseGlow, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.3,
            ease: "power2.out"
        });
    });

    // =====================
    // 2. TYPING EFFECT
    // =====================
    const textArray = [
        "Robotics Engineer",
        "Embedded Systems Developer",
        "AI Enthusiast",
        "Computer Vision Developer",
        "Automation Engineer",
        "Problem Solver"
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typeDelay = 100;
    const deleteDelay = 50;
    const newTextDelay = 2000;
    const typedTextElement = document.getElementById('typed-text');

    function type() {
        const currentText = textArray[textIndex];
        
        if (isDeleting) {
            typedTextElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedTextElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? deleteDelay : typeDelay;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = newTextDelay;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % textArray.length;
            typeSpeed = 500;
        }
        setTimeout(type, typeSpeed);
    }
    setTimeout(type, newTextDelay + 250);

    // =====================
    // 3. MATRIX BINARY BACKGROUND (Canvas)
    // =====================
    const matrixCanvas = document.getElementById('matrixCanvas');
    const ctx = matrixCanvas.getContext('2d');
    matrixCanvas.width = window.innerWidth;
    matrixCanvas.height = window.innerHeight;

    const binary = "01";
    const binaryArray = binary.split("");
    const fontSize = 16;
    let columns = matrixCanvas.width / fontSize;
    let drops = [];

    for (let x = 0; x < columns; x++) {
        drops[x] = Math.random() * 100;
    }

    function drawMatrix() {
        ctx.fillStyle = "rgba(5, 8, 22, 0.05)";
        ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

        ctx.fillStyle = "#00FF88";
        ctx.font = fontSize + "px monospace";

        for (let i = 0; i < drops.length; i++) {
            const text = binaryArray[Math.floor(Math.random() * binaryArray.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    setInterval(drawMatrix, 50);

    window.addEventListener('resize', () => {
        matrixCanvas.width = window.innerWidth;
        matrixCanvas.height = window.innerHeight;
        columns = matrixCanvas.width / fontSize;
        drops = [];
        for (let x = 0; x < columns; x++) {
            drops[x] = 1;
        }
    });

    // =====================
    // 4. THREE.JS - 3D BACKGROUND GEOMETRY
    // =====================
    const threeContainer = document.getElementById('threejs-container');
    const scene = new THREE.Scene();
    scene.background = null; // Transparent to let matrix show

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 25;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    threeContainer.appendChild(renderer.domElement);

    // Create a glowing Torus Knot
    const geometry = new THREE.TorusKnotGeometry(10, 3, 100, 16);
    const material = new THREE.MeshBasicMaterial({ 
        color: 0x00FF88,
        wireframe: true,
        transparent: true,
        opacity: 0.15
    });
    const torusKnot = new THREE.Mesh(geometry, material);

    // Secondary Wireframe inner
    const geometry2 = new THREE.TorusKnotGeometry(9.5, 2.8, 100, 16);
    const material2 = new THREE.MeshBasicMaterial({ 
        color: 0x00E5FF,
        wireframe: true,
        transparent: true,
        opacity: 0.05
    });
    const torusKnot2 = new THREE.Mesh(geometry2, material2);

    scene.add(torusKnot);
    scene.add(torusKnot2);

    // Animate Three.js
    function animateThree() {
        requestAnimationFrame(animateThree);
        torusKnot.rotation.x += 0.002;
        torusKnot.rotation.y += 0.005;
        torusKnot2.rotation.x -= 0.003;
        torusKnot2.rotation.y -= 0.004;
        renderer.render(scene, camera);
    }
    animateThree();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // =====================
    // 5. GSAP SCROLL ANIMATIONS
    // =====================
    gsap.registerPlugin(ScrollTrigger);

    // Reveal Sections
    gsap.utils.toArray('.section-padding').forEach(section => {
        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: "top 85%",
                toggleActions: "play none none none"
            },
            y: 80,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out"
        });
    });

    // Animate Status Panel
    gsap.from('.status-grid', {
        scrollTrigger: {
            trigger: '.status-grid',
            start: "top 95%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "back.out(1.7)"
    });

    // Animate Statistic Counters
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        gsap.from(stat, {
            scrollTrigger: {
                trigger: stat,
                start: "top 90%",
            },
            textContent: 0,
            duration: 2,
            ease: "power1.inOut",
            onUpdate: () => {
                stat.textContent = Math.floor(stat.textContent) + "+";
            },
            onComplete: () => {
                stat.textContent = target + "+";
            }
        });
    });

    // Animate Skills Progress Bars
    gsap.utils.toArray('.progress').forEach(bar => {
        const width = bar.style.width;
        bar.style.width = "0%";
        gsap.to(bar, {
            scrollTrigger: {
                trigger: bar,
                start: "top 90%",
            },
            width: width,
            duration: 1.5,
            ease: "power2.inOut"
        });
    });

    // =====================
    // 6. 3D TILT EFFECT ON PROJECT CARDS
    // =====================
    const cards = document.querySelectorAll('.tilt-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });

    // =====================
    // 7. MAGNETIC BUTTONS
    // =====================
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0px, 0px)`;
        });
    });
    
    // Outline buttons also
    const outlineBtns = document.querySelectorAll('.magnetic-btn-outline');
    outlineBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0px, 0px)`;
        });
    });

    // =====================
    // 8. LIVE ROBOTICS DASHBOARD
    // =====================
    function updateDashboard() {
        // CPU
        let cpu = Math.floor(Math.random() * 40) + 40;
        document.getElementById('cpuUsage').innerText = cpu + "%";
        document.getElementById('cpuBar').style.width = cpu + "%";

        // Battery
        let bat = Math.floor(Math.random() * 10) + 75;
        document.getElementById('batteryLevel').innerText = bat + "%";
        document.getElementById('batteryBar').style.width = bat + "%";

        // AI Confidence
        let conf = Math.floor(Math.random() * 5) + 94;
        document.getElementById('aiConfidence').innerText = conf + "%";
        document.getElementById('confidenceBar').style.width = conf + "%";

        // Position
        let x = (Math.random() * 10 + 10).toFixed(1);
        let y = (Math.random() * 20 + 30).toFixed(1);
        document.getElementById('posX').innerText = x;
        document.getElementById('posY').innerText = y;

        // Motor Speed
        let rpm = Math.floor(Math.random() * 1000) + 4000;
        document.getElementById('motorSpeed').innerText = rpm + " RPM";
    }
    setInterval(updateDashboard, 1500);
    
    // =====================
    // 9. HERO HUD HOVER INTERACTION
    // =====================
    const hudContainer = document.getElementById('hudContainer');
    const outerRing = document.querySelector('.outer-ring');
    const innerRing = document.querySelector('.inner-ring');
    const radarRing = document.querySelector('.radar-ring');
    const pulseWaves = document.querySelectorAll('.pulse-wave');

    hudContainer.addEventListener('mouseenter', () => {
        gsap.to(outerRing, { duration: 0.5, scale: 1.1, rotation: "+=360", repeat: -1, ease: "linear" });
        gsap.to(innerRing, { duration: 0.2, scale: 1.05, rotation: "-=360", repeat: -1, ease: "linear" });
        gsap.to(radarRing, { duration: 0.8, scale: 1.1, opacity: 1, ease: "power4.out" });
        pulseWaves.forEach(wave => {
            gsap.to(wave, { scale: 1.8, opacity: 0, duration: 0.5, ease: "power2.out" });
        });
    });

    hudContainer.addEventListener('mouseleave', () => {
        gsap.to(outerRing, { duration: 0.5, scale: 1, rotation: 0, repeat: 0 });
        gsap.to(innerRing, { duration: 0.5, scale: 1, rotation: 0, repeat: 0 });
        gsap.to(radarRing, { duration: 0.5, scale: 1, opacity: 0.7 });
    });
});
