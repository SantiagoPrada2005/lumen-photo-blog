"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Check, Envelope, Spinner } from "@phosphor-icons/react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (data: FormData) => {
    const errs: Record<string, string> = {};
    if (!data.get("name")) errs.name = "Name is required";
    const email = data.get("email") as string;
    if (!email) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Please enter a valid email";
    if (!data.get("message")) errs.message = "Message is required";
    return errs;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    const data = new FormData(e.currentTarget);
    const errs = validate(data);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });
      if (!res.ok) {
        const body = await res.json();
        if (body.error && typeof body.error === "object") {
          setErrors(Object.fromEntries(Object.entries(body.error).map(([k, v]) => [k, (v as string[]).join(", ")])));
        }
        throw new Error("Failed to send message");
      }
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="flex flex-col items-center text-center py-16">
        <div className="size-16 flex items-center justify-center rounded-full bg-gold-muted/30 text-gold mb-6">
          <Check className="size-8" weight="light" />
        </div>
        <h3 className="font-heading text-2xl tracking-tight mb-2">Message sent</h3>
        <p className="text-muted-foreground font-sans max-w-[40ch]">
          Thank you for reaching out. We respond to every inquiry within 48 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm font-medium font-sans text-foreground">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          className={`px-4 py-3 rounded-xl bg-background border text-foreground placeholder:text-muted-foreground/50 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-gold/30 transition-all duration-300 ${
            errors.name ? "border-destructive" : "border-border"
          }`}
          placeholder="Your full name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name && <p id="name-error" className="text-xs text-destructive font-sans">{errors.name}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium font-sans text-foreground">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className={`px-4 py-3 rounded-xl bg-background border text-foreground placeholder:text-muted-foreground/50 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-gold/30 transition-all duration-300 ${
            errors.email ? "border-destructive" : "border-border"
          }`}
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && <p id="email-error" className="text-xs text-destructive font-sans">{errors.email}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium font-sans text-foreground">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={`px-4 py-3 rounded-xl bg-background border text-foreground placeholder:text-muted-foreground/50 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-gold/30 transition-all duration-300 resize-none ${
            errors.message ? "border-destructive" : "border-border"
          }`}
          placeholder="Tell us about your project, inquiry, or collaboration idea..."
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && <p id="message-error" className="text-xs text-destructive font-sans">{errors.message}</p>}
      </div>

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-full px-8 py-6 bg-foreground text-background hover:bg-foreground/90 group active:scale-[0.98] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] disabled:opacity-50 w-fit"
      >
        {status === "submitting" ? (
          <>
            <Spinner className="size-4 animate-spin" weight="light" />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <span className="ml-2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-background/10 group-hover:translate-x-1 group-hover:-translate-y-[1px] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
              <Envelope className="size-3.5" weight="light" />
            </span>
          </>
        )}
      </Button>

      {status === "error" && (
        <div role="alert" className="px-4 py-3 rounded-xl bg-destructive/5 border border-destructive/20 text-sm text-destructive font-sans">
          Something went wrong. Please try again or email us directly at hello@lumen.gallery.
        </div>
      )}
    </form>
  );
}
