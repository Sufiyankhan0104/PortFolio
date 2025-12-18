// assets/js/main.js
// Handles mobile nav toggles and image preview for both pages

function toggleMenu(btnId, menuId) {
  const btn = document.getElementById(btnId);
  const menu = document.getElementById(menuId);
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });
}

// Register toggles for each page's mobile button (if exists)
toggleMenu('mobileBtn', 'mobileMenu');
toggleMenu('mobileBtnAbout', 'mobileMenuAbout');
toggleMenu('mobileBtnProjects', 'mobileMenuProjects');
toggleMenu('mobileBtnContact', 'mobileMenuContact');

// Image preview (About page)
const imageInput = document.getElementById('imageInput');
const aboutPreview = document.getElementById('aboutPreview');
const homePreview = document.getElementById('homePreview');

if (imageInput && aboutPreview) {
  imageInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      aboutPreview.src = ev.target.result;
      if (homePreview) homePreview.src = ev.target.result; // also update home preview if present
    };
    reader.readAsDataURL(file);
  });
}
