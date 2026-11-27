const translations = {
  en: {
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'hero.eyebrow': 'Systems Engineering · IT Infrastructure · Development',
    'hero.lead': 'Systems Engineering student with experience in IT infrastructure, Linux and Windows servers, networking, virtualization, and software development. Focused on reliable, secure solutions oriented toward operational continuity.',
    'hero.ctaProjects': 'View projects',
    'hero.ctaContact': 'Contact',
    'hero.locationLabel': 'Location',
    'hero.roleLabel': 'Current role',
    'hero.roleValue': 'IT Infrastructure Support · UTEPSA',
    'hero.photoPlaceholder': 'Photo placeholder',
    'hero.photoHint': 'Add your image at <code>assets/img/profile.jpg</code>',
    'hero.available': 'Open to opportunities',
    'about.eyebrow': 'Profile',
    'about.title': 'About me',
    'about.p1': 'I am a Systems Engineering student at UTEPSA with hands-on experience in IT infrastructure administration, Linux and Windows servers, networking, virtualization, and technical support. My work combines the operation of critical services with software development tailored to real-world needs.',
    'about.p2': 'I am interested in building reliable, maintainable, and well-documented systems. I have experience with Active Directory, DNS, DHCP, Samba, VMware ESXi, Docker, MikroTik networks, and databases, as well as web development with modern technologies.',
    'about.statRole': 'Current IT role at UTEPSA',
    'about.statGpa': 'Overall GPA in Systems Engineering',
    'about.statAward': 'Place in UTEPSA programming competition',
    'skills.eyebrow': 'Capabilities',
    'skills.title': 'Technical skills',
    'skills.infra.title': 'Infrastructure & Servers',
    'skills.network.title': 'Networking & Operations',
    'skills.network.item2': 'Traffic control and connectivity',
    'skills.network.item3': 'Technical support and diagnostics',
    'skills.network.item4': 'operational tracking',
    'skills.dev.title': 'Software Development',
    'skills.data.title': 'Data & Security',
    'skills.data.item1': 'Database management and backups',
    'skills.data.item2': 'query optimization',
    'skills.data.item3': 'Access control and privileges',
    'skills.data.item4': 'Backup and security policies',
    'experience.eyebrow': 'Career',
    'experience.title': 'Professional experience',
    'experience.present': 'Present',
    'experience.feb': 'February',
    'experience.nov': 'November',
    'experience.dec': 'December',
    'experience.role1.title': 'IT Infrastructure Support & Administrative Management',
    'experience.role1.i1': 'Administration of Linux and Windows Server environments (AD, DNS, DHCP, Samba, backups, hardening).',
    'experience.role1.i2': 'Management of MikroTik networks, VMware ESXi virtualization, and Docker application deployments.',
    'experience.role1.i3': 'Maintenance and backup of institutional databases.',
    'experience.role1.i4': 'Project coordination and technical support for faculty and students using Jira.',
    'experience.role2.title': 'Technical Support & User Service Intern',
    'experience.role2.i1': 'Resolution of hardware, software, connectivity, and institutional system incidents.',
    'experience.role2.i2': 'Preventive and corrective maintenance of computer equipment.',
    'experience.role2.i3': 'Diagnosis, logging, and end-to-end tracking of reported issues until closure.',
    'experience.role3.title': 'Database Intern',
    'experience.role3.i1': 'Optimization of existing SQL queries to improve response times and efficiency.',
    'experience.role3.i2': 'Preventive and corrective maintenance of computer equipment.',
    'projects.eyebrow': 'Selected work',
    'projects.title': 'Projects',
    'projects.lead': 'A selection of software and infrastructure projects I have worked on. Some work-related systems are presented with visual evidence due to source code confidentiality.',
    'projects.workBadge': 'Work project',
    'projects.desktopBadge': 'Desktop application',
    'projects.sistemlab.type': 'Laboratory management system · Full stack',
    'projects.sistemlab.desc': 'Platform for operational laboratory management: technical support, subjects, reservations, events, activities, lost objects, and classroom status tracking. Developed as an institutional solution; the source code remains private under an employment contract, so visual evidence of the running system is included.',
    'projects.sistemlab.h1': 'NestJS backend with Prisma, Redis, Socket.IO, JWT, Swagger, and Cloudinary.',
    'projects.sistemlab.h2': 'React 19 + Vite + Tailwind + Zustand frontend for real-time operations.',
    'projects.sistemlab.h3': '<strong>SistemLab Lite:</strong> a shortened, lightweight version (~300 KB) for fast deployment on Vercel, connected to the backend through a Cloudflare Tunnel.',
    'projects.sistemlab.cap.dashboard': 'Main dashboard',
    'projects.sistemlab.cap.schedules': 'Schedule management',
    'projects.sistemlab.cap.resources': 'Resources and inventory',
    'projects.sistemlab.cap.records': 'Operational records',
    'projects.sistemlab.cap.tasks': 'Task management',
    'projects.sistemlab.cap.reports': 'Reports',
    'projects.sistemlab.cap.users': 'User administration',
    'projects.zk.type': 'Desktop application · Biometrics',
    'projects.zk.desc': 'Windows desktop application that records attendance using fingerprints with the ZKTeco ZK9500 reader. Fully local operation with no internet or licenses, focused on security, traceability, and offline reliability.',
    'projects.zk.h1': 'Layered architecture: Domain, Infrastructure, Biometrics, Application, and Presentation.',
    'projects.zk.h2': 'Local SQLite, AES-256 encryption for biometric templates, and database backups.',
    'projects.zk.h3': 'Enrollment, 1:N identification, schedules, exceptions, CSV reports, and kiosk mode.',
    'education.eyebrow': 'Background',
    'education.title': 'Education & achievements',
    'education.degree': 'Systems Engineering',
    'education.gpa': 'Overall GPA: 83',
    'education.english': 'English Language Program',
    'education.englishLevel': 'Intermediate level',
    'education.award': '1st Place — Programming Competition',
    'education.awardDesc': 'Solved more than half of the logical and algorithmic problems presented.',
    'contact.eyebrow': 'Contact',
    'contact.title': "Let's talk",
    'contact.lead': 'I am open to professional opportunities, project collaboration, and technical challenges in infrastructure or software development.',
    'contact.phone': 'WhatsApp',
    'contact.location': 'Location',
    'contact.addLink': 'Add your link',
    'footer.built': 'Built with HTML, CSS, and JavaScript.'
  }
};

