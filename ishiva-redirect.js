const oldPosts = {
  '#blogs': '/blogs',
  '#founder-story': '/blogs/founder',
  '#learning-through-projects': '/blogs/internships'
};
if (Object.hasOwn(oldPosts, location.hash)) {
  location.replace(oldPosts[location.hash]);
}

document.addEventListener('click', (event) => {
  const openMenu = document.querySelector('.nav-founder[open]');
  if (openMenu && !openMenu.contains(event.target)) {
    openMenu.removeAttribute('open');
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const openMenu = document.querySelector('.nav-founder[open]');
    if (openMenu) openMenu.removeAttribute('open');
  }
});
