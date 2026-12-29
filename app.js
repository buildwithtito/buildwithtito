document.addEventListener('DOMContentLoaded', () => {
        const bgVideo = document.querySelector('.cinematic-video');
        if (bgVideo) {
            // 0.5 sets the speed to 50% (half speed). 
            // Adjust between 0.1 and 0.9 to fine-tune the pacing.
            bgVideo.playbackRate = 0.5; 
        }
    });

    document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('voiceAudio');
    const playBtn = document.getElementById('voicePlayBtn');
    const playIcon = document.getElementById('playIcon');
    const pauseIcon = document.getElementById('pauseIcon');
    const waveformBars = document.getElementById('waveformBars');
    const timeDisplay = document.getElementById('timeDisplay');

    // 1. Generate Waveform Bars dynamically
    const BAR_COUNT = 45;
    for (let i = 0; i < BAR_COUNT; i++) {
        const bar = document.createElement('div');
        bar.classList.add('wave-bar');
        
        // Randomize static heights for a natural soundwave look when idle
        const baseHeight = Math.floor(Math.random() * 60) + 15;
        bar.style.height = `${baseHeight}%`;
        
        // Stagger animation delays for natural wave motion when playing
        bar.style.animationDelay = `${(i % 7) * 0.15}s`;
        waveformBars.appendChild(bar);
    }

    // 2. Play/Pause Toggle
    playBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
            playIcon.classList.add('hidden');
            pauseIcon.classList.remove('hidden');
            waveformBars.classList.add('playing');
        } else {
            audio.pause();
            playIcon.classList.remove('hidden');
            pauseIcon.classList.add('hidden');
            waveformBars.classList.remove('playing');
        }
    });

    // 3. Update Time & Reset on End
    audio.addEventListener('timeupdate', () => {
        const current = formatTime(audio.currentTime);
        const duration = isNaN(audio.duration) ? "0:24" : formatTime(audio.duration);
        timeDisplay.textContent = `${current} / ${duration}`;
    });

    audio.addEventListener('ended', () => {
        playIcon.classList.remove('hidden');
        pauseIcon.classList.add('hidden');
        waveformBars.classList.remove('playing');
        audio.currentTime = 0;
    });

    function formatTime(seconds) {
        const min = Math.floor(seconds / 60);
        const sec = Math.floor(seconds % 60);
        return `${min}:${sec < 10 ? '0' : ''}${sec}`;
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // Client work leads. "concept: true" shows a Concept tag.
    const projects = [
        {name: "Freddy", slug: "freddy", tag: "Video editor portfolio", url: "http://favourfredrick.com/", text: "A home for Favour Fredrick's editing: long-form, short-form, timelines and cinematic vlogs, with client words and a direct call booking."},
        {name: "Marv", slug: "marv", tag: "Visual storyteller portfolio", url: "https://marvellous-cyan.vercel.app/", text: "Marvellous Odunjo is an editor, creator and educator. The site sorts short and long-form work, shows client messages and offers a quick brief builder."},
        {name: "Vivian", slug: "vivian", tag: "Video editor and creator portfolio", url: "https://www.vivianaudu.com/", text: "Vivian Audu's story, from selling bracelets to editing, followed by filterable reels, YouTube edits, packages and call booking."},
        {name: "Omah", slug: "omah", tag: "Editor and motion designer", url: "https://omah-iota.vercel.app/", text: "Built around Omah's kinetic text style, with a filterable showreel and two editing courses on the same page."},
        {name: "byBen", slug: "ben", image: "byben", concept: true, tag: "Portfolio website", url: "https://byben.vercel.app/", text: "An exploration of fluid, asymmetric layouts for a large body of creative work."},
        {name: "Absty", slug: "absty", concept: true, tag: "Personal website", url: "https://absty.vercel.app/", text: "An exploration of one cinematic stage for music, essays and speaking."},
        {name: "Ali Alamran", slug: "ali", concept: true, tag: "Cinematic portfolio", url: "https://ali-alamran.vercel.app/", text: "A dark, high-contrast frame for cinematic reels."},
        {name: "DunneCut", slug: "dunne", concept: true, tag: "Digital portfolio", url: "https://dunnecut.vercel.app/", text: "An editorial layout made for quick scanning."},
        {name: "Diuparum", slug: "diuparum", concept: true, tag: "Personal site", url: "https://diuparum.vercel.app/", text: "A curtain-reveal entrance leading into a focused personal pitch."}
    ];
    const $ = (id) => document.getElementById(id);
    const arc = $('arc');
    const gallery = $('gallery');
    document.body.append(gallery); // escapes the wrapper that trapped it under the nav bar
    const total = projects.length;
    let current = 0;
    let position = 0;
    let startX = null;
    let startPosition = 0;
    let dragged = false;
    let onScreen = false;
    let wheelLock = false;
    const poster = (p) => `media/portfolio/${p.image || p.slug}-ls.png`;
    const makeVideo = (p) => {
        const video = document.createElement('video');
        Object.assign(video, {src: `media/portfolio/${p.slug}.mp4`, poster: poster(p), muted: true, loop: true, playsInline: true, preload: 'metadata'});
        return video;
    };
    const cards = projects.map((p, i) => {
        const card = document.createElement('button');
        card.className = 'arc-card';
        card.setAttribute('aria-label', p.name);
        card.dataset.name = p.name;
        card.append(makeVideo(p));
        card.addEventListener('click', () => {
            if (dragged) return;
            if (i === current) openGallery(p);
            else show(i);
        });
        arc.append(card);
        return card;
    });
    const playCurrent = () => cards.forEach((card, i) => {
        const video = card.firstChild;
        if (i === current && onScreen && gallery.hidden) video.play().catch(() => {});
        else video.pause();
    });
    const render = () => cards.forEach((card, i) => {
        let d = (((i - position) % total) + total) % total;
        if (d > total / 2) d -= total;
        card.style.transform = `translateX(${d * 106}%) translateZ(${Math.abs(d) * 70}px) rotateY(${d * -18}deg)`;
        card.style.visibility = Math.abs(d) > 2 ? 'hidden' : 'visible';
    });
    const show = (index) => {
        position = index;
        current = ((index % total) + total) % total;
        render();
        const p = projects[current];
        $('arcTitle').textContent = p.name;
        $('arcNow').textContent = p.concept ? `Concept · ${p.tag}` : p.tag;
        playCurrent();
    };
    const openGallery = (p) => {
        const video = makeVideo(p);
        video.controls = true;
        video.autoplay = true;
        $('galleryTitle').textContent = p.concept ? `${p.name} (Concept)` : p.name;
        $('galleryStrip').replaceChildren(video);
        $('galleryText').textContent = p.text;
        $('galleryLink').href = p.url;
        gallery.hidden = false;
        document.body.style.overflow = 'hidden';
        playCurrent();
        $('galleryClose').focus();
    };
    const closeGallery = () => {
        gallery.hidden = true;
        $('galleryStrip').replaceChildren();
        document.body.style.overflow = '';
        playCurrent();
    };
    $('galleryClose').addEventListener('click', closeGallery);
    gallery.addEventListener('click', (e) => { if (e.target === gallery) closeGallery(); });
    $('arcPrev').addEventListener('click', () => show(position - 1));
    $('arcNext').addEventListener('click', () => show(position + 1));
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeGallery(); });
    arc.addEventListener('pointerdown', (e) => { startX = e.clientX; startPosition = position; dragged = false; });
    window.addEventListener('pointermove', (e) => {
        if (startX === null) return;
        const move = e.clientX - startX;
        if (Math.abs(move) > 8) dragged = true;
        if (!dragged) return;
        arc.classList.add('dragging');
        position = startPosition - move / cards[0].offsetWidth;
        render();
    });
    const release = () => {
        if (startX === null) return;
        startX = null;
        arc.classList.remove('dragging');
        if (dragged) show(Math.round(position));
    };
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    // Sideways trackpad swipes move the carousel; normal up/down scrolling is untouched
    arc.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        e.preventDefault();
        if (wheelLock || Math.abs(e.deltaX) < 15) return;
        wheelLock = true;
        show(position + Math.sign(e.deltaX));
        setTimeout(() => { wheelLock = false; }, 450);
    }, {passive: false});
    new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; playCurrent(); }).observe(arc);
    show(0);
});

