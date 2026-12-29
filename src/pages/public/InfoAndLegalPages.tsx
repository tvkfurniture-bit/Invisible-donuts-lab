import React, { useState } from 'react';
import { CheckCircle2, MapPin, MessageCircle, Send, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../../config/appConfig';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { api } from '../../services/api';
import { RoutePath } from '../../types';
import { DualShiftKitchenDiagram } from '../../components/illustrations/BrandVisuals';
import {
  Badge,
  Button,
  Card,
  InputField,
  SelectField,
  TextareaField,
} from '../../components/ui/CommonUI';

/* ============================================================================
 * HOW IT WORKS — KITCHEN WORKFLOW & ZONE SEPARATION
 * ============================================================================ */
export const HowItWorksPage: React.FC<{ onNavigate: (path: RoutePath) => void }> = ({
  onNavigate,
}) => {
  const zones = [
    { zone: 'Zone 1: Dough Kneading & Proofing', desc: 'Dedicated stand dough kneader, 1g precision weighing scale for yeast & bread improver, ring-cutting board, and covered proofing trays.' },
    { zone: 'Zone 2: Temp-Controlled Frying', desc: '12-inch exhaust fan, wide heavy-bottom frying pan with digital oil probe thermometer (175–180°C), and filtered sweet-oil storage drum.' },
    { zone: 'Zone 3: Clean Glaze & Packing', desc: 'Double-boiler chocolate melting pots, wire cooling racks, Morde chocolate & toppings station, and sealed 6-piece boxes & B2B pouches.' },
    { zone: 'Zone 4: Dispatch & Rider Handoff', desc: 'Order staging counter for Boalia/Garia pickups, local delivery rider handoffs, and morning B2B counter dispatches.' },
    { zone: 'Zone 5: Deep Sanitation', desc: 'Dedicated wash station for degreasing kneading bowls, strainers, cutters, and trays with food-grade sanitizer.' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="max-w-3xl">
        <Badge tone="sprinkle">Operational Architecture</Badge>
        <h1 className="mt-2 text-3xl font-bold text-[#2D1614] sm:text-4xl">
          How Our Kitchen Works
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#5C3A35]">
          {BRAND_CONFIG.name} operates from a dedicated micro-bakery unit in {BRAND_CONFIG.location}. Clear zone separation isolates raw dough kneading, precision frying, and clean chocolate glazing for both consumer 6-piece boxes and B2B retail counter packs.
        </p>
      </div>

      <DualShiftKitchenDiagram />

      <div>
        <h2 className="text-2xl font-bold text-[#2D1614]">5-Zone Kitchen Hygiene Matrix</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {zones.map((z) => (
            <Card key={z.zone}>
              <h3 className="text-base font-bold text-[#FF2E7E]">{z.zone}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C3A35]">{z.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-4 rounded-3xl border border-[#FFC9E1] bg-[#FFE4F0]/50 p-6 sm:p-8 items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-[#2D1614]">Ready to Taste or Partner?</h3>
          <p className="mt-1 text-sm text-[#5C3A35]">Order fresh 6-piece mini donut packs or apply for B2B wholesale counter supply.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary" onClick={() => onNavigate('/menu')}>Explore Mini Donuts</Button>
          <Button variant="amber" onClick={() => onNavigate('/b2b-supply')}>B2B Supply</Button>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * ABOUT PAGE
 * ============================================================================ */
export const AboutPage: React.FC<{ onNavigate: (path: RoutePath) => void }> = ({ onNavigate }) => {
  const { settings } = useAuth();
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <Badge tone="berry">Our Story &amp; Mission</Badge>
      <h1 className="text-3xl font-bold text-[#2D1614] sm:text-4xl">
        Lean Micro-Bakery Manufacturing in Garia, Kolkata
      </h1>
      <p className="text-base leading-relaxed text-[#5C3A35]">
        <strong>{settings.business_name}</strong> was founded to build a disciplined, capital-efficient local donut brand without heavy commercial real-estate overhead. From our Boalia, Garia kitchen, we serve both direct consumers (6-piece celebration &amp; craving boxes) and local B2B retail counters (individually sealed fresh single-piece pouches).
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <Card className="bg-[#FFE4F0]/50 border-[#FFC9E1]">
          <h2 className="text-lg font-bold text-[#BE1255]">B2C Storefront: 6-Piece Mini Donut Boxes</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5C3A35]">
            Fresh batches of enriched yeast dough are kneaded, proofed, hand-cut, fried at controlled oil temperatures, and glazed warm across Classics, Chocolate Lab, and Signature Lab 6-piece packs.
          </p>
        </Card>
        <Card className="bg-[#FFFBEB] border-[#FDE68A]">
          <h2 className="text-lg font-bold text-[#92400E]">B2B Supply: Tea Stalls, Stations &amp; Canteens</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5C3A35]">
            We supply palm-sized soft yeast donuts in individually sealed, stamped food-grade pouches across 6 fast-moving flavours—helping local counters boost daily impulse sales.
          </p>
        </Card>
      </div>

      <Button variant="primary" onClick={() => onNavigate('/contact')}>Contact Our Kitchen Team</Button>
    </div>
  );
};

/* ============================================================================
 * CONTACT & SUPPORT PAGE
 * ============================================================================ */
export const ContactPage: React.FC = () => {
  const { settings, backendConfigured } = useAuth();
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('GENERAL');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [ticketId, setTicketId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!backendConfigured) {
      showToast('Backend URL is not configured yet. Please reach us directly via WhatsApp.', 'warning');
      return;
    }
    setSending(true);
    try {
      const res = await api.submitPublicSupport({ name, email, phone, topic, message });
      setTicketId(res.ticket_id);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      showToast('Support inquiry submitted! Our team will respond promptly.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Submission failed.', 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <Badge tone="mint">Direct Support &amp; Party Catering</Badge>
          <h1 className="text-3xl font-bold text-[#2D1614]">Contact {settings.business_name}</h1>
          <p className="text-sm leading-relaxed text-[#5C3A35]">
            Planning a birthday celebration, office 6-pack drop, or B2B counter supply inquiry in Garia? Send us a message or connect directly on WhatsApp.
          </p>

          <Card>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 text-[#FF2E7E]" />
              <div>
                <h2 className="text-sm font-bold text-[#2D1614]">Production Kitchen</h2>
                <p className="mt-1 text-xs text-[#5C3A35]">{settings.facility_address}</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-[#F6EFE4]">
              <a
                href={buildWhatsAppUrl(settings.whatsapp_number, 'Hi Invisible Donuts Lab! I have an inquiry.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#059669] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#047857]"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-7">
          <Card>
            {ticketId ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#059669]" />
                <h2 className="text-xl font-bold text-[#2D1614]">Inquiry Logged</h2>
                <p className="text-sm text-[#5C3A35]">
                  Reference ID: <code className="font-bold">{ticketId.slice(0, 8).toUpperCase()}</code>
                </p>
                <Button variant="outline" onClick={() => setTicketId(null)}>Send Another Message</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-lg font-bold text-[#2D1614]">Send an Inquiry</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <InputField label="Your Name" required value={name} onChange={(e) => setName(e.target.value)} />
                  <InputField label="Email Address" required type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <InputField label="Phone / WhatsApp" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  <SelectField
                    label="Topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    options={[
                      { value: 'GENERAL', label: 'General Question' },
                      { value: 'CATERING', label: 'Party / Office Donut Packs' },
                      { value: 'B2B_INQUIRY', label: 'B2B Wholesale Donut Supply' },
                      { value: 'ORDER_ISSUE', label: 'Order Support' },
                    ]}
                  />
                </div>
                <TextareaField
                  label="Message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us your pack count, event date, or stall location..."
                />
                <Button type="submit" loading={sending} leftIcon={<Send className="h-4 w-4" />}>
                  Submit Inquiry
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * FAQS PAGE
 * ============================================================================ */
export const FaqsPage: React.FC = () => {
  const items = [
    { q: 'Where are you located?', a: 'Our production kitchen operates in Boalia, Garia, Kolkata, serving hyperlocal B2C orders across Garia, Balia, Mahamayatala, and Naktala, as well as B2B retail stalls.' },
    { q: 'What ingredients are used in your mini donuts?', a: 'Our donuts are kneaded fresh from enriched yeast dough (containing refined wheat flour, butter, milk powder, sugar, and eggs), fried at 175–180°C, and glazed warm.' },
    { q: 'How can I get FREE Garia delivery?', a: 'Direct website orders of ₹350 or more automatically unlock FREE hyperlocal delivery in Garia—pool boxes with friends or family!' },
    { q: 'How do direct UPI payments work?', a: 'To keep prices fair with 0% payment-gateway or aggregator fees, you can pay directly via UPI and submit your UTR reference for verification inside your portal.' },
  ];
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <Badge tone="berry">Help Centre</Badge>
      <h1 className="text-3xl font-bold text-[#2D1614]">Frequently Asked Questions</h1>
      <div className="space-y-4">
        {items.map((it) => (
          <Card key={it.q}>
            <h2 className="text-base font-bold text-[#2D1614]">{it.q}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5C3A35]">{it.a}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
 * PRIVACY POLICY & TERMS
 * ============================================================================ */
export const PrivacyPolicyPage: React.FC = () => (
  <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-5 text-sm leading-relaxed text-[#5C3A35]">
    <div className="flex items-center gap-2 text-[#059669] font-bold text-xs uppercase">
      <ShieldCheck className="h-4 w-4" /> Data Protection &amp; Minimal Collection
    </div>
    <h1 className="text-3xl font-bold text-[#2D1614]">Privacy Policy</h1>
    <p>
      <strong>Invisible Donuts Lab</strong> collects only the information necessary to process direct donut pre-orders, manage approved B2B supply accounts, verify UPI UTR references, and send transactional order notifications.
    </p>
    <p>
      Account credentials are protected using salted cryptographic password hashes. Session tokens are stored only in your browser’s temporary <code>sessionStorage</code> and expire automatically. We do not sell customer data or run third-party advertising trackers.
    </p>
    <p>
      When optional AI operational summaries are triggered by the Admin, all customer and vendor personally identifiable information (names, phones, emails) is stripped before analysis.
    </p>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-5 text-sm leading-relaxed text-[#5C3A35]">
    <h1 className="text-3xl font-bold text-[#2D1614]">Terms &amp; Conditions</h1>
    <p>
      <strong>B2C Direct Pre-Orders:</strong> Fresh mini donut 6-piece packs are prepared to order during the 2:00 PM – 8:00 PM IST shift. Hyperlocal delivery orders below the free-delivery threshold carry the configured local rider fee. Orders requiring UPI verification enter production once payment reference or confirmation is verified by the kitchen team.
    </p>
    <p>
      <strong>B2B Wholesale Supply:</strong> Wholesale partner rates and daily order tools are accessible strictly after Admin approval. Next-day quantity overrides must be submitted before 8:00 PM IST. Unless explicitly granted credit by Admin, deliveries are settled on Spot Cash or verified UPI upon handoff.
    </p>
  </div>
);
