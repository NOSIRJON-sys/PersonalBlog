/* =========================
   Helpers
========================= */
const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];

/* =========================
   Year + Progress bar
========================= */
$("#yearText").textContent = `© ${new Date().getFullYear()} All Rights Reserved`;

const progress = $("#progress");
window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    progress.style.width = scrolled + "%";
});

/* =========================
   Mobile menu
========================= */
const burger = $("#burger");
const navLinks = $("#navLinks");

burger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

$$(".nav-links a").forEach(a => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
});

/* =========================
   Theme
========================= */
const themeBtn = $("#themeBtn");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeBtn.textContent = "🌞";
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    const isLight = document.body.classList.contains("light-mode");
    themeBtn.textContent = isLight ? "🌞" : "🌙";
    localStorage.setItem("theme", isLight ? "light" : "dark");
});

/* =========================
   Profile image flip
========================= */
const profilePic = $("#profile-pic");
const images = [
    "Assets/images/photo_2025-11-23_20-08-10.jpg",
    "Assets/images/partfoliRasm.png",
];
let currentImg = 0;

profilePic?.addEventListener("click", () => {
    profilePic.classList.add("flipping");
    setTimeout(() => {
        currentImg = (currentImg + 1) % images.length;
        profilePic.src = images[currentImg];
        profilePic.classList.remove("flipping");
    }, 260);
});

/* =========================
   Scroll reveal
========================= */
const animated = $$(".animate");
const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
        }
    });
}, { threshold: 0.2 });

animated.forEach(el => revealObserver.observe(el));

/* =========================
   Active nav link by section
========================= */
const sections = $$("section[id]");
const navMap = new Map();
$$(".nav-links a").forEach(a => navMap.set(a.getAttribute("href"), a));

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            $$(".nav-links a").forEach(a => a.classList.remove("active"));
            const link = navMap.get("#" + entry.target.id);
            if (link) link.classList.add("active");
        }
    });
}, { threshold: 0.55 });

sections.forEach(s => sectionObserver.observe(s));

/* =========================
   Counters in hero
========================= */
const counters = $$(".stat-num");
const counterObs = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseInt(el.dataset.count || "0", 10);
        const plus = el.dataset.plus === "true";
        let cur = 0;

        const duration = 1200;
        const step = Math.max(12, Math.floor(duration / Math.max(target, 1)));

        const timer = setInterval(() => {
            cur++;
            el.textContent = cur + (plus ? "+" : "");
            if (cur >= target) {
                clearInterval(timer);
                el.textContent = target + (plus ? "+" : "");
            }
        }, step);

        obs.unobserve(el);
    });
}, { threshold: 0.5 });

counters.forEach(c => counterObs.observe(c));

/* =========================
   Modal system (better UX)
========================= */
const overlay = $("#overlay");
const modals = $$(".modal");
const openButtons = $$(".card[data-modal]");

let activeModal = null;

function lockScroll(lock) {
    document.body.style.overflow = lock ? "hidden" : "";
}

function openModal(id) {
    const m = $("#" + id);
    if (!m) return;

    activeModal = m;
    overlay.classList.add("show");
    m.classList.add("show");
    overlay.setAttribute("aria-hidden", "false");
    lockScroll(true);

    // focus close button for accessibility
    const closeBtn = m.querySelector("[data-close]");
    closeBtn?.focus();
}

function closeModal() {
    if (!activeModal) return;
    activeModal.classList.remove("show");
    overlay.classList.remove("show");
    overlay.setAttribute("aria-hidden", "true");
    lockScroll(false);
    activeModal = null;
}

openButtons.forEach(btn => {
    btn.addEventListener("click", () => openModal(btn.dataset.modal));
});

$$("[data-close]").forEach(btn => btn.addEventListener("click", closeModal));

overlay.addEventListener("click", closeModal);

window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
});

/* =========================
   Contact form demo (no backend)
========================= */
const form = $("#contactForm");
const formNote = $("#formNote");

form?.addEventListener("submit", (e) => {
    e.preventDefault();
    formNote.textContent = "✅ Message saved (demo). Connect backend to send email.";
    form.reset();
    setTimeout(() => (formNote.textContent = ""), 2500);
});

