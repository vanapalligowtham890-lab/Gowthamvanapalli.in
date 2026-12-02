try {
  const isCrawler = /bot|crawl|spider|googlebot|bingbot|inspectiontool|lighthouse|pagespeed/i.test(navigator.userAgent);
  if (location.pathname !== '/' || sessionStorage.getItem('portfolio-launched') || isCrawler) {
    document.documentElement.classList.remove('is-booting');
  } else {
    sessionStorage.setItem('portfolio-launched', '1');
  }
} catch {
  document.documentElement.classList.remove('is-booting');
}
