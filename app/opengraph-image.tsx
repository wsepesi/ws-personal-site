import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fullName, siteTitle } from '@/lib/content'

export const alt = siteTitle
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  const prata = await readFile(path.join(process.cwd(), 'app/fonts/Prata-Regular.ttf'))

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          padding: 48,
          background: '#f6ecd5', // The page background flattened onto white
          color: 'black',
          fontFamily: 'Prata',
        }}
      >
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 64px',
            border: '2px solid black',
          }}
        >
          <div style={{ fontSize: 76 }}>{siteTitle.toLowerCase()}</div>
          <div style={{ fontSize: 36, marginTop: 28 }}>{fullName}</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Prata', data: prata, style: 'normal', weight: 400 }] }
  )
}
