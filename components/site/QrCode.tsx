'use client';

import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';

type QrCodeProps = {
  url: string;
  size?: number;
  alt?: string;
  className?: string;
};

export function QrCode({ url, size = 128, alt = 'QR code', className = '' }: QrCodeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    if (!canvasRef.current) return;
    QRCode.toDataURL(url, {
      width: size * 2,
      margin: 2,
      color: { dark: '#0A0A0A', light: '#FFFFFF' },
      errorCorrectionLevel: 'M',
    })
      .then(setDataUrl)
      .catch(() => {});
  }, [url, size]);

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className={`inline-block ${className}`}
      aria-label={alt}
    >
      {dataUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={dataUrl}
          alt={alt}
          width={size}
          height={size}
          className="block rounded-sm bg-white p-2"
          style={{ imageRendering: 'pixelated' }}
        />
      ) : (
        <canvas
          ref={canvasRef}
          width={size}
          height={size}
          className="hidden"
        />
      )}
    </a>
  );
}
