
function preloader() {
    const imagesList = [
       "img/community.jpg",
       "img/window.jpg",
       "img/solargrid.jpg"
    ];
    const images = [];
    for (let i = 0; i < imagesList.length; i++) {
        images[i] = new Image();
        images[i].src = imagesList[i];
    }
    console.log(`Preloaded images:\n\t${images[0].src}\n\t${images[1].src}\n\t${images[2].src}`);
}
window.addEventListener("load", preloader);


const resources = {
    sharing: {
        headingContent: "Community Solar Sharing",
        bodyText: "Community solar allows renters and homeowners who cannot install panels to subscribe to a local solar farm. This reduces monthly utility bills by 10-15% without any upfront equipment costs or property modifications.",
        imgUrl: "img/community.jpg",
        imgAlt: "Solar Panels on a community building"
    },
    grants: {
        headingContent: "Efficiency Grants",
        bodyText: "Middle-income grants bridge the gap for home weatherization. By upgrading insulation and windows first, the total energy load drops, making smaller, more affordable solar systems viable for the average family.",
        imgUrl: "img/window.jpg",
        imgAlt: "Energy-efficient windows"
    },
    microgrids: {
        headingContent: "Neighborhood Microgrids",
        bodyText: "Microgrids keep power local. By connecting several homes to a shared battery storage system, communities can trade energy during peak hours, drastically lowering the cost of peak-demand electricity.",
        imgUrl: "img/solargrid.jpg",
        imgAlt: "Microgrids in residential area"
    }
};


const btns = document.querySelectorAll(".tab-btn");
const container = document.getElementById("display-area");

function handleSelection(event) {
    for (let btn of btns) {
        if (btn.hasAttribute("id")) {
            btn.removeAttribute("id");
        }
    }

    const clickedBtn = event.currentTarget;
    clickedBtn.setAttribute("id", "active-button");

    const index = clickedBtn.getAttribute("data-index");
    let content;

    if (index === "0") {
        content = resources.sharing;
    } else if (index === "1") {
        content = resources.grants;
    } else if (index === "2") {
        content = resources.microgrids;
    }

    container.innerHTML = `
        <img src="${content.imgUrl}" alt="${content.imgAlt}" class="content-img">
        <h2>${content.headingContent}</h2>
        <p>${content.bodyText}</p>
    `;
}

for (let btn of btns) {
    btn.addEventListener("click", handleSelection);
}