import { SITE_PHONE, SITE_EMAIL, SITE_ADDRESS } from "@/lib/constants";

export default function ContactDetails() {
  const contacts = [
    {
      role: "General Desk",
      phone: SITE_PHONE,
      email: SITE_EMAIL,
      desc: "For general inquiries, resort feedback, and guest relations."
    },
    {
      role: "Private Bookings",
      phone: "+1 (555) 019-8833",
      email: "reservations@devhubfusionx.com",
      desc: "For individual room bookings, suites, and customized packages."
    },
    {
      role: "Events & Weddings",
      phone: "+1 (555) 019-8844",
      email: "events@devhubfusionx.com",
      desc: "For banquet halls, conference rooms, and private ceremonies."
    }
  ];

  return (
    <div className="flex flex-col gap-12 lg:pr-8">
      {/* Introduction text */}
      <div>
        <p className="text-stone-400 text-[11px] font-semibold tracking-[0.25em] uppercase mb-4">
          Direct Channels
        </p>
        <p className="text-stone-500 text-[15px] font-light leading-relaxed">
          Please reach out to the specific department below to guarantee immediate, specialized attention.
        </p>
      </div>

      {/* Structured Channels List */}
      <div className="flex flex-col border-t border-stone-200">
        {contacts.map((contact) => (
          <div 
            key={contact.role}
            className="py-8 border-b border-stone-200 group flex flex-col md:flex-row md:items-start justify-between gap-6 transition-all duration-300"
          >
            {/* Info Column */}
            <div className="max-w-xs">
              <h3 
                className="text-stone-900 text-[16px] font-medium tracking-tight mb-2 group-hover:text-stone-600 transition-colors"
                style={{ fontFamily: "var(--font-sans), sans-serif" }}
              >
                {contact.role}
              </h3>
              <p className="text-stone-400 text-[13px] font-light leading-relaxed">
                {contact.desc}
              </p>
            </div>

            {/* Direct Links Column */}
            <div className="flex flex-col gap-2 text-right md:items-end">
              <a 
                href={`tel:${contact.phone}`}
                className="text-stone-850 hover:text-stone-500 text-[15px] font-normal transition-colors"
                style={{ fontFamily: "var(--font-sans), sans-serif" }}
              >
                {contact.phone}
              </a>
              <a 
                href={`mailto:${contact.email}`}
                className="text-stone-500 hover:text-stone-900 text-[13px] font-light hover:underline transition-colors"
              >
                {contact.email}
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Destination address */}
      <div className="pt-6">
        <p className="text-stone-400 text-[11px] font-semibold tracking-[0.25em] uppercase mb-4">
          The Estate
        </p>
        <p className="text-stone-900 text-[16px] font-normal leading-relaxed mb-2" style={{ fontFamily: "var(--font-sans), sans-serif" }}>
          Lumière Grand Hotel
        </p>
        <p className="text-stone-500 text-[14px] font-light leading-relaxed">
          {SITE_ADDRESS}
        </p>
      </div>
    </div>
  );
}
