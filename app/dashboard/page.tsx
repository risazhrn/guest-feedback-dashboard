import DashboardLayout from '@/components/DashboardLayout';
import { KpiCard } from '@/components/KpiCard';
import {
  Badge,
  Button,
  Card,
  Group,
  Progress,
  SimpleGrid,
  Stack,
  Table,
  Text,
  Title,
} from '@mantine/core';
import {
  IconCalendar,
  IconDownload,
  IconMessageCircle,
  IconStar,
  IconMoodSmile,
  IconTicket,
} from '@tabler/icons-react';
import { LineChart, DonutChart } from '@mantine/charts';


type Sentiment = 'Positive' | 'Neutral' | 'Negative';

const KPI = [
  {
    title: 'TOTAL REVIEWS',
    value: '1,248',
    delta: '+12%',
    tone: 'blue' as const,
    icon: <IconMessageCircle size={18} />,
  },
  {
    title: 'AVERAGE RATING',
    value: '4.2',
    delta: '+0.1',
    tone: 'yellow' as const,
    icon: <IconStar size={18} />,
  },
  {
    title: 'SENTIMENT SCORE',
    value: '88%',
    delta: '+5%',
    tone: 'teal' as const,
    icon: <IconMoodSmile size={18} />,
  },
  {
    title: 'ACTIVE TICKETS',
    value: '14',
    delta: '-2',
    tone: 'red' as const,
    icon: <IconTicket size={18} />,
  },
];

const aspectData = [
  { name: 'Service (Pelayanan)', value: 92, color: 'teal' as const },
  { name: 'Room (Kamar)', value: 85, color: 'blue' as const },
  { name: 'Food & Beverage', value: 78, color: 'yellow' as const },
  { name: 'Price', value: 74, color: 'orange' as const },
  { name: 'Location', value: 88, color: 'indigo' as const },
];

const recentRows: Array<{
  id: string;
  source: string;
  guest: string;
  comment: string;
  sentiment: Sentiment;
}> = [
  {
    id: 'r1',
    source: 'Traveloka',
    guest: 'Budi Santoso',
    comment: 'Kamar bersih, tapi AC kurang dingin…',
    sentiment: 'Neutral',
  },
  {
    id: 'r2',
    source: 'Google',
    guest: 'Sarah Jenkins',
    comment: 'Absolutely loved the service…',
    sentiment: 'Positive',
  },
  {
    id: 'r3',
    source: 'Facebook',
    guest: 'Andi Pratama',
    comment: 'Check-in lama, staf kurang responsif…',
    sentiment: 'Negative',
  },
];

const sentimentTrendData = [
  { date: 'Nov 01', positive: 40, neutral: 35, negative: 25 },
  { date: 'Nov 05', positive: 45, neutral: 30, negative: 25 },
  { date: 'Nov 10', positive: 55, neutral: 28, negative: 17 },
  { date: 'Nov 15', positive: 60, neutral: 25, negative: 15 },
  { date: 'Nov 20', positive: 50, neutral: 30, negative: 20 },
  { date: 'Nov 25', positive: 70, neutral: 20, negative: 10 },
  { date: 'Nov 30', positive: 62, neutral: 25, negative: 13 },
];

const sourceData = [
  { name: 'Traveloka', value: 35, color: 'blue.6' },
  { name: 'Google', value: 25, color: 'teal.6' },
  { name: 'Facebook', value: 20, color: 'yellow.6' },
  { name: 'Survey', value: 20, color: 'red.6' },
];

const sourceLegendColor: Record<string, string> = {
  Traveloka: '#228be6',
  Google: '#12b886',
  Facebook: '#fcc419',
  Survey: '#fa5252',
};


function sentimentColor(s: Sentiment): 'green' | 'yellow' | 'red' {
  if (s === 'Positive') return 'green';
  if (s === 'Neutral') return 'yellow';
  return 'red';
}

