import './bootstrap';



// ===================== IMPORTS =====================
import $ from 'jquery';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Splide from '@splidejs/splide';
import tippy from 'tippy.js';
import 'tippy.js/dist/tippy.css';
import Inputmask from "inputmask";
// import barba from '@barba/core';
gsap.registerPlugin(ScrollTrigger);
var selector = document.querySelector("input[type=tel]");

var im = new Inputmask("+9 (999) 999-9999");
im.mask(selector);
// ===================== SHUFFLE LETTERS =====================
function shuffleLetters(element, finalText) {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let iterations = 0;
  const duration = 10;

  const interval = setInterval(() => {
    element.textContent = finalText
      .split('')
      .map((char, index) => {
        if (index < iterations) {
          return finalText[index];
        }
        return letters[Math.floor(Math.random() * letters.length)];
      })
      .join('');

    if (iterations >= finalText.length) {
      clearInterval(interval);
    }

    iterations += 1 / 3;
  }, 50);
}
if (document.querySelector('.about')) {
  const spans = document.querySelectorAll('.about-attr .item span');

  spans.forEach((span, index) => {
    // Сохраняем оригинальный текст
    const originalText = span.textContent;

    // Очищаем span
    span.textContent = '';

    setTimeout(() => {
      shuffleLetters(span, originalText);
    }, index * 300);
  });
}

// ===================== LENIS =====================
const lenis = new Lenis({ autoRaf: false, lerp: 0.1, smoothTouch: false });
const MenuLenis = new Lenis({
  autoRaf: false,
  lerp: 0.1,
  smoothTouch: false,
  wrapper: document.querySelector('.header__menu'),
});

function raf(time) {
  lenis.raf(time);
  if (document.querySelector('.header__menu.opened')) MenuLenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// ===================== HEADER BACK ON SCROLL =====================
let lastScrollTop = 0;
let isScrollingDown = false;
const scrollThreshold = 5;
const activationThreshold = 50;

lenis.on('scroll', ({ scroll }) => {
  ScrollTrigger.update();
  const header = document.querySelector('.header');
  if (Math.abs(scroll - lastScrollTop) > scrollThreshold) {
    isScrollingDown = scroll > lastScrollTop;
    lastScrollTop = scroll;
  }
  if (isScrollingDown && scroll > activationThreshold) header.classList.add('back');
  else header.classList.remove('back');
});

// ===================== SPLIDE =====================
document.addEventListener('DOMContentLoaded', () => {
  const celeb = document.querySelector('.celebrities-splide');
  if (celeb) new Splide(celeb, { type: 'loop', perMove: 1, pagination: false, arrows: false, autoplay: true, interval: 3000 }).mount();

  const team = document.querySelector('.team-splide');
  if (team) new Splide(team, { type: 'loop', perPage: 4, perMove: 1, pagination: false, gap: '50px', breakpoints: { 1024: { gap: '26rem' }, 620: { gap: '24rem', perPage: 2 } } }).mount();

  const offers = document.querySelector('.offers__splide');
  if (offers) new Splide(offers, { type: 'loop', perPage: 2, perMove: 1, autoplay: true, interval: 5000, pagination: false, arrows: false }).mount();
});

// ===================== GSAP TRANSFORM ITEMS =====================
const AnimItems = gsap.utils.toArray('.transform-item');
AnimItems.forEach(item => {
  const media = item.querySelector('img, video');
  if (!media) return;
  gsap.to(media, { yPercent: 10, duration: 1, ease: 'expo.InOut', scrollTrigger: { trigger: item, start: 'top bottom', end: '+=200%', scrub: true } });
});


// ===================== HEADER MENU =====================
$('.header-menu-open').on('click', function () {
  const menu = $('.header__menu');
  const isOpening = !menu.hasClass('opened');
  menu.toggleClass('opened');
  $(this).toggleClass('opened');
  if (isOpening) lenis.stop();
  else lenis.start();
});

// ===================== ACCORDION =====================
$('.accordion').on('click', function () {
  $(this).toggleClass('open');
  setTimeout(() => {
    MenuLenis.resize();
    MenuLenis.raf(0);
  }, 300);
});

// ===================== LAZY LOAD =====================
document.querySelectorAll('img[data-src]').forEach(img => {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        obs.unobserve(img);
      }
    });
  }, { rootMargin: '400px 0px', threshold: 0 });
  observer.observe(img);
});



