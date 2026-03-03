'use client';
import { Suspense, useState, use, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { getCourseBySlug, Course } from '@/data/courses';
import { Translate } from '@/components/ClientTranslations';
import { useLanguage } from '@/components/LanguageContext';
import { useCart } from '@/components/CartContext';
import { useUser } from '@/components/UserContext';
import styles from './page.module.css';

type Props = { params: Promise<{ slug: string }> };

function CheckoutForm({ course, slug }: { course: Course, slug: string }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const tierId = searchParams.get('tierId');
    const { language } = useLanguage();
    const { user, updateField, isLoaded } = useUser();
    const isID = language === 'id';

    // Local form state — pre-filled from UserContext once loaded
    const [form, setForm] = useState({ name: '', email: '', whatsapp: '' });
    const [formInitialised, setFormInitialised] = useState(false);

    // Pre-fill from persisted UserContext on mount (after hydration)
    useEffect(() => {
        if (isLoaded && !formInitialised) {
            setForm({
                name: user.name || '',
                email: user.email || '',
                whatsapp: user.whatsapp || '',
            });
            setFormInitialised(true);
        }
    }, [isLoaded, user, formInitialised]);

    // Resolve tier
    const drawerData = course.drawerContent ? (isID ? course.drawerContent.id : course.drawerContent.en) : null;
    const selectedTier = tierId && drawerData ? drawerData.pricingTiers.find(t => t.id === tierId) : null;

    const displayPrice = selectedTier
        ? (isID ? `Rp ${selectedTier.priceValueIDR.toLocaleString('id-ID')}` : `RM ${selectedTier.priceValueMYR}`)
        : (isID ? `Rp ${course.priceIDR.toLocaleString('id-ID')}` : `RM ${course.priceMYR}`);

    const displayTitle = selectedTier ? `${course.title} - ${selectedTier.title}` : course.title;

    // Validation: name + whatsapp required; email must be valid if provided
    const emailOk = form.email === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    const isValid = form.name.trim().length > 1 && form.whatsapp.trim().length > 6 && emailOk;

    // Auto-save this course to cart on mount (handles direct URL access to checkout)
    const { addToCart } = useCart();
    useEffect(() => {
        if (!selectedTier) return;
        addToCart({
            tierId: selectedTier.id,
            courseSlug: slug,
            courseTitle: displayTitle,
            priceIDR: selectedTier.priceValueIDR,
            priceMYR: selectedTier.priceValueMYR,
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Build URL with all params (email optional)
    const paymentHref = isValid
        ? `/courses/${slug}/payment?n=${encodeURIComponent(form.name)}&p=${encodeURIComponent(form.whatsapp)}${form.email ? `&e=${encodeURIComponent(form.email)}` : ''}${tierId ? `&tierId=${tierId}` : ''}`
        : '#';

    const handleProceed = (e: React.MouseEvent) => {
        if (!isValid) {
            e.preventDefault();
            return;
        }
        // Save to UserContext (persistent profile DB) before proceeding to payment
        if (form.name) updateField('name', form.name);
        if (form.email) updateField('email', form.email);
        if (form.whatsapp) updateField('whatsapp', form.whatsapp);
    };

    // Auto-save to UserContext on each keystroke (so data is saved even if user navigates away)
    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm(f => ({ ...f, [name]: value }));
        // Persist immediately to UserContext / localStorage
        if (name === 'name') updateField('name', value);
        if (name === 'email') updateField('email', value);
        if (name === 'whatsapp') updateField('whatsapp', value);
    };

    return (
        <div className={styles.inner}>
            {/* Progress */}
            <div className={styles.progress}>
                {[{ n: 1, l: 'Select Time' }, { n: 2, l: 'Your Details' }, { n: 3, l: 'Payment' }].map((s, i) => (
                    <div key={s.n} className={styles.progressStep}>
                        <div className={`${styles.stepBubble} ${s.n < 2 ? styles.done : ''} ${s.n === 2 ? styles.active : ''}`}>
                            {s.n < 2 ? '✓' : s.n}
                        </div>
                        <span className={`${styles.stepLabel} ${s.n === 2 ? styles.activeLbl : ''}`}>{s.l}</span>
                        {i < 2 && <div className={`${styles.line} ${s.n < 2 ? styles.lineDone : ''}`} />}
                    </div>
                ))}
            </div>

            <div>
                <h1 className={styles.title}>Almost there.</h1>
                <p className={styles.subtitle}>Fill in your details to secure your spot.</p>
            </div>

            <div className={styles.grid}>
                {/* Form */}
                <div className={styles.formCard}>
                    <h3 className={styles.formTitle}>Your Details</h3>

                    {/* Full Name */}
                    <div className="form-group">
                        <label className="form-label" htmlFor="name">Full Name *</label>
                        <input
                            id="name" name="name" type="text"
                            className="form-input"
                            placeholder="e.g. Arif Setiyawan"
                            value={form.name} onChange={onChange}
                            autoComplete="name"
                        />
                    </div>

                    {/* Email — new field, optional but strongly encouraged */}
                    <div className="form-group">
                        <label className="form-label" htmlFor="email">
                            Email Address
                            <span style={{ color: 'var(--text-muted)', fontWeight: 400, marginLeft: 6, fontSize: '0.8rem' }}>
                                (optional — for order confirmation)
                            </span>
                        </label>
                        <input
                            id="email" name="email" type="email"
                            className={`form-input ${form.email && !emailOk ? styles.inputError : ''}`}
                            placeholder="e.g. arif@email.com"
                            value={form.email} onChange={onChange}
                            autoComplete="email"
                        />
                        {form.email && !emailOk && (
                            <p className={styles.validationHint}>Please enter a valid email address</p>
                        )}
                    </div>

                    {/* WhatsApp */}
                    <div className="form-group">
                        <label className="form-label" htmlFor="whatsapp">WhatsApp Number *</label>
                        <input
                            id="whatsapp" name="whatsapp" type="tel"
                            className="form-input"
                            placeholder="+62 812 3456 7890"
                            value={form.whatsapp} onChange={onChange}
                            autoComplete="tel"
                        />
                    </div>

                    <Link
                        href={paymentHref}
                        className={`btn btn-primary btn-lg btn-full ${!isValid ? styles.disabled : ''}`}
                        aria-disabled={!isValid}
                        id="checkout-to-payment-btn"
                        onClick={handleProceed}
                    >
                        Proceed to Payment →
                    </Link>

                    {!isValid && (
                        <p className={styles.validationHint}>Fill your name and WhatsApp to continue</p>
                    )}

                    <Link href={`/cart`} className={styles.back}>← Back to Cart</Link>
                </div>

                {/* Order summary */}
                <div className={styles.summaryCard}>
                    <h3 className={styles.summaryTitle}>Order Summary</h3>

                    <div className={styles.summaryCourse}>
                        <div className={styles.summaryIcon} style={{ background: course.iconBg }}>{course.icon}</div>
                        <div>
                            <p className={styles.summaryName}>{displayTitle}</p>
                            <p className={styles.summaryMeta}>Live Session · 📅 {course.nextSession}</p>
                        </div>
                    </div>

                    <div className={styles.summaryDivider} />

                    <div className={styles.priceLine}>
                        <span><Translate tKey="summary.total" defaultText="Total Price" /></span>
                        <span className={styles.totalAmt}>{displayPrice}</span>
                    </div>

                    {/* Registration notice */}
                    <div style={{
                        marginTop: 16,
                        padding: '12px 14px',
                        background: 'rgba(79,70,229,0.06)',
                        borderRadius: 10,
                        fontSize: '0.8rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.5,
                        borderLeft: '3px solid #4F46E5',
                    }}>
                        🔐 Your account is created automatically during checkout. No separate registration needed.
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function CheckoutPage({ params }: Props) {
    const { slug } = use(params);
    const course = getCourseBySlug(slug);

    if (!course) return null;

    return (
        <div className={styles.page}>
            <div className="container">
                <Suspense fallback={<div style={{ padding: '40px', textAlign: 'center' }}>Loading checkout form...</div>}>
                    <CheckoutForm course={course} slug={slug} />
                </Suspense>
            </div>
        </div>
    );
}
