import { WEEK_HOURS, hoursRangeLabel, jamaicaNow } from "../lib/hours";
import { whatsappChatUrl, WHATSAPP_DISPLAY } from "../lib/whatsapp";

const LAT = 18.2226;
const LNG = -78.132;
const MAP_EMBED = `https://www.google.com/maps?q=${LAT},${LNG}&z=16&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${LAT},${LNG}`;

export default function Visit() {
  const today = jamaicaNow().day;

  return (
    <section id="visit" className="bg-cream-100 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-display text-sm uppercase tracking-[0.3em] text-olive-600">
          Come through
        </p>
        <h2 className="mt-2 font-display text-4xl font-semibold text-wood-900 sm:text-5xl">
          Visit Us
        </h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-cream-200 shadow-sm">
            <iframe
              title="Savanna Café on Google Maps"
              src={MAP_EMBED}
              className="h-72 w-full sm:h-full sm:min-h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-3xl border border-cream-200 bg-cream-50 p-6">
              <h3 className="font-display text-xl font-semibold text-wood-900">
                Savanna Café
              </h3>
              <p className="mt-2 text-wood-600">
                10 Lewis Street, Savanna-la-Mar
                <br />
                Westmoreland, Jamaica
                <br />
                <span className="text-sm text-wood-500">
                  Near Royale Medical Centre
                </span>
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={whatsappChatUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-olive-600 px-5 py-2 text-sm font-medium text-cream-50 transition hover:bg-olive-700"
                >
                  WhatsApp {WHATSAPP_DISPLAY}
                </a>
                <a
                  href="tel:+18763778962"
                  className="rounded-full border border-wood-800/20 px-5 py-2 text-sm font-medium text-wood-800 transition hover:bg-cream-200"
                >
                  Call
                </a>
                <a
                  href={MAP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-wood-800/20 px-5 py-2 text-sm font-medium text-wood-800 transition hover:bg-cream-200"
                >
                  Directions
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-cream-200 bg-cream-50 p-6">
              <h3 className="font-display text-xl font-semibold text-wood-900">
                Opening hours
              </h3>
              <table className="mt-3 w-full text-sm">
                <tbody>
                  {WEEK_HOURS.map((d) => (
                    <tr
                      key={d.day}
                      className={
                        d.day === today
                          ? "font-semibold text-olive-700"
                          : "text-wood-600"
                      }
                    >
                      <td className="py-1.5">{d.label}</td>
                      <td className="py-1.5 text-right">{hoursRangeLabel(d)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
