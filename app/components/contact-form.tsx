"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin } from "lucide-react";

type FormState = {
  name: string;
  phone: string;
  email: string;
  vehicle: string;
  service: string;
  message: string;
};

const initialForm: FormState = {
  name: "",
  phone: "",
  email: "",
  vehicle: "",
  service: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "pending" | "sent">("idle");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") ?? "";
    const service = params.get("service") ?? "";
    const model = params.get("model") ?? "";
    const order = params.get("order") ?? "";
    const subject = params.get("subject") ?? "";
    setForm((prev) => ({
      ...prev,
      service: service || item || prev.service,
      vehicle: model || prev.vehicle,
      message:
        order || subject
          ? `Inquiry about: ${[order, subject].filter(Boolean).join(" - ")}`
          : prev.message,
    }));
  }, []);

  const update = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("pending");
    window.setTimeout(() => setStatus("sent"), 700);
  };

  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-heading"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left column: studio identity */}
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">
              Scottsdale Studio
            </p>
            <h2
              id="contact-form-heading"
              className="mt-3 font-display text-3xl tracking-tight text-white md:text-4xl"
            >
              Apex Finish Studio in Scottsdale, AZ
            </h2>
            <p className="mt-4 text-base text-white/70">
              7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251
            </p>

            <ul className="mt-8 space-y-4">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                <a
                  href="tel:+14805550182"
                  className="text-base text-white/80 tabular-nums hover:text-white"
                >
                  (480) 555-0182
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                <a
                  href="mailto:bookings@apexfinishstudio.com"
                  className="text-base text-white/80 hover:text-white"
                >
                  bookings@apexfinishstudio.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                <span className="text-base text-white/80">
                  Serving Scottsdale, Paradise Valley, and Phoenix, AZ
                </span>
              </li>
            </ul>

            <Button
              type="button"
              size="lg"
              className="mt-10 bg-primary text-primary-foreground"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
                );
              }}
            >
              Book a Detail
            </Button>
          </div>

          {/* Vertical hairline rule */}
          <div
            aria-hidden="true"
            className="hidden w-px self-stretch bg-[var(--border)] lg:col-span-1 lg:block"
          />

          {/* Right column: inquiry form */}
          <div className="lg:col-span-6">
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="contact-name" className="text-white/80">
                    Name
                  </Label>
                  <Input
                    id="contact-name"
                    name="name"
                    required
                    value={form.name}
                    onChange={update("name")}
                    className="border-[var(--border)] bg-[var(--surface)] text-white focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-phone" className="text-white/80">
                    Phone
                  </Label>
                  <Input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={update("phone")}
                    className="border-[var(--border)] bg-[var(--surface)] text-white focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-email" className="text-white/80">
                  Email
                </Label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={update("email")}
                  className="border-[var(--border)] bg-[var(--surface)] text-white focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="contact-vehicle" className="text-white/80">
                    Vehicle Make/Model
                  </Label>
                  <Input
                    id="contact-vehicle"
                    name="vehicle"
                    value={form.vehicle}
                    onChange={update("vehicle")}
                    className="border-[var(--border)] bg-[var(--surface)] text-white focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-service" className="text-white/80">
                    Service
                  </Label>
                  <Input
                    id="contact-service"
                    name="service"
                    value={form.service}
                    onChange={update("service")}
                    className="border-[var(--border)] bg-[var(--surface)] text-white focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-message" className="text-white/80">
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={update("message")}
                  className="border-[var(--border)] bg-[var(--surface)] text-white focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={status === "pending"}
                className="w-full bg-primary text-primary-foreground sm:w-auto"
              >
                {status === "pending" ? "Sending..." : "Send Inquiry"}
              </Button>

              <p aria-live="polite" className="text-sm text-white/60">
                {status === "sent"
                  ? "Thank you. Your inquiry has been received and we will respond shortly."
                  : ""}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
