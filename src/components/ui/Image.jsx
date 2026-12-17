import { useCallback, useState } from "react";
import { getSrcSet } from "@/lib/image";

const FILL_STYLE = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
};

/**
 * Responsive image. `fill` stretches it over its positioned parent, `priority`
 * loads it immediately, and `blurDataURL` shows a preview until it has loaded.
 */
export function Image({
  src,
  alt,
  fill = false,
  priority = false,
  loading,
  sizes = "100vw",
  blurDataURL,
  style,
  onLoad,
  ...rest
}) {
  const [loadedSrc, setLoadedSrc] = useState(null);

  // The browser may finish loading before React attaches onLoad.
  const ref = useCallback(
    (node) => {
      if (node?.complete && node.naturalWidth > 0) setLoadedSrc(src);
    },
    [src],
  );

  const showBlur = blurDataURL && loadedSrc !== src;

  return (
    <img
      ref={ref}
      alt={alt}
      loading={loading ?? (priority ? "eager" : "lazy")}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      sizes={sizes}
      srcSet={getSrcSet(src)}
      src={src}
      onLoad={(event) => {
        setLoadedSrc(src);
        onLoad?.(event);
      }}
      style={{
        ...(fill ? FILL_STYLE : null),
        ...(showBlur
          ? {
              backgroundImage: `url("${blurDataURL}")`,
              backgroundSize: "cover",
              backgroundPosition: style?.objectPosition ?? "center",
            }
          : null),
        ...style,
      }}
      {...rest}
    />
  );
}