document.addEventListener('DOMContentLoaded', () => {
    const avatar = document.getElementById('clientAvatar');
    const cards = document.querySelectorAll('.stair-step-card');

    // X and Y coordinates (in px) for avatar position on each stair step
    const stepPositions = [
        { x: 10,  y: 15 },   // Step 0: Landing / Status Quo
        { x: 45,  y: 135 },  // Step 1: Strategy
        { x: 75,  y: 255 },  // Step 2: Build
        { x: 110, y: 375 }   // Step 3: Handoff
    ];

    // Initialize Avatar Position at Step 0
    function setAvatarPosition(stepIndex) {
        const pos = stepPositions[stepIndex];
        if (pos && avatar) {
            avatar.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
        }
    }

    setAvatarPosition(0);

    // Scroll Observer to trigger step change & move avatar
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -30% 0px',
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stepIndex = parseInt(entry.target.getAttribute('data-step'), 10);
                
                // Activate current card, deactivate others
                cards.forEach(card => card.classList.remove('active'));
                entry.target.classList.add('active');

                // Move Avatar
                setAvatarPosition(stepIndex);
            }
        });
    }, observerOptions);

    cards.forEach(card => observer.observe(card));
});

// SAFE MOBILE SCROLL-UP OBSERVER
document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('.reveal-up');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Animate once and let it stay active
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));
});

