import './globals.css';
import ClientWrapper from './components/ClientWrapper';

export const metadata = {
  title: 'E-Commerce Store',
  description: 'Modern e-commerce store built with Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ClientWrapper>
          {children}
        </ClientWrapper>
      </body>
    </html>
  );
}
