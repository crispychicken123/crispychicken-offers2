
export default function OfferCard({ offer }) {
  const shareText = encodeURIComponent(`🔥 ${offer.title} — ${offer.price}\n${offer.description}\nOrder: https://wa.me/971509021993`);
  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-rose-700">{offer.title}</h3>
        {offer.tag === "today" ? <span className="badge">Today</span> : null}
      </div>
      <p className="text-gray-600">{offer.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-green-600 font-semibold">{offer.price}</span>
        <div className="flex gap-2">
          <a
            className="btn btn-primary"
            href={`https://wa.me/971509021993?text=${encodeURIComponent("Hello! I want to order: " + offer.title)}`}
            target="_blank" rel="noopener"
            aria-label={`Order ${offer.title} on WhatsApp`}
          >
            Order via WhatsApp
          </a>
          <a
            className="btn btn-outline"
            href={`https://wa.me/?text=${shareText}`}
            target="_blank" rel="noopener"
            aria-label={`Share ${offer.title}`}
          >
            Share
          </a>
        </div>
      </div>
    </div>
  );
}
