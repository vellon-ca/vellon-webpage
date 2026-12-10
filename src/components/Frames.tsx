import Image from "next/image";

/* Screenshot frames, drawn in code (the same frames as dispatch.vellon.ca's
   components/site/Frames.tsx). Send raw screenshots; the frame is added here.
   Served `unoptimized`: Next's optimizer re-compresses at q75 and blurs the
   small UI text. */

/* An iPhone with a Dynamic Island, in Pro Max proportions. Sized in container
   units of the phone itself so the bezel stays the same on any layout. */
export function PhoneFrame({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "(min-width: 1024px) 200px, 30vw",
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={`[container-type:inline-size] ${className}`}>
      <div className="rounded-[15cqw] bg-[#0b0b0c] p-[3.2cqw] shadow-[0_30px_60px_-20px_rgba(11,11,12,0.45)]">
        <div className="relative aspect-[440/956] overflow-hidden rounded-[12cqw] bg-[#0b0b0c]">
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} unoptimized className="object-cover object-top" />
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-[1.15%] aspect-[126/37] w-[28.6%] -translate-x-1/2 rounded-full bg-black"
          />
        </div>
      </div>
    </div>
  );
}

/* A dashboard screenshot: rounded, hairline, soft shadow. No browser chrome. */
export function ScreenFrame({
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
  sizes = "(min-width: 1240px) 600px, 100vw",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-[14px] border border-rule-2 bg-white shadow-[0_30px_60px_-30px_rgba(11,11,12,0.35)] ${className}`}>
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} unoptimized className="block h-auto w-full" />
    </div>
  );
}

/* Screenshots copied from vellon-dispatch-web/public/media (taken 2026-11-16
   on dev, seeded data). Re-copy from there when that site's captures change. */
export const SHOTS = {
  board: {
    src: "/media/board-ride.jpg",
    width: 2388,
    height: 1604,
    alt: "The Vellon Dispatch board with a ride open: driver, pickup, drop-off, fare and the route on the map",
  },
  passenger: {
    src: "/media/p-on-the-way.jpg",
    alt: "Vellon Dispatch passenger app: the driver on the way, moving on the map",
  },
  driver: {
    src: "/media/d-offer.jpg",
    alt: "Vellon Dispatch driver app: a new ride request with a countdown, accept or decline",
  },
};
