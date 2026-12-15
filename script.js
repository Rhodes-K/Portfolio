// Project Data

const projects = [
{
    number: "01",
    title: "Biomimetic Robotic Hand",
    description: "A 14-degree-of-freedom robotic hand with a fully articulating thumb.",
    link: "robotic-hand.html",
    media: [
        {src:"Media/HandAsm.png", alt:"Full hand assembly image", fit:"contain"},
        {src:"Media/FingerProt.png", alt:"Compliant mechanism prototype print for finger mechanism", fit:"contain"}
    ]
},
{
    number: "02",
    title: "Functional Gradient Gyroid",
    description: "MATLAB-generated gyroid structures with customizable gradients.",
    link: "gyroid.html",
    media: [
    ]
},
{
    number: "03",
    title: "Control Moment Gyroscope",
    description: "Designed, manufactured, and tested a miniature differential CMG for heading control of robotic mechanisms.",
    link: "cmg.html",
    media: [
        {src:"Media/0001-0136.webm", alt:"CMG assembly blow up animation", scale:.9, position:"bottom right"}
    ]
},
{
    number: "04",
    title: "Thermoelectric Generator",
    description: "Design and optimization of a thermoelectric generator including thermal analysis and fin design.",
    link: "teg.html",
    media: [
    ]
},
];

// Contact Data

const contacts = [
{
    title: "Email",
    content: "krhodesinmi@gmail.com",
    href: "mailto:krhodesinmi@gmail.com",
    color: "blue"
},
{
    title: "LinkedIn",
    content: "View Profile",
    href: "https://www.linkedin.com/in/kimber-rhodes/",
    color: "green"
},
{
    title: "Resume",
    content: "Download PDF",
    href: "",
    color: "red"
},
{
    title: "Location",
    content: "East Lansing, MI",
    href: null,
    color: "yellow"
}
];

// Generate Project Sections

const container =
    document.getElementById("projects-container");

projects.forEach((project, index) => {

    const mediaHTML =
    project.media.map((media, mediaIndex) => {

        const activeClass = mediaIndex === 0 ? "active" : "";
        const src = media.src;
        const alt = media.alt ?? project.title;
        const scale = media.scale ?? 1;
        const position = media.position ?? "center center";
        const fit = media.fit ?? "cover";

        const mediaStyle = `
            object-position: ${position};
            object-fit: ${fit};
            transform: scale(${scale});
            transform-origin: ${position};
        `;
        
        if (src.endsWith(".webm") || src.endsWith(".mp4")) {

            return `
                <video
                    class="project-bg ${activeClass}"
                    autoplay
                    muted
                    playsinline
                    preload="auto"
                    aria-label="${alt}"
                    style="${mediaStyle}">
                    <source src="${src}" type="video/webm">
                </video>
            `;
        }

        return `
            <img
                src="${src}"
                alt="${alt}"
                class="project-bg ${activeClass}"
                style="${mediaStyle}">
        `;
    }).join("");
    
    container.innerHTML += `
        <section
            id="project${index + 1}"
            class="project project-${index + 1}">

            <div class="project-number">
                ${project.number}
            </div>

            <div class="project-media">

                ${mediaHTML}

                <button class="carousel-btn prev" aria-label="Previous image">
                    ❮
                </button>

                <button class="carousel-btn next" aria-label="Next image">
                    ❯
                </button>

            </div>

            <div class="project-content">

                <h2 class="project-title">
                    ${project.title}
                </h2>

                <p class="project-description">
                    ${project.description}
                </p>

                <a
                    href="${project.link}"
                    class="case-study-btn">
                    Technical Details
                </a>

            </div>

        </section>
    `;
});

// Generate Contact Columns

const contactSection =
    document.getElementById("contact");

contacts.forEach(contact => {

    contactSection.innerHTML += `

        <div
            class="contact-column"
            style="--accent: var(--${contact.color});">

            <h3>
                ${contact.title}
            </h3>

            ${
                contact.href
                ? `<a href="${contact.href}"
                      target="_blank">
                      ${contact.content}
                   </a>`
                : `<p>${contact.content}</p>`
            }

        </div>

    `;
});

// Carousel

const projectSections = document.querySelectorAll(".project");

projectSections.forEach(project => {

    const media = project.querySelectorAll(".project-bg");
    const nextBtn = project.querySelector(".next");
    const prevBtn = project.querySelector(".prev");

if (media.length <= 1) {
    nextBtn.style.display = "none";
    prevBtn.style.display = "none";
    return;
}

    let current = 0;
    let autoScroll;

function clearAutoScroll() {
    clearTimeout(autoScroll);
}
    
function showSlide(index) {

    clearAutoScroll();

    current = (index + media.length) % media.length;

    media.forEach(item => {

        item.classList.remove("active");

        if (item.tagName === "VIDEO") {
            item.pause();
        }

    });

    const activeMedia = media[current];

    activeMedia.classList.add("active");

    // VIDEO
    if (activeMedia.tagName === "VIDEO") {

        activeMedia.currentTime = 0;

        activeMedia.play().catch(error => {
            console.log("Video playback error:", error);
        });

    }

     // IMAGE
    else if (media.length > 1) {

        autoScroll = setTimeout(() => {

            showSlide(current + 1);

        }, 5000);

    }

}

// Next arrow
nextBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    showSlide(current + 1);
});

// Previous arrow
prevBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    showSlide(current - 1);
});
    
    // Video completion
    media.forEach(item => {

        if (item.tagName !== "VIDEO") return;

        item.addEventListener("ended", () => {

            if (!item.classList.contains("active")) return;

            clearAutoScroll();

            autoScroll = setTimeout(() => {

                if (media.length > 1) {

                    showSlide(current + 1);

                } else {

                    // Restart single video after 3 seconds
                    item.currentTime = 0;

                    item.play().catch(error => {
                        console.log("Video playback error:", error);
                    });

                }

            }, 3000);

        });

    });

    // Initialize carousel
    showSlide(0);

});
