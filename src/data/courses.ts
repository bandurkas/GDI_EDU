export interface Instructor {
    name: string;
    role: string;
    company: string;
    experience: string;
    credentials: string[];
    initials: string;
    accentColor: string;
    bgGradient: string;
}

export interface Schedule {
    id: string;
    date: string;
    dayOfWeek: string;
    month: string;
    day: number;
    time: string;
    timeEnd: string;
    seatsLeft: number;
}

export interface SyllabusSession {
    title: string;
    items: string[];
}

export interface SyllabusDetails {
    sessions: SyllabusSession[];
    project: string;
    careerOutcomes: {
        roles: string[];
    };
}

export interface CourseDrawerData {
    intro: string;
    whoFor: { title: string; description: string }[];
    whatYouGet: { title: string; description: string }[];
    careerData: {
        title: string;
        jobsCount: string;
        salary: string;
    };
    syllabusDetails: { title: string; items: string[] }[];
    pricingTiers: { id: string; title: string; subtitle: string; duration: string; price: string; priceValueIDR: number; priceValueMYR: number; format: string }[];
}

export interface Course {
    id: string;
    slug: string;
    category: string;
    title: string;
    subtitle: string;
    description: string;
    programTier?: 'Mini Course' | 'Regular Program' | string;
    icon: string;
    iconBg: string;
    imageIcon?: string;
    duration: string;
    format: string;
    rating: number;
    studentsCount: number;
    nextSession: string;
    seatsLeft: number;
    targetRoles: string[];
    priceMYR: number;
    originalPriceMYR: number;
    priceIDR: number;
    originalPriceIDR: number;
    outcomes: string[];
    whoFor: string[];
    whatYouGet: string[];
    whyWorthIt: string[];
    instructor: Instructor;
    schedules: Schedule[];
    tags: string[];
    testimonialQuote: string;
    testimonialAuthor: string;
    syllabusDetails: SyllabusDetails;
    drawerContent?: {
        id: CourseDrawerData;
        en: CourseDrawerData;
    };
}

// --- SHARED DRAWER CONTENT ---

const dataAnalyticsDrawerContent = {
    id: {
        intro: 'Data Analis adalah program pelatihan analisis data (online) yang dirancang untuk membekali kamu dengan keterampilan data visualization dan exploratory data analysis sesuai kebutuhan industri. Dalam kursus data analyst ini, kamu akan belajar fundamental data, SQL, Python, Business Metrics & KPI, hingga pembuatan dashboard dengan Power BI & Tableau. Setiap materi dibimbing langsung oleh praktisi expert untuk membantu penyusunan portofolio siap kerja.',
        whoFor: [
            { title: 'Mahasiswa', description: 'Persiapkan karir mu sejak dini dengan skill yang relevan di dunia kerja saat ini.' },
            { title: 'Fresh Graduate', description: 'Raih karir impianmu dengan bimbingan intensif yang dilengkapi penyaluran kerja.' },
            { title: 'Career Switcher', description: 'Mulai karier baru yang sesuai dengan passion-mu tanpa perlu pengalaman sebelumnya.' },
            { title: 'Pekerja Profesional', description: 'Upgrade karier lewat program belajar yang disesuaikan dengan kebutuhan industri.' }
        ],
        whatYouGet: [
            { title: 'Mempelajari Semua Keterampilan', description: 'Apapun yang dibutuhkan untuk menjadi seorang Data Analyst, mulai dari tools sampai proses, akan Anda dapatkan.' },
            { title: 'Sesi Live dengan Mentor', description: 'Para mentor akan memberikan feedback dan insight yang dipersonalisasi untuk perkembangan kemampuan Anda.' },
            { title: 'Bangun Portofolio Mengesankan', description: 'Tugas dan proyek yang Anda kerjakan selama kursus berlangsung dapat menjadi bahan untuk portofolio awal.' }
        ],
        careerData: { title: 'Data Analyst: profesi bernilai yang terus berkembang', jobsCount: '2.000+', salary: 'Rp15.000.000' },
        syllabusDetails: [
            { title: '1. Data Analytics', items: ['Siapa Data Analyst dan Apa yang Dilakukan', 'Perusahaan yang Membutuhkan Data Analytics', 'Keterampilan yang dibutuhkan untuk menjadi Data Analyst'] },
            { title: '2. Analisis Data di Excel', items: ['Pengantar Excel: Fungsi', 'Rumus, Fungsi, dan Diagram Utama', 'Selesaikan Kasus Bisnis dengan Bantuan Excel'] },
            { title: '3. SQL dan Bekerja dengan Database', items: ['Pengantar SQL: Definisi, Tujuan dan Penggunaan', 'Instruksi Dasar SQL: Menulis Query di Database dengan Menggunakan SQL', 'Selesaikan Kasus Bisnis dengan Bantuan SQL'] },
            { title: '4. Otomatisasi Analitik Menggunakan Python', items: ['Instalasi Python dan Pandas', 'Dasar-dasar Pemrograman (Variabel, Operasi, Pernyataan Bersyarat, For Loops)', 'Fungsi dan Struktur Data di Python', 'Data Mungling, Visualisasi Data, Uji Statistik'] },
            { title: '5. Visualisasi Data dengan Google Data Studio', items: ['Pengantar Visualisasi Data: Definisi, Tujuan dan Penggunaan', 'Pilihan Konsep Visual yang Efektif', 'Membuat Visualisasi Data dengan Bantuan Google Data Studio'] }
        ],
        pricingTiers: [
            { id: 'da-basic', title: 'Mini Course Basic Data Analis', subtitle: 'Basic data full Excel', duration: '3 jam', price: 'Rp 300.000', priceValueIDR: 300000, priceValueMYR: 85, format: 'Online' },
            { id: 'da-intermediate', title: 'Mini Course Intermediate Data Analis', subtitle: 'SQL & Python', duration: '5 jam', price: 'Rp 500.000', priceValueIDR: 500000, priceValueMYR: 140, format: 'Online' },
            { id: 'da-advanced', title: 'Reguler Program Advanced Data Analis', subtitle: 'SQL, Python and Tableau/Looker studio', duration: '4 Bulan (2 jam/week)', price: 'Rp 4.000.000', priceValueIDR: 4000000, priceValueMYR: 1100, format: 'Online' }
        ]
    },
    en: {
        intro: 'An online data analysis training program designed to equip you with data visualization and exploratory data analysis skills tailored to industry needs. In this course, you will learn data fundamentals, SQL, Python, Business Metrics & KPIs, and dashboard creation. Each module is guided directly by expert practitioners to help you build a job-ready portfolio.',
        whoFor: [
            { title: 'Students', description: 'Prepare for your career early with skills that are relevant to today\'s professional world.' },
            { title: 'Fresh Graduates', description: 'Achieve your dream career with intensive guidance and job placement support.' },
            { title: 'Career Switchers', description: 'Start a new career that aligns with your passion—no prior experience required.' },
            { title: 'Professionals', description: 'Level up your career through a learning program tailored to industry demands.' }
        ],
        whatYouGet: [
            { title: 'Master All Essential Skills', description: 'Everything you need to become a Data Analyst, from tools to processes, is covered.' },
            { title: 'Live Sessions with Mentors', description: 'Mentors provide personalized feedback and insights to accelerate your skill development.' },
            { title: 'Build an Impressive Portfolio', description: 'Tasks and projects completed during the course can serve as the foundation of your professional portfolio.' }
        ],
        careerData: { title: 'Data Analyst: A High-Value, Ever-Growing Profession', jobsCount: '2,000+', salary: 'IDR 15,000,000' },
        syllabusDetails: [
            { title: '1. Data Analytics', items: ['Who is a Data Analyst and what do they do?', 'Companies that require Data Analytics', 'Essential skills to become a Data Analyst'] },
            { title: '2. Data Analysis in Excel', items: ['Introduction to Excel: Core Functions', 'Key Formulas, Functions, and Charts', 'Solving Business Cases using Excel'] },
            { title: '3. SQL and Working with Databases', items: ['Introduction to SQL: Definition, Purpose, and Usage', 'Basic SQL Instructions: Writing queries using SQL', 'Solving Business Cases using SQL'] },
            { title: '4. Analytics Automation Using Python', items: ['Python and Pandas Installation', 'Programming Fundamentals (Variables, Operations, Conditional Statements, For Loops)', 'Functions and Data Structures in Python', 'Data Munging, Data Visualization, and Statistical Testing'] },
            { title: '5. Data Visualization with Google Data Studio', items: ['Introduction to Data Visualization: Definition, Purpose, and Usage', 'Choosing Effective Visual Concepts', 'Creating Data Visualizations using Google Data Studio'] }
        ],
        pricingTiers: [
            { id: 'da-basic', title: 'Mini Course: Basic Data Analyst', subtitle: 'Basic Data (Full Excel)', duration: '3 Hours', price: 'IDR 300,000', priceValueIDR: 300000, priceValueMYR: 85, format: 'Online' },
            { id: 'da-intermediate', title: 'Mini Course: Intermediate', subtitle: 'SQL & Python', duration: '5 Hours', price: 'IDR 500,000', priceValueIDR: 500000, priceValueMYR: 140, format: 'Online' },
            { id: 'da-advanced', title: 'Regular Program: Advanced', subtitle: 'SQL, Python, and Tableau/Looker Studio', duration: '4 Months (2 hrs/week)', price: 'IDR 4,000,000', priceValueIDR: 4000000, priceValueMYR: 1100, format: 'Online' }
        ]
    }
};

