"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
} from "lucide-react";
import {
  ChoiceOption,
  TextArea,
  TextInput,
} from "@/components/forms/form-controls";
import { FormPageLayout } from "@/components/forms/form-page-layout";
import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  estimateBudgets,
  estimateCopy,
  estimateProjectStages,
  estimateProjectTypes,
  estimateRequirementOptions,
  estimateRequirementsByType,
  estimateSteps,
  estimateTimelines,
  type EstimateBudget,
  type EstimateProjectStage,
  type EstimateProjectType,
  type EstimateRequirementId,
  type EstimateTimeline,
} from "@/src/data/estimate/estimate";

type EstimateField =
  | "projectType"
  | "stage"
  | "description"
  | "requirements"
  | "customRequirements"
  | "budget"
  | "timeline"
  | "name"
  | "email"
  | "consent";

type EstimateErrors = Partial<Record<EstimateField, string>>;

type EstimateFormProps = {
  locale: Locale;
  initialType: EstimateProjectType | null;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const fieldOrder: EstimateField[] = [
  "projectType",
  "stage",
  "description",
  "requirements",
  "customRequirements",
  "budget",
  "timeline",
  "name",
  "email",
  "consent",
];

export function EstimateForm({ locale, initialType }: EstimateFormProps) {
  const text = estimateCopy.form;
  const errorsText = text.errors;
  const aside = estimateCopy.aside;
  const steps = estimateSteps;
  const lastStepIndex = steps.length - 1;

  const [stepIndex, setStepIndex] = useState(0);
  const [completed, setCompleted] = useState<boolean[]>(() =>
    steps.map(() => false)
  );
  const [projectType, setProjectType] = useState<EstimateProjectType | "">(
    initialType ?? ""
  );
  const [stage, setStage] = useState<EstimateProjectStage | "">("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState<EstimateRequirementId[]>([]);
  const [customRequirements, setCustomRequirements] = useState("");
  const [budget, setBudget] = useState<EstimateBudget | "">("");
  const [timeline, setTimeline] = useState<EstimateTimeline | "">("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [comments, setComments] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<EstimateErrors>({});
  const [showUnavailable, setShowUnavailable] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    headingRef.current?.focus();
  }, [stepIndex]);

  const currentStep = steps[stepIndex];
  const progressLabel = text.stepProgress[locale]
    .replace("{current}", String(stepIndex + 1))
    .replace("{total}", String(steps.length));

  const availableRequirementIds: EstimateRequirementId[] = projectType
    ? estimateRequirementsByType[projectType]
    : estimateRequirementOptions.map((option) => option.id);

  const availableRequirements = estimateRequirementOptions.filter((option) =>
    availableRequirementIds.includes(option.id)
  );

  function clearError(field: EstimateField) {
    setErrors((previous) => {
      if (!previous[field]) {
        return previous;
      }

      const next = { ...previous };
      delete next[field];
      return next;
    });
  }

  function handleProjectTypeChange(nextType: EstimateProjectType) {
    const allowed = estimateRequirementsByType[nextType];

    setProjectType(nextType);
    setRequirements((previous) =>
      previous.filter((requirement) => allowed.includes(requirement))
    );

    if (!allowed.includes("custom")) {
      setCustomRequirements("");
    }

    clearError("projectType");
    clearError("requirements");
    clearError("customRequirements");
    setShowUnavailable(false);
  }

  function toggleRequirement(id: EstimateRequirementId) {
    const active = requirements.includes(id);

    setRequirements(
      active
        ? requirements.filter((requirement) => requirement !== id)
        : [...requirements, id]
    );

    if (active && id === "custom") {
      setCustomRequirements("");
    }

    clearError("requirements");
    if (id === "custom") {
      clearError("customRequirements");
    }
    setShowUnavailable(false);
  }

  function validateStep(index: number): EstimateErrors {
    const nextErrors: EstimateErrors = {};

    if (index === 0) {
      if (!projectType) {
        nextErrors.projectType = text.overview.projectType.error[locale];
      }
      if (!stage) {
        nextErrors.stage = text.overview.stage.error[locale];
      }
      if (!description.trim()) {
        nextErrors.description = text.overview.description.error[locale];
      }
    } else if (index === 1) {
      if (requirements.length === 0) {
        nextErrors.requirements = text.requirements.error[locale];
      }
      if (requirements.includes("custom") && !customRequirements.trim()) {
        nextErrors.customRequirements = text.requirements.customError[locale];
      }
    } else if (index === 2) {
      if (!budget) {
        nextErrors.budget = text.budget.error[locale];
      }
      if (!timeline) {
        nextErrors.timeline = text.timeline.error[locale];
      }
    } else {
      if (!name.trim()) {
        nextErrors.name = errorsText.required[locale];
      }
      if (!email.trim()) {
        nextErrors.email = errorsText.required[locale];
      } else if (!emailPattern.test(email.trim())) {
        nextErrors.email = errorsText.email[locale];
      }
      if (!consent) {
        nextErrors.consent = text.contact.consentError[locale];
      }
    }

    return nextErrors;
  }

  function focusFirstError(nextErrors: EstimateErrors) {
    const firstError = fieldOrder.find((field) => nextErrors[field]);

    if (!firstError) {
      return;
    }

    let targetId = `estimate-${firstError}`;

    switch (firstError) {
      case "projectType":
        targetId = `estimate-type-${estimateProjectTypes[0].id}`;
        break;
      case "stage":
        targetId = `estimate-stage-${estimateProjectStages[0].id}`;
        break;
      case "description":
        targetId = "estimate-description";
        break;
      case "requirements":
        targetId = `estimate-req-${
          availableRequirements[0]?.id ?? "custom"
        }`;
        break;
      case "customRequirements":
        targetId = "estimate-custom-requirements";
        break;
      case "budget":
        targetId = `estimate-budget-${estimateBudgets[0].id}`;
        break;
      case "timeline":
        targetId = `estimate-timeline-${estimateTimelines[0].id}`;
        break;
      case "name":
        targetId = "estimate-name";
        break;
      case "email":
        targetId = "estimate-email";
        break;
      case "consent":
        targetId = "estimate-consent";
        break;
    }

    requestAnimationFrame(() => {
      document.getElementById(targetId)?.focus();
    });
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateStep(stepIndex);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setShowUnavailable(false);
      focusFirstError(nextErrors);
      return;
    }

    setCompleted((previous) =>
      previous.map((done, index) => (index === stepIndex ? true : done))
    );

    if (stepIndex < lastStepIndex) {
      setShowUnavailable(false);
      setStepIndex((index) => index + 1);
      return;
    }

    setShowUnavailable(true);
  }

  function goToStep(index: number) {
    const isReachable =
      index === stepIndex || index < stepIndex || completed[index];

    if (index === stepIndex || !isReachable) {
      return;
    }

    setErrors({});
    setShowUnavailable(false);
    setStepIndex(index);
  }

  function handleBack() {
    setErrors({});
    setShowUnavailable(false);
    setStepIndex((index) => Math.max(0, index - 1));
  }

  const projectTypeDescribedBy = errors.projectType
    ? "estimate-project-type-error"
    : undefined;
  const stageDescribedBy = errors.stage
    ? "estimate-stage-error"
    : undefined;
  const requirementsDescribedBy = [
    "estimate-requirements-hint",
    errors.requirements ? "estimate-requirements-error" : null,
  ]
    .filter(Boolean)
    .join(" ");
  const budgetDescribedBy = [
    "estimate-budget-hint",
    errors.budget ? "estimate-budget-error" : null,
  ]
    .filter(Boolean)
    .join(" ");
  const timelineDescribedBy = errors.timeline
    ? "estimate-timeline-error"
    : undefined;

  const asideNode = (
    <div className="md:sticky md:top-24">
      <nav aria-label={text.stepsNavLabel[locale]}>
        <ol className="grid grid-cols-4 gap-2 border-t border-grid-line md:gap-0 lg:flex lg:flex-col">
          {steps.map((step, index) => {
            const isCurrent = index === stepIndex;
            const isCompleted = completed[index] && !isCurrent;
            const isReachable =
              index === stepIndex || index < stepIndex || completed[index];

            return (
              <li
                key={step.id}
                className="border-b border-grid-line lg:last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => goToStep(index)}
                  disabled={!isReachable}
                  aria-current={isCurrent ? "step" : undefined}
                  className={cn(
                    "flex w-full flex-col items-start gap-1 pt-3 pb-4 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50 lg:flex-row lg:items-baseline lg:gap-3 lg:py-4",
                    isCurrent
                      ? "text-foreground"
                      : isCompleted
                        ? "text-foreground/65 hover:text-foreground"
                        : "cursor-default text-muted-foreground/70"
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[11px] tracking-[0.12em]",
                      isCurrent ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {step.number}
                  </span>
                  <span
                    className={cn(
                      "text-xs leading-4 lg:text-sm lg:leading-5",
                      isCurrent && "font-medium"
                    )}
                  >
                    {step.label[locale]}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="mt-8 border-t border-grid-line pt-6">
        <p className="text-sm leading-6 text-muted-foreground">
          {aside.contactPrompt[locale]}
        </p>
        <Link
          href={`/${locale}/contact`}
          className="group/link mt-3 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          {aside.contactLink[locale]}
          <ArrowUpRightIcon
            aria-hidden="true"
            className="size-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
          />
        </Link>
      </div>
    </div>
  );

  return (
    <FormPageLayout
      title={estimateCopy.title[locale]}
      description={estimateCopy.description[locale]}
      aside={asideNode}
    >
      <div className="border-b border-grid-line pb-6">
        <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
          {progressLabel}
        </p>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-3 scroll-mt-24 text-3xl font-medium leading-tight tracking-[-0.03em] text-balance outline-none md:text-4xl"
        >
          {currentStep.title[locale]}
        </h2>
      </div>

      <form
        onSubmit={handleFormSubmit}
        noValidate
        className="mt-8 flex flex-col gap-8"
      >
        {stepIndex === 0 && (
          <>
            <fieldset
              aria-describedby={projectTypeDescribedBy}
              className="flex flex-col gap-2"
            >
              <legend className="text-sm font-medium text-foreground">
                {text.overview.projectType.label[locale]}
              </legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {estimateProjectTypes.map((option) => (
                  <ChoiceOption
                    key={option.id}
                    id={`estimate-type-${option.id}`}
                    type="radio"
                    name="projectType"
                    value={option.id}
                    checked={projectType === option.id}
                    onChange={() => handleProjectTypeChange(option.id)}
                    label={option.label[locale]}
                  />
                ))}
              </div>
              {errors.projectType && (
                <p
                  id="estimate-project-type-error"
                  role="alert"
                  className="mt-1 text-xs leading-5 text-destructive"
                >
                  {errors.projectType}
                </p>
              )}
            </fieldset>

            <fieldset
              aria-describedby={stageDescribedBy}
              className="flex flex-col gap-2"
            >
              <legend className="text-sm font-medium text-foreground">
                {text.overview.stage.label[locale]}
              </legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {estimateProjectStages.map((option) => (
                  <ChoiceOption
                    key={option.id}
                    id={`estimate-stage-${option.id}`}
                    type="radio"
                    name="stage"
                    value={option.id}
                    checked={stage === option.id}
                    onChange={() => {
                      setStage(option.id);
                      clearError("stage");
                      setShowUnavailable(false);
                    }}
                    label={option.label[locale]}
                  />
                ))}
              </div>
              {errors.stage && (
                <p
                  id="estimate-stage-error"
                  role="alert"
                  className="mt-1 text-xs leading-5 text-destructive"
                >
                  {errors.stage}
                </p>
              )}
            </fieldset>

            <TextArea
              id="estimate-description"
              name="description"
              label={text.overview.description.label[locale]}
              placeholder={text.overview.description.placeholder[locale]}
              rows={5}
              required
              value={description}
              onChange={(event) => {
                setDescription(event.target.value);
                clearError("description");
                setShowUnavailable(false);
              }}
              error={errors.description}
            />
          </>
        )}

        {stepIndex === 1 && (
          <>
            <fieldset
              aria-describedby={requirementsDescribedBy || undefined}
              className="flex flex-col gap-2"
            >
              <legend className="text-sm font-medium text-foreground">
                {text.requirements.label[locale]}
              </legend>
              <p
                id="estimate-requirements-hint"
                className="text-xs leading-5 text-muted-foreground"
              >
                {text.requirements.hint[locale]}
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {availableRequirements.map((option) => (
                  <ChoiceOption
                    key={option.id}
                    id={`estimate-req-${option.id}`}
                    type="checkbox"
                    name="requirements"
                    value={option.id}
                    checked={requirements.includes(option.id)}
                    onChange={() => toggleRequirement(option.id)}
                    label={option.label[locale]}
                  />
                ))}
              </div>
              {errors.requirements && (
                <p
                  id="estimate-requirements-error"
                  role="alert"
                  className="mt-1 text-xs leading-5 text-destructive"
                >
                  {errors.requirements}
                </p>
              )}
            </fieldset>

            {requirements.includes("custom") && (
              <TextArea
                id="estimate-custom-requirements"
                name="customRequirements"
                label={text.requirements.customLabel[locale]}
                placeholder={text.requirements.customPlaceholder[locale]}
                rows={4}
                required
                value={customRequirements}
                onChange={(event) => {
                  setCustomRequirements(event.target.value);
                  clearError("customRequirements");
                  setShowUnavailable(false);
                }}
                error={errors.customRequirements}
              />
            )}
          </>
        )}

        {stepIndex === 2 && (
          <>
            <fieldset
              aria-describedby={budgetDescribedBy || undefined}
              className="flex flex-col gap-2"
            >
              <legend className="text-sm font-medium text-foreground">
                {text.budget.label[locale]}
              </legend>
              <p
                id="estimate-budget-hint"
                className="text-xs leading-5 text-muted-foreground"
              >
                {text.budget.disclaimer[locale]}
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {estimateBudgets.map((option) => (
                  <ChoiceOption
                    key={option.id}
                    id={`estimate-budget-${option.id}`}
                    type="radio"
                    name="budget"
                    value={option.id}
                    checked={budget === option.id}
                    onChange={() => {
                      setBudget(option.id);
                      clearError("budget");
                      setShowUnavailable(false);
                    }}
                    label={option.label[locale]}
                  />
                ))}
              </div>
              {errors.budget && (
                <p
                  id="estimate-budget-error"
                  role="alert"
                  className="mt-1 text-xs leading-5 text-destructive"
                >
                  {errors.budget}
                </p>
              )}
            </fieldset>

            <fieldset
              aria-describedby={timelineDescribedBy}
              className="flex flex-col gap-2"
            >
              <legend className="text-sm font-medium text-foreground">
                {text.timeline.label[locale]}
              </legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {estimateTimelines.map((option) => (
                  <ChoiceOption
                    key={option.id}
                    id={`estimate-timeline-${option.id}`}
                    type="radio"
                    name="timeline"
                    value={option.id}
                    checked={timeline === option.id}
                    onChange={() => {
                      setTimeline(option.id);
                      clearError("timeline");
                      setShowUnavailable(false);
                    }}
                    label={option.label[locale]}
                  />
                ))}
              </div>
              {errors.timeline && (
                <p
                  id="estimate-timeline-error"
                  role="alert"
                  className="mt-1 text-xs leading-5 text-destructive"
                >
                  {errors.timeline}
                </p>
              )}
            </fieldset>
          </>
        )}

        {stepIndex === 3 && (
          <>
            <div className="grid gap-6 sm:grid-cols-2">
              <TextInput
                id="estimate-name"
                name="name"
                label={text.contact.name.label[locale]}
                placeholder={text.contact.name.placeholder[locale]}
                autoComplete="name"
                required
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  clearError("name");
                  setShowUnavailable(false);
                }}
                error={errors.name}
              />

              <TextInput
                id="estimate-email"
                name="email"
                type="email"
                label={text.contact.email.label[locale]}
                placeholder={text.contact.email.placeholder[locale]}
                autoComplete="email"
                inputMode="email"
                required
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  clearError("email");
                  setShowUnavailable(false);
                }}
                error={errors.email}
              />
            </div>

            <TextInput
              id="estimate-company"
              name="company"
              label={text.contact.company.label[locale]}
              optional
              optionalLabel={text.optional[locale]}
              placeholder={text.contact.company.placeholder[locale]}
              autoComplete="organization"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
            />

            <TextArea
              id="estimate-comments"
              name="comments"
              label={text.contact.comments.label[locale]}
              optional
              optionalLabel={text.optional[locale]}
              placeholder={text.contact.comments.placeholder[locale]}
              rows={4}
              value={comments}
              onChange={(event) => setComments(event.target.value)}
            />

            <div className="flex flex-col gap-2">
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-foreground">
                <input
                  id="estimate-consent"
                  name="consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => {
                    setConsent(event.target.checked);
                    clearError("consent");
                    setShowUnavailable(false);
                  }}
                  aria-invalid={errors.consent ? true : undefined}
                  aria-describedby={
                    errors.consent ? "estimate-consent-error" : undefined
                  }
                  className="mt-1 size-4 shrink-0 accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2"
                />
                <span>{text.contact.consent[locale]}</span>
              </label>
              {errors.consent && (
                <p
                  id="estimate-consent-error"
                  role="alert"
                  className="text-xs leading-5 text-destructive"
                >
                  {errors.consent}
                </p>
              )}
            </div>
          </>
        )}

        <div className="flex flex-col gap-3 border-t border-grid-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          {stepIndex > 0 ? (
            <button
              type="button"
              onClick={handleBack}
              className={buttonVariants({
                variant: "outline",
                className:
                  "h-12 w-full gap-2 rounded-full border-border bg-background px-7 text-base hover:bg-muted sm:w-auto",
              })}
            >
              <ArrowLeftIcon aria-hidden="true" />
              {text.buttons.back[locale]}
            </button>
          ) : (
            <span aria-hidden="true" className="hidden sm:block" />
          )}

          <button
            type="submit"
            className={buttonVariants({
              className:
                "h-12 w-full gap-2 rounded-full bg-foreground px-7 text-base text-background hover:bg-foreground/90 sm:w-auto",
            })}
          >
            {stepIndex < lastStepIndex
              ? text.buttons.next[locale]
              : text.buttons.submit[locale]}
            {stepIndex < lastStepIndex && <ArrowRightIcon aria-hidden="true" />}
          </button>
        </div>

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
      </form>
    </FormPageLayout>
  );
}
