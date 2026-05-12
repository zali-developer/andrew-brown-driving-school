const plans = [
  {
    name: 'Intro Lesson',
    price: '£42',
    duration: '2-hour session',
    tag: 'Perfect to start',
    tagColor: 'bg-green-100 text-green-700',
    highlight: false,
    features: [
      '2 full hours behind the wheel',
      'No commitment needed',
      'Great for complete beginners',
      'Flexible pickup location',
    ],
    cta: 'Book Intro Lesson',
  },
  {
    name: 'Pay As You Go',
    price: 'From £80',
    duration: 'per hour',
    tag: 'Most popular',
    tagColor: 'bg-amber-100 text-amber-700',
    highlight: true,
    features: [
      '1, 1.5 or 2-hour options',
      'No upfront commitment',
      'Flexible scheduling',
      'DVSA-approved instruction',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Block Booking',
    price: 'From £39',
    duration: 'per hour',
    tag: 'Best value',
    tagColor: 'bg-blue-100 text-blue-700',
    highlight: false,
    features: [
      'Save money with bulk hours',
      'Lock in your regular slot',
      'Ideal for consistent progress',
      'Structured lesson plan',
    ],
    cta: 'Book a Block',
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-14">
          <span className="inline-block text-amber-500 font-semibold text-sm uppercase tracking-widest mb-2">
            Transparent Pricing
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Simple, honest prices
          </h2>
          <p className="mt-3 text-gray-500 max-w-md mx-auto">
            No hidden fees. Pick the option that suits you best.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-2xl p-7 flex flex-col border transition-all ${
                p.highlight
                  ? 'bg-amber-400 border-amber-400 text-white shadow-xl scale-[1.02]'
                  : 'bg-white border-gray-100 hover:border-amber-200 hover:shadow-md'
              }`}
            >
              {/* Tag */}
              <span
                className={`absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-semibold px-3 py-1 rounded-full ${
                  p.highlight ? 'bg-white text-amber-500' : p.tagColor
                }`}
              >
                {p.tag}
              </span>

              <div className="mt-3">
                <h3 className={`font-bold text-lg ${p.highlight ? 'text-white' : 'text-gray-900'}`}>
                  {p.name}
                </h3>
                <div className="mt-2 flex items-end gap-1">
                  <span className={`text-4xl font-bold ${p.highlight ? 'text-white' : 'text-gray-900'}`}>
                    {p.price}
                  </span>
                  <span className={`text-sm pb-1 ${p.highlight ? 'text-amber-100' : 'text-gray-400'}`}>
                    / {p.duration}
                  </span>
                </div>
              </div>

              <ul className="mt-6 space-y-3 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <svg
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${p.highlight ? 'text-white' : 'text-amber-400'}`}
                      fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={p.highlight ? 'text-amber-50' : 'text-gray-600'}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-7 block text-center py-3 rounded-full font-semibold text-sm transition-all ${
                  p.highlight
                    ? 'bg-white text-amber-500 hover:bg-amber-50'
                    : 'bg-amber-400 hover:bg-amber-500 text-white'
                }`}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-400 mt-8">
          All prices include a dual-controlled vehicle. Call{' '}
          <a href="tel:07871745275" className="text-amber-500 font-medium hover:underline">
            07871 745275
          </a>{' '}
          to discuss your options.
        </p>
      </div>
    </section>
  )
}
