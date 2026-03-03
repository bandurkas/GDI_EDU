import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { google } from 'googleapis';

// Fix #12 — cache sheet metadata at module level to avoid 3 API calls per webhook
let cachedSheetName: string | null = null;
let headerWritten = false;
// Fix #13 — track processed transaction IDs to prevent duplicate rows
const processedTransactions = new Set<string>();

// ── Google Sheets helper ──────────────────────────────────────────
async function appendToSheet(row: string[]) {
    const auth = new google.auth.GoogleAuth({
        credentials: {
            client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
            private_key: (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
        },
        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });
    const spreadsheetId = process.env.GOOGLE_SHEET_ID;

    // Fix #12 — only fetch tab name once per server instance (warm starts reuse cache)
    if (!cachedSheetName) {
        const meta = await sheets.spreadsheets.get({ spreadsheetId });
        cachedSheetName = meta.data.sheets?.[0]?.properties?.title || 'Sheet1';
    }
    const sheetName = cachedSheetName;

    // Fix #12 — only check header once
    if (!headerWritten) {
        const existing = await sheets.spreadsheets.values.get({
            spreadsheetId,
            range: `${sheetName}!A1:A1`,
        });
        if (!existing.data.values?.length) {
            await sheets.spreadsheets.values.update({
                spreadsheetId,
                range: `${sheetName}!A1`,
                valueInputOption: 'RAW',
                requestBody: {
                    values: [['Date', 'Time', 'Order ID', 'Name', 'WhatsApp', 'Course', 'Amount (IDR)', 'Status', 'Transaction ID']],
                },
            });
        }
        headerWritten = true;
    }

    await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: `${sheetName}!A:I`,
        valueInputOption: 'RAW',
        requestBody: { values: [row] },
    });
}


// ── Midtrans webhook ──────────────────────────────────────────────
export async function POST(req: Request) {
    try {
        const body = await req.json();

        const {
            order_id,
            status_code,
            gross_amount,
            signature_key,
            transaction_status,
            fraud_status,
            transaction_id,
            transaction_time,
            customer_details,
            item_details,
        } = body;

        // 1. Verify Midtrans signature
        const serverKey = process.env.MIDTRANS_SERVER_KEY || '';
        const expectedSignature = crypto
            .createHash('sha512')
            .update(`${order_id}${status_code}${gross_amount}${serverKey}`)
            .digest('hex');

        if (signature_key !== expectedSignature) {
            console.error('Invalid Midtrans signature');
            return NextResponse.json({ error: 'Invalid signature' }, { status: 403 });
        }

        // Fix #13 — idempotency: skip if already processed this transaction
        if (processedTransactions.has(transaction_id)) {
            console.log(`Duplicate webhook ignored: ${transaction_id}`);
            return NextResponse.json({ ok: true, note: 'duplicate skipped' });
        }
        processedTransactions.add(transaction_id);

        // 2. Map payment status
        const isPaid =
            transaction_status === 'settlement' ||
            (transaction_status === 'capture' && fraud_status === 'accept');

        const status = isPaid
            ? '✅ Paid'
            : transaction_status === 'pending'
                ? '⏳ Pending'
                : transaction_status === 'cancel'
                    ? '❌ Cancelled'
                    : transaction_status === 'expire'
                        ? '⌛ Expired'
                        : transaction_status;

        // 3. Parse date & time from transaction_time ("2024-03-15 14:32:10")
        const [datePart, timePart] = (transaction_time || '').split(' ');

        // 4. Extract customer info
        const name = customer_details?.first_name || 'Unknown';
        const phone = customer_details?.phone || '-';
        const course = item_details?.[0]?.name || order_id.split('-')[1] || '-';

        // 5. Append row to Google Sheets
        await appendToSheet([
            datePart || new Date().toISOString().split('T')[0],
            timePart || new Date().toTimeString().split(' ')[0],
            order_id,
            name,
            phone,
            course,
            gross_amount,
            status,
            transaction_id,
        ]);

        return NextResponse.json({ ok: true });
    } catch (error) {
        console.error('Webhook error:', error);
        return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
    }
}
