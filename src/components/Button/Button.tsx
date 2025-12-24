import React from 'react'
import { Button as MuiButton, ButtonProps as MuiButtonProps } from '@mui/material'
import { styled } from '@mui/material/styles'
import { tokens } from '../../theme/tokens'

export interface CustomButtonProps extends MuiButtonProps {
  pulse?: boolean
  rounded?: boolean
}

const StyledButton = styled(MuiButton, {
  shouldForwardProp: (prop) => prop !== 'pulse' && prop !== 'rounded',
})<CustomButtonProps>(({ pulse, rounded }) => ({
  borderRadius: rounded ? tokens.borderRadius.full : undefined,
  transition: `all ${tokens.transitions.duration.standard}ms`,

  ...(pulse && {
    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
    '@keyframes pulse': {
      '0%, 100%': { opacity: 1 },
      '50%': { opacity: 0.8 },
    },
  }),

  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: tokens.shadows.md,
  },

  '&:active': {
    transform: 'translateY(0)',
  },
}))

export const Button = React.forwardRef<HTMLButtonElement, CustomButtonProps>(
  (props, ref) => {
    const { children, pulse = false, rounded = false, ...otherProps } = props
    return (
      <StyledButton ref={ref} pulse={pulse} rounded={rounded} {...otherProps}>
        {children}
      </StyledButton>
    )
  }
)

Button.displayName = 'Button'
