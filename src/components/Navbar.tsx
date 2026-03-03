'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';
import { useLanguage } from './LanguageContext';
import { Translate } from './ClientTranslations';
import { useCart } from './CartContext';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [theme, setTheme] = useState<'light' | 'dark'>('light');

    const pathname = usePathname();

    useEffect(() => {
        const stored = localStorage.getItem('theme') as 'light' | 'dark' | null;
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTheme(stored ?? (prefersDark ? 'dark' : 'light'));
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleTheme = () => {
        const next = theme === 'light' ? 'dark' : 'light';
        setTheme(next);
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
    };

    const { language, setLanguage } = useLanguage();
    const { cart } = useCart();

    // Hydration guard — localStorage state is only available on the client.
    // Render cartCount=0 on both server and initial client pass to avoid mismatch.
    const [mounted, setMounted] = useState(false);
    useEffect(() => { setMounted(true); }, []);
    const cartCount = mounted ? cart.length : 0;

    const toggleLanguage = () => {
        setLanguage(language === 'en' ? 'id' : 'en');
    };

    return (
        <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    <img src="/logo.svg" alt="GDI FutureWorks" className={styles.logoImg} />
                    <span className={styles.logoText}>FutureWorks</span>
                </Link>

                <nav className={styles.nav} aria-label="Main navigation">
                    <Link href="/" className={styles.navLink}><Translate tKey="nav.courses" defaultText="Courses" /></Link>
                    <Link href="/about" className={styles.navLink}><Translate tKey="nav.about" defaultText="About" /></Link>
                    <Link href="/community" className={styles.navLink}><Translate tKey="nav.community" defaultText="Community" /></Link>
                    <Link href="/contact" className={styles.navLink}><Translate tKey="nav.contact" defaultText="Contact" /></Link>
                </nav>

                <div className={styles.actions}>
                    {/* Cart icon with badge — visible when items are in cart */}
                    <Link
                        href="/cart"
                        aria-label={`Cart — ${cartCount} item${cartCount !== 1 ? 's' : ''}`}
                        style={{
                            position: 'relative',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 36,
                            height: 36,
                            borderRadius: '50%',
                            background: cartCount > 0 ? 'rgba(255,0,26,0.08)' : 'transparent',
                            transition: 'background 0.2s',
                        }}
                    >
                        {/* Shopping bag icon */}
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={cartCount > 0 ? '#FF001A' : 'var(--text-secondary)'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <path d="M16 10a4 4 0 01-8 0" />
                        </svg>
                        {/* Notification badge */}
                        {cartCount > 0 && (
                            <span className={styles.cartBadgePulse} style={{
                                position: 'absolute',
                                top: 0,
                                right: 0,
                                minWidth: 18,
                                height: 18,
                                borderRadius: 9,
                                background: '#FF001A',
                                color: '#fff',
                                fontSize: '0.65rem',
                                fontWeight: 800,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '0 4px',
                                lineHeight: 1,
                                boxShadow: '0 0 0 2px var(--bg-primary)',
                                pointerEvents: 'none',
                            }}>
                                {cartCount > 9 ? '9+' : cartCount}
                            </span>
                        )}
                    </Link>

                    <a href="https://wa.me/6282261900194" target="_blank" rel="noopener noreferrer" className={styles.navChatBtn} aria-label="Chat with us on WhatsApp">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        <span className={styles.chatText}>Chat us</span>
                    </a>

                    <button className={styles.themeToggle} onClick={toggleTheme} aria-label="Toggle dark mode">
                        {theme === 'light' ? (
                            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                            </svg>
                        ) : (
                            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M12 7a5 5 0 100 10 5 5 0 000-10z" />
                            </svg>
                        )}
                    </button>

                    <button className={styles.themeToggle} onClick={toggleLanguage} aria-label="Toggle language" style={{ fontWeight: 700, fontSize: '0.85rem' }}>
                        {language === 'en' ? 'EN' : 'ID'}
                    </button>
                </div>
            </div>
        </header>
    );
}
