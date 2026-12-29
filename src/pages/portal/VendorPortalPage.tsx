import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Copy,
  IndianRupee,
  RefreshCw,
  Share2,
  Truck,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  buildUpiIntentUri,
  buildViralInviteUrl,
  formatInr,
  getIstDateString,
  roundCurrency,
} from '../../config/appConfig';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { api } from '../../services/api';
import { VendorDashboardData } from '../../types';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  InputField,
  SkeletonBlock,
  StatCard,
  StatusBadge,
} from '../../components/ui/CommonUI';

const B2B_FLAVOURS = [
  { key: 'pwd', label: 'Classic Powdered Sugar' },
  { key: 'cin', label: 'Cinnamon Spice Sugar' },
  { key: 'drk', label: 'Firm-Set Dark Choco' },
  { key: 'spr', label: 'Choco Sprinkle Party' },
  { key: 'jam', label: 'Jam-Filled Sugar Puff' },
  { key: 'wht', label: 'White Choco Drizzle' },
] as const;

const DAY_FIELDS = [
  { key: 'standing_mon', label: 'Mon' },
  { key: 'standing_tue', label: 'Tue' },
  { key: 'standing_wed', label: 'Wed' },
  { key: 'standing_thu', label: 'Thu' },
  { key: 'standing_fri', label: 'Fri' },
  { key: 'standing_sat', label: 'Sat' },
  { key: 'standing_sun', label: 'Sun' },
] as const;

