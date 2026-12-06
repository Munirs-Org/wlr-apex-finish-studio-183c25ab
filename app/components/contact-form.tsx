"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin } from "lucide-react";

const inputClasses =
  "bg-white text-[#14161a] border border-black/15 placeholder:text-neutral-500 focus-visible:ring-2 focus-visible:ring-[#e0a32e] focus-visible:ring-offset-0";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    vehicle: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "pending" | "sent">("idle");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") || params.get("service") || params.get("order") || "";
    const model = params.get("model") || "";
    const subject = params.get("subject") || "";
    setForm((prev) => {
      const next = { ...prev };
      if (item) {
        next.message = next.message
          ? next.message
          : `I'm interested in ${item}${model ? ` for my ${model}` : ""}.`;
        if (!next.vehicle && model) next.vehicle = model;
      }
      if (subject && !next.message) {
        next.message = `Subject: ${subject}`;
      }
      return next;
    });
  }, []);

  const update = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("pending");
    window.setTimeout(() => setStatus("sent"), 700);
  };

  const openBooking = () => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", { detail: { mode: "book" } })
    );
  };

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
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#e0a32e]" aria-hidden="true" />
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
                onClick={openBooking}
                className="rounded-md bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90"
              >
                Book a Detail
              </Button>
            </div>
          </div>

          {/* Vertical hairline rule */}
          <div
            aria-hidden="true"
            className="hidden lg:col-span-1 lg:block lg:self-stretch"
          >
            <div className="mx-auto h-full w-px bg-white/15" />
          </div>

          {/* Right column: inquiry form */}
          <div className="lg:col-span-6">
            <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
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
                    placeholder="Your name"
                    className={inputClasses}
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
                    placeholder="(480) 555-0000"
                    className={inputClasses}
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
                  placeholder="you@example.com"
                  className={inputClasses}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-vehicle" className="text-white/80">
                  Vehicle Make/Model
                </Label>
                <Input
                  id="contact-vehicle"
                  name="vehicle"
                  value={form.vehicle}
                  onChange={update("vehicle")}
                  placeholder="e.g. 2023 Porsche 911"
                  className={inputClasses}
                />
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
                  placeholder="Tell us about your vehicle and the service you need"
                  className={inputClasses}
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Button
                  type="submit"
                  disabled={status === "pending"}
                  className="rounded-md bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 disabled:opacity-60"
                >
                  {status === "pending" ? "Sending..." : "Send Inquiry"}
                </Button>
                <p aria-live="polite" className="text-sm text-white/70">
                  {status === "sent"
                    ? "Thank you. Your inquiry has been received and we will reply shortly."
                    : ""}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}