'use client';

import DashboardLayout from '@/components/DashboardLayout';
import {
  ActionIcon,
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Divider,
  Group,
  NumberInput,
  Pagination,
  ScrollArea,
  Select,
  SimpleGrid,
  Stack,
  Table,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import {
  IconDownload,
  IconRefresh,
  IconFileTypeCsv,
  IconFileTypeJs,
  IconTrash,
} from '@tabler/icons-react';
import { useMemo, useState } from 'react';

type Channel = 'Traveloka' | 'Google' | 'Facebook' | 'Survey';
type Sentiment = 'Positive' | 'Neutral' | 'Negative';

type FeedbackRow = {
  id: string;
  date: string; // YYYY-MM-DD
  channel: Channel;
  guest: string;
  rating: number; // 1-5
  sentiment: Sentiment;
  text: string;
};

const CHANNELS: Channel[] = ['Traveloka', 'Google', 'Facebook', 'Survey'];

function sentimentColor(s: Sentiment): 'green' | 'yellow' | 'red' {
  if (s === 'Positive') return 'green';
  if (s === 'Neutral') return 'yellow';
  return 'red';
}

function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]) {
  return arr[randInt(0, arr.length - 1)];
}

function toISODate(d: Date) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function dateFromISO(s: string) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

function randomDateBetween(startISO: string, endISO: string) {
  const start = dateFromISO(startISO).getTime();
  const end = dateFromISO(endISO).getTime();
  const t = randInt(start, end);
  return toISODate(new Date(t));
}

function makeGuestName() {
  const first = ['Budi', 'Rina', 'Andi', 'Siti', 'Dewi', 'Sarah', 'John', 'Kevin', 'Nadia', 'Putra', 'Ayu'];
  const last = ['Santoso', 'Pratama', 'Wijaya', 'Setiawan', 'Saputra', 'Jenkins', 'Brown', 'Halim', 'Utami', 'Kurnia'];
  return `${pick(first)} ${pick(last)}`;
}

function makeText(sentiment: Sentiment) {
  const pos = [
    'Pelayanan cepat dan ramah.',
    'Kamar bersih dan nyaman.',
    'Lokasi strategis, mudah dijangkau.',
    'Makanan enak, variasinya banyak.',
    'Harga sesuai dengan fasilitas.',
  ];
  const neu = [
    'Overall oke, tapi masih bisa ditingkatkan.',
    'Kamar bersih, tapi AC kurang dingin.',
    'Lokasi bagus, tapi parkir terbatas.',
    'Makanan cukup, namun pilihan terbatas.',
    'Harga standar, tidak terlalu murah.',
  ];
  const neg = [
    'Check-in lama dan kurang responsif.',
    'Kamar kurang bersih, perlu perhatian.',
    'Makanan kurang sesuai ekspektasi.',
    'Harga terasa mahal untuk fasilitas yang didapat.',
    'Lokasi agak bising saat malam.',
  ];

  return sentiment === 'Positive' ? pick(pos) : sentiment === 'Neutral' ? pick(neu) : pick(neg);
}

function sampleSentiment(posPct: number, neuPct: number): Sentiment {
  const x = randInt(1, 100);
  if (x <= posPct) return 'Positive';
  if (x <= posPct + neuPct) return 'Neutral';
  return 'Negative';
}

function sentimentToRating(s: Sentiment) {
  if (s === 'Positive') return randInt(4, 5);
  if (s === 'Neutral') return randInt(3, 4);
  return randInt(1, 2);
}

function downloadTextFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function toCSV(rows: FeedbackRow[]) {
  const header = ['id', 'date', 'channel', 'guest', 'rating', 'sentiment', 'text'];
  const escape = (v: string | number) => {
    const s = String(v);
    if (s.includes('"') || s.includes(',') || s.includes('\n')) return `"${s.replaceAll('"', '""')}"`;
    return s;
  };
  const lines = [
    header.join(','),
    ...rows.map((r) => [r.id, r.date, r.channel, r.guest, r.rating, r.sentiment, r.text].map(escape).join(',')),
  ];
  return lines.join('\n');
}

