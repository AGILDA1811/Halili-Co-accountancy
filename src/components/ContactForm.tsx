"use client";

import Script from "next/script";
import { useEffect, useId, useRef, useState } from "react";

import { enquirySchema, fieldMessages, serviceOptions } from "@/lib/enquiry";
import { company } from "@/lib/site";

type FieldErrors = Partial<Record<string, string>>;

type FormState = {
  name: string;
  email: string;
  phone: string;
  service: (typeof serviceOptions)[number] | "";
  message: string;
  company_website: string;
};

const emptyForm: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  company_website: "",
};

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
    if (!parsed.success || !form.service) {
      const nextErrors: FieldErrors = {};
      if (!parsed.success) {
        for (const issue of parsed.error.issues) {
          const key = issue.path[0];
          if (typeof key === "string" && !nextErrors[key]) {
            nextErrors[key] = fieldMessages[key] ?? "Check this field and try again.";
          }
        }
      }
      if (!form.service) {
        nextErrors.service = fieldMessages.service;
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
          "Thank you. We have received your message and will come back within one working day.",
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
        className="rounded-2xl border border-sage/20 bg-sage-soft/60 px-7 py-10 md:px-10"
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
          Message received.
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
          Send another message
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
          Full name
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
          {errors.name ? (
            <span
              id={`${baseId}-name-error`}
              className="text-[13px] font-normal text-clay-deep"
            >
              {errors.name}
            </span>
          ) : null}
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
          {errors.email ? (
            <span
              id={`${baseId}-email-error`}
              className="text-[13px] font-normal text-clay-deep"
            >
              {errors.email}
            </span>
          ) : null}
        </label>
      </div>
      <div className="flex flex-wrap gap-5">
        <label className="field" htmlFor={`${baseId}-phone`}>
          <span>
            Phone <span className="font-normal text-label">(optional)</span>
          </span>
          <input
            id={`${baseId}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? `${baseId}-phone-error` : undefined}
            onChange={(event) => update("phone", event.target.value)}
          />
          {errors.phone ? (
            <span
              id={`${baseId}-phone-error`}
              className="text-[13px] font-normal text-clay-deep"
            >
              {errors.phone}
            </span>
          ) : null}
        </label>
        <label className="field" htmlFor={`${baseId}-service`}>
          Service needed
          <select
            id={`${baseId}-service`}
            name="service"
            required
            value={form.service}
            aria-invalid={errors.service ? true : undefined}
            aria-describedby={errors.service ? `${baseId}-service-error` : undefined}
            onChange={(event) =>
              update("service", event.target.value as FormState["service"])
            }
          >
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service ? (
            <span
              id={`${baseId}-service-error`}
              className="text-[13px] font-normal text-clay-deep"
            >
              {errors.service}
            </span>
          ) : null}
        </label>
      </div>
      <label className="field" htmlFor={`${baseId}-message`}>
        <span>
          About your business <span className="font-normal text-label">(optional)</span>
        </span>
        <textarea
          id={`${baseId}-message`}
          name="message"
          rows={4}
          value={form.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? `${baseId}-message-error` : undefined}
          onChange={(event) => update("message", event.target.value)}
        />
        {errors.message ? (
          <span
            id={`${baseId}-message-error`}
            className="text-[13px] font-normal text-clay-deep"
          >
            {errors.message}
          </span>
        ) : null}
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
        <p
          role="alert"
          className="rounded-xl bg-peach/60 px-4 py-3 text-sm text-clay-deep"
        >
          {formError}
        </p>
      ) : null}
      <button
        type="submit"
        className="btn btn-primary mt-2 w-full sm:w-auto sm:self-start"
        disabled={pending || !csrfToken}
      >
        {pending ? "Sending…" : "Begin the conversation →"}
      </button>
    </form>
  );
}
