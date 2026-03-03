'use client';
import { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { useLanguage } from '@/components/LanguageContext';
import { useCart } from '@/components/CartContext';
import { useUser } from '@/components/UserContext';

interface EnrolledCourse {
    title: string;
    slug: string;
    progress: number;
    nextSession: string;
    priceIDR: number;
    priceMYR: number;
}

const enrolledCourses: EnrolledCourse[] = [
    {
        title: 'Data Analytics Bootcamp',
        slug: 'data-analytics',
        progress: 65,
        nextSession: 'Wed, 12 Mar · 19:00',
        priceIDR: 2_500_000,
        priceMYR: 650,
    },
];

export default function ProfilePage() {
    const { t, language } = useLanguage();
    const { cart } = useCart();
    const { user, updateField, isLoaded } = useUser();
    const isID = language === 'id';

    const [saved, setSaved] = useState(false);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
    };

    const formatCoursePrice = (priceIDR: number, priceMYR: number) =>
        isID
            ? `Rp ${priceIDR.toLocaleString('id-ID')}`
            : `RM ${priceMYR.toLocaleString('en-MY')}`;

    return (
        <div className={styles.page}>

            {/* AVATAR HEADER */}
            <div className={styles.profileHeader}>
                <div className={styles.avatar}>
                    <span>{user.name ? user.name[0].toUpperCase() : '?'}</span>
                </div>
                <div className={styles.profileMeta}>
                    <h1 className={styles.profileName}>{user.name || 'Your Name'}</h1>
                    <p className={styles.profileCountry}>
                        {user.country === 'Indonesia' ? '🇮🇩' : '🇲🇾'} {user.country}
                    </p>
                </div>
            </div>

            {/* ENROLLED COURSES */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>{t('profile.myCourses')}</h2>
                {enrolledCourses.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {enrolledCourses.map((c) => (
                            <Link key={c.slug} href={`/courses/${c.slug}`} style={{ textDecoration: 'none' }}>
                                <div className={styles.courseCard}>
                                    <div style={{ flex: 1 }}>
                                        <p className={styles.cardTitle}>{c.title}</p>
                                        <p className={styles.cardSub}>{t('profile.nextSession')}: {c.nextSession}</p>
                                        <p className={styles.cardSub} style={{ marginTop: 2, fontWeight: 600 }}>
                                            {t('profile.price')}: {formatCoursePrice(c.priceIDR, c.priceMYR)}
                                        </p>
                                        <div className={styles.progressBar}>
                                            <div className={styles.progressFill} style={{ width: `${c.progress}%` }} />
                                        </div>
                                        <p className={styles.progressLabel}>{c.progress}% {t('profile.complete')}</p>
                                    </div>
                                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="var(--text-muted)" strokeWidth="2">
                                        <polyline points="9 18 15 12 9 6" />
                                    </svg>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className={styles.emptyState}>
                        <p>{t('profile.noEnrolled')}</p>
                        <Link href="/courses" className={styles.emptyBtn}>{t('profile.browseCourses')}</Link>
                    </div>
                )}
            </section>

            {/* PENDING CART — shortcut to /cart */}
            {cart.length > 0 && (
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>{t('profile.pendingCheckout')}</h2>
                    <Link href="/cart" className={styles.emptyBtn} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        🛒 {cart.length} item{cart.length !== 1 ? 's' : ''} in cart — View Cart →
                    </Link>
                </section>
            )}

            {/* PROFILE FORM */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>{t('profile.myDetails')}</h2>
                <form onSubmit={handleSave} className={styles.form}>
                    <div className={styles.field}>
                        <label className={styles.label}>{t('profile.fullName')}</label>
                        <input
                            className={styles.input}
                            type="text"
                            placeholder="e.g. Rina Santoso"
                            value={isLoaded ? user.name : ''}
                            onChange={(e) => updateField('name', e.target.value)}
                        />
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label}>{t('profile.email')}</label>
                        <input
                            className={styles.input}
                            type="email"
                            placeholder="e.g. rina@email.com"
                            value={isLoaded ? user.email : ''}
                            onChange={(e) => updateField('email', e.target.value)}
                        />
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label}>WhatsApp</label>
                        <input
                            className={styles.input}
                            type="tel"
                            placeholder="+62 812 3456 7890"
                            value={isLoaded ? user.whatsapp : ''}
                            onChange={(e) => updateField('whatsapp', e.target.value)}
                        />
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label}>{t('profile.country')}</label>
                        <select
                            className={styles.input}
                            value={isLoaded ? user.country : 'Indonesia'}
                            onChange={(e) => updateField('country', e.target.value as 'Indonesia' | 'Malaysia')}
                        >
                            <option value="Indonesia">🇮🇩 Indonesia</option>
                            <option value="Malaysia">🇲🇾 Malaysia</option>
                        </select>
                    </div>
                    <button type="submit" className={styles.saveBtn}>
                        {saved ? t('profile.saved') : t('profile.save')}
                    </button>
                </form>
            </section>

            {/* QUICK LINKS */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>{t('profile.quickLinks')}</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[
                        { label: '🛒 My Cart', href: '/cart' },
                        { label: '📅 Browse Schedules', href: '/schedule' },
                        { label: '📚 All Courses', href: '/courses' },
                        { label: '💬 Community', href: '/community' },
                        { label: '📞 Contact Support', href: '/contact' },
                        { label: '❓ FAQ', href: '/faq' },
                    ].map(({ label, href }) => (
                        <Link key={href} href={href} className={styles.quickLink}>{label}</Link>
                    ))}
                </div>
            </section>

        </div>
    );
}
