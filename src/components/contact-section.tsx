import { ContactForm } from "./contact-form";
import { Mail, Phone } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-border bg-muted/30 py-20 sm:py-24">
      <div className="container max-w-screen-lg">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Get In Touch
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Have a project in mind or want to learn more about our services? We'd love to hear from you.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Email Us</h3>
                <p className="text-muted-foreground">Our team will get back to you within 24 hours.</p>
                <a href="mailto:contact@geovivid.com" className="text-primary hover:underline">contact@geovivid.com</a>
              </div>
            </div>
             <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Call Us</h3>
                <p className="text-muted-foreground">Mon-Fri from 8am to 5pm.</p>
                <a href="tel:+1234567890" className="text-primary hover:underline">+1 (234) 567-890</a>
              </div>
            </div>
          </div>
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-semibold text-center">Send us a message</h3>
             <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
