import React, { useState } from 'react';
import {
  Button,
  Input,
  Card,
  Badge,
  ThemeToggle,
} from '../src';

export function App() {
  const [name, setName] = useState('');
  const [error, setError] = useState<string>();

  return (
    <div style={{ maxWidth: 720, margin: '2rem auto', padding: '0 1rem' }}>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 'var(--space-6)',
        }}
      >
        <h1 style={{ margin: 0 }}>UI Kit Playground</h1>
        <ThemeToggle />
      </header>

      <Card padding="lg" style={{ marginBottom: 'var(--space-6)' }}>
        <h2 style={{ marginTop: 0 }}>Button</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button loading>Loading</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--space-3)',
            marginTop: 'var(--space-4)',
          }}
        >
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </Card>

      <Card padding="lg" style={{ marginBottom: 'var(--space-6)' }}>
        <h2 style={{ marginTop: 0 }}>Input</h2>
        <Input
          label="Имя"
          placeholder="Введите имя"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError(e.target.value ? undefined : 'Обязательное поле');
          }}
          error={error}
          helperText="Можно оставить пустым для демо"
          fullWidth
        />
      </Card>

      <Card padding="lg">
        <h2 style={{ marginTop: 0 }}>Badge</h2>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <Badge>Neutral</Badge>
          <Badge variant="primary">Primary</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="danger">Danger</Badge>
        </div>
      </Card>
    </div>
  );
}