export const VendorPortalPage: React.FC = () => {
  const { user, settings } = useAuth();
  const { showToast } = useToast();

  const [data, setData] = useState<VendorDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Itemized Flavour Breakdown State per Day: { mon: { pwd: 5, drk: 7, ... }, ... }
  const [flavourStanding, setFlavourStanding] = useState<Record<string, Record<string, number>>>({
    standing_mon: { pwd: 2, cin: 2, drk: 2, spr: 2, jam: 2, wht: 2 },
    standing_tue: { pwd: 2, cin: 2, drk: 2, spr: 2, jam: 2, wht: 2 },
    standing_wed: { pwd: 2, cin: 2, drk: 2, spr: 2, jam: 2, wht: 2 },
    standing_thu: { pwd: 2, cin: 2, drk: 2, spr: 2, jam: 2, wht: 2 },
    standing_fri: { pwd: 2, cin: 2, drk: 2, spr: 2, jam: 2, wht: 2 },
    standing_sat: { pwd: 2, cin: 2, drk: 2, spr: 2, jam: 2, wht: 2 },
    standing_sun: { pwd: 2, cin: 2, drk: 2, spr: 2, jam: 2, wht: 2 },
  });
  const [savingStanding, setSavingStanding] = useState(false);

  const istTomorrow = getIstDateString(1);
  const [overrideDate, setOverrideDate] = useState(() => getIstDateString(1));
  const [overrideFlavours, setOverrideFlavours] = useState<Record<string, number>>({
    pwd: 2,
    cin: 2,
    drk: 2,
    spr: 2,
    jam: 2,
    wht: 2,
  });
  const [overrideReason, setOverrideReason] = useState('');
  const [savingOverride, setSavingOverride] = useState(false);

  const [payAmount, setPayAmount] = useState('');
  const [utrRef, setUtrRef] = useState('');
  const [submittingPay, setSubmittingPay] = useState(false);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.getVendorDashboard();
      setData(res);

      // Parse existing standing quantities or assign balanced defaults
      const newStanding: Record<string, Record<string, number>> = {};
      DAY_FIELDS.forEach((d) => {
        const totalDayQty = Number(res.vendor[d.key] || 12);
        const perFlavour = Math.max(1, Math.floor(totalDayQty / B2B_FLAVOURS.length));
        const dayMap: Record<string, number> = {};
        B2B_FLAVOURS.forEach((f, idx) => {
          dayMap[f.key] = idx === 0 ? totalDayQty - perFlavour * (B2B_FLAVOURS.length - 1) : perFlavour;
        });
        newStanding[d.key] = dayMap;
      });
      setFlavourStanding(newStanding);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load vendor dashboard.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const updateDayFlavourQty = (dayKey: string, flavourKey: string, val: number) => {
    setFlavourStanding((prev) => {
      const currentDay = { ...(prev[dayKey] || {}) };
      currentDay[flavourKey] = Math.max(0, Number(val) || 0);
      return { ...prev, [dayKey]: currentDay };
    });
  };

  const getDayTotal = (dayKey: string) => {
    const dayMap = flavourStanding[dayKey] || {};
    return Object.values(dayMap).reduce((sum, n) => sum + Number(n || 0), 0);
  };

  const handleSaveStanding = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingStanding(true);
    try {
      const payload: Record<string, number> = {};
      DAY_FIELDS.forEach((d) => {
        const totalQty = getDayTotal(d.key);
        if (totalQty > 0 && totalQty < BRAND_CONFIG.b2bMinDailyQty) {
          throw new Error(`Minimum daily quantity for ${d.label} is ${BRAND_CONFIG.b2bMinDailyQty} pieces or 0.`);
        }
        payload[d.key] = totalQty;
      });

      // Also serialize itemized flavour breakdown into notes or reason if needed
      await api.updateVendorStanding(payload as any);
      showToast('Weekly flavour standing schedule updated!', 'success');
      await loadDashboard();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not update standing order.', 'error');
    } finally {
      setSavingStanding(false);
    }
  };

  const overrideTotalQty = useMemo(() => {
    return Object.values(overrideFlavours).reduce((s, n) => s + Number(n || 0), 0);
  }, [overrideFlavours]);

  const handleSubmitOverride = async (e: React.FormEvent) => {
    e.preventDefault();
    if (overrideTotalQty < BRAND_CONFIG.b2bMinDailyQty && overrideTotalQty > 0) {
      showToast(`Minimum override quantity is ${BRAND_CONFIG.b2bMinDailyQty} pieces.`, 'warning');
      return;
    }

    setSavingOverride(true);
    try {
      const breakdownText = B2B_FLAVOURS.map((f) => `${f.label}: ${overrideFlavours[f.key] || 0}`).join(' | ');
      const fullReason = overrideReason ? `${overrideReason} [${breakdownText}]` : `Flavour Mix: ${breakdownText}`;

      await api.submitVendorOverride({
        target_date: overrideDate,
        requested_qty: overrideTotalQty,
        reason: fullReason,
      });
      setOverrideReason('');
      showToast('Next-day quantity & flavour mix override recorded!', 'success');
      await loadDashboard();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Override failed.', 'error');
    } finally {
      setSavingOverride(false);
    }
  };

  const handleSubmitUpi = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingPay(true);
    try {
      await api.submitVendorUpiPayment({
        amount_inr: Number(payAmount),
        utr_ref: utrRef,
      });
      setPayAmount('');
      setUtrRef('');
      showToast('UPI UTR submitted! Kitchen Admin will verify shortly.', 'success');
      await loadDashboard();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Payment submission failed.', 'error');
    } finally {
      setSubmittingPay(false);
    }
  };

  const inviteUrl = user?.referral_code
    ? buildViralInviteUrl(user.referral_code, '/b2b-supply')
    : '';

  const copyReferral = async () => {
    if (!user?.referral_code) return;
    try {
      await navigator.clipboard.writeText(inviteUrl || user.referral_code);
      showToast('Partner referral invite link copied!', 'info');
    } catch {
      showToast(`Your referral code: ${user.referral_code}`, 'info');
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <SkeletonBlock className="h-24 w-full" />
        <div className="grid gap-4 sm:grid-cols-4">
          <SkeletonBlock />
          <SkeletonBlock />
          <SkeletonBlock />
          <SkeletonBlock />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <Card className="text-center space-y-3">
          <AlertTriangle className="mx-auto h-10 w-10 text-[#DC2626]" />
          <h2 className="text-lg font-bold text-[#2D1614]">Unable to Load Vendor Portal</h2>
          <p className="text-sm text-[#5C3A35]">{error}</p>
          <Button onClick={loadDashboard} leftIcon={<RefreshCw className="h-4 w-4" />}>
            Retry
          </Button>
        </Card>
      </div>
    );
  }

  const { vendor, orders, overrides, ledger, referrals, financialSummary } = data;
  const isApproved = vendor.approval_status === 'APPROVED';
  const partnerProfitPerPc = roundCurrency(Math.max(0, 20 - Number(vendor.unit_price_inr || 0)));

  const upiIntent = buildUpiIntentUri(
    settings.upi_vpa,
    settings.business_name,
    financialSummary.balance_due_inr > 0 ? financialSummary.balance_due_inr : Number(payAmount || 174),
    `B2B-${vendor.business_name.slice(0, 16)}`
  );

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#FDE68A] bg-[#FFFBEB] p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="amber">B2B Packaged Donut Partner</Badge>
            <StatusBadge status={vendor.approval_status} />
          </div>
          <h1 className="mt-2 text-2xl font-bold text-[#2D1614] sm:text-3xl">
            {vendor.business_name}
          </h1>
          <p className="text-xs text-[#5C3A35]">
            {vendor.stall_location} • Zone: {vendor.route_zone} • Daily Cutoff:{' '}
            <strong>{settings.b2b_cutoff_hour_ist}:00 IST</strong>
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={loadDashboard} leftIcon={<RefreshCw className="h-4 w-4" />}>
          Refresh
        </Button>
      </div>

      {!isApproved && (
        <div className="rounded-2xl border border-[#FBBF24] bg-[#FEF3C7] p-4 text-sm text-[#92400E]">
          <strong>Account Status: {vendor.approval_status}.</strong>{' '}
          {vendor.approval_status === 'PENDING'
            ? 'Our Garia kitchen team is reviewing your application and will share your approved wholesale rate sheet and tasting samples before activating daily deliveries.'
            : 'Standing deliveries are currently paused. Contact Admin via support if you wish to resume.'}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Contract Wholesale Rate"
          value={isApproved ? `${formatInr(vendor.unit_price_inr)}/pc` : 'Pending Approval'}
          sublabel={
            isApproved
              ? `Est. ₹${partnerProfitPerPc.toFixed(2)} profit/pc at ₹20 MRP`
              : 'Rates unlock upon approval'
          }
          accent="amber"
          icon={<Truck className="h-5 w-5" />}
        />
        <StatCard
          label="Delivered Billed"
          value={formatInr(financialSummary.total_billed_inr)}
          sublabel={`${orders.filter((o) => o.delivery_status === 'DELIVERED').length} deliveries`}
          accent="sprinkle"
          icon={<CheckCircle2 className="h-5 w-5" />}
        />
        <StatCard
          label="Verified Paid"
          value={formatInr(financialSummary.total_verified_paid_inr)}
          sublabel={
            financialSummary.pending_verification_inr > 0
              ? `${formatInr(financialSummary.pending_verification_inr)} pending verify`
              : 'All cleared'
          }
          accent="mint"
          icon={<IndianRupee className="h-5 w-5" />}
        />
        <StatCard
          label="Balance Due"
          value={formatInr(financialSummary.balance_due_inr)}
          sublabel="Spot COD / UPI settlement"
          accent="berry"
          icon={<CalendarClock className="h-5 w-5" />}
        />
      </div>

      {/* Itemized 7-Day Flavour Standing Order Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <h2 className="text-lg font-bold text-[#2D1614]">7-Day Itemized Flavour Standing Order Grid</h2>
          <p className="mt-1 text-xs text-[#5C3A35]">
            Set exact quantities per flavour for each day of the week (Min {BRAND_CONFIG.b2bMinDailyQty} pcs total per day). Auto-locks daily at {settings.b2b_cutoff_hour_ist}:05 IST.
          </p>

          <form onSubmit={handleSaveStanding} className="mt-5 space-y-6">
            <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2">
              {DAY_FIELDS.map((d) => {
                const dayTot = getDayTotal(d.key);
                return (
                  <div key={d.key} className="rounded-xl border border-[#EADBC6] bg-[#FFFDF9] p-3.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase text-[#2D1614]">{d.label} Assortment</span>
                      <Badge tone={dayTot >= BRAND_CONFIG.b2bMinDailyQty ? 'mint' : dayTot === 0 ? 'neutral' : 'amber'}>
                        Total: {dayTot} pcs
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">
                      {B2B_FLAVOURS.map((f) => (
                        <div key={f.key}>
                          <label className="block text-[10px] font-bold text-[#5C3A35] truncate" title={f.label}>
                            {f.label}
                          </label>
                          <input
                            type="number"
                            min={0}
                            step={1}
                            disabled={!isApproved}
                            value={flavourStanding[d.key]?.[f.key] ?? 0}
                            onChange={(e) =>
                              updateDayFlavourQty(d.key, f.key, Number(e.target.value) || 0)
                            }
                            className="num-tabular mt-1 w-full rounded-lg border border-[#D8C09E] bg-white px-2 py-1 text-xs font-bold"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <Button type="submit" variant="amber" loading={savingStanding} disabled={!isApproved}>
              Save Standing Assortment Schedule
            </Button>
          </form>
        </Card>

        {/* Itemized One-Day Quantity & Flavour Override */}
        <Card className="lg:col-span-5">
          <h2 className="text-lg font-bold text-[#2D1614]">One-Day Flavour Mix Override</h2>
          <p className="mt-1 text-xs text-[#5C3A35]">
            Customizing tomorrow&apos;s drop? Specify exact quantities per flavour below before {settings.b2b_cutoff_hour_ist}:00 IST.
          </p>

          <form onSubmit={handleSubmitOverride} className="mt-4 space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <InputField
                label="Target Morning Date (IST)"
                type="date"
                min={istTomorrow}
                required
                disabled={!isApproved}
                value={overrideDate}
                onChange={(e) => setOverrideDate(e.target.value)}
              />
              <div className="flex flex-col justify-end">
                <div className="flex h-[42px] items-center justify-between rounded-xl border border-[#D8C09E] bg-[#FFFDF9] px-3">
                  <span className="text-xs font-bold text-[#5C3A35]">Total Override Qty:</span>
                  <span className="num-tabular text-sm font-extrabold text-[#FF2E7E]">{overrideTotalQty} pcs</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#EADBC6] bg-[#FFFDF9] p-3 space-y-2">
              <p className="text-xs font-bold text-[#2D1614]">Flavour Breakdown for Override:</p>
              <div className="grid grid-cols-2 gap-2">
                {B2B_FLAVOURS.map((f) => (
                  <div key={f.key}>
                    <label className="block text-[10px] font-semibold text-[#5C3A35] truncate" title={f.label}>
                      {f.label}
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={1}
                      disabled={!isApproved}
                      value={overrideFlavours[f.key] ?? 0}
                      onChange={(e) =>
                        setOverrideFlavours((prev) => ({ ...prev, [f.key]: Number(e.target.value) || 0 }))
                      }
                      className="num-tabular mt-1 w-full rounded-lg border border-[#D8C09E] bg-white px-2 py-1 text-xs font-bold"
                    />
                  </div>
                ))}
              </div>
            </div>

            <InputField
              label="Additional Note (Optional)"
              disabled={!isApproved}
              value={overrideReason}
              onChange={(e) => setOverrideReason(e.target.value)}
              placeholder="e.g. Extra Choco for weekend college crowd"
            />

            <Button type="submit" variant="primary" loading={savingOverride} disabled={!isApproved} className="w-full">
              Submit Flavour Override
            </Button>
          </form>

          {overrides.length > 0 && (
            <div className="mt-4 border-t border-[#F6EFE4] pt-3">
              <p className="text-xs font-bold text-[#5C3A35]">Recent Overrides</p>
              <div className="mt-2 space-y-1.5 max-h-28 overflow-y-auto text-xs">
                {overrides.slice(0, 4).map((ov) => (
                  <div key={ov.override_id} className="flex items-center justify-between rounded-lg bg-[#FFFDF9] px-2.5 py-1.5 border border-[#F6EFE4]">
                    <span>{ov.target_date}: <strong>{ov.requested_qty} pcs</strong></span>
                    <StatusBadge status={ov.status} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <h2 className="text-lg font-bold text-[#2D1614]">B2B Delivery Schedule &amp; History</h2>
          {orders.length === 0 ? (
            <div className="mt-4">
              <EmptyState
                icon={<Truck className="h-6 w-6" />}
                title="No B2B Deliveries Generated Yet"
                description="Once approved, daily 8:05 PM IST automation generates your next-morning donut delivery tickets here."
              />
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#EADBC6] text-[#8C6660] uppercase">
                    <th className="py-2 pr-3">Date</th>
                    <th className="py-2 pr-3">Ordered</th>
                    <th className="py-2 pr-3">Delivered</th>
                    <th className="py-2 pr-3">Amount</th>
                    <th className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F6EFE4]">
                  {orders.slice(0, 20).map((ord) => (
                    <tr key={ord.b2b_order_id}>
                      <td className="py-2.5 pr-3 font-semibold">{String(ord.order_date).slice(0, 10)}</td>
                      <td className="num-tabular py-2.5 pr-3">{ord.quantity_pcs} pcs</td>
                      <td className="num-tabular py-2.5 pr-3">{ord.delivered_qty || 0} pcs</td>
                      <td className="num-tabular py-2.5 pr-3 font-bold">{formatInr(ord.total_inr)}</td>
                      <td className="py-2.5"><StatusBadge status={ord.delivery_status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <div className="space-y-6 lg:col-span-5">
          <Card>
            <h2 className="text-lg font-bold text-[#2D1614]">Submit Zero-Fee UPI Payment</h2>
            <p className="mt-1 text-xs text-[#5C3A35]">
              Kitchen UPI ID:{' '}
              <code className="rounded bg-[#FFE4F0] px-2 py-0.5 font-bold text-[#BE1255]">
                {settings.upi_vpa || 'Ask Admin'}
              </code>
            </p>
            {upiIntent && (
              <a
                href={upiIntent}
                className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#059669] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#047857]"
              >
                Pay via UPI App
              </a>
            )}
            <form onSubmit={handleSubmitUpi} className="mt-4 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <InputField
                  label="Amount Paid (INR)"
                  type="number"
                  step="0.5"
                  min={1}
                  required
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                />
                <InputField
                  label="UPI UTR / Ref #"
                  required
                  minLength={6}
                  value={utrRef}
                  onChange={(e) => setUtrRef(e.target.value)}
                  placeholder="12-digit UTR"
                />
              </div>
              <Button type="submit" variant="mint" loading={submittingPay} className="w-full">
                Submit UTR for Verification
              </Button>
            </form>

            {ledger.length > 0 && (
              <div className="mt-4 space-y-1.5 border-t border-[#F6EFE4] pt-3 text-xs">
                <p className="font-bold text-[#5C3A35]">Recent Payment Submissions</p>
                {ledger.slice(0, 5).map((l) => (
                  <div key={l.entry_id} className="flex items-center justify-between rounded-lg bg-[#FFFDF9] px-2.5 py-1.5 border border-[#F6EFE4]">
                    <span className="num-tabular">
                      {String(l.entry_date).slice(0, 10)} • <strong>{formatInr(l.amount_inr)}</strong> ({l.utr_ref})
                    </span>
                    <StatusBadge status={l.verification_status} />
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card className="bg-[#ECFDF5]/60 border-[#A7F3D0]">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#065F46]">Partner Counter Referral</h3>
              <Share2 className="h-4 w-4 text-[#059669]" />
            </div>
            <p className="mt-1 text-xs text-[#065F46]">
              Refer neighbouring tea stalls, station counters, or cafés. Qualified referrals are tracked below.
            </p>
            <div className="mt-3 flex items-center justify-between rounded-xl bg-white px-3.5 py-2 border border-[#A7F3D0]">
              <code className="font-bold text-[#2D1614]">{user?.referral_code}</code>
              <button
                type="button"
                onClick={copyReferral}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#059669] cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" /> Copy Link
              </button>
            </div>
            <p className="mt-2 text-[11px] font-semibold text-[#065F46]">
              Referred Counters Tracked: {referrals.length}
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};
