import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert } from '../src/components/Alert'
import { AlertTitle } from '@mui/material'
import React from 'react'

const meta = {
  title: 'Components/Alert',
  component: Alert,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    severity: {
      control: 'select',
      options: ['error', 'warning', 'info', 'success'],
      description: 'A severidade do alerta',
    },
    variant: {
      control: 'select',
      options: ['filled', 'outlined', 'standard'],
      description: 'A variante do alerta',
    },
    pulse: {
      control: 'boolean',
      description: 'Adiciona animação de pulso',
    },
    bordered: {
      control: 'boolean',
      description: 'Adiciona borda destacada',
    },
  },
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Success: Story = {
  args: {
    severity: 'success',
    children: 'Operação realizada com sucesso!',
  },
}

export const Error: Story = {
  args: {
    severity: 'error',
    children: 'Ocorreu um erro ao processar sua solicitação.',
  },
}

export const Warning: Story = {
  args: {
    severity: 'warning',
    children: 'Atenção: Esta ação não pode ser desfeita.',
  },
}

export const Info: Story = {
  args: {
    severity: 'info',
    children: 'Informação importante sobre o sistema.',
  },
}

export const Filled: Story = {
  args: {
    severity: 'success',
    variant: 'filled',
    children: 'Alert no estilo filled',
  },
}

export const Outlined: Story = {
  args: {
    severity: 'info',
    variant: 'outlined',
    children: 'Alert no estilo outlined',
  },
}

export const WithTitle: Story = {
  args: {
    severity: 'error',
    children: (
      <>
        <AlertTitle>Erro de Validação</AlertTitle>
        Por favor, verifique os campos obrigatórios e tente novamente.
      </>
    ),
  },
}

export const Pulse: Story = {
  args: {
    severity: 'warning',
    pulse: true,
    children: 'Alerta importante com animação de pulso',
  },
}

export const Bordered: Story = {
  args: {
    severity: 'success',
    bordered: true,
    children: 'Alerta com borda destacada',
  },
}

export const PulseBordered: Story = {
  args: {
    severity: 'error',
    pulse: true,
    bordered: true,
    children: (
      <>
        <AlertTitle>Atenção!</AlertTitle>
        Alerta crítico com pulso e borda
      </>
    ),
  },
}

export const SuccessWithTitle: Story = {
  args: {
    severity: 'success',
    bordered: true,
    children: (
      <>
        <AlertTitle>Upload Completo</AlertTitle>
        Seus arquivos foram enviados com sucesso!
      </>
    ),
  },
}

export const WarningFilled: Story = {
  args: {
    severity: 'warning',
    variant: 'filled',
    pulse: true,
    children: (
      <>
        <AlertTitle>Aviso Importante</AlertTitle>
        Sua sessão irá expirar em 5 minutos
      </>
    ),
  },
}

export const InfoOutlined: Story = {
  args: {
    severity: 'info',
    variant: 'outlined',
    bordered: true,
    children: (
      <>
        <AlertTitle>Nova Atualização Disponível</AlertTitle>
        Versão 0.1.1 já está disponível para uso
      </>
    ),
  },
}
