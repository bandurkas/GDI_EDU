import { Metadata } from 'next';
import Link from 'next/link';
import { Translate } from '@/components/ClientTranslations';
import CourseCardLazy from '@/components/CourseCardLazy';
import HomeFAQ from '@/components/HomeFAQ';
import { courses } from '@/data/courses';
import styles from './page.module.css';

// CourseCard is lazily loaded via CourseCardLazy (client wrapper with dynamic import)
// This keeps the heavy CourseCard JS bundle out of the initial render path
const CourseCard = CourseCardLazy;

export const metadata: Metadata = {
    title: 'GDI FutureWorks | Get Hired in Tech — Live Courses by Industry Experts',
    description: 'Live IT training by engineers from Google, Microsoft & Tokopedia. Build real projects, earn a certificate, and get job-ready in 4 weeks.',
};

// ── STATIC DATA ──────────────────────────────────────────────────────────────

const proofCompanies = ['Google', 'Microsoft', 'Gojek', 'Tokopedia', 'Grab', 'Mars'];




const instructors = [
    {
        name: 'Arman Rahman',
        role: 'Senior Data Analyst',
        company: 'Google',
        initials: 'AR',
        gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
        tools: ['Python', 'BigQuery', 'Looker'],
        course: 'Data Analytics',
    },
    {
        name: 'Dian Pratiwi',
        role: 'Senior Software Engineer',
        company: 'Tokopedia',
        initials: 'DP',
        gradient: 'linear-gradient(135deg, #11998e, #38ef7d)',
        tools: ['Python', 'Django', 'AWS'],
        course: 'Python',
    },
    {
        name: 'Siti Nurhaliza',
        role: 'Creative Director & AI Lead',
        company: 'Grab',
        initials: 'SN',
        gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
        tools: ['Midjourney', 'Figma', 'DALL-E'],
        course: 'Graphic Design & AI',
    },
    {
        name: 'Rizky Firmansyah',
        role: 'AI Engineering Lead',
        company: 'Microsoft',
        initials: 'RF',
        gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
        tools: ['OpenAI', 'LangChain', 'Azure'],
        course: 'LLM Engineering',
    },
];

const testimonials = [
    {
        name: 'Arif Setiyawan',
        before: 'Office admin with no tech background',
        after: 'Junior Data Analyst at a Jakarta startup',
        quote: 'After the course I built my first dashboard and landed a data analyst role within 3 weeks.',
        outcome: '🎯 Hired in 3 weeks',
        course: 'Data Analytics',
        initials: 'AS',
        gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
        flag: '🇮🇩',
    },
    {
        name: 'Mei Rahayu',
        before: 'Business analyst doing manual Excel reports',
        after: 'Python Automation Specialist — same company, 40% pay rise',
        quote: 'Python finally clicked. I automated half my monthly reporting. My boss noticed immediately.',
        outcome: '💰 40% salary increase',
        course: 'Python for Professionals',
        initials: 'MR',
        gradient: 'linear-gradient(135deg, #11998e, #38ef7d)',
        flag: '🇲🇾',
    },
    {
        name: 'Budi Santoso',
        before: 'Freelance designer, losing clients to cheaper competitors',
        after: 'AI-augmented designer charging 3× his previous rate',
        quote: 'By day 2 I was creating assets I used in actual client projects. Nothing comes close.',
        outcome: '📈 Revenue tripled in 2 months',
        course: 'Graphic Design with AI',
        initials: 'BS',
        gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
        flag: '🇮🇩',
    },
];

const cohorts = [
    { course: 'Data Analytics', date: 'Mar 12–13', seatsLeft: 3, slug: 'data-analytics', color: '#667eea' },
    { course: 'Python for Pros', date: 'Mar 14–15', seatsLeft: 5, slug: 'python-programming', color: '#11998e' },
    { course: 'AI Design', date: 'Mar 15–16', seatsLeft: 6, slug: 'graphic-design-ai', color: '#f093fb' },
    { course: 'LLM Engineering', date: 'Mar 18–19', seatsLeft: 4, slug: 'llm-ai-engineering', color: '#4facfe' },
];

const trustBadges = [
    { icon: '🎥', label: 'Live Expert Sessions' },
    { icon: '🛠️', label: 'Real Projects Included' },
    { icon: '🎓', label: 'Certificate of Completion' },
    { icon: '🚀', label: 'Job-Ready in 4 Weeks' },
    { icon: '🌏', label: 'Southeast Asia & Remote' },
];

// ─────────────────────────────────────────────────────────────────────────────

