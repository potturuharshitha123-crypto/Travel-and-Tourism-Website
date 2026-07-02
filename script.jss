function bookNow() {
    alert("Thank you for choosing us! Our booking service will contact you soon.");
}

document.querySelector("form").addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Your message has been submitted successfully!");

    this.reset();
});