'use client';

import {
  Anchor,
  Button,
  Card,
  Checkbox,
  Container,
  Divider,
  Group,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconLock, IconMail } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { loginDummy, setAuthCookie } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const form = useForm({
    initialValues: {
      email: '',
      password: '',
      rememberMe: true,
    },
    validate: {
      email: (v) => (/^\S+@\S+$/.test(v) ? null : 'Format email tidak valid'),
      password: (v) => (v.length >= 6 ? null : 'Password minimal 6 karakter'),
    },
  });

  async function onSubmit(values: typeof form.values) {
    setLoading(true);
    setServerError('');

    const res = await loginDummy(values);
    if (!res.ok) {
      setServerError(res.message);
      setLoading(false);
      return;
    }

    setAuthCookie(res.token, values.rememberMe);
    router.push('/dashboard');
    setLoading(false);
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background:
          'radial-gradient(1200px circle at top left, rgba(34,139,230,0.18), transparent 55%), radial-gradient(1200px circle at bottom right, rgba(18,184,134,0.18), transparent 55%)',
        display: 'grid',
        placeItems: 'center',
        padding: 16,
      }}
    >
      <Container size={420} w="100%">
        <Stack gap="md">
          <Stack gap={6}>
            <Title order={2} style={{ lineHeight: 1.1 }}>
              Guest Feedback Dashboard
            </Title>
            <Text c="dimmed" size="sm">
              Login untuk memantau sentimen dan performa aspek.
            </Text>
          </Stack>

          <Card withBorder radius="lg" p="lg" shadow="sm">
            <form onSubmit={form.onSubmit(onSubmit)}>
              <Stack gap="sm">
                <TextInput
                  label="Email"
                  placeholder="admin@demo.com"
                  leftSection={<IconMail size={16} />}
                  {...form.getInputProps('email')}
                />

                <PasswordInput
                  label="Password"
                  placeholder="admin123"
                  leftSection={<IconLock size={16} />}
                  {...form.getInputProps('password')}
                />

                <Group justify="space-between" mt={4}>
                  <Checkbox
                    label="Ingat saya"
                    {...form.getInputProps('rememberMe', { type: 'checkbox' })}
                  />
                  <Anchor size="sm" href="#" onClick={(e) => e.preventDefault()}>
                    Lupa password?
                  </Anchor>
                </Group>

                {serverError && (
                  <Text c="red" size="sm">
                    {serverError} (Coba: admin@demo.com / admin123)
                  </Text>
                )}

                <Button type="submit" fullWidth loading={loading} radius="md" mt="xs">
                  Masuk
                </Button>

                <Divider my="xs" label="Info" labelPosition="center" />
                <Text c="dimmed" size="sm">
                  Demo akun: <b>admin@demo.com</b> — password: <b>admin123</b>
                </Text>
              </Stack>
            </form>
          </Card>
        </Stack>
      </Container>
    </div>
  );
}
