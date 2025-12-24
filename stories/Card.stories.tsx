import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card } from '../src/components/Card'
import { CardContent, CardActions, Typography, Button as MuiButton } from '@mui/material'
import React from 'react'

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    pulse: {
      control: 'boolean',
      description: 'Adiciona animação de pulso',
    },
    hoverable: {
      control: 'boolean',
      description: 'Adiciona efeito hover com elevação',
    },
    bordered: {
      control: 'boolean',
      description: 'Adiciona borda ao card',
    },
    elevation: {
      control: 'number',
      description: 'Elevação (sombra) do card',
      defaultValue: 1,
    },
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    children: (
      <CardContent>
        <Typography variant="h5" component="div">
          Card Simples
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Este é um card básico sem props customizadas
        </Typography>
      </CardContent>
    ),
  },
}

export const Hoverable: Story = {
  args: {
    hoverable: true,
    children: (
      <CardContent>
        <Typography variant="h5" component="div">
          Card Interativo
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Passe o mouse sobre este card para ver o efeito de elevação
        </Typography>
      </CardContent>
    ),
  },
}

export const Pulse: Story = {
  args: {
    pulse: true,
    children: (
      <CardContent>
        <Typography variant="h5" component="div">
          Card com Pulso
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Este card possui animação de pulso
        </Typography>
      </CardContent>
    ),
  },
}

export const Bordered: Story = {
  args: {
    bordered: true,
    children: (
      <CardContent>
        <Typography variant="h5" component="div">
          Card com Borda
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Card com borda visível
        </Typography>
      </CardContent>
    ),
  },
}

export const WithActions: Story = {
  args: {
    hoverable: true,
    children: (
      <>
        <CardContent>
          <Typography variant="h5" component="div">
            Card Completo
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Card com conteúdo e ações
          </Typography>
        </CardContent>
        <CardActions>
          <MuiButton size="small">Cancelar</MuiButton>
          <MuiButton size="small" variant="contained">
            Confirmar
          </MuiButton>
        </CardActions>
      </>
    ),
  },
}

export const HoverableWithBorder: Story = {
  args: {
    hoverable: true,
    bordered: true,
    children: (
      <CardContent>
        <Typography variant="h5" component="div">
          Hover + Borda
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Combinando props customizadas
        </Typography>
      </CardContent>
    ),
  },
}

export const FullExample: Story = {
  args: {
    hoverable: true,
    bordered: true,
    elevation: 3,
    sx: { minWidth: 275 },
    children: (
      <>
        <CardContent>
          <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
            Notificação
          </Typography>
          <Typography variant="h5" component="div">
            Novo Recurso!
          </Typography>
          <Typography sx={{ mb: 1.5 }} color="text.secondary">
            Versão 0.1.1
          </Typography>
          <Typography variant="body2">
            Agora você pode usar cards customizados com props adicionais como pulse, hoverable e
            bordered.
          </Typography>
        </CardContent>
        <CardActions>
          <MuiButton size="small">Saiba mais</MuiButton>
        </CardActions>
      </>
    ),
  },
}
