// Simple form submission success alert
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        const formData = new FormData(form);
        fetch(form.action, {
            method: "POST",
            body: formData,
            headers: { 'Accept': 'application/json' }
        }).then(response => {
            if (response.ok) {
                alert("✅ Your message has been sent successfully!");
                form.reset();
            } else {
                alert("❌ Oops! Something went wrong. Please try again.");
            }
        }).catch(() => {
            alert("⚠️ Network error. Please check your connection.");
        });
    });
});