export default function HomePage() {
    return (
        <div className={styles.page}>

            {/* ── HERO ── */}
            <section className={styles.heroSection}>
                <div className={styles.heroContainer}>
                    <div className={styles.trustBadge}>
                        <span className={styles.heroIcon}>🌟</span>
                        <span><Translate tKey="hero.badge" /></span>
                    </div>

                    <h1 className={styles.heroTitle}>
                        <Translate tKey="hero.title1" /><br />
                        <span className={styles.highlight}><Translate tKey="hero.title2" /></span>
                    </h1>

                    <p className={styles.heroSubhead}>
                        <Translate tKey="hero.subhead" />
                    </p>

                    <div className={styles.ctaGroup}>
                        <a href="#courses" className={`${styles.btnPrimary} ${styles.btnLarge}`}>
                            <Translate tKey="hero.cta1" />
                        </a>
                        <a
                            href="https://wa.me/6282261900194"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.btnWa}
                        >
                            💬 <Translate tKey="hero.cta2" />
                        </a>
                    </div>

                    {/* Stats Infographic */}
                    <div className={styles.heroStats}>
                        <div className={styles.heroStat}>
                            <span className={styles.heroStatNum}>500+</span>
                            <span className={styles.heroStatLabel}>Career Switchers Enrolled</span>
                        </div>
                        <div className={styles.heroStatDivider} />
                        <div className={styles.heroStat}>
                            <span className={styles.heroStatNum}>4h</span>
                            <span className={styles.heroStatLabel}>Total Course Length</span>
                        </div>
                        <div className={styles.heroStatDivider} />
                        <div className={styles.heroStat}>
                            <span className={styles.heroStatNum}>12</span>
                            <span className={styles.heroStatLabel}>Max Seats Per Cohort</span>
                        </div>
                        <div className={styles.heroStatDivider} />
                        <div className={styles.heroStat}>
                            <span className={styles.heroStatNum}>100%</span>
                            <span className={styles.heroStatLabel}>Money-Back Guarantee</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SOCIAL PROOF BAR ── */}
            <div className={styles.proofBar}>
                <div className={styles.proofBarInner}>
                    <span className={styles.proofBarLabel}><Translate tKey="proof.bar" />:</span>
                    {proofCompanies.map((c) => (
                        <span key={c} className={styles.proofLogo}>{c}</span>
                    ))}
                </div>
            </div>



            {/* ── COURSES ── */}
            <section className={styles.coursesSection} id="courses">
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <p className={styles.sectionLabel}><Translate tKey="courses.sub" /></p>
                        <h2 className={styles.sectionH2}><Translate tKey="courses.h2" /></h2>
                    </div>
                    <div className="grid-2">
                        {courses.map((course) => <CourseCard key={course.id} course={course} />)}
                    </div>
                    <div className={styles.coursesFooter}>
                        <p>Not sure which course is right for you?</p>
                        <Link href="/contact" className={styles.advisorLink}>Talk to an Advisor →</Link>
                    </div>
                </div>
            </section>

            {/* ── GREAT ENGLISH × iTTi FEATURED CARD ── */}
            <section className={styles.greatEnglishSection}>
                <div className="container">
                    <div className={styles.greatEnglishCard}>
                        <div className={styles.geBadge}>Special Partnership</div>
                        <h2 className={styles.geTitle}>Great English &amp; iTTi</h2>
                        <p className={styles.geDesc}>
                            Study English with a clear goal — become confident, fluent, and fully
                            prepared to pass internationally recognized TESOL / TEFL certification.
                            Taught by experts, recognized in 140+ countries.
                        </p>
                        <Link href="/great-english" className={styles.geBtn}>
                            Discover the Opportunity →
                        </Link>
                    </div>
                </div>
            </section>


            {/* ── TESTIMONIALS ── */}
            <section className={styles.testimonialsSection}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <p className={styles.sectionLabel}><Translate tKey="test.sub" /></p>
                        <h2 className={styles.sectionH2}><Translate tKey="test.h2" /></h2>
                    </div>
                    <div className={styles.testimonialsGrid}>
                        {testimonials.map((t) => (
                            <div key={t.name} className={styles.testimonialCard}>
                                <div className={styles.tStars}>★★★★★</div>
                                <p className={styles.tQuote}>&ldquo;{t.quote}&rdquo;</p>
                                <div className={styles.tBeforeAfter}>
                                    <div>
                                        <span className={styles.tLabel}><Translate tKey="test.before" /></span>
                                        <p className={styles.tState}>{t.before}</p>
                                    </div>
                                    <div className={styles.tArrow}>→</div>
                                    <div>
                                        <span className={styles.tLabel}><Translate tKey="test.after" /></span>
                                        <p className={styles.tState}>{t.after}</p>
                                    </div>
                                </div>
                                <div className={styles.tOutcomeMetric}>{t.outcome}</div>
                                <div className={styles.tMeta}>
                                    <div className={styles.tAvatar} style={{ background: t.gradient }}>{t.initials}</div>
                                    <div>
                                        <p className={styles.tName}>{t.flag} {t.name}</p>
                                        <p className={styles.tCourse}>{t.course}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── COHORT URGENCY ── */}
            <section className={styles.cohortSection} id="cohort">
                <div className="container">
                    <div className={styles.sectionHeader} style={{ color: 'white' }}>
                        <p className={styles.cohortLabel}><Translate tKey="cohort.sub" /></p>
                        <h2 className={styles.cohortH2}><Translate tKey="cohort.h2" /></h2>
                    </div>
                    <div className={styles.cohortGrid}>
                        {cohorts.map((c) => (
                            <div key={c.slug} className={styles.cohortCard}>
                                <div className={styles.cohortTop}>
                                    <span className={styles.cohortCourseName}>{c.course}</span>
                                    <span className={styles.cohortUrgency} style={{ background: c.seatsLeft <= 3 ? '#ef4444' : '#f59e0b' }}>
                                        {c.seatsLeft} <Translate tKey="cohort.seats" />
                                    </span>
                                </div>
                                <p className={styles.cohortDate}>📅 {c.date}</p>
                                <p className={styles.cohortFormat}><Translate tKey="cohort.format" /></p>
                                <Link href={`/courses/${c.slug}/schedule`} className={styles.cohortCta}>
                                    <Translate tKey="cohort.cta" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── WHY US ── */}
            <section className={styles.diffSection}>
                <div className="container">
                    <h2><Translate tKey="diff.h2" /></h2>
                    <div className={styles.benefitsGrid}>
                        {[
                            ['benefit1.title', 'benefit1.desc', '🏢'],
                            ['benefit2.title', 'benefit2.desc', '⚡'],
                            ['benefit3.title', 'benefit3.desc', '👥'],
                            ['benefit4.title', 'benefit4.desc', '🗺️'],
                            ['benefit5.title', 'benefit5.desc', '🚀'],
                            ['benefit6.title', 'benefit6.desc', '🤝'],
                        ].map(([tk, dk, icon]) => (
                            <div key={tk} className={styles.benefit}>
                                <div className={styles.benefitIconEmoji}>{icon}</div>
                                <div>
                                    <strong><Translate tKey={tk} /></strong>
                                    <p><Translate tKey={dk} /></p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 3-STEP ENROLLMENT ── */}
            <section className={styles.enrollStepsSection} id="enroll">
                <div className="container">
                    <h2><Translate tKey="enroll.h2" /></h2>
                    <p className={styles.enrollSubtitle}><Translate tKey="enroll.sub" /></p>
                    <div className={styles.stepsWrapper}>
                        {[
                            { num: '1', h: 'step1.h3', p: 'step1.p' },
                            { num: '2', h: 'step2.h3', p: 'step2.p' },
                            { num: '3', h: 'step3.h3', p: 'step3.p' },
                        ].map(({ num, h, p }) => (
                            <div key={num} className={styles.step}>
                                <div className={styles.stepNumber}>{num}</div>
                                <h3><Translate tKey={h} /></h3>
                                <p><Translate tKey={p} /></p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── MINI FAQ ── */}
            <HomeFAQ />



            {/* ── FINAL CTA ── */}
            <section className={styles.finalCta}>
                <div className="container">
                    <h2>
                        <Translate tKey="cta.h2" /><br />
                        <Translate tKey="cta.h2b" />
                    </h2>
                    <p><Translate tKey="cta.p" /></p>
                    <div className={styles.ctaAction}>
                        <a href="#courses" className={styles.btnPrimaryWhite}>
                            <Translate tKey="cta.btn" />
                        </a>
                        <a href="https://wa.me/6282261900194" target="_blank" rel="noopener noreferrer" className={styles.ctaWaBtn}>
                            💬 Chat an Advisor
                        </a>
                    </div>
                    <p className={styles.guarantee}>
                        <span style={{ fontSize: '1.25rem' }}>🔒</span>{' '}
                        <Translate tKey="cta.guarantee" />
                    </p>
                </div>
            </section>

        </div>
    );
}
