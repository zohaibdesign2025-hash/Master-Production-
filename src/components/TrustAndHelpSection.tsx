import { Headphones, Phone, ShieldCheck, Truck, Wallet, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import type { DesignOption } from './MobileHeader';

interface TrustAndHelpSectionProps {
  variant: DesignOption;
  onContactAction: (method: 'WhatsApp' | 'Call') => void;
}

const INFO_CARDS = [
  {
    id: 'safe-payment',
    label: 'Safe Payment',
    icon: Wallet,
  },
  {
    id: 'one-year-warranty',
    label: 'One year Warranty From Masterproductions.',
    icon: ShieldCheck,
  },
  {
    id: 'gcc-delivery',
    label: 'We deliver to Saudi Arabia, Kuwait, Oman.',
    icon: Truck,
  },
  {
    id: 'chat-support',
    label: 'Support over Chat',
    icon: Headphones,
  },
];

export function TrustAndHelpSection({ variant, onContactAction }: TrustAndHelpSectionProps) {
  const isOpt3 = variant === 'option3';
  const isOpt4 = variant === 'option4';

  return (
    <div className="space-y-4 px-4">
      <section aria-label="Store Benefits" className="grid grid-cols-2 gap-3">
        {INFO_CARDS.map((card, idx) => {
          const Icon = card.icon;
          if (isOpt3) {
            const isHighlighted = idx === 0;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.36, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className={`bg-white rounded-[20px] px-3 py-4 flex flex-col items-center text-center gap-2.5 shadow-[0_2px_14px_rgba(13,14,18,0.04)] ${
                  isHighlighted
                    ? 'border-[1.5px] border-[#DC1E2D]'
                    : 'border border-black/[0.04]'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center ${
                    isHighlighted
                      ? 'bg-[#DC1E2D]/10 text-[#DC1E2D]'
                      : 'bg-[#F3F4F6] text-[#0D0E12]'
                  }`}
                >
                  <Icon className="w-[20px] h-[20px]" strokeWidth={1.85} />
                </div>
                <p className="text-[12.5px] font-semibold text-[#0D0E12] leading-[1.3]">
                  {card.label}
                </p>
              </motion.div>
            );
          }

          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.36, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className={`p-4 flex flex-col items-start gap-2.5 rounded-[18px] ${
                isOpt4
                  ? 'bg-[#F3F4F6]'
                  : 'bg-[#F6F6F7] border border-black/[0.05]'
              }`}
            >
              <Icon className="w-5 h-5 text-[#DC1E2D]" strokeWidth={1.8} />
              <p className="text-[13px] font-semibold text-[#0D0E12] leading-[1.35]">
                {card.label}
              </p>
            </motion.div>
          );
        })}
      </section>

      <motion.section
        aria-label="Need any help"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`bg-[#0D0E12] p-5 ${
          isOpt3 ? 'rounded-[24px]' : isOpt4 ? 'rounded-[20px]' : 'rounded-[22px]'
        }`}
      >
        <h2 className="text-[20px] font-bold text-white tracking-[-0.02em] mb-3.5">
          Need any help?
        </h2>

        <div className="grid grid-cols-2 gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => onContactAction('WhatsApp')}
            className="h-11 rounded-full bg-[#DC1E2D] hover:bg-[#C11624] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-[17px] h-[17px]" strokeWidth={2} />
            <span>WhatsApp</span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => onContactAction('Call')}
            className="h-11 rounded-full bg-transparent hover:bg-white/[0.08] border border-white/25 text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <Phone className="w-[16px] h-[16px]" strokeWidth={2} />
            <span>Call</span>
          </motion.button>
        </div>
      </motion.section>
    </div>
  );
}
