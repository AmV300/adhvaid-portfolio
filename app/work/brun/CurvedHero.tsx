export default function CurvedHero() {
  return (
    <div className="screen">
      <picture>
        <source media="(max-width: 760px)" srcSet="/images/brun/arc-mobile.webp" />
        {/* The two pre-rendered curves have different aspect ratios. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/brun/arc.webp" width={2172} height={900} fetchPriority="high"
          alt="A group of people in a Tamil street, framed by garlands, a temple tower and slashes of red" />
      </picture>
    </div>
  );
}
