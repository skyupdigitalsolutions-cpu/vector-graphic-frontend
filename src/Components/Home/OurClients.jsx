const styles = `
  .logo-card {
    position: relative;
    overflow: hidden;
    border-radius: 16px;
    padding: 22px 20px;
    background-color: #fff;
    transition: transform .45s cubic-bezier(.2,.7,.2,1),
                box-shadow .45s cubic-bezier(.2,.7,.2,1);
    will-change: transform;
  }
  .logo-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 22px 30px -20px rgba(201,32,32,.45),
                0 4px 14px -6px rgba(0,0,0,.12);
  }

  /* logo: clearly muted at rest, bold + full colour on hover */
  .logo-img {
    filter: grayscale(1);
    opacity: .60;
    transition: filter .45s ease, opacity .45s ease, transform .45s cubic-bezier(.2,.7,.2,1);
    will-change: transform, filter, opacity;
  }
  .logo-card:hover .logo-img {
    filter: grayscale(0);
    opacity: 1;
    transform: scale(1.1);
  }

  /* brand-red accent bar that grows from the centre on hover
     (a strong, on-brand cue that works no matter the logo's own colours) */
  .logo-card::after {
    content: "";
    position: absolute;
    left: 50%;
    bottom: 12px;
    height: 3px;
    width: 0;
    border-radius: 3px;
    background: #C92020;
    transform: translateX(-50%);
    transition: width .45s cubic-bezier(.2,.7,.2,1);
    pointer-events: none;
  }
  .logo-card:hover::after {
    width: 46%;
  }

  /* subtle sheen that glides across on hover */
  .logo-card::before {
    content: "";
    position: absolute;
    top: 0;
    left: -120%;
    width: 55%;
    height: 100%;
    background: linear-gradient(
      120deg,
      transparent 0%,
      rgba(201,32,32,.08) 50%,
      transparent 100%
    );
    transform: skewX(-18deg);
    transition: left .7s cubic-bezier(.2,.7,.2,1);
    pointer-events: none;
  }
  .logo-card:hover::before {
    left: 130%;
  }

  @media (prefers-reduced-motion: reduce) {
    .logo-card, .logo-img, .logo-card::before, .logo-card::after { transition: none; }
    .logo-card:hover { transform: none; }
    .logo-card:hover .logo-img { transform: none; filter: grayscale(0); opacity: 1; }
    .logo-card:hover::before { left: -120%; }
    .logo-card:hover::after { width: 46%; }
  }
`;

const ROW1 = [
  { src: "/images/Aika.svg", alt: "Aika" },
  { src: "/images/Ayumeda.svg", alt: "Ayumeda" },
  { src: "/images/betelbatona.svg", alt: "Betel Botana" },
  { src: "/images/Biomylz.svg", alt: "Biomylz" },
  { src: "/images/BPRL.svg", alt: "BPRL" },
  { src: "/images/ITC.svg", alt: "ITC" },
];

const ROW2 = [
  { src: "/images/mediassist.svg", alt: "MediAssist" },
  { src: "/images/Milabs.svg", alt: "Milabs" },
  { src: "/images/Mylin.svg", alt: "Mylin" },
  { src: "/images/Reicuri.svg", alt: "Reicuri" },
  { src: "/images/Swisscore.svg", alt: "Swisscore" },
  { src: "/images/Tasmed.svg", alt: "Tasmed" },
];

const ROW3 = [
  { src: "/images/Thindifactory.svg", alt: "Thindi Factory" },
];

const LogoRow = ({ logos }) => (
  <div className="grid grid-cols-2 sm:grid-cols-6 py-2 px-10">
    {logos.map((logo, i) => (
      <div key={i} className="flex items-center justify-center px-4">
        <div className="logo-card">
          <img
            src={logo.src}
            alt={logo.alt}
            loading="lazy"
            className="logo-img h-28 w-auto object-contain "
          />
        </div>
      </div>
    ))}
  </div>
);

export default function OurClient() {
  return (
    <>
      <style>{styles}</style>
      <div className="bg-white py-2">
        <h3 className="text-black text-[20px] lg:text-[40px] font-semibold text-center font-poppins lg:py-[40px]">
          Our Clients
        </h3>
        <LogoRow logos={ROW1} />
        <LogoRow logos={ROW2} />
        <div className="hidden lg:block"><LogoRow logos={ROW3} /></div>
      </div>
    </>
  );
}