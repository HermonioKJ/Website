export function CreateStatCard (number, header) {
    return `
        <div class="Stat">
            <h1>${number}</h1>
            <h2>${header}</h2>
        </div>
    `;
}

export function CreateWorkCard (title, picture, tag, desc) {
    return `
    <div class="PortfolioBox">
        <h1> ${title} </h1>
        <h2> ${title} </h2>
    </div>
    `
}