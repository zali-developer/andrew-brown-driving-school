const areas = [
  'Salford', 'Eccles', 'Swinton', 'Sale',
  'Stretford', 'Chorlton', 'Prestwich', 'West Didsbury',
]

const hours = [
  { day: 'Monday', time: '9:30am – 9:00pm' },
  { day: 'Tuesday', time: '9:30am – 9:00pm' },
  { day: 'Wednesday', time: '9:30am – 9:00pm' },
  { day: 'Thursday', time: '9:30am – 9:00pm' },
  { day: 'Friday', time: '9:30am – 9:00pm' },
  { day: 'Saturday', time: 'Unavailable' },
  { day: 'Sunday', time: '9:30am – 6:00pm' },
]

export default function Areas() {
  return (
    <section id="areas" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-14">
          <span className="inline-block text-amber-500 font-semibold text-sm uppercase tracking-widest mb-2">
            Coverage & Hours
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Covering Greater Manchester
          </h2>
          <p className="mt-3 text-gray-500 max-w-md mx-auto">
            Lessons available across Salford and the surrounding areas — with flexible hours to fit your schedule.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Areas */}
          <div className="bg-amber-50 rounded-2xl p-7">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-amber-500">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 text-lg">Areas Covered</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {areas.map((a) => (
                <span
                  key={a}
                  className="bg-white border border-amber-200 text-gray-700 text-sm px-4 py-1.5 rounded-full font-medium"
                >
                  {a}
                </span>
              ))}
            </div>
            <p className="mt-5 text-sm text-gray-500">
              Not sure if we cover your area? Give us a call and we'll let you know.
            </p>
          </div>

          {/* Hours */}
          <div className="bg-gray-50 rounded-2xl p-7">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-gray-200 rounded-xl flex items-center justify-center text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 text-lg">Available Hours</h3>
            </div>
            <div className="space-y-2">
              {hours.map((h) => (
                <div key={h.day} className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700 w-28">{h.day}</span>
                  <span
                    className={`text-sm ${
                      h.time === 'Unavailable'
                        ? 'text-red-400 font-medium'
                        : 'text-gray-500'
                    }`}
                  >
                    {h.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
