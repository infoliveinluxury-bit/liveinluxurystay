interface PolaroidStickerProps {
  src: string;
  className?: string;
  tapeClass?: string;
}

export default function PolaroidSticker({
  src,
  className = "",
  tapeClass = "bg-[#ff7000]/35",
}: PolaroidStickerProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none bg-white p-1 pb-2.5 sm:p-1.5 sm:pb-3.5 rounded-lg shadow-md border border-[#e6ddd3]/80 w-13 sm:w-20 opacity-90 ${className}`}
    >
      <span
        className={`block w-5 sm:w-7 h-1.5 sm:h-2 -mt-2 sm:-mt-2.5 mx-auto mb-1 rounded-xs ${tapeClass}`}
      />
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        className="w-full h-8 sm:h-14 object-cover rounded-xs"
      />
    </div>
  );
}
