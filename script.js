// Neural Network Background - 30 connected neurons with movement
document.addEventListener('DOMContentLoaded', function() {
    const background = document.querySelector('.neural-background');
    const neuronCount = 30;
    const maxConnectionDist = 140;
    const neurons = [];
    
    // Create neurons with positions and properties
    function createNeurons() {
        background.innerHTML = '';
        neurons.length = 0;
        
        for (let i = 0; i < neuronCount; i++) {
            const neuron = {
                id: i,
                element: document.createElement('div'),
                x: Math.random() * (window.innerWidth - 6),
                y: Math.random() * (window.innerHeight - 6),
                targetX: Math.random() * (window.innerWidth - 6),
                targetY: Math.random() * (window.innerHeight - 6),
                speed: 0.1 + Math.random() * 0.1
            };
            
            neuron.element.className = 'neuron';
            neuron.element.style.left = neuron.x + 'px';
            neuron.element.style.top = neuron.y + 'px';
            
            const size = 4 + Math.random() * 4;
            neuron.element.style.width = size + 'px';
            neuron.element.style.height = size + 'px';
            
            const hue = 220 + Math.random() * 30;
            neuron.element.style.background = `hsl(${hue}, 80%, 60%)`;
            neuron.element.style.boxShadow = `0 0 8px hsl(${hue}, 80%, 60%), 0 0 16px hsl(${hue}, 80%, 60%)`;
            neuron.element.style.opacity = 0.5 + Math.random() * 0.5;
            
            // Pulse animation
            neuron.pulsePhase = Math.random() * Math.PI * 2;
            neuron.element.style.animation = `pulse 3s ease-in-out infinite`;
            
            background.appendChild(neuron.element);
            neurons.push(neuron);
        }
        
        // Draw connections between nearby neurons
        drawConnections();
        
        // Start continuous movement
        requestAnimationFrame(updateLoop);
    }
    
    // Draw connections between neurons within range
    function drawConnections() {
        // Remove existing connections
        background.querySelectorAll('.neuron-link').forEach(l => l.remove());
        
        for (let i = 0; i < neurons.length; i++) {
            for (let j = i + 1; j < neurons.length; j++) {
                const dx = neurons[i].x - neurons[j].x;
                const dy = neurons[i].y - neurons[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < maxConnectionDist) {
                    const link = document.createElement('div');
                    link.className = 'neuron-link';
                    
                    link.style.width = dist + 'px';
                    link.style.left = (neurons[i].x + neurons[j].x) / 2 + 'px';
                    link.style.top = (neurons[i].y + neurons[j].y) / 2 + 'px';
                    const angle = Math.atan2(neurons[j].y - neurons[i].y, neurons[j].x - neurons[i].x) * (180 / Math.PI);
                    link.style.transform = `rotate(${angle}deg)`;
                    
                    background.appendChild(link);
                }
            }
        }
    }
    
    // Smooth movement loop
    function updateLoop() {
        // Move each neuron slightly toward its target
        neurons.forEach(neuron => {
            neuron.x += (neuron.targetX - neuron.x) * neuron.speed;
            neuron.y += (neuron.targetY - neuron.y) * neuron.speed;
            
            // Update element position
            neuron.element.style.left = neuron.x + 'px';
            neuron.element.style.top = neuron.y + 'px';
        });
        
        // Request next frame
        requestAnimationFrame(updateLoop);
    }
    
    // Mouse interaction - make neurons follow cursor
    document.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        neurons.forEach(neuron => {
            const dx = mouseX - neuron.x;
            const dy = mouseY - neuron.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < 200 && dist > 0) {
                // Pull neuron toward mouse
                const force = (1 - dist / 200) * 0.5;
                neuron.targetX += (dx / dist) * force * 10;
                neuron.targetY += (dy / dist) * force * 10;
            }
        });
    });
    
    // Initialize
    createNeurons();
    
    // Recreate on resize
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(createNeurons, 100);
    });
});