const form = document.getElementById("bookingForm");
const message = document.getElementById("message");
const date = document.getElementById("date");

const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

date.min = `${year}-${month}-${day}`;

form.addEventListener("submit", function (event) {
    event.preventDefault();

    message.textContent =
        "Демонстрационная запись выполнена! " +
        "Реальная заявка не отправлена.";

    form.reset();
});
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

document.querySelectorAll(".gallery-item").forEach(item => {
    item.addEventListener("click", () => {
        const image = item.querySelector("img");

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightbox.showModal();
    });
});

closeLightbox.addEventListener("click", () => {
    lightbox.close();
});

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        lightbox.close();
    }
});
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll(
        ".card, .master, .gallery-item, section h2"
    ).forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });
}
