import { NextResponse } from 'next/server';
import { courses } from '@/data/courses';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        // #10 — Only accept course id + customer details + optional tierId. Price ALWAYS comes from server.
        const { id, customerName, customerPhone, tierId } = body;

        // Validate course exists
        const course = courses.find(c => c.id === String(id));
        if (!course) {
            return NextResponse.json({ error: 'Course not found' }, { status: 400 });
        }

        // Resolve exact tier price symmetrically to the frontend lookup
        let finalPriceIDR = course.priceIDR;
        let finalItemName = course.title.substring(0, 50);

        if (tierId && course.drawerContent) {
            // Language doesn't matter for backend numerical resolution, pick ID
            const tier = course.drawerContent.id.pricingTiers.find(t => t.id === tierId);
            if (tier) {
                finalPriceIDR = tier.priceValueIDR;
                finalItemName = `${course.title} - ${tier.title}`.substring(0, 50);
            }
        }

        const serverKey = process.env.MIDTRANS_SERVER_KEY || '';
        const authString = Buffer.from(serverKey + ':').toString('base64');

        // #16 — Use slug in order_id for readable Midtrans dashboard
        const orderId = `GDI-${course.slug}-${Date.now()}`;

        const response = await fetch('https://app.midtrans.com/snap/v1/transactions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                Authorization: `Basic ${authString}`,
            },
            body: JSON.stringify({
                transaction_details: {
                    order_id: orderId,
                    gross_amount: finalPriceIDR,   // server-side IDR price exclusively
                },
                item_details: [{
                    id: tierId ? `${course.id}-${tierId}` : course.id,
                    price: finalPriceIDR,
                    quantity: 1,
                    name: finalItemName,
                }],
                customer_details: {
                    first_name: customerName || 'Student',
                    phone: customerPhone || '',
                },
            }),
        });

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Midtrans API Error:', error);
        return NextResponse.json({ error: 'Failed to create transaction' }, { status: 500 });
    }
}
