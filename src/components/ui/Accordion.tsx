import { useState } from 'react';

interface AccordionItem {
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
}

export default function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div
          key={index}
          className="rounded-lg overflow-hidden transition-all"
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid',
            borderColor: openIndex === index ? '#0F224A' : '#C5C6D0',
          }}
        >
          <button
            onClick={() => toggle(index)}
            className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left transition-colors hover:bg-opacity-5 hover:bg-black"
          >
            <span
              className="font-semibold text-body-lg"
              style={{ color: openIndex === index ? '#0F224A' : '#1B1B1E' }}
            >
              {item.title}
            </span>
            <span
              className="material-symbols-outlined text-2xl transition-transform"
              style={{
                color: openIndex === index ? '#0F224A' : '#45464E',
                transform: openIndex === index ? 'rotate(180deg)' : 'rotate(0deg)',
              }}
            >
              expand_more
            </span>
          </button>
          {openIndex === index && (
            <div
              className="px-6 py-4 text-body-md"
              style={{ color: '#45464E', borderTop: '1px solid #EFEDF1' }}
            >
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
