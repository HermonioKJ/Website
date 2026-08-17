import { CreateAwardsCard , CreateGallery, CreateStatCard, CreateWorkCard, CreateWorkModal, CreateEXPCard } from './components.js';
import Data from './data.js';
const { Roles, works, pictures, Awards, EXP } = Data;

//reload into the top
if (window.location.hash) {
  history.replaceState(null, '', window.location.pathname + window.location.search);
}

const lightbox = GLightbox({
  touchNavigation: true,
  loop: true,
  autoplayVideos: false,
  slideEffect: 'slide',      // smooth left/right transition between images
  moreText: 'See more',
  closeButton: true,
  zoomable: true,             // pinch/scroll zoom on the enlarged image
  draggable: true,            // swipe/drag to move between slides
});

function InitGallerySwiper() {
  new Swiper('.gallerySwiper', {
    direction: 'horizontal',
    loop: true,
    centeredSlides: true,
    slidesPerView: 1.25,
    spaceBetween: 50,
    pagination: { el: '.gallerySwiper .swiper-pagination', clickable: true },
    navigation: {
      nextEl: '.gallerySwiper .swiper-button-next',
      prevEl: '.gallerySwiper .swiper-button-prev',
    },
  });
}

//role buttons
let activeRole = null; //null state

//placeholder default on basic load
RenderRoleStat('Default');

const buttons = document.querySelectorAll('.heroButtons button'); // remove herocircle
const heroGradient = document.querySelector('.heroGradient');
const herocircle = document.querySelector('.herocircle');
const aboutme = document.querySelector('.aboutme');
const h1 = document.querySelector('h1, .heroGradient h1');
  

//function to apply respective colors based on active role
function ApplyRoleColors(role) {
    document.documentElement.style.setProperty('--PrimColor', role.PrimColor);
    document.documentElement.style.setProperty('--SecColor', role.SecColor);
    document.documentElement.style.setProperty('--ThrdColor', role.ThrdColor);
    heroGradient.classList.add('hovered');
    herocircle.classList.add('hovered');
    aboutme.classList.add('hovered');
    h1.style.color = role.PrimColor;
}

function ResetRoleColors(){
 heroGradient.classList.remove('hovered');
    herocircle.classList.remove('hovered');
    aboutme.classList.remove('hovered');
    h1.style.color = '';
    RenderRoleStat('Default');
    document.documentElement.style.setProperty('--ThrdColor', "#6C81D1");
    document.documentElement.style.setProperty('--SecColor', "#FFFFFF");
}

//create stat cards for selected role
function RenderRoleStat(ActiveRole) {
  const statsGrid = document.querySelector('.stats-grid');
  statsGrid.innerHTML = Roles[ActiveRole]?.stats.map(stat => CreateStatCard(stat.number, stat.label)).join('') || '';
}


//make a button for each role
buttons.forEach(btn => {

  //when hovering mouse; change background
  btn.addEventListener('mouseenter', () => {
    const role = Roles[btn.dataset.role];

    heroGradient.classList.remove('hovered');
    herocircle.classList.remove('hovered');
    aboutme.classList.remove('hovered');

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        ApplyRoleColors(role);
        RenderRoleStat(btn.dataset.role);
        });
      })
    });

  //when not hovering return to normal css
  btn.addEventListener('mouseleave', () => {
    if (activeRole){
      ApplyRoleColors(activeRole);

    }
    else{
      ResetRoleColors();
    }
    });

  //when clicked, change the background and keep it that way.
  btn.addEventListener('click', () => {
    const role = Roles[btn.dataset.role];
      if (activeRole === role) {
        activeRole = null;
        RenderWorks(null);
        ResetRoleColors();
      }else {
    ApplyRoleColors(role);
        activeRole = role;
        RenderRoleStat(btn.dataset.role);
        RenderWorks(btn.dataset.role);
      }
    })
  })

function RenderWorks(activerole) {
  const portfolioGrid = document.querySelector('.portfolio-grid');

  if (activerole === 'designer') {
    portfolioGrid.innerHTML = CreateGallery(pictures);
    InitGallerySwiper();
    lightbox.reload();
    return;
  }

  if (activerole === null) {
    portfolioGrid.innerHTML = works
      .map(work => CreateWorkCard(work.title, work.picture[0], work.tags.join(', '), work.desc, work.technologies, work.features, work.ID, work.link))
      .join('') + CreateGallery(pictures);
    InitGallerySwiper();
    lightbox.reload();
    return;
  }

  portfolioGrid.innerHTML = works
    .filter(work => work.tags.includes(activerole))
    .map(work => CreateWorkCard(work.title, work.picture[0], work.tags.join(', '), work.desc, work.technologies, work.features, work.ID, work.link))
    .join('');
}

RenderWorks(null);

//Render Awards
function RenderAwards(awards) {
  const awardsGrid = document.querySelector('.awards-grid');
  awardsGrid.innerHTML = awards.map(award => CreateAwardsCard(
    award.logo, award.url, award.title, award.image, award.desc, award.body
  )).join('');
}

RenderAwards(Awards);

//animate elements
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    } else {
      entry.target.classList.remove('animate'); 
    }
  });
}, { threshold: 0.01 });

//select elements to be animated
document.querySelectorAll('.awardsBox, .portfolio-grid, .stats-grid, a,  h1, h2, h3, .portfolioIMG ').forEach(el => {
  observer.observe(el);
});

const modal = document.querySelector('#workModal');
const modalBody = document.querySelector('#modalBody');

function OpenWorkModal(work) {
  modalBody.innerHTML = CreateWorkModal(work);
  modal.classList.add('active');

  new Swiper('.modalSwiper', {
    loop: work.picture.length > 1,
    pagination: { el: '.modalSwiper .swiper-pagination', clickable: true },
    navigation: {
      nextEl: '.modalSwiper .swiper-button-next',
      prevEl: '.modalSwiper .swiper-button-prev',
    },
    centeredSlides: true,
    slidesPerView: 1.5,
    spaceBetween: 25,
  });

  lightbox.reload();
}

document.querySelector('#closeModal').addEventListener('click', () => {
  modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('active');
});

//eventlistener for modal
document.querySelector('.portfolio-grid').addEventListener('click', (e) => {
  const box = e.target.closest('.portfolioBox');
  if (box) {
    const id = parseInt(box.dataset.id);
    const work = works.find(w => w.ID === id);
    if (work) OpenWorkModal(work);
  }
});

const toTopBtn = document.querySelector('#toTopBtn');

toTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  activeRole = null;
  ResetRoleColors();
  RenderWorks(null);
});

const visibleSections = new Set();

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      visibleSections.add(entry.target);
    } else {
      visibleSections.delete(entry.target);
    }
  });

  if (visibleSections.size > 0) {
    toTopBtn.classList.add('hiddenBtn');
  } else {
    toTopBtn.classList.remove('hiddenBtn');
  }
}, { threshold: 0.2 });

statsObserver.observe(document.querySelector('.hero'));
statsObserver.observe(document.querySelector('#statsSection'));

//ExperienceCard
const EXPGrid = document.querySelector('#Work-Grid');
EXPGrid.innerHTML = EXP.map(exp => CreateEXPCard(exp)).join('');