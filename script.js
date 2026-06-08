const accordionItems = document.querySelectorAll('.accordion-item');
const backToTop = document.getElementById('backToTop');

accordionItems.forEach((item) => {
  const header = item.querySelector('.accordion-header');

  header.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    accordionItems.forEach((currentItem) => {
      currentItem.classList.remove('active');
    });

    if (!isActive) {
      item.classList.add('active');
    }
  });
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 420) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
