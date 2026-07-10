'use client';
import { motion } from 'motion/react';

type AvatarState = 'idle' | 'thinking' | 'speaking';

interface AvatarProps {
  state?: AvatarState;
  size?: number;
  showLabel?: boolean;
}

/**
 * Artha — The AI Wealth Advisor Avatar
 * Abstract geometric face: teal circle, minimal features, warm but professional.
 * Three states: idle (breathing), thinking (pulsing), speaking (waveform).
 * No photorealistic face per blueprint Section 10.13/15.
 */
export default function AvatarWidget({ state = 'idle', size = 120, showLabel = false }: AvatarProps) {
  const s = size;
  const cx = s / 2;
  const cy = s / 2;
  const r = s * 0.38;

  return (
    <div className="avatar-widget" style={{ width: s, height: showLabel ? s + 30 : s }}>
      <motion.svg
        width={s} height={s} viewBox={`0 0 ${s} ${s}`}
        animate={state === 'idle' ? { scale: [1, 1.03, 1] } : state === 'thinking' ? { scale: [1, 1.05, 1] } : {}}
        transition={state === 'idle'
          ? { duration: 3, repeat: Infinity, ease: 'easeInOut' }
          : state === 'thinking'
            ? { duration: 1.2, repeat: Infinity, ease: 'easeInOut' }
            : {}
        }
      >
        {/* Outer glow ring */}
        <motion.circle
          cx={cx} cy={cy} r={r + 8} fill="none"
          stroke="rgba(13,148,136,0.2)" strokeWidth={2}
          animate={state === 'thinking'
            ? { r: [r + 8, r + 16, r + 8], opacity: [0.3, 0.6, 0.3] }
            : state === 'speaking'
              ? { r: [r + 8, r + 12, r + 8], opacity: [0.4, 0.7, 0.4] }
              : { opacity: 0.2 }
          }
          transition={{ duration: state === 'thinking' ? 1 : 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Secondary glow ring (thinking only) */}
        {state === 'thinking' && (
          <motion.circle
            cx={cx} cy={cy} r={r + 18} fill="none"
            stroke="rgba(13,148,136,0.1)" strokeWidth={1.5}
            animate={{ r: [r + 18, r + 26, r + 18], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          />
        )}

        {/* Main face circle */}
        <defs>
          <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0D9488" />
            <stop offset="100%" stopColor="#096058" />
          </linearGradient>
          <radialGradient id="avatarShine" cx="35%" cy="35%" r="50%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={r} fill="url(#avatarGrad)" />
        <circle cx={cx} cy={cy} r={r} fill="url(#avatarShine)" />

        {/* Eyes */}
        <motion.circle
          cx={cx - r * 0.25} cy={cy - r * 0.1} r={r * 0.07} fill="white"
          animate={state === 'thinking' ? { opacity: [1, 0.4, 1] } : {}}
          transition={{ duration: 1.2, repeat: Infinity }}
        />
        <motion.circle
          cx={cx + r * 0.25} cy={cy - r * 0.1} r={r * 0.07} fill="white"
          animate={state === 'thinking' ? { opacity: [1, 0.4, 1] } : {}}
          transition={{ duration: 1.2, repeat: Infinity, delay: 0.1 }}
        />

        {/* Mouth / Speaking indicator */}
        {state === 'speaking' ? (
          /* Waveform bars for speaking */
          <>
            {[0, 1, 2, 3, 4].map(i => (
              <motion.rect
                key={i}
                x={cx - r * 0.25 + i * r * 0.12}
                y={cy + r * 0.2}
                width={r * 0.06}
                rx={r * 0.03}
                fill="white"
                animate={{ height: [r * 0.06, r * 0.18, r * 0.06] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1, ease: 'easeInOut' }}
              />
            ))}
          </>
        ) : (
          /* Smile curve for idle/thinking */
          <motion.path
            d={`M ${cx - r * 0.2} ${cy + r * 0.2} Q ${cx} ${cy + r * 0.35} ${cx + r * 0.2} ${cy + r * 0.2}`}
            fill="none" stroke="white" strokeWidth={r * 0.05} strokeLinecap="round"
            animate={state === 'thinking' ? { opacity: [1, 0.5, 1] } : {}}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
        )}

        {/* Sparkle indicator for AI */}
        <motion.g
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        >
          <circle cx={cx + r * 0.7} cy={cy - r * 0.7} r={r * 0.05} fill="rgba(255,255,255,0.6)" />
          <circle cx={cx - r * 0.8} cy={cy + r * 0.5} r={r * 0.03} fill="rgba(255,255,255,0.4)" />
        </motion.g>
      </motion.svg>

      {showLabel && (
        <div className="avatar-label">
          <span className="avatar-name">Artha</span>
          <span className="avatar-role">AI Wealth Advisor</span>
        </div>
      )}
    </div>
  );
}

/**
 * Small floating avatar button for non-chat screens.
 */
export function FloatingAvatar() {
  return (
    <motion.div
      className="floating-avatar"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 300, damping: 25 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <AvatarWidget state="idle" size={48} />
      <span className="floating-avatar-pulse" />
    </motion.div>
  );
}