const defaultLang = 'es';
let currentLang = localStorage.getItem('portfolio-lang') || defaultLang;

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('portfolio-lang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = lang === 'en' ? translations.en[key] : null;
    if (lang === 'en' && value) {
      if (value.includes('<code>') || value.includes('<strong>')) el.innerHTML = value;
      else el.textContent = value;
    } else if (lang === 'es') {
      if (!el.dataset.es) el.dataset.es = el.innerHTML.trim();
      el.innerHTML = el.dataset.es;
    }
  });

  document.querySelectorAll('.lang-option').forEach((opt) => {
    opt.classList.toggle('active', opt.dataset.lang === lang);
  });
}

// Capture original Spanish content
document.querySelectorAll('[data-i18n]').forEach((el) => {
  el.dataset.es = el.innerHTML.trim();
});

applyLanguage(currentLang);

document.getElementById('lang-toggle').addEventListener('click', () => {
  applyLanguage(currentLang === 'es' ? 'en' : 'es');
});

// Mobile nav
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
navToggle.addEventListener('click', () => {
  const open = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!open));
  navMenu.classList.toggle('open', !open);
});
navMenu.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    navToggle.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('open');
  });
});
document.addEventListener('click', (e) => {
  if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
    navToggle.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('open');
  }
});

// Header scroll
const header = document.getElementById('site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Active nav link
const sections = [...document.querySelectorAll('section[id]')];
const navLinks = [...document.querySelectorAll('.nav-menu a[href^="#"]')];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });
sections.forEach((s) => observer.observe(s));

document.getElementById('year').textContent = new Date().getFullYear();

// Carousel
document.querySelectorAll('[data-carousel]').forEach((carousel) => {
  const slides = [...carousel.querySelectorAll('.carousel-slide')];
  const dotsWrap = carousel.querySelector('[data-carousel-dots]');
  const prev = carousel.querySelector('[data-carousel-prev]');
  const next = carousel.querySelector('[data-carousel-next]');
  if (!slides.length) return;
  let index = slides.findIndex((s) => s.classList.contains('active'));
  if (index < 0) index = 0;

  const dots = slides.map((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'carousel-dot' + (i === index ? ' active' : '');
    b.setAttribute('aria-label', `Slide ${i + 1}`);
    b.addEventListener('click', () => go(i));
    dotsWrap.appendChild(b);
    return b;
  });

  function go(i) {
    slides[index].classList.remove('active');
    dots[index].classList.remove('active');
    index = (i + slides.length) % slides.length;
    slides[index].classList.add('active');
    dots[index].classList.add('active');
  }

  prev.addEventListener('click', () => go(index - 1));
  next.addEventListener('click', () => go(index + 1));
});
