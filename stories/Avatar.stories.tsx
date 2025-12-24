import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from '../src/components/Avatar'
import { Stack } from '@mui/material'
import React from 'react'

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    pulse: {
      control: 'boolean',
      description: 'Adiciona animação de pulso',
    },
    bordered: {
      control: 'boolean',
      description: 'Adiciona borda ao avatar',
    },
    borderColor: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'error', 'warning', 'info'],
      description: 'Cor da borda (quando bordered=true)',
    },
    badge: {
      control: 'boolean',
      description: 'Adiciona badge de status',
    },
    badgeColor: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'error', 'warning', 'info', 'default'],
      description: 'Cor do badge (quando badge=true)',
    },
  },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const Letter: Story = {
  args: {
    children: 'U',
    alt: 'User',
  },
}

export const WithImage: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=1',
    alt: 'User Avatar',
  },
}

export const Bordered: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=2',
    alt: 'User Avatar',
    bordered: true,
  },
}

export const BorderedPrimary: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=3',
    alt: 'User Avatar',
    bordered: true,
    borderColor: 'primary',
  },
}

export const BorderedSuccess: Story = {
  args: {
    children: 'A',
    bordered: true,
    borderColor: 'success',
    sx: { bgcolor: 'success.light' },
  },
}

export const BorderedError: Story = {
  args: {
    children: 'E',
    bordered: true,
    borderColor: 'error',
    sx: { bgcolor: 'error.light' },
  },
}

export const WithBadge: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=4',
    alt: 'User Avatar',
    badge: true,
  },
}

export const BadgeSuccess: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=5',
    alt: 'Online User',
    badge: true,
    badgeColor: 'success',
  },
}

export const BadgeError: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=6',
    alt: 'Busy User',
    badge: true,
    badgeColor: 'error',
  },
}

export const Pulse: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=7',
    alt: 'Active User',
    pulse: true,
  },
}

export const BorderedWithBadge: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=8',
    alt: 'User Avatar',
    bordered: true,
    borderColor: 'primary',
    badge: true,
    badgeColor: 'success',
  },
}

export const PulseBorderedWithBadge: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=9',
    alt: 'Premium User',
    pulse: true,
    bordered: true,
    borderColor: 'warning',
    badge: true,
    badgeColor: 'warning',
  },
}

export const Sizes: Story = {
  render: () => (
    <Stack direction="row" spacing={2}>
      <Avatar sx={{ width: 24, height: 24 }}>XS</Avatar>
      <Avatar sx={{ width: 32, height: 32 }}>S</Avatar>
      <Avatar>M</Avatar>
      <Avatar sx={{ width: 56, height: 56 }}>L</Avatar>
      <Avatar sx={{ width: 72, height: 72 }}>XL</Avatar>
    </Stack>
  ),
}

export const Colors: Story = {
  render: () => (
    <Stack direction="row" spacing={2}>
      <Avatar sx={{ bgcolor: 'primary.main' }}>P</Avatar>
      <Avatar sx={{ bgcolor: 'secondary.main' }}>S</Avatar>
      <Avatar sx={{ bgcolor: 'success.main' }}>Su</Avatar>
      <Avatar sx={{ bgcolor: 'error.main' }}>E</Avatar>
      <Avatar sx={{ bgcolor: 'warning.main' }}>W</Avatar>
      <Avatar sx={{ bgcolor: 'info.main' }}>I</Avatar>
    </Stack>
  ),
}

export const BorderedCollection: Story = {
  render: () => (
    <Stack direction="row" spacing={2}>
      <Avatar bordered borderColor="primary" src="https://i.pravatar.cc/150?img=10" />
      <Avatar bordered borderColor="secondary" src="https://i.pravatar.cc/150?img=11" />
      <Avatar bordered borderColor="success" src="https://i.pravatar.cc/150?img=12" />
      <Avatar bordered borderColor="error" src="https://i.pravatar.cc/150?img=13" />
      <Avatar bordered borderColor="warning" src="https://i.pravatar.cc/150?img=14" />
    </Stack>
  ),
}
