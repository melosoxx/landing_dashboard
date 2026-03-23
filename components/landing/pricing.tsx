"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "$29",
    period: "/mes",
    description: "Perfecto para emprendedores que inician",
    features: [
      "1 tienda Shopify",
      "1 cuenta de Meta Ads",
      "Métricas básicas",
      "Actualizaciones diarias",
      "Soporte por email"
    ],
    cta: "Comenzar Gratis",
    highlighted: false
  },
  {
    name: "Pro",
    price: "$79",
    period: "/mes",
    description: "Para negocios en crecimiento",
    features: [
      "3 tiendas Shopify",
      "3 cuentas de Meta Ads",
      "Integración con Clarity",
      "Asistente IA incluido",
      "Embudo de conversión",
      "Alertas & Insights",
      "Actualizaciones en tiempo real",
      "Soporte prioritario"
    ],
    cta: "Comenzar Prueba",
    highlighted: true
  },
  {
    name: "Enterprise",
    price: "$199",
    period: "/mes",
    description: "Para agencias y equipos grandes",
    features: [
      "Tiendas ilimitadas",
      "Cuentas de Meta Ads ilimitadas",
      "Todas las integraciones",
      "API personalizada",
      "Reportes white-label",
      "Usuarios ilimitados",
      "Onboarding dedicado",
      "Soporte 24/7"
    ],
    cta: "Contactar Ventas",
    highlighted: false
  }
]

export function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Planes simples y transparentes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Elige el plan que mejor se adapte a tu negocio. Todos incluyen 14 días de prueba gratis.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl border p-6 transition-all ${
                plan.highlighted
                  ? "bg-primary/5 border-primary shadow-lg scale-105"
                  : "bg-background border-border"
              }`}
            >
              {plan.highlighted && (
                <div className="text-xs font-semibold text-primary mb-4 uppercase tracking-wide">
                  Más popular
                </div>
              )}
              
              <h3 className="text-xl font-bold text-foreground mb-2">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
              
              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>

              <Button
                className={`w-full mb-6 ${
                  plan.highlighted
                    ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                    : ""
                }`}
                variant={plan.highlighted ? "default" : "outline"}
              >
                {plan.cta}
              </Button>

              <ul className="space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
