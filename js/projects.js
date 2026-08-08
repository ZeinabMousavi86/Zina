const projects = [

    {
        title: "Sahara",
        image: "assets/images/project/1.jpg"
    },

    {
        title: "Food Mood",
        image: "assets/images/project/2.jpg"
    },

    {
        title: "Asadi Academy",
        image: "assets/images/project/3.jpg"
    },

    {
        title: "Mobimix",
        image: "assets/images/project/4.jpg"
    }

];

const wrapper = document.getElementById("projects-wrapper");

function renderProjects() {

    wrapper.innerHTML = "";

    projects.forEach(project => {

        wrapper.innerHTML += `

        <div
            class="snap-center shrink-0 w-[calc(100%_-_16px)] md:w-[calc(50%_-_12px)] lg:w-[calc(33.333%_-_16px)]">

            <div
                class="group/card group-hover/card:opacity-100 relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 group">

                <img
                    src="${project.image}"
                    alt="${project.title}"
                    class="w-full h-auto object-cover transition-transform duration-500 group-hover/card:scale-105">

                <div
                    class="absolute inset-0 flex items-center justify-center
                    bg-black/60 opacity-0 transition-opacity duration-500
                    group-hover:opacity-100">

                    <h3
                        class="text-3xl font-bold text-white
                        translate-y-5 transition-transform duration-500
                        group-hover/card:translate-y-0">

                        ${project.title}

                    </h3>

                </div>

            </div>

        </div>

        `;

    });

}


renderProjects();

const nextProject = document.getElementById("nextProject");
const prevProject = document.getElementById("prevProject");

nextProject.onclick = () => {

    wrapper.scrollBy({

        left: wrapper.clientWidth,

        behavior: "smooth"

    });

};

prevProject.onclick = () => {

    wrapper.scrollBy({

        left: -wrapper.clientWidth,

        behavior: "smooth"

    });

};