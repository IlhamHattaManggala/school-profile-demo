import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  const navItems = [
    { label: 'Beranda', path: '/' },
    {
      label: 'Profil Sekolah',
      path: '/profil',
      children: [
        { label: 'Sejarah', path: '/profil/sejarah' },
        { label: 'Visi & Misi', path: '/profil/visi-misi' },
        { label: 'Guru & Staff', path: '/profil/guru-staff' },
        { label: 'Fasilitas', path: '/profil/fasilitas' },
      ],
    },
    {
      label: 'Akademik',
      path: '/akademik',
      children: [
        { label: 'Kurikulum', path: '/akademik/kurikulum' },
        { label: 'Ekstrakurikuler', path: '/akademik/ekstrakurikuler' },
      ],
    },
    { label: 'Berita Sekolah', path: '/berita' },
    { label: 'PPDB', path: '/ppdb' },
    { label: 'Kontak', path: '/kontak' },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Top Orange Bar */}
      <div className="bg-orange-600 text-white py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>info@sekolah.sch.id</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>(021) 1234-5678</span>
              </div>
            </div>
            <div>Jam Operasional: Senin - Jumat, 07:00 - 15:00 WIB</div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <img 
                src="/logo.svg" 
                alt="Logo Sekolah Kita" 
                className="w-12 h-12"
              />
              <div>
                <div className="text-xl font-bold text-gray-800">Sekolah Kita</div>
                <div className="text-xs text-gray-600">Mencerdaskan Bangsa</div>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-6">
              {navItems.map((item) => (
                <div key={item.path} className="relative">
                  {item.children ? (
                    <div
                      className="relative"
                      onMouseEnter={() => setActiveDropdown(item.path)}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      <Link
                        to={item.path}
                        className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                          isActive(item.path)
                            ? 'text-orange-500 font-semibold'
                            : 'text-gray-700 hover:text-orange-500'
                        }`}
                      >
                        <span>{item.label}</span>
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </Link>

                      {activeDropdown === item.path && (
                        <div 
                          className="absolute top-full left-0 pt-2 w-56"
                          onMouseEnter={() => setActiveDropdown(item.path)}
                          onMouseLeave={() => setActiveDropdown(null)}
                        >
                          <div className="bg-white rounded-lg shadow-xl border border-gray-200 py-2">
                            {item.children.map((child) => (
                              <Link
                                key={child.path}
                                to={child.path}
                                className={`block px-4 py-2 transition-colors ${
                                  location.pathname === child.path
                                    ? 'bg-orange-500 text-white'
                                    : 'text-gray-700 hover:bg-orange-500 hover:text-white'
                                }`}
                                onClick={() => setActiveDropdown(null)}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.path}
                      className={`px-3 py-2 rounded-lg transition-colors ${
                        isActive(item.path)
                          ? 'text-orange-500 font-semibold'
                          : 'text-gray-700 hover:text-orange-500'
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-gray-700 hover:text-orange-500"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden py-4 border-t">
              {navItems.map((item) => (
                <div key={item.path}>
                  {item.children ? (
                    <div className="py-2">
                      <div className="flex items-center justify-between py-2">
                        <Link
                          to={item.path}
                          className={`font-semibold ${
                            isActive(item.path) ? 'text-orange-500' : 'text-gray-700'
                          }`}
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {item.label}
                        </Link>
                      </div>
                      <div className="pl-4 space-y-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            className={`block py-2 ${
                              location.pathname === child.path
                                ? 'text-orange-500 font-semibold'
                                : 'text-gray-600'
                            }`}
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      to={item.path}
                      className={`block py-2 ${
                        isActive(item.path)
                          ? 'text-orange-500 font-semibold'
                          : 'text-gray-700'
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </nav>
    </>
  );
}

