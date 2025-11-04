import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: Request) {
  console.log("📩 /api/send-email route called");

  try {
    const body = await req.json();
    console.log("📦 Email Payload:", body);

    const { orderId, customer, items, total } = body;

    const emailHtml = `
      <h2>Hi ${customer.name},</h2>
      <p>Thank you for your order! 🎉</p>
      <p><strong>Order ID:</strong> ${orderId}</p>
      <h3>Order Summary:</h3>
      <ul>
        ${items
          .map(
            (item: any) =>
              `<li>${item.quantity} × ${item.name} — $${item.price}</li>`
          )
          .join("")}
      </ul>
      <p><strong>Total:</strong> $${total.toLocaleString()}</p>
      <p>We will email you when your order ships!</p>
    `;

    // ✅ Move this here — after env vars are guaranteed available
    const resend = new Resend(process.env.RESEND_API_KEY);

    await resend.emails.send({
      from: process.env.EMAIL_FROM ?? "no-reply@example.com",
      to: customer.email,
      subject: `Order Confirmation #${orderId}`,
      html: emailHtml,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email error:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
