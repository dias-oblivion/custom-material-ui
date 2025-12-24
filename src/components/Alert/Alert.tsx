import React from 'react'
import { Alert as MuiAlert, AlertProps as MuiAlertProps } from '@mui/material'
import { styled } from '@mui/material/styles'
import { tokens } from '../../theme/tokens'

export interface CustomAlertProps extends MuiAlertProps {
  pulse?: boolean
  bordered?: boolean
}

const StyledAlert = styled(MuiAlert, {
  shouldForwardProp: (prop) => prop !== 'pulse' && prop !== 'bordered',
})<CustomAlertProps>(({ pulse, bordered, severity = 'info' }) => ({
  transition: `all ${tokens.transitions.duration.standard}ms`,
  border: bordered ? `2px solid` : undefined,
  borderColor: bordered
    ? severity === 'error'
      ? tokens.colors.error.main
      : severity === 'warning'
      ? tokens.colors.warning.main
      : severity === 'success'
      ? tokens.colors.success.main
      : tokens.colors.info.main
    : undefined,

  ...(pulse && {
    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
    '@keyframes pulse': {
      '0%, 100%': { opacity: 1 },
      '50%': { opacity: 0.85 },
    },
  }),

  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: tokens.shadows.md,
  },
}))

export const Alert = React.forwardRef<HTMLDivElement, CustomAlertProps>(
  (props, ref) => {
    const { pulse = false, bordered = false, ...otherProps } = props
    return <StyledAlert ref={ref} pulse={pulse} bordered={bordered} {...otherProps} />
  }
)

Alert.displayName = 'Alert'
