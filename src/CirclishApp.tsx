import { useMemo, useState } from 'react'

type HolidayType = 'resmi' | 'dini' | 'ozel' | 'dogum-gunu'

interface ImportantDay {
  date: string
  name: string
  type: HolidayType
}

interface MonthIdentifier {
  year: number
  month: number // 0 indexed
}

const MONTH_NAMES = [
  'Ocak',
  'Şubat',
  'Mart',
  'Nisan',
  'Mayıs',
  'Haziran',
  'Temmuz',
  'Ağustos',
  'Eylül',
  'Ekim',
  'Kasım',
  'Aralık',
]

const WEEKDAY_NAMES = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz']

const IMPORTANT_DAYS: ImportantDay[] = [
  { date: '2025-02-19', name: "Leya'nın Doğum Günü! 🎂", type: 'dogum-gunu' },
  { date: '2024-01-01', name: 'Yılbaşı', type: 'resmi' },
  { date: '2024-04-09', name: 'Ramazan Bayramı Arife', type: 'resmi' },
  { date: '2024-04-10', name: 'Ramazan Bayramı 1. Gün', type: 'dini' },
  { date: '2024-04-11', name: 'Ramazan Bayramı 2. Gün', type: 'dini' },
  { date: '2024-04-12', name: 'Ramazan Bayramı 3. Gün', type: 'dini' },
  { date: '2024-04-23', name: 'Ulusal Egemenlik ve Çocuk Bayramı', type: 'resmi' },
  { date: '2024-05-01', name: 'Emek ve Dayanışma Günü', type: 'resmi' },
  { date: '2024-05-19', name: "Atatürk'ü Anma, Gençlik ve Spor Bayramı", type: 'resmi' },
  { date: '2024-06-15', name: 'Kurban Bayramı Arife', type: 'resmi' },
  { date: '2024-06-16', name: 'Kurban Bayramı 1. Gün', type: 'dini' },
  { date: '2024-06-17', name: 'Kurban Bayramı 2. Gün', type: 'dini' },
  { date: '2024-06-18', name: 'Kurban Bayramı 3. Gün', type: 'dini' },
  { date: '2024-06-19', name: 'Kurban Bayramı 4. Gün', type: 'dini' },
  { date: '2024-07-15', name: 'Demokrasi ve Milli Birlik Günü', type: 'resmi' },
  { date: '2024-08-30', name: 'Zafer Bayramı', type: 'resmi' },
  { date: '2024-10-29', name: 'Cumhuriyet Bayramı', type: 'resmi' },
  { date: '2025-01-01', name: 'Yılbaşı', type: 'resmi' },
  { date: '2025-03-30', name: 'Ramazan Bayramı 1. Gün', type: 'dini' },
  { date: '2025-03-31', name: 'Ramazan Bayramı 2. Gün', type: 'dini' },
  { date: '2025-04-01', name: 'Ramazan Bayramı 3. Gün', type: 'dini' },
  { date: '2025-04-23', name: 'Ulusal Egemenlik ve Çocuk Bayramı', type: 'resmi' },
  { date: '2025-05-01', name: 'Emek ve Dayanışma Günü', type: 'resmi' },
  { date: '2025-05-19', name: "Atatürk'ü Anma, Gençlik ve Spor Bayramı", type: 'resmi' },
  { date: '2025-06-06', name: 'Kurban Bayramı 1. Gün', type: 'dini' },
  { date: '2025-06-07', name: 'Kurban Bayramı 2. Gün', type: 'dini' },
  { date: '2025-06-08', name: 'Kurban Bayramı 3. Gün', type: 'dini' },
  { date: '2025-06-09', name: 'Kurban Bayramı 4. Gün', type: 'dini' },
  { date: '2025-07-15', name: 'Demokrasi ve Milli Birlik Günü', type: 'resmi' },
  { date: '2025-08-30', name: 'Zafer Bayramı', type: 'resmi' },
  { date: '2025-10-29', name: 'Cumhuriyet Bayramı', type: 'resmi' },
  { date: '2026-01-01', name: 'Yılbaşı', type: 'resmi' },
  { date: '2026-03-19', name: 'Ramazan Bayramı 1. Gün', type: 'dini' },
  { date: '2026-03-20', name: 'Ramazan Bayramı 2. Gün', type: 'dini' },
  { date: '2026-03-21', name: 'Ramazan Bayramı 3. Gün', type: 'dini' },
  { date: '2026-04-23', name: 'Ulusal Egemenlik ve Çocuk Bayramı', type: 'resmi' },
  { date: '2026-05-01', name: 'Emek ve Dayanışma Günü', type: 'resmi' },
  { date: '2026-05-19', name: "Atatürk'ü Anma, Gençlik ve Spor Bayramı", type: 'resmi' },
  { date: '2026-05-26', name: 'Kurban Bayramı 1. Gün', type: 'dini' },
  { date: '2026-05-27', name: 'Kurban Bayramı 2. Gün', type: 'dini' },
  { date: '2026-05-28', name: 'Kurban Bayramı 3. Gün', type: 'dini' },
  { date: '2026-05-29', name: 'Kurban Bayramı 4. Gün', type: 'dini' },
  { date: '2026-07-15', name: 'Demokrasi ve Milli Birlik Günü', type: 'resmi' },
  { date: '2026-08-30', name: 'Zafer Bayramı', type: 'resmi' },
  { date: '2026-10-29', name: 'Cumhuriyet Bayramı', type: 'resmi' },
]