const graphicDesignDrawerContent = {
    id: {
        intro: 'Graphic designer merupakan sebuah pekerjaan menciptakan ilustrasi, tipografi, fotografi, atau grafis motion baik untuk penerbit maupun media cetak dan elektronik. Seorang graphic designer bertanggung jawab atas tampilan pada media promosi suatu produk. Menjadi seorang graphic designer tidak harus jago menggambar, dengan AI dan tools modern, kamu bisa menguasai komunikasi visual dengan cepat.',
        whoFor: [
            { title: 'Mahasiswa', description: 'Persiapkan karir mu sejak dini dengan skill yang relevan di dunia kerja saat ini.' },
            { title: 'Fresh Graduate', description: 'Raih karir impianmu dengan bimbingan intensif yang dilengkapi penyaluran kerja.' },
            { title: 'Career Switcher', description: 'Mulai karier baru yang sesuai dengan passion-mu tanpa perlu pengalaman sebelumnya.' },
            { title: 'Pekerja Profesional', description: 'Upgrade karier lewat program belajar yang disesuaikan dengan kebutuhan industri.' }
        ],
        whatYouGet: [
            { title: 'Mempelajari Semua Keterampilan', description: 'Apapun yang dibutuhkan untuk menjadi seorang Graphic Design, mulai dari tools sampai proses, akan Anda dapatkan.' },
            { title: 'Sesi Live dengan Mentor', description: 'Para mentor akan memberikan feedback dan insight yang dipersonalisasi untuk perkembangan kemampuan Anda.' },
            { title: 'Bangun Portofolio Mengesankan', description: 'Tugas dan proyek yang Anda kerjakan selama kursus berlangsung dapat menjadi bahan untuk portofolio awal.' }
        ],
        careerData: { title: 'Graphic Design: profesi bernilai yang terus berkembang', jobsCount: '3.000+', salary: 'Rp15.000.000' },
        syllabusDetails: [
            { title: '1. Mengenal Graphic Design', items: ['Apa yang dilakukan seorang desainer grafis', 'Apa saja yang harus dikuasai oleh desainer grafis', 'Memahami Proses dan Langkah Desain Grafis'] },
            { title: '2. Dasar - dasar Adobe', items: ['Pengenalan Adobe', 'Cara membuat sebuah objek', 'Cara bekerja dengan banyak objek'] },
            { title: '3. Dasar-dasar Tipografi', items: ['Struktur Dasar Tipografi', 'Hirarki tipografi', 'Tipografi dalam industri kreatif'] },
            { title: '4. Dasar-dasar Bentuk dan Warna', items: ['Pengenalan Bentuk', 'Memahami kontras visual', 'Tanda, Ikon, dan Simbol', 'Negatif/Positif, Gambar/Dasar', 'Bekerja dengan warna', 'Irama dan Pola'] },
            { title: '5. Dasar-dasar Komposisi', items: ['Pengertian Komposisi', 'Semua tentang kontras', 'Bekerja dengan gambar', 'Menyatukan semuanya'] },
            { title: '6. Merancang Logo Perusahaan', items: ['Hal penting saat membuat logo', 'Mengeksplorasi brief dan alat-alat', 'Membuat ikon pola di Adobe Illustrator'] },
            { title: '7. Cara membuat portofolio', items: ['Mempersiapkan Portofolio Anda', 'CV di Portofolio Anda', 'Merancang Portofolio Anda', 'Tip untuk Portofolio Anda'] }
        ],
        pricingTiers: [
            { id: 'gd-canva', title: 'Mini Course Canva with AI', subtitle: 'Pembelajaran Desain menggunakan Canva dan penggunaan AI', duration: '3 jam', price: 'Rp 300.000', priceValueIDR: 300000, priceValueMYR: 85, format: 'Online' },
            { id: 'gd-intermediate', title: 'Mini Course Graphic Design Intermediate', subtitle: 'Adobe Photoshop dan Desain with AI', duration: '5 jam', price: 'Rp 500.000', priceValueIDR: 500000, priceValueMYR: 140, format: 'Online' },
            { id: 'gd-advanced', title: 'Regular Program Graphic Design Advanced', subtitle: 'Adobe Photoshop, Illustrator', duration: '4 Bulan (2 jam/week)', price: 'Rp 4.000.000', priceValueIDR: 4000000, priceValueMYR: 1100, format: 'Online' }
        ]
    },
    en: {
        intro: 'A Graphic Designer creates illustrations, typography, photography, or motion graphics for print and digital media. They are responsible for the visual presentation of a product. You don\'t necessarily need to be an expert illustrator; with AI and modern tools, you can master visual communication rapidly.',
        whoFor: [
            { title: 'Students', description: 'Kickstart your career early with skills relevant to today’s job market.' },
            { title: 'Fresh Graduates', description: 'Land your dream job with intensive guidance and job placement support.' },
            { title: 'Career Switchers', description: 'Start a new career aligned with your passion, no prior experience needed.' },
            { title: 'Professionals', description: 'Elevate your career through a learning program tailored to industry needs.' }
        ],
        whatYouGet: [
            { title: 'Master Essential Skills', description: 'Gain everything you need to become a Graphic Designer, from industry-standard tools to professional workflows.' },
            { title: 'Live Sessions with Mentors', description: 'Receive personalized feedback and insights to accelerate your professional growth.' },
            { title: 'Build an Impressive Portfolio', description: 'Transform your course assignments and projects into a professional portfolio to showcase your talent.' }
        ],
        careerData: { title: 'Graphic Design: A High-Value, Growing Profession', jobsCount: '3,000+', salary: 'IDR 15,000,000' },
        syllabusDetails: [
            { title: '1. Introduction to Graphic Design', items: ['What does a Graphic Designer do?', 'Essential skills for a Graphic Designer', 'Understanding the Graphic Design process'] },
            { title: '2. Adobe Fundamentals', items: ['Introduction to Adobe Suite', 'Creating objects', 'Working with multiple objects'] },
            { title: '3. Typography Essentials', items: ['Typography structure', 'Typographic hierarchy', 'Typography in the creative industry'] },
            { title: '4. Shape and Color Fundamentals', items: ['Introduction to shapes', 'Understanding visual contrast', 'Signs, Icons, and Symbols', 'Negative/Positive space', 'Working with color', 'Rhythm and Patterns'] },
            { title: '5. Composition Essentials', items: ['Principles of composition', 'Mastering contrast', 'Working with imagery', 'Bringing it all together'] },
            { title: '6. Logo Design & Visual Elements', items: ['Key principles of logo design', 'Exploring design briefs and tools', 'Icon creation and Adobe Illustrator patterns'] },
            { title: '7. Portfolio Development', items: ['Portfolio preparation', 'Integrating your CV', 'Designing your portfolio', 'Pro-tips for a standout portfolio'] }
        ],
        pricingTiers: [
            { id: 'gd-canva', title: 'Mini Course: Canva with AI', subtitle: 'Design with Canva & AI tools', duration: '3 Hours', price: 'IDR 300,000', priceValueIDR: 300000, priceValueMYR: 85, format: 'Online' },
            { id: 'gd-intermediate', title: 'Mini Course: Intermediate', subtitle: 'Adobe Photoshop & Design with AI', duration: '5 Hours', price: 'IDR 500,000', priceValueIDR: 500000, priceValueMYR: 140, format: 'Online' },
            { id: 'gd-advanced', title: 'Regular Program: Advanced', subtitle: 'Adobe Photoshop & Illustrator', duration: '4 Months (2 hrs/wk)', price: 'IDR 4,000,000', priceValueIDR: 4000000, priceValueMYR: 1100, format: 'Online' }
        ]
    }
};

