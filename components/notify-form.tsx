"use client";

import { useId, useState, useSyncExternalStore, useTransition, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { notify } from "@/lib/site";
import {
  clearNotifySignup,
  hasNotifyErrors,
  hasNotifySignup,
  notifyErrorCopy,
  submitNotifyRequest,
  validateNotify,
  type NotifyErrors,
} from "@/lib/notify";

function subscribeToSignup(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  return () => window.removeEventListener("storage", onStoreChange);
}

export function NotifyForm() {
  const nameId = useId();
  const contactId = useId();
  const nameErrorId = useId();
  const contactErrorId = useId();
  const reduce = useReducedMotion();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [errors, setErrors] = useState<NotifyErrors>({});
  const saved = useSyncExternalStore(subscribeToSignup, hasNotifySignup, () => false);
  const [submitted, setSubmitted] = useState(false);
  const [cleared, setCleared] = useState(false);
  const done = (saved || submitted) && !cleared;
  const [pending, startTransition] = useTransition();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateNotify(name, contact);
    setErrors(nextErrors);
    if (hasNotifyErrors(nextErrors)) {
      return;
    }
    startTransition(async () => {
      try {
        await submitNotifyRequest({ name: name.trim(), contact: contact.trim() });
        setCleared(false);
        setSubmitted(true);
      } catch {
        setErrors({ contact: notifyErrorCopy.submit });
      }
    });
  };

  return (
    <section id="notify" className="relative scroll-mt-24 border-t border-white/10 py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,106,19,0.16),transparent_62%)]"
      />
      <div className="relative mx-auto w-full max-w-xl px-5">
        <SectionHeading eyebrow={notify.eyebrow} title={notify.title} text={notify.text} />
        <div className="mt-8 border border-white/10 bg-card/90 p-5 backdrop-blur-sm sm:p-7">
          {done ? (
            <motion.div
              role="status"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <div className="grid size-12 place-items-center rounded-full border border-brand text-brand">
                <Icon name="check" />
              </div>
              <h3 className="mt-4 text-2xl font-extrabold">{notify.successTitle}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{notify.successText}</p>
              <Button
                type="button"
                variant="outline"
                className="mt-6 h-11 px-4"
                onClick={() => {
                  clearNotifySignup();
                  setSubmitted(false);
                  setCleared(true);
                  setName("");
                  setContact("");
                  setErrors({});
                }}
              >
                {notify.again}
              </Button>
            </motion.div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor={nameId}>
                  {notify.nameLabel}
                  <span className="text-xs font-normal text-muted-foreground">
                    {notify.required}
                  </span>
                </Label>
                <Input
                  id={nameId}
                  name="name"
                  autoComplete="name"
                  maxLength={80}
                  value={name}
                  placeholder={notify.namePlaceholder}
                  aria-required="true"
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? nameErrorId : undefined}
                  className="h-12 px-3 text-base md:text-base"
                  onChange={(event) => setName(event.target.value)}
                />
                {errors.name ? (
                  <p id={nameErrorId} role="alert" className="text-sm text-rose-300">
                    {errors.name}
                  </p>
                ) : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor={contactId}>
                  {notify.contactLabel}
                  <span className="text-xs font-normal text-muted-foreground">
                    {notify.required}
                  </span>
                </Label>
                <Input
                  id={contactId}
                  name="contact"
                  dir="ltr"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  maxLength={120}
                  value={contact}
                  placeholder={notify.contactPlaceholder}
                  aria-required="true"
                  aria-invalid={errors.contact ? true : undefined}
                  aria-describedby={errors.contact ? contactErrorId : undefined}
                  className="h-12 px-3 text-left text-base md:text-base"
                  onChange={(event) => setContact(event.target.value)}
                />
                {errors.contact ? (
                  <p id={contactErrorId} role="alert" className="text-sm text-rose-300">
                    {errors.contact}
                  </p>
                ) : null}
              </div>
              <Button type="submit" size="xl" className="w-full" disabled={pending}>
                {pending ? notify.pending : notify.submit}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
