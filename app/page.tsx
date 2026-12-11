
import Navbar from "@/components/Navbar";

const events = [
  {
    id: 1,
    title: "National Technology Festival 2027",
    registrationOpen: "2026-12-01",
    registrationClose: "2027-01-10",
    eventDate: "2027-01-20",
    fee: 25000,
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
  },
  {
    id: 2,
    title: "UI/UX Design Competition",
    registrationOpen: "2026-12-05",
    registrationClose: "2027-01-15",
    eventDate: "2027-01-25",
    fee: 50000,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
  },
  {
    id: 3,
    title: "Creative Digital Workshop",
    registrationOpen: "2026-11-01",
    registrationClose: "2026-12-01",
    eventDate: "2027-01-05",
    fee: 0,
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800",
  },
  {
    id: 4,
    title: "International Startup Conference",
    registrationOpen: "2027-01-01",
    registrationClose: "2027-02-10",
    eventDate: "2027-02-20",
    fee: 75000,
    image:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800",
  },
];

function getRegistrationStatus(
  registrationOpen: string,
  registrationClose: string
) {
  const today = new Date().toISOString().slice(0, 10);

  if (today < registrationOpen) {
    return {
      label: "Belum Dibuka",
      className: "bg-blue-400/20 text-blue-200 border-blue-300/30",
    };
  }

  if (today <= registrationClose) {
    return {
      label: "Pendaftaran Dibuka",
      className: "bg-emerald-400/20 text-emerald-200 border-emerald-300/30",
    };
  }

  return {
    label: "Pendaftaran Ditutup",
    className: "bg-red-400/20 text-red-200 border-red-300/30",
  };
}

function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatPrice(price: number) {
  if (price === 0) return "Gratis";

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden px-4 pb-28 pt-4 md:px-8 md:pb-12">

      {/* Background Decoration */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-slate-400/20 blur-[150px]" />
        <div className="absolute -right-40 top-40 h-[500px] w-[500px] rounded-full bg-indigo-400/10 blur-[150px]" />
        <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-blue-300/10 blur-[150px]" />
      </div>

      {/* Navbar */}
      <Navbar />

      <div className="mx-auto mt-8 max-w-[1400px]">

        {/* Hero Section */}
        <section
          className="hero-background glass-panel relative flex min-h-[430px] items-end overflow-hidden rounded-[30px] md:min-h-[510px] lg:items-center"
          style={{
            backgroundImage: `
              linear-gradient(
                90deg,
                rgba(15, 18, 27, 0.95) 0%,
                rgba(15, 18, 27, 0.72) 45%,
                rgba(15, 18, 27, 0.08) 100%
              ),
              url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1800')
            `,
          }}
        >
          <div className="relative z-10 max-w-2xl px-6 py-10 md:px-12 md:py-14">

            <div className="mb-5 flex items-center gap-2">
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs text-white/80 backdrop-blur-xl">
                ✦ Featured Event
              </span>
            </div>

            <div className="mb-4 flex gap-2">
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
                Technology
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
                Conference
              </span>
            </div>

            <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
              Discover
              <br />
              Amazing Events
            </h1>

            <p className="mt-5 max-w-md text-sm leading-7 text-white/65 md:text-base">
              Find exciting events, develop your skills, meet new
              people, and discover opportunities to grow.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-slate-900 shadow-xl transition hover:scale-105 hover:bg-slate-200">
                Explore Events
              </button>

              <button className="rounded-full border border-white/30 bg-white/10 px-7 py-3 text-sm font-medium text-white backdrop-blur-xl transition hover:bg-white/20">
                Learn More
              </button>
            </div>
          </div>
        </section>

        {/* Event Recommendations */}
        <section id="movies" className="mt-10">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="mb-1 text-xs font-medium uppercase tracking-[3px] text-white/40">
                Discover
              </p>

              <h2 className="text-2xl font-semibold text-white md:text-3xl">
                Recommended Events
              </h2>

              <p className="mt-2 text-sm text-white/50">
                Temukan event menarik yang mungkin kamu sukai.
              </p>
            </div>

            <a
              href="#movies"
              className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-white/70 backdrop-blur-xl transition hover:bg-white/20 hover:text-white"
            >
              See all →
            </a>
          </div>

          {/* Event Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {events.map((event) => {
              const status = getRegistrationStatus(
                event.registrationOpen,
                event.registrationClose
              );

              return (
                <article
                  key={event.id}
                  className="event-card group relative aspect-square overflow-hidden rounded-[24px] border border-white/20 bg-white/10 shadow-xl backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-white/40"
                  style={{
                    backgroundImage: `
                      linear-gradient(
                        180deg,
                        rgba(15, 18, 27, 0.05) 0%,
                        rgba(15, 18, 27, 0.55) 40%,
                        rgba(15, 18, 27, 0.97) 100%
                      ),
                      url('${event.image}')
                    `,
                  }}
                >

                  {/* Registration Status */}
                  <div className="absolute right-3 top-3 z-10">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-medium backdrop-blur-xl sm:text-xs ${status.className}`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {status.label}
                    </span>
                  </div>

                  {/* Event Information */}
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">

                    {/* Event Title */}
                    <h3 className="line-clamp-2 text-base font-semibold leading-snug text-white sm:text-lg">
                      {event.title}
                    </h3>

                    {/* Event Details */}
                    <div className="mt-3 space-y-2 border-t border-white/20 pt-3">

                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[10px] text-white/50 sm:text-xs">
                          Buka Pendaftaran
                        </span>
                        <span className="text-right text-[10px] font-medium text-white/90 sm:text-xs">
                          {formatDate(event.registrationOpen)}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[10px] text-white/50 sm:text-xs">
                          Tutup Pendaftaran
                        </span>
                        <span className="text-right text-[10px] font-medium text-white/90 sm:text-xs">
                          {formatDate(event.registrationClose)}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[10px] text-white/50 sm:text-xs">
                          Tanggal Event
                        </span>
                        <span className="text-right text-[10px] font-medium text-white/90 sm:text-xs">
                          {formatDate(event.eventDate)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 border-t border-white/20 pt-2">
                        <span className="text-xs text-white/60">
                          Biaya Pendaftaran
                        </span>
                        <span className="text-xs font-semibold text-white sm:text-sm">
                          {formatPrice(event.fee)}
                        </span>
                      </div>

                    </div>

                  </div>
                </article>
              );
            })}

          </div>
        </section>

        {/* Footer */}
        <footer className="mt-14 border-t border-white/10 py-6 text-center">
          <p className="text-xs text-white/40">
            © 2026 DaftarINhub. Designed with Liquid Glass Experience.
          </p>
        </footer>

      </div>
    </main>
  );
}
