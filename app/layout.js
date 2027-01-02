import "./globals.css";
import { Figtree } from "next/font/google";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import OfferPopup from "@/components/ui/OfferPopup";
import { showCprClasses } from "@/data/site";

const figtree = Figtree({ subsets: ["latin"], style: ["normal", "italic"] });

export const metadata = {
  title: {
    default: "Ability Care Services | Home Health Care in Clermont, FL",
    template: "%s | Ability Care Services",
  },
  description: "ACHC accredited and Medicare certified home health agency offering home health, companionship and home care in Clermont, Florida.",
};

// This layout wraps every page: header on top, footer at the bottom
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={figtree.className}>
        <Header />
        <main>{children}</main>
        <Footer />
        {/* The offer is a discount on CPR classes */}
        {showCprClasses && <OfferPopup />}
      </body>
    </html>
  );
}
