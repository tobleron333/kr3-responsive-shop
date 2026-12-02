import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import MobileNav from './MobileNav';
import ScrollTop from './ScrollTop';

function RouteFocus() {
  const location = useLocation();

  useEffect(() => {
    const main = document.getElementById('main');
    if (main) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      requestAnimationFrame(() => main.focus({ preventScroll: true }));
    }
  }, [location.pathname]);

  return null;
}

export default function Layout() {
  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById('main');
          if (main) {
            main.focus({ preventScroll: true });
            main.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }}
      >
        Перейти к содержимому
      </a>
      <RouteFocus />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
      <MobileNav />
      <ScrollTop />
    </>
  );
}
