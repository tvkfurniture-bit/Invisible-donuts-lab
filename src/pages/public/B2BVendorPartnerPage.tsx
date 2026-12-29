import React, { useState } from 'react';
import { CheckCircle2, Clock, Gift, Lock, ShieldCheck, Store, Truck } from 'lucide-react';
import { getCapturedReferralCode } from '../../App';
import { BRAND_CONFIG } from '../../config/appConfig';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { api } from '../../services/api';
import { RoutePath } from '../../types';
import { ProductBoxArtwork } from '../../components/illustrations/BrandVisuals';
import { Badge, Button, Card, InputField } from '../../components/ui/CommonUI';

const B2B_FLAVOUR_LINEUP = [
  'Classic Powdered Sugar Ring',
  'Cinnamon Spice Sugar Ring',
  'Firm-Set Dark Choco Ring',
  'Choco Sprinkle Party Ring',
  'Jam-Filled Sugar Puff',
  'White Choco Drizzle Ring',
];

export const B2BVendorPartnerPage: React.FC<{ onNavigate: (path: RoutePath) => void }> = ({
  onNavigate,
}) => {
  const { setAuthSession, backendConfigured } = useAuth();
  const { showToast } = useToast();

  const capturedCode = getCapturedReferralCode();
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [stallLocation, setStallLocation] = useState('');
  const [routeZone, setRouteZone] = useState('Boalia / Garia Station');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [dailyQty, setDailyQty] = useState(String(BRAND_CONFIG.b2bMinDailyQty));
  const [referredBy, setReferredBy] = useState(() => capturedCode);
  const [submitting, setSubmitting] = useState(false);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!backendConfigured) {
      showToast('Backend URL is not configured yet. Set VITE_GAS_WEBAPP_URL to submit live applications.', 'warning');
      return;
    }

    setSubmitting(true);
    try {
      const session = await api.applyVendor({
        full_name: fullName,
        business_name: businessName,
        stall_location: stallLocation,
        route_zone: routeZone,
        phone,
        email,
        password,
        daily_qty: Number(dailyQty),
        referred_by: referredBy,
      });
      setAuthSession(session);
      showToast('Partner application submitted! Opening your B2B Portal.', 'success');
      onNavigate('/vendor/dashboard');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Application failed.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Hero */}
      <div className="grid items-center gap-8 rounded-3xl border border-[#FDE68A] bg-gradient-to-br from-[#FFFBEB] via-white to-[#FFF8C9] p-6 sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Badge tone="amber">🍩 B2B Wholesale Donut Supply • Tea Stalls, Station Counters &amp; Canteens</Badge>
          <h1 className="mt-3 text-3xl font-bold text-[#2D1614] sm:text-4xl">
            Stock Fresh Single-Piece Donuts at Your Counter Every Morning.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#5C3A35]">
            Built for tea stalls, railway station counters, college canteens, and local cafés across Boalia, Garia, Mahamayatala, and Jadavpur. Receive freshly baked, individually sealed single-piece donuts in stamped food-grade pouches ready for instant counter sale.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              { icon: <Clock className="h-4 w-4 text-[#D97706]" />, label: 'Fresh Daily Drops', sub: 'Morning counter-ready delivery' },
              { icon: <ShieldCheck className="h-4 w-4 text-[#059669]" />, label: 'Hygienic Pouches', sub: 'Sealed, stamped & non-messy glazes' },
              { icon: <Truck className="h-4 w-4 text-[#0284C7]" />, label: '8:00 PM Cutoff', sub: 'Adjust next-day mix in your portal' },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-[#EADBC6] bg-white p-3.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#2D1614]">
                  {item.icon} {item.label}
                </div>
                <p className="mt-1 text-[11px] text-[#5C3A35]">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <ProductBoxArtwork imageKey="box_6_classic" name="B2B Packaged Donut Assortment" packSize={6} />
          <div className="mt-3 rounded-2xl border border-[#FDE68A] bg-white p-4 text-xs text-[#5C3A35]">
            <p className="font-bold text-[#2D1614]">6 Available Single-Piece Pouch Varieties:</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {B2B_FLAVOUR_LINEUP.map((fl) => (
                <span key={fl} className="rounded-full bg-[#FFFBEB] border border-[#FDE68A] px-2.5 py-0.5 text-[11px] font-semibold text-[#92400E]">
                  {fl}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Partner Privacy & Benefits Column (No Public Wholesale Pricing Exposed) */}
        <div className="space-y-6 lg:col-span-5">
          <Card className="border-2 border-[#FDE68A] bg-[#FFFDF9]">
            <div className="flex items-center gap-2">
              <Lock className="h-5 w-5 text-[#D97706]" />
              <h2 className="text-lg font-bold text-[#2D1614]">Partner-Only Wholesale Rates</h2>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#5C3A35]">
              To protect our retail partners&apos; counter margins, wholesale rate cards, contract tiers, and B2B order tools are visible <strong>only inside the authenticated Vendor Portal</strong> after Admin approval.
            </p>
            <div className="mt-4 rounded-xl border border-[#EADBC6] bg-white p-4 text-xs text-[#5C3A35] space-y-2">
              <p className="font-bold text-[#2D1614]">Already an Approved Partner?</p>
              <p>Sign in to view your custom rate, edit tomorrow&apos;s mix before 8:00 PM IST, and track deliveries.</p>
              <Button variant="outline" size="sm" onClick={() => onNavigate('/login')}>
                Partner Login
              </Button>
            </div>
          </Card>

          <Card>
            <h3 className="text-base font-bold text-[#2D1614]">Why Counters Choose Our Donuts</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#5C3A35]">
              {[
                'Palm-sized soft yeast donuts engineered to stay tender all day inside sealed pouches.',
                'Firm-set compound glazes & dry sugar coatings that stay neat on counter displays.',
                'Mixed assortments available across 6 fast-moving flavours from a single supplier.',
                'Adjust tomorrow’s crate quantities anytime before 8:00 PM IST in your Vendor Portal.',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* B2B Partner Application Form */}
        <div className="lg:col-span-7">
          <Card>
            <div className="flex items-center gap-2">
              <Store className="h-5 w-5 text-[#D97706]" />
              <h2 className="text-xl font-bold text-[#2D1614]">
                Apply for B2B Donut Supply
              </h2>
            </div>
            <p className="mt-1 text-sm text-[#5C3A35]">
              Register your tea stall, station counter, café, or canteen below. Our Garia kitchen team will schedule a sample tasting and share your partner rate sheet upon approval.
            </p>

            {capturedCode && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-2 text-xs font-semibold text-[#92400E]">
                <Gift className="h-4 w-4 text-[#D97706]" />
                <span>Partner Invitation Applied: <strong>{capturedCode}</strong></span>
              </div>
            )}

            <form onSubmit={handleApply} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <InputField
                  label="Owner / Manager Name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Subhashis Mondal"
                />
                <InputField
                  label="Stall / Canteen / Café Name"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Garia Station Tea Corner"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <InputField
                  label="Counter Landmark & Address"
                  required
                  value={stallLocation}
                  onChange={(e) => setStallLocation(e.target.value)}
                  placeholder="e.g. Near Garia Station Platform Gate"
                />
                <InputField
                  label="Route Zone"
                  required
                  value={routeZone}
                  onChange={(e) => setRouteZone(e.target.value)}
                  placeholder="Boalia / Mahamayatala / Garia / Jadavpur"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <InputField
                  label="10-Digit Mobile Number"
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98XXXXXXXX"
                />
                <InputField
                  label="Email Address"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="partner@example.com"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <InputField
                  label={`Est. Daily Qty (Min ${BRAND_CONFIG.b2bMinDailyQty})`}
                  required
                  type="number"
                  min={BRAND_CONFIG.b2bMinDailyQty}
                  step={5}
                  value={dailyQty}
                  onChange={(e) => setDailyQty(e.target.value)}
                />
                <InputField
                  label="Portal Password (Min 8)"
                  required
                  type="password"
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create password"
                />
                <InputField
                  label="Referral Code (Optional)"
                  value={referredBy}
                  onChange={(e) => setReferredBy(e.target.value)}
                  placeholder="Partner referral code"
                />
              </div>

              <div className="rounded-xl bg-[#FFFBEB] p-3.5 text-xs text-[#92400E] border border-[#FDE68A]">
                Supply Terms: Spot Cash or verified UPI settlement on delivery. Partner wholesale pricing is disclosed privately upon account review and approval.
              </div>

              <Button type="submit" variant="amber" size="lg" className="w-full" loading={submitting}>
                Submit B2B Supply Application
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};
