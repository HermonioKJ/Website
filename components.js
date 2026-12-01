export function CreateStatCard (number, header) {
    return `
        <div class="Stat">
            <h1>${number}</h1>
            <h2>${header}</h2>
        </div>
    `;
}

export function CreateWorkCard(title, picture, tag, desc, technologies, features, ID, link) {
  return `
    <div class="portfolioBox" data-id="${ID}" style="cursor: pointer;">
      <img class="portfolioIMG" src="${picture}" alt="${title}">
      <div style="display: flex; gap:1vh; flex-direction: column; justify-content: center;">
        <h1>${title}</h1>
        <h2>${desc}</h2>
        <h3>Tech used: ${technologies.join(", ")}</h3>
      </div>
    </div>
  `;
}

// export function CreateImageinGallery (url, name) {
//     return `
//     <div class="swiper-slide">
//          <image src="${url}">
//     </div>
//     `
// }

// export function CreateGallery(pictures) {
//   return `
//     <div class="swiper">
//       <div class="swiper-wrapper">
//         ${pictures.map(img => CreateImageinGallery(img.url, img.name)).join('')}
//       </div>
//       <div class="swiper-pagination"></div>
//       <div class="swiper-button-prev"></div>
//       <div class="swiper-button-next"></div>
//     </div>
//   `;
// }

export function CreateGallery(pictures) {
  return `
    <div class="swiper gallerySwiper">
      <div class="swiper-wrapper">
        ${pictures.map(pic => `
          <div class="swiper-slide">
            <a href="${pic.url}" class="glightbox" data-gallery="designerGallery">
              <img src="${pic.url}" alt="${pic.name}">
            </a>
          </div>
        `).join('')}
      </div>
      <div class="swiper-pagination"></div>
      <div class="swiper-button-prev"></div>
      <div class="swiper-button-next"></div>
    </div>
  `;
}

export function CreateAwardsCard (logo, url, title, image, desc, body){
    return`
    <a style="text-decoration:none" href = ${url}>
        <div class="awardsBox">
            <div class="awardsHeader">
                    <img class="awardsLOGO" src=${logo}>
                <div style="display: flex; flex-direction: column; justify-items: center;">
                    <h1 style="font-weight: 700; font-size: 1.5em; margin-top: 2vh">${title}</h2> 
                    <h3 style="font-size: 0.75em">${desc}</h3>
                </div>
            </div>
            <h2 style="font-weight: 400; font-size: 1em">${body}</h4>
                <img class="awardsIMG" src=${image}>
        </div>
    </a>
    `
}

export function CreateWorkModal(work) {
  return `
    <div class="swiper modalSwiper">
      <div class="swiper-wrapper">
        ${work.picture.map(pic => `
          <div class="swiper-slide">
            <a href="${pic}" class="glightbox" data-gallery="work-${work.ID}">
              <img src="${pic}" alt="${work.title}">
            </a>
          </div>
        `).join('')}
      </div>
      <div class="swiper-pagination"></div>
      <div class="swiper-button-prev"></div>
      <div class="swiper-button-next"></div>
    </div>
    <div class="modalInfo">
      <h1>${work.title}</h1>
      <p>${work.desc}</p>
      <p>Features:</p>
      <ul>${work.features.map(f => `<li>${f}</li>`).join('')}</ul>
      <p><strong>Tech:</strong> ${work.technologies.join(', ')}</p>
      ${work.link ? `
        <a style="display:flex; justify-content:flex-end; text-decoration:none" href="${work.link}" target="_blank">
          <button style="padding:5px 20px; cursor:pointer; border-radius:5px">View Project →</button>
        </a>` : ''}
    </div>
  `;
}


export function CreateEXPCard(exp) {
  return `
    <div class="EXPBox" data-id="${exp.ID}">
      <img class="EXPIMG" src="${exp.picture}" alt="${exp.title}">
      <div style="display: flex; gap: 1vh; flex-direction: column; justify-content: center;">
        <h1>${exp.title}</h1>
        <h2>${exp.address}</h2>
        <ul style="padding-right:1vw; margin-block-start:0; margin-block-end:0;">
          ${exp.desc.map(point => `<li>${point}</li>`).join('')}
        </ul>
        </div>
      </div>
    </div>
  `;
}