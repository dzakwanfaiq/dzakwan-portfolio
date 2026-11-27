// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('#nav-menu');

navToggle?.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

document.querySelectorAll('.nav-menu a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
    navToggle?.setAttribute('aria-label', 'Open menu');
  });
});

// Scroll Reveal Observer
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

// Footer Dynamic Year
const yearEl = document.querySelector('#year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// =========================================
// PROJECT CASE STUDY DATA & MODAL
// =========================================
const projectDetails = {
  inventory: {
    category: 'Web Development · Internship Project (2026)',
    title: 'Web-Based Inventory Management System',
    overview:
      'A full-stack web application developed during my Full Stack Developer Internship at CV. Berdikari Nusantara to digitize and centralize daily inventory control.',
    problem:
      'Manual tracking of incoming/outgoing goods, supplier records, and stock balances caused delays in stock verification and reporting.',
    objective:
      'Build an integrated, role-aware web system that streamlines item management, stock transactions, approval workflows, and inventory reporting.',
    contribution: [
      'Designed normalized MySQL database schemas with relational integrity across products, suppliers, and stock transactions.',
      'Implemented full CRUD modules, incoming/outgoing goods recording, and transaction approval workflows using Laravel and PHP.',
      'Built search, filtering, and stock monitoring views to improve daily operational visibility.'
    ],
    tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Tailwind CSS', 'Blade'],
    output:
      'Functional web-based inventory management platform supporting real-time stock tracking, transaction approvals, and operational reports.',
    image: 'assets/projects/berdikari.jpeg',
    links: [
      { label: 'View GitHub Profile ↗', url: 'https://github.com/dzakwanfaiq' }
    ]
  },
  ceramic: {
    category: 'Computer Vision & Deep Learning (2026)',
    title: 'Ceramic Surface Defect Classification',
    overview:
      'An applied computer vision research project focused on automated visual inspection of ceramic tableware surfaces.',
    problem:
      'Manual visual inspection of ceramic surfaces for subtle defects such as pinholes and cracks is time-consuming and prone to human fatigue.',
    objective:
      'Develop an automated image classification pipeline capable of distinguishing Normal, Pinhole, and Crack surface conditions.',
    contribution: [
      'Prepared and preprocessed ceramic surface image datasets for multi-class supervised classification.',
      'Trained and evaluated a Convolutional Neural Network (CNN) leveraging EfficientNet-B0 transfer learning in TensorFlow.',
      'Built an interactive Streamlit interface to test image predictions and visualize classification confidence.'
    ],
    tech: ['Python', 'TensorFlow', 'EfficientNet-B0', 'Streamlit', 'Computer Vision'],
    output:
      'Trained EfficientNet-B0 classification model paired with a Streamlit prototype for surface defect inference.',
    image: 'assets/projects/flow.jpeg',
    links: [
      { label: 'View GitHub Profile ↗', url: 'https://github.com/dzakwanfaiq' }
    ]
  },
  spotify: {
    category: 'Data Analysis & Machine Learning',
    title: 'Spotify Data Analysis & Popularity Prediction Dashboard',
    overview:
      'An end-to-end data exploration and predictive modeling project analyzing audio attributes and track popularity patterns on Spotify.',
    problem:
      'Understanding how audio characteristics (such as danceability, energy, tempo, and loudness) correlate with track popularity requires structured exploratory analysis.',
    objective:
      'Create an interactive dashboard combining exploratory data visualization with a machine learning regression/classification model to estimate track popularity.',
    contribution: [
      'Performed data cleaning, missing-value handling, and feature preprocessing on Spotify track datasets using Python.',
      'Conducted exploratory data analysis (EDA) to uncover feature distributions and correlations.',
      'Trained and evaluated machine learning models and deployed an interactive analytical interface using Streamlit.'
    ],
    tech: ['Python', 'Pandas', 'Scikit-Learn', 'Data Visualization', 'Streamlit'],
    output:
      'Interactive Streamlit analytics dashboard displaying audio feature insights and popularity prediction outputs.',
    image: 'assets/projects/dashboardspotify.jpeg',
    links: [
      { label: 'View GitHub Profile ↗', url: 'https://github.com/dzakwanfaiq' }
    ]
  },
  ar: {
    category: 'Academic Research & Publication',
    title: 'Visualization of the Content of Surah Al-Fil Using Marker-Based Augmented Reality',
    overview:
      'An academic research project published on arXiv that applies marker-based Augmented Reality to present interactive educational visualizations.',
    problem:
      'Conventional text-only learning media often lacks visual engagement when illustrating historical narratives and contextual lessons.',
    objective:
      'Develop a marker-based Augmented Reality application that renders 3D visual scenes to support interactive Islamic learning.',
    contribution: [
      'Designed and implemented marker-based AR tracking and 3D scene visualization workflows.',
      'Structured educational content flow and evaluated application usability for learning delivery.',
      'Co-authored and published the research findings on arXiv (arXiv:2512.17895).'
    ],
    tech: ['Augmented Reality', 'Marker-Based Tracking', '3D Visualization', 'Academic Research'],
    output:
      'Working marker-based AR prototype and peer-accessible preprint publication on arXiv.',
    image: 'assets/projects/publikasi.png',
    links: [
      { label: 'Read Publication on arXiv ↗', url: 'https://arxiv.org/abs/2512.17895' }
    ]
  }
};

const projectModal = document.querySelector('#project-modal');
const modalProjectTitle = document.querySelector('#modal-project-title');
const modalProjectCategory = document.querySelector('#modal-project-category');
const modalProjectBody = document.querySelector('#modal-project-body');
const closeProjectModalBtn = document.querySelector('#close-project-modal');

function openProjectModal(projectKey) {
  const data = projectDetails[projectKey];
  if (!data || !projectModal) return;

  modalProjectCategory.textContent = data.category;
  modalProjectTitle.textContent = data.title;

  const mediaHtml = data.image
    ? `<div class="case-section case-media"><img src="${data.image}" alt="${data.title}" /></div>`
    : `<div class="case-section"><div class="screenshot-placeholder"><strong>Visual Preview</strong>${data.screenshotNote}</div></div>`;

  const contributionsHtml = data.contribution
    .map((item) => `<li>${item}</li>`)
    .join('');

  const techHtml = data.tech
    .map((item) => `<span>${item}</span>`)
    .join('');

  const linksHtml = data.links
    .map(
      (link) =>
        `<a href="${link.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${link.label}</a>`
    )
    .join('');

  modalProjectBody.innerHTML = `
    ${mediaHtml}
    <div class="case-section">
      <h4>Overview</h4>
      <p>${data.overview}</p>
    </div>
    <div class="case-grid-2">
      <div class="case-box">
        <h4>Problem Statement</h4>
        <p>${data.problem}</p>
      </div>
      <div class="case-box">
        <h4>Objective</h4>
        <p>${data.objective}</p>
      </div>
    </div>
    <div class="case-section">
      <h4>My Contribution &amp; Technical Implementation</h4>
      <ul>${contributionsHtml}</ul>
    </div>
    <div class="case-section">
      <h4>Output &amp; Deliverable</h4>
      <p>${data.output}</p>
    </div>
    <div class="case-section">
      <h4>Technologies Used</h4>
      <div class="tags">${techHtml}</div>
    </div>
    <div class="modal-footer-links">
      ${linksHtml}
      <a href="#contact" class="btn btn-secondary modal-contact-jump">Ask About This Project</a>
    </div>
  `;

  projectModal.classList.add('open');
  projectModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  modalProjectBody.querySelector('.modal-contact-jump')?.addEventListener('click', () => {
    closeAllModals();
  });
}

document.querySelectorAll('.open-project-modal').forEach((btn) => {
  btn.addEventListener('click', () => {
    openProjectModal(btn.dataset.project);
  });
});

// =========================================
// CERTIFICATE PREVIEW MODAL
// =========================================
const certModal = document.querySelector('#cert-modal');
const modalCertTitle = document.querySelector('#modal-cert-title');
const modalCertOrg = document.querySelector('#modal-cert-org');
const modalCertImg = document.querySelector('#modal-cert-img');
const closeCertModalBtn = document.querySelector('#close-cert-modal');

document.querySelectorAll('.certificate-card').forEach((card) => {
  const triggerPreview = () => {
    if (!certModal) return;
    modalCertTitle.textContent = card.dataset.certTitle || 'Certificate';
    modalCertOrg.textContent = card.dataset.certOrg || '';
    modalCertImg.src = card.dataset.certImg || '';
    modalCertImg.alt = card.dataset.certTitle || 'Certificate Preview';

    certModal.classList.add('open');
    certModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  card.querySelector('.certificate-image')?.addEventListener('click', triggerPreview);
  card.querySelector('.cert-preview-btn')?.addEventListener('click', triggerPreview);
});

function closeAllModals() {
  [projectModal, certModal].forEach((modal) => {
    if (modal) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }
  });
  document.body.style.overflow = '';
}

closeProjectModalBtn?.addEventListener('click', closeAllModals);
closeCertModalBtn?.addEventListener('click', closeAllModals);

[projectModal, certModal].forEach((modal) => {
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeAllModals();
    }
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeAllModals();
  }
});