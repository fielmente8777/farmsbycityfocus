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
  verification: {
    google: "tFQVZTWJe1QqRpf_rQAkd7U7icVLwd_YeIkKJ88w_Bg",
  },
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
        {/* Google Analytics 4 */}
        <Script id="ga4-config" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-PWEPKBHGME');`}
        </Script>
        <Script
          id="ga4-library"
          src="https://www.googletagmanager.com/gtag/js?id=G-PWEPKBHGME"
          strategy="afterInteractive"
        />

        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TKQLHWPN');`}
        </Script>
      </head>
      <body
        className={`${dmSans.variable} ${fraunces.variable} ${varelaRound.variable} ${cormorant.variable} ${jost.variable} ${playfair.variable} h-full antialiased`}
        suppressHydrationWarning={true}
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TKQLHWPN"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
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
        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","znr0ivjpho");`}
        </Script>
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
      {/* Eazbot (Next.js, e.g. in app/layout.jsx) */}
      <Script id="eazbot-config" strategy="afterInteractive">
        {`
      window.eazbotConfig = {
      ndid: "834c2f75-fb6f-4929-93a2-f1ad39a5717e",
      hid: "59659855",
    };
  `}
      </Script>
      <Script
        src="https://cb-script.dyq28lyxrazm2.amplifyapp.com/widget/lead-chatbot.js"
        strategy="afterInteractive"
      />
    </html>
  );
}
