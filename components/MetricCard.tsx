import { Badge, Card, Group, Text } from '@mantine/core';

export function MetricCard({
  icon,
  title,
  value,
  delta,
  deltaColor,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  delta: string;
  deltaColor: 'green' | 'red' | 'blue' | 'gray';
}) {
  return (
    <Card
      withBorder
      radius="xl"
      p="lg"
      style={{
        background: 'rgba(255,255,255,0.72)',
        borderColor: 'rgba(15,23,42,0.08)',
        boxShadow: '0 10px 30px rgba(15,23,42,0.06)',
      }}
    >
      <Group justify="space-between" align="start">
        <Group gap="sm">
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              display: 'grid',
              placeItems: 'center',
              background: 'linear-gradient(135deg, rgba(34,139,230,0.12), rgba(18,184,134,0.10))',
              border: '1px solid rgba(15,23,42,0.08)',
            }}
          >
            {icon}
          </div>
          <div>
            <Text size="sm" c="dimmed">
              {title}
            </Text>
            <Text fw={900} fz={30} style={{ letterSpacing: -0.4 }}>
              {value}
            </Text>
          </div>
        </Group>

        <Badge color={deltaColor} variant="light" size="lg">
          {delta}
        </Badge>
      </Group>
    </Card>
  );
}
