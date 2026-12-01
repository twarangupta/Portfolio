import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { getMeta } from '../data/seo';
import './Layout.css';

const setAttr = (selector, value, attr = 'content') =>
  document.head.querySelector(selector)?.setAttribute(attr, value);

// The build prerenders this head per route; this keeps it correct during in-app navigation.
function applyMeta(meta) {
  document.title = meta.title;
  setAttr('meta[name="description"]', meta.description);
  setAttr('meta[name="robots"]', meta.robots);
  setAttr('link[rel="canonical"]', meta.url, 'href');
  setAttr('meta[property="og:type"]', meta.type);
  setAttr('meta[property="og:title"]', meta.title);
  setAttr('meta[property="og:description"]', meta.description);
  setAttr('meta[property="og:url"]', meta.url);
  setAttr('meta[name="twitter:title"]', meta.title);
  setAttr('meta[name="twitter:description"]', meta.description);
  const ld = document.getElementById('ld-json');
  if (ld) ld.textContent = JSON.stringify(meta.jsonLd);
}

export default function Layout({ theme, toggleTheme }) {
  const { pathname } = useLocation();

  useEffect(() => {
    applyMeta(getMeta(pathname));
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="layout">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
