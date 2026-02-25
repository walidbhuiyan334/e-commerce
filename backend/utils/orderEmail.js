const SibApiV3Sdk = require('@getbrevo/brevo');
const PDFDocument = require('pdfkit');

const sendOrderInvoice = async (order, userEmail) => {
    return new Promise((resolve, reject) => {
        // ১. PDF জেনারেট করা
        const doc = new PDFDocument({ margin: 50 });
        let buffers = [];
        doc.on('data', buffers.push.bind(buffers));
        doc.on('end', async () => {
            try {
                const pdfData = Buffer.concat(buffers);
                const base64Pdf = pdfData.toString('base64');

                // ২. Brevo কনফিগারেশন (আপনার .env অনুযায়ী)
                let defaultClient = SibApiV3Sdk.ApiClient.instance;
                let apiKey = defaultClient.authentications['api-key'];
                
                // আপনার .env থেকে BREVO_SMTP_KEY ব্যবহার করা হচ্ছে
                apiKey.apiKey = process.env.BREVO_SMTP_KEY; 

                let apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();
                let sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();

                sendSmtpEmail = {
                    sender: { 
                        name: "eShop Official", // আপনার ব্র্যান্ডের নাম
                        email: process.env.SENDER_EMAIL // eshopofficial.info@gmail.com
                    },
                    to: [{ email: userEmail }],
                    subject: `Order Confirmation - #${order._id.toString().slice(-6).toUpperCase()}`,
                    htmlContent: `
                        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                            <h2>Hi ${order.shippingAddress.fullName},</h2>
                            <p>Thank you for shopping with <strong>eShop</strong>! Your order has been placed successfully.</p>
                            <p>We've attached the official invoice to this email for your records.</p>
                            <br/>
                            <p>Best Regards,</p>
                            <p><strong>eShop Official Team</strong></p>
                        </div>
                    `,
                    attachment: [{
                        content: base64Pdf,
                        name: `Invoice_${order._id.toString().slice(-6)}.pdf`
                    }]
                };

                const data = await apiInstance.sendTransacEmail(sendSmtpEmail);
                console.log('✅ Brevo Email Sent! ID:', data.messageId);
                resolve(true);
            } catch (error) {
                console.error("❌ Brevo API Error:", error.response ? error.response.body : error);
                reject(error);
            }
        });

        // ৩. PDF ডিজাইন
        doc.fontSize(22).text('INVOICE', { align: 'center', color: '#333' });
        doc.moveDown();
        doc.fontSize(10).text(`Order ID: #${order._id}`, { align: 'right' });
        doc.text(`Date: ${new Date().toLocaleDateString()}`, { align: 'right' });
        
        doc.moveDown();
        doc.fontSize(12).text('Shipping Details:', { underline: true });
        doc.fontSize(10).text(`Name: ${order.shippingAddress.fullName}`);
        doc.text(`Phone: ${order.shippingAddress.phone}`);
        doc.text(`Address: ${order.shippingAddress.address}, ${order.shippingAddress.city}`);
        
        doc.moveDown();
        doc.fontSize(12).text('Ordered Items:', { bold: true });
        doc.moveDown(0.5);

        // আইটেম লিস্ট
        order.items.forEach(item => {
            doc.fontSize(10).text(`${item.name} (x${item.qty})`, { continued: true });
            doc.text(` - ৳${(item.price * item.qty).toFixed(2)}`, { align: 'right' });
        });

        doc.moveDown();
        doc.fontSize(14).fillColor('#E5430B').text(`Grand Total: ৳${order.totalAmount.toFixed(2)}`, { bold: true });
        
        doc.end(); 
    });
};

module.exports = { sendOrderInvoice };