export function CreateStatCard (number, header) {
    return `
        <div class="Stat">
            <h1>${number}</h1>
            <h2>${header}</h2>
        </div>
    `;
}

export function CreateWorkCard (title, picture, tag, desc, technologies, features, ID, link) {
    return `
    <a href="${link}" style="text-decoration: none; color: inherit;">
    <div class="PortfolioBox">
        <img class="PortfolioIMG" src="${picture}" alt="${title}">
        <div style="display: flex; gap:1vh; flex-direction: column; justify-content: center;">
            <h1> ${title} </h1>
            <h2> ${desc} </h2>
            <h3> Tech used: ${technologies.join(", ")} </h3>
        </div>
    </div>
    </a>
    `
}

export function CreateImageinGallery (url, name) {
    return `
    <div class="swiper-slide">
         <image src="${url}">
    </div>
    `
}

export function CreateGallery(pictures) {
  return `
    <div class="swiper">
      <div class="swiper-wrapper">
        ${pictures.map(img => CreateImageinGallery(img.url, img.name)).join('')}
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
                    <h1 style="font-weight: 700; font-size: 1.5em">${title}</h2> 
                    <h3 style="font-size: 0.75em">${desc}</h3>
                </div>
            </div>
            <h2 style="font-weight: 400; font-size: 1em">${body}</h4>
                <img class="awardsIMG" src=${image}>
        </div>
    </a>
    `
}