/* =========================
   Language
========================= */
const translations = {
    uz: {
        title: "Ruzmetov Nosirjon",
        pill: "Shaxsiy portfolio",
        about: "Haqida",
        family: "Oila",
        education: "Ta'lim",
        experience: "Hayot Tajribasi",
        contact: "Aloqa",
        aboutme: "Men haqimda",
        heroSub: "Men dasturlashni, chiroyli UI va foydali loyihalarni yoqtiradigan talabaman.",
        cta: "Aloqa",
        cta2: "Yo‘limni ko‘rish",
        desc: "Mehnatsevar talaba 👨‍💻",
        likes: "Menga yoqadigan narsalar",
        likesSub: "Har kuni ilhom beradigan kichik odatlar.",
        infoTitle: "Qisqa ma'lumot",
        infoSub: "Kartani bosib batafsilini ko‘ring.",
        fullname: "To‘liq ism",
        age: "Yosh",
        dob: "Tug‘ilgan sana",
        gender: "Jinsi",
        nationality: "Millati",
        location: "Manzil",
        languages: "Tillar",
        coffee: "Ichilgan qahva stakanlari",
        familySub: "Oila haqida qisqacha.",
        familyText: "Bu yerga oila haqidagi matnni yozishingiz mumkin.",
        eduSub: "Ta’lim yo‘lim va muhim bosqichlar.",
        edu1: "Web Dasturlash",
        edu1d: "HTML, CSS, JavaScript va zamonaviy UI o‘rganayapman.",
        edu2: "Loyihalar",
        edu2d: "Portfolio saytlar va interaktiv sahifalar yarataman.",
        expSub: "Nimalarni qildim va nimalarni yaxshilayapman.",
        exp1: "Intizom",
        exp1d: "Sport + muntazam mashq meni kuchaytiradi.",
        exp2: "Muammo yechish",
        exp2d: "Debug va toza yechimlarni yoqtiraman.",
        contactSub: "Xabar qoldiring — imkon bo‘lsa javob beraman.",
        submit: "Yuborish",
        phName: "Ism",
        phEmail: "Email",
        phComment: "Xabar..."
        ,
        mName: "Mening ismim Nosirjon, familiyam Ruzmetov. Men web dasturlash sohasida o‘qiyapman.",
        mAge: "Yoshim 20 da.",
        mDob: "Men 2005-yil 2-dekabrda tug‘ilganman.",
        mGender: "Jinsim erkak.",
        mNation: "Millatim o‘zbek.",
        mLocation: "Men O‘zbekiston poytaxti Toshkent shahrida yashayman.",
        mLangs: "Men o‘zbek, rus va ingliz tillarida ravon gaplasha olaman.",
        mCoffee: "Men 300 finjondan ortiq kofe ichganman ☕"
    },
    ru: {
        title: "Рузметов Носиржон",
        pill: "Личное портфолио",
        about: "О себе",
        family: "Семья",
        education: "Образование",
        experience: "Опыт",
        contact: "Контакт",
        aboutme: "Обо мне",
        heroSub: "Я студент, который любит программирование, чистый UI и полезные проекты.",
        cta: "Связаться",
        cta2: "Посмотреть путь",
        desc: "Трудолюбивый студент 👨‍💻",
        likes: "Что мне нравится",
        likesSub: "Небольшие вещи, которые мотивируют каждый день.",
        infoTitle: "Кратко",
        infoSub: "Нажмите на карточку для деталей.",
        fullname: "Полное имя",
        age: "Возраст",
        dob: "Дата рождения",
        gender: "Пол",
        nationality: "Национальность",
        location: "Местоположение",
        languages: "Языки",
        coffee: "Выпито чашек кофе",
        familySub: "Коротко о семье.",
        familyText: "Здесь можно написать текст про семью.",
        eduSub: "Мой путь обучения и ключевые этапы.",
        edu1: "Веб-разработка",
        edu1d: "Изучаю HTML, CSS, JavaScript и современный UI.",
        edu2: "Проекты",
        edu2d: "Делаю портфолио-сайты и интерактивные страницы.",
        expSub: "Что я делал и что улучшаю.",
        exp1: "Дисциплина",
        exp1d: "Спорт и регулярная практика формируют характер.",
        exp2: "Решение задач",
        exp2d: "Люблю дебаг и аккуратные решения.",
        contactSub: "Оставьте сообщение — отвечу, когда смогу.",
        submit: "Отправить",
        phName: "Имя",
        phEmail: "Email",
        phComment: "Сообщение..."
        ,
        mName: "Меня зовут Носиржон, фамилия Рузметов. Я учусь веб-разработке.",
        mAge: "Мне 20 лет.",
        mDob: "Я родился 2 декабря 2005 года.",
        mGender: "Мой пол — мужской.",
        mNation: "Моя национальность — узбек.",
        mLocation: "Я живу в Ташкенте, столице Узбекистана.",
        mLangs: "Я свободно говорю на узбекском, русском и английском.",
        mCoffee: "Я выпил более 300 чашек кофе ☕"
    },
    en: {
        title: "Ruzmetov Nosirjon",
        pill: "Personal Portfolio",
        about: "About",
        family: "Family",
        education: "Education",
        experience: "Life Experience",
        contact: "Get in Touch",
        aboutme: "About Me",
        heroSub: "I’m a student who loves programming, clean UI, and building useful things.",
        cta: "Contact me",
        cta2: "See my journey",
        desc: "Diligent student 👨‍💻",
        likes: "Things I Like",
        likesSub: "Small things that make me motivated every day.",
        infoTitle: "Quick Info",
        infoSub: "Tap a card to see more details.",
        fullname: "Full Name",
        age: "Age",
        dob: "Date of Birth",
        gender: "Gender",
        nationality: "Nationality",
        location: "Location",
        languages: "Languages",
        coffee: "Drunk Coffee Cups",
        familySub: "A short section about my family background.",
        familyText: "You can write a short description here (or add cards/photos).",
        eduSub: "My learning path and key milestones.",
        edu1: "Web Development",
        edu1d: "Studying HTML, CSS, JavaScript and modern UI.",
        edu2: "Projects",
        edu2d: "Building portfolio sites and interactive pages.",
        expSub: "What I’ve done and what I’m improving.",
        exp1: "Discipline",
        exp1d: "Sports + consistent practice shape my mindset.",
        exp2: "Problem Solving",
        exp2d: "I enjoy debugging and making clean solutions.",
        contactSub: "Send a message — I’ll respond when I can.",
        submit: "Submit",
        phName: "Name",
        phEmail: "Email",
        phComment: "Comment..."
        ,
        mName: "My name is Nosirjon, surname is Ruzmetov. I’m studying web development.",
        mAge: "I am 20 years old.",
        mDob: "I was born on December 2, 2005.",
        mGender: "My gender is male.",
        mNation: "My nationality is Uzbek.",
        mLocation: "I live in Tashkent, the capital of Uzbekistan.",
        mLangs: "I can speak Uzbek, Russian, and English fluently.",
        mCoffee: "I have drunk more than 300 cups of coffee ☕"
    }
};

