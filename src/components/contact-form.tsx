"use client";

import { useId, useState } from "react";
import { Mail, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { services } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<"name" | "mobile", string>>;

const fieldClass = "h-12 rounded-xl text-base";

/**
 * The site is static, so the form composes the enquiry and hands it to WhatsApp
 * (or the visitor's email app). Nothing is stored or sent to a third party.
 */
export function ContactForm() {
  const id = useId();
  const [kinds, setKinds] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});

  function compose(form: HTMLFormElement) {
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const name = get("name");
    const mobile = get("mobile").replace(/[\s-]/g, "");

    const next: Errors = {};
    if (!name) next.name = "Please enter your name.";
    if (!/^(\+?91)?[6-9]\d{9}$/.test(mobile)) next.mobile = "Enter a 10-digit mobile number.";
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLInputElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return null;
    }

    const lines = [
      `Site survey request for ${site.name}`,
      `Name: ${name}`,
      `Mobile: ${mobile}`,
      get("company") && `Company / plant: ${get("company")}`,
      get("location") && `Plant location: ${get("location")}`,
      kinds.length > 0 && `Work needed: ${kinds.join(", ")}`,
      get("message") && `Details: ${get("message")}`,
    ].filter(Boolean);
    return lines.join("\n");
  }

  function sendWhatsApp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = compose(e.currentTarget);
    if (text) window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  function sendEmail(e: React.MouseEvent<HTMLButtonElement>) {
    const form = e.currentTarget.form;
    if (!form) return;
    const text = compose(form);
    if (text) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Site survey request")}&body=${encodeURIComponent(text)}`;
    }
  }

  return (
    <form
      noValidate
      onSubmit={sendWhatsApp}
      className="grid gap-5 rounded-[22px] border bg-card p-6 shadow-soft sm:p-9"
      aria-labelledby={`${id}-title`}
    >
      <div>
        <h2 id={`${id}-title`} className="text-2xl font-bold tracking-tight sm:text-[1.75rem]">
          Request a site survey
        </h2>
        <p className="mt-1.5 text-muted-foreground">Takes a minute. An engineer calls back within one working day.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor={`${id}-name`}>Full name *</Label>
          <Input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id}-name-err` : undefined}
            className={fieldClass}
          />
          {errors.name && <p id={`${id}-name-err`} className="text-sm text-destructive">{errors.name}</p>}
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-mobile`}>Mobile number *</Label>
          <Input
            id={`${id}-mobile`}
            name="mobile"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98xxx xxxxx"
            required
            aria-invalid={!!errors.mobile}
            aria-describedby={errors.mobile ? `${id}-mobile-err` : undefined}
            className={fieldClass}
          />
          {errors.mobile && <p id={`${id}-mobile-err`} className="text-sm text-destructive">{errors.mobile}</p>}
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-company`}>Company or plant</Label>
          <Input id={`${id}-company`} name="company" autoComplete="organization" className={fieldClass} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-location`}>Plant location</Label>
          <Input id={`${id}-location`} name="location" placeholder="City or PIN code" className={fieldClass} />
        </div>
      </div>

      <fieldset className="grid gap-2.5">
        <legend className="mb-2.5 text-sm font-medium">What needs insulating?</legend>
        <ToggleGroup
          type="multiple"
          value={kinds}
          onValueChange={setKinds}
          className="flex flex-wrap justify-start gap-2"
          spacing={2}
        >
          {services.map((s) => (
            <ToggleGroupItem
              key={s.slug}
              value={s.label}
              variant="outline"
              className={cn(
                "h-11 rounded-full px-4 text-[15px] font-medium",
                "data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:text-background",
              )}
            >
              {s.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </fieldset>

      <div className="grid gap-2">
        <Label htmlFor={`${id}-message`}>Line sizes, temperatures or anything else</Label>
        <Textarea id={`${id}-message`} name="message" rows={4} className="rounded-xl text-base" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Button type="submit" size="xl" variant="whatsapp">
          <WhatsAppIcon /> Send on WhatsApp <Send className="hidden sm:block" />
        </Button>
        <Button type="button" size="xl" variant="outline" onClick={sendEmail}>
          <Mail /> Send by email
        </Button>
      </div>
      <p className="text-center text-[13px] text-muted-foreground">
        Free survey within about {site.surveyRadiusKm} km of Kolhapur. Your details are used only for this enquiry.
      </p>
    </form>
  );
}