// ===================== VIDEO HOVER + PRELOAD =====================
const workItems = document.querySelectorAll('.work, .services-frame-item, .project-wrap .item, .our-services-item, .reels-preview');
const loadedVideos = new Map();
const preloadTime = 2;

function safePlay(video) {
  return new Promise(resolve => {
    if (video.readyState >= 3) video.play().then(resolve).catch(resolve);
    else video.addEventListener('canplaythrough', () => video.play().then(resolve).catch(resolve), { once: true });
  });
}

function handleVideoReady(video, images, parent) {
  const isSpecialParent = parent.closest('.services-frame-item, .our-services-item');
  if (isSpecialParent) video.style.display = 'flex';
  else video.style.opacity = '1';

  if (images && images.length) {
    images.forEach(img => {
      if (isSpecialParent){
        img.style.display = 'none'
      }
      img.style.opacity = '0'
   });
  }
}

function handleVideoNotReady(video, images, parent) {
  const isSpecialParent = parent.closest('.services-frame-item, .our-services-item');
  if (isSpecialParent) video.style.display = 'none';
  else video.style.opacity = '0';

  if (images && images.length) {
    images.forEach(img => {
      if (isSpecialParent){
        img.style.display = 'flex'
      }
      img.style.opacity = '1'
    });
  }
}

function handleSecondImageHover(firstImage, secondImage, parent) {
  const isSpecialParent = parent.closest('.services-frame-item, .our-services-item');
  if (isSpecialParent){
    firstImage.style.display = 'none';
    secondImage.style.display = 'flex';
  }
  if (firstImage) firstImage.style.opacity = '0';
  if (secondImage) secondImage.style.opacity = '1';
}

function handleSecondImageLeave(firstImage, secondImage, parent) {
  const isSpecialParent = parent.closest('.services-frame-item, .our-services-item');
  if (isSpecialParent){
    firstImage.style.display = 'flex';
    secondImage.style.display = 'none';
  }
  if (firstImage) firstImage.style.opacity = '1';
  if (secondImage) secondImage.style.opacity = '0';
}