export default function GeneratorPage() {
  const today = toISODate(new Date());
  const thirtyDaysAgo = toISODate(new Date(Date.now() - 29 * 24 * 60 * 60 * 1000));

  // settings
  const [count, setCount] = useState<number>(200);
  const [startDate, setStartDate] = useState<string>(thirtyDaysAgo);
  const [endDate, setEndDate] = useState<string>(today);
  const [channelMode, setChannelMode] = useState<'All' | Channel>('All');
  const [posPct, setPosPct] = useState<number>(60);
  const [neuPct, setNeuPct] = useState<number>(25);

  // data
  const [rows, setRows] = useState<FeedbackRow[]>([]);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  // selection
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const negPct = Math.max(0, 100 - posPct - neuPct);

  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));

  const paged = useMemo(() => {
    const start = (page - 1) * pageSize;
    return rows.slice(start, start + pageSize);
  }, [rows, page]);

  const allCheckedOnPage = paged.length > 0 && paged.every((r) => selectedIds.has(r.id));
  const someCheckedOnPage = paged.some((r) => selectedIds.has(r.id)) && !allCheckedOnPage;

  function toggleOne(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAllOnPage(checked: boolean) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      paged.forEach((r) => {
        if (checked) next.add(r.id);
        else next.delete(r.id);
      });
      return next;
    });
  }

  function generate() {
    if (!startDate || !endDate) return;

    const data: FeedbackRow[] = Array.from({ length: count }).map((_, i) => {
      const sentiment = sampleSentiment(posPct, neuPct);
      const channel = channelMode === 'All' ? pick(CHANNELS) : channelMode;
      const rating = sentimentToRating(sentiment);
      const date = randomDateBetween(startDate, endDate);

      const id = `${date.replaceAll('-', '')}-${String(i + 1).padStart(4, '0')}`;

      return {
        id,
        date,
        channel,
        guest: makeGuestName(),
        rating,
        sentiment,
        text: makeText(sentiment),
      };
    });

    data.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

    setRows(data);
    setSelectedIds(new Set());
    setPage(1);
  }

  function exportCSV() {
    const csv = toCSV(rows);
    downloadTextFile('feedback_generated.csv', csv, 'text/csv;charset=utf-8');
  }

  function exportJSON() {
    const json = JSON.stringify(rows, null, 2);
    downloadTextFile('feedback_generated.json', json, 'application/json;charset=utf-8');
  }

  function deleteSelected() {
    if (selectedIds.size === 0) return;
    setRows((prev) => prev.filter((r) => !selectedIds.has(r.id)));
    setSelectedIds(new Set());
    setPage(1);
  }

  function deleteAll() {
    setRows([]);
    setSelectedIds(new Set());
    setPage(1);
  }

  return (
    <DashboardLayout>
      <Stack gap="lg">
        <div>
          <Title order={2}>Data Generator</Title>
          <Text c="dimmed">
            Generate data feedback otomatis untuk uji dashboard, analisis sentimen, dan simulasi ticketing.
          </Text>
        </div>

        {/* Generator Settings */}
        <Card withBorder radius="xl" p="lg">
          <Group justify="space-between" mb="sm">
            <Text fw={800}>Generator Settings</Text>
            {/* Generate button berada di dalam card ini */}
            <Button leftSection={<IconDownload size={16} />} radius="xl" onClick={generate}>
              Generate
            </Button>
          </Group>

          <SimpleGrid cols={{ base: 1, md: 3 }} spacing="md">
            <NumberInput
              label="Jumlah Data"
              value={count}
              onChange={(v) => setCount(Number(v || 0))}
              min={1}
              max={5000}
              clampBehavior="strict"
              description="Disarankan 100–1000 untuk testing UI"
            />

            <TextInput
              label="Start Date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.currentTarget.value)}
            />

            <TextInput
              label="End Date"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.currentTarget.value)}
            />

            <Select
              label="Channel"
              value={channelMode}
              onChange={(v) => setChannelMode((v as any) ?? 'All')}
              data={['All', ...CHANNELS]}
              description="All = random channel"
            />

            <NumberInput
              label="Positive (%)"
              value={posPct}
              onChange={(v) => setPosPct(Math.min(100, Math.max(0, Number(v || 0))))}
              min={0}
              max={100}
              description="Proporsi sentimen positif"
            />

            <NumberInput
              label="Neutral (%)"
              value={neuPct}
              onChange={(v) => setNeuPct(Math.min(100, Math.max(0, Number(v || 0))))}
              min={0}
              max={100}
              description={`Negative otomatis = ${negPct}%`}
            />
          </SimpleGrid>

          <Divider my="md" />

          <Text c="dimmed" size="sm">
            Negative otomatis: <b>{negPct}%</b>. Pastikan Positive + Neutral ≤ 100.
          </Text>
        </Card>

        {/* Generated Data */}
        <Card withBorder radius="xl" p="lg">
          <Group justify="space-between" mb="sm">
            {/* kiri atas: Hapus Semua + Hapus Dipilih (muncul saat ada selection) */}
            <Group>
              <Button
                color="red"
                leftSection={<IconTrash size={16} />}
                radius="xl"
                disabled={rows.length === 0}
                onClick={deleteAll}
              >
                Hapus Semua
              </Button>

              {selectedIds.size > 0 && (
                <Button
                  variant="default"
                  color="red"
                  leftSection={<IconTrash size={16} />}
                  radius="xl"
                  onClick={deleteSelected}
                >
                  Hapus Dipilih ({selectedIds.size})
                </Button>
              )}
            </Group>

            {/* kanan atas: Refresh, Export CSV, Export JSON */}
            <Group>
              <ActionIcon
                variant="default"
                size="lg"
                radius="xl"
                onClick={generate}
                title="Refresh / Generate ulang"
              >
                <IconRefresh size={18} />
              </ActionIcon>

              <Button
                variant="default"
                leftSection={<IconFileTypeCsv size={16} />}
                radius="xl"
                disabled={rows.length === 0}
                onClick={exportCSV}
              >
                Export CSV
              </Button>

              <Button
                variant="default"
                leftSection={<IconFileTypeJs size={16} />}
                radius="xl"
                disabled={rows.length === 0}
                onClick={exportJSON}
              >
                Export JSON
              </Button>
            </Group>
          </Group>

          <Group justify="space-between" mb="sm">
            <Text fw={800}>Generated Data</Text>
            <Badge variant="light">{rows.length} records</Badge>
          </Group>

          {selectedIds.size > 0 && (
            <Alert color="blue" radius="lg" mb="sm" title="Selection">
              <Text size="sm">
                {selectedIds.size} data dipilih. Klik <b>Hapus Dipilih</b> untuk menghapus.
              </Text>
            </Alert>
          )}

          <ScrollArea>
            <Table
              withTableBorder
              striped
              highlightOnHover
              verticalSpacing="sm"
              data={{
                head: [
                  <Checkbox
                    key="checkall"
                    checked={allCheckedOnPage}
                    indeterminate={someCheckedOnPage}
                    onChange={(e) => toggleAllOnPage(e.currentTarget.checked)}
                    aria-label="Select all rows on page"
                  />,
                  'Date',
                  'Channel',
                  'Guest',
                  'Rating',
                  'Sentiment',
                  'Text',
                ],
                body: paged.map((r) => [
                  <Checkbox
                    key={`cb-${r.id}`}
                    checked={selectedIds.has(r.id)}
                    onChange={() => toggleOne(r.id)}
                    aria-label={`Select row ${r.id}`}
                  />,
                  r.date,
                  r.channel,
                  <Text key={`guest-${r.id}`} fw={600}>
                    {r.guest}
                  </Text>,
                  r.rating,
                  <Badge
                    key={`sent-${r.id}`}
                    variant="light"
                    color={sentimentColor(r.sentiment)}
                    radius="xl"
                  >
                    {r.sentiment}
                  </Badge>,
                  <Text key={`txt-${r.id}`} size="sm" lineClamp={2} style={{ maxWidth: 560 }}>
                    {r.text}
                  </Text>,
                ]),
              }}
            />
          </ScrollArea>

          <Group justify="space-between" mt="md">
            <Text c="dimmed" size="sm">
              Page {page} of {totalPages}
            </Text>
            <Pagination value={page} onChange={setPage} total={totalPages} radius="xl" />
          </Group>
        </Card>
      </Stack>
    </DashboardLayout>
  );
}
