import '@mantine/core/styles.css';
import '@mantine/charts/styles.css';
import './globals.css';
import { MantineProvider, createTheme } from '@mantine/core';

const theme = createTheme({
  defaultRadius: 'lg',
  primaryColor: 'blue',
  fontFamily:
    'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <MantineProvider theme={theme} defaultColorScheme="light">
          {children}
        </MantineProvider>
      </body>
    </html>
  );
}
