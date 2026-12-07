/** Real macOS app artwork, clipped to the squircle shape the Dock expects. */
export default function LogoImage({ src, alt, className = 'h-full w-full', zoom = 1.04 }) {
  return (
    <span className={`${className} relative block overflow-hidden rounded-[23%]`}>
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ transform: `scale(${zoom})` }}
      />
    </span>
  );
}
