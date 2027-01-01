"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactFormData } from "@/lib/contact-schema";
import { Button } from "@/components/ui/button";

const projectTypes = [
  "Custom Software Development",
  "Web Application Development",
  "Automation & Integration",
  "AI-powered Solutions",
  "Other",
];

const budgetRanges = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "Not sure yet",
];

const timelines = [
  "ASAP",
  "1–3 months",
  "3–6 months",
  "6+ months",
  "Flexible",
];

export function ContactForm() {
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = React.useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        setStatus("error");
        setErrorMessage(json.errors?.form?.[0] ?? "Submission failed. Please try again.");
        return;
      }

      setStatus("success");
      reset();
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-lg border border-accent/30 bg-accent/10 p-8 text-center">
        <p className="font-space-grotesk text-lg font-medium text-accent">
          Thank you for reaching out.
        </p>
        <p className="mt-2 text-sm text-muted">
          We will get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-text">
            Name *
          </label>
          <input
            id="name"
            type="text"
            {...register("name")}
            className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text placeholder-muted focus:border-accent focus:outline-none"
            placeholder="Your name"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-text">
            Work email *
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text placeholder-muted focus:border-accent focus:outline-none"
            placeholder="you@company.com"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="company" className="mb-2 block text-sm font-medium text-text">
          Company (optional)
        </label>
        <input
          id="company"
          type="text"
          {...register("company")}
          className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text placeholder-muted focus:border-accent focus:outline-none"
          placeholder="Your company"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="projectType" className="mb-2 block text-sm font-medium text-text">
            Project type *
          </label>
          <select
            id="projectType"
            {...register("projectType")}
            className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text focus:border-accent focus:outline-none"
          >
            <option value="">Select a type</option>
            {projectTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p className="mt-1 text-xs text-red-400">{errors.projectType.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="budget" className="mb-2 block text-sm font-medium text-text">
            Budget range (optional)
          </label>
          <select
            id="budget"
            {...register("budget")}
            className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text focus:border-accent focus:outline-none"
          >
            <option value="">Select a range</option>
            {budgetRanges.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="description" className="mb-2 block text-sm font-medium text-text">
          Project description *
        </label>
        <textarea
          id="description"
          rows={5}
          {...register("description")}
          className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text placeholder-muted focus:border-accent focus:outline-none"
          placeholder="Tell us about your project..."
        />
        {errors.description && (
          <p className="mt-1 text-xs text-red-400">{errors.description.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="timeline" className="mb-2 block text-sm font-medium text-text">
          Timeline (optional)
        </label>
        <select
          id="timeline"
          {...register("timeline")}
          className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text focus:border-accent focus:outline-none"
        >
          <option value="">Select a timeline</option>
          {timelines.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {status === "error" && (
        <p className="text-sm text-red-400">{errorMessage}</p>
      )}

      <Button type="submit" variant="primary" size="lg" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Send enquiry"}
      </Button>
    </form>
  );
}
