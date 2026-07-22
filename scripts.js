import { CreateAwardsCard , CreateGallery, CreateImageinGallery, CreateStatCard, CreateWorkCard } from './components.js';
import Data from './data.js';

const { Roles, works, pictures, Awards } = Data;

console.log(Awards)

//role buttons
let activeRole = null; //null state

//create stat cards for selected role
function RenderRoleStat(ActiveRole) {
  const statsGrid = document.querySelector('.stats-grid');
  statsGrid.innerHTML = Roles[ActiveRole]?.stats.map(stat => CreateStatCard(stat.number, stat.label)).join('') || '';
}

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
    heroGradient.classList.remove('hovered');
    herocircle.classList.remove('hovered');
    aboutme.classList.remove('hovered');
    h1.style.color = '';
    }
    });

  //when clicked, change the background and keep it that way.
  btn.addEventListener('click', () => {
    const role = Roles[btn.dataset.role];
    ApplyRoleColors(role);
    activeRole = role;
    RenderRoleStat(btn.dataset.role);
    document.querySelector('#aboutme').scrollIntoView({ behavior: 'smooth' });
    RenderWorks(btn.dataset.role);
    })
  })



let swiperInstance = null;

function InitSwiper() {
  if (swiperInstance) {
    swiperInstance.destroy(true, true);  // destroy old instance
    swiperInstance = null;
  }
  
  swiperInstance = new Swiper('.swiper', {
    direction: 'horizontal',
    loop: false,
    centeredSlides: true,
    slidesPerView: 1.25,
    spaceBetween: 100,
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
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
      .map(work => CreateWorkCard(work.title, work.picture, work.tags.join(', '), work.desc, work.technologies, work.features, work.ID, work.link))
      .join('') + CreateGallery(pictures);
    InitSwiper();
    return;
  }

  portfolioGrid.innerHTML = works
    .filter(work => work.tags.includes(activerole))
    .map(work => CreateWorkCard(work.title, work.picture, work.tags.join(', '), work.desc, work.technologies, work.features, work.ID, work.link))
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
