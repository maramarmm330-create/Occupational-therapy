document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuBtn');
  const menuIcon = document.getElementById('menuIcon');
  const closeIcon = document.getElementById('closeIcon');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const mobileContent = document.getElementById('mobileContent');
  const mainContent = document.getElementById('mainContent');
  const mobileLinks = document.querySelectorAll('.nav-mobile-link');

  let isMenuOpen = false;

  function toggleMenu() {
    isMenuOpen = !isMenuOpen;

    if (isMenuOpen) {
      // إظهار المنيو الأيقونات
      menuIcon.classList.replace('rotate-0', 'rotate-90');
      menuIcon.classList.replace('scale-100', 'scale-0');
      menuIcon.classList.replace('opacity-100', 'opacity-0');

      closeIcon.classList.replace('-rotate-90', 'rotate-0');
      closeIcon.classList.replace('scale-0', 'scale-100');
      closeIcon.classList.replace('opacity-0', 'opacity-100');

      // إظهار الخلفية الشفافة
      mobileOverlay.classList.replace('opacity-0', 'opacity-100');
      mobileOverlay.classList.replace('pointer-events-none', 'pointer-events-auto');

      // تحريك المحتوى
      mobileContent.classList.replace('-translate-y-8', 'translate-y-0');

      // إخفاء المحتوى الرئيسي
      mainContent.classList.replace('opacity-100', 'opacity-0');
      mainContent.classList.add('pointer-events-none');
    } else {
      // إخفاء المنيو الأيقونات
      menuIcon.classList.replace('rotate-90', 'rotate-0');
      menuIcon.classList.replace('scale-0', 'scale-100');
      menuIcon.classList.replace('opacity-0', 'opacity-100');

      closeIcon.classList.replace('rotate-0', '-rotate-90');
      closeIcon.classList.replace('scale-100', 'scale-0');
      closeIcon.classList.replace('opacity-100', 'opacity-0');

      // إخفاء الخلفية الشفافة
      mobileOverlay.classList.replace('opacity-100', 'opacity-0');
      mobileOverlay.classList.replace('pointer-events-auto', 'pointer-events-none');

      // إرجاع المحتوى لمكانه
      mobileContent.classList.replace('translate-y-0', '-translate-y-8');

      // إعادة إظهار المحتوى الرئيسي
      mainContent.classList.replace('opacity-0', 'opacity-100');
      mainContent.classList.remove('pointer-events-none');
    }
  }

  menuBtn.addEventListener('click', toggleMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (isMenuOpen) toggleMenu();
    });
  });
});