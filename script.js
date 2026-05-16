const menu = document.querySelector('#mobile_menu')
const menuLinks = document.querySelector('.navbar_menu')

menu.addEventListener('click', function() {
    menu.classList.toggle('is-active');
    menuLinks.classList.toggle('active');
})

const members = document.querySelectorAll(".each_mem");
const modal = document.getElementById("memID");
const ans = document.getElementById("idAns");
const img = document.getElementById("idImage");
const close = document.querySelector(".close_id");

const stage = document.getElementById("stage");
const birth = document.getElementById("birth");
const bday = document.getElementById("bday");
const emoji = document.getElementById("emoji");

members.forEach(mem => {
    mem.addEventListener("click", () => {
        stage.textContent = mem.dataset.stage;
        birth.textContent = mem.dataset.birth;
        bday.textContent = mem.dataset.bday;
        emoji.textContent = mem.dataset.emoji;

        img.src = mem.dataset.img;
        modal.classList.add("active");
    });
});

close.onclick = () => {
    modal.classList.remove("active");
};

modal.onclick = e => {
    if (e.target === modal) modal.classList.remove("active");
    };

const tracks = document.querySelectorAll('.track_name');
const indicator = document.querySelector('.track_selected');

tracks.forEach(track => {
    track.addEventListener("click", () => {
        tracks.forEach(t => t.classList.remove("active"));
        
        track.classList.add("active");

        const trackRect = track.getBoundingClientRect();
        const containerRect = track.parentElement.getBoundingClientRect();

        const offsetX = trackRect.left - containerRect.left;

        indicator.classList.add("active");

        indicator.style.transform = `translateX(${offsetX}px)`;
        indicator.style.width = `${trackRect.width}px`;
        
        const trackId = track.dataset.track;
        const iframe = document.querySelector('.track_embed');
        const vinyl = document.querySelector('.vinyl_play')
        const cover = document.querySelector('.embed_cover');

        cover.classList.add("active");
        iframe.src = `https://open.spotify.com/embed/track/${trackId}`;

        vinyl.classList.remove("spinning");

        iframe.addEventListener("load", () => {
            vinyl.classList.add("spinning");
        });
    });
});

const video = document.getElementById("camera");
const captureBtn = document.getElementById("capture_btn");
const carousel = document.getElementById("carouselExampleAutoplaying");
const carouselInner = carousel.querySelector(".carousel-inner");
const flash = document.querySelector(".flash");
const shutterSound = document.getElementById("shutterSound");

navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => video.srcObject = stream)

    .catch(err => console.error(err));

    captureBtn.addEventListener("click", () => {

        flash.classList.add("active");

        setTimeout(() => {
            flash.classList.remove("active");
        }, 300);

        shutterSound.currentTime = 0;
        shutterSound.play().catch(() => {});

        const canvas = document.createElement("canvas");
        canvas.width = 550;
        canvas.height = 400;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0, 550, 400);

        const imgSrc = canvas.toDataURL("image/png");

        carouselInner.querySelectorAll(".carousel-item")
            .forEach(item => item.classList.remove("active"));
        const newItem = document.createElement("div");
        newItem.classList.add("carousel-item","active");

        newItem.innerHTML = `
            <img src="${imgSrc}" class="d-block w-100">
            `;

            carouselInner.appendChild(newItem);

            const bsCarousel = bootstrap.Carousel.getInstance(carousel) ||
            new bootstrap.Carousel(carousel);

            bsCarousel.to(carouselInner.children.length - 1);
    })

const twtDirectory = document.querySelector('.twt_directory');
const heart = document.querySelectorAll('.heart');

twtDirectory.addEventListener('hover', function() {
    heart.classList.add("active");
})
