const testimonials = [
  {
    name: 'Leah Wharton',
    date: 'May 2021',
    location: 'West Didsbury test centre',
    result: 'First time pass!',
    quote:
      "Andrew was brilliant throughout my whole journey. He's so patient and calm, which really helped me settle my nerves. Passed first time — couldn't be happier!",
    stars: 5,
    initials: 'LW',
    color: 'bg-pink-100 text-pink-600',
  },
  {
    name: 'James T.',
    date: 'March 2023',
    location: 'Salford test centre',
    result: 'First time pass!',
    quote:
      'I was really nervous about driving but Andrew made every lesson enjoyable. His structured approach made everything click. Highly recommend to anyone in the area.',
    stars: 5,
    initials: 'JT',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    name: 'Sara P.',
    date: 'October 2022',
    location: 'Stretford test centre',
    result: 'Passed with ease',
    quote:
      "Tried two other instructors before Andrew — he's on another level. Clear explanations, no pressure, and genuinely cares about your progress. Worth every penny.",
    stars: 5,
    initials: 'SP',
    color: 'bg-purple-100 text-purple-600',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-white to-amber-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-14">
          <span className="inline-block text-amber-500 font-semibold text-sm uppercase tracking-widest mb-2">
            Student Stories
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            What our students say
          </h2>
          <p className="mt-3 text-gray-500 max-w-md mx-auto">
            {"Don't just take our word for it — hear from students who've been through the journey."}
          </p>
        </div>

        {/* Award badge */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-3 bg-white border border-amber-200 rounded-2xl px-6 py-3 shadow-sm">
            <div className="w-10 h-10 bg-amber-400 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900">ThreeBestRated Award Winner</div>
              <div className="text-xs text-gray-400">Top 3 Driving Schools in Salford</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-amber-200 hover:shadow-md transition-all flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(t.stars)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-sm text-gray-600 leading-relaxed flex-1 italic">"{t.quote}"</p>

              {/* Pass badge */}
              <div className="mt-4 inline-flex items-center gap-1.5 bg-green-50 text-green-600 text-xs font-semibold px-3 py-1 rounded-full w-fit">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                {t.result}
              </div>

              {/* Author */}
              <div className="mt-5 flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${t.color}`}>
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{t.name}</div>
                  <div className="text-xs text-gray-400">{t.location} · {t.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
