import './globals.css'
import { Inter } from 'next/font/google'
import { NavBar } from "@/Components/NavBar/NavBar";
import { Footer } from "@/Components/Footer/Footer";
import { ThemeContextProvider } from '@/context/ThemeContext';
import { ThemeProvider } from '@/Providers/ThemeProvider';
import AuthProviders from '@/Providers/AuthProviders';

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Blog App',
  description: 'The best blog app!',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProviders>
          <ThemeContextProvider>
          <ThemeProvider>
            <div className="container">
              <div className="wrapper">
                <NavBar />
                  {children}
                <Footer />
              </div>
            </div>
          </ThemeProvider>
          </ThemeContextProvider>
        </AuthProviders>
      </body>
    </html>
  )
}
