import { useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Rocket } from 'lucide-react';
import { SITE } from '@/lib/site';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/industries', label: 'Industries' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-navy-950 text-mist-200 font-sans flex flex-col">
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-navy-950/90 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link to="/" className="flex items-center gap-2.5 group" aria-label="NexaGrow Digital home">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-500 text-white shadow-md shadow-accent-500/30 transition-transform group-hover:scale-105">
                <Rocket className="h-5 w-5" />
              </span>
              <span className="font-display font-bold text-lg text-white tracking-tight">
                NexaGrow<span className="text-accent-400"> Digital</span>
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-white bg-white/10'
                        : 'text-mist-300 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden lg:block">
              <Link
                to="/consultation"
                className="inline-flex items-center gap-2 rounded-xl bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-accent-500/30 transition-all hover:bg-accent-400 hover:shadow-lg hover:shadow-accent-500/40 hover:-translate-y-0.5"
              >
                Free Consultation
              </Link>
            </div>

            <button
              className="lg:hidden p-2 rounded-lg text-mist-300 hover:text-white hover:bg-white/10"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden bg-navy-950/95 backdrop-blur-md border-b border-white/10 animate-fade-in">
            <nav className="px-4 py-4 flex flex-col gap-1">
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-4 py-2.5 rounded-lg text-sm font-medium ${
                      isActive ? 'text-white bg-white/10' : 'text-mist-300'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/consultation"
                className="mt-2 inline-flex justify-center rounded-xl bg-accent-500 px-5 py-3 text-sm font-semibold text-white"
              >
                Get a Free Consultation
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-white/10 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-500 text-white">
                  <Rocket className="h-5 w-5" />
                </span>
                <span className="font-display font-bold text-lg text-white">
                  NexaGrow<span className="text-accent-400"> Digital</span>
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-mist-400 max-w-sm">
                We help local businesses get discovered online, receive more customer
                inquiries, and automate repetitive tasks through professional websites
                and digital solutions.
              </p>
              <p className="mt-4 text-sm text-mist-500">{SITE.location}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Company</h3>
              <ul className="mt-4 space-y-2.5">
                {NAV.slice(0, 6).map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-sm text-mist-400 hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Legal</h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link to="/privacy" className="text-sm text-mist-400 hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-sm text-mist-400 hover:text-white transition-colors">
                    Terms and Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/consultation" className="text-sm text-mist-400 hover:text-white transition-colors">
                    Free Consultation
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-mist-500">
              © {new Date().getFullYear()} {SITE.name}. All rights reserved.
            </p>
            <p className="text-xs text-mist-500">{SITE.email}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
