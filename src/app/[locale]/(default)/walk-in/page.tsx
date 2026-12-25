import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import {
  Clock,
  DoorOpen,
  HeartHandshake,
  Phone,
  Navigation,
  Wallet,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/animations/reveal";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { JsonLdBreadcrumb, JsonLdFaqPage, JsonLdMedicalClinicRef } from "@/components/seo/json-ld";
import { CONTACT_INFO } from "@/lib/constants";
import { absoluteUrl, buildAlternates, buildSocial, seoTitle } from "@/lib/seo";
import { ctaButton } from "@/lib/button-styles";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

import { metaUnica } from "@/lib/meta-unica";
// COPY local bilingüe (sin message keys), propio de esta landing.
const COPY = {
  "es": {
    "metaTitle": "Clínica Hispana Sin Cita en Houston - Walk-in en Español",
    "metaDescription": "Atención médica sin cita en Spring Branch, Houston, en español y sin seguro. Lunes a sábado de 9 AM a 9 PM y domingo de 9 AM a 5 PM.",
    "eyebrow": "Spring Branch · sin cita",
    "title": "Consulta médica hoy mismo en Hammerly Blvd, sin agendar",
    "subtitle": "En Clínica Hispana Nueva Salud Hammerly no trabajamos con lista de espera: entras, te anotas en recepción y pasas con el equipo médico. Horario: de lunes a sábado de 9 AM a 9 PM y domingo de 9 AM a 5 PM. Tampoco pedimos seguro.",
    "call": "Llamar ahora",
    "directions": "Cómo llegar",
    "benefitsTitle": "Lo que cambia al venir sin cita",
    "benefits": [
      {
        "title": "Entras y te anotas",
        "body": "Sin llamadas previas ni formularios en línea."
      },
      {
        "title": "Pagas la consulta, no un seguro",
        "body": "Te decimos el costo antes de pasar."
      },
      {
        "title": "Te hablamos en español",
        "body": "Desde la recepción hasta la explicación del tratamiento."
      },
      {
        "title": "Horario amplio",
        "body": "Lunes a sábado de 9 AM a 9 PM y domingo de 9 AM a 5 PM."
      }
    ],
    "stepsTitle": "Tu visita en tres momentos",
    "steps": [
      {
        "n": "1",
        "title": "Recepción",
        "body": "Dinos qué te pasa y registramos tus datos en pocos minutos."
      },
      {
        "n": "2",
        "title": "Consulta",
        "body": "Un médico de la clínica te revisa y resuelve tus dudas."
      },
      {
        "n": "3",
        "title": "Salida",
        "body": "Te vas con indicaciones por escrito y, si hace falta, tu receta."
      }
    ],
    "faqTitle": "Preguntas frecuentes",
    "faqs": [
      {
        "question": "¿Puedo llegar sin haber llamado antes?",
        "answer": "Sí. En Hammerly atendemos por orden de llegada de lunes a sábado de 9 AM a 9 PM y domingo de 9 AM a 5 PM."
      },
      {
        "question": "No tengo seguro médico, ¿me atienden?",
        "answer": "Claro. La mayoría de nuestros pacientes paga su consulta directamente."
      },
      {
        "question": "¿Para qué puedo ir sin cita?",
        "answer": "Gripe, dolores, infecciones, chequeos, análisis de laboratorio y control de presión o azúcar, entre otros."
      }
    ],
    "finalTitle": "La puerta está abierta en Spring Branch.",
    "finalBody": "8538 Hammerly Blvd Suite B, Houston, TX 77055"
  },
  "en": {
    "metaTitle": "Hispanic Walk-in Clinic in Houston - No Appointment, Spanish",
    "metaDescription": "Walk-in medical care in Spring Branch, Houston, in Spanish and with no insurance needed. Mon-Sat 9 AM to 9 PM, Sunday 9 AM to 5 PM.",
    "eyebrow": "Spring Branch · walk-in",
    "title": "See a provider today on Hammerly Blvd, nothing to schedule",
    "subtitle": "Clínica Hispana Nueva Salud Hammerly keeps no waiting list: you come in, sign in at the front desk and see the medical team. Hours: Monday to Saturday from 9 AM to 9 PM and Sunday from 9 AM to 5 PM. Insurance is not requested.",
    "call": "Call now",
    "directions": "Get directions",
    "benefitsTitle": "What changes when you walk in",
    "benefits": [
      {
        "title": "Come in and sign in",
        "body": "No calls ahead, no online forms."
      },
      {
        "title": "Pay for the visit, not a plan",
        "body": "You hear the cost before you go in."
      },
      {
        "title": "We talk to you in Spanish",
        "body": "From the front desk to the treatment explanation."
      },
      {
        "title": "Long hours",
        "body": "Monday to Saturday from 9 AM to 9 PM and Sunday from 9 AM to 5 PM."
      }
    ],
    "stepsTitle": "Your visit in three moments",
    "steps": [
      {
        "n": "1",
        "title": "Front desk",
        "body": "Tell us what's wrong and we register you in a few minutes."
      },
      {
        "n": "2",
        "title": "Visit",
        "body": "A clinic physician examines you and answers your questions."
      },
      {
        "n": "3",
        "title": "Checkout",
        "body": "You leave with written instructions and a prescription if needed."
      }
    ],
    "faqTitle": "Frequently asked questions",
    "faqs": [
      {
        "question": "Can I show up without calling first?",
        "answer": "Yes. At Hammerly we see patients in order of arrival Monday to Saturday from 9 AM to 9 PM and Sunday from 9 AM to 5 PM."
      },
      {
        "question": "I have no health insurance. Will you see me?",
        "answer": "Of course. Most of our patients pay for their visit directly."
      },
      {
        "question": "What can I come in for?",
        "answer": "Flu, aches, infections, checkups, lab tests and blood pressure or sugar follow-up, among others."
      }
    ],
    "finalTitle": "The door is open in Spring Branch.",
    "finalBody": "8538 Hammerly Blvd Suite B, Houston, TX 77055"
  }
} as const;

const BENEFIT_ICONS = [DoorOpen, Wallet, HeartHandshake, Clock];

async function metadataBase({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const c = COPY[locale === "en" ? "en" : "es"];
  return {
    title: seoTitle(c.metaTitle),
    description: c.metaDescription,
    alternates: buildAlternates("/walk-in", locale as Locale),
    ...buildSocial({ title: c.metaTitle, description: c.metaDescription, path: "/walk-in", locale: locale as Locale }),
  };
}

export default async function WalkInPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const loc = locale as Locale;
  const c = COPY[loc === "en" ? "en" : "es"];

  return (
    <>
      <JsonLdMedicalClinicRef />
      <JsonLdBreadcrumb
        items={[
          { name: loc === "en" ? "Home" : "Inicio", url: absoluteUrl("/", loc) },
          { name: c.eyebrow, url: absoluteUrl("/walk-in", loc) },
        ]}
      />
      <JsonLdFaqPage
        faqs={c.faqs.map((f) => ({ question: f.question, answer: f.answer }))}
      />

      {/* Hero editorial */}
      <section className="relative isolate overflow-hidden bg-sand-bg py-16 lg:py-24">
        <div
          aria-hidden
          className="cross-pattern pointer-events-none absolute -right-16 -top-16 -z-10 h-104 w-104 text-blue-primary/15"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="eyebrow justify-center">{c.eyebrow}</span>
            <h1 className="mx-auto mt-5 max-w-3xl font-heading text-4xl font-black leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {c.title}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-muted">
              {c.subtitle}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className={cn(ctaButton({ variant: "red", size: "lg" }))}
              >
                <Phone className="h-5 w-5" />
                {c.call}
              </a>
              <a
                href={CONTACT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(ctaButton({ variant: "outline", size: "lg" }))}
              >
                <Navigation className="h-5 w-5" />
                {c.directions}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Beneficios */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-black tracking-tight text-ink sm:text-4xl">
            {c.benefitsTitle}
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.benefits.map((b, i) => {
              const Icon = BENEFIT_ICONS[i];
              return (
                <Reveal key={b.title} delay={i * 70}>
                  <div className="h-full rounded-2xl border border-blue-deep/10 bg-sand-bg p-6 transition-colors hover:border-red-accent/40">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-teal-bg text-teal-deep">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold text-ink">
                      {b.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                      {b.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="bg-sand-bg py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-black tracking-tight text-ink sm:text-4xl">
            {c.stepsTitle}
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {c.steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="relative h-full overflow-hidden rounded-2xl border border-blue-deep/10 bg-white p-7">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-2 -top-3 select-none font-heading text-7xl font-black leading-none text-blue-deep/5"
                  >
                    {s.n}
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-red-bg font-heading text-lg font-black text-red-accent">
                    {s.n}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-black tracking-tight text-ink sm:text-4xl">
            {c.faqTitle}
          </h2>
          <div className="frame-card mt-8 px-6 py-2 shadow-sm">
            <FaqAccordion
              items={c.faqs.map((f) => ({ question: f.question, answer: f.answer }))}
            />
          </div>
        </div>
      </section>

      {/* CTA final navy */}
      <section className="bg-white pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative isolate overflow-hidden rounded-3xl bg-blue-deep px-6 py-12 text-center text-sky-bg shadow-2xl shadow-blue-deep/20 sm:px-10">
            <div
              aria-hidden
              className="cross-pattern pointer-events-none absolute inset-0 -z-10 text-white/5"
            />
            <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
              {c.finalTitle}
            </h2>
            <p className="mt-3 text-sky-bg/80">{c.finalBody}</p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className={cn(ctaButton({ variant: "red", size: "lg" }))}
              >
                <Phone className="h-5 w-5" />
                {CONTACT_INFO.phoneDisplay}
              </a>
              <Link
                href="/services"
                className={cn(ctaButton({ variant: "white", size: "lg" }))}
              >
                {loc === "en" ? "View services" : "Ver servicios"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export async function generateMetadata(props: Parameters<typeof metadataBase>[0]) {
  const { locale } = await props.params;
  return metaUnica(await metadataBase(props), "pagina", locale, "walk-in");
}
