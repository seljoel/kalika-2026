import { MapPin, Phone, Mail, Globe, Clock } from 'lucide-react';

const contacts = [
  {
    role: 'General Convenor',
    name: 'Arts Club Secretary',
    phone: '+91 XXXXX XXXXX',
    email: 'kalika@tkmce.ac.in',
  },
  {
    role: 'Student Coordinator',
    name: 'Student Coordinator',
    phone: '+91 XXXXX XXXXX',
    email: 'studentcoordinator@tkmce.ac.in',
  },
  {
    role: 'Faculty Advisor',
    name: 'Faculty Advisor',
    phone: '+91 XXXXX XXXXX',
    email: 'advisor@tkmce.ac.in',
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="mb-10 animate-fadeInUp">
        <h1 className="font-serif text-3xl font-bold text-kalika-gold sm:text-4xl">Contact Us</h1>
        <p className="mt-1 text-sm text-kalika-cream/40">Get in touch with the KALIKA 2026 organizing committee</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* College Info */}
        <div className="animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
          <h2 className="mb-4 font-serif text-xl font-semibold text-kalika-cream">Venue</h2>
          <div className="rounded-xl border border-kalika-gold/10 bg-kalika-surface p-6">
            <h3 className="mb-3 font-serif text-lg font-semibold text-kalika-gold">
              TKM College of Engineering
            </h3>
            <div className="space-y-3">
              <div className="flex gap-3 text-sm text-kalika-cream/60">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-kalika-gold/50" />
                <div>
                  <p>Karicode, Kollam</p>
                  <p>Kerala, India – 691005</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm text-kalika-cream/60">
                <Globe className="h-4 w-4 shrink-0 text-kalika-gold/50" />
                <a
                  href="https://www.tkmce.ac.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-kalika-gold/70 transition-colors hover:text-kalika-gold"
                >
                  www.tkmce.ac.in
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-kalika-cream/60">
                <Clock className="h-4 w-4 shrink-0 text-kalika-gold/50" />
                <span>September 25 – 27, 2026</span>
              </div>
            </div>
          </div>

          {/* Map embed placeholder */}
          <div className="mt-4 overflow-hidden rounded-xl border border-kalika-gold/10">
            <iframe
              title="TKM College of Engineering Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3938.4!2d76.6!3d8.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05fcf!2sTKM+College+of+Engineering!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="220"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Contacts */}
        <div className="animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <h2 className="mb-4 font-serif text-xl font-semibold text-kalika-cream">Organizing Committee</h2>
          <div className="space-y-4">
            {contacts.map((contact, i) => (
              <div
                key={i}
                className="rounded-xl border border-kalika-gold/10 bg-kalika-surface p-5 transition-all hover:border-kalika-gold/25"
              >
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-kalika-gold/50">
                  {contact.role}
                </p>
                <p className="mb-3 text-lg font-semibold text-kalika-cream">{contact.name}</p>
                <div className="space-y-2">
                  <a
                    href={`tel:${contact.phone}`}
                    className="flex items-center gap-2 text-sm text-kalika-cream/50 transition-colors hover:text-kalika-gold"
                  >
                    <Phone className="h-4 w-4" />
                    {contact.phone}
                  </a>
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-center gap-2 text-sm text-kalika-cream/50 transition-colors hover:text-kalika-gold"
                  >
                    <Mail className="h-4 w-4" />
                    {contact.email}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Social */}
          <div className="mt-6 rounded-xl border border-kalika-gold/10 bg-kalika-surface p-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-kalika-gold/50">
              Follow Us
            </p>
            <div className="flex gap-3">
              {[
                { label: 'Instagram', href: 'https://instagram.com' },
                { label: 'YouTube', href: 'https://youtube.com' },
                { label: 'WhatsApp', href: 'https://wa.me/' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-kalika-gold/15 bg-kalika-gold/5 px-4 py-2 text-sm font-medium text-kalika-cream/60 transition-all hover:border-kalika-gold/30 hover:text-kalika-gold"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
