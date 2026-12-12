import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Gift, Lock, Printer, Sparkles } from 'lucide-react';
import { getFragranceBySlug } from '../data/fragrances';
import { FREE_SHIPPING_THRESHOLD, useStore } from '../context/StoreContext';
import { orderService } from '../services/orderService';
import type { DeliveryMethodId, OrderRecord, OrderShipping } from '../types';
import { Button } from '../components/ui/Button';

type CheckoutStep = 1 | 2 | 3;

const DELIVERY_OPTIONS: Array<{
  id: DeliveryMethodId;
  label: string;
  eta: string;
  description: string;
  fee: (subtotal: number) => number;
}> = [
  {
    id: 'standard',
    label: 'Signature Courier Delivery',
    eta: '3–5 Business Days',
    description: 'Hand-wrapped in unbleached linen tissue inside our archival box.',
    fee: (subtotal) => (subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 12),
  },
  {
    id: 'express',
    label: 'Complimentary Express Air ($150+)',
    eta: '1–2 Business Days',
    description: 'Priority insured air dispatch with signature release upon delivery.',
    fee: (subtotal) => (subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 22),
  },
  {
    id: 'atelier-gift',
    label: 'Atelier Ribbon & Wax-Sealed Gift Dispatch',
    eta: '2–3 Business Days',
    description:
      'Includes bespoke brushed-brass wax seal, linen keepsake pouch, and priority air courier.',
    fee: () => 18,
  },
];

function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function detectCardBrand(raw: string): string {
  const d = raw.replace(/\D/g, '');
  if (d.startsWith('4')) return 'Visa';
  if (d.startsWith('5') || d.startsWith('2')) return 'Mastercard';
  if (d.startsWith('3')) return 'American Express';
  return 'Card';
}

