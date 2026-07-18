const images = document.querySelectorAll(".gallery .image img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let current = 0;

// Open Lightbox
images.forEach((img, index) => {

    img.addEventListener("click", () => {

        current = index;
        showImage();

        lightbox.style.display = "flex";

    });

});

function showImage() {

    lightboxImg.src = images[current].src;

}

// Close
closeBtn.onclick = () => {

    lightbox.style.display = "none";

};

// Next
nextBtn.onclick = () => {

    current++;

    if (current >= images.length) {

        current = 0;

    }

    showImage();

};

// Previous
prevBtn.onclick = () => {

    current--;

    if (current < 0) {

        current = images.length - 1;

    }

    showImage();

};

// Close on background click
lightbox.onclick = (e) => {

    if (e.target === lightbox) {

        lightbox.style.display = "none";

    }

};


// ===================
// FILTER BUTTONS
// ===================

const filterBtns = document.querySelectorAll(".filter-btn");
const galleryImages = document.querySelectorAll(".gallery .image");

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        document.querySelector(".active").classList.remove("active");

        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        galleryImages.forEach(card => {

            if (filter === "all") {

                card.style.display = "block";

            }

            else if (card.classList.contains(filter)) {

                card.style.display = "block";

            }

            else {

                card.style.display = "none";

            }

        });

    });

});
// Explore Button

document.getElementById("exploreBtn").addEventListener("click",()=>{

document.querySelector(".gallery").scrollIntoView({

behavior:"smooth"

});

});