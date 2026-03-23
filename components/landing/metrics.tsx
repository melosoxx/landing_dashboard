"use client"

import { TrendingUp, DollarSign, Target, Clock } from "lucide-react"

const metrics = [
  {
    icon: TrendingUp,
    value: "94%",
    label: "Aumento promedio en ROAS",
    description: "Mejora en retorno de inversión publicitaria"
  },
  {
    icon: DollarSign,
    value: "$645K",
    label: "Ganancia neta promedio",
    description: "De nuestros usuarios más activos"
  },
  {
    icon: Target,
    value: "7.94x",
    label: "ROAS promedio",
    description: "Rendimiento de campañas"
  },
  {
    icon: Clock,
    value: "5 hrs",
    label: "Ahorro semanal",
    description: "En análisis de datos manuales"
  }
]

export function Metrics() {
  return (
    <section className="py-16 bg-card border-y border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
                <metric.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">
                {metric.value}
              </div>
              <div className="text-sm font-medium text-foreground mb-1">
                {metric.label}
              </div>
              <div className="text-xs text-muted-foreground">
                {metric.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
