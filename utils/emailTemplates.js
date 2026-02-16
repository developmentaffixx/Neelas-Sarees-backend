const getOrderConfirmationTemplate = (order, user) => {
    const itemsList = order.orderItems
        .map(
            (item) => `
        <tr>
            <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.name}</td>
            <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">${item.qty}</td>
            <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">₹${item.price.toLocaleString()}</td>
        </tr>
    `
        )
        .join("");

    return `
        <div style="font-family: 'Playfair Display', serif, Arial, sans-serif; color: #333; max-width: 600px; margin: auto; border: 1px solid #eee; padding: 20px; border-radius: 8px;">
            <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #800000; margin-bottom: 5px;">Neelas Sarees</h1>
                <p style="text-transform: uppercase; letter-spacing: 2px; font-size: 12px; color: #666;">Tradition in every drape</p>
            </div>
            
            <h2 style="font-weight: 500;">Thank you for your order, ${user.name}!</h2>
            <p>We've received your order and are getting it ready for shipment. Here are your order details:</p>
            
            <div style="background-color: #f9f9f9; padding: 15px; border-radius: 4px; margin: 20px 0;">
                <p style="margin: 0;"><strong>Order ID:</strong> ${order._id}</p>
                <p style="margin: 5px 0 0 0;"><strong>Date:</strong> ${new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                <thead>
                    <tr style="background-color: #800000; color: white;">
                        <th style="padding: 10px; text-align: left;">Item</th>
                        <th style="padding: 10px; text-align: center;">Qty</th>
                        <th style="padding: 10px; text-align: right;">Price</th>
                    </tr>
                </thead>
                <tbody>
                    ${itemsList}
                </tbody>
                <tfoot>
                    <tr>
                        <td colspan="2" style="padding: 10px; font-weight: bold; text-align: right; border-top: 2px solid #800000;">Total Amount:</td>
                        <td style="padding: 10px; font-weight: bold; text-align: right; border-top: 2px solid #800000; color: #800000; font-size: 18px;">₹${order.totalPrice.toLocaleString()}</td>
                    </tr>
                </tfoot>
            </table>
            
            <div style="margin-bottom: 20px;">
                <h3 style="border-bottom: 1px solid #eee; padding-bottom: 5px;">Shipping Address</h3>
                <p style="color: #666; font-size: 14px; line-height: 1.6;">
                    ${order.shippingAddress.address}<br>
                    ${order.shippingAddress.city}, ${order.shippingAddress.postalCode}<br>
                    ${order.shippingAddress.country}
                </p>
            </div>
            
            <div style="text-align: center; margin-top: 40px; border-top: 1px solid #eee; padding-top: 20px; color: #999; font-size: 12px;">
                <p>If you have any questions, please reply to this email or contact us on WhatsApp.</p>
                <p>&copy; 2026 Neelas Sarees. All rights reserved.</p>
            </div>
        </div>
    `;
};

const getAdminAlertTemplate = (order, user) => {
    return `
        <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px; margin: auto; border: 1px solid #eee; padding: 20px;">
            <div style="background-color: #800000; color: white; padding: 15px; text-align: center; border-radius: 4px;">
                <h2 style="margin: 0;">New Order Received!</h2>
            </div>
            
            <p>Hello Admin,</p>
            <p>A new order has been placed on the Neelas Sarees platform.</p>
            
            <div style="border: 1px solid #eee; padding: 15px; border-radius: 4px; margin: 20px 0;">
                <p><strong>Customer:</strong> ${user.name} (${user.email})</p>
                <p><strong>Order ID:</strong> ${order._id}</p>
                <p><strong>Total Value:</strong> <span style="color: #800000; font-weight: bold;">₹${order.totalPrice.toLocaleString()}</span></p>
                <p><strong>Payment Method:</strong> ${order.paymentMethod}</p>
            </div>
            
            <p>Please log in to the Admin Dashboard to process this order.</p>
            
            <div style="text-align: center; margin-top: 30px;">
                <a href="http://localhost:5173/admin/orders" style="background-color: #800000; color: white; padding: 12px 25px; text-decoration: none; border-radius: 4px; font-weight: bold;">View Order in Dashboard</a>
            </div>
        </div>
    `;
};

module.exports = { getOrderConfirmationTemplate, getAdminAlertTemplate };
