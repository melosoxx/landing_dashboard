"use client"

import { Star } from "lucide-react"

const testimonials = [
  {
    name: "María González",
    role: "Fundadora, StyleMX",
    content: "Antes pasaba horas cruzando datos de Shopify y Meta Ads. Con DataFlow lo tengo todo en segundos. Mi ROAS subió un 40% en el primer mes.",
    avatar: "MG"
  },
  {
    name: "Carlos Ruiz",
    role: "Director de Marketing, TechStore",
    content: "El embudo de conversión me permitió identificar que estábamos perdiendo el 60% de clientes en checkout. Lo corregimos y duplicamos ventas.",
    avatar: "CR"
  },
  {
    name: "Ana Martínez",
    role: "E-commerce Manager, BeautyBrand",
    content: "El asistente de IA es increíble. Le pregunto cualquier cosa y me da la respuesta exacta. Es como tener un analista de datos 24/7.",
    avatar: "AM"
  }
]

export function Testimonials() {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Lo que dicen nuestros usuarios
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Emprendedores y marketers que ya transformaron su negocio con DataFlow
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl border border-border p-6 transition-all hover:shadow-lg"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              
              {/* Content */}
              <p className="text-foreground mb-6 text-pretty">
                {`"${testimonial.content}"`}
              </p>
              
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
