import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Gift,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Store,
} from 'lucide-react';
import { buildWhatsAppUrl, formatInr } from '../../config/appConfig';
import { useAuth } from '../../context/AuthContext';
import { RoutePath } from '../../types';
import {
  DualShiftKitchenDiagram,
  HeroCelebrationBoxVisual,
  ProductBoxArtwork,
} from '../../components/illustrations/BrandVisuals';
import { Badge, Button, Card } from '../../components/ui/CommonUI';

const HOME_FAQS = [
  {
    q: 'How are Invisible Donut Lab mini donuts made?',
    a: 'Every batch is kneaded fresh in our Boalia, Garia kitchen using enriched yeast-raised dough (made with flour, butter, milk powder, sugar, and eggs), hand-cut, fried to a pillowy golden puff, and glazed warm in standardized 6-piece packs.',
  },
  {
    q: 'Why does direct website or WhatsApp ordering cost less than food apps?',
    a: 'Delivery aggregators charge ~28% commission plus GST. Ordering direct for Garia pickup or local delivery skips third-party platform fees—and pooling ₹350+ unlocks free Garia delivery.',
  },
  {
    q: 'How do you maintain kitchen hygiene and clean glazing separation?',
    a: 'Our Boalia, Garia 2BHK unit isolates Raw Dough Kneading & Proofing (Room 1) from Hot Frying (Kitchen with exhaust & temperature control) and Clean Glazing & 6-Pc Packing (Room 2).',
  },
  {
    q: 'Can I order 12 or 24 mini donuts for birthdays or office treats?',
    a: 'Yes! All flavours ship in our standardized 6-piece box—simply add 2 packs (12 pcs) or 4 packs (24 pcs) in the Menu & Box Builder and add your custom gift message.',
  },
];

