// app/lib/email/orderEmail.tsx
export const generateOrderEmail = (
  name: string,
  orderId: string,
  items: { name: string; price: number; quantity: number }[],
  total: number
) => {
  const itemList = items
    .map(
      (item) =>
        `<tr>
          <td>${item.name}</td>
          <td>${item.quantity} × $${item.price.toLocaleString()}</td>
        </tr>`
    )
    .join("");

  return `
    <div style="font-family: Arial, sans-serif;">
      <h2>Hi ${name},</h2>
      <p>Thank you for your order! 🎉</p>
      <p><strong>Order ID:</strong> ${orderId}</p>
      <h3>Order Details:</h3>
      <table>${itemList}</table>
      <p><strong>Total:</strong> $${total.toLocaleString()}</p>
      <p>We’ll let you know once your order is on the way.</p>
      <p>Best,<br/>Audiophile Team</p>
    </div>`;
};
