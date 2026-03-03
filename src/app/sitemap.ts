import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://gdiconsult.shop';

    const staticRoutes = [
        '',
        '/about',
        '/courses',
        '/community',
        '/contact',
        '/faq',
        '/great-english',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date().toISOString().split('T')[0],
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    // Dynamic course routes
    const courses = [
        'data-analytics-ai',
        'graphic-design-ai',
        'python-development',
        'digital-marketing',
        'taxation',
        'web-development',
    ].map((slug) => ({
        url: `${baseUrl}/courses/${slug}`,
        lastModified: new Date().toISOString().split('T')[0],
        changeFrequency: 'monthly' as const,
        priority: 0.9,
    }));

    return [...staticRoutes, ...courses];
}