document.addEventListener('DOMContentLoaded', () => {
    const EMAIL = 'buildwithtito@gmail.com';
    const INSTAGRAM = 'buildwithtito';
    const CALENDLY = 'https://calendly.com/treasureproxy/strategy-call';
    const form = document.getElementById('leadForm');
    const preview = document.getElementById('preview');
    const status = document.getElementById('formStatus');
    const bookCall = document.getElementById('bookCall');
    const list = (items) => items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items.at(-1)}` : items[0];
    const instagramLink = (value) => {
        if (!value) return '[your Instagram]';
        if (value.includes('instagram.com')) return value.startsWith('http') ? value : `https://${value}`;
        return `https://instagram.com/${value.replace(/^@/, '')}`;
    };
    const buildMessage = () => {
        const data = new FormData(form);
        const get = (key) => (data.get(key) || '').trim();
        const all = (key) => data.getAll(key).map((item) => item.toLowerCase());
        const lines = [`Hi Tito, my name is ${get('fullname') || '[your name]'}.`];
        if (get('whatsapp')) lines.push(`This is my WhatsApp number: ${get('whatsapp')}`);
        lines.push(`This is the link to my Instagram: ${instagramLink(get('instagram'))}`);
        if (get('email')) lines.push(`My email is ${get('email')}`);
        const about = [];
        if (all('craft').length) about.push(`I do ${list(all('craft'))}.`);
        if (get('goal')) about.push(`I want my website to ${get('goal').toLowerCase()}.`);
        if (all('vibe').length) about.push(`The vibe I'm going for is ${list(all('vibe'))}.`);
        if (get('colour')) about.push(get('colour') === 'Surprise me' ? 'On colours, surprise me.' : `I'd like it ${get('colour').toLowerCase()}.`);
        if (get('motion')) about.push(`For movement: ${get('motion').toLowerCase()}.`);
        if (get('inspiration')) about.push(`A style I love: ${get('inspiration')}`);
        if (about.length) lines.push(about.join(' '));
        lines.push('I would love to see a demo on our call.');
        return lines.join('\n\n');
    };
    const update = () => { preview.textContent = buildMessage(); };
    const sent = (note) => {
        status.textContent = note;
        bookCall.href = `${CALENDLY}?name=${encodeURIComponent(form.fullname.value)}&email=${encodeURIComponent(form.email.value)}`;
        bookCall.hidden = false;
    };
    const subject = () => encodeURIComponent(`Website demo request from ${form.fullname.value}`);
    form.addEventListener('input', update);
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        window.location.href = `mailto:${EMAIL}?subject=${subject()}&body=${encodeURIComponent(buildMessage())}`;
        sent('Press send in your email app. Nothing opened? Use Open in Gmail.');
    });
    document.getElementById('sendGmail').addEventListener('click', () => {
        if (!form.reportValidity()) return;
        window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${subject()}&body=${encodeURIComponent(buildMessage())}`, '_blank');
        sent('Press send in the Gmail tab.');
    });
    document.getElementById('sendInstagram').addEventListener('click', () => {
        if (!form.reportValidity()) return;
        navigator.clipboard.writeText(buildMessage())
            .then(() => sent('Message copied. Paste it into the chat and send.'))
            .catch(() => sent('Copy the message from the preview, then paste it into the chat.'));
        window.open(`https://ig.me/m/${INSTAGRAM}`, '_blank');
    });
    update();
});
