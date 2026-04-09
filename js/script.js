// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll('.card, .extra-card, .podcast-card, .mindmap-placeholder, .podcast-cover');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 120);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

// ── PARALLAX HERO ──
const hero        = document.querySelector('.hero');
const heroHeight  = () => hero.offsetHeight;

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const h       = heroHeight();

    if (scrollY < h) {
        hero.style.backgroundPositionY = `calc(center + ${scrollY * 0.4}px)`;
    }
});

// ── VIDEO MODAL ──
const playButtons = document.querySelectorAll('.play-button');
const videoModal  = document.getElementById('videoModal');
const modalVideo  = document.getElementById('modalVideo');
const closeVideo  = document.querySelector('.close-video');

playButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        modalVideo.querySelector('source').src = btn.dataset.video;
        modalVideo.load();
        videoModal.classList.add('show');
        modalVideo.play();
    });
});

function closeModal() {
    modalVideo.pause();
    modalVideo.currentTime = 0;
    videoModal.classList.remove('show');
}

closeVideo.addEventListener('click', closeModal);
videoModal.addEventListener('click', e => { if (e.target === videoModal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── IMAGE ZOOM MODAL ──
const imgZoomModal = document.getElementById('imgZoomModal');
const imgZoomClose = document.querySelector('.img-zoom-close');

document.getElementById('mindmapThumb').addEventListener('click', () => {
    imgZoomModal.classList.add('show');
});

imgZoomClose.addEventListener('click', () => imgZoomModal.classList.remove('show'));
imgZoomModal.addEventListener('click', e => {
    if (e.target === imgZoomModal) imgZoomModal.classList.remove('show');
});

// ── COMMENTS TOGGLE ──
document.querySelectorAll('.comments-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
        const body = btn.nextElementSibling;
        const isOpen = body.classList.toggle('open');
        btn.classList.toggle('open', isOpen);
    });
});

// ── EXTRA CARDS MODAL ──
const extraData = {
    reflexion: {
        img:   'assets/to-discuss.jpg',
        title: 'To discuss possible solutions to problems within social contexts',
        text:  `This forum focused on environmental care in the workplace. It was a dynamic and interactive activity developed through a WhatsApp group, where we shared ideas and sustainable solutions.

1. How can you be environmentally friendly at work?
Since my work is 100% remote, I can contribute to taking care of the environment by turning off my computer and the lights in my study at the end of the workday. This helps reduce energy consumption, slightly lowers pollution, and also saves me money on my electricity bills.

2. What kind of incentives could a green company offer to its employees?
An eco-friendly company could offer incentives such as field trips to plant trees or clean up waste in areas with wildlife and plants. They could also give rewards, like a day off or office supply kits made from recyclable materials, such as keychains, bags, or notebooks. These initiatives could motivate employees to adopt more sustainable practices and lead a more environmentally friendly lifestyle.

3. In what other ways could businesses involve their employees in environmental issues?
Companies can involve their employees through training on recycling, environmental care, and best practices for using water and electricity. They could also encourage reducing the use of polluting gases and responsible use of resource-intensive tools, such as artificial intelligence. These initiatives can raise awareness and help employees adopt environmentally protective habits in their daily lives.`
    },
    sharingLife: {
        img:   'assets/Sharing-life-experiences.jpg',
        title: 'Sharing life experiences',
        text:  `In this activity, I reflected on a real-life work situation that required decision-making and adaptability. It involved an unexpected situation in my company that led to a temporary reduction in working hours. This experience allowed me to strengthen skills such as adaptability, communication, and decision-making. During this period, I used my time to focus on my studies, personal well-being, and new opportunities.

At the company where I work, an unusual situation occurred with a client who decided to withdraw from a project they had already paid for. As a result, and in order to avoid laying off employees, the company decided to reduce our working hours to 4 hours per day (paid accordingly).

Although I was initially concerned, I later had a personal and professional conversation with my manager, where we agreed that this measure would be temporary. I also expressed that, if the situation extended for too long, I would consider exploring other job opportunities. At that time, he reassured me that it was a rare emergency situation and that it would be resolved in a short period.

In the meantime, and keeping our agreement in mind, I used the time to focus on my studies at SENA, my home, my husband, and my personal well-being. I was also able to run several errands and explore additional sources of income.

Once the agreed period ended, my manager contacted me to thank me for my patience while everything returned to normal. Shortly after, our workload increased significantly.

1. What was the result of the experience?
As a result of this experience, I was able to optimize my time both personally and at home. I also identified areas for improvement in both my personal and professional life, which helped me make decisions with greater clarity and confidence.

2. How did your flexibility and adaptability help you deal with the situation?
I approached the situation with an open mindset, even though it was something completely new within the company. By staying calm and maintaining control at all times, I was able to adapt during that period. In the end, it was worth it, as it allowed me to continue performing my work effectively.

3. Would you change anything in order to deal with it in a better way?
I responded as soon as the situation was presented to me, acting in a professional manner. I clearly expressed my arguments, which allowed me to make sound decisions without rushing. Additionally, I was able to reach an agreement with my manager, resulting in a mutually beneficial outcome.`
    }
};

const extraModal      = document.getElementById('extraModal');
const extraModalImg   = document.getElementById('extraModalImg');
const extraModalTitle = document.getElementById('extraModalTitle');
const extraModalText  = document.getElementById('extraModalText');
const extraModalClose = document.querySelector('.extra-modal-close');

document.querySelectorAll('.extra-card[data-extra]').forEach(card => {
    card.querySelectorAll('.extra-card-img, .extra-card-body').forEach(zone => {
        zone.addEventListener('click', () => {
            const data = extraData[card.dataset.extra];
            if (!data) return;
            extraModalImg.src              = data.img;
            extraModalImg.alt              = data.title;
            extraModalTitle.textContent    = data.title;
            extraModalText.innerHTML       = data.text
                .split('\n\n')
                .map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`)
                .join('');
            extraModal.classList.add('show');

            // reinicia la animación del hint
            const hint = document.querySelector('.extra-modal-scroll-hint');
            hint.style.animation = 'none';
            hint.offsetHeight;
            hint.style.animation = '';
            document.querySelector('.extra-modal-content').scrollTop = 0;
        });
    });
});

function closeExtraModal() { extraModal.classList.remove('show'); }

extraModalClose.addEventListener('click', closeExtraModal);
extraModal.addEventListener('click', e => { if (e.target === extraModal) closeExtraModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeExtraModal(); imgZoomModal.classList.remove('show'); } });
