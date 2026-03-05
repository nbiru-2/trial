// 1. Your Project Database
// This object holds the details for all your projects. 
// When you build more projects, just add them here!
const projectData = {
    project1: {
        title: "DressZenFinder Web Application",
        tech: "HTML/CSS/JS, Flask, MySQL",
        description: "A full-stack web application designed to simplify outfit planning and generate randomized recommendations. Collaborated within a team using Git and structured workflows. [cite: 37, 38, 39, 40]",
        link: "#" // Add your actual GitHub repo link here!
    },
    project2: {
        title: "Project Management Web App",
        tech: "Software Engineering Lifecycle",
        description: "Developed a web app covering the full software development lifecycle, including requirements analysis, budgeting, implementation, and unit testing. [cite: 41, 42, 43, 44]",
        link: "#"
    },
    project3: {
        title: "UI/UX Book Application",
        tech: "Figma, User Research",
        description: "Conducted competitive analysis and applied structured UI/UX design processes to create low and high-fidelity wireframes and a fully interactive prototype in Figma. [cite: 47, 48, 49]",
        link: "#"
    },
    project4: {
        title: "EA Sports Software Engineering",
        tech: "C++, Data Structures",
        description: "Completed a virtual experience writing a stakeholder-facing feature proposal for College Football, creating class diagrams, and contributing C++ bug fixes. [cite: 52, 53, 54]",
        link: "#"
    }
};

// 2. The Modal Logic
const modal = document.getElementById("project-modal");
const modalBody = document.getElementById("modal-body");

function openModal(projectId) {
    // Fetch the correct project from our database above
    const project = projectData[projectId];
    
    // Inject the HTML directly into the modal
    modalBody.innerHTML = `
        <h2 style="color: var(--pink); margin-top: 0;">${project.title}</h2>
        <p><strong>[Tech Stack]:</strong> ${project.tech}</p>
        <p>${project.description}</p>
        <br>
        <a href="${project.link}" target="_blank" style="color: var(--text); border: 1px solid var(--pink); padding: 5px 10px; text-decoration: none; display: inline-block;">
            > Execute GitHub Repo
        </a>
    `;
    
    // Make the modal visible
    modal.style.display = "block";
}

function closeModal() {
    modal.style.display = "none";
}

// Close the modal if the user clicks anywhere outside of the pop-up box
window.onclick = function(event) {
    if (event.target === modal) {
        closeModal();
    }
}

// 3. Terminal Typing Effect
const textToType = "CS Student & Full-Stack Developer_";
const typingElement = document.querySelector('.typing');
typingElement.innerHTML = ''; // Clear the hardcoded text first
let i = 0;

function typeWriter() {
    if (i < textToType.length) {
        typingElement.innerHTML += textToType.charAt(i);
        i++;
        setTimeout(typeWriter, 50); // Typing speed (50ms)
    }
}

// Trigger the typing effect when the page loads
window.onload = typeWriter;
// --- 3D Hobby Carousel Logic ---
function cycleImages(carousel) {
    // Find all images inside the clicked carousel
    const images = carousel.querySelectorAll('.hobby-img');
    const topImage = images[0];

    // 1. Add the CSS class to make it flip away
    topImage.classList.add('flip-away');

    // 2. Wait exactly 300 milliseconds (for the animation to finish), 
    // then move the top image to the very back of the line!
    setTimeout(() => {
        topImage.classList.remove('flip-away');
        carousel.appendChild(topImage); 
    }, 300); 
}
