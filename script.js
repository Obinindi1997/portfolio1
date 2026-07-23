const EXPERIENCES = [
  {company:"Intelliod Pvt. Ltd.",role:"Senior Software Engineer — Frontend Developer",duration:"Dec 2025 — Present",location:"Visakhapatnam",summary:"Own end-to-end frontend for Miftah, OyeCareer, and Hospyra — scalable, responsive, user-centric React products. Drive technical decisions, client conversations, and cross-functional delivery.",highlights:["Owned end-to-end frontend development of Miftah, OyeCareer, and Hospyra using React, TypeScript, and Tailwind CSS.","Designed a reusable component library that reduced frontend development effort by 40% across three enterprise products.","Improved Lighthouse performance score from 72 to 95 and cut initial page load time by 45%.","Owned QA activities, defect tracking, and release validation to ensure high-quality delivery.","Mentored junior developers, defined coding standards, and set up Vite-based build pipelines.","Integrated REST APIs and implemented secure authentication & authorization flows."],tech:["React","TypeScript","Tailwind CSS","Vite","REST APIs","Agile"]},
  {company:"Capgemini Pvt Ltd",role:"Senior Analyst — Front-End Developer",duration:"Jun 2021 — May 2024",location:"Bengaluru",summary:"Built UIs for enterprise automation projects inside the Cognitive & Robotics division (BiB — Bot in a Box). Focused on responsive, maintainable, accessible web apps within Agile teams.",highlights:["Developed responsive, reusable frontend components with HTML5, CSS3, JavaScript (ES6), Tailwind CSS, and Bootstrap.","Converted UI/UX wireframes into responsive, user-friendly interfaces across devices and browsers.","Performed unit testing to validate functionality and reduce production issues.","Prepared end-to-end documentation: requirements, technical design, test cases, deployment guides, release notes.","Managed deployments to client environments and provided post-deployment support."],tech:["JavaScript","HTML5","CSS3","Tailwind CSS","Bootstrap","Agile"]},
  {company:"Tech Mahindra Pvt Ltd",role:"Associate — Customer Support",duration:"Aug 2020 — Feb 2021",location:"Visakhapatnam",summary:"Provided technical and operational support for Amazon's e-commerce customers, ensuring quick resolution and high satisfaction.",highlights:["Handled 40+ customer interactions per day via chat and email.","Maintained a 95%+ CSAT rating through accurate, empathetic, timely communication.","Delivered troubleshooting within defined SLAs and documented recurring issues."],tech:["Customer Support","SLAs","Documentation"]}
];
const SKILLS = [
  {category:"Frontend",items:["React.js","HTML5","CSS3","Tailwind CSS","Responsive Design","Bootstrap"]},
  {category:"Programming Languages",items:["JavaScript (ES6+)","TypeScript"]},
  {category:"APIs & Integration",items:["REST APIs","Authentication","Authorization"]},
  {category:"Build Tools",items:["Vite","Webpack","npm","Yarn"]},
  {category:"Databases",items:["SQL","MySQL"]},
  {category:"Version Control",items:["Git","GitHub"]},
  {category:"Tools & Platforms",items:["ServiceNow","VS Code","Cursor"]},
  {category:"Methodologies",items:["Agile","Scrum","Code Reviews","Mentoring"]}
];
const ACHIEVEMENTS = [
  "Reduced frontend development effort by 40% across three enterprise products at Intelliod by building a reusable component library.",
  "Improved Lighthouse performance score from 72 to 95 at Intelliod, cutting initial page load time by 45%.",
  "Recognized for smooth handling of client interactions and requirement discussions while owning frontend delivery for three products.",
  "Maintained a 95%+ CSAT rating at Tech Mahindra through consistent, timely support.",
  "Contributed to on-time, high-quality feature delivery at Capgemini through close coordination with QA and stakeholders in Agile."
];

const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

document.getElementById('timeline').innerHTML = EXPERIENCES.map(e=>`
  <div class="tl-item reveal">
    <div class="tl-role">${esc(e.role)}</div>
    <div class="tl-meta">${esc(e.company)} · ${esc(e.duration)} · ${esc(e.location)}</div>
    <p class="tl-summary">${esc(e.summary)}</p>
    <ul class="tl-highlights">${e.highlights.map(h=>`<li>${esc(h)}</li>`).join('')}</ul>
    <div class="tags">${e.tech.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
  </div>`).join('');

document.getElementById('skillsGrid').innerHTML = SKILLS.map((s,i)=>`
  <div class="skill-card reveal">
    <div class="skill-num">0${i+1}</div>
    <h3>${esc(s.category)}</h3>
    <div class="skill-tags">${s.items.map(t=>`<span class="skill-tag">${esc(t)}</span>`).join('')}</div>
  </div>`).join('');

document.getElementById('achGrid').innerHTML = ACHIEVEMENTS.map((a,i)=>`
  <div class="ach-card reveal">
    <div class="ach-icon">${i+1}</div>
    <p>${esc(a)}</p>
  </div>`).join('');

document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// Scroll to top
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  toTop.classList.toggle('visible', window.scrollY > 400);
});
toTop.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, {threshold:0.1});
document.querySelectorAll('.reveal, .section').forEach(el => { el.classList.add('reveal'); io.observe(el); });

// Force direct download for Resume
const resumeLink = document.querySelector('a[download]');
if (resumeLink) {
  resumeLink.addEventListener('click', (e) => {
    // If running on a server, force download via Blob
    if (window.location.protocol.startsWith('http')) {
      e.preventDefault();
      fetch(resumeLink.href)
        .then(response => response.blob())
        .then(blob => {
          const blobUrl = URL.createObjectURL(blob);
          const tempLink = document.createElement('a');
          tempLink.href = blobUrl;
          tempLink.download = resumeLink.getAttribute('download') || 'Yaswanth_Obinindi_Resume.pdf';
          document.body.appendChild(tempLink);
          tempLink.click();
          URL.revokeObjectURL(blobUrl);
          tempLink.remove();
        })
        .catch(() => {
          // Fallback if fetch fails
          window.location.href = resumeLink.href;
        });
    }
  });
}