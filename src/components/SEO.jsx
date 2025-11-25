import React from 'react';

const SEO = () => {
  // Organization structured data
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Hydrant 2.O",
    "url": "https://hydrant.co.in",
    "logo": "https://hydrant.co.in/src/assets/image/icon.png",
    "sameAs": [
      "https://www.facebook.com/profile.php?id=61576745484428",
      "https://www.instagram.com/hydrant2.o?igsh=MXY0ZmNzNzcyczI3MA==",
      "https://aratt.ai/@hydrant",
      "https://chat.whatsapp.com/Cgfr9QyhkVUAvdfn518kat"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-33-69028255",
      "contactType": "Customer Service",
      "areaServed": "IN",
      "availableLanguage": "en"
    }
  };

  // LocalBusiness structured data
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Hydrant 2.O",
    "image": "https://hydrant.co.in/src/assets/image/product.jpeg",
    "telephone": "+91-33-69028255",
    "priceRange": "₹37",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "",
      "addressLocality": "Kolkata",
      "addressRegion": "WB",
      "postalCode": "700074, 700030",
      "addressCountry": "IN"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "22.5726",
      "longitude": "88.3639"
    },
    "serviceArea": {
      "@type": "Place",
      "name": "Kolkata, West Bengal"
    }
  };

  // FAQ structured data
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What areas do you deliver to?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We currently serve specific pin codes in Kolkata including 700074 and 700030, as well as the Dum Dum area. We're continuously expanding our delivery network to reach more neighborhoods."
        }
      },
      {
        "@type": "Question",
        "name": "What are your delivery time slots?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We offer same-day delivery for orders placed before 10 PM. Most orders are delivered within 60 minutes."
        }
      },
      {
        "@type": "Question",
        "name": "How much does water cost?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our 20-litre water jar refill costs ₹37.00 with 0 delivery cost and 0 joining fees."
        }
      },
      {
        "@type": "Question",
        "name": "How do you ensure water quality?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "All our water undergoes RO + UV purification and is tested daily for quality assurance. Our jars are thoroughly sanitized before each refill."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer subscription plans?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, you can set up subscription plans for automatic recurring deliveries. Choose your preferred frequency (daily, weekly, bi-weekly, monthly) and never run out of water."
        }
      }
    ]
  };

  // Product structured data
  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": "Hydrant 2.O Water Delivery Service",
    "image": "https://hydrant.co.in/src/assets/image/product.jpeg",
    "description": "Premium 20L purified water delivery service with same-day delivery and zero delivery fees in Kolkata.",
    "brand": {
      "@type": "Brand",
      "name": "Hydrant 2.O"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://hydrant.co.in",
      "priceCurrency": "INR",
      "price": "37",
      "priceValidUntil": "2026-12-31",
      "itemCondition": "https://schema.org/NewCondition",
      "availability": "https://schema.org/InStock",
      "deliveryMethod": "https://schema.org/OnSitePickup"
    }
  };

  // WebSite structured data
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Hydrant 2.O",
    "url": "https://hydrant.co.in",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://hydrant.co.in/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(localBusinessSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(productSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(websiteSchema)}
      </script>
    </>
  );
};

export default SEO;