"use client";

import Script from "next/script";
import { useEffect, useId, useRef, useState } from "react";

import {
  accountantOptions,
  businessTypeOptions,
  enquirySchema,
  fieldMessages,
  registeredOptions,
} from "@/lib/enquiry";
import { company } from "@/lib/site";

type FieldErrors = Partial<Record<string, string>>;

type FormState = {
  name: string;
  email: string;
  businessName: string;
  businessType: (typeof businessTypeOptions)[number] | "";
  companyRegistered: (typeof registeredOptions)[number] | "";
  hasAccountant: (typeof accountantOptions)[number] | "";
  helpWith: string;
  message: string;
  updatesOptIn: boolean;
  company_website: string;
};

const emptyForm: FormState = {
  name: "",
  email: "",
  businessName: "",
  businessType: "",
  companyRegistered: "",
  hasAccountant: "",
  helpWith: "",
  message: "",
  updatesOptIn: false,
  company_website: "",
};

const choiceKeys = ["businessType", "companyRegistered", "hasAccountant"] as const;

function ErrorText({ id, text }: { id: string; text?: string }) {
  return text ? (
    <span id={id} className="text-[13px] font-normal text-clay-deep">
      {text}
    </span>
  ) : null;
}

function ChoiceGroup<T extends string>({
  id,
  legend,
  name,
  options,
  value,
  error,
  onChange,
}: {
  id: string;
  legend: string;
  name: string;
  options: readonly T[];
  value: T | "";
  error?: string;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset
      className="field m-0 flex-none border-0 p-0"
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${id}-error` : undefined}
    >
      <legend className="mb-2">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className="choice">
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
      <ErrorText id={`${id}-error`} text={error} />
    </fieldset>
  );
}

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

declare global {
  interface Window {
    turnstile?: {
      render: (
        element: HTMLElement,
        options: {
          sitekey: string;
          theme?: "light";
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        },
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

export function ContactForm({ nonce }: { nonce?: string }) {
  const baseId = useId();
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);
  const successRef = useRef<HTMLHeadingElement>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [csrfToken, setCsrfToken] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [scriptReady, setScriptReady] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/csrf", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("csrf");
        }
        const data = (await response.json()) as { csrfToken?: string };
        if (!data.csrfToken) {
          throw new Error("csrf");
        }
        setCsrfToken(data.csrfToken);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        setFormError(`The form could not be started. Please email ${company.email}.`);
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (
      !scriptReady ||
      !siteKey ||
      !widgetRef.current ||
      !window.turnstile ||
      widgetId.current
    ) {
      return;
    }
    widgetId.current = window.turnstile.render(widgetRef.current, {
      sitekey: siteKey,
      theme: "light",
      callback: (token) => setTurnstileToken(token),
      "expired-callback": () => setTurnstileToken(""),
      "error-callback": () => setTurnstileToken(""),
    });
  }, [scriptReady]);

  useEffect(() => {
    if (done) {
      successRef.current?.focus();
    }
  }, [done]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    const parsed = enquirySchema.safeParse({
      ...form,
      csrfToken: csrfToken || "0".repeat(32),
      turnstileToken,
    });
    const missingChoice = choiceKeys.some((key) => !form[key]);
    if (!parsed.success || missingChoice) {
      const nextErrors: FieldErrors = {};
      if (!parsed.success) {
        for (const issue of parsed.error.issues) {
          const key = issue.path[0];
          if (typeof key === "string" && !nextErrors[key]) {
            nextErrors[key] = fieldMessages[key] ?? "Check this field and try again.";
          }
        }
      }
      for (const key of choiceKeys) {
        if (!form[key]) {
          nextErrors[key] = fieldMessages[key];
        }
      }
      if (!csrfToken) {
        nextErrors.csrfToken = fieldMessages.csrfToken;
      }
      setErrors(nextErrors);
      return;
    }
    if (siteKey && !turnstileToken) {
      setErrors({ turnstileToken: fieldMessages.turnstileToken });
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          csrfToken,
          turnstileToken,
          company_website: form.company_website,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: FieldErrors;
        delivered?: boolean;
      };
      if (!response.ok || !data.ok) {
        setErrors(data.fieldErrors ?? {});
        setFormError(data.message ?? `Please email ${company.email} instead.`);
        if (widgetId.current && window.turnstile) {
          window.turnstile.reset(widgetId.current);
          setTurnstileToken("");
        }
        return;
      }
      setDone(
        data.message ??
          "We review every enquiry personally, and if we're a good fit we'll be in touch with the next step.",
      );
      setForm(emptyForm);
      setErrors({});
    } catch {
      setFormError(`We could not send your message. Please email ${company.email}.`);
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div
        className="rounded-2xl border border-line bg-peach px-7 py-10 md:px-10"
        role="status"
      >
        <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-sage text-white">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h3 ref={successRef} tabIndex={-1} className="font-serif text-4xl font-medium">
          Thanks! We&apos;ve got your enquiry.
        </h3>
        <p className="mt-4 max-w-md text-base leading-relaxed font-light">{done}</p>
        <button
          type="button"
          className="btn btn-secondary mt-8"
          onClick={() => {
            setDone("");
            setTurnstileToken("");
            if (widgetId.current && window.turnstile) {
              window.turnstile.reset(widgetId.current);
            }
          }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={onSubmit} noValidate>
      <div
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <label>
          Company website
          <input
            name="company_website"
            tabIndex={-1}
            autoComplete="off"
            value={form.company_website}
            onChange={(event) => update("company_website", event.target.value)}
          />
        </label>
      </div>
      <div className="flex flex-wrap gap-5">
        <label className="field" htmlFor={`${baseId}-name`}>
          Name
          <input
            id={`${baseId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? `${baseId}-name-error` : undefined}
            onChange={(event) => update("name", event.target.value)}
          />
          <ErrorText id={`${baseId}-name-error`} text={errors.name} />
        </label>
        <label className="field" htmlFor={`${baseId}-email`}>
          Email
          <input
            id={`${baseId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? `${baseId}-email-error` : undefined}
            onChange={(event) => update("email", event.target.value)}
          />
          <ErrorText id={`${baseId}-email-error`} text={errors.email} />
        </label>
      </div>
      <label className="field flex-none" htmlFor={`${baseId}-business`}>
        <span>
          Business name <span className="font-normal text-label">(optional)</span>
        </span>
        <input
          id={`${baseId}-business`}
          name="businessName"
          type="text"
          autoComplete="organization"
          value={form.businessName}
          aria-invalid={errors.businessName ? true : undefined}
          aria-describedby={errors.businessName ? `${baseId}-business-error` : undefined}
          onChange={(event) => update("businessName", event.target.value)}
        />
        <ErrorText id={`${baseId}-business-error`} text={errors.businessName} />
      </label>
      <ChoiceGroup
        id={`${baseId}-type`}
        legend="What best describes you?"
        name="businessType"
        options={businessTypeOptions}
        value={form.businessType}
        error={errors.businessType}
        onChange={(value) => update("businessType", value)}
      />
      <ChoiceGroup
        id={`${baseId}-registered`}
        legend="If you're a limited company, is your company registered?"
        name="companyRegistered"
        options={registeredOptions}
        value={form.companyRegistered}
        error={errors.companyRegistered}
        onChange={(value) => update("companyRegistered", value)}
      />
      <ChoiceGroup
        id={`${baseId}-accountant`}
        legend="Do you already have an accountant?"
        name="hasAccountant"
        options={accountantOptions}
        value={form.hasAccountant}
        error={errors.hasAccountant}
        onChange={(value) => update("hasAccountant", value)}
      />
      <label className="field flex-none" htmlFor={`${baseId}-help`}>
        What are you looking for help with?
        <textarea
          id={`${baseId}-help`}
          name="helpWith"
          rows={3}
          required
          value={form.helpWith}
          aria-invalid={errors.helpWith ? true : undefined}
          aria-describedby={errors.helpWith ? `${baseId}-help-error` : undefined}
          onChange={(event) => update("helpWith", event.target.value)}
        />
        <ErrorText id={`${baseId}-help-error`} text={errors.helpWith} />
      </label>
      <label className="field flex-none" htmlFor={`${baseId}-message`}>
        <span>
          Anything else we should know?{" "}
          <span className="font-normal text-label">(optional)</span>
        </span>
        <textarea
          id={`${baseId}-message`}
          name="message"
          rows={3}
          value={form.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? `${baseId}-message-error` : undefined}
          onChange={(event) => update("message", event.target.value)}
        />
        <ErrorText id={`${baseId}-message-error`} text={errors.message} />
      </label>
      <label className="flex items-start gap-3 text-[14px] leading-relaxed text-muted">
        <input
          type="checkbox"
          name="updatesOptIn"
          className="mt-1 h-4 w-4 shrink-0 accent-clay"
          checked={form.updatesOptIn}
          onChange={(event) => update("updatesOptIn", event.target.checked)}
        />
        <span>
          Yes please, I&apos;d also like helpful tax tips, deadline reminders and business
          updates from Halili &amp; Co. You can unsubscribe at any time.
        </span>
      </label>
      {siteKey ? (
        <div>
          <div ref={widgetRef} className="min-h-16" />
          {errors.turnstileToken ? (
            <p className="text-[13px] font-normal text-clay-deep">
              {errors.turnstileToken}
            </p>
          ) : null}
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            nonce={nonce}
            strategy="afterInteractive"
            onLoad={() => setScriptReady(true)}
          />
        </div>
      ) : null}
      {formError ? (
        <p role="alert" className="rounded-xl bg-peach px-4 py-3 text-sm text-clay-deep">
          {formError}
        </p>
      ) : null}
      <button
        type="submit"
        className="btn btn-primary mt-2 w-full sm:w-auto sm:self-start"
        disabled={pending || !csrfToken}
      >
        {pending ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
