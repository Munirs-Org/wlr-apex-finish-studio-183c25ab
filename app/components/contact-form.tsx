"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    vehicle: "",
    message: "",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") || params.get("service") || "";
    const model = params.get("model") || "";
    const subject = params.get("subject") || params.get("order") || "";
    if (item || model || subject) {
      setValues((v) => ({
        ...v,
        vehicle: model || v.vehicle,
        message: [subject, item].filter(Boolean).join(" - ") || v.message,
      }));
    }
  }, []);

  function set(field: keyof typeof values) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((v) => ({ ...v, [field]: e.target.value }));
  }

  function openQuoteModal() {
    const event = new CustomEvent("wlr:open-quote", { detail: { mode: "book" } });
    window.dispatchEvent(event);
    window.setTimeout(() => {
      router.push("/contact");
    }, 400);
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setStatus("");
    window.setTimeout(() => {
      setPending(false);
      setStatus("Thank you. Your inquiry has been received and our team will respond shortly.");
    }, 800);
  }

  const fieldClasses =
    "bg-[#14161a] text-[#f2efe9] border border-[#2a2d33] placeholder:text-neutral-500 focus-visible:ring-2 focus-visible:ring-[#e0a32e] focus-visible:border-[#e0a32e]";

  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-heading"
      className="w-full bg-[#1d2025] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-8">
          {/* Left column: studio identity */}
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">
              Scottsdale Studio
            </p>
            <h2
              id="contact-form-heading"
              className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-white"
            >
              Apex Finish Studio in Scottsdale, AZ
            </h2>
            <p className="mt-4 text-base text-white/70">
              7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#e0a32e]" aria-hidden="true" />
                <a
                  href="tel:+14805550182"
                  className="text-base text-white tabular-nums hover:text-[#e0a32e] transition-colors"
                >
                  (480) 555-0182
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#e0a32e]" aria-hidden="true" />
                <a
                  href="mailto:bookings@apexfinishstudio.com"
                  className="text-base text-white hover:text-[#e0a32e] transition-colors"
                >
                  bookings@apexfinishstudio.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-[#e0a32e]" aria-hidden="true" />
                <span className="text-base text-white/70">
                  Scottsdale, AZ · Paradise Valley, AZ · Phoenix, AZ
                </span>
              </div>
            </div>

            <Button
              type="button"
              onClick={openQuoteModal}
              className="mt-10 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md px-6"
            >
              Book a Detail
            </Button>
          </div>

          {/* Vertical hairline rule */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="h-full w-px bg-[#2a2d33]" aria-hidden="true" />
          </div>

          {/* Right column: inquiry form */}
          <div className="lg:col-span-6">
            <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="contact-name" className="text-sm text-white">
                    Name
                  </Label>
                  <Input
                    id="contact-name"
                    name="name"
                    required
                    value={values.name}
                    onChange={set("name")}
                    placeholder="Your name"
                    className={fieldClasses}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-phone" className="text-sm text-white">
                    Phone
                  </Label>
                  <Input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={values.phone}
                    onChange={set("phone")}
                    placeholder="(480) 555-0000"
                    className={fieldClasses}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-email" className="text-sm text-white">
                  Email
                </Label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={values.email}
                  onChange={set("email")}
                  placeholder="you@example.com"
                  className={fieldClasses}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-vehicle" className="text-sm text-white">
                  Vehicle Make/Model
                </Label>
                <Input
                  id="contact-vehicle"
                  name="vehicle"
                  value={values.vehicle}
                  onChange={set("vehicle")}
                  placeholder="e.g. 2023 Porsche 911"
                  className={fieldClasses}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-message" className="text-sm text-white">
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={set("message")}
                  placeholder="Tell us about your vehicle and the service you are interested in."
                  className={fieldClasses}
                />
              </div>

              <Button
                type="submit"
                disabled={pending}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-md"
              >
                {pending ? "Sending..." : "Send Inquiry"}
              </Button>

              <p aria-live="polite" className="text-sm text-white/70 min-h-[1.25rem]">
                {status}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
