const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const bg = document.getElementById('bg');
const music = document.getElementById('bgMusic');
const steps = document.querySelectorAll('.step');
const nextBtns = document.querySelectorAll('.nextBtn');

let currentStep = 0;

envelope.addEventListener('click', () => {
    music.play().catch(() => console.log("Autoplay blocked."));
    bg.classList.add('blur-bg');

    const flap = envelope.querySelector('.flap');
    flap.style.transform = 'rotateX(180deg)';

    setTimeout(() => {
        envelope.style.display = 'none';
        letter.classList.add('show');
        steps[0].classList.add('active');
        letter.scrollIntoView({behavior: "smooth"});
    }, 800);
});

nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        steps[currentStep].classList.remove('active');
        currentStep++;
        if(currentStep < steps.length) {
            steps[currentStep].classList.add('active');
            letter.scrollIntoView({behavior: "smooth"});
        }
    });
});
