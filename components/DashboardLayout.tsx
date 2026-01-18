'use client';

import {
  AppShell,
  Avatar,
  Box,
  Burger,
  Divider,
  Group,
  Menu,
  NavLink,
  Stack,
  Text,
  Title,
  UnstyledButton,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import {
  IconLayoutDashboard,
  IconStar,
  IconTicket,
  IconSettings,
  IconLogout,
  IconDatabase,
} from '@tabler/icons-react';
import { useRouter, usePathname } from 'next/navigation';
import { clearAuthCookie } from '@/lib/auth';

type NavItem = {
  label: string;
  href: string;
  icon: React.ReactNode;
};

function isMatch(pathname: string, href: string) {
  // exact match
  if (pathname === href) return true;
  // sub-route match (contoh: /dashboard/generator/xxx harus tetap active di generator)
  return pathname.startsWith(href + '/');
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [opened, { toggle, close }] = useDisclosure(false);
  const router = useRouter();
  const pathname = usePathname();

  function handleLogout() {
    clearAuthCookie();
    router.push('/login');
  }

  const navItems: NavItem[] = [
    { label: 'Dashboard', href: '/dashboard', icon: <IconLayoutDashboard size={18} /> },
    { label: 'Reviews', href: '/dashboard/reviews', icon: <IconStar size={18} /> },
    { label: 'Investigation Ticket', href: '/dashboard/tickets', icon: <IconTicket size={18} /> },
    { label: 'Data Generator', href: '/dashboard/generator', icon: <IconDatabase size={18} /> },
  ];

  // ✅ Longest prefix match: hanya 1 yang active
  const activeHref =
    navItems
      .filter((i) => isMatch(pathname, i.href))
      .sort((a, b) => b.href.length - a.href.length)[0]?.href ?? '';

  const settingsHref = '/dashboard/settings';
  const isSettingsActive = isMatch(pathname, settingsHref);

  return (
    <AppShell
      header={{ height: 72 }}
      navbar={{
        width: 280,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
      padding="xl"
      styles={{
        header: {
          background: 'rgba(255,255,255,0.92)',
          borderBottom: '1px solid rgba(15,23,42,0.08)',
        },
        navbar: {
          background: 'rgba(255,255,255,0.92)',
          borderRight: '1px solid rgba(15,23,42,0.08)',
        },
      }}
    >
      {/* Header */}
      <AppShell.Header>
        <Group h="100%" px="lg" justify="space-between">
          <Group gap="sm">
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />

            <Group gap="sm">
              <Box
                w={38}
                h={38}
                style={{
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #228be6, #12b886)',
                  display: 'grid',
                  placeItems: 'center',
                  color: 'white',
                  fontWeight: 900,
                }}
              >
                ✦
              </Box>
              <div style={{ lineHeight: 1.1 }}>
                <Title order={4}>OmniGuest AI</Title>
                <Text size="xs" c="dimmed">
                  Management Console
                </Text>
              </div>
            </Group>
          </Group>

          {/* User menu */}
          <Menu shadow="md" width={220} position="bottom-end">
            <Menu.Target>
              <UnstyledButton>
                <Group gap="sm">
                  <Avatar radius="xl" size={34}>
                    A
                  </Avatar>
                  <div style={{ lineHeight: 1 }}>
                    <Text fw={700} size="sm">
                      Admin
                    </Text>
                    <Text size="xs" c="dimmed">
                      admin@demo.com
                    </Text>
                  </div>
                </Group>
              </UnstyledButton>
            </Menu.Target>

            <Menu.Dropdown>
              <Menu.Item leftSection={<IconSettings size={16} />}>Settings</Menu.Item>
              <Divider />
              <Menu.Item
                color="red"
                leftSection={<IconLogout size={16} />}
                onClick={handleLogout}
              >
                Logout
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>
      </AppShell.Header>

      {/* Navbar */}
      <AppShell.Navbar p="lg">
        <Stack gap={6}>
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              label={item.label}
              leftSection={item.icon}
              active={item.href === activeHref} // ✅ hanya 1 yang active
              variant="filled"
              onClick={() => {
                router.push(item.href);
                close();
              }}
              styles={{ root: { borderRadius: 12 } }}
            />
          ))}

          <Divider my="md" />

          <NavLink
            label="Settings"
            leftSection={<IconSettings size={18} />}
            active={isSettingsActive}
            onClick={() => {
              router.push(settingsHref);
              close();
            }}
            styles={{ root: { borderRadius: 12 } }}
          />
        </Stack>
      </AppShell.Navbar>

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}