export function CheckoutPage() {
  const { bag, subtotal, clearBag } = useStore();
  const [step, setStep] = useState<CheckoutStep>(1);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);
  const [recentOrders, setRecentOrders] = useState<OrderRecord[]>([]);

  const [shipping, setShipping] = useState<OrderShipping>({
    fullName: '',
    email: '',
    phone: '',
    streetAddress: '',
    city: '',
    stateRegion: '',
    postalCode: '',
    country: 'United States',
  });
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethodId>(
    subtotal >= FREE_SHIPPING_THRESHOLD ? 'express' : 'standard'
  );
  const [sameBilling, setSameBilling] = useState(true);
  const [billingAddress, setBillingAddress] = useState('');

  // Payment fields (formatted locally; never transmitted over network)
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCsc, setCardCsc] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    void orderService.listOrders().then(setRecentOrders);
  }, []);

  const chosenDelivery =
    DELIVERY_OPTIONS.find((d) => d.id === deliveryMethod) ?? DELIVERY_OPTIONS[0];
  const deliveryFee = chosenDelivery.fee(subtotal);
  const orderTotal = subtotal + deliveryFee;

  const lineItems = bag.items
    .map((item) => {
      const fragrance = getFragranceBySlug(item.slug);
      if (!fragrance) return null;
      const size = fragrance.sizes.find((s) => s.id === item.sizeId) ?? fragrance.sizes[0];
      return {
        key: item.key,
        slug: fragrance.slug,
        name: fragrance.name,
        concentration: fragrance.concentration,
        sizeLabel: size.label,
        unitPrice: size.price,
        quantity: item.quantity,
        image: fragrance.image,
        engravingText: item.engravingText,
        giftNote: item.giftNote,
      };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const vialDetails = bag.complimentaryVials
    .map((slug) => getFragranceBySlug(slug))
    .filter((f): f is NonNullable<typeof f> => Boolean(f))
    .map((f) => ({ slug: f.slug, name: f.name }));

  const handleStep1Submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    if (!cardName) setCardName(shipping.fullName);
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStep2Submit = (e: FormEvent) => {
    e.preventDefault();
    setStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaceOrder = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPaymentError('');
    if (!e.currentTarget.reportValidity()) return;

    const digits = cardNumber.replace(/\D/g, '');
    if (digits.length < 14) {
      setPaymentError('Please enter a complete card number (14–16 digits).');
      return;
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExp)) {
      setPaymentError('Please enter the expiration date in MM/YY format.');
      return;
    }
    if (!/^\d{3,4}$/.test(cardCsc)) {
      setPaymentError('Please enter a 3- or 4-digit security code.');
      return;
    }

    setSubmitting(true);
    const created = await orderService.createOrder({
      shipping,
      deliveryMethod,
      deliveryLabel: chosenDelivery.label,
      deliveryFee,
      subtotal,
      total: orderTotal,
      cardBrand: detectCardBrand(digits),
      cardLast4: digits.slice(-4),
      items: lineItems.map(({ key: _k, ...rest }) => rest),
      complimentaryVials: vialDetails,
    });
    await clearBag();
    setCompletedOrder(created);
    setRecentOrders((prev) => [created, ...prev]);
    setSubmitting(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Order Confirmation Screen
  if (completedOrder) {
    return (
      <div className="mx-auto max-w-[880px] px-5 py-14 md:px-8 lg:py-20">
        <div className="border border-[#E4DDD3] bg-[#FFFFFF] p-8 md:p-12">
          <div className="flex items-center gap-3 text-[#3D5A45]">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EDF2EE]">
              <Check className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <p className="eyebrow text-[#3D5A45]">Order Confirmed</p>
          </div>

          <h1 className="mt-4 font-editorial text-4xl md:text-5xl text-[#1C1917]">
            Thank you, <em className="italic">{completedOrder.shipping.fullName}</em>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#6B645C]">
            Your order <strong className="text-[#1C1917]">#{completedOrder.orderNumber}</strong>{' '}
            has been received by the Scents by Barbara atelier. A confirmation has been prepared
            for <strong className="text-[#1C1917]">{completedOrder.shipping.email}</strong>.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 border-y border-[#E4DDD3] py-6 sm:grid-cols-3 text-sm">
            <div>
              <p className="eyebrow text-[#8C6D32]">Order Number</p>
              <p className="mt-1 font-medium text-[#1C1917]">#{completedOrder.orderNumber}</p>
            </div>
            <div>
              <p className="eyebrow text-[#8C6D32]">Estimated Arrival</p>
              <p className="mt-1 font-medium text-[#1C1917]">{completedOrder.estimatedDelivery}</p>
            </div>
            <div>
              <p className="eyebrow text-[#8C6D32]">Payment Method</p>
              <p className="mt-1 font-medium text-[#1C1917]">
                {completedOrder.cardBrand} ending in {completedOrder.cardLast4}
              </p>
            </div>
          </div>

          {/* Itemized Receipt */}
          <div className="mt-8">
            <p className="eyebrow text-[#8C6D32]">Itemized Atelier Receipt</p>
            <ul className="mt-4 divide-y divide-[#E4DDD3] border-b border-[#E4DDD3]">
              {completedOrder.items.map((item, i) => (
                <li key={`${item.slug}-${i}`} className="flex items-start justify-between gap-4 py-4">
                  <div className="flex gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-18 w-14 object-cover border border-[#E4DDD3] bg-[#F2EDE4]"
                    />
                    <div>
                      <p className="font-editorial text-xl text-[#1C1917]">{item.name}</p>
                      <p className="text-xs text-[#6B645C]">
                        {item.concentration} · {item.sizeLabel} · Qty {item.quantity}
                      </p>
                      {item.engravingText && (
                        <p className="mt-1 text-xs text-[#8C6D32]">
                          Flacon Engraving: “{item.engravingText}”
                        </p>
                      )}
                      {item.giftNote && (
                        <p className="mt-0.5 text-xs text-[#6B645C]">
                          Handwritten Card: “{item.giftNote}”
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="text-sm font-medium text-[#1C1917]">
                    ${item.unitPrice * item.quantity}
                  </span>
                </li>
              ))}
            </ul>

            {completedOrder.complimentaryVials.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#E4DDD3] pb-4 text-xs text-[#6B645C]">
                <span>
                  Complimentary 2ml Vials:{' '}
                  <strong className="font-medium text-[#1C1917]">
                    {completedOrder.complimentaryVials.map((v) => v.name).join(' · ')}
                  </strong>
                </span>
                <span className="text-[#3D5A45]">Complimentary</span>
              </div>
            )}

            <div className="mt-5 space-y-2 text-sm">
              <div className="flex justify-between text-[#6B645C]">
                <span>Subtotal</span>
                <span>${completedOrder.subtotal}</span>
              </div>
              <div className="flex justify-between text-[#6B645C]">
                <span>{completedOrder.deliveryLabel}</span>
                <span>
                  {completedOrder.deliveryFee === 0
                    ? 'Complimentary'
                    : `$${completedOrder.deliveryFee}`}
                </span>
              </div>
              <div className="flex items-baseline justify-between border-t border-[#E4DDD3] pt-3">
                <span className="eyebrow text-[#1C1917]">Total Paid</span>
                <span className="font-editorial text-3xl text-[#1C1917]">
                  ${completedOrder.total}
                </span>
              </div>
            </div>
          </div>

          {/* Shipping Summary */}
          <div className="mt-8 border border-[#E4DDD3] bg-[#FAF8F5] p-5 text-xs text-[#6B645C]">
            <p className="eyebrow text-[#8C6D32]">Delivery Destination</p>
            <p className="mt-2 text-sm text-[#1C1917]">{completedOrder.shipping.fullName}</p>
            <p className="mt-0.5 whitespace-pre-line">{completedOrder.shipping.streetAddress}</p>
            <p>
              {completedOrder.shipping.city}, {completedOrder.shipping.stateRegion}{' '}
              {completedOrder.shipping.postalCode}
            </p>
            <p>{completedOrder.shipping.country}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/shop">
              <Button size="lg">Continue Exploring</Button>
            </Link>
            <Button variant="outline" size="lg" onClick={() => window.print()}>
              <Printer className="h-4 w-4" strokeWidth={1.25} />
              Print Receipt
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Empty Bag State (with recent order recall if available)
  if (lineItems.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20 text-center">
        <p className="eyebrow text-[#8C6D32]">Atelier Checkout</p>
        <h1 className="mt-3 font-editorial text-4xl text-[#1C1917]">
          Your shopping bag is currently empty
        </h1>
        <p className="mt-3 text-sm text-[#6B645C]">
          Select a fragrance or discovery coffret to begin your complimentary hand-wrapped order.
        </p>
        <div className="mt-7">
          <Link to="/shop">
            <Button size="lg">Explore the Collection</Button>
          </Link>
        </div>

        {recentOrders.length > 0 && (
          <div className="mt-14 border-t border-[#E4DDD3] pt-10 text-left">
            <p className="eyebrow text-[#8C6D32]">Recent Atelier Orders</p>
            <div className="mt-4 space-y-3">
              {recentOrders.slice(0, 3).map((ord) => (
                <button
                  key={ord.orderNumber}
                  type="button"
                  onClick={() => setCompletedOrder(ord)}
                  className="flex w-full items-center justify-between border border-[#E4DDD3] bg-[#FFFFFF] px-5 py-4 text-left hover:border-[#8C6D32] transition-colors cursor-pointer"
                >
                  <div>
                    <p className="font-medium text-sm text-[#1C1917]">Order #{ord.orderNumber}</p>
                    <p className="text-xs text-[#6B645C]">
                      {ord.items.length} {ord.items.length === 1 ? 'item' : 'items'} · Est.{' '}
                      {ord.estimatedDelivery}
                    </p>
                  </div>
                  <span className="font-editorial text-xl text-[#1C1917]">${ord.total}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1260px] px-5 py-12 md:px-8 lg:px-12 lg:py-16">
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#8C6D32] hover:text-[#1C1917]"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.25} />
        Return to Boutique
      </Link>

      <h1 className="mt-4 font-editorial text-4xl md:text-5xl text-[#1C1917]">Checkout</h1>

      {/* Progress Stepper */}
      <ol className="mt-6 flex flex-wrap items-center gap-4 border-y border-[#E4DDD3] py-4 text-xs uppercase tracking-[0.15em]">
        {[
          { num: 1 as CheckoutStep, label: '01 · Contact & Shipping' },
          { num: 2 as CheckoutStep, label: '02 · Delivery Method' },
          { num: 3 as CheckoutStep, label: '03 · Payment' },
        ].map((s) => (
          <li key={s.num}>
            <button
              type="button"
              disabled={s.num > step}
              onClick={() => s.num < step && setStep(s.num)}
              className={`cursor-pointer disabled:cursor-default ${
                step === s.num
                  ? 'font-medium text-[#1C1917] underline underline-offset-4 decoration-[#8C6D32]'
                  : s.num < step
                    ? 'text-[#3D5A45]'
                    : 'text-[#9A9288]'
              }`}
            >
              {s.label}
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left: Step Forms */}
        <div className="lg:col-span-7">
          {step === 1 && (
            <form onSubmit={handleStep1Submit} className="space-y-6 border border-[#E4DDD3] bg-[#FFFFFF] p-7 md:p-9">
              <h2 className="font-editorial text-3xl text-[#1C1917]">Contact &amp; Shipping</h2>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="checkout-name" className="eyebrow text-[#1C1917]">
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    name="fullname"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    value={shipping.fullName}
                    onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })}
                    className="sbb-input mt-1.5"
                  />
                  <p className="sbb-field-error">Please enter your full name.</p>
                </div>

                <div>
                  <label htmlFor="checkout-email" className="eyebrow text-[#1C1917]">
                    Email Address
                  </label>
                  <input
                    id="checkout-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    enterKeyHint="next"
                    value={shipping.email}
                    onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                    className="sbb-input mt-1.5"
                  />
                  <p className="sbb-field-error">
                    Enter a valid email address (for example, name@domain.com).
                  </p>
                </div>

                <div>
                  <label htmlFor="checkout-phone" className="eyebrow text-[#1C1917]">
                    Telephone (Courier Updates)
                  </label>
                  <input
                    id="checkout-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    enterKeyHint="next"
                    value={shipping.phone}
                    onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                    className="sbb-input mt-1.5"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="checkout-address" className="eyebrow text-[#1C1917]">
                    Street Address
                  </label>
                  <textarea
                    id="checkout-address"
                    name="street-address"
                    rows={2}
                    required
                    autoComplete="shipping street-address"
                    value={shipping.streetAddress}
                    onChange={(e) =>
                      setShipping({ ...shipping, streetAddress: e.target.value })
                    }
                    placeholder="Street number, street name, apartment or suite"
                    className="sbb-input mt-1.5"
                  />
                  <p className="sbb-field-error">Please enter your delivery street address.</p>
                </div>

                <div>
                  <label htmlFor="checkout-city" className="eyebrow text-[#1C1917]">
                    City
                  </label>
                  <input
                    id="checkout-city"
                    name="city"
                    type="text"
                    required
                    autoComplete="shipping address-level2"
                    enterKeyHint="next"
                    value={shipping.city}
                    onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                    className="sbb-input mt-1.5"
                  />
                  <p className="sbb-field-error">Please enter your city.</p>
                </div>

                <div>
                  <label htmlFor="checkout-state" className="eyebrow text-[#1C1917]">
                    State / Province
                  </label>
                  <input
                    id="checkout-state"
                    name="state"
                    type="text"
                    required
                    autoComplete="shipping address-level1"
                    enterKeyHint="next"
                    value={shipping.stateRegion}
                    onChange={(e) =>
                      setShipping({ ...shipping, stateRegion: e.target.value })
                    }
                    className="sbb-input mt-1.5"
                  />
                  <p className="sbb-field-error">Please enter your state or province.</p>
                </div>

                <div>
                  <label htmlFor="checkout-postal" className="eyebrow text-[#1C1917]">
                    Postal / ZIP Code
                  </label>
                  <input
                    id="checkout-postal"
                    name="postal-code"
                    type="text"
                    required
                    autoComplete="shipping postal-code"
                    enterKeyHint="next"
                    value={shipping.postalCode}
                    onChange={(e) =>
                      setShipping({ ...shipping, postalCode: e.target.value })
                    }
                    className="sbb-input mt-1.5"
                  />
                  <p className="sbb-field-error">Please enter your postal code.</p>
                </div>

                <div>
                  <label htmlFor="checkout-country" className="eyebrow text-[#1C1917]">
                    Country / Region
                  </label>
                  <input
                    id="checkout-country"
                    name="country"
                    type="text"
                    required
                    autoComplete="shipping country-name"
                    enterKeyHint="done"
                    value={shipping.country}
                    onChange={(e) => setShipping({ ...shipping, country: e.target.value })}
                    className="sbb-input mt-1.5"
                  />
                </div>
              </div>

              <div className="pt-2">
                <Button type="submit" size="lg" fullWidth>
                  Continue to Delivery Method
                </Button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleStep2Submit} className="space-y-6 border border-[#E4DDD3] bg-[#FFFFFF] p-7 md:p-9">
              <h2 className="font-editorial text-3xl text-[#1C1917]">Delivery Method</h2>
              <p className="text-xs text-[#6B645C]">
                Shipping to: <strong className="text-[#1C1917]">{shipping.fullName}</strong> ·{' '}
                {shipping.city}, {shipping.stateRegion}
              </p>

              <fieldset className="space-y-3">
                <legend className="sr-only">Choose a delivery method</legend>
                {DELIVERY_OPTIONS.map((opt) => {
                  const fee = opt.fee(subtotal);
                  const selected = deliveryMethod === opt.id;
                  return (
                    <label
                      key={opt.id}
                      className={`flex cursor-pointer items-start justify-between gap-4 border p-5 rounded-[2px] transition-colors ${
                        selected
                          ? 'border-[#1C1917] bg-[#FAF8F5]'
                          : 'border-[#E4DDD3] bg-[#FFFFFF] hover:border-[#8C6D32]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="deliveryMethod"
                          value={opt.id}
                          checked={selected}
                          onChange={() => setDeliveryMethod(opt.id)}
                          className="mt-1 accent-[#1C1917]"
                        />
                        <div>
                          <p className="text-sm font-medium text-[#1C1917]">{opt.label}</p>
                          <p className="mt-0.5 text-xs text-[#8C6D32]">{opt.eta}</p>
                          <p className="mt-1 text-xs text-[#6B645C]">{opt.description}</p>
                        </div>
                      </div>
                      <span className="shrink-0 text-sm font-medium text-[#1C1917]">
                        {fee === 0 ? (
                          <span className="text-[#3D5A45]">Complimentary</span>
                        ) : (
                          `$${fee}`
                        )}
                      </span>
                    </label>
                  );
                })}
              </fieldset>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button variant="outline" size="lg" onClick={() => setStep(1)}>
                  Edit Shipping
                </Button>
                <Button type="submit" size="lg" className="flex-1">
                  Proceed to Payment
                </Button>
              </div>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handlePlaceOrder} className="space-y-6 border border-[#E4DDD3] bg-[#FFFFFF] p-7 md:p-9">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-editorial text-3xl text-[#1C1917]">Payment Details</h2>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#3D5A45]">
                  <Lock className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Encrypted Checkout
                </span>
              </div>

              <div className="space-y-5">
                <div>
                  <label htmlFor="cc-name" className="eyebrow text-[#1C1917]">
                    Name on Card
                  </label>
                  <input
                    id="cc-name"
                    name="cc-name"
                    type="text"
                    required
                    autoComplete="cc-name"
                    enterKeyHint="next"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    className="sbb-input mt-1.5"
                  />
                  <p className="sbb-field-error">Please enter the cardholder name.</p>
                </div>

                <div>
                  <label htmlFor="cc-number" className="eyebrow text-[#1C1917]">
                    Card Number
                  </label>
                  <input
                    id="cc-number"
                    name="cc-number"
                    type="text"
                    inputMode="numeric"
                    required
                    autoComplete="cc-number"
                    enterKeyHint="next"
                    maxLength={23}
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    placeholder="4242 4242 4242 4242"
                    className="sbb-input mt-1.5 tracking-[0.08em]"
                  />
                  <p className="sbb-field-error">Please enter a valid card number.</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cc-exp" className="eyebrow text-[#1C1917]">
                      Expiration Date
                    </label>
                    <span id="cc-exp-hint" className="block text-[11px] text-[#6B645C] mt-0.5">
                      Format: MM/YY
                    </span>
                    <input
                      id="cc-exp"
                      name="cc-exp"
                      type="text"
                      inputMode="numeric"
                      required
                      autoComplete="cc-exp"
                      aria-describedby="cc-exp-hint"
                      enterKeyHint="next"
                      maxLength={5}
                      value={cardExp}
                      onChange={(e) => setCardExp(formatExpiry(e.target.value))}
                      placeholder="09/29"
                      className="sbb-input mt-1.5"
                    />
                  </div>

                  <div>
                    <label htmlFor="cc-csc" className="eyebrow text-[#1C1917]">
                      Security Code
                    </label>
                    <span id="cc-csc-hint" className="block text-[11px] text-[#6B645C] mt-0.5">
                      3 or 4 digits
                    </span>
                    <input
                      id="cc-csc"
                      name="cc-csc"
                      type="text"
                      inputMode="numeric"
                      required
                      autoComplete="cc-csc"
                      aria-describedby="cc-csc-hint"
                      enterKeyHint="done"
                      maxLength={4}
                      value={cardCsc}
                      onChange={(e) =>
                        setCardCsc(e.target.value.replace(/\D/g, '').slice(0, 4))
                      }
                      placeholder="842"
                      className="sbb-input mt-1.5"
                    />
                  </div>
                </div>

                {/* Billing address toggle */}
                <div className="border-t border-[#E4DDD3] pt-4">
                  <label className="flex items-center gap-2.5 text-sm text-[#1C1917] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sameBilling}
                      onChange={(e) => setSameBilling(e.target.checked)}
                      className="accent-[#1C1917]"
                    />
                    Billing address is the same as delivery address
                  </label>
                  {!sameBilling && (
                    <div className="mt-3">
                      <label htmlFor="billing-address" className="eyebrow text-[#1C1917]">
                        Billing Address
                      </label>
                      <textarea
                        id="billing-address"
                        rows={2}
                        required
                        autoComplete="billing street-address"
                        value={billingAddress}
                        onChange={(e) => setBillingAddress(e.target.value)}
                        className="sbb-input mt-1.5"
                      />
                    </div>
                  )}
                </div>

                {paymentError && (
                  <p role="alert" className="text-xs text-[#9E473B]">
                    {paymentError}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button variant="outline" size="lg" onClick={() => setStep(2)}>
                  Back to Delivery
                </Button>
                <Button type="submit" size="lg" className="flex-1" disabled={submitting}>
                  {submitting ? 'Completing Order...' : `Complete Order — $${orderTotal}`}
                </Button>
              </div>
            </form>
          )}
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5">
          <div className="sticky top-28 border border-[#E4DDD3] bg-[#FFFFFF] p-6 md:p-8">
            <p className="eyebrow text-[#8C6D32]">Atelier Order Summary</p>

            <ul className="mt-5 divide-y divide-[#E4DDD3] border-b border-[#E4DDD3]">
              {lineItems.map((item) => (
                <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-16 shrink-0 object-cover border border-[#E4DDD3] bg-[#F2EDE4]"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <p className="font-editorial text-lg leading-tight text-[#1C1917]">
                        {item.name}
                      </p>
                      <span className="text-sm font-medium text-[#1C1917]">
                        ${item.unitPrice * item.quantity}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#6B645C]">
                      {item.sizeLabel} · Qty {item.quantity}
                    </p>
                    {item.engravingText && (
                      <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#8C6D32]">
                        <Sparkles className="h-3 w-3" strokeWidth={1.25} />
                        Engraving: “{item.engravingText}”
                      </p>
                    )}
                    {item.giftNote && (
                      <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-[#6B645C]">
                        <Gift className="h-3 w-3 text-[#8C6D32]" strokeWidth={1.25} />
                        Gift Note Included
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {vialDetails.length > 0 && (
              <div className="mt-4 border-b border-[#E4DDD3] pb-4 text-xs text-[#6B645C]">
                <p className="eyebrow text-[#8C6D32]">Complimentary 2ml Vials</p>
                <p className="mt-1 text-[#1C1917]">
                  {vialDetails.map((v) => v.name).join(' · ')}
                </p>
              </div>
            )}

            <div className="mt-5 space-y-2 text-sm">
              <div className="flex justify-between text-[#6B645C]">
                <span>Subtotal</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between text-[#6B645C]">
                <span>Signature Presentation</span>
                <span className="text-[#3D5A45]">Complimentary</span>
              </div>
              <div className="flex justify-between text-[#6B645C]">
                <span>Delivery</span>
                <span>
                  {deliveryFee === 0 ? (
                    <span className="text-[#3D5A45]">Complimentary</span>
                  ) : (
                    `$${deliveryFee}`
                  )}
                </span>
              </div>
              <div className="flex items-baseline justify-between border-t border-[#E4DDD3] pt-3">
                <span className="eyebrow text-[#1C1917]">Order Total</span>
                <span className="font-editorial text-3xl text-[#1C1917]">${orderTotal}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
