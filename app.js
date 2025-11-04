const timingSlider = 5000;
let items = document.querySelectorAll('.intro .slider .list .item');
let lengthItems = items.length - 1;
let active = 0;
function next() {
    active = active + 1 <= lengthItems ? active + 1 : 0;
    reloadSlider();
}
let refreshInterval = setInterval(() => { next() }, timingSlider);
function reloadSlider() {
    let itemActiveOld = document.querySelector('.intro .slider .list .item.active');
    itemActiveOld?.classList.remove('active');
    items[active].classList.add('active');
    // 

    clearInterval(refreshInterval);
    refreshInterval = setInterval(() => { next() }, timingSlider);
}

window.onresize = function (event) {
    reloadSlider();
};



let itemStory = document.querySelectorAll('.story .slider .list .item');
let thumbnails = document.querySelectorAll('.thumbnail .item');

// config param
let countItem = itemStory.length;
let itemActive = 0;
// event next click
function nextStory() {
    itemActive = itemActive + 1;
    if (itemActive >= countItem) {
        itemActive = 0;
    }
    showSlider();
}
// auto run slider
let refreshIntervalStory = setInterval(() => {
    nextStory();
}, 10000)
function showSlider() {
    // remove item active old
    let itemActiveOld = document.querySelector('.story .slider .list .item.active');
    let thumbnailActiveOld = document.querySelector('.thumbnail .item.active');
    itemActiveOld.classList.remove('active');
    thumbnailActiveOld.classList.remove('active');

    // active new item
    itemStory[itemActive].classList.add('active');
    thumbnails[itemActive].classList.add('active');

    // clear auto time run slider
    clearInterval(refreshIntervalStory);
    refreshIntervalStory = setInterval(() => {
        nextStory();
    }, 10000)
}

// click thumbnail
thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', () => {
        itemActive = index;
        showSlider();
    })
})
