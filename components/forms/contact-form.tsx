"use client";

import { useState, type FormEvent } from "react";
import {
  ChoiceOption,
  SelectInput,
  TextArea,
  TextInput,
} from "@/components/forms/form-controls";
import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/localize";
import {
  contactCopy,
  contactInterests,
  type ContactInterestId,
} from "@/src/data/contact/contact";
import { products } from "@/src/data/products/products";
import { solutions } from "@/src/data/solutions/solutions";

type ContactField = "name" | "email" | "interests" | "message";
type ContactErrors = Partial<Record<ContactField, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const fieldOrder: ContactField[] = ["name", "email", "interests", "message"];

type ContactFormProps = {
  locale: Locale;
  initialInterest: ContactInterestId | null;
};

export function ContactForm({ locale, initialInterest }: ContactFormProps) {
  const text = contactCopy.form;
  const errorsText = text.errors;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [interests, setInterests] = useState<ContactInterestId[]>(() =>
    initialInterest ? [initialInterest] : []
  );
  const [product, setProduct] = useState("");
  const [solution, setSolution] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [showUnavailable, setShowUnavailable] = useState(false);

  const showProduct = interests.includes("product");
  const showSolution = interests.includes("custom-software");

  function clearError(field: ContactField) {
    setErrors((previous) => {
      if (!previous[field]) {
        return previous;
      }

      const next = { ...previous };
      delete next[field];
      return next;
    });
  }

  function toggleInterest(id: ContactInterestId) {
    const active = interests.includes(id);

    setInterests(
      active
        ? interests.filter((interest) => interest !== id)
        : [...interests, id]
    );

    if (active && id === "product") {
      setProduct("");
    }

    if (active && id === "custom-software") {
      setSolution("");
    }

    clearError("interests");
    setShowUnavailable(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: ContactErrors = {};

    if (!name.trim()) {
      nextErrors.name = errorsText.required[locale];
    }

    if (!email.trim()) {
      nextErrors.email = errorsText.required[locale];
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = errorsText.email[locale];
    }

    if (interests.length === 0) {
      nextErrors.interests = errorsText.interests[locale];
    }

    if (!message.trim()) {
      nextErrors.message = errorsText.required[locale];
    }

    setErrors(nextErrors);

    const firstError = fieldOrder.find((field) => nextErrors[field]);

    if (firstError) {
      setShowUnavailable(false);
      const targetId =
        firstError === "interests"
          ? "contact-interest-custom-software"
          : `contact-${firstError}`;
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.focus();
      });
      return;
    }

    setShowUnavailable(true);
  }

  const interestsDescribedBy = [
    "contact-interests-hint",
    errors.interests ? "contact-interests-error" : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
      <div className="grid gap-6 sm:grid-cols-2">
        <TextInput
          id="contact-name"
          name="name"
          label={text.name.label[locale]}
          placeholder={text.name.placeholder[locale]}
          autoComplete="name"
          required
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            clearError("name");
          }}
          error={errors.name}
        />

        <TextInput
          id="contact-email"
          name="email"
          type="email"
          label={text.email.label[locale]}
          placeholder={text.email.placeholder[locale]}
          autoComplete="email"
          inputMode="email"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            clearError("email");
          }}
          error={errors.email}
        />
      </div>

      <TextInput
        id="contact-company"
        name="company"
        label={text.company.label[locale]}
        optional
        optionalLabel={text.optional[locale]}
        placeholder={text.company.placeholder[locale]}
        autoComplete="organization"
        value={company}
        onChange={(event) => setCompany(event.target.value)}
      />

      <fieldset
        aria-describedby={interestsDescribedBy || undefined}
        className="flex flex-col gap-2"
      >
        <legend className="text-sm font-medium text-foreground">
          {text.interests.label[locale]}
        </legend>
        <p id="contact-interests-hint" className="text-xs leading-5 text-muted-foreground">
          {text.interests.hint[locale]}
        </p>

        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {contactInterests.map((option) => (
            <ChoiceOption
              key={option.id}
              id={`contact-interest-${option.id}`}
              type="checkbox"
              name="interests"
              value={option.id}
              checked={interests.includes(option.id)}
              onChange={() => toggleInterest(option.id)}
              label={option.label[locale]}
            />
          ))}
        </div>

        {errors.interests && (
          <p
            id="contact-interests-error"
            role="alert"
            className="mt-1 text-xs leading-5 text-destructive"
          >
            {errors.interests}
          </p>
        )}
      </fieldset>

      {showProduct && (
        <SelectInput
          id="contact-product"
          name="product"
          label={text.product.label[locale]}
          value={product}
          onChange={(event) => setProduct(event.target.value)}
        >
          <option value="">{text.product.placeholder[locale]}</option>
          {products.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </SelectInput>
      )}

      {showSolution && (
        <SelectInput
          id="contact-solution"
          name="solution"
          label={text.solution.label[locale]}
          value={solution}
          onChange={(event) => setSolution(event.target.value)}
        >
          <option value="">{text.solution.placeholder[locale]}</option>
          {solutions.map((item) => (
            <option key={item.id} value={item.id}>
              {localize(item.title, locale)}
            </option>
          ))}
        </SelectInput>
      )}

      <TextArea
        id="contact-message"
        name="message"
        label={text.message.label[locale]}
        placeholder={text.message.placeholder[locale]}
        rows={5}
        required
        value={message}
        onChange={(event) => {
          setMessage(event.target.value);
          clearError("message");
        }}
        error={errors.message}
      />

      <div className="flex flex-col items-start gap-4">
        <button
          type="submit"
          className={buttonVariants({
            className:
              "h-12 w-full rounded-full bg-foreground px-7 text-base text-background hover:bg-foreground/90 sm:w-auto",
          })}
        >
          {text.submit[locale]}
        </button>

        <div aria-live="polite">
          {showUnavailable && (
            <p
              role="status"
              className="max-w-xl border-l-2 border-foreground pl-4 text-sm leading-6 text-foreground"
            >
              {text.unavailable[locale]}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
