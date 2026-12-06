"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    vehicle: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "pending" | "sent">("idle");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") ?? params.get("service") ?? "";
    const model = params.get("model") ?? "";
    const subject = params.get("subject") ?? params.get("order") ?? "";
    if (item || model || subject) {
      setValues((prev) => ({
        ...prev,
        vehicle: model || prev.vehicle,
        message: [item, subject].filter(Boolean).join(" - ") || prev.message,
      }));
    }
  }, []);

  const update = (field: keyof typeof values) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setValues((prev) => ({ ...prev, [field]: e.target.value }));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("pending");
    window.setTimeout(() => setStatus("sent"), 700);
  };

  const inputClasses =
    "bg-white text-[#14161a] border border-black/15 placeholder:text-neutral-500 focus-visible:ring-2 focus-visible:ring-[#e0a32e]";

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
            <p className="mt-4 flex items-start gap-3 text-base text-white/70">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#e0a32e]" aria-hidden="true" />
              <span>7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251</span>
            </p>
            <ul className="mt-6 space-y-4">
              <li>
                <a
                  href="tel:+14805550182"
                  className="flex items-center gap-3 text-base text-white/70 transition-colors hover:text-white"
                >
                  <Phone className="h-5 w-5 shrink-0 text-[#e0a32e]" aria-hidden="true" />
                  <span className="tabular-nums">(480) 555-0182</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:bookings@apexfinishstudio.com"
                  className="flex items-center gap-3 text-base text-white/70 transition-colors hover:text-white"
                >
                  <Mail className="h-5 w-5 shrink-0 text-[#e0a32e]" aria-hidden="true" />
                  <span>bookings@apexfinishstudio.com</span>
                </a>
              </li>
            </ul>
            <p className="mt-8 text-sm text-white/50">
              Serving Scottsdale, Paradise Valley, and Phoenix with precision
              detailing for daily drivers, luxury vehicles, and exotics.
            </p>
            <div className="mt-8">
              <Button
                type="button"
                data-open-quote
                data-open-quote-mode="book"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Book a Detail
              </Button>
            </div>
          </div>

          {/* Vertical hairline rule */}
          <div
            aria-hidden="true"
            className="hidden w-px self-stretch bg-[#2a2d33] lg:col-span-1 lg:block"
          />

          {/* Right column: inquiry form */}
          <div className="lg:col-span-6">
            <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="contact-name" className="text-white">
                    Name
                  </Label>
                  <Input
                    id="contact-name"
                    name="name"
                    required
                    value={values.name}
                    onChange={update("name")}
                    placeholder="Your name"
                    className={inputClasses}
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
                    value={values.phone}
                    onChange={update("phone")}
                    placeholder="(480) 555-0000"
                    className={inputClasses}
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
                  required
                  value={values.email}
                  onChange={update("email")}
                  placeholder="you@example.com"
                  className={inputClasses}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-vehicle" className="text-white">
                  Vehicle Make/Model
                </Label>
                <Input
                  id="contact-vehicle"
                  name="vehicle"
                  value={values.vehicle}
                  onChange={update("vehicle")}
                  placeholder="e.g. 2023 Porsche 911"
                  className={inputClasses}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-message" className="text-white">
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={update("message")}
                  placeholder="Tell us about your vehicle and the service you need"
                  className={inputClasses}
                />
              </div>
              <div className="flex flex-col gap-3">
                <Button
                  type="submit"
                  disabled={status === "pending"}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60 sm:w-auto"
                >
                  {status === "pending" ? "Sending..." : "Send Inquiry"}
                </Button>
                <p aria-live="polite" className="text-sm text-white/70">
                  {status === "sent"
                    ? "Thank you. Your inquiry has been received and our team will respond shortly."
                    : "We respond to every inquiry within one business day."}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}