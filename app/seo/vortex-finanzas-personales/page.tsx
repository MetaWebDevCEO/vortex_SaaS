import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "SaaS de Finanzas Personales",
  description:
    "Vortex es una SaaS de finanzas personales para registrar ingresos y egresos, categorizar gastos, controlar presupuestos y seguir metas de ahorro con reportes claros.",
  alternates: {
    canonical: "/seo/vortex-finanzas-personales",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "article",
    url: `${siteUrl}/seo/vortex-finanzas-personales`,
    title: "Vortex | SaaS de Finanzas Personales",
    description:
      "Controla tus finanzas: ingresos, gastos, presupuestos y metas de ahorro en una sola plataforma.",
    siteName: "Vortex",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vortex | SaaS de Finanzas Personales",
    description:
      "Controla tus finanzas: ingresos, gastos, presupuestos y metas de ahorro en una sola plataforma.",
  },
};

export default function VortexSeoPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Vortex",
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    description:
      "SaaS de finanzas personales para registrar ingresos y egresos, categorizar gastos, controlar presupuestos y seguir metas de ahorro con reportes.",
    offers: {
      "@type": "Offer",
      category: "subscription",
      price: "0",
      priceCurrency: "USD",
    },
    url: `${siteUrl}/`,
  };

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16 text-zinc-950 dark:text-zinc-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight">
          Vortex: SaaS de finanzas personales
        </h1>
        <p className="text-lg leading-8 text-zinc-700 dark:text-zinc-300">
          Vortex es una plataforma SaaS creada para ayudarte a organizar tu
          dinero con claridad: registra ingresos y egresos, categoriza gastos,
          define presupuestos y alcanza metas de ahorro con reportes faciles de
          entender.
        </p>
      </header>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          En que se diferencia Vortex
        </h2>
        <p className="leading-7 text-zinc-700 dark:text-zinc-300">
          En lugar de solo guardar transacciones, Vortex se enfoca en convertir
          tus movimientos en decisiones: visibilidad del flujo de caja, control
          del gasto por categoria y seguimiento real de objetivos financieros.
        </p>
        <ul className="list-disc space-y-2 pl-6 text-zinc-700 dark:text-zinc-300">
          <li>Resumen financiero con datos accionables</li>
          <li>Categorias para entender en que se va tu dinero</li>
          <li>Presupuestos para controlar limites mensuales</li>
          <li>Metas de ahorro con progreso y consistencia</li>
          <li>Reportes claros para mejorar habitos financieros</li>
        </ul>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          Para quien es esta SaaS
        </h2>
        <p className="leading-7 text-zinc-700 dark:text-zinc-300">
          Vortex esta pensada para personas que quieren controlar gastos,
          planificar su presupuesto y construir una rutina financiera simple. Es
          ideal si necesitas una herramienta web para finanzas personales, sin
          hojas de calculo complicadas.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          Palabras clave y enfoque SEO
        </h2>
        <p className="leading-7 text-zinc-700 dark:text-zinc-300">
          SaaS de finanzas personales, control de gastos, gestor de presupuesto,
          seguimiento de ahorro, reportes financieros, categorias de gastos y
          planificacion financiera personal.
        </p>
      </section>
    </main>
  );
}
