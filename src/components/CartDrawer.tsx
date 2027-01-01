import {FormEvent, useEffect, useState} from 'react';
import {ArrowLeft, Check, Minus, Plus, Trash2, X} from 'lucide-react';
import {AnimatePresence, motion} from 'framer-motion';
import {FREE_SHIPPING_THRESHOLD} from '../data/fragrances';
import {CartItem, OrderConfirmation} from '../types';
import {BottleVisual} from './BottleVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

type CheckoutView = 'bag' | 'checkout' | 'confirmed';

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [view, setView] = useState<CheckoutView>('bag');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [formError, setFormError] = useState('');
  const [order, setOrder] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const shippingCost = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 12;
  const total = subtotal + shippingCost;

  const handleClose = () => {
    onClose();
    if (view === 'confirmed') {
      setTimeout(() => {
        setView('bag');
        setOrder(null);
      }, 260);
    }
  };

  const handleCompleteOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !city.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter your full name, a valid email address, and shipping city.');
      return;
    }
    setFormError('');

    const orderNum = `RF-${Math.floor(10000 + Math.random() * 89999)}`;
    const today = new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

    setOrder({
      orderNumber: orderNum,
      date: today,
      email: email.trim(),
      shippingName: name.trim(),
      shippingCity: city.trim(),
      items: [...items],
      subtotal,
      shipping: shippingCost,
      total,
    });
    onClearCart();
    setView('confirmed');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            onClick={handleClose}
            className="absolute inset-0 bg-[#1A1A1A]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{x: '100%'}}
            animate={{x: 0}}
            exit={{x: '100%'}}
            transition={{duration: 0.34, ease: [0.16, 1, 0.3, 1]}}
            className="relative w-full max-w-md bg-[#FAF9F7] h-full flex flex-col border-l border-[#E2DDD7] shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-[#E2DDD7] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                {view === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setView('bag')}
                    aria-label="Back to bag"
                    className="p-1 text-[#6E6A65] hover:text-[#1A1A1A] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <h2 className="font-editorial text-[24px] leading-none text-[#1A1A1A]">
                  {view === 'bag'
                    ? 'Your Bag'
                    : view === 'checkout'
                      ? 'Checkout'
                      : 'Order Confirmed'}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close bag"
                className="w-9 h-9 inline-flex items-center justify-center text-[#1A1A1A] hover:text-[#8B1E24] transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            {/* Free Shipping Progress */}
            {view === 'bag' && items.length > 0 && (
              <div className="px-6 py-3.5 bg-[#F0EDE8]/80 border-b border-[#E2DDD7] shrink-0">
                <p className="text-[12px] text-[#1A1A1A] tabular-nums">
                  {remainingForFreeShipping > 0 ? (
                    <>
                      Add <span className="font-semibold">${remainingForFreeShipping}</span> more for complimentary shipping.
                    </>
                  ) : (
                    <span className="text-[#8B1E24] font-medium">
                      Complimentary shipping unlocked.
                    </span>
                  )}
                </p>
                <div className="mt-2 h-1 w-full bg-[#E2DDD7] overflow-hidden">
                  <motion.div
                    className="h-full bg-[#8B1E24]"
                    initial={false}
                    animate={{width: `${freeShippingProgress}%`}}
                    transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                  />
                </div>
              </div>
            )}

            {/* Body */}
            <div className="flex-1 overflow-y-auto editorial-scroll px-6 py-6">
              {view === 'confirmed' && order ? (
                <motion.div
                  initial={{opacity: 0, y: 12}}
                  animate={{opacity: 1, y: 0}}
                  className="space-y-6 py-4"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-[#8B1E24] text-[#FAF9F7]">
                    <Check className="w-6 h-6" strokeWidth={1.75} />
                  </div>

                  <div>
                    <p className="text-[11px] tracking-[0.14em] uppercase text-[#8B1E24] font-medium tabular-nums">
                      Order {order.orderNumber}
                    </p>
                    <h3 className="mt-1.5 font-editorial text-[30px] leading-tight text-[#1A1A1A]">
                      Thank you, {order.shippingName}.
                    </h3>
                    <p className="mt-2 text-[14px] text-[#6E6A65] leading-relaxed">
                      Your order confirmation has been prepared for{' '}
                      <span className="text-[#1A1A1A]">{order.email}</span>. Ships to{' '}
                      <span className="text-[#1A1A1A]">{order.shippingCity}</span>.
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#E2DDD7] space-y-3">
                    <p className="text-[11px] tracking-[0.12em] uppercase text-[#6E6A65]">
                      Order Summary · {order.date}
                    </p>
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-baseline justify-between gap-3 text-[13px]"
                      >
                        <span className="text-[#1A1A1A]">
                          {item.name} ({item.size}) × {item.quantity}
                        </span>
                        <span className="tabular-nums text-[#6E6A65]">
                          ${item.price * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#E2DDD7] space-y-1.5 text-[13px]">
                    <div className="flex justify-between text-[#6E6A65]">
                      <span>Subtotal</span>
                      <span className="tabular-nums">${order.subtotal}</span>
                    </div>
                    <div className="flex justify-between text-[#6E6A65]">
                      <span>Shipping</span>
                      <span className="tabular-nums">
                        {order.shipping === 0 ? 'Complimentary' : `$${order.shipping}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-[15px] font-semibold text-[#1A1A1A] pt-2 border-t border-[#E2DDD7]">
                      <span>Total</span>
                      <span className="tabular-nums">${order.total}</span>
                    </div>
                  </div>

                  <p className="text-[12px] text-[#6E6A65] bg-[#F0EDE8] p-3.5 leading-relaxed">
                    This is a simulated storefront checkout for demonstration purposes. No payment has been processed.
                  </p>
                </motion.div>
              ) : view === 'checkout' ? (
                <form
                  id="simulated-checkout-form"
                  onSubmit={handleCompleteOrder}
                  noValidate
                  className="space-y-5"
                >
                  <p className="text-[13px] text-[#6E6A65] leading-relaxed">
                    Complete your details below for a simulated order confirmation. No card information is collected.
                  </p>

                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="checkout-name"
                        className="block text-[11px] tracking-[0.1em] uppercase text-[#6E6A65] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Clara Vance"
                        className="w-full bg-transparent border border-[#E2DDD7] px-3.5 py-2.5 text-[14px] text-[#1A1A1A] focus:border-[#8B1E24] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-email"
                        className="block text-[11px] tracking-[0.1em] uppercase text-[#6E6A65] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="checkout-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="clara@domain.com"
                        className="w-full bg-transparent border border-[#E2DDD7] px-3.5 py-2.5 text-[14px] text-[#1A1A1A] focus:border-[#8B1E24] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-city"
                        className="block text-[11px] tracking-[0.1em] uppercase text-[#6E6A65] mb-1.5"
                      >
                        Shipping City & Country
                      </label>
                      <input
                        id="checkout-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="New York, USA"
                        className="w-full bg-transparent border border-[#E2DDD7] px-3.5 py-2.5 text-[14px] text-[#1A1A1A] focus:border-[#8B1E24] focus:outline-none"
                      />
                    </div>
                  </div>

                  {formError && (
                    <p className="text-[12px] text-[#8B1E24]" role="alert">
                      {formError}
                    </p>
                  )}

                  <div className="pt-5 border-t border-[#E2DDD7] space-y-2.5">
                    <p className="text-[11px] tracking-[0.12em] uppercase text-[#6E6A65]">
                      Items ({items.reduce((n, i) => n + i.quantity, 0)})
                    </p>
                    {items.map((item) => (
                      <div key={item.id} className="flex justify-between text-[13px] gap-3">
                        <span className="text-[#1A1A1A] truncate">
                          {item.name} · {item.size} × {item.quantity}
                        </span>
                        <span className="tabular-nums text-[#6E6A65] shrink-0">
                          ${item.price * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>
                </form>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p className="font-editorial text-[26px] text-[#1A1A1A]">
                    Your bag is empty.
                  </p>
                  <p className="mt-2 text-[14px] text-[#6E6A65] max-w-xs">
                    Explore the collection or take the three-step scent consultation to find your edition.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 px-6 py-3 bg-[#1A1A1A] text-[#FAF9F7] text-[12px] font-medium tracking-[0.06em] uppercase hover:bg-[#8B1E24] transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#E2DDD7]">
                  {items.map((item) => (
                    <li key={item.id} className="py-5 first:pt-0 flex gap-4">
                      <div className="w-20 h-24 bg-[#F0EDE8] border border-[#E2DDD7] overflow-hidden shrink-0">
                        {item.fragranceId === 'discovery-set' ? (
                          <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center bg-[#1A1A1A] text-[#FAF9F7]">
                            <span className="font-editorial text-[11px] tracking-[0.18em]">
                              8 × 2ml
                            </span>
                            <span className="mt-1 h-px w-6 bg-[#8B1E24]" />
                            <span className="mt-1 text-[8px] tracking-[0.14em] uppercase text-[#FAF9F7]/75">
                              Set
                            </span>
                          </div>
                        ) : (
                          <BottleVisual
                            name={item.name}
                            number=""
                            concentration={item.concentration}
                            image={item.image}
                            bottleStyle={item.bottleStyle}
                            showLabelText={false}
                          />
                        )}
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-editorial text-[20px] leading-tight text-[#1A1A1A] truncate">
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="p-1 text-[#6E6A65] hover:text-[#8B1E24] transition-colors shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="mt-0.5 text-[12px] text-[#6E6A65]">
                            {item.size} · {item.concentration}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#E2DDD7]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#1A1A1A] hover:bg-[#F0EDE8] transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-[12px] font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#1A1A1A] hover:bg-[#F0EDE8] transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-[14px] font-medium text-[#1A1A1A] tabular-nums">
                            ${item.price * item.quantity}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Actions */}
            {view === 'bag' && items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#E2DDD7] bg-[#FAF9F7] space-y-3 shrink-0">
                <div className="space-y-1.5 text-[13px]">
                  <div className="flex justify-between text-[#6E6A65]">
                    <span>Subtotal</span>
                    <span className="tabular-nums text-[#1A1A1A]">${subtotal}</span>
                  </div>
                  <div className="flex justify-between text-[#6E6A65]">
                    <span>Shipping</span>
                    <span className="tabular-nums text-[#1A1A1A]">
                      {shippingCost === 0 ? 'Complimentary' : `$${shippingCost}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-[15px] font-semibold text-[#1A1A1A] pt-2 border-t border-[#E2DDD7]">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">${total}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setView('checkout')}
                  className="w-full bg-[#8B1E24] text-[#FAF9F7] py-3.5 text-[13px] font-medium tracking-[0.05em] uppercase hover:bg-[#6E161B] transition-colors"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}

            {view === 'checkout' && (
              <div className="px-6 py-5 border-t border-[#E2DDD7] bg-[#FAF9F7] space-y-3 shrink-0">
                <div className="flex justify-between text-[15px] font-semibold text-[#1A1A1A]">
                  <span>Total Due</span>
                  <span className="tabular-nums">${total}</span>
                </div>
                <button
                  type="submit"
                  form="simulated-checkout-form"
                  className="w-full bg-[#8B1E24] text-[#FAF9F7] py-3.5 text-[13px] font-medium tracking-[0.05em] uppercase hover:bg-[#6E161B] transition-colors"
                >
                  Place Simulated Order · ${total}
                </button>
              </div>
            )}

            {view === 'confirmed' && (
              <div className="px-6 py-5 border-t border-[#E2DDD7] bg-[#FAF9F7] shrink-0">
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full bg-[#1A1A1A] text-[#FAF9F7] py-3.5 text-[13px] font-medium tracking-[0.05em] uppercase hover:bg-[#8B1E24] transition-colors"
                >
                  Return to Storefront
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
