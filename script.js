document.addEventListener("DOMContentLoaded", function () {

    // ---------- Floating Call Button Modal ----------
    const callBtn = document.getElementById("callBtn");
    const modal = document.getElementById("callModal");
    const closeBtn = document.getElementById("closeBtn");

    if (callBtn && modal && closeBtn) {

        callBtn.addEventListener("click", function () {
            modal.classList.add("active");
        });

        closeBtn.addEventListener("click", function () {
            modal.classList.remove("active");
        });

        window.addEventListener("click", function (e) {
            if (e.target === modal) {
                modal.classList.remove("active");
            }
        });
    }

    // ---------- Popup Request Call Form ----------
    const popupForm = document.getElementById("callForm");

    if (popupForm) {
        popupForm.addEventListener("submit", function (e) {

            e.preventDefault();

            alert("Thank you! We will contact you shortly.");

            popupForm.reset();

        });
    }

    // ---------- Contact Page Request Call Form ----------
    const contactForm = document.getElementById("requestCallForm");
    const successMessage = document.getElementById("successMessage");

    if (contactForm && successMessage) {

        contactForm.addEventListener("submit", function (e) {

            e.preventDefault();

            successMessage.style.display = "block";

            contactForm.reset();

        });
    }

});