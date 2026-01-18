'use client';

import { Badge, Card, Group, Text } from '@mantine/core';

export type KpiTone = 'blue' | 'yellow' | 'teal' | 'red';

const tone: Record<KpiTone, { badge: string; iconBg: string; iconBorder: string }> = {
  blue: { badge: 'blue', iconBg: 'rgba(34,139,230,0.10)', iconBorder: 'rgba(34,139,230,0.16)' },
  yellow: { badge: 'yellow', iconBg: 'rgba(252,196,25,0.12)', iconBorder: 'rgba(252,196,25,0.18)' },
  teal: { badge: 'teal', iconBg: 'rgba(18,184,134,0.10)', iconBorder: 'rgba(18,184,134,0.16)' },
  red: { badge: 'red', iconBg: 'rgba(250,82,82,0.10)', iconBorder: 'rgba(250,82,82,0.16)' },
};

export function KpiCard({
  title,
  value,
  delta,
  tone: t,
  icon,
}: {
  title: string;
  value: string;
  delta: string;
  tone: KpiTone;
  icon: React.ReactNode;
}) {
  const isNegative = delta.trim().startsWith('-');

  return (
    <Card
      withBorder
      radius="xl"
      p="lg"
      styles={{
        root: {
          background: 'white',
          borderColor: 'rgba(15,23,42,0.08)',
          boxShadow: '0 8px 22px rgba(15,23,42,0.06)',
          transition: 'transform 150ms ease, box-shadow 150ms ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 12px 26px rgba(15,23,42,0.08)',
          },
        },
      }}
    >
      <Group justify="space-between" align="start">
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 14,
            display: 'grid',
            placeItems: 'center',
            background: tone[t].iconBg,
            border: `1px solid ${tone[t].iconBorder}`,
          }}
        >
          {icon}
        </div>

        <Badge
          radius="xl"
          variant="light"
          color={isNegative ? 'red' : 'green'}
          styles={{ root: { fontWeight: 700 } }}
        >
          {delta}
        </Badge>
      </Group>

      <Text
        mt="md"
        size="xs"
        c="dimmed"
        tt="uppercase"
        fw={700}
        style={{ letterSpacing: 0.8 }}
      >
        {title}
      </Text>

      <Group justify="space-between" align="end" mt={6}>
        <Text fw={900} fz={30} style={{ letterSpacing: -0.6, lineHeight: 1.1 }}>
          {value}
        </Text>

        <Badge variant="dot" color={tone[t].badge} radius="xl">
          Active
        </Badge>
      </Group>
    </Card>
  );
}