function initVideosForItem(item) {
  const videos = item.querySelectorAll('.preview-video, .services-video');
  const images = item.querySelectorAll('.preview-image, .preview-image-after');
  const firstImage = item.querySelector('.preview-image');
  const secondImage = item.querySelector('.preview-image-after');

  // Определяем тип контента
  const hasVideo = videos.length > 0;
  const hasSecondImage = secondImage !== null;

  if (!hasVideo && !hasSecondImage) return;

  let activeVideo = null;
  const videoReadyCheckers = new Map();

  if (hasVideo) {
    videos.forEach(video => {
      const source = video.querySelector('source');
      const src = source?.dataset.src;
      const parentBlock = video.closest('.work, .services-frame-item, .item, .project-wrap, .our-services-item, .reels-preview');
      const isSpecialParent = parentBlock.closest('.services-frame-item, .our-services-item');

      if (isSpecialParent) video.style.display = 'none';
      else video.style.opacity = '0';

      if (images.length) {
        images.forEach(img => img.style.opacity = '1');
      }

      if (src && !video.src) {
        video.src = src;
        loadedVideos.set(src, video);
        video.load();
        video.muted = true;
        video.currentTime = 0;
        safePlay(video).then(() => setTimeout(() => { video.pause(); video.currentTime = 0; }, preloadTime * 1000));
      }

      const playVideo = (v) => {
        if (activeVideo && activeVideo !== v) pauseVideo(activeVideo);
        if (v.readyState >= 3) {
          safePlay(v);
          handleVideoReady(v, images, parentBlock);
          activeVideo = v;
        } else {
          const onCanPlay = () => {
            safePlay(v);
            handleVideoReady(v, images, parentBlock);
            activeVideo = v;
          };
          const existingChecker = videoReadyCheckers.get(v);
          if (existingChecker) v.removeEventListener('canplay', existingChecker);
          v.addEventListener('canplay', onCanPlay, { once: true });
          videoReadyCheckers.set(v, onCanPlay);
        }
      };

      const pauseVideo = (v) => {
        if (!v) return;
        v.pause();
        v.currentTime = 0;
        handleVideoNotReady(v, images, parentBlock);
        const waitingHandler = videoReadyCheckers.get(v);
        if (waitingHandler) { v.removeEventListener('canplay', waitingHandler); videoReadyCheckers.delete(v); }
        if (activeVideo === v) activeVideo = null;
      };

      item.addEventListener('mouseenter', () => playVideo(videos[0]));
      item.addEventListener('mouseleave', () => pauseVideo(activeVideo));
    });
  }
  else if (hasSecondImage) {
    const parentBlock = firstImage.closest('.work, .services-frame-item, .item, .project-wrap, .our-services-item, .reels-preview');
    const isSpecialParent = parentBlock.closest('.services-frame-item, .our-services-item');
    if (firstImage) firstImage.style.opacity = '1';
    if (secondImage) secondImage.style.opacity = '0';
    if (isSpecialParent){
      secondImage.style.display = 'none';
    }
    item.addEventListener('mouseenter', () => handleSecondImageHover(firstImage, secondImage, parentBlock));
    item.addEventListener('mouseleave', () => handleSecondImageLeave(firstImage, secondImage, parentBlock));
  }
}

workItems.forEach(initVideosForItem);

// ===================== PRELOADER =====================
window.addEventListener('load', () => gsap.to('.preloader', { opacity: 0, duration: 0.8, onComplete: () => $('.preloader').hide() }));

// ===================== SHOWREEL =====================
const showreel = document.querySelector('.showreel__body-wrap');
const showreelVideo = document.querySelector('.showreel__body-video');
if (showreel && window.innerWidth > 1024) {
  gsap.to(document.body, { background: '#242323', scrollTrigger: { trigger: showreel, scrub: true, start: 'top +=30%', end: '+=30%' } });
  if (showreelVideo) gsap.to(showreelVideo, { yPercent: -27, scale: 0.85, ease: 'power1', duration: 1, scrollTrigger: { trigger: showreel, scrub: true, start: 'top +=30%', end: '+=40%' } });
  gsap.to(document.body, { scrollTrigger: { trigger: showreel, scrub: true, start: 'top +=30%', end: '+=200%', pin: true, pinSpacer: false } });
}



function updateMarqueeAnimation() {
  const marqueeContainer = document.getElementById('marqueeContainer');
  const strokeItems = document.querySelectorAll('.showreel-partners-stroke');

  if (!marqueeContainer || strokeItems.length === 0) return;

  const itemWidth = strokeItems[0].scrollWidth;
  const containerWidth = marqueeContainer.parentElement.offsetWidth;

  const gap = parseFloat(getComputedStyle(marqueeContainer).gap) || 0;
  const totalItemWidth = itemWidth + gap;

  const translateValue = -((totalItemWidth / containerWidth) * 100);

  let style = document.getElementById('dynamic-marquee');
  if (!style) {
    style = document.createElement('style');
    style.id = 'dynamic-marquuee';
    document.head.appendChild(style);
  }

  style.innerHTML = `
        @keyframes animPartners {
            0% { 
                transform: translateX(0);
                opacity: 1;
            }
            95% {
                opacity: 1;
            }
            100% { 
                transform: translateX(${translateValue}%);
                opacity: 1;
            }
        }
        
        .stroke {
            animation-fill-mode: both;
        }
    `;

  marqueeContainer.style.animation = 'none';
  setTimeout(() => {
    marqueeContainer.style.animation = '';
  }, 10);
}

