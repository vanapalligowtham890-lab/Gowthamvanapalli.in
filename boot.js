try {
  if (location.pathname !== '/' || sessionStorage.getItem('portfolio-launched')) {
    document.documentElement.classList.remove('is-booting');
  } else {
    sessionStorage.setItem('portfolio-launched', '1');
  }
} catch {
  document.documentElement.classList.remove('is-booting');
}
