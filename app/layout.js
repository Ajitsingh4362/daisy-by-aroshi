import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
export const metadata = { title: 'Daisy by Aarohi | Affordable Luxury Jewellery', description: 'Premium anti-tarnish jewellery ecommerce store' };
export default function RootLayout({ children }) { return <html lang="en"><body><Header />{children}<Footer /><WhatsAppFloat /></body></html>; }