export const HomePage: React.FC<{ onNavigate: (path: RoutePath) => void }> = ({ onNavigate }) => {
  const { products, settings } = useAuth();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const featuredProducts = products.filter((p) => p.is_featured).slice(0, 3);
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsapp_number,
    'Hi Invisible Donut Lab! I want to order a fresh 6-piece Mini Donut Box from your Garia kitchen.'
  );

  return (
    <div>
      {/* 1. JOYFUL DUNKIN-INSPIRED HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#EADBC6] bg-gradient-to-br from-[#FFF8C9] via-[#FFFDF9] to-[#FFE4F0]/65">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#FFC9E1] bg-white px-3.5 py-1.5 text-xs font-bold text-[#BE1255] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#FF2E7E]" />
              Freshly Kneaded &amp; Glazed in Boalia, Garia
            </div>

            <h1 className="font-display mt-5 text-4xl font-bold leading-[1.12] text-[#2D1614] sm:text-5xl">
              Fresh Yeast Mini Donut Packs &amp;{' '}
              <span className="text-[#FF2E7E]">Artisan Kitchen</span> Precision.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C3A35] sm:text-lg">
              Hand-cut, pillowy yeast-raised mini donuts glazed fresh every afternoon (2:00–8:00 PM) under{' '}
              <strong>{settings.business_name}</strong> in standardized 6-piece packs across{' '}
              <strong>Classics, Chocolate Lab &amp; Signature Lab</strong>—built on a lean 2BHK kitchen designed for Phase 2 morning B2B expansion.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                variant="primary"
                onClick={() => onNavigate('/menu')}
              >
                <span>Order 6-Pc Donut Packs</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                leftIcon={<Store className="h-4 w-4 text-[#D97706]" />}
                onClick={() => onNavigate('/b2b-supply')}
              >
                Phase 2 B2B Supply
              </Button>
            </div>

            {/* Direct Channel Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#5C3A35]">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-2 text-[#065F46] hover:bg-[#D1FAE5] transition"
              >
                <MessageCircle className="h-4 w-4" />
                Order Direct on WhatsApp (0% Markup)
              </a>
              {settings.zomato_url && (
                <a
                  href={settings.zomato_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-[#EADBC6] bg-white px-3 py-2 hover:bg-[#F6EFE4]"
                >
                  Zomato <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {settings.swiggy_url && (
                <a
                  href={settings.swiggy_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-[#EADBC6] bg-white px-3 py-2 hover:bg-[#F6EFE4]"
                >
                  Swiggy <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroCelebrationBoxVisual />
          </div>
        </div>
      </section>

      {/* 2. VERIFIABLE TRUST & HYGIENE PILLARS */}
      <section className="border-b border-[#EADBC6] bg-white py-8">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            {
              icon: <ShieldCheck className="h-5 w-5 text-[#059669]" />,
              title: 'Zoned 2BHK Hygiene',
              desc: 'Dedicated rooms for dough kneading/proofing vs. clean glazing & packing.',
            },
            {
              icon: <Clock className="h-5 w-5 text-[#0284C7]" />,
              title: 'Temp-Controlled Frying',
              desc: 'Precision oil thermometer & filtered sweet-oil drum for light golden puffs.',
            },
            {
              icon: <Gift className="h-5 w-5 text-[#FF2E7E]" />,
              title: 'Standard 6-Piece Packs',
              desc: 'Packed fresh on butter-paper liners; pool ₹350+ for free Garia delivery.',
            },
            {
              icon: <CheckCircle2 className="h-5 w-5 text-[#D97706]" />,
              title: '0% Direct App Markup',
              desc: 'Order directly via web or WhatsApp with zero third-party commissions.',
            },
          ].map((pillar) => (
            <div key={pillar.title} className="flex items-start gap-3 rounded-2xl bg-[#FFFDF9] p-4 border border-[#F6EFE4]">
              <div className="mt-0.5 shrink-0 rounded-xl bg-white p-2 shadow-xs border border-[#EADBC6]">
                {pillar.icon}
              </div>
              <div>
                <h2 className="font-sans text-sm font-bold text-[#2D1614]">{pillar.title}</h2>
                <p className="mt-0.5 text-xs leading-relaxed text-[#5C3A35]">{pillar.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED BOXES & OFFERINGS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge tone="berry">Menu Highlights</Badge>
            <h2 className="mt-2 text-3xl font-bold text-[#2D1614]">
              Hand-Crafted Fresh in Garia
            </h2>
            <p className="mt-1 text-sm text-[#5C3A35]">
              Pick from Classics, Chocolate Lab, and Signature Lab 6-piece packs—mix freely for parties.
            </p>
          </div>
          <Button variant="outline" onClick={() => onNavigate('/menu')}>
            View Full Menu &amp; Order
          </Button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featuredProducts.map((prod) => (
            <Card key={prod.product_id} className="flex flex-col justify-between transition hover:-translate-y-0.5">
              <div>
                <ProductBoxArtwork
                  imageKey={prod.image_key}
                  name={prod.name}
                  packSize={prod.pack_size_pcs}
                />
                <div className="mt-4 flex items-center justify-between gap-2">
                  <Badge tone={prod.channel === 'B2B_VADA' ? 'amber' : 'mint'}>
                    {prod.channel === 'B2B_VADA' ? 'Phase 2 B2B' : prod.category}
                  </Badge>
                  <span className="num-tabular text-lg font-extrabold text-[#FF2E7E]">
                    {formatInr(prod.base_price_inr, false)}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-[#2D1614]">{prod.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5C3A35]">{prod.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {prod.flavors.slice(0, 3).map((fl) => (
                    <span
                      key={fl}
                      className="rounded-full bg-[#F6EFE4] px-2.5 py-0.5 text-[11px] font-semibold text-[#5C3A35]"
                    >
                      {fl}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-5 pt-4 border-t border-[#F6EFE4]">
                <Button
                  className="w-full"
                  variant={prod.channel === 'B2B_VADA' ? 'amber' : 'primary'}
                  onClick={() =>
                    onNavigate(prod.channel === 'B2B_VADA' ? '/b2b-supply' : '/menu')
                  }
                >
                  {prod.channel === 'B2B_VADA' ? 'Explore B2B Vendor Program' : 'Order 6-Pc Pack'}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 4. LEAN KITCHEN ARCHITECTURE */}
      <section className="border-y border-[#EADBC6] bg-[#FFF8C9]/35 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Badge tone="sprinkle">Lean Kitchen Roadmap</Badge>
            <h2 className="mt-2 text-3xl font-bold text-[#2D1614]">
              Phase 1 Manual Craft Today. Dual-Shift Scale Tomorrow.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C3A35]">
              We launch lean with kneaded, hand-cut yeast mini donuts in our zoned Garia kitchen (2:00–8:00 PM IST), while keeping our morning B2B Medu Vada infrastructure ready for Phase 2 capacity expansion.
            </p>
          </div>
          <div className="mt-8">
            <DualShiftKitchenDiagram />
          </div>
        </div>
      </section>

      {/* 5. HONEST PLACEHOLDER FEEDBACK SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-dashed border-[#D8C09E] bg-[#FFFDF9] p-6 sm:p-10 text-center">
          <Badge tone="neutral">Verified Feedback Policy</Badge>
          <h2 className="mt-3 text-2xl font-bold text-[#2D1614]">
            Customer Reviews — Publishing Soon
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-[#5C3A35]">
            Invisible Donut Lab never publishes invented testimonials or synthetic ratings. Verified reviews from Garia mini-donut box buyers will appear here once completed deliveries are logged in our system.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button variant="outline" onClick={() => onNavigate('/contact')}>
              Book Party / Office Packs
            </Button>
            <Button variant="primary" onClick={() => onNavigate('/menu')}>
              Pre-Order Your First 6-Pc Pack
            </Button>
          </div>
        </div>
      </section>

      {/* 6. FAQS */}
      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <Badge tone="mint">Questions Answered</Badge>
          <h2 className="mt-2 text-3xl font-bold text-[#2D1614]">Frequently Asked Questions</h2>
        </div>
        <div className="mt-8 space-y-3">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-[#EADBC6] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-[#2D1614] hover:bg-[#FFFDF9] cursor-pointer"
                >
                  <span className="text-sm sm:text-base">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#FF2E7E] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#F6EFE4] px-5 py-4 text-sm leading-relaxed text-[#5C3A35]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
