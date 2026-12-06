"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin } from "lucide-react";

const SERVICE_OPTIONS = [
  "Interior Detail",
  "Exterior Detail",
  "Full Car Detailing",
  "PPF Clear Bra",
  "Paint Correction",
  "Ceramic Coating",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    vehicle: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") ?? params.get("service") ?? "";
    const model = params.get("model") ?? "";
    const subject = params.get("subject") ?? params.get("order") ?? "";
    setForm((prev) => ({
      ...prev,
      service: item || prev.service,
      vehicle: model || prev.vehicle,
      message: subject
        ? `Inquiry about: ${subject}`
        : prev.message,
    }));
  }, []);

  const update = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      setStatus("sent");
    }, 600);
  };

  const openQuote = () => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
    );
  };

  const inputClass =
    "bg-[#14161a] text-white border border-[#2a2d33] placeholder:text-neutral-500 focus-visible:ring-2 focus-visible:ring-[#e0a32e] focus-visible:ring-offset-0";

  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-heading"
      className="w-full bg-[#1d2025]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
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
            <p className="mt-4 flex items-start gap-2 text-base text-white/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e0a32e]" aria-hidden="true" />
              <span>7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251</span>
            </p>

            <div className="mt-8 space-y-4">
              <a
                href="tel:+14805550182"
                className="flex items-center gap-3 text-base text-white/80 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 text-[#e0a32e]" aria-hidden="true" />
                <span className="tabular-nums">(480) 555-0182</span>
              </a>
              <a
                href="mailto:bookings@apexfinishstudio.com"
                className="flex items-center gap-3 text-base text-white/80 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#e0a32e]" aria-hidden="true" />
                <span>bookings@apexfinishstudio.com</span>
              </a>
            </div>

            <div className="mt-10">
              <Button
                type="button"
                onClick={openQuote}
                className="bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary)]/90"
              >
                Book a Detail
              </Button>
            </div>

            <p className="mt-8 text-sm text-white/50">
              Serving Scottsdale, AZ, Paradise Valley, AZ, and Phoenix, AZ.
            </p>
          </div>

          {/* Vertical hairline rule */}
          <div
            aria-hidden="true"
            className="hidden w-px self-stretch bg-[#2a2d33] lg:col-span-1 lg:block"
          />

          {/* Right column: inquiry form */}
          <div className="lg:col-span-6">
            <form onSubmit={onSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="contact-name" className="text-white">
                    Name
                  </Label>
                  <Input
                    id="contact-name"
                    name="name"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-phone" className="text-white">
                    Phone
                  </Label>
                  <Input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="(480) 555-0000"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-email" className="text-white">
                  Email
                </Label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@email.com"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="contact-vehicle" className="text-white">
                    Vehicle Make/Model
                  </Label>
                  <Input
                    id="contact-vehicle"
                    name="vehicle"
                    value={form.vehicle}
                    onChange={update("vehicle")}
                    placeholder="e.g. Porsche 911"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-service" className="text-white">
                    Service
                  </Label>
                  <select
                    id="contact-service"
                    name="service"
                    value={form.service}
                    onChange={update("service")}
                    className={`${inputClass} h-9 w-full rounded-md px-3 text-sm`}
                  >
                    <option value="">Select a service</option>
                    {SERVICE_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-message" className="text-white">
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Tell us about your vehicle and what you need."
                  className={inputClass}
                />
              </div>

              <Button
                type="submit"
                disabled={pending}
                className="w-full bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary)]/90 disabled:opacity-60 sm:w-auto"
              >
                {pending ? "Sending..." : "Send Inquiry"}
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