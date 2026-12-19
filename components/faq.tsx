'use client';

import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items: FAQItem[];
  title?: string;
}

export function FAQ({ items, title = "Questions fréquentes" }: FAQProps) {
  return (
    <section className="py-16">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-outfit font-bold text-center text-neutral-900 mb-12">
            {title}
          </h2>
          
          <div className="space-y-4">
            {items.map(item => (
              <details key={item.question} className="group border border-neutral-200 rounded-xl bg-white"
                onToggle={event => {
                  (window as any).gtag?.('event', 'faq_toggle', {
                    event_category: 'engagement', event_label: item.question, value: Number(event.currentTarget.open)
                  })
                }}>
                <summary className="px-6 py-4 flex items-center justify-between cursor-pointer hover:bg-neutral-50 rounded-xl">
                  <span className="font-medium text-neutral-900 pr-4">{item.question}</span>
                  <ChevronDown aria-hidden="true" className="w-5 h-5 text-neutral-500 flex-shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-6 pb-4 text-neutral-700 leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}