function GlassCard({
  children,
  span2,
}: {
  children: React.ReactNode;
  span2?: boolean;
}) {
  return (
    <Card
      withBorder
      radius="xl"
      p="lg"
      shadow="sm"
      style={{
        background: 'rgba(255,255,255,0.78)',
        borderColor: 'rgba(15,23,42,0.08)',
        boxShadow: '0 14px 40px rgba(15,23,42,0.08)',
        gridColumn: span2 ? '1 / span 2' : undefined,
      }}
    >
      {children}
    </Card>
  );
}

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <Stack gap="lg">
        {/* Header */}
        <Group justify="space-between" align="start">
          <div>
            <Title order={1} style={{ letterSpacing: -0.4 }}>
              Executive Overview
            </Title>
            <Text c="dimmed">
              Real-time insights on guest sentiment and feedback performance.
            </Text>
          </div>

          <Group>
            <Button variant="default" leftSection={<IconCalendar size={16} />} radius="xl">
              Last 30 Days
            </Button>
            <Button leftSection={<IconDownload size={16} />} radius="xl">
              Export Report
            </Button>
          </Group>
        </Group>

        {/* KPI */}
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }}>
          {KPI.map((k) => (
            <KpiCard
              key={k.title}
              title={k.title}
              value={k.value}
              delta={k.delta}
              tone={k.tone}
              icon={k.icon}
            />
          ))}
        </SimpleGrid>

        {/* Middle panels */}
        <SimpleGrid cols={{ base: 1, lg: 3 }}>
          <GlassCard span2>
            <Group justify="space-between" mb="xs">
              <div>
                <Text fw={800} fz="lg">
                  Sentiment Trend
                </Text>
                <Text c="dimmed" size="sm">
                  Daily average score across all channels
                </Text>
              </div>
              <Group gap="xs">
                <Badge radius="xl" variant="filled">
                  Overall
                </Badge>
                <Badge radius="xl" variant="light" color="gray">
                  Target
                </Badge>
              </Group>
            </Group>

            <LineChart
                h={320}
                data={sentimentTrendData}
                dataKey="date"
                curveType="monotone"
                withDots
                strokeWidth={3}
                tooltipAnimationDuration={200}
                series={[
                    {
                    name: 'positive',
                    label: 'Positive',
                    color: 'green.6',
                    },
                    {
                    name: 'neutral',
                    label: 'Neutral',
                    color: 'yellow.6',
                    },
                    {
                    name: 'negative',
                    label: 'Negative',
                    color: 'red.6',
                    },
                ]}
                />

          </GlassCard>

          <GlassCard>
            <Text fw={800} fz="lg">
              Source Distribution
            </Text>
            <Text c="dimmed" size="sm">
              Volume share by channel
            </Text>

            <div
                style={{
                    position: 'relative',
                    height: 240,
                    display: 'grid',
                    placeItems: 'center',
                    marginTop: 14,
                }}
                >
                <DonutChart
                    h={240}
                    data={sourceData}
                    thickness={22}
                    paddingAngle={2}
                    withLabelsLine={false}
                    withLabels={false}
                    tooltipDataSource="segment"
                />

                <div
                    style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'grid',
                    placeItems: 'center',
                    pointerEvents: 'none',
                    textAlign: 'center',
                    }}
                >
                    <div>
                    <Text c="dimmed" size="xs" tt="uppercase" style={{ letterSpacing: 0.6 }}>
                        Total
                    </Text>
                    <Text fw={900} fz={28} style={{ lineHeight: 1.1 }}>
                        1.2k
                    </Text>
                    </div>
                </div>
            </div>

            <SimpleGrid cols={2} mt="md" spacing="xs" verticalSpacing="xs">
                {sourceData.map((s) => (
                    <Group key={s.name} gap={8} wrap="nowrap">
                    <div
                        style={{
                        width: 10,
                        height: 10,
                        borderRadius: 999,
                        background: sourceLegendColor[s.name],
                        flex: '0 0 auto',
                        }}
                    />
                    <Text size="sm" style={{ lineHeight: 1.2 }}>
                        <Text span fw={600}>
                        {s.name}
                        </Text>{' '}
                        <Text span c="dimmed">
                        ({s.value}%)
                        </Text>
                    </Text>
                    </Group>
                ))}
                </SimpleGrid>


          </GlassCard>
        </SimpleGrid>

        {/* Bottom panels */}
        <SimpleGrid cols={{ base: 1, lg: 2 }}>
          <GlassCard>
            <Text fw={800} fz="lg">
              Aspect Analysis
            </Text>
            <Text c="dimmed" size="sm">
              Performance across 5 key categories
            </Text>

            <Stack mt="md" gap="md">
              {aspectData.map((a) => (
                <div key={a.name}>
                  <Group justify="space-between" mb={6}>
                    <Text fw={600} size="sm">
                      {a.name}
                    </Text>
                    <Text c="dimmed" size="sm">
                      {a.value}%
                    </Text>
                  </Group>
                  <Progress value={a.value} radius="xl" color={a.color} />
                </div>
              ))}
            </Stack>
          </GlassCard>

          <GlassCard>
            <Group justify="space-between" mb="xs">
              <div>
                <Text fw={800} fz="lg">
                  Recent Feedback
                </Text>
                <Text c="dimmed" size="sm">
                  Latest reviews requiring attention
                </Text>
              </div>
              <Button variant="subtle" radius="xl">
                View All
              </Button>
            </Group>

            {/* Mantine v8 Table (NO Table.Thead) + key FIX */}
            <Table
              withTableBorder
              striped
              highlightOnHover
              verticalSpacing="sm"
              mt="md"
              data={{
                head: ['Source', 'Guest', 'Sentiment'],
                body: recentRows.map((r) => [
                  r.source,
                  <div key={`guest-${r.id}`}>
                    <Text fw={700}>{r.guest}</Text>
                    <Text size="xs" c="dimmed">
                      “{r.comment}”
                    </Text>
                  </div>,
                  <Badge
                    key={`sent-${r.id}`}
                    variant="light"
                    color={sentimentColor(r.sentiment)}
                    radius="xl"
                  >
                    {r.sentiment.toUpperCase()}
                  </Badge>,
                ]),
              }}
            />
          </GlassCard>
        </SimpleGrid>
      </Stack>
    </DashboardLayout>
  );
}
