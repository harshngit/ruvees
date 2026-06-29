import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface GradientButtonProps {
  children: ReactNode
  onClick?: () => void
  className?: string
  variant?: 'primary' | 'white'
  icon?: ReactNode
  rounded?: 'lg' | 'full'
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}

export function GradientButton({
  children,
  onClick,
  className = '',
  variant = 'primary',
  icon,
  rounded = 'lg',
  disabled = false,
  type = 'button',
}: GradientButtonProps) {
  const baseClasses = `inline-flex items-center gap-2 px-6 py-3 rounded-${rounded} font-semibold text-sm transition-all duration-200 cursor-pointer`

  const variantClasses =
    variant === 'primary'
      ? 'gradient-bg text-white hover:brightness-110'
      : 'bg-white text-rv-blue hover:shadow-lg'

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      whileHover={disabled ? { scale: 1 } : { scale: 1.02 }}
      whileTap={disabled ? { scale: 1 } : { scale: 0.98 }}
      disabled={disabled}
    >
      {children}
      {icon}
    </motion.button>
  )
}
