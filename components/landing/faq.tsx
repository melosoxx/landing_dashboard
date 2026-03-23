"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "¿Cómo se conecta DataFlow con mis plataformas?",
    answer: "La conexión es simple y segura. Solo necesitas autorizar el acceso a tu cuenta de Shopify, Meta Ads y Clarity. No almacenamos credenciales, usamos OAuth para autenticación. Todo el proceso toma menos de 5 minutos."
  },
  {
    question: "¿Mis datos están seguros?",
    answer: "Absolutamente. Utilizamos encriptación de grado bancario (AES-256) y cumplimos con GDPR. Tus datos nunca se comparten con terceros y puedes eliminarlos en cualquier momento."
  },
  {
    question: "¿Con qué frecuencia se actualizan los datos?",
    answer: "Dependiendo de tu plan, los datos se actualizan cada 24 horas (Starter), cada hora (Pro) o en tiempo real (Enterprise). Siempre tienes la información más reciente disponible."
  },
  {
    question: "¿Puedo usar DataFlow si solo tengo Shopify?",
    answer: "¡Sí! Aunque el mayor valor viene de integrar las tres plataformas, puedes comenzar solo con Shopify y agregar Meta Ads y Clarity cuando estés listo."
  },
  {
    question: "¿Qué tipo de preguntas puedo hacerle al asistente de IA?",
    answer: "Puedes preguntar cualquier cosa sobre tus datos: '¿Cuál fue mi mejor día de ventas?', '¿Qué campaña tiene mejor ROAS?', '¿Cómo evolucionaron mis ingresos este mes?', '¿Cuál es mi margen de ganancia actual?'. El asistente entiende español y te da respuestas precisas."
  },
  {
    question: "¿Ofrecen prueba gratuita?",
    answer: "Sí, todos los planes incluyen 14 días de prueba gratuita con acceso completo a todas las funciones. No necesitas tarjeta de crédito para comenzar."
  }
]

export function FAQ() {
  return (
    <section id="faq" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Preguntas frecuentes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Todo lo que necesitas saber sobre DataFlow
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-foreground hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
