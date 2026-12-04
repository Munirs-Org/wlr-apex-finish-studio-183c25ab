"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Mail, Phone, MapPin, Clock } from "lucide-react";

const serviceOptions = [
  "Interior Detail",
  "Exterior Detail",
  "Full Car Detailing",
  "PPF Clear Bra Installation",
  "Multi-Stage Paint Correction",
  "Ceramic Coating",
];

const keyPoints = [
  { icon: Mail, label: "Email", value: "bookings@apexfinishstudio.com" },
  { icon: Phone, label: "Phone", value: "(480) 555-0182" },
  { icon: MapPin, label: "Studio", value: "7420 E Camelback Rd, Suite 110, Scottsdale, AZ 85251" },
  { icon: Clock, label: "Hours", value: "Mon-Fri 8 AM-6 PM, Sat 9 AM-2 PM" },
];

export default function ContactSplit() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle: "",
    service: "",
    message: "",
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item") || params.get("model") || params.get("subject");
    if (item) {
      setForm((f) => ({
        ...f,
        service: serviceOptions.includes(item) ? item : f.service,
        message: f.message || `I'm interested in ${item}.`,
      }));
    }
  }, []);

  function update(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.name || !form.email) {
      setStatus("error");
      return;
    }
    setPending(true);
    setStatus("idle");
    window.setTimeout(() => {
      setPending(false);
      setStatus("success");
      setForm({ name: "", email: "", phone: "", vehicle: "", service: "", message: "" });
    }, 900);
  }

  return (
    <section id="contact-form-and-details" className="w-full bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">// STUDIO CONTACTS</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            Contact Apex Finish Studio Directly
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Send a consultation request or reach the studio directly. Every inquiry is answered by a
            detailing specialist, not a call center.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-12">
          {/* Form card, left */}
          <div className="rounded-xl border border-border bg-background p-6 md:p-8">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5" noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="min-w-0">
                  <Label htmlFor="contact-name">Name</Label>
                  <Input
                    id="contact-name"
                    name="name"
                    className="mt-2 min-w-0"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="min-w-0">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="mt-2 min-w-0"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="min-w-0">
                  <Label htmlFor="contact-phone">Phone</Label>
                  <Input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    className="mt-2 min-w-0 tabular-nums"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    autoComplete="tel"
                  />
                </div>
                <div className="min-w-0">
                  <Label htmlFor="contact-vehicle">Vehicle Make/Model</Label>
                  <Input
                    id="contact-vehicle"
                    name="vehicle"
                    className="mt-2 min-w-0"
                    value={form.vehicle}
                    onChange={(e) => update("vehicle", e.target.value)}
                    placeholder="e.g. 2023 Porsche 911"
                  />
                </div>
              </div>

              <div className="min-w-0">
                <Label htmlFor="contact-service">Service Interest</Label>
                <select
                  id="contact-service"
                  name="service"
                  className="mt-2 flex h-10 w-full min-w-0 rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  value={form.service}
                  onChange={(e) => update("service", e.target.value)}
                >
                  <option value="">Select a service</option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="min-w-0">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  className="mt-2 min-w-0"
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Tell us about your vehicle and what you'd like done."
                />
              </div>

              <div aria-live="polite" className="min-h-[1.25rem] text-sm">
                {status === "error" && (
                  <p className="text-destructive">Please provide at least your name and email.</p>
                )}
                {status === "success" && (
                  <p className="text-accent">Request received. A detailing specialist will follow up shortly.</p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full whitespace-nowrap bg-primary text-primary-foreground"
                disabled={pending}
              >
                {pending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending
                  </>
                ) : (
                  "Request Consultation"
                )}
              </Button>
            </form>
          </div>

          {/* Verified details, right, separated by gold hairline */}
          <div className="relative lg:pl-12">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-accent to-transparent lg:block"
            />
            <ul className="space-y-8">
              {keyPoints.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-surface-alt text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      {"//"} {label}
                    </p>
                    <p className="mt-1 break-words text-base text-foreground tabular-nums">{value}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-sm text-muted-foreground">
              Prefer to talk it through? Call the studio during business hours or send the form and we
              will respond the same business day.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
