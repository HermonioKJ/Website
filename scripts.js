import { CreateStatCard } from './components.js';

const statsData = [
  { number: "30K+", label: "Records Managed" },
  { number: "500+", label: "Users Served" },
  { number: "94%", label: "Faster Processing" },
    { number: "30K+", label: "Records Managed" },
  { number: "500+", label: "Users Served" },
  { number: "94%", label: "Faster Processing" },
];

const statsGrid = document.querySelector('.stats-grid');
statsGrid.innerHTML = statsData.map(stat => CreateStatCard(stat.number, stat.label)).join('');

//change background on hover
const Roles = {
  developer: { PrimColor: "#0369A1", SecColor: "#E0F2FE", ThrdColor: "#B8D7FF" },
  designer: { PrimColor: "#BD364E", SecColor: "#FDF2F8", ThrdColor: "#FFBEE1" },
  "data-analyst": { PrimColor: "#694BA4", SecColor: "#EEF2FF", ThrdColor: "#BCC7EA" }
};

const buttons = document.querySelectorAll('.heroButtons button'); // remove herocircle
const heroGradient = document.querySelector('.heroGradient');
const herocircle = document.querySelector('.herocircle');
const aboutme = document.querySelector('.aboutme');
const h1 = document.querySelector('h1, .heroGradient h1');

buttons.forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    const role = Roles[btn.dataset.role];
    // me thinks i can optimize this 
    document.documentElement.style.setProperty('--PrimColor', role.PrimColor);
    document.documentElement.style.setProperty('--SecColor', role.SecColor);
    document.documentElement.style.setProperty('--ThrdColor', role.ThrdColor);
    heroGradient.classList.add('hovered');
    herocircle.classList.add('hovered');
    aboutme.classList.add('hovered');
    h1.style.color = role.PrimColor;
      });

  btn.addEventListener('mouseleave', () => {
    heroGradient.classList.remove('hovered');
    herocircle.classList.remove('hovered');
    aboutme.classList.remove('hovered');
    h1.style.color = '';
  });
})
