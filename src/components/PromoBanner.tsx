import React, { useState } from 'react';
import { Tag, Sparkles, Truck, Check, X } from 'lucide-react';

interface PromoBannerProps {
  onApplyPromo?: (code: string) => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = ({ onApplyPromo }) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    if (onApplyPromo) onApplyPromo(code);
    setTimeout(() => setCopiedCode(null), 3000);
  };

  return (
    <div className="bg-stone-900 text-stone-200 text-xs py-2 px-4 border-b border-stone-800 transition-all">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        {/* Left item */}
        <div className="flex items-center gap-2 font-medium">
          <span className="flex items-center gap-1 text-amber-400 font-semibold uppercase tracking-wider text-[11px] bg-amber-950/80 px-2 py-0.5 rounded border border-amber-800/60">
            <Sparkles className="w-3 h-3 text-amber-400" /> Limited Deal
          </span>
          <span className="hidden sm:inline">Spring Literary Festival:</span>
          <span>
            Use code <strong className="text-amber-300 tracking-wide font-mono font-bold">READ20</strong> for 20% off all orders over $25!
          </span>
          <button
            onClick={() => handleCopy('READ20')}
            className="ml-1 text-[11px] bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white px-2 py-0.5 rounded border border-stone-700 transition inline-flex items-center gap-1 cursor-pointer"
            title="Click to copy code"
          >
            {copiedCode === 'READ20' ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" /> Copied & Applied!
              </>
            ) : (
              <>
                <Tag className="w-3 h-3" /> Copy Code
              </>
            )}
          </button>
        </div>

        {/* Right item */}
        <div className="flex items-center gap-4 text-stone-400">
          <div className="hidden md:flex items-center gap-1.5 text-stone-300">
            <Truck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Free Express Courier on orders $35+</span>
          </div>
          <button
            onClick={() => setDismissed(true)}
            className="hover:text-stone-200 p-0.5 transition cursor-pointer"
            aria-label="Dismiss banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
