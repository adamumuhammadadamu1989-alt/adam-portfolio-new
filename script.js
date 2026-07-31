(function () {
    emailjs.init({
        publicKey: "73lH7dkAqQ6oiVgNY",
    });
})();

document
    .getElementById("contact-form")
    .addEventListener("submit", function (event) {
        event.preventDefault();

        emailjs.sendForm(
            "service_kunb3so",
            "template_nmu4i7e",
            this
        )
        .then(
            function () {
                alert("Message sent successfully!");
                document.getElementById("contact-form").reset();
            },
            function (error) {
                alert("Failed to send message. Please try again.");
                console.log("FAILED...", error);
            }
        );
    });