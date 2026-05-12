export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-white"
    >
      {/* Decorative blobs */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-amber-200 rounded-full opacity-30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-100 rounded-full opacity-40 blur-2xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-28 flex flex-col md:flex-row items-center gap-12">
        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          {/* Badge */}
          <span className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full mb-5">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            ThreeBestRated Award Winner · DVSA Approved
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
            Learn to Drive with
            <span className="text-amber-500"> Confidence</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto md:mx-0">
            Patient, friendly lessons tailored to <em>your</em> learning style.
            Serving Salford, Eccles, Swinton, Sale and Greater Manchester.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <a
              href="#contact"
              className="px-6 py-3 bg-amber-400 hover:bg-amber-500 text-white font-semibold rounded-full shadow-md hover:shadow-lg transition-all text-center"
            >
              Book a Lesson
            </a>
            <a
              href="#pricing"
              className="px-6 py-3 bg-white border-2 border-amber-300 hover:border-amber-400 text-amber-600 font-semibold rounded-full transition-all text-center"
            >
              See Prices
            </a>
          </div>

          {/* Stats */}
          <div className="mt-10 flex flex-wrap gap-6 justify-center md:justify-start text-center">
            {[
              { value: '2hr', label: 'Intro lesson £42' },
              { value: '£39', label: 'Block booking/hr' },
              { value: '1st', label: 'Pass rate focus' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold text-amber-500">{s.value}</div>
                <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Illustration card */}
        <div className="flex-1 flex justify-center md:justify-end">
          <div className="relative w-72 h-72 md:w-80 md:h-80">
            {/* Main card */}
            <div className="absolute inset-0 bg-white rounded-3xl shadow-xl flex flex-col items-center justify-center gap-4 border border-amber-100">
              {/* Car icon */}
              <div className="w-24 h-24 bg-amber-100 rounded-2xl flex items-center justify-center">
                <svg className="w-14 h-14 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M8 17a2 2 0 104 0m4 0a2 2 0 104 0M3 10h18M5 10l1.5-5h11L19 10M3 10v7h18v-7"
                  />
                </svg>
              </div>
              <p className="text-gray-700 font-semibold text-center px-4 text-sm leading-snug">
                Lessons structured around<br />
                <span className="text-amber-500 font-bold">your</span> learning pace
              </p>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>

            {/* Floating chip top-right */}
            <div className="absolute -top-4 -right-4 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full shadow">
              DVSA Approved ✓
            </div>

            {/* Floating chip bottom-left */}
            <div className="absolute -bottom-4 -left-4 bg-amber-400 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow">
              No Car Sharing
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
