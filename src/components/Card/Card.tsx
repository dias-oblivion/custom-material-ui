import React from 'react'
import { Card as MuiCard, CardProps as MuiCardProps } from '@mui/material'
import { styled } from '@mui/material/styles'
import { tokens } from '../../theme/tokens'

export interface CustomCardProps extends MuiCardProps {
  pulse?: boolean
  hoverable?: boolean
  bordered?: boolean
}

const StyledCard = styled(MuiCard, {
  shouldForwardProp: (prop) => prop !== 'pulse' && prop !== 'hoverable' && prop !== 'bordered',
})<CustomCardProps>(({ pulse, hoverable, bordered }) => ({
  transition: `all ${tokens.transitions.duration.standard}ms ${tokens.transitions.easing.easeInOut}`,
  border: bordered ? `1px solid ${tokens.colors.grey[300]}` : undefined,

  ...(pulse && {
    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
    '@keyframes pulse': {
      '0%, 100%': { opacity: 1 },
      '50%': { opacity: 0.9 },
    },
  }),

  ...(hoverable && {
    cursor: 'pointer',
    '&:hover': {
      transform: 'translateY(-8px)',
      boxShadow: tokens.shadows.xl,
    },
    '&:active': {
      transform: 'translateY(-4px)',
      boxShadow: tokens.shadows.lg,
    },
  }),
}))

export const Card = React.forwardRef<HTMLDivElement, CustomCardProps>(
  (props, ref) => {
    const { children, pulse = false, hoverable = false, bordered = false, ...otherProps } = props
    return (
      <StyledCard ref={ref} pulse={pulse} hoverable={hoverable} bordered={bordered} {...otherProps}>
        {children}
      </StyledCard>
    )
  }
)

Card.displayName = 'Card'
