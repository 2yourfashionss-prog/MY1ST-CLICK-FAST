import { useMemo } from 'react';
import QRCode from 'qrcode';

interface ScannableQrCodeProps {
  /** Exact URL or text payload to encode into a real ISO 18004 scannable QR matrix. */
  value: string;
  /** Accessible description for screen readers. */
  ariaLabel?: string;
  /** Number of white quiet-zone modules around the QR matrix (recommended >= 2). */
  quietZone?: number;
  className?: string;
}

/**
 * Renders a 100% genuine, standards-compliant ISO 18004 scannable QR code
 * synchronously as crisp, distortion-free SVG vector geometry on a pure white
 * background with an unobstructed quiet zone.
 */
export function ScannableQrCode({
  value,
  ariaLabel = 'Scannable QR code for Click-Fast Technology',
  quietZone = 2,
  className = 'w-full h-full block',
}: ScannableQrCodeProps) {
  const { viewBoxSize, pathData } = useMemo(() => {
    const safeValue = value.trim() || 'https://wa.me/917020136077';
    const qr = QRCode.create(safeValue, { errorCorrectionLevel: 'M' });
    const count = qr.modules.size;
    const commands: string[] = [];

    // Group adjacent horizontal dark modules into crisp run-length rectangles
    // for minimal DOM size and zero sub-pixel seam artifacts.
    for (let row = 0; row < count; row++) {
      let col = 0;
      while (col < count) {
        if (qr.modules.get(row, col)) {
          const startCol = col;
          while (col < count && qr.modules.get(row, col)) {
            col++;
          }
          const runWidth = col - startCol;
          commands.push(
            `M${startCol + quietZone} ${row + quietZone}h${runWidth}v1h-${runWidth}z`
          );
        } else {
          col++;
        }
      }
    }

    return {
      viewBoxSize: count + quietZone * 2,
      pathData: commands.join(''),
    };
  }, [value, quietZone]);

  return (
    <svg
      viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
      className={className}
      role="img"
      aria-label={ariaLabel}
      shapeRendering="crispEdges"
    >
      <rect width={viewBoxSize} height={viewBoxSize} fill="#FFFFFF" />
      <path d={pathData} fill="#111111" />
    </svg>
  );
}
