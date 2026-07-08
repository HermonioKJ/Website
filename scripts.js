import { CreateStatCard } from './components.js';

//change background on hover
const Roles = {
  developer: { 
    PrimColor: "#0369A1", SecColor: "#E0F2FE", ThrdColor: "#B8D7FF",
    stats: [
      { number: "10+", label: "Projects Built" },
      { number: "3+", label: "Databases Developed" },
      { number: "500+", label: "Real-time IoT Users" },
      { number: "1.5k+", label: "Land Records Managed" },
      { number: "300+", label: "Procurement Docs Tracked" },
      { number: "3", label: "Websites Deployed" },
    ]
  },
  designer: { 
    PrimColor: "#BD364E", SecColor: "#FDF2F8", ThrdColor: "#FFBEE1",
    stats: [
      { number: "100+", label: "Graphics Created" },
      { number: "3", label: "Figma Sites Launched" },
      { number: "5+", label: "Events Produced" },
      { number: "500+", label: "Avg Live Viewers" },
      { number: "100%", label: "On Site Delivery" },
      { number: "3+", label: "National Events Conducted" },
    ]
  },
  "data-analyst": { 
    PrimColor: "#694BA4", SecColor: "#EEF2FF", ThrdColor: "#BCC7EA",
    stats: [
      { number: "30K+", label: "Records Centralized" },
      { number: "94%", label: "Faster Processing" },
      { number: "100+", label: "Reports Delivered" },
      { number: "6", label: "Hackathons Competed" },
      { number: "Top 6", label: "Nationwide Ranking" },
      { number: "95%+", label: "ML Model Accuracy" },
    ]
  }
};

let activeRole = null; //null state

function RenderRoleStat(ActiveRole) {
  const statsGrid = document.querySelector('.stats-grid');
  statsGrid.innerHTML = Roles[ActiveRole]?.stats.map(stat => CreateStatCard(stat.number, stat.label)).join('') || '';
}

const buttons = document.querySelectorAll('.heroButtons button'); // remove herocircle
const heroGradient = document.querySelector('.heroGradient');
const herocircle = document.querySelector('.herocircle');
const aboutme = document.querySelector('.aboutme');
const h1 = document.querySelector('h1, .heroGradient h1');
    
function ApplyRoleColors(role) {
    document.documentElement.style.setProperty('--PrimColor', role.PrimColor);
    document.documentElement.style.setProperty('--SecColor', role.SecColor);
    document.documentElement.style.setProperty('--ThrdColor', role.ThrdColor);
    heroGradient.classList.add('hovered');
    herocircle.classList.add('hovered');
    aboutme.classList.add('hovered');
    h1.style.color = role.PrimColor;
}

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
    })
  })


