var tablinks = document.getElementsByClassName("tab-links")
var tabcontents = document.getElementsByClassName("tab-content")
function opentab(tabname){
    for(tablink of tablinks){
        tablink.classList.remove("active-link");
    }
        for(tabcontent of tabcontents){
        tabcontent.classList.remove("active-tab");
    }
    event.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab")
}

var sidemeu = document.getElementById("sidemenu");
function openMenu(){
    sidemeu.style.right = "0";
}
function closeMenu(){
    sidemeu.style.right = "-200px";
}


const downloadBtn = document.getElementById("download-cv-btn");
const msg = document.getElementById("msg"); // Re-use 
downloadBtn.addEventListener('click', () => {

    setTimeout(() => {
        msg.innerHTML = "Resume has been downloaded!";
      
        setTimeout(() => {
            msg.innerHTML = "";
        }, 5000); 
    }, 100); 
});

/* ---------------------------------------------------- */
/* NEW CANVAS ANIMATION CODE */
/* ---------------------------------------------------- */

const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];
const particleCount = 75; // Adjust number of particles
const linkDistance = 120; // Max distance for lines

// Function to set canvas dimensions
function setCanvasSize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

// Particle class to manage each dot
class Particle {
    constructor() {
        // Start particles randomly within the viewport
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        
        // Random velocity (speed and direction)
        this.vx = (Math.random() - 0.5) * 1.5; 
        this.vy = (Math.random() - 0.5) * 1.5;
        
        this.radius = Math.random() * 2 + 1; // Size of the dot
        this.color = '#ff004f'; // Your accent color
    }

    // Move the particle and check boundaries
    update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off the edges
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    // Draw the particle as a circle
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Function to initialize all particles
function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

// Function to draw lines between close particles
function drawLines() {
    for (let i = 0; i < particleCount; i++) {
        for (let j = i + 1; j < particleCount; j++) {
            const p1 = particles[i];
            const p2 = particles[j];

            // Calculate distance between particles
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < linkDistance) {
                // Calculate line opacity based on distance (closer = brighter)
                const opacity = 1 - (distance / linkDistance);
                
                ctx.strokeStyle = `rgba(255, 0, 79, ${opacity})`; // #ff004f with variable opacity
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
            }
        }
    }
}

// Main animation loop
function animate() {
    // Clear the entire canvas on each frame with a slight dark trail effect
    ctx.fillStyle = 'rgba(8, 8, 8, 0.2)'; // Fills with transparent black to leave a small trail
    ctx.fillRect(0, 0, width, height);

    drawLines();
    
    // Update and draw each particle
    particles.forEach(p => {
        p.update();
        p.draw();
    });

    requestAnimationFrame(animate);
}

// Initialize on load and start the animation
window.onload = function() {
    setCanvasSize();
    initParticles();
    animate();
};

// Handle window resizing
window.addEventListener('resize', setCanvasSize);