const langSelect = $("#langSelect");
const savedLang = localStorage.getItem("lang") || "en";
langSelect.value = savedLang;
document.documentElement.lang = savedLang;

function applyLanguage(lang) {
    $$("[data-lang]").forEach(el => {
        const key = el.getAttribute("data-lang");
        if (translations[lang]?.[key]) el.textContent = translations[lang][key];
    });

    // placeholders
    $$("[data-ph]").forEach(el => {
        const key = el.getAttribute("data-ph");
        if (translations[lang]?.[key]) el.placeholder = translations[lang][key];
    });
}

applyLanguage(savedLang);

langSelect.addEventListener("change", (e) => {
    const lang = e.target.value;
    document.documentElement.lang = lang;
    applyLanguage(lang);
    localStorage.setItem("lang", lang);
});

/* =========================
   Light Rays as Background (OGL)
========================= */
(function initLightRaysBackground() {
    const container = document.getElementById("bgRays");
    if (!container) return;

    // OGL available?
    const OGL = window.OGL;
    if (!OGL) {
        console.warn("OGL not found. Make sure ogl.umd.min.js is loaded before Blog.js");
        return;
    }

    const { Renderer, Program, Triangle, Mesh } = OGL;

    const DEFAULT_COLOR = "#ffffff";

    const hexToRgb = (hex) => {
        const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return m
            ? [parseInt(m[1], 16) / 255, parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255]
            : [1, 1, 1];
    };

    const getAnchorAndDir = (origin, w, h) => {
        const outside = 0.2;
        switch (origin) {
            case "top-left": return { anchor: [0, -outside * h], dir: [0, 1] };
            case "top-right": return { anchor: [w, -outside * h], dir: [0, 1] };
            case "left": return { anchor: [-outside * w, 0.5 * h], dir: [1, 0] };
            case "right": return { anchor: [(1 + outside) * w, 0.5 * h], dir: [-1, 0] };
            case "bottom-left": return { anchor: [0, (1 + outside) * h], dir: [0, -1] };
            case "bottom-center": return { anchor: [0.5 * w, (1 + outside) * h], dir: [0, -1] };
            case "bottom-right": return { anchor: [w, (1 + outside) * h], dir: [0, -1] };
            default: return { anchor: [0.5 * w, -outside * h], dir: [0, 1] }; // top-center
        }
    };

    // ==== Settings (React propsga o‘xshash) ====
    const opts = {
        raysOrigin: "top-center",
        raysColor: DEFAULT_COLOR,
        raysSpeed: 1,
        lightSpread: 0.5,
        rayLength: 3,
        pulsating: false,
        fadeDistance: 1,
        saturation: 1,
        followMouse: true,
        mouseInfluence: 0.1,
        noiseAmount: 0,
        distortion: 0
    };

    const renderer = new Renderer({
        dpr: Math.min(window.devicePixelRatio, 2),
        alpha: true
    });

    const gl = renderer.gl;

    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    gl.canvas.style.display = "block";

    // clear old children
    while (container.firstChild) container.removeChild(container.firstChild);
    container.appendChild(gl.canvas);

    const vert = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

    const frag = `precision highp float;

uniform float iTime;
uniform vec2  iResolution;

uniform vec2  rayPos;
uniform vec2  rayDir;
uniform vec3  raysColor;
uniform float raysSpeed;
uniform float lightSpread;
uniform float rayLength;
uniform float pulsating;
uniform float fadeDistance;
uniform float saturation;
uniform vec2  mousePos;
uniform float mouseInfluence;
uniform float noiseAmount;
uniform float distortion;

varying vec2 vUv;

float noise(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
}

float rayStrength(vec2 raySource, vec2 rayRefDirection, vec2 coord,
                  float seedA, float seedB, float speed) {
  vec2 sourceToCoord = coord - raySource;
  vec2 dirNorm = normalize(sourceToCoord);
  float cosAngle = dot(dirNorm, rayRefDirection);

  float distortedAngle = cosAngle + distortion * sin(iTime * 2.0 + length(sourceToCoord) * 0.01) * 0.2;

  float spreadFactor = pow(max(distortedAngle, 0.0), 1.0 / max(lightSpread, 0.001));

  float distance = length(sourceToCoord);
  float maxDistance = iResolution.x * rayLength;
  float lengthFalloff = clamp((maxDistance - distance) / maxDistance, 0.0, 1.0);

  float fadeFalloff = clamp((iResolution.x * fadeDistance - distance) / (iResolution.x * fadeDistance), 0.5, 1.0);
  float pulse = pulsating > 0.5 ? (0.8 + 0.2 * sin(iTime * speed * 3.0)) : 1.0;

  float baseStrength = clamp(
    (0.45 + 0.15 * sin(distortedAngle * seedA + iTime * speed)) +
    (0.3 + 0.2 * cos(-distortedAngle * seedB + iTime * speed)),
    0.0, 1.0
  );

  return baseStrength * lengthFalloff * fadeFalloff * spreadFactor * pulse;
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
  vec2 coord = vec2(fragCoord.x, iResolution.y - fragCoord.y);

  vec2 finalRayDir = rayDir;
  if (mouseInfluence > 0.0) {
    vec2 mouseScreenPos = mousePos * iResolution.xy;
    vec2 mouseDirection = normalize(mouseScreenPos - rayPos);
    finalRayDir = normalize(mix(rayDir, mouseDirection, mouseInfluence));
  }

  vec4 rays1 = vec4(1.0) * rayStrength(rayPos, finalRayDir, coord, 36.2214, 21.11349, 1.5 * raysSpeed);
  vec4 rays2 = vec4(1.0) * rayStrength(rayPos, finalRayDir, coord, 22.3991, 18.0234, 1.1 * raysSpeed);

  fragColor = rays1 * 0.5 + rays2 * 0.4;

  if (noiseAmount > 0.0) {
    float n = noise(coord * 0.01 + iTime * 0.1);
    fragColor.rgb *= (1.0 - noiseAmount + noiseAmount * n);
  }

  float brightness = 1.0 - (coord.y / iResolution.y);
  fragColor.x *= 0.1 + brightness * 0.8;
  fragColor.y *= 0.3 + brightness * 0.6;
  fragColor.z *= 0.5 + brightness * 0.5;

  if (saturation != 1.0) {
    float gray = dot(fragColor.rgb, vec3(0.299, 0.587, 0.114));
    fragColor.rgb = mix(vec3(gray), fragColor.rgb, saturation);
  }

  fragColor.rgb *= raysColor;
}

void main() {
  vec4 color;
  mainImage(color, gl_FragCoord.xy);
  gl_FragColor = color;
}`;

    const uniforms = {
        iTime: { value: 0 },
        iResolution: { value: [1, 1] },

        rayPos: { value: [0, 0] },
        rayDir: { value: [0, 1] },

        raysColor: { value: hexToRgb(opts.raysColor) },
        raysSpeed: { value: opts.raysSpeed },
        lightSpread: { value: opts.lightSpread },
        rayLength: { value: opts.rayLength },
        pulsating: { value: opts.pulsating ? 1.0 : 0.0 },
        fadeDistance: { value: opts.fadeDistance },
        saturation: { value: opts.saturation },
        mousePos: { value: [0.5, 0.5] },
        mouseInfluence: { value: opts.mouseInfluence },
        noiseAmount: { value: opts.noiseAmount },
        distortion: { value: opts.distortion }
    };

    const geometry = new Triangle(gl);
    const program = new Program(gl, { vertex: vert, fragment: frag, uniforms });
    const mesh = new Mesh(gl, { geometry, program });

    const mouse = { x: 0.5, y: 0.5 };
    const smoothMouse = { x: 0.5, y: 0.5 };

    function updatePlacement() {
        renderer.dpr = Math.min(window.devicePixelRatio, 2);
        const wCSS = container.clientWidth;
        const hCSS = container.clientHeight;

        renderer.setSize(wCSS, hCSS);

        const dpr = renderer.dpr;
        const w = wCSS * dpr;
        const h = hCSS * dpr;

        uniforms.iResolution.value = [w, h];

        const { anchor, dir } = getAnchorAndDir(opts.raysOrigin, w, h);
        uniforms.rayPos.value = anchor;
        uniforms.rayDir.value = dir;
    }

    function onMouseMove(e) {
        const rect = container.getBoundingClientRect();
        mouse.x = (e.clientX - rect.left) / rect.width;
        mouse.y = (e.clientY - rect.top) / rect.height;
    }

    if (opts.followMouse) window.addEventListener("mousemove", onMouseMove, { passive: true });

    let rafId = null;
    function loop(t) {
        uniforms.iTime.value = t * 0.001;

        if (opts.followMouse && opts.mouseInfluence > 0) {
            const smoothing = 0.92;
            smoothMouse.x = smoothMouse.x * smoothing + mouse.x * (1 - smoothing);
            smoothMouse.y = smoothMouse.y * smoothing + mouse.y * (1 - smoothing);
            uniforms.mousePos.value = [smoothMouse.x, smoothMouse.y];
        }

        renderer.render({ scene: mesh });
        rafId = requestAnimationFrame(loop);
    }

    window.addEventListener("resize", updatePlacement);
    updatePlacement();
    rafId = requestAnimationFrame(loop);

    // Optional: clean up on page unload
    window.addEventListener("beforeunload", () => {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("resize", updatePlacement);
        window.removeEventListener("mousemove", onMouseMove);
    });
})();
