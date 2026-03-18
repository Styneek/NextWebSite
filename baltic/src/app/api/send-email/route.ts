import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      phone,
      arrivalDate,
      departureDate,
      message,
      formType = "contact", 
    } = body;

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: "Brakuje wymaganych pól" },
        { status: 400 }
      );
    }

    const recipientEmail =
      process.env.RESEND_TO_EMAIL || "biuro@apartamentybalticpearl.pl";
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";

    const formatDateForSubject = (dateStr: string) => {
      if (!dateStr) return "";
      const date = new Date(dateStr);
      return date.toLocaleDateString("pl-PL", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
    };

    let subject: string;
    if (formType === "reservation") {
      const dateRange = arrivalDate && departureDate
        ? `${formatDateForSubject(arrivalDate)} - ${formatDateForSubject(departureDate)}`
        : arrivalDate
          ? `od ${formatDateForSubject(arrivalDate)}`
          : "";
      subject = `🔵 REZERWACJA${dateRange ? `: ${dateRange}` : ""} | ${name} (${email})`;
    } else {
      subject = `📧 ZAPYTANIE KONTAKTOWE | ${name} (${email})`;
    }

    const headerType =
      formType === "reservation"
        ? '<div style="background: #0ea5e9; color: white; padding: 16px; border-radius: 8px; margin-bottom: 20px;"><h1 style="margin: 0; font-size: 24px;">🔵 NOWA REZERWACJA</h1></div>'
        : '<div style="background: #64748b; color: white; padding: 16px; border-radius: 8px; margin-bottom: 20px;"><h1 style="margin: 0; font-size: 24px;">📧 NOWE ZAPYTANIE KONTAKTOWE</h1></div>';

    const emailContent = `
${headerType}

<div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
  <h2 style="margin-top: 0; color: #1e293b;">Dane klienta:</h2>
  <p style="font-size: 16px; margin: 8px 0;"><strong>Imię i nazwisko:</strong> ${name}</p>
  <p style="font-size: 16px; margin: 8px 0;"><strong>📧 Email:</strong> <a href="mailto:${email}" style="color: #0ea5e9; text-decoration: none;">${email}</a></p>
  <p style="font-size: 16px; margin: 8px 0;"><strong>📞 Telefon:</strong> <a href="tel:${phone}" style="color: #0ea5e9; text-decoration: none;">${phone}</a></p>
</div>

${arrivalDate || departureDate
        ? `<div style="background: #eff6ff; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
  <h2 style="margin-top: 0; color: #1e293b;">📅 Termin pobytu:</h2>
  ${arrivalDate ? `<p style="font-size: 16px; margin: 8px 0;"><strong>Data przyjazdu:</strong> ${formatDateForSubject(arrivalDate)}</p>` : ""}
  ${departureDate ? `<p style="font-size: 16px; margin: 8px 0;"><strong>Data wyjazdu:</strong> ${formatDateForSubject(departureDate)}</p>` : ""}
</div>`
        : ""}

${message
        ? `<div style="background: #ffffff; padding: 20px; border-radius: 8px; border: 1px solid #e2e8f0; margin-bottom: 20px;">
  <h2 style="margin-top: 0; color: #1e293b;">💬 Wiadomość:</h2>
  <p style="font-size: 16px; line-height: 1.6; white-space: pre-wrap;">${message.replace(/\n/g, "<br>")}</p>
</div>`
        : ""}

<hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;">
<p style="font-size: 12px; color: #64748b; text-align: center;">
  Wiadomość wysłana ze strony apartamentybalticpearl.pl<br>
  <strong>Odpowiedz na ten email, aby skontaktować się bezpośrednio z klientem.</strong>
</p>
    `.trim();

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: recipientEmail,
      replyTo: email,
      subject,
      html: emailContent,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Błąd podczas wysyłania emaila" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, messageId: data?.id },
      { status: 200 }
    );
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Wewnętrzny błąd serwera" },
      { status: 500 }
    );
  }
}
