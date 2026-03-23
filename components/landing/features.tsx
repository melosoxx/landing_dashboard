"use client"

import Image from "next/image"
import { Sparkles, BarChart3, Zap, Bell, Filter, LineChart } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "Asistente IA",
    description: "Pregunta cualquier cosa sobre tus datos y obtén respuestas instantáneas. ¿Cuál fue el mejor día de ventas? ¿Cómo evolucionaron los ingresos?"
  },
  {
    icon: BarChart3,
    title: "Embudo de Conversión",
    description: "Visualiza cada paso del cliente: desde impresiones hasta pedidos completados. Identifica cuellos de botella al instante."
  },
  {
    icon: Filter,
    title: "Atribución de Ventas",
    description: "Conoce exactamente qué porcentaje de tus ventas viene de Meta Ads vs orgánico. Optimiza tu inversión publicitaria."
  },
  {
    icon: Bell,
    title: "Alertas & Insights",
    description: "Recibe notificaciones automáticas sobre tendencias importantes, rendimiento de campañas y oportunidades de mejora."
  },
  {
    icon: LineChart,
    title: "ROAS en Tiempo Real",
    description: "Monitorea el retorno de tu inversión publicitaria actualizado al momento. Toma decisiones basadas en datos frescos."
  },
  {
    icon: Zap,
    title: "Múltiples Negocios",
    description: "Gestiona todos tus e-commerce desde un solo lugar. Cambia entre tiendas con un clic."
  }
]

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Feature List */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Información impulsada por IA
            </h2>
            <p className="text-lg text-muted-foreground mb-10 text-pretty">
              Convierte datos en decisiones, al instante. El dashboard de Ads y E-commerce definitivo.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-border">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screen5-uZmdya47EeYB0wryOY1T5r5hzngfJx.png"
                alt="Dashboard con embudo de conversión y métricas"
                width={800}
                height={600}
                className="w-full h-auto"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-card rounded-xl shadow-lg border border-border p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">Vista Unificada</div>
                  <div className="text-xs text-muted-foreground">Todas las métricas en un lugar</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
