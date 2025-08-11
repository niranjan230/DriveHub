import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import Header from "@/components/ui/header";
import { Toaster } from "sonner";
import UserSync from "@/components/UserSync";

const inter=Inter({subsets:["latin"]});

export const metadata = {
  title: "cars",
  description: "find your best car",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body
        className={`${inter.className} `}>
        <Header/>
        <UserSync />
        < main className="min-h-screen">
        {children}
        </main>
        <Toaster richColors />
        <footer className="bg-blue-50 py-12">
          
          <div className="container mx-auto px-4 text-center text-gray-600">
            <p>
              made by Niranjan
            </p>
          </div>
        </footer>
      </body>
    </html>
    </ClerkProvider>
  );
}
