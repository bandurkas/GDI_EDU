'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/components/CartContext';
import { useLanguage } from '@/components/LanguageContext';
import styles from './page.module.css';

export default function CartPage() {
    const { cart, removeFromCart, clearCart } = useCart();
    const { language, t } = useLanguage();
    const isID = language === 'id';
    const [agreed, setAgreed] = useState(false);

    const formatPrice = (priceIDR: number, priceMYR: number) =>
        isID
            ? `Rp ${priceIDR.toLocaleString('id-ID')}`
            : `RM ${priceMYR.toLocaleString('en-MY')}`;

    const subtotalIDR = cart.reduce((sum, item) => sum + item.priceIDR, 0);
    const subtotalMYR = cart.reduce((sum, item) => sum + item.priceMYR, 0);
    const subtotalDisplay = isID
        ? `Rp ${subtotalIDR.toLocaleString('id-ID')}`
        : `RM ${subtotalMYR.toLocaleString('en-MY')}`;

    if (cart.length === 0) {
        return (
            <div className={styles.page}>
                <div className={styles.emptyState}>
                    <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                        <line x1="3" y1="6" x2="21" y2="6" />
                        <path d="M16 10a4 4 0 01-8 0" />
                    </svg>
                    <h2 className={styles.emptyTitle}>Your cart is empty</h2>
                    <p className={styles.emptySub}>Add a course to get started</p>
                    <Link href="/courses" className={styles.browseBtn}>Browse Courses →</Link>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            {/* Header */}
            <div className={styles.header}>
                <div className={styles.headerLeft}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                        <line x1="3" y1="6" x2="21" y2="6" />
                        <path d="M16 10a4 4 0 01-8 0" />
                    </svg>
                    <h1 className={styles.title}>Your Shopping Cart</h1>
                </div>
                <button className={styles.emptyCartBtn} onClick={clearCart} aria-label="Empty cart">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                        <path d="M10 11v6M14 11v6" />
                        <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
                    </svg>
                    Empty Cart
                </button>
            </div>

            {/* Body */}
            <div className={styles.body}>
                {/* Left — Item list */}
                <div className={styles.itemList}>
                    {cart.map((item) => (
                        <div key={item.tierId} className={styles.cartItem}>
                            <div className={styles.itemInfo}>
                                <p className={styles.itemName}>{item.courseTitle}</p>
                                <p className={styles.itemEach}>
                                    {formatPrice(item.priceIDR, item.priceMYR)} EACH
                                </p>
                            </div>
                            <div className={styles.itemRight}>
                                <p className={styles.itemPrice}>{formatPrice(item.priceIDR, item.priceMYR)}</p>
                                <button
                                    className={styles.removeBtn}
                                    onClick={() => removeFromCart(item.tierId)}
                                    aria-label={`Remove ${item.courseTitle}`}
                                >
                                    ×
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Right — Order Summary */}
                <div className={styles.summary}>
                    <h2 className={styles.summaryTitle}>Order Summary</h2>

                    <div className={styles.summaryRows}>
                        {cart.map((item) => (
                            <div key={item.tierId} className={styles.summaryRow}>
                                <span className={styles.summaryLabel}>{item.courseTitle}</span>
                                <span className={styles.summaryValue}>{formatPrice(item.priceIDR, item.priceMYR)}</span>
                            </div>
                        ))}
                    </div>

                    <div className={styles.divider} />

                    <div className={styles.summaryRow}>
                        <span className={styles.summaryLabel}>Subtotal</span>
                        <span className={styles.summaryValue}>{subtotalDisplay}</span>
                    </div>
                    <div className={styles.summaryRow}>
                        <span className={styles.summaryLabel}>Tax</span>
                        <span className={styles.summaryValue}>{isID ? 'Rp 0' : 'RM 0'}</span>
                    </div>

                    <div className={styles.divider} />

                    <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                        <span>Total</span>
                        <span className={styles.totalAmount}>{subtotalDisplay}</span>
                    </div>

                    {/* Refund Policy */}
                    <label className={styles.policyRow}>
                        <button
                            type="button"
                            role="checkbox"
                            aria-checked={agreed}
                            className={`${styles.policyCheck} ${agreed ? styles.policyChecked : ''}`}
                            onClick={() => setAgreed((v) => !v)}
                        >
                            {agreed && (
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                            )}
                        </button>
                        <span>
                            I agree to the{' '}
                            <Link href="/faq" className={styles.policyLink}>Refund Policy →</Link>
                        </span>
                    </label>

                    {/* Pay Now — routes to individual course payment if single item, or first item if multiple */}
                    {cart.map((item, i) => (
                        i === 0 ? (
                            <Link
                                key={item.tierId}
                                href={agreed ? `/courses/${item.courseSlug}/payment?tierId=${item.tierId}` : '#'}
                                className={`${styles.payBtn} ${!agreed ? styles.payBtnDisabled : ''}`}
                                aria-disabled={!agreed}
                                onClick={(e) => { if (!agreed) e.preventDefault(); }}
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                                    <line x1="1" y1="10" x2="23" y2="10" />
                                </svg>
                                Pay Now →
                            </Link>
                        ) : null
                    ))}

                    {cart.length > 1 && (
                        <p className={styles.multiNote}>
                            💡 Courses are paid individually. After paying for the first course, return here to pay for the next.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
