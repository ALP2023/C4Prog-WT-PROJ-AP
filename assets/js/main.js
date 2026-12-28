document.addEventListener("DOMContentLoaded", function() {

    // Show More / Show Less for all sections (0-7)

    for (let i = 0; i <= 7; i++) {

        const suffix = i === 0 ? "" : i;

        const button = document.getElementById("showMoreButton" + suffix);
        const content = document.getElementById("showMoreContent" + suffix);

        if (button && content) {

            // Hide content initially
            content.style.display = "none";

            // Toggle content when button is clicked
            button.addEventListener("click", function() {

                if (content.style.display === "none") {

                    content.style.display = "block";
                    button.textContent = "Show Less";

                } else {

                    content.style.display = "none";
                    button.textContent = "Show More";

                }

            });

        }

    }

});
