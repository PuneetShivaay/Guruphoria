import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';

/**
 * Share card for /labs (WhatsApp, LinkedIn, X). Built at build time from the
 * same poster frame the page uses, so the preview matches what visitors see.
 */

export const alt = 'GuruphoriaLabs — free interactive labs. Predict, watch, experiment.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const poster = await readFile(path.join(process.cwd(), 'public/video/labsintro-poster.png'));
  const posterSrc = `data:image/png;base64,${poster.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #0d539b 0%, #0a3a6e 100%)',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', width: 540, flexShrink: 0 }}>
          <div
            style={{
              fontSize: 22,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: '#7dd3fc',
              fontWeight: 700,
            }}
          >
            Guruphoria
          </div>
          <div style={{ marginTop: 20, fontSize: 60, fontWeight: 800, lineHeight: 1.05 }}>
            GuruphoriaLabs
          </div>
          <div style={{ marginTop: 24, fontSize: 34, lineHeight: 1.3, color: 'rgba(255,255,255,0.8)' }}>
            Don&rsquo;t just watch. Run the code.
          </div>
          <div style={{ marginTop: 32, fontSize: 22, color: '#7dd3fc', fontWeight: 600 }}>
            Free · No sign-up required
          </div>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders <img> directly */}
        <img
          src={posterSrc}
          width={500}
          height={309}
          alt=""
          style={{ flexShrink: 0, borderRadius: 20, boxShadow: '0 24px 70px rgba(0,0,0,0.45)' }}
        />
      </div>
    ),
    size,
  );
}
