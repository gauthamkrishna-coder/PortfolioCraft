// =========================================
// PortfolioCraft - templates.js
// =========================================

// Get all template buttons
const templateButtons = document.querySelectorAll(".choose-template");

// Add click event to every button
templateButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Get selected template
        const selectedTemplate = button.dataset.template;

        // Save in localStorage
        localStorage.setItem("selectedTemplate", selectedTemplate);

        // Optional loading effect
        button.disabled = true;
        button.innerHTML = `
            <i class="fas fa-spinner fa-spin"></i>
            Loading...
        `;

        // Open builder page
        setTimeout(() => {

            window.location.href = "builder.html";

        }, 500);

    });

});

// Highlight previously selected template
const currentTemplate = localStorage.getItem("selectedTemplate");

if(currentTemplate){

    document.querySelectorAll(".template-card").forEach(card=>{

        card.classList.remove("selected");

    });

    const activeButton = document.querySelector(
        `[data-template="${currentTemplate}"]`
    );

    if(activeButton){

        activeButton.closest(".template-card")
                    .classList.add("selected");

    }

}