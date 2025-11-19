import './globals.css';

export const metadata = {
  title: 'Deep Dive Blog',
  description: 'Explore insights, tutorials, and deep dives into web development and technology.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
