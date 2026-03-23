"use client"

import Image from "next/image"
import { ShoppingBag, BarChart3, MousePointerClick, Percent, Receipt, Users } from "lucide-react"

const integrations = [
  {
    name: "Shopify",
    description: "Plataforma de E-commerce",
    color: "bg-[#96BF48]/10 border-[#96BF48]/30",
    textColor: "text-[#96BF48]",
    features: [
      { icon: ShoppingBag, label: "Pedidos Realizados" },
      { icon: Receipt, label: "Ingresos por Venta" },
      { icon: Percent, label: "Ganancia Neta" },
      { icon: BarChart3, label: "Ticket Promedio" }
    ]
  },
  {
    name: "Meta Ads",
    description: "Publicidad y Rendimiento",
    color: "bg-[#0081FB]/10 border-[#0081FB]/30",
    textColor: "text-[#0081FB]",
    features: [
      { icon: Receipt, label: "Gasto en Ads" },
      { icon: BarChart3, label: "ROAS de Campaña" },
      { icon: Receipt, label: "Costo por Resultado" },
      { icon: Users, label: "Conversiones" }
    ]
  },
  {
    name: "Clarity",
    description: "Comportamiento del Usuario",
    color: "bg-[#0078D4]/10 border-[#0078D4]/30",
    textColor: "text-[#0078D4]",
    features: [
      { icon: BarChart3, label: "Embudo de Conversión" },
      { icon: MousePointerClick, label: "Mapas de Calor" },
      { icon: Users, label: "Grabaciones de Sesión" },
      { icon: BarChart3, label: "Tiempo de Carga" }
    ]
  }
]

export function Integrations() {
  return (
    <section id="integrations" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Panel Unificado: Todas tus plataformas en un solo lugar
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Integra Shopify, Meta Ads, y Clarity para una visión completa y automática de tu negocio
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {integrations.map((integration, index) => (
            <div
              key={index}
              className={`rounded-2xl border ${integration.color} p-6 transition-all hover:scale-[1.02]`}
            >
              <div className="mb-4">
                <h3 className={`text-xl font-bold ${integration.textColor}`}>
                  {integration.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {integration.description}
                </p>
              </div>
              <div className="space-y-3">
                {integration.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-3">
                    <feature.icon className={`w-4 h-4 ${integration.textColor}`} />
                    <span className="text-sm text-foreground">{feature.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Integration visual */}
        <div className="relative rounded-2xl overflow-hidden shadow-xl border border-border">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Hace_un_creativo_202603201251.png-tcEcaq1ypnZFF3999E6D9I6ZdtqQSv.jpeg"
            alt="Integración de plataformas - Shopify, Meta Ads y Clarity unificados"
            width={1200}
            height={800}
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  )
}
