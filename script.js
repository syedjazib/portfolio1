// 1. Project Data Array (Add or edit Ali Ahsan's projects here)
const projects = [
    {
        id: 1,
        title: "FinTrack Pro Dashboard",
        category: "web",
        categoryLabel: "Web App",
        image: "https://unsplash.com",
        description: "A real-time personal finance and analytics dashboard featuring interactive charts, expense categorization, and automated monthly savings reports.",
        tags: ["React", "Tailwind CSS", "Chart.js"],
        liveUrl: "#",
        codeUrl: "#"
    },
    {
        id: 2,
        title: "Aura E-Commerce Redesign",
        category: "ui",
        categoryLabel: "UI/UX Design",
        image: "https://unsplash.com",
        description: "Complete user interface and checkout flow redesign for a modern lifestyle brand, increasing mobile conversion rates by 28%.",
        tags: ["Figma", "Prototyping", "Design System"],
        liveUrl: "#",
        codeUrl: "#"
    },
    {
        id: 3,
        title: "SwiftDeliver Rider App",
        category: "mobile",
        categoryLabel: "Mobile App",
        image: "https://unsplash.com",
        description: "Cross-platform mobile application for logistics drivers with live GPS route optimization and instant delivery proof uploads.",
        tags: ["React Native", "Firebase", "Google Maps API"],
        liveUrl: "#",
        codeUrl: "#"
    },
    {
        id: 4,
        title: "TaskFlow Team Workspace",
        category: "web",
        categoryLabel: "Web App",
        image: "https://unsplash.com",
        description: "Collaborative Kanban board and sprint planning tool built for remote engineering teams with real-time WebSocket updates.",
        tags: ["JavaScript", "Node.js", "Tailwind CSS"],
        liveUrl: "#",
        codeUrl: "#"
    },
    {
        id: 5,
        title: "MedCare Patient Portal",
        category: "ui",
        categoryLabel: "UI/UX Design",
        image: "https://unsplash.com",
        description: "Accessible appointment booking and prescription tracking interface designed with high-contrast readability for patients of all ages.",
        tags: ["UI/UX", "Accessibility", "Wireframing"],
        liveUrl: "#",
        codeUrl: "#"
    },
    {
        id: 6,
        title: "FitPulse Workout Tracker",
        category: "mobile",
        categoryLabel: "Mobile App",
        image: "https://unsplash.com",
        description: "Minimalist fitness companion app that tracks daily macros, custom workout routines, and progressive overload metrics.",
        tags: ["Flutter", "Dart", "REST API"],
        liveUrl: "#",
        codeUrl: "#"
    }
];

// DOM Elements
const projectsGrid = document.getElementById("projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("project-modal");
const closeModalBtn = document.getElementById("close-modal");

// 2. Render Projects Function
function renderProjects(filter = "all") {
    projectsGrid.innerHTML = "";

    const filteredProjects = filter === "all" 
        ? projects 
        : projects.filter(project => project.category === filter);

    filteredProjects.forEach(project => {
        const card = document.createElement("div");
        card.className = "project-card bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between cursor-pointer";
        
        card.innerHTML = `
            <div>
                <div class="overflow-hidden h-48">
                    <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover">
                </div>
                <div class="p-6">
                    <span class="text-xs font-semibold uppercase tracking-wider text-indigo-400">${project.categoryLabel}</span>
                    <h3 class="text-xl font-bold text-white mt-1 mb-2">${project.title}</h3>
                    <p class="text-slate-400 text-sm line-clamp-2 mb-4">${project.description}</p>
                </div>
            </div>
            <div class="px-6 pb-6 pt-0 flex flex-wrap gap-2">
                ${project.tags.map(tag => `<span class="text-xs px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800">${tag}</span>`).join("")}
            </div>
        `;

        // Open Modal on Card Click
        card.addEventListener("click", () => openModal(project));
        projectsGrid.appendChild(card);
    });
}

// 3. Filter Button Event Listeners
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        // Remove active class from all
        filterButtons.forEach(b => b.classList.remove("active"));
        // Add active class to clicked
        btn.classList.add("active");
        // Render filtered items
        renderProjects(btn.dataset.filter);
    });
});

// 4. Modal Functions
function openModal(project) {
    document.getElementById("modal-img").src = project.image;
    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-category").textContent = project.categoryLabel;
    document.getElementById("modal-desc").textContent = project.description;
    document.getElementById("modal-live").href = project.liveUrl;
    document.getElementById("modal-code").href = project.codeUrl;

    const tagsContainer = document.getElementById("modal-tags");
    tagsContainer.innerHTML = project.tags
        .map(tag => `<span class="text-xs px-3 py-1 rounded-full bg-slate-800 text-slate-200">${tag}</span>`)
        .join("");

    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function closeModal() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
});

// 5. Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
});

// 6. Contact Form Submission Feedback
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formStatus.classList.remove("hidden");
    contactForm.reset();
    setTimeout(() => formStatus.classList.add("hidden"), 4000);
});

// Initial Render
renderProjects();