const pythonDevDrawerContent = {
    id: {
        intro: 'Python Development adalah pelatihan intensif yang dirancang untuk membekali kamu dengan keterampilan membangun logika aplikasi, server, dan database yang tidak terlihat langsung oleh pengguna. Pelajari mulai dari Javascript dasar, manajemen database, hingga tools seperti Git dan Docker. Melalui program ini, kamu akan membangun portofolio profesional dengan bimbingan mentor expert tanpa perlu pengalaman.',
        whoFor: [
            { title: 'Mahasiswa', description: 'Persiapkan karir mu sejak dini dengan skill yang relevan di dunia kerja saat ini.' },
            { title: 'Fresh Graduate', description: 'Raih karir impianmu dengan bimbingan intensif yang dilengkapi penyaluran kerja.' },
            { title: 'Career Switcher', description: 'Mulai karier baru yang sesuai dengan passion-mu tanpa perlu pengalaman sebelumnya.' },
            { title: 'Pekerja Profesional', description: 'Upgrade karier lewat program belajar yang disesuaikan dengan kebutuhan industri.' }
        ],
        whatYouGet: [
            { title: 'Mempelajari Semua Keterampilan', description: 'Apapun yang dibutuhkan untuk menjadi seorang programmer, mulai dari tools sampai proses, akan Anda dapatkan.' },
            { title: 'Sesi Live dengan Mentor', description: 'Para mentor akan memberikan feedback dan insight yang dipersonalisasi untuk perkembangan kemampuan Anda.' },
            { title: 'Bangun Portofolio Mengesankan', description: 'Tugas dan proyek yang Anda kerjakan selama kursus berlangsung dapat menjadi bahan untuk portofolio awal.' }
        ],
        careerData: { title: 'Backend Developer: profesi solid berpendapatan tinggi', jobsCount: '4.500+', salary: 'Rp18.000.000' },
        syllabusDetails: [
            { title: '1. Introduction to Web Development', items: ['Introduction to Web Development', 'Dasar - dasar Python and Automation', 'Live Coding Class'] },
            { title: '2. Programming with Java/Python', items: ['Algoritma Pemrograman Dasar', 'Sesi Live Coding'] },
            { title: '3. Database Management', items: ['Pengenalan Relational Database', 'Menulis Query dengan SQL', 'Integrasi Database ke Aplikasi'] },
            { title: '4. Server & API Development', items: ['Membangun REST API', 'Authentication dan Security Dasar', 'Deploy Aplikasi ke Cloud Server'] }
        ],
        pricingTiers: [
            { id: 'py-mini', title: 'Mini Course Python', subtitle: 'Python basic and live coding', duration: '5 jam', price: 'Rp 500.000', priceValueIDR: 500000, priceValueMYR: 140, format: 'Online' },
            { id: 'py-advanced', title: 'Reguler Program Python Development Advanced', subtitle: 'Python, Automation and Javascript', duration: '5 Bulan (2 jam/week)', price: 'Rp 5.000.000', priceValueIDR: 5000000, priceValueMYR: 1400, format: 'Online' }
        ]
    },
    en: {
        intro: 'An intensive online training designed to equip you with the skills to build application logic, servers, and databases—the essential "behind-the-scenes" components of technology. Master everything from basic programming and database management to industry-standard tools like Git and Docker. Build a professional portfolio under the guidance of experts—no prior experience required.',
        whoFor: [
            { title: 'Students', description: 'Build your career foundation early with skills highly relevant to today\'s tech landscape.' },
            { title: 'Fresh Graduates', description: 'Land your dream job through intensive guidance and job placement support.' },
            { title: 'Career Switchers', description: 'Pivot to a new career that aligns with your passion—start from scratch with confidence.' },
            { title: 'Professionals', description: 'Upskill and level up your career through a curriculum tailored to current industry demands.' }
        ],
        whatYouGet: [
            { title: 'Master All Essential Skills', description: 'Gain everything you need to become a programmer, from fundamental tools to the complete development process.' },
            { title: 'Live Sessions with Mentors', description: 'Receive personalized feedback and technical insights to accelerate your learning curve.' },
            { title: 'Build an Impressive Portfolio', description: 'Turn assignments and real-world projects into a high-quality portfolio that stands out to recruiters.' }
        ],
        careerData: { title: 'Backend Developer: High Demand & Pay', jobsCount: '4,500+', salary: 'IDR 18,000,000' },
        syllabusDetails: [
            { title: '1. Introduction to Web Development', items: ['Introduction to Web Development', 'Python Fundamentals and Automation', 'Live Coding Class'] },
            { title: '2. Core Programming Logic', items: ['Programming Algorithms', 'Live Coding Sessions'] },
            { title: '3. Database Management', items: ['Intro to Relational Databases', 'Writing Queries with SQL', 'Integrating Databases with Apps'] },
            { title: '4. Server & API Development', items: ['Building REST APIs', 'Basic Authentication & Security', 'Deploying to Cloud Servers'] }
        ],
        pricingTiers: [
            { id: 'py-mini', title: 'Mini Course: Python', subtitle: 'Python Basics and Live Coding', duration: '5 Hours', price: 'IDR 500,000', priceValueIDR: 500000, priceValueMYR: 140, format: 'Online' },
            { id: 'py-advanced', title: 'Regular Program: Python Dev Advanced', subtitle: 'Python, Automation, and JavaScript', duration: '5 Months (2 hrs/week)', price: 'IDR 5,000,000', priceValueIDR: 5000000, priceValueMYR: 1400, format: 'Online' }
        ]
    }
};

