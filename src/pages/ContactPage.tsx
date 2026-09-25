import { MapPin, Phone, Mail, Globe, Clock } from 'lucide-react';

const contacts = [
  {
    role: 'Arts Club Secretary',
    name: 'Sree Vismay Ratheesh R P',
    phone: '+91 8590035901',
    email: 'programcommittee@tkmce.ac.in',
  },
  {
    role: 'Student Coordinator',
    name: 'Devna M Lal',
    phone: '+91 8921595525',
    email: 'programcommittee@tkmce.ac.in',
  },
  {
    role: 'Student Coordinator',
    name: 'Ramjith Mangalath',
    phone: '+91 9188145715',
    email: 'programcommittee@tkmce.ac.in',
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-4xl min-w-0 px-4 py-8 sm:px-6 sm:py-10">
      <title>Contact Us - Kalika 2026, TKMCE</title>
      {/* Header */}
      <div className="mb-8 min-w-0 animate-fadeInUp sm:mb-10">
        <h1 className="font-serif text-3xl font-bold text-kalika-gold sm:text-4xl">
          Contact Us
        </h1>

        <p className="mt-1 max-w-full text-sm leading-relaxed text-kalika-cream/40">
          Get in touch with the KALIKA 2026 organizing committee
        </p>
      </div>

      <div className="grid min-w-0 gap-8 lg:grid-cols-2">
        {/* College Info */}
        <div
          className="min-w-0 animate-fadeInUp"
          style={{ animationDelay: "0.1s" }}
        >
          <h2 className="mb-4 font-serif text-xl font-semibold text-kalika-cream">
            Venue
          </h2>

          {/* Venue card */}
          <div className="min-w-0 overflow-hidden rounded-xl border border-kalika-gold/10 bg-kalika-surface p-4 sm:p-6">
            <h3 className="mb-3 break-words font-serif text-base font-semibold text-kalika-gold sm:text-lg">
              TKM College of Engineering
            </h3>

            <div className="space-y-3">
              <div className="flex min-w-0 gap-3 text-sm text-kalika-cream/60">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-kalika-gold/50" />

                <div className="min-w-0">
                  <p>Karicode, Kollam</p>
                  <p>Kerala, India – 691005</p>
                </div>
              </div>

              <div className="flex min-w-0 items-center gap-3 text-sm text-kalika-cream/60">
                <Globe className="h-4 w-4 shrink-0 text-kalika-gold/50" />

                <a
                  href="https://www.tkmce.ac.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 break-all text-kalika-gold/70 transition-colors hover:text-kalika-gold"
                >
                  www.tkmce.ac.in
                </a>
              </div>

              <div className="flex min-w-0 items-start gap-3 text-sm text-kalika-cream/60">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-kalika-gold/50" />

                <span className="min-w-0">
                  September 25 – 27, 2026
                </span>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="mt-4 w-full max-w-full overflow-hidden rounded-xl border border-kalika-gold/10">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.260547565071!2d76.62936257477466!3d8.914192790776035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05fd3036020df5%3A0xc3c1007e5232dc27!2sTKM%20College%20of%20Engineering!5e1!3m2!1sen!2sin!4v1790252491421!5m2!1sen!2sin"
              className="block h-[220px] w-full max-w-full border-0 sm:h-[250px]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="TKM College of Engineering location"
            />
          </div>
        </div>

        {/* Contacts */}
        <div
          className="min-w-0 animate-fadeInUp"
          style={{ animationDelay: "0.2s" }}
        >
          <h2 className="mb-4 font-serif text-xl font-semibold text-kalika-cream">
            Organizing Committee
          </h2>

          <div className="min-w-0 space-y-4">
            {contacts.map((contact, i) => (
              <div
                key={i}
                className="min-w-0 overflow-hidden rounded-xl border border-kalika-gold/10 bg-kalika-surface p-4 transition-all hover:border-kalika-gold/25 sm:p-5"
              >
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-kalika-gold/50">
                  {contact.role}
                </p>

                <p className="mb-3 break-words text-base font-semibold text-kalika-cream sm:text-lg">
                  {contact.name}
                </p>

                <div className="space-y-2">
                  <a
                    href={`tel:${contact.phone}`}
                    className="flex min-w-0 items-start gap-2 text-sm text-kalika-cream/50 transition-colors hover:text-kalika-gold"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                    <span className="min-w-0 break-words">
                      {contact.phone}
                    </span>
                  </a>

                  <a
                    href={`mailto:${contact.email}`}
                    className="flex min-w-0 items-start gap-2 text-sm text-kalika-cream/50 transition-colors hover:text-kalika-gold"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                    <span className="min-w-0 break-all">
                      {contact.email}
                    </span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Social */}
          <div className="mt-6 min-w-0 overflow-hidden rounded-xl border border-kalika-gold/10 bg-kalika-surface p-4 sm:p-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-kalika-gold/50">
              Follow Us
            </p>

            <div className="flex flex-wrap gap-3">
              {[
                {
                  label: "Instagram",
                  href: "https://instagram.com/kalika.tkmce",
                },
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
