function showMessage() {
    alert("Welcome to My Website!");
}

const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const result = document.getElementById("result");

        result.textContent = "Thank you, " + name + "! Your message has been submitted.";

        form.reset();
    });
}