document
  .getElementById('marqueeContainer')
  ?.addEventListener('animationiteration', function () {
    this.style.opacity = '1';
  });

let resizeTimeout;
function debouncedUpdate() {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(updateMarqueeAnimation, 250);
}

document.addEventListener('DOMContentLoaded', function () {
  setTimeout(updateMarqueeAnimation, 1000);
  updateMarqueeAnimation();
});

window.addEventListener('resize', debouncedUpdate);


// Feedback


document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('feedbackForm');
  const submitBtn = document.getElementById('submitBtn');
  const tippyInstances = [];
  if (!form) return;

  // === Функция для Toastify ===
  function showToast(message, type = 'success') {
    Toastify({
      text: message,
      duration: 4000,
      gravity: 'top',
      position: 'right',
      close: true,
      stopOnFocus: true,
      backgroundColor: 'linear-gradient(90deg, rgba(243, 243, 243, 0.1) 0, rgba(233, 233, 233, 0.01) 100%)',
      style: {
        'mix-blend-mode': 'difference',
        'border-radius' : '12px',
        'box-shadow' : 'none',
        'border' : '1px solid rgba(254, 254, 254, 0.1019607843)',
        'gap': '16px'
      },
    }).showToast();
  }

  // === Проверка полей при клике на "Send" ===
  $('.form-action-send').on('click', function () {
    $('.feedback-form-inputs input').each(function () {
      const nameInput = $(this).attr('name');
      const instance = tippyInstances.find(inst => inst.props.name === nameInput);

      if ($(this).val().trim() === '') {
        $(this).addClass('error');
        if (instance) instance.show();
      } else {
        $(this).removeClass('error');
        if (instance) instance.hide();
      }
    });
  });

  // === Сабмит формы ===
  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending...';

    try {
      const formData = new URLSearchParams();
      const csrfToken = document.querySelector('input[name="_token"]')?.value;
      if (csrfToken) formData.append('_token', csrfToken);

      ['name', 'email', 'whatsapp', 'message'].forEach(field => {
        const value = form.querySelector(`[name="${field}"]`)?.value.trim() || '';
        formData.append(field, value);
      });

      const selectedPrice = form.querySelector('input[name="price"]:checked');
      if (selectedPrice) formData.append('price', selectedPrice.value);

      formData.append('honeypot', '');

      const response = await fetch(form.action, {
        method: 'POST',
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          'Accept': 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        showToast(data.message || 'Message sent successfully 🎉', 'success');
        form.reset();
        $('.feedback-form-inputs input').removeClass('error');
        tippyInstances.forEach(inst => inst.hide());
      } else {
        showToast(data.message || 'There was an error sending your message ❌', 'error');
        if (data.errors) handleValidationErrors(data.errors);
      }

    } catch (error) {
      console.error('Form submission error:', error);
      showToast('Network error. Please try again.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `
        <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1.5 17.9998L17.5 1.05859" stroke="#242323" stroke-width="2" stroke-linejoin="round" />
          <path d="M1.5 1.05859L17.5 1.05859L17.5 17.9998" stroke="#242323" stroke-width="2" />
        </svg>
        Send
      `;
    }
  });

  // === Валидация tippy ===
  function handleValidationErrors(errors) {
    tippyInstances.forEach(inst => inst.destroy());
    tippyInstances.length = 0;

    for (const field in errors) {
      const input = form.querySelector(`[name="${field}"]`);
      if (input) {
        input.classList.add('error');
        const instance = tippy(input, {
          content: errors[field][0],
          placement: 'top',
          animation: 'fade',
          arrow: true,
          theme: 'custom',
          trigger: 'manual',
          name: input.name,
        });
        tippyInstances.push(instance);
        instance.show();
      }
    }
  }
});



