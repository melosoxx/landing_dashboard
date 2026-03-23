"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative pt-16 pb-20 lg:pt-20 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero content with background image */}
          <div className="relative">
            {/* Integration Icons as Background */}
            <div className="absolute inset-x-0 top-0 flex justify-center pointer-events-none z-0">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Backgrrrr-Qcl0bWyI0MXAY5BBvZi0BOOilBfSiG.jpg"
                alt="Integración de Shopify, Meta y Clarity"
                width={1456}
                height={816}
                className="w-full max-w-5xl lg:max-w-6xl"
                style={{
                  height: 'auto',
                  maskImage: 'radial-gradient(ellipse 55% 60% at center, black 35%, transparent 100%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 55% 60% at center, black 35%, transparent 100%)',
                }}
                priority
              />
            </div>

            {/* Text content on top of image */}
            <div className="relative z-10 pt-8 md:pt-12">
              {/* Headline */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 drop-shadow-sm">
                Unifica tu negocio:<br />
                <span className="text-primary whitespace-nowrap">Shopify + Meta Ads + Clarity</span><br />
                en un solo panel
              </h1>

              {/* Subheadline */}
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty">
                Centraliza todos tus datos de e-commerce, publicidad y comportamiento del usuario.
                Toma decisiones inteligentes con insights impulsados por IA.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto shadow-lg">
                  Comenzar Prueba Gratuita
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button variant="outline" size="lg" className="w-full sm:w-auto bg-background/80 backdrop-blur-sm shadow-lg">
                  Ver Demo
                </Button>
              </div>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="relative -mt-28">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
            <div className="rounded-xl overflow-hidden shadow-2xl border border-border">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screen3-cbboSTJfQ3kNtoP7f6e7JfzEIkLszH.png"
                alt="DataFlow Dashboard - Vista general con métricas de Shopify, Meta Ads y Clarity"
                width={1400}
                height={800}
                className="w-full h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
