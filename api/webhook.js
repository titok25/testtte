/**
 * Webhook handler for Freepay Brasil
 * Path: /api/webhook
 */
module.exports = async function (req, res) {
  try {
    console.log('Webhook received:', req.method);
    
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' });
    }

    const body = req.body;
    console.log('Webhook payload:', JSON.stringify(body));

    /**
     * Freepay Webhook Structure:
     * {
     *   "Id": "...",
     *   "Status": "PAID", // PENDING, PAID, REFUNDED, REFUSED, etc.
     *   "ExternalId": "...",
     *   "Amount": 100,
     *   "PaymentMethod": "pix",
     *   "PostbackUrl": "..."
     * }
     */

    const status = body.Status;
    const transactionId = body.Id;
    const externalId = body.ExternalId;

    if (status === 'PAID') {
      console.log(`Payment confirmed for transaction ${transactionId} (External: ${externalId})`);
      // Here you would typically update your database
      // Example: await db.orders.update({ where: { transactionId }, data: { status: 'paid' } });
    } else {
      console.log(`Transaction ${transactionId} updated to status: ${status}`);
    }

    // Always return 200 to acknowledge receipt
    return res.status(200).json({ received: true });
  } catch (err) {
    console.error('Webhook error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
};
