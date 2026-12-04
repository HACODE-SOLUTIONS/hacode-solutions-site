"use client";

import {
  type ChangeEvent,
  type FormEvent,
  type Ref,
  useEffect,
  useRef,
  useState,
} from "react";
import { Check } from "lucide-react";

const CONTACT_EMAIL = "contact@hacode.solutions";

type FieldName = "name" | "email" | "company" | "message";

type Values = Record<FieldName, string>;

type Errors = Partial<Record<FieldName, string>>;

const EMPTY: Values = {
  name: "",
  email: "",
  company: "",
  message: "",
};

const FIELD_CLASS =
  "w-full border-0 border-b border-white/25 bg-transparent px-0 py-3 text-base text-white outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-zinc-400 hover:border-white/50 focus:border-brand-cyan focus:shadow-[0_2px_0_0_#5EC2FF] [&:-webkit-autofill]:[box-shadow:0_0_0_1000px_#0A0A0B_inset] [&:-webkit-autofill]:[-webkit-text-fill-color:#fff]";

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email.";
  }
  if (!values.message.trim()) {
    errors.message = "Tell us the bottleneck or the outcome you want.";
  }
  return errors;
}

function buildMailto(values: Values): string {
  const name = values.name.trim();
  const email = values.email.trim();
  const company = values.company.trim();
  const message = values.message.trim();
  const subject = `Outcome request from ${name}`;
  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    ...(company ? [`Company: ${company}`] : []),
    "",
    message,
  ];

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

function openMailto(href: string) {
  const link = document.createElement("a");
  link.href = href;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan";

export function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sentHref, setSentHref] = useState<string | null>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (sentHref) successRef.current?.focus();
  }, [sentHref]);

  function update(field: FieldName, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = (
      [
        ["name", nameRef.current],
        ["email", emailRef.current],
        ["message", messageRef.current],
      ] as const
    ).find(([field]) => nextErrors[field]);

    if (firstInvalid) {
      firstInvalid[1]?.focus();
      return;
    }

    const href = buildMailto(values);
    setSentHref(href);
    window.setTimeout(() => openMailto(href), 60);
  }

  if (sentHref) {
    return (
      <div role="status" className="animate-rise motion-reduce:animate-none">
        <div className="relative mb-8 h-14 w-14" aria-hidden="true">
          <div className="absolute inset-0 animate-spin-once rounded-full bg-[conic-gradient(from_0deg,#7448FF,#ffffff_42%,#5EC2FF_72%,#7448FF)] motion-reduce:animate-none" />
          <div className="absolute inset-[2px] rounded-full bg-brand-black" />
          <div className="absolute inset-0 grid place-items-center">
            <Check
              className="h-5 w-5 animate-pop text-white motion-reduce:animate-none"
              strokeWidth={1.75}
            />
          </div>
        </div>
        <h2
          ref={successRef}
          tabIndex={-1}
          className={`text-2xl font-semibold tracking-tight text-white ${focusRing}`}
        >
          Your note is ready to send.
        </h2>
        <p className="mt-3 max-w-md text-base leading-relaxed text-zinc-300">
          Your email app should open with this message to {CONTACT_EMAIL}. Send
          it there, and we will reply within two business days.
        </p>
        <button
          type="button"
          onClick={() => openMailto(sentHref)}
          className={`mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-white px-6 text-base font-semibold text-brand-black transition-colors duration-300 hover:bg-brand-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white`}
        >
          Open email again
        </button>
        <button
          type="button"
          onClick={() => setSentHref(null)}
          className={`mt-3 min-h-11 w-full text-sm font-medium text-zinc-300 underline decoration-white/20 underline-offset-4 transition duration-300 hover:text-white hover:decoration-white ${focusRing}`}
        >
          Write another
        </button>
      </div>
    );
  }

  return (
    <form
      action={`mailto:${CONTACT_EMAIL}`}
      method="POST"
      encType="text/plain"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Contact"
      className="min-w-0"
    >
      <Field
        id="contact-name"
        name="name"
        label="Name"
        value={values.name}
        error={errors.name}
        delay="[animation-delay:240ms]"
        autoComplete="name"
        maxLength={80}
        required
        inputRef={nameRef}
        onChange={(value) => update("name", value)}
      />
      <Field
        id="contact-email"
        name="email"
        label="Email"
        type="email"
        value={values.email}
        error={errors.email}
        delay="[animation-delay:320ms]"
        autoComplete="email"
        inputMode="email"
        maxLength={120}
        required
        inputRef={emailRef}
        onChange={(value) => update("email", value)}
      />
      <Field
        id="contact-company"
        name="company"
        label="Company"
        value={values.company}
        delay="[animation-delay:400ms]"
        autoComplete="organization"
        maxLength={120}
        optional
        onChange={(value) => update("company", value)}
      />
      <Field
        id="contact-message"
        name="message"
        label="Bottleneck or outcome"
        value={values.message}
        error={errors.message}
        delay="[animation-delay:480ms]"
        autoComplete="off"
        maxLength={1000}
        required
        multiline
        placeholder="Where work is stuck, and the result you want."
        inputRef={messageRef}
        onChange={(value) => update("message", value)}
      />
      <div className="animate-rise motion-reduce:animate-none [animation-delay:560ms]">
        <button
          type="submit"
          className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-white px-6 text-base font-semibold text-brand-black transition-colors duration-300 hover:bg-brand-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:translate-y-px"
        >
          Send
        </button>
      </div>
    </form>
  );
}

function Field({
  id,
  name,
  label,
  value,
  error,
  delay,
  autoComplete,
  maxLength,
  onChange,
  type = "text",
  inputMode,
  required,
  optional,
  multiline,
  placeholder,
  inputRef,
}: {
  id: string;
  name: FieldName;
  label: string;
  value: string;
  error?: string;
  delay: string;
  autoComplete: string;
  maxLength: number;
  onChange: (value: string) => void;
  type?: "text" | "email";
  inputMode?: "email" | "text";
  required?: boolean;
  optional?: boolean;
  multiline?: boolean;
  placeholder?: string;
  inputRef?: Ref<HTMLInputElement | HTMLTextAreaElement>;
}) {
  const describedBy = error ? `${id}-error` : undefined;
  const border = error
    ? "border-red-400 focus:border-red-300 focus:shadow-[0_2px_0_0_#fca5a5]"
    : "";

  const shared = {
    id,
    name,
    value,
    maxLength,
    autoComplete,
    placeholder,
    required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    onChange: (
      event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => onChange(event.target.value),
    className: `${FIELD_CLASS} ${border} ${multiline ? "min-h-32 resize-none leading-relaxed" : "min-h-12"}`,
  };

  return (
    <div className={`mt-6 animate-rise motion-reduce:animate-none first:mt-0 ${delay}`}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-zinc-200">
        {label}
        {optional ? <span className="font-normal text-zinc-400"> (optional)</span> : null}
      </label>
      {multiline ? (
        <textarea
          {...shared}
          ref={inputRef as Ref<HTMLTextAreaElement>}
          rows={5}
        />
      ) : (
        <input
          {...shared}
          ref={inputRef as Ref<HTMLInputElement>}
          type={type}
          inputMode={inputMode}
          spellCheck={type === "email" ? false : undefined}
          autoCapitalize={type === "email" ? "none" : undefined}
        />
      )}
      {error ? (
        <p id={describedBy} role="alert" className="mt-2 text-sm text-red-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}
