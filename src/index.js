import './styles.css';

import { initPagination } from './pagination.js';

const apiUrl = 'https://test.smarto.agency/smarto_complexes_list.json';

initPagination(apiUrl, '.projects-container', '#pagination', 3);


import Swiper from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Navigation, Pagination, Autoplay } from 'swiper/modules';


import pin from './images/pin.svg';
import photo1 from './images/image1.svg';

import downArrow from './images/Arrow filtering down.svg';

import insta from './images/inst.svg';
import youTube from './images/you.svg';
import faceBook from './images/fb.svg';
import tikTok from './images/tik.svg';

import circleBack from './images/circle1.png';
import circleFront from './images/circle2.png';

import slideOne from './images/slide1.jpg';
import slideTwo from './images/slide2.jpg';
import slideThree from './images/slide3.jpg';

const arrowImg = document.querySelector('.down-arrow');
arrowImg.src = downArrow;

const instagram = document.querySelector('.insta');
instagram.src = insta;

const youtube = document.querySelector('.youtube');
youtube.src = youTube;

const facebook = document.querySelector('.facebook');
facebook.src = faceBook;

const tiktok = document.querySelector('.tik-tok');
tiktok.src = tikTok;

const circleback = document.querySelector('.circle-back');
circleback.src = circleBack;

const circlefront = document.querySelector('.circle-front');
circlefront.src = circleFront;

const firstSlide = document.querySelector('.slide-one');
firstSlide.src = slideOne;

const secondSlide = document.querySelector('.slide-two');
secondSlide.src = slideTwo;

const thirdSlide = document.querySelector('.slide-three');
thirdSlide.src = slideThree;

const wrappers = document.querySelectorAll('.project-wrapper');

wrappers.forEach((wrapper, i) => {
    const pinImg = wrapper.querySelector('.pin');
    if (pinImg) pinImg.src = pin;

    const projectPhoto = wrapper.querySelector('.project-photo');
    if (projectPhoto && i === 0) projectPhoto.src = photo1;
});

function drawTorn(canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(0, canvas.height / 2);

    const step = 10;
    for (let x = 0; x <= canvas.width; x += step) {
        const y = canvas.height / 2 + (Math.random() * canvas.height / 2 - canvas.height / 4);
        ctx.lineTo(x, y);
    }

    ctx.stroke();
}

document.querySelectorAll('.torn-bottom').forEach(canvas => {
    drawTorn(canvas);
    window.addEventListener('resize', () => drawTorn(canvas));
});

const swiper = new Swiper('.swiper', {
    modules: [Navigation, Pagination, Autoplay],
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    effect: 'slide',
    speed: 600,
});