export const courses: Course[] = [
    {
        id: '1-basic',
        slug: 'data-analytics-basic',
        category: 'Data Analytics',
        title: 'Basic Data Analyst',
        subtitle: 'Master Excel Fundamentals in 3 Hours',
        description: 'Perfect for beginners. Learn the core data fundamentals and master Excel to solve real business cases. Start your journey into data analytics without any prior IT background.',
        programTier: 'Mini Course',
        icon: '📊',
        iconBg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        imageIcon: '/assets/icons/data.png',
        duration: '3 hours',
        format: 'Online Live',
        rating: 4.8,
        studentsCount: 2150,
        nextSession: 'Mar 12',
        seatsLeft: 10,
        targetRoles: ['Data Entry', 'Junior Analyst', 'Business Admin'],
        priceMYR: 90,
        originalPriceMYR: 180,
        priceIDR: 300000,
        originalPriceIDR: 600000,
        testimonialQuote: 'Clear, concise, and incredibly practical. I learned more about Excel in 3 hours than I did in 3 years of struggling on my own.',
        testimonialAuthor: 'Sari P. — Admin Staff',
        outcomes: [
            'Master core data fundamentals',
            'Write essential Excel formulas & functions',
            'Create simple charts and dashboards',
            'Solve basic business cases with data',
        ],
        whoFor: [
            'Students preparing for careers',
            'Fresh graduates seeking employment',
            'Career switchers without IT background',
            'Professionals upgrading skills',
        ],
        whatYouGet: [
            'Live mentor guidance',
            'Personalized feedback',
            'Real business case experience',
            'Job-ready competencies',
        ],
        whyWorthIt: [
            'Fastest way to learn Excel for business',
            'Taught by active industry professionals',
            'Gain a complete foundational data skillset',
        ],
        instructor: {
            name: 'Arman Rahman',
            role: 'Senior Data Analyst',
            company: 'Global Technology Company',
            experience: '8+ years in enterprise analytics',
            credentials: ['Clients: Google, Microsoft, Mars', 'Certified Data Professional (CDP)'],
            initials: 'AR',
            accentColor: '#667eea',
            bgGradient: 'linear-gradient(135deg, #667eea, #764ba2)',
        },
        schedules: [
            { id: 's1', date: 'Mar 12', dayOfWeek: 'Wed', month: 'Mar', day: 12, time: '19:00', timeEnd: '22:00', seatsLeft: 10 },
            { id: 's2', date: 'Mar 19', dayOfWeek: 'Wed', month: 'Mar', day: 19, time: '19:00', timeEnd: '22:00', seatsLeft: 15 },
        ],
        tags: ['Excel', 'Data Basics', 'Charts', 'Formulas'],
        syllabusDetails: {
            sessions: [
                {
                    title: 'Excel for Analysis',
                    items: [
                        'Formulas & functions',
                        'Charts & dashboards',
                        'Solving business cases'
                    ]
                }
            ],
            project: 'Build a foundational Excel dashboard solving a simulated business problem.',
            careerOutcomes: {
                roles: ['Junior Analyst', 'Admin roles requiring data handling']
            }
        },
        drawerContent: dataAnalyticsDrawerContent
    },
    {
        id: '1-intermediate',
        slug: 'data-analytics-intermediate',
        category: 'Data Analytics',
        title: 'Intermediate Data Analyst',
        subtitle: 'SQL & Python Basics in 5 Hours',
        description: 'Take the next step in your data career. Learn SQL fundamentals for database querying and Python basics for automation and data handling.',
        programTier: 'Mini Course',
        icon: '💻',
        iconBg: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        imageIcon: '/assets/icons/data.png',
        duration: '5 hours',
        format: 'Online Live',
        rating: 4.9,
        studentsCount: 1845,
        nextSession: 'Mar 14–15',
        seatsLeft: 8,
        targetRoles: ['Data Analyst', 'BI Analyst', 'Reporting Analyst'],
        priceMYR: 150,
        originalPriceMYR: 300,
        priceIDR: 500000,
        originalPriceIDR: 1000000,
        testimonialQuote: 'Transitioning from Excel to SQL and Python was intimidating, but this course broke it down perfectly. Highly recommended.',
        testimonialAuthor: 'Bima A. — Marketing Analyst',
        outcomes: [
            'Master SQL fundamentals and querying',
            'Learn Python basics for analytics',
            'Use Pandas for data handling & cleaning',
            'Understand statistical testing fundamentals',
        ],
        whoFor: [
            'Those with basic Excel knowledge',
            'Professionals needing database access skills',
            'Aspiring Data Analysts',
        ],
        whatYouGet: [
            'Live mentor guidance',
            'Personalized feedback',
            'Real business case experience',
            'Job-ready competencies',
        ],
        whyWorthIt: [
            'Bridges the gap between spreadsheets and databases',
            'Taught by active industry professionals',
            'Learn the two most in-demand data languages',
        ],
        instructor: {
            name: 'Arman Rahman',
            role: 'Senior Data Analyst',
            company: 'Global Technology Company',
            experience: '8+ years in enterprise analytics',
            credentials: ['Clients: Google, Microsoft, Mars', 'Certified Data Professional (CDP)'],
            initials: 'AR',
            accentColor: '#4facfe',
            bgGradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
        },
        schedules: [
            { id: 's1', date: 'Mar 14–15', dayOfWeek: 'Fri–Sat', month: 'Mar', day: 14, time: '19:00', timeEnd: '21:30', seatsLeft: 8 },
            { id: 's2', date: 'Mar 21–22', dayOfWeek: 'Fri–Sat', month: 'Mar', day: 21, time: '19:00', timeEnd: '21:30', seatsLeft: 12 },
        ],
        tags: ['SQL', 'Python', 'Databases', 'Pandas'],
        syllabusDetails: {
            sessions: [
                {
                    title: 'SQL & Databases',
                    items: [
                        'SQL fundamentals',
                        'Writing queries',
                        'Solving business problems with data'
                    ]
                },
                {
                    title: 'Python & Automation',
                    items: [
                        'Python basics',
                        'Pandas for data handling',
                        'Data cleaning & visualization',
                        'Statistical testing fundamentals'
                    ]
                }
            ],
            project: 'Extract data using SQL, clean it with Python Pandas, and run basic statistical tests to validate a hypothesis.',
            careerOutcomes: {
                roles: ['Data Analyst', 'BI Analyst']
            }
        },
        drawerContent: dataAnalyticsDrawerContent
    },
    {
        id: '1',
        slug: 'data-analytics',
        category: 'Data Analytics',
        title: 'Advanced Data Analyst',
        subtitle: 'The Complete 4-Month Career Program',
        description: 'Our flagship 4-month program designed to transform you into a job-ready Data Analyst. Master SQL, Python, and Tableau/Looker Studio while building a professional portfolio.',
        programTier: 'Regular Program',
        icon: '🚀',
        iconBg: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
        imageIcon: '/assets/icons/data.png',
        duration: '4 months',
        format: '2 hours / week',
        rating: 5.0,
        studentsCount: 3450,
        nextSession: 'Apr 1',
        seatsLeft: 20,
        targetRoles: ['Senior Data Analyst', 'Data Scientist', 'Analytics Engineer'],
        priceMYR: 1200,
        originalPriceMYR: 2400,
        priceIDR: 4000000,
        originalPriceIDR: 8000000,
        testimonialQuote: 'The portfolio projects were the game-changer. I had real work to show in interviews, and the mentors helped me prep for the tech tests.',
        testimonialAuthor: 'Arif S. — Data Analyst',
        outcomes: [
            'Complete data analyst skillset (Mastery)',
            'Advanced SQL & Python programming',
            'Professional Tableau & Looker Studio dashboards',
            'Portfolio-ready projects from real cases',
            'Effective visual storytelling principles',
        ],
        whoFor: [
            'Students preparing for careers',
            'Fresh graduates seeking employment',
            'Career switchers without IT background',
            'Professionals upgrading skills',
        ],
        whatYouGet: [
            'Live mentor sessions (4 months)',
            'Personalized 1-on-1 feedback',
            'Real business case experience',
            'Portfolio project development',
            'Job-ready competencies',
        ],
        whyWorthIt: [
            'Average Data Analyst salary in ID is Rp 15,000,000',
            'Access to 2,000+ job openings in the market',
            'Taught by active industry experts',
            'Comprehensive, end-to-end curriculum',
        ],
        instructor: {
            name: 'Arman Rahman',
            role: 'Senior Data Analyst',
            company: 'Global Technology Company',
            experience: '8+ years in enterprise analytics',
            credentials: ['Clients: Google, Microsoft, Mars', 'Certified Data Professional (CDP)'],
            initials: 'AR',
            accentColor: '#11998e',
            bgGradient: 'linear-gradient(135deg, #11998e, #38ef7d)',
        },
        schedules: [
            { id: 's1', date: 'Cohort starting Apr 1', dayOfWeek: 'Tue', month: 'Apr', day: 1, time: '19:00', timeEnd: '21:00', seatsLeft: 20 },
            { id: 's2', date: 'Cohort starting May 1', dayOfWeek: 'Thu', month: 'May', day: 1, time: '19:00', timeEnd: '21:00', seatsLeft: 25 },
        ],
        tags: ['SQL', 'Python', 'Tableau', 'Looker Studio', 'Portfolio'],
        syllabusDetails: {
            sessions: [
                {
                    title: 'Month 1: Data Analytics & Excel',
                    items: [
                        'Understanding the data analyst role & applications',
                        'Business metrics & KPI analysis',
                        'Excel formulas, functions, and dashboards'
                    ]
                },
                {
                    title: 'Month 2: SQL & Databases',
                    items: [
                        'SQL fundamentals and writing queries',
                        'Solving complex business problems with data'
                    ]
                },
                {
                    title: 'Month 3: Python & Automation',
                    items: [
                        'Python basics & Pandas',
                        'Data cleaning, visualization, and statistical testing'
                    ]
                },
                {
                    title: 'Month 4: Visualization & Dashboards',
                    items: [
                        'Visualization principles & effective storytelling',
                        'Building dashboards with BI tools (Tableau, Looker Studio)',
                        'Final portfolio project'
                    ]
                }
            ],
            project: 'Develop a comprehensive, end-to-end data analysis portfolio project. You will acquire raw data, clean it, store it in a database, query it, analyze it with Python, and visualize the findings on a professional dashboard.',
            careerOutcomes: {
                roles: ['Data Analyst', 'Target Salary: IDR 15,000,000 average']
            }
        },
        drawerContent: dataAnalyticsDrawerContent
    },
    {
        id: '2',
        slug: 'python-programming',
        category: 'Python Programming',
        title: 'Python for Professionals',
        subtitle: 'Automate Tasks & Build Smart Tools',
        description: 'Stop doing repetitive work by hand. In 4 hours, you’ll learn Python basics and immediately apply them to automate real-world tasks—from renaming hundreds of files to pulling data from websites.',
        icon: '🐍',
        iconBg: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
        imageIcon: '/assets/icons/python.png',
        duration: '4 hours',
        format: '2 days × 2 hours',
        rating: 4.8,
        studentsCount: 983,
        nextSession: 'Mar 14–15',
        seatsLeft: 5,
        targetRoles: ['Python Developer', 'Automation Engineer', 'Data Engineer'],
        priceMYR: 150,
        originalPriceMYR: 380,
        priceIDR: 600000,
        originalPriceIDR: 1500000,
        testimonialQuote: 'Python finally clicked for me. I automated half my monthly report process after just 2 sessions.',
        testimonialAuthor: 'Mei R. — Business Analyst',
        outcomes: [
            'Write clean, readable Python from scratch',
            'Automate repetitive business tasks and workflows',
            'Process and analyze data files (CSV, Excel, JSON)',
            'Build useful scripts and tools for your daily work',
            'Connect to APIs and pull live data automatically',
        ],
        whoFor: [
            'Business analysts, marketers, or operations professionals who deal with repetitive data tasks.',
            'Anyone who wants to add coding to their toolkit without becoming a full-time developer.',
            'Career switchers aiming for Python-related roles.',
        ],
        whatYouGet: [
            'Live interactive training (4 hours total)',
            'Real-time Q&A with your instructor',
            'Certificate of completion',
            'Portfolio automation project',
            'Private student community access',
            'Session recording for replay',
            'Career guidance & job opportunity alerts',
        ],
        whyWorthIt: [
            'Most in-demand programming language globally in 2025',
            'Start building real tools from day one — no fluff',
            'No prior coding experience whatsoever required',
            'Instructor has automated workflows at enterprise scale',
            'Skills that apply in any industry, any company',
        ],
        instructor: {
            name: 'Dian Pratiwi',
            role: 'Senior Software Engineer',
            company: 'Leading Tech Company',
            experience: '7+ years in Python, backend & automation engineering',
            credentials: [
                'Trained 500+ professionals in Python',
                'Engineering experience at Google, Gojek, and regional startups',
                'Python open-source contributor (2,000+ GitHub stars)',
                'AWS Certified Developer',
            ],
            initials: 'DP',
            accentColor: '#11998e',
            bgGradient: 'linear-gradient(135deg, #11998e, #38ef7d)',
        },
        schedules: [
            { id: 's1', date: 'Mar 14–15', dayOfWeek: 'Fri–Sat', month: 'Mar', day: 14, time: '10:00', timeEnd: '12:00', seatsLeft: 5 },
            { id: 's2', date: 'Mar 21–22', dayOfWeek: 'Fri–Sat', month: 'Mar', day: 21, time: '19:00', timeEnd: '21:00', seatsLeft: 10 },
            { id: 's3', date: 'Apr 4–5', dayOfWeek: 'Fri–Sat', month: 'Apr', day: 4, time: '14:00', timeEnd: '16:00', seatsLeft: 14 },
        ],
        tags: ['Python', 'Automation', 'Scripting', 'APIs', 'Productivity'],
        syllabusDetails: {
            sessions: [
                {
                    title: 'Session 1 (2 Hours): Python Fundamentals',
                    items: [
                        'Write your first Python scripts (no prior coding needed).',
                        'Work with variables, loops, and functions.',
                        'Read and write files automatically.'
                    ]
                },
                {
                    title: 'Session 2 (2 Hours): Automation in Action',
                    items: [
                        'Automate Excel/CSV report generation.',
                        'Use libraries like os and pandas to manipulate data.',
                        'Scrape simple web data (e.g., competitor prices, news headlines).'
                    ]
                }
            ],
            project: 'Create a custom automation tool that solves a problem you face at work—like consolidating weekly sales reports or extracting key figures from emails.',
            careerOutcomes: {
                roles: [
                    'Python Automation Specialist, Data Analyst, or Junior Developer.',
                    '40%+ salary increases reported by past students.'
                ]
            }
        },
        drawerContent: pythonDevDrawerContent
    },
    {
        id: '3',
        slug: 'graphic-design-ai',
        category: 'Graphic Design & AI',
        title: 'Graphic Design with AI',
        subtitle: 'Visual Communication & Design',
        description: 'Graphic designers solve communication problems visually. Learn the complete creative process and leverage AI tools to produce high-quality illustration, typography, and promotional media across industries.',
        icon: '🎨',
        iconBg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        imageIcon: '/assets/icons/design.png',
        duration: '4 hours',
        format: '2 days × 2 hours',
        rating: 4.9,
        studentsCount: 754,
        nextSession: 'Mar 15–16',
        seatsLeft: 6,
        targetRoles: ['Graphic Designer', 'Visual Communicator', 'Creative Professional'],
        priceMYR: 150,
        originalPriceMYR: 380,
        priceIDR: 600000,
        originalPriceIDR: 1500000,
        testimonialQuote: 'I never thought I could design professionally without advanced drawing skills. The AI tools and workflow processes changed everything.',
        testimonialAuthor: 'Budi S. — Freelance Designer',
        outcomes: [
            'Understand design workflow & creative process',
            'Master modern design tools & techniques',
            'Solve communication problems visually',
            'Create illustration and typography assets',
            'Build a diverse, professional portfolio',
        ],
        whoFor: [
            'Students preparing for careers',
            'Fresh graduates seeking employment',
            'Career switchers exploring design',
            'Professionals upgrading visual skills',
        ],
        whatYouGet: [
            'Live mentor guidance & feedback',
            'Real project assignments',
            'Portfolio development support',
            'Mastery of AI design techniques',
        ],
        whyWorthIt: [
            'Designers are needed in tech, media, and ads',
            'No advanced drawing skills required',
            'Communicate product value effectively',
            'Learn the modern AI-augmented workflow',
        ],
        instructor: {
            name: 'Siti Nurhaliza',
            role: 'Creative Director & AI Design Lead',
            company: 'Top Regional Creative Agency',
            experience: '10+ years in brand design and AI-augmented workflows',
            credentials: [
                'Creative work for Google, Unilever, and Samsung campaigns',
                'Trained 300+ designers on AI-augmented workflows',
                'Adobe Certified Expert (ACE)',
                'Featured in Behance Top 1% creators',
            ],
            initials: 'SN',
            accentColor: '#f093fb',
            bgGradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
        },
        schedules: [
            { id: 's1', date: 'Mar 15–16', dayOfWeek: 'Sat–Sun', month: 'Mar', day: 15, time: '10:00', timeEnd: '12:00', seatsLeft: 6 },
            { id: 's2', date: 'Mar 22–23', dayOfWeek: 'Sat–Sun', month: 'Mar', day: 22, time: '13:00', timeEnd: '15:00', seatsLeft: 9 },
            { id: 's3', date: 'Apr 5–6', dayOfWeek: 'Sat–Sun', month: 'Apr', day: 5, time: '10:00', timeEnd: '12:00', seatsLeft: 15 },
        ],
        tags: ['Design', 'Visual', 'Typography', 'Creative AI', 'Portfolio'],
        syllabusDetails: {
            sessions: [
                {
                    title: 'Session 1 (2 Hours): Design Theory & Process',
                    items: [
                        'Understanding visual communication and layout constraints.',
                        'Typography, color theory, and illustration basics.',
                        'Formulating effective AI prompts for visual assets.'
                    ]
                },
                {
                    title: 'Session 2 (2 Hours): Application & Final Product',
                    items: [
                        'Refining AI-generated images for commercial use.',
                        'Creating cohesive branding and promotional media.',
                        'Developing a professional workflow.'
                    ]
                }
            ],
            project: 'Produce a complete brand identity package to add to your portfolio—solving a specific visual communication problem.',
            careerOutcomes: {
                roles: [
                    'Graphic Designer or Visual Communicator.',
                    'Work in advertising, tech, media, or manufacturing.'
                ]
            }
        },
        drawerContent: graphicDesignDrawerContent
    },
    {
        id: '4',
        slug: 'llm-ai-engineering',
        category: 'LLM & AI Engineering',
        title: 'LLM & AI Engineering',
        subtitle: 'Build Intelligent AI-Powered Products',
        description: 'Go beyond ChatGPT—learn how to integrate large language models (LLMs) into applications. In 4 hours, you’ll understand how LLMs work, master prompt engineering, and build a simple AI-powered tool.',
        icon: '🤖',
        iconBg: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        imageIcon: '/assets/icons/llm.png',
        duration: '4 hours',
        format: '2 days × 2 hours',
        rating: 5.0,
        studentsCount: 412,
        nextSession: 'Mar 18–19',
        seatsLeft: 4,
        targetRoles: ['AI Engineer', 'LLM Developer', 'ML Engineer'],
        priceMYR: 150,
        originalPriceMYR: 380,
        priceIDR: 600000,
        originalPriceIDR: 1500000,
        testimonialQuote: 'Shipped my first AI feature to production 2 weeks after the course. The instructor makes it approachable.',
        testimonialAuthor: 'Rizal H. — Full-Stack Developer',
        outcomes: [
            'Understand how LLMs actually work under the hood',
            'Build custom AI chatbots and intelligent assistants',
            'Integrate the OpenAI API into real web applications',
            'master prompt engineering for reliable, consistent outputs',
            'Deploy AI-powered features to production environments',
        ],
        whoFor: [
            'Developers, product managers, or entrepreneurs who want to add AI features to products.',
            'Tech-savvy professionals looking to future-proof their careers.',
            'Anyone curious about building with AI, not just using it.',
        ],
        whatYouGet: [
            'Live interactive AI engineering session (4 hours)',
            'Real-time Q&A with your instructor',
            'Certificate of completion',
            'Working AI application portfolio project',
            'Private AI engineering community access',
            'Session recording for replay',
            'Career guidance in the AI engineering field',
        ],
        whyWorthIt: [
            'AI engineering is the single most in-demand skill in 2025',
            'Build a real, deployed AI app you can demo to employers',
            'Learn from a practitioner who ships AI to 1M+ users',
            'Companies are paying 40–60% premiums for AI skills now',
            'Position yourself ahead of the AI skill wave — today',
        ],
        instructor: {
            name: 'Rizky Firmansyah',
            role: 'AI Engineering Lead',
            company: 'Global AI Company',
            experience: '6+ years in ML systems and AI product development',
            credentials: [
                'Built AI products used by 1M+ users globally',
                'Engineering experience at Microsoft AI and Tokopedia',
                'Conference speaker at AI/ML events across Southeast Asia',
                'Google Cloud AI Certified Professional',
            ],
            initials: 'RF',
            accentColor: '#4facfe',
            bgGradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
        },
        schedules: [
            { id: 's1', date: 'Mar 18–19', dayOfWeek: 'Tue–Wed', month: 'Mar', day: 18, time: '19:00', timeEnd: '21:00', seatsLeft: 4 },
            { id: 's2', date: 'Mar 25–26', dayOfWeek: 'Tue–Wed', month: 'Mar', day: 25, time: '19:00', timeEnd: '21:00', seatsLeft: 8 },
            { id: 's3', date: 'Apr 1–2', dayOfWeek: 'Tue–Wed', month: 'Apr', day: 1, time: '14:00', timeEnd: '16:00', seatsLeft: 12 },
        ],
        tags: ['OpenAI', 'LLM', 'ChatGPT', 'AI Engineering', 'APIs'],
        syllabusDetails: {
            sessions: [
                {
                    title: 'Session 1 (2 Hours): Foundations of LLMs',
                    items: [
                        'How GPT and similar models work (simplified).',
                        'Advanced prompt engineering: role-playing, chain-of-thought, and context management.',
                        'Ethics and limitations of AI.'
                    ]
                },
                {
                    title: 'Session 2 (2 Hours): Building with AI',
                    items: [
                        'Access LLMs via APIs (OpenAI, Hugging Face).',
                        'Build a simple chatbot or content generator.',
                        'Deploy your AI app (no-code or low-code options).'
                    ]
                }
            ],
            project: 'Create a functional AI prototype—for example, a customer support bot, a personalized email writer, or a data extractor from text.',
            careerOutcomes: {
                roles: [
                    'AI Engineer, Prompt Engineer, or AI Product Manager.',
                    'High-demand roles across tech and enterprise.'
                ]
            }
        }
    },
];

