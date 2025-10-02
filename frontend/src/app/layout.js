import '../styles/globals.css';

export const metadata = {
  title: 'Idea Board',
  description: 'Share and upvote ideas',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
