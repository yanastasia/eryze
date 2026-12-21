"use client";

import type { FormEvent } from "react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/content/site";

type ContactFormState = {
  company: string;
  email: string;
  message: string;
  name: string;
  projectType: string;
};

const initialState: ContactFormState = {
  company: "",
  email: "",
  message: "",
  name: "",
  projectType: "Website or launch",
};

const fieldClassName =
  "mt-2 w-full rounded-[0.85rem] border border-border bg-background/45 px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20";

export function ContactForm() {
  const [form, setForm] = useState<ContactFormState>(initialState);
  const [isPrepared, setIsPrepared] = useState(false);

  const updateField = (field: keyof ContactFormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setIsPrepared(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = `Project inquiry from ${form.name}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.company ? `Company: ${form.company}` : null,
      `Project: ${form.projectType}`,
      "",
      form.message,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    setIsPrepared(true);
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="grid gap-5" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-foreground">
          Name
          <input
            autoComplete="name"
            className={fieldClassName}
            name="name"
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Your name"
            required
            value={form.name}
          />
        </label>
        <label className="text-sm font-medium text-foreground">
          Email
          <input
            autoComplete="email"
            className={fieldClassName}
            name="email"
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="you@company.com"
            required
            type="email"
            value={form.email}
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-foreground">
          Company <span className="font-normal text-muted-foreground">(optional)</span>
          <input
            autoComplete="organization"
            className={fieldClassName}
            name="company"
            onChange={(event) => updateField("company", event.target.value)}
            placeholder="Company or team"
            value={form.company}
          />
        </label>
        <label className="text-sm font-medium text-foreground">
          Project type
          <select
            className={fieldClassName}
            name="projectType"
            onChange={(event) => updateField("projectType", event.target.value)}
            value={form.projectType}
          >
            <option>Website or launch</option>
            <option>Platform or digital product</option>
            <option>Internal system or automation</option>
            <option>Product or delivery collaboration</option>
            <option>Something else</option>
          </select>
        </label>
      </div>

      <label className="text-sm font-medium text-foreground">
        What are you working on?
        <textarea
          className={`${fieldClassName} min-h-36 resize-y`}
          name="message"
          onChange={(event) => updateField("message", event.target.value)}
          placeholder="A few sentences are enough."
          required
          value={form.message}
        />
      </label>

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit">Continue in email</Button>
        <p aria-live="polite" className="max-w-xs text-xs leading-5 text-muted-foreground">
          {isPrepared
            ? "Your email app should open with the details ready."
            : "This opens your email app with the details ready to send."}
        </p>
      </div>
    </form>
  );
}
