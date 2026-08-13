import { CreateAwardsCard , CreateGallery, CreateImageinGallery, CreateStatCard, CreateWorkCard, CreateWorkModal, CreateEXPCard } from './components.js';
import Data from './data.js';
const { Roles, works, pictures, Awards, EXP } = Data;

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
    RenderRoleStat('Default')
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
      }else {
    ApplyRoleColors(role);
        activeRole = role;
        RenderRoleStat(btn.dataset.role);
        RenderWorks(btn.dataset.role);
      }
    })
  })


//swiper for html gallery
let swiperInstance = null;

function InitSwiper() {
  if (swiperInstance) {
    swiperInstance.destroy(true, true);  // destroy old instance
    swiperInstance = null;
  }
  
  swiperInstance = new Swiper('.swiper', {
    direction: 'horizontal',
    loop: true,
    centeredSlides: true,
    slidesPerView: 1.25,
    spaceBetween: 50,
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    autoplay: {
      delay: 3000,       
      disableOnInteraction: false,  
    },
  });
}

function RenderWorks(activerole) {
  const portfolioGrid = document.querySelector('.portfolio-grid');

  if (activerole === 'designer') {
    portfolioGrid.innerHTML = CreateGallery(pictures);
    InitSwiper();
    return;
  }

  if (activerole === null) {
    portfolioGrid.innerHTML = works
      .map(work => CreateWorkCard(work.title, work.picture[0], work.tags.join(', '), work.desc, work.technologies, work.features, work.ID, work.link))
      .join('') + CreateGallery(pictures);
    InitSwiper();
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
document.querySelectorAll('.awardsBox, .portfolio-grid, .stats-grid, a,  h1, h2, h3, .swiper, .portfolioIMG ').forEach(el => {
  observer.observe(el);
});

const modal = document.querySelector('#workModal');
const modalBody = document.querySelector('#modalBody');

function OpenWorkModal(work) {
  modalBody.innerHTML = CreateWorkModal(work);
  modal.classList.add('active');

//init swiper after modal renders
  new Swiper('.modalSwiper', {
    loop: work.picture.length > 3,
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: {
      nextEl: '',
      prevEl: '',
    },
    centeredSlides: true,
    slidesPerView: 1.5,
    spaceBetween: 25,
    autoplay: {
      delay: 3000,       
      disableOnInteraction: false,  
      },
  });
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

//zooming functionality for the html portfolio gallery
const zoomOverlay = document.querySelector('#zoomOverlay');

let isDragging = false;
let hasDragged = false; 
let startX = 0, startY = 0;
let offsetX = 0, offsetY = 0;

modalBody.addEventListener('click', (e) => {
  const img = e.target.closest('.modalSwiper img');
  if (!img) return;

  offsetX = 0;
  offsetY = 0;
  zoomOverlay.innerHTML = `<img src="${img.src}" class="zoomedImg">`;
  zoomOverlay.classList.add('active');

  const zoomedImg = zoomOverlay.querySelector('.zoomedImg');

  zoomedImg.addEventListener('pointerdown', (e) => {
    isDragging = true;
    hasDragged = false;
    startX = e.clientX - offsetX;
    startY = e.clientY - offsetY;
    zoomedImg.setPointerCapture(e.pointerId);
    zoomedImg.classList.add('dragging');
  });

  zoomedImg.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    hasDragged = true;
    offsetX = e.clientX - startX;
    offsetY = e.clientY - startY;
    zoomedImg.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
  });

  zoomedImg.addEventListener('pointerup', () => {
    isDragging = false;
    zoomedImg.classList.remove('dragging');
  });
});

zoomOverlay.addEventListener('click', (e) => {
  // don't close if the user just finished dragging the image
  if (hasDragged) {
    hasDragged = false;
    return;
  }
  zoomOverlay.classList.remove('active');
  zoomOverlay.innerHTML = '';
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