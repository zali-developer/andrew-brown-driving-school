import './globals.css'

export const metadata = {
  metadataBase: new URL('https://www.abdrivingschool.co.uk'),
  title: {
    default: 'AB Driving School | DVSA Approved Driving Instructor in Salford',
    template: '%s | AB Driving School',
  },
  description:
    'Patient, DVSA-approved driving instructor in Salford & Greater Manchester. Intro lessons from £42. Serving Salford, Eccles, Swinton, Sale, Stretford, Chorlton and surrounding areas. ThreeBestRated Award Winner.',
  keywords: [
    'driving lessons Salford',
    'driving instructor Salford',
    'learn to drive Salford',
    'driving school Salford',
    'DVSA approved instructor Salford',
    'driving lessons Eccles',
    'driving lessons Swinton',
    'driving lessons Sale',
    'driving lessons Greater Manchester',
    'cheap driving lessons Salford',
    'driving instructor near me',
    'automatic driving lessons Salford',
  ],
  authors: [{ name: 'AB Driving School' }],
  creator: 'AB Driving School',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: 'AB Driving School',
    title: 'AB Driving School | DVSA Approved Driving Instructor in Salford',
    description:
      'Patient, DVSA-approved driving instructor in Salford & Greater Manchester. Intro lessons from £42. ThreeBestRated Award Winner.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AB Driving School | DVSA Approved Driving Instructor in Salford',
    description:
      'Patient, DVSA-approved driving instructor in Salford & Greater Manchester. Intro lessons from £42.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'DrivingSchool',
  name: 'AB Driving School',
  description:
    'Patient, DVSA-approved driving instructor in Salford & Greater Manchester.',
  telephone: '07871745275',
  areaServed: [
    'Salford', 'Eccles', 'Swinton', 'Sale',
    'Stretford', 'Chorlton', 'Prestwich', 'West Didsbury',
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Salford',
    addressRegion: 'Greater Manchester',
    addressCountry: 'GB',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 53.4875,
    longitude: -2.2901,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:30',
      closes: '21:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '09:30',
      closes: '18:00',
    },
  ],
  priceRange: '£39–£80',
  currenciesAccepted: 'GBP',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5',
    reviewCount: '3',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
