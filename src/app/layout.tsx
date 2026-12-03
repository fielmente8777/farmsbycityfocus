import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  DM_Sans,
  Fraunces,
  Varela_Round,
  Jost,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";
import "./style.scss";
import { WebProvider } from "../context-api/WebContext";
import LandingNavbar from "../components/navbar/LandingNavbar";
import LandingFooter from "../components/footer/LandingFooter";
import PopUpForm from "../components/pop-up/PopUpForm";
import Call from "../components/ContactButton/Call";
import { contact } from "../utils/constent";
import Whatsapp from "../components/ContactButton/WhatsApp";
import Script from "next/script";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const varelaRound = Varela_Round({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-varela-round",
});

const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Farms by City Focus | Private Farmhouses in Gurugram & Sohna",
  description:
    "Private farmhouses in Gurugram with a pool all to yourselves. Crystal Farmhouse & Sukoon Farmhouse for 25+ guests, private pool, sprawling lawns and bonfire evenings.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Jost:ital,wght@0,300..700;1,300..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${dmSans.variable} ${fraunces.variable} ${varelaRound.variable} ${cormorant.variable} ${jost.variable} ${playfair.variable} h-full antialiased`}
        suppressHydrationWarning={true}
      >
        <WebProvider>
          <div className="max_screen_width bg-[#FFFDF6] min-h-screen relative shadow-[0_0_50px_rgba(58,36,6,0.08)]">
            <LandingNavbar />
            {children}
            <LandingFooter />
          </div>
          <PopUpForm />
          <Call callNumber={contact.phone[0]} />
          <Whatsapp whatsAppNumber={contact.phone[0]} />
        </WebProvider>
        {/* Eazbot (Next.js, e.g. in app/layout.jsx) */}
<Script id="eazbot-config" strategy="afterInteractive">
  {`
    window.eazbotConfig = {
      ndid: "834c2f75-fb6f-4929-93a2-f1ad39a5717e",
      hid: "59659855",
    };
  `}
</Script>
<Script src="https://cb-script.dyq28lyxrazm2.amplifyapp.com/widget/lead-chatbot.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
