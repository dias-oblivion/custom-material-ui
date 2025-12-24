import React from 'react'
import { TextField as MuiTextField, TextFieldProps as MuiTextFieldProps } from '@mui/material'
import { styled } from '@mui/material/styles'
import { tokens } from '../../theme/tokens'

export interface CustomTextFieldProps extends Omit<MuiTextFieldProps, 'variant'> {
  pulse?: boolean
  rounded?: boolean
  variant?: 'outlined' | 'filled' | 'standard'
}

const StyledTextField = styled(MuiTextField, {
  shouldForwardProp: (prop) => prop !== 'pulse' && prop !== 'rounded',
})<CustomTextFieldProps>(({ pulse, rounded }) => ({
  '& .MuiOutlinedInput-root': {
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
      boxShadow: tokens.shadows.sm,
    },

    '&.Mui-focused': {
      transform: 'translateY(-2px)',
      boxShadow: tokens.shadows.md,
    },
  },

  '& .MuiFilledInput-root': {
    borderRadius: rounded ? tokens.borderRadius.full : undefined,
    transition: `all ${tokens.transitions.duration.standard}ms`,

    ...(pulse && {
      animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      '@keyframes pulse': {
        '0%, 100%': { opacity: 1 },
        '50%': { opacity: 0.8 },
      },
    }),
  },
}))

export const TextField = React.forwardRef<HTMLDivElement, CustomTextFieldProps>(
  (props, ref) => {
    const { pulse = false, rounded = false, variant = 'outlined', ...otherProps } = props
    return (
      <StyledTextField
        ref={ref}
        pulse={pulse}
        rounded={rounded}
        variant={variant}
        {...otherProps}
      />
    )
  }
)

TextField.displayName = 'TextField'
