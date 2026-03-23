"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 lg:py-32 bg-primary/5">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logoo-BM71N7M81qaQFGWmWDSJra9LEp1KlD.png"
              alt="DataFlow Logo"
              width={64}
              height={64}
              className="w-16 h-16"
            />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Domina tus datos.{" "}
            <span className="text-primary">Escala tu negocio.</span>
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty">
            Meta Ads + Shopify + Clarity: Unificados. Clarificados. Impulsado por IA.
            Comienza tu prueba gratuita de 14 días hoy.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto">
              <Sparkles className="w-4 h-4 mr-2" />
              Comenzar Prueba Gratuita
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Agendar Demo
            </Button>
          </div>

          <p className="text-sm text-muted-foreground mt-6">
            Sin tarjeta de crédito requerida · Configuración en 5 minutos
          </p>
        </div>
      </div>
    </section>
  )
}
