import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextField } from '../src/components/TextField'

const meta = {
  title: 'Components/TextField',
  component: TextField,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['outlined', 'filled', 'standard'],
      description: 'The variant to use',
    },
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'error', 'info', 'warning'],
      description: 'The color of the component',
    },
    size: {
      control: 'select',
      options: ['small', 'medium'],
      description: 'The size of the component',
    },
    pulse: {
      control: 'boolean',
      description: 'Adiciona animação de pulso',
    },
    rounded: {
      control: 'boolean',
      description: 'Input totalmente arredondado',
    },
    disabled: {
      control: 'boolean',
      description: 'Se true, o input será desabilitado',
    },
    error: {
      control: 'boolean',
      description: 'Se true, o input será marcado como erro',
    },
    required: {
      control: 'boolean',
      description: 'Se true, o input será obrigatório',
    },
  },
} satisfies Meta<typeof TextField>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    label: 'Email',
    placeholder: 'Digite seu email',
    variant: 'outlined',
    color: 'primary',
  },
}

export const Filled: Story = {
  args: {
    label: 'Nome',
    placeholder: 'Digite seu nome',
    variant: 'filled',
    color: 'primary',
  },
}

export const Standard: Story = {
  args: {
    label: 'Telefone',
    placeholder: '(00) 00000-0000',
    variant: 'standard',
    color: 'primary',
  },
}

export const Pulse: Story = {
  args: {
    label: 'Campo com Pulso',
    placeholder: 'Observe a animação',
    variant: 'outlined',
    pulse: true,
  },
}

export const Rounded: Story = {
  args: {
    label: 'Campo Arredondado',
    placeholder: 'Bordas arredondadas',
    variant: 'outlined',
    rounded: true,
  },
}

export const PulseRounded: Story = {
  args: {
    label: 'Pulso + Arredondado',
    placeholder: 'Combinando props',
    variant: 'outlined',
    pulse: true,
    rounded: true,
  },
}

export const WithError: Story = {
  args: {
    label: 'Email',
    placeholder: 'Digite seu email',
    variant: 'outlined',
    error: true,
    helperText: 'Email inválido',
  },
}

export const Required: Story = {
  args: {
    label: 'Campo Obrigatório',
    placeholder: 'Este campo é obrigatório',
    variant: 'outlined',
    required: true,
  },
}

export const Disabled: Story = {
  args: {
    label: 'Campo Desabilitado',
    placeholder: 'Campo desabilitado',
    variant: 'outlined',
    disabled: true,
    value: 'Valor desabilitado',
  },
}

export const Multiline: Story = {
  args: {
    label: 'Mensagem',
    placeholder: 'Digite sua mensagem',
    variant: 'outlined',
    multiline: true,
    rows: 4,
  },
}

export const Success: Story = {
  args: {
    label: 'Validado com Sucesso',
    placeholder: 'Campo válido',
    variant: 'outlined',
    color: 'success',
    helperText: 'Campo preenchido corretamente!',
  },
}

export const Small: Story = {
  args: {
    label: 'Campo Pequeno',
    placeholder: 'Tamanho pequeno',
    variant: 'outlined',
    size: 'small',
  },
}
