import { useEffect, useState } from 'react';
import { PackageCheck, RotateCcw, UserCheck, X } from 'lucide-react';
import { formatINR, type SavedOrder } from '../utils/cartRules';

export interface UserProfile {
  name: string;
  phone: string;
}

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile | null;
  onSignIn: (profile: UserProfile) => void;
  onSignOut: () => void;
  orders: SavedOrder[];
  onReorder: (order: SavedOrder) => void;
}

export function AccountModal({
  isOpen,
  onClose,
  user,
  onSignIn,
  onSignOut,
  orders,
  onReorder,
}: AccountModalProps) {
  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'orders' | 'profile'>(
    orders.length > 0 || user ? 'orders' : 'profile'
  );

  useEffect(() => {
    if (isOpen) {
      setActiveTab(orders.length > 0 ? 'orders' : 'profile');
      setError('');
    }
  }, [isOpen, orders.length]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (digits.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    onSignIn({ name: name.trim(), phone: digits });
    setActiveTab('orders');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-[480px] w-full max-h-[85vh] flex flex-col shadow-2xl border border-[#EAEAEA] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#EFEFEF] flex items-center justify-between">
          <div>
            <span className="font-display text-[20px] font-extrabold tracking-tight">
              <span className="text-[#FF6B2C]">zipp</span>
              <span className="text-[#0D8A4E]">it</span>
            </span>
            <h2 id="account-modal-title" className="text-[13px] font-medium text-[#666666]">
              {user ? `Signed in as ${user.name}` : 'Sign in or view your orders'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close account dialog"
            className="w-8 h-8 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#333333] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Clean Segmented Tabs */}
        <div className="px-6 pt-4">
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#F3F4F6] rounded-xl">
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`h-9 rounded-lg text-[13px] font-bold transition-colors cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-white text-[#1C1C1C] shadow-xs'
                  : 'text-[#555555] hover:text-[#1C1C1C]'
              }`}
            >
              My Orders ({orders.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className={`h-9 rounded-lg text-[13px] font-bold transition-colors cursor-pointer ${
                activeTab === 'profile'
                  ? 'bg-white text-[#1C1C1C] shadow-xs'
                  : 'text-[#555555] hover:text-[#1C1C1C]'
              }`}
            >
              {user ? 'Profile' : 'Login'}
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {activeTab === 'profile' ? (
            user ? (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F8FAF9] border border-[#E5EAE7] flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-[#0D8A4E] text-white flex items-center justify-center shrink-0">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display text-[15px] font-bold text-[#1C1C1C]">
                      {user.name}
                    </div>
                    <div className="text-[13px] text-[#555555] tabular-nums">
                      +91 {user.phone}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSignOut();
                    setName('');
                    setPhone('');
                  }}
                  className="w-full h-10 rounded-xl border border-[#DC2626]/30 text-[#DC2626] hover:bg-[#FEF2F2] text-[13.5px] font-bold transition-colors cursor-pointer"
                >
                  Log out
                </button>
              </div>
            ) : (
              <form onSubmit={handleLoginSubmit} noValidate className="space-y-3.5">
                <p className="text-[13.5px] text-[#555555]">
                  Save your name and mobile number for faster 1-tap checkout on Zippit.
                </p>
                <div>
                  <label htmlFor="login-name" className="block text-[12.5px] font-semibold text-[#333333] mb-1">
                    Your Name
                  </label>
                  <input
                    id="login-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full h-11 px-3.5 rounded-xl border border-[#DCDCDC] text-[14px] focus:border-[#0D8A4E] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="login-phone" className="block text-[12.5px] font-semibold text-[#333333] mb-1">
                    Mobile Number
                  </label>
                  <div className="flex items-center border border-[#DCDCDC] rounded-xl overflow-hidden focus-within:border-[#0D8A4E]">
                    <span className="px-3 text-[14px] font-bold text-[#555555] bg-[#F8F8F8] h-11 flex items-center border-r border-[#EAEAEA]">
                      +91
                    </span>
                    <input
                      id="login-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="flex-1 h-11 px-3 text-[14px] focus:outline-none tabular-nums"
                    />
                  </div>
                </div>
                {error && <p className="text-[12.5px] text-[#DC2626]">{error}</p>}
                <button
                  type="submit"
                  className="w-full h-11 rounded-xl bg-[#0D8A4E] hover:bg-[#0A7240] text-white font-display text-[14px] font-bold transition-colors cursor-pointer"
                >
                  Continue
                </button>
              </form>
            )
          ) : orders.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-14 h-14 rounded-2xl bg-[#F3F4F6] text-[#666666] flex items-center justify-center mx-auto mb-3">
                <PackageCheck className="w-7 h-7" />
              </div>
              <p className="font-display text-[16px] font-bold text-[#1C1C1C]">
                No orders placed yet
              </p>
              <p className="text-[13px] text-[#666666] mt-1">
                Once you place an order, you can track and reorder items here.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="rounded-xl border border-[#EAEAEA] p-4 space-y-2.5 bg-[#FAFAFA]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="font-display text-[14px] font-extrabold text-[#1C1C1C] tabular-nums">
                        Order #{order.id}
                      </div>
                      <div className="text-[12px] text-[#666666]">
                        {order.createdAt} · {order.status}
                      </div>
                    </div>
                    <div className="font-display text-[15px] font-extrabold text-[#1C1C1C] tabular-nums">
                      {formatINR(order.grandTotal)}
                    </div>
                  </div>
                  <div className="text-[12.5px] text-[#4B5563]">
                    {order.items.map((item) => `${item.quantity}× ${item.name}`).join(', ')}
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[12px] text-[#666666] truncate max-w-[230px]">
                      {order.addressLine}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onReorder(order);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#0D8A4E] hover:text-[#086337] cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reorder
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
