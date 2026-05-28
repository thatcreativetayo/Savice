import type { Metadata } from "next";
import About from "@/components/About";
import AboutTwo from "@/components/AboutTwo";
import Coaches from "@/components/Coaches";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Offer from "@/components/Offer";
import Programmes from "@/components/Programmes";
import Testimonials from "@/components/Testimonials";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Savice - Premium Tennis Courts, World-Class Coaches & Performance Tracking",
  description: "Book premium tennis courts, train with 40+ professional coaches, and track your performance. Join 2,400+ members at our state-of-the-art tennis facilities. 98% satisfaction rate.",
  openGraph: {
    title: "Savice - Serve. Dominate. Repeat.",
    description: "Premium tennis courts and world-class coaching for serious players",
    url: "https://savice.com",
    images: ["/herobg.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SportsActivityLocation",
      "@id": "https://savice.com/#organization",
      name: "Savice",
      description: "Premium tennis courts and professional coaching facility",
      url: "https://savice.com",
      logo: "https://savice.com/logo.svg",
      image: "https://savice.com/herobg.png",
      sameAs: [
        "https://twitter.com/letskrafft",
        "https://instagram.com/letskrafft",
        "https://facebook.com/savice",
        "https://linkedin.com/company/savice",
      ],
      address: {
        "@type": "PostalAddress",
        addressCountry: "US",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "2400",
        bestRating: "5",
        worstRating: "1",
      },
      priceRange: "$89 - $189",
    },
    {
      "@type": "WebSite",
      "@id": "https://savice.com/#website",
      url: "https://savice.com",
      name: "Savice",
      description: "Premium tennis courts, world-class coaches, and performance tracking",
      publisher: {
        "@id": "https://savice.com/#organization",
      },
      potentialAction: {
        "@type": "SearchAction",
        target: "https://savice.com/search?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "WebPage",
      "@id": "https://savice.com/#webpage",
      url: "https://savice.com",
      name: "Savice - Premium Tennis Courts & World-Class Coaching",
      isPartOf: {
        "@id": "https://savice.com/#website",
      },
      about: {
        "@id": "https://savice.com/#organization",
      },
      description: "Book premium tennis courts, train with professional coaches, and track your performance with advanced analytics.",
    },
    {
      "@type": "Service",
      serviceType: "Tennis Court Booking",
      provider: {
        "@id": "https://savice.com/#organization",
      },
      areaServed: "US",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Tennis Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Court Booking",
              description: "Book premium tennis courts online",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Professional Coaching",
              description: "Train with 40+ world-class tennis coaches",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Performance Tracking",
              description: "Advanced analytics and performance monitoring",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How do I book a court on SAVICE?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Download the SAVICE app or visit our website, select your preferred date and time, choose an available court, and confirm your booking with a secure payment. You'll receive an instant confirmation email.",
          },
        },
        {
          "@type": "Question",
          name: "What programme is right for my skill level?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We offer programmes for all levels — Beginner, Intermediate, and Advanced. During sign-up, you can take our quick skill assessment quiz to get a personalised recommendation from our coaching team.",
          },
        },
        {
          "@type": "Question",
          name: "Can I change or cancel my session after booking?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You can reschedule or cancel any session up to 24 hours before it starts via the app or website. Cancellations within 24 hours may be subject to a late fee.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need my own equipment to get started?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Not at all. SAVICE provides high-quality rackets and balls at every facility for free. If you'd like to use your own gear, you're more than welcome to bring it.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer refunds?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Refunds are available for cancellations made more than 48 hours in advance. For special circumstances, please reach out to our support team and we'll do our best to help.",
          },
        },
      ],
    },
    {
      "@type": "ItemList",
      name: "Tennis Training Programmes",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "Course",
            name: "Beginner Bootcamp",
            description: "6 weeks of coached sessions with court access and certificate",
            provider: {
              "@id": "https://savice.com/#organization",
            },
            offers: {
              "@type": "Offer",
              price: "89",
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
            },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "Course",
            name: "Intermediate Training",
            description: "8 weeks of coached sessions with court access and certificate",
            provider: {
              "@id": "https://savice.com/#organization",
            },
            offers: {
              "@type": "Offer",
              price: "129",
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
            },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "Course",
            name: "Advanced Mastery",
            description: "12 weeks of coached sessions with court access and certificate",
            provider: {
              "@id": "https://savice.com/#organization",
            },
            offers: {
              "@type": "Offer",
              price: "189",
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
            },
          },
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <Script
        id="schema-org"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        strategy="beforeInteractive"
      />
      <div className="min-h-screen relative w-full">
        <Navbar />
        <Hero />
        <About />
        <AboutTwo />
        <Offer />
        <Programmes />
        <Coaches />
        <Testimonials />
        <FAQ />
        <CTA />
        <Footer />
      </div>
    </>
  );
}
