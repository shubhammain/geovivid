import { ContactForm } from "./contact-form";

export function ContactSection() {
  return (
    <section id="contact" className="py-20 sm:py-32 border-t border-border">
      <div className="container max-w-screen-md">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">Contact Us</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Have a project in mind or want to learn more? We'd love to hear from you.
          </p>
        </div>
        <div className="mt-16">
            <ContactForm />
        </div>
      </div>
    </section>
  );
}
