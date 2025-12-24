import React from 'react'
import { Avatar as MuiAvatar, AvatarProps as MuiAvatarProps, Badge } from '@mui/material'
import { styled } from '@mui/material/styles'
import { tokens } from '../../theme/tokens'

export interface CustomAvatarProps extends MuiAvatarProps {
  pulse?: boolean
  bordered?: boolean
  borderColor?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info'
  badge?: boolean
  badgeColor?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info' | 'default'
}

const StyledAvatar = styled(MuiAvatar, {
  shouldForwardProp: (prop) =>
    prop !== 'pulse' && prop !== 'bordered' && prop !== 'borderColor',
})<Pick<CustomAvatarProps, 'pulse' | 'bordered' | 'borderColor'>>(
  ({ pulse, bordered, borderColor = 'primary' }) => ({
    transition: `all ${tokens.transitions.duration.standard}ms`,
    border: bordered ? `3px solid` : undefined,
    borderColor: bordered
      ? borderColor === 'primary'
        ? tokens.colors.primary.main
        : borderColor === 'secondary'
        ? tokens.colors.secondary.main
        : borderColor === 'success'
        ? tokens.colors.success.main
        : borderColor === 'error'
        ? tokens.colors.error.main
        : borderColor === 'warning'
        ? tokens.colors.warning.main
        : tokens.colors.info.main
      : undefined,

    ...(pulse && {
      animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      '@keyframes pulse': {
        '0%, 100%': { opacity: 1, transform: 'scale(1)' },
        '50%': { opacity: 0.9, transform: 'scale(1.05)' },
      },
    }),

    '&:hover': {
      transform: 'scale(1.1)',
      boxShadow: tokens.shadows.md,
    },
  })
)

export const Avatar = React.forwardRef<HTMLDivElement, CustomAvatarProps>(
  (props, ref) => {
    const {
      children,
      pulse = false,
      bordered = false,
      borderColor = 'primary',
      badge = false,
      badgeColor = 'primary',
      ...otherProps
    } = props

    const avatar = (
      <StyledAvatar
        ref={ref}
        pulse={pulse}
        bordered={bordered}
        borderColor={borderColor}
        {...otherProps}
      >
        {children}
      </StyledAvatar>
    )

    if (badge) {
      return (
        <Badge
          overlap="circular"
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          variant="dot"
          color={badgeColor}
        >
          {avatar}
        </Badge>
      )
    }

    return avatar
  }
)

Avatar.displayName = 'Avatar'
