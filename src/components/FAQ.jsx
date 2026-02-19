import { useState } from 'react';

export default function FAQ({ items, dark = true }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <div
          key={i}
          className={`rounded-xl overflow-hidden transition-all duration-300 ${
            dark ? 'bg-white/5 border border-white/10' : 'bg-white border border-[var(--color-espresso)]/10'
          }`}
        >
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className={`w-full flex items-center justify-between p-5 text-left transition-colors ${
              dark ? 'text-white hover:text-[var(--color-gold)]' : 'text-[var(--color-espresso)] hover:text-[var(--color-gold)]'
            }`}
            aria-expanded={openIndex === i}
          >
            <span className="font-display text-lg font-semibold pr-4">{item.question}</span>
            <span className={`text-2xl transition-transform duration-300 flex-shrink-0 ${openIndex === i ? 'rotate-45' : ''}`}>
              +
            </span>
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ${
              openIndex === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <p className={`px-5 pb-5 leading-relaxed ${dark ? 'text-white/70' : 'text-[var(--color-smoke)]'}`}>
              {item.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
