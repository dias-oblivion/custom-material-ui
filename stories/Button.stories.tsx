import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../src/components/Button'

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['contained', 'outlined', 'text'],
      description: 'The variant to use',
    },
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'error', 'info', 'warning'],
      description: 'The color of the component',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'The size of the component',
    },
    pulse: {
      control: 'boolean',
      description: 'Adiciona animação de pulso',
    },
    rounded: {
      control: 'boolean',
      description: 'Botão totalmente arredondado',
    },
    disabled: {
      control: 'boolean',
      description: 'Se true, o botão será desabilitado',
    },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    variant: 'contained',
    color: 'primary',
    children: 'Primary Button',
  },
}

export const Secondary: Story = {
  args: {
    variant: 'contained',
    color: 'secondary',
    children: 'Secondary Button',
  },
}

export const Outlined: Story = {
  args: {
    variant: 'outlined',
    color: 'primary',
    children: 'Outlined Button',
  },
}

export const Text: Story = {
  args: {
    variant: 'text',
    color: 'primary',
    children: 'Text Button',
  },
}

export const Pulse: Story = {
  args: {
    variant: 'contained',
    color: 'primary',
    pulse: true,
    children: 'Pulsing Button',
  },
}

export const Rounded: Story = {
  args: {
    variant: 'contained',
    color: 'primary',
    rounded: true,
    children: 'Rounded Button',
  },
}

export const PulseRounded: Story = {
  args: {
    variant: 'contained',
    color: 'primary',
    pulse: true,
    rounded: true,
    children: 'Pulse + Rounded',
  },
}

export const Small: Story = {
  args: {
    variant: 'contained',
    color: 'primary',
    size: 'small',
    children: 'Small Button',
  },
}

export const Large: Story = {
  args: {
    variant: 'contained',
    color: 'primary',
    size: 'large',
    children: 'Large Button',
  },
}

export const Disabled: Story = {
  args: {
    variant: 'contained',
    color: 'primary',
    disabled: true,
    children: 'Disabled Button',
  },
}

export const Success: Story = {
  args: {
    variant: 'contained',
    color: 'success',
    children: 'Success Button',
  },
}

export const Error: Story = {
  args: {
    variant: 'contained',
    color: 'error',
    children: 'Error Button',
  },
}

export const Warning: Story = {
  args: {
    variant: 'contained',
    color: 'warning',
    children: 'Warning Button',
  },
}

export const Info: Story = {
  args: {
    variant: 'contained',
    color: 'info',
    children: 'Info Button',
  },
}