export function getCourseBySlug(slug: string): Course | undefined {
    return courses.find(c => c.slug === slug);
}

export const testimonials = [
    {
        id: 1,
        quote: 'After the course, I built my first dashboard and added it to my portfolio. I landed a data analyst job within 3 weeks.',
        name: 'Arif Setiyawan',
        role: 'Junior Data Analyst',
        company: 'Tech Startup, Jakarta',
        rating: 5,
        course: 'Data Analytics',
        initials: 'AS',
        accentColor: '#667eea',
    },
    {
        id: 2,
        quote: "Python finally clicked. The instructor's live explanations made everything so clear. I automated half my monthly reporting.",
        name: 'Mei Rahayu',
        role: 'Business Analyst',
        company: 'FMCG Company',
        rating: 5,
        course: 'Python Programming',
        initials: 'MR',
        accentColor: '#11998e',
    },
    {
        id: 3,
        quote: 'I was skeptical, but by day 2 I was creating visuals I used in actual client projects. Nothing comes close to this format.',
        name: 'Budi Santoso',
        role: 'Freelance Designer',
        company: 'Independent',
        rating: 5,
        course: 'Graphic Design & AI',
        initials: 'BS',
        accentColor: '#f093fb',
    },
];

export const companyLogos = [
    { name: 'Google', color: '#4285F4' },
    { name: 'Microsoft', color: '#00A4EF' },
    { name: 'Mars', color: '#E8001D' },
    { name: 'Gojek', color: '#00AA5B' },
    { name: 'Tokopedia', color: '#03AC0E' },
    { name: 'Grab', color: '#00B14F' },
];
