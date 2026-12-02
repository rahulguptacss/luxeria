export function scrollToSection(href: string) {
  if (!href.startsWith('#')) return false;
  const targetId = href.slice(1);
  const el = document.getElementById(targetId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (window.location.hash !== href) {
      window.history.pushState(null, '', href);
    }
    return true;
  }
  return false;
}
