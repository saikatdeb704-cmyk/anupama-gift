// Section Navigation
function scrollToSection(sectionId) {
    const currentActive = document.querySelector('.active-section') || document.querySelector('.section:not(.hidden-section)');
    const nextSection = document.getElementById(sectionId);
    
    if (currentActive) {
        currentActive.classList.add('hidden-section');
        currentActive.classList.remove('active-section');
    }
    
    if (nextSection) {
        nextSection.classList.remove('hidden-section');
        nextSection.classList.add('active-section');
        window.scrollTo(0, 0); // Scroll to top for mobile
    }
}

// Ensure the first section is properly shown on load
document.addEventListener('DOMContentLoaded', () => {
    // Envelope Animation
    const envelope = document.getElementById('envelope');
    const nextBtn = document.getElementById('env-next');
    
    envelope.addEventListener('click', () => {
        envelope.classList.add('open');
        setTimeout(() => {
            nextBtn.style.opacity = '1';
            nextBtn.style.pointerEvents = 'auto';
        }, 1000);
    });

    // --- Music Player Logic ---
    const audio = document.getElementById('audio');
    const playBtn = document.getElementById('play-btn');
    const playIcon = document.getElementById('play-icon');
    const pauseIcon = document.getElementById('pause-icon');
    const progress = document.getElementById('progress');
    const progressContainer = document.getElementById('progress-container');
    const currentTimeEl = document.getElementById('current-time');
    const durationEl = document.getElementById('duration');

    let isPlaying = false;

    // Wait for metadata to load to get duration
    audio.addEventListener('loadedmetadata', () => {
        durationEl.innerText = formatTime(audio.duration);
    });

    playBtn.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            playIcon.style.display = 'block';
            pauseIcon.style.display = 'none';
        } else {
            audio.play().catch(e => console.log("Audio play failed:", e));
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'block';
        }
        isPlaying = !isPlaying;
    });

    audio.addEventListener('timeupdate', () => {
        const percent = (audio.currentTime / audio.duration) * 100;
        progress.style.width = percent + '%';
        currentTimeEl.innerText = formatTime(audio.currentTime);
    });

    progressContainer.addEventListener('click', (e) => {
        const width = progressContainer.clientWidth;
        const clickX = e.offsetX;
        const duration = audio.duration;
        audio.currentTime = (clickX / width) * duration;
    });

    function formatTime(time) {
        if (isNaN(time)) return '0:00';
        const mins = Math.floor(time / 60);
        const secs = Math.floor(time % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    // --- Gallery Logic ---
    const images = [
        "assets/img1.jpg",
        "assets/img2.jpg",
        "assets/img3.jpg",
        "assets/img4.jpg"
    ];
    const captions = [
        "this is the face I think about all day.",
        "the sun looks at you the way I do.",
        "your smile — my days feel lighter.",
        "everything suits you, actually."
    ];
    
    let currentImg = 0;
    const galleryImg = document.getElementById('gallery-img');
    const galleryText = document.getElementById('gallery-text');
    const galleryCounter = document.getElementById('gallery-counter');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtnGallery = document.getElementById('next-btn');

    function updateGallery() {
        galleryImg.src = images[currentImg];
        galleryText.innerText = captions[currentImg];
        galleryCounter.innerText = `0${currentImg + 1} / 0${images.length}`;
    }

    prevBtn.addEventListener('click', () => {
        currentImg = (currentImg - 1 + images.length) % images.length;
        updateGallery();
    });

    nextBtnGallery.addEventListener('click', () => {
        currentImg = (currentImg + 1) % images.length;
        updateGallery();
    });

    // --- Spinning Wheel Logic ---
    const wheel = document.getElementById('wheel');
    const spinBtn = document.getElementById('spin-btn');
    const reasonDisplay = document.getElementById('reason-display');
    const reasonText = document.getElementById('reason-text');
    
    const reasons = [
        "you're my quiet and my happy",
        "eating with you is my favourite",
        "your laugh is my favourite",
        "you make small moments into memories",
        "it's you, always you",
        "being with you feels like home"
    ];

    // Add text onto the wheel slices
    reasons.forEach((reason, i) => {
        const slice = document.createElement('div');
        slice.className = 'slice-container';
        // Center text in the 60-degree slice
        slice.style.transform = `rotate(${i * 60 + 30}deg)`;
        
        const text = document.createElement('div');
        text.className = 'slice-text';
        text.innerText = reason;
        
        // Optional: flip text if it's upside down on the bottom half
        if (i >= 2 && i <= 4) {
            text.style.transform = 'rotate(-90deg)';
        }
        
        slice.appendChild(text);
        wheel.appendChild(slice);
    });

    let currentRotation = 0;
    let isSpinning = false;

    spinBtn.addEventListener('click', () => {
        if (isSpinning) return;
        isSpinning = true;
        reasonDisplay.style.opacity = '0';
        
        // Random spin between 3 to 6 extra full rotations
        const extraSpins = Math.floor(Math.random() * 4) + 3;
        const randomDegree = Math.floor(Math.random() * 360);
        currentRotation += (extraSpins * 360) + randomDegree;
        
        wheel.style.transform = `rotate(${currentRotation}deg)`;
        
        setTimeout(() => {
            isSpinning = false;
            // Calculate which slice landed at the top (pointer is at 0 degrees)
            const normalizedRotation = currentRotation % 360;
            // Since the wheel spins clockwise, the slice at the top is (360 - normalizedRotation)
            const landedDegree = (360 - normalizedRotation) % 360;
            // Each slice is 60 degrees. 
            // Slice 0: 0-60, Slice 1: 60-120...
            const sliceIndex = Math.floor(landedDegree / 60);
            
            reasonText.innerText = reasons[sliceIndex];
            reasonDisplay.style.opacity = '1';
        }, 3000); // matches CSS transition duration
    });


    // --- Scratch Card Logic ---
    const canvas = document.getElementById('scratch-pad');
    const ctx = canvas.getContext('2d');
    const container = document.getElementById('scratch-container');
    
    // Set canvas size to match container
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;

    // Fill canvas with a scratchable overlay
    ctx.fillStyle = '#fad1dc'; // Matches envelope pink
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add text to the overlay
    ctx.fillStyle = '#1a1a1a';
    ctx.font = '20px Poppins';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('scratch me softly ♡', canvas.width / 2, canvas.height / 2);

    let isDrawing = false;

    function getMousePos(evt) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: (evt.clientX || evt.touches[0].clientX) - rect.left,
            y: (evt.clientY || evt.touches[0].clientY) - rect.top
        };
    }

    function startScratch(e) {
        isDrawing = true;
        scratch(e);
    }

    function stopScratch() {
        isDrawing = false;
    }

    function scratch(e) {
        if (!isDrawing) return;
        e.preventDefault(); // Prevent scrolling on touch
        
        const pos = getMousePos(e);
        
        // Use composite operation to "erase"
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 15, 0, Math.PI * 2);
        ctx.fill();
    }

    // Mouse Events
    canvas.addEventListener('mousedown', startScratch);
    canvas.addEventListener('mousemove', scratch);
    window.addEventListener('mouseup', stopScratch);

    // Touch Events
    canvas.addEventListener('touchstart', startScratch);
    canvas.addEventListener('touchmove', scratch);
    window.addEventListener('touchend', stopScratch);
});
