"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please enter a message of at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  function onSubmit(values: ContactFormValues) {
    setSubmittedName(values.name);
    reset();
  }

  if (submittedName) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-border bg-card p-8 text-center sm:p-10">
        <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-terracotta-light text-terracotta-dark">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </div>
        <h2 className="font-heading text-3xl font-semibold text-espresso">
          Message Received
        </h2>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Thank you, <span className="font-medium text-espresso">{submittedName}</span>.
          Your enquiry has been noted and our team will respond shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedName(null)}
          className="mt-6 inline-flex items-center justify-center rounded-full border border-border bg-cream px-6 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-sand"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-8"
    >
      <div className="space-y-1">
        <h2 className="font-heading text-3xl font-semibold text-espresso">
          Send a Message
        </h2>
        <p className="text-sm text-muted-foreground">
          Questions about products, custom orders, or salon visits? Write to us
          below.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="contact-name">Full Name</Label>
          <Input
            id="contact-name"
            placeholder="Amaka Okafor"
            aria-invalid={Boolean(errors.name)}
            className="h-11 rounded-xl bg-cream/60"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-xs text-destructive">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="contact-email">Email Address</Label>
          <Input
            id="contact-email"
            type="email"
            placeholder="amaka@example.com"
            aria-invalid={Boolean(errors.email)}
            className="h-11 rounded-xl bg-cream/60"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-destructive">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="contact-phone">
          Phone Number <span className="text-muted-foreground">(Optional)</span>
        </Label>
        <Input
          id="contact-phone"
          type="tel"
          placeholder="+234 800 000 0000"
          className="h-11 rounded-xl bg-cream/60"
          {...register("phone")}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          rows={5}
          placeholder="Tell us how we can help..."
          aria-invalid={Boolean(errors.message)}
          className="rounded-xl bg-cream/60"
          {...register("message")}
        />
        {errors.message && (
          <p className="text-xs text-destructive">{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-terracotta px-7 text-sm font-medium text-white transition-colors duration-200 hover:bg-terracotta-dark disabled:opacity-60 sm:w-auto"
      >
        <Send className="size-4" />
        Send Message
      </button>
    </form>
  );
}