const formatMonthValue = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`

const parseMonthValue = (value: string) => {
  const [yearStr, monthStr] = value.split('-')
  const year = Number(yearStr)
  const month = Number(monthStr)
  if (!Number.isFinite(year) || !Number.isFinite(month)) {
    return null
  }
  return new Date(year, month - 1, 1)
}

const getMonthRange = (start: Date, end: Date): MonthIdentifier[] => {
  const months: MonthIdentifier[] = []
  const current = new Date(start.getFullYear(), start.getMonth(), 1)

  while (current <= end) {
    months.push({ year: current.getFullYear(), month: current.getMonth() })
    current.setMonth(current.getMonth() + 1)
  }

  return months
}

const formatDateKey = (year: number, month: number, day: number) =>
  `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`

const getDayOfWeek = (year: number, month: number, day: number) =>
  new Date(year, month, day).getDay()

const CirclishApp = () => {
  const today = useMemo(() => new Date(), [])
  const defaultMonth = useMemo(() => formatMonthValue(today), [today])

  const [startMonth, setStartMonth] = useState(defaultMonth)
  const [endMonth, setEndMonth] = useState(defaultMonth)
  const [monthsToRender, setMonthsToRender] = useState<MonthIdentifier[]>([])
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = () => {
    const start = parseMonthValue(startMonth)
    const end = parseMonthValue(endMonth)

    if (!start || !end || start > end) {
      setError(
        'Lütfen geçerli bir başlangıç ve bitiş tarihi seçin. Bitiş tarihi, başlangıç tarihinden sonra olmalıdır.',
      )
      setMonthsToRender([])
      return
    }

    setError(null)
    const monthRange = getMonthRange(start, end)
    setMonthsToRender(monthRange)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="no-print mb-8 rounded-2xl bg-white p-6 shadow-lg">
          <h1 className="mb-2 text-3xl font-bold text-gray-900">Aylık Takvim Planlayıcı</h1>
          <p className="mb-6 text-gray-600">
            Takvim oluşturmak için başlangıç ve bitiş aylarını seçin. Oluşturulan takvimi A3 boyutunda PDF olarak
            yazdırabilirsiniz.
          </p>

          <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-3">
            <label className="block" htmlFor="start-month">
              <span className="mb-1 block text-sm font-medium text-gray-700">Başlangıç Ayı</span>
              <input
                id="start-month"
                type="month"
                value={startMonth}
                onChange={(event) => setStartMonth(event.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
              />
            </label>

            <label className="block" htmlFor="end-month">
              <span className="mb-1 block text-sm font-medium text-gray-700">Bitiş Ayı</span>
              <input
                id="end-month"
                type="month"
                value={endMonth}
                onChange={(event) => setEndMonth(event.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
              />
            </label>

            <div className="flex space-x-2">
              <button
                type="button"
                onClick={handleGenerate}
                className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white shadow-sm transition duration-300 hover:bg-indigo-700"
              >
                Takvimi Oluştur
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className={`w-full rounded-lg bg-teal-600 px-4 py-3 font-semibold text-white shadow-sm transition duration-300 hover:bg-teal-700 ${
                  monthsToRender.length === 0 ? 'hidden' : ''
                }`}
              >
                PDF Olarak Yazdır
              </button>
            </div>
          </div>

          {error && <div className="mt-4 font-medium text-red-600">{error}</div>}
        </div>

        <div id="calendar-container">
          {monthsToRender.length === 0 ? (
            <div className="py-20 text-center text-gray-500">
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  vectorEffect="non-scaling-stroke"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">Takviminiz burada görünecek.</h3>
              <p className="mt-1 text-sm text-gray-500">Lütfen bir tarih aralığı seçip "Takvimi Oluştur" butonuna tıklayın.</p>
            </div>
          ) : (
            monthsToRender.map(({ year, month }, index) => {
              const firstDay = new Date(year, month, 1)
              const startingDay = (firstDay.getDay() + 6) % 7
              const daysInMonth = new Date(year, month + 1, 0).getDate()
              const dayCells = []

              for (let i = 0; i < startingDay; i += 1) {
                dayCells.push(
                  <div key={`empty-start-${year}-${month}-${i}`} className="grid-cell bg-gray-50" aria-hidden="true" />,
                )
              }

              for (let day = 1; day <= daysInMonth; day += 1) {
                const dateKey = formatDateKey(year, month, day)
                const dayOfWeek = getDayOfWeek(year, month, day)
                const isWeekend = dayOfWeek % 6 === 0
                const holidays = IMPORTANT_DAYS.filter((holiday) => holiday.date === dateKey)

                dayCells.push(
                  <div
                    key={dateKey}
                    className={`calendar-day grid-cell relative flex flex-col p-1 text-sm sm:p-2 ${
                      isWeekend ? 'bg-gray-50' : ''
                    }`}
                  >
                    <div className="font-medium text-gray-700">{day}</div>
                    {holidays.map((holiday) => (
                      <div
                        key={`${holiday.date}-${holiday.name}`}
                        className={`holiday-tag my-1 rounded-md p-1 text-xs font-semibold text-white ${holiday.type}`}
                      >
                        {holiday.name}
                      </div>
                    ))}
                    <div className="note-area mt-1 flex-1 text-xs" contentEditable suppressContentEditableWarning />
                  </div>,
                )
              }

              const totalCells = startingDay + daysInMonth
              const requiredCells = 42
              for (let i = totalCells; i < requiredCells; i += 1) {
                dayCells.push(
                  <div key={`empty-end-${year}-${month}-${i}`} className="grid-cell bg-gray-50" aria-hidden="true" />,
                )
              }

              return (
                <section
                  key={`${year}-${month}`}
                  className="month-page mb-8 rounded-lg bg-white p-4 shadow-md sm:p-6"
                  aria-label={`${MONTH_NAMES[month]} ${year}`}
                  style={{ pageBreakBefore: index === 0 ? 'auto' : 'always' }}
                >
                  <h2 className="mb-4 text-center text-2xl font-bold sm:text-3xl">{`${MONTH_NAMES[month]} ${year}`}</h2>
                  <div className="calendar-grid grid flex-grow grid-cols-7">
                    {WEEKDAY_NAMES.map((weekday) => (
                      <div key={`${year}-${month}-${weekday}`} className="grid-cell py-2 text-center text-sm font-semibold sm:text-base">
                        {weekday}
                      </div>
                    ))}
                    {dayCells}
                  </div>
                </section>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}

export default CirclishApp
