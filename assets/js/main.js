const headerMenuToggle=document.querySelector('.header-menu__toggle');
const mobilMenu = document.querySelector('.mobile-menu');
const closeButtons = document.querySelector('.close-menu');

const heroImg = document.querySelector('.hero-img');
const heroSource = document.querySelector('source');

const title = document.querySelector('.discover-title');
const text = document.querySelector('.discover-text');

const btnNext = document.querySelector('.btn-next');
const btnPrev = document.querySelector('.btn-prev');

const slides = [

  {
    desktop: 'assets/images/desktop-image-hero-1.jpg',
    mobile: 'assets/images/mobile-image-hero-1.jpg',

    title: 'Discover innovative ways to decorate',

    text: `We provide unmatched quality, comfort, and style for property owners 
    across the country. Our experts combine form and function in bringing 
    your vision to life. Create a room in your own style with our collection 
    and make your property a reflection of you and what you love.`
  },

  {
    desktop: 'assets/images/desktop-image-hero-2.jpg',
    mobile: 'assets/images/mobile-image-hero-2.jpg',

    title: 'We are available all across the globe',

    text: `With stores all over the world, it's easy for you to find furniture 
    for your home or place of business. Locally, we're in most major cities 
    throughout the country. Find the branch nearest you using our store locator.`
  },

  {
    desktop: 'assets/images/desktop-image-hero-3.jpg',
    mobile: 'assets/images/mobile-image-hero-3.jpg',

    title: 'Manufactured with the best materials',

    text: `Our modern furniture store provide a high level of quality. Our company 
    has invested in advanced technology to ensure that every product is made as 
    perfect and as consistent as possible.`
  }

];



let currentIndex = 0;

function updateSlide() {

  heroImg.src = slides[currentIndex].mobile;
  heroSource.srcset = slides[currentIndex].desktop;

  title.textContent = slides[currentIndex].title;
  text.textContent = slides[currentIndex].text;

}

  headerMenuToggle.addEventListener('click', (event) => {
 event.stopPropagation();
     mobilMenu.classList.remove('hidden'); 
     console.log(mobilMenu);
     
  });

   closeButtons.addEventListener('click', (event) => {
     event.stopPropagation();
console.log('CLICK WORKS');
    mobilMenu.classList.add('hidden');

  });

  // NEXT
btnNext.addEventListener('click', () => {

  currentIndex = (currentIndex + 1) % slides.length;

  updateSlide();

});


// PREV
btnPrev.addEventListener('click', () => {

  currentIndex = (currentIndex - 1 + slides.length) % slides.length;

  updateSlide();

});