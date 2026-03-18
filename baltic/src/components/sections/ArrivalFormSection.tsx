"use client";

import { useState } from "react";
import Link from "next/link";

export function ArrivalFormSection() {
  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(null);
  const [formData, setFormData] = useState({
    arrivalDate: "",
    departureDate: "",
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  return (
    <section
      id="rezerwacja"
      className="scroll-mt-24 rounded-2xl border border-neutral-200 bg-neutral-50/80 p-6 shadow-sm sm:p-8 md:p-10"
    >
      <div className="mx-auto max-w-2xl">
        <h2 className="rounded-t-lg bg-sky-600 px-4 py-3 text-center text-lg font-semibold uppercase tracking-wide text-white">
          Sprawdź dostępność
        </h2>

        <form
          className="mt-6 space-y-5"
          onSubmit={async (e) => {
            e.preventDefault();
            
            if (!consent) {
              setSubmitStatus("error");
              return;
            }

            setIsSubmitting(true);
            setSubmitStatus(null);

            try {
              const response = await fetch("/api/send-email", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  ...formData,
                  formType: "reservation",
                }),
              });

              const data = await response.json();

              if (!response.ok) {
                throw new Error(data.error || "Błąd podczas wysyłania");
              }

              setSubmitStatus("success");
              // Reset formularza
              setFormData({
                arrivalDate: "",
                departureDate: "",
                name: "",
                phone: "",
                email: "",
                message: "",
              });
              setConsent(false);

              // Ukryj komunikat sukcesu po 5 sekundach
              setTimeout(() => setSubmitStatus(null), 5000);
            } catch (error) {
              console.error("Form submission error:", error);
              setSubmitStatus("error");
            } finally {
              setIsSubmitting(false);
            }
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <fieldset className="space-y-2">
              <legend className="text-sm font-medium text-neutral-700">
                Data przyjazdu <span className="text-red-500">*</span>
              </legend>
              <input
                type="date"
                required
                value={formData.arrivalDate}
                onChange={(e) =>
                  setFormData({ ...formData, arrivalDate: e.target.value })
                }
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-neutral-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
              />
            </fieldset>
            <fieldset className="space-y-2">
              <legend className="text-sm font-medium text-neutral-700">
                Data wyjazdu <span className="text-red-500">*</span>
              </legend>
              <input
                type="date"
                required
                value={formData.departureDate}
                onChange={(e) =>
                  setFormData({ ...formData, departureDate: e.target.value })
                }
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-neutral-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
              />
            </fieldset>
          </div>

          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-neutral-700">
              Imię i nazwisko <span className="text-red-500">*</span>
            </label>
            <input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Imię i nazwisko"
              className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-neutral-900 placeholder:text-neutral-400 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-medium text-neutral-700">
                Telefon <span className="text-red-500">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="Telefon"
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-neutral-900 placeholder:text-neutral-400 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-neutral-700">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="Email"
                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-neutral-900 placeholder:text-neutral-400 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium text-neutral-700">
              Ilość osób i dodatkowe pytania <span className="text-red-500">*</span>
            </label>
            <textarea
              id="message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              placeholder="Ilość osób i dodatkowe pytania"
              className="w-full resize-y rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-neutral-900 placeholder:text-neutral-400 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
            />
          </div>

          <div className="flex items-start gap-3">
            <input
              id="consent"
              type="checkbox"
              required
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-neutral-300 text-sky-600 focus:ring-sky-500"
            />
            <label htmlFor="consent" className="text-sm text-neutral-600">
              Wyrażam zgodę na przetwarzanie moich danych osobowych w celu
              prawidłowej obsługi zapytania i realizacji usług. Przeczytałem{" "}
              <Link
                href="/polityka-prywatnosci"
                className="font-medium text-sky-600 underline hover:text-sky-700"
              >
                politykę prywatności
              </Link>
              .
            </label>
          </div>

          {submitStatus === "success" && (
            <div className="rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-800">
              ✓ Formularz został wysłany! Skontaktujemy się z Tobą wkrótce.
            </div>
          )}
          {submitStatus === "error" && (
            <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800">
              ✗ Wystąpił błąd podczas wysyłania. Spróbuj ponownie lub skontaktuj się bezpośrednio.
            </div>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-sky-600 px-4 py-3.5 text-base font-semibold uppercase tracking-wide text-white transition hover:bg-sky-700 focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Wysyłanie..." : "Wyślij"}
          </button>
        </form>
      </div>
    </section>
  );
}
