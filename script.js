const next = document.getElementById("next");
const prev = document.getElementById("prev");

const slider = document.querySelector(".slider");
const list = document.querySelector(".slider .list");
const thumbnail = document.querySelector(".thumbnail");

next.onclick = function () {
  showSlider("next");
};

prev.onclick = function () {
  showSlider("prev");
};

function showSlider(type) {
  const sliderItems = document.querySelectorAll(".slider .list .item");
  const thumbnailItems = document.querySelectorAll(".thumbnail .item");

  if (type === "next") {
    list.appendChild(sliderItems[0]);

    thumbnail.appendChild(thumbnailItems[0]);

    slider.classList.add("next");
    slider.classList.remove("prev");
  } else {
    list.prepend(sliderItems[sliderItems.length - 1]);

    thumbnail.prepend(thumbnailItems[thumbnailItems.length - 1]);

    slider.classList.add("prev");
    slider.classList.remove("next");
  }
}

let run = setInterval(function () {
  next.click();
}, 4000);
