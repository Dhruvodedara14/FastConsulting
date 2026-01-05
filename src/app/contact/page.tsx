import ContactForm from "@/src/components/ContactForm";
import ContactMap from "@/src/components/ContactMap";

export default function ContactPage() {
  return (
    <section className="pt-20 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold">
            Contact <span className="text-orange-500">Us</span>
          </h1>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Have a question or want to work with us?  
            Fill out the form and we’ll get back to you soon.
          </p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Info */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Let’s build something great 🚀
            </h2>

            <p className="text-slate-600 dark:text-slate-400">
              Whether you need consulting, development, or strategy —  
              we’re here to help you grow faster.
            </p>

            <div className="space-y-3 text-sm">
              <p>
                📧 <span className="font-medium">Email:</span> hello@fastconsulting.com
              </p>
              <p>
                📍 <span className="font-medium">Location:</span> India
              </p>
              <p>
                ⏰ <span className="font-medium">Response:</span> Within 24 hours
              </p>
            </div>
          </div>

          {/* Right Form */}
          <ContactForm />
        </div>
         <ContactMap />
      </div>
    </section>
  );
}
