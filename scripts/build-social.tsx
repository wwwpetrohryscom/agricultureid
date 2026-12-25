import React from 'react';
import { ImageResponse } from 'next/og';
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, basename } from 'node:path';
import { dimensions, socialImage } from '../lib/seo/social';
import { SITE } from '../lib/site';

// Read Next's final metadata so any new section, story or editorial page
// gets the same asset in Open Graph, Twitter and the static Worker export.
function content(html: string, key: string) {
  const value = html.match(
    new RegExp('<meta (?:property|name)="' + key + '" content="([^"]*)"'),
  )?.[1];
  if (!value) throw new Error('Missing ' + key);
  return value.replace(
    /&(amp|quot|lt|gt|#x27|#39);/g,
    (_, name: string) =>
      ({ amp: '&', quot: '"', lt: '<', gt: '>', '#x27': "'", '#39': "'" })[
        name
      ]!,
  );
}

function Landscape({ sun }: { sun: string }) {
  return (
    <svg width="410" height="630" viewBox="0 0 410 630">
      <rect width="410" height="630" fill="#dbe4c4" />
      <circle cx="268" cy="210" r="118" fill={sun} />
      <path d="M0 279 Q108 205 252 300 L410 276 V630 H0Z" fill="#a2b568" />
      <path d="M0 348 Q195 257 410 239 V630 H0Z" fill="#6c915c" />
      <path d="M0 292 Q236 305 410 447 V630 H0Z" fill="#3c714d" />
      <path d="M0 432 Q182 343 410 329 V630 H0Z" fill="#204f3f" />
      {Array.from({ length: 14 }, (_, i) => (
        <path
          key={i}
          d={
            'M ' +
            (149 + i * 17) +
            ' 361 Q ' +
            (30 + i * 32) +
            ' 408 ' +
            (-320 + i * 78) +
            ' 636'
          }
          fill="none"
          stroke="#719664"
          strokeWidth="5"
        />
      ))}
      <path d="M0 478 Q215 511 410 623 V630 H0Z" fill="#103b30" />
      <g transform="translate(40 79) rotate(-13 110 247)" fill="#123d32">
        <path d="M110 449 V106" stroke="#123d32" strokeWidth="8" />
        <path d="M110 113 Q74 81 110 0 Q146 81 110 113" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={'translate(0 ' + 43 * i + ')'}>
            <path d="M111 149 Q55 144 47 74 Q104 94 111 149" />
            <path d="M109 149 Q165 144 173 74 Q116 94 109 149" />
          </g>
        ))}
        <path d="M112 410 Q24 375 14 279 Q82 305 112 410 M110 427 Q198 375 208 286 Q140 315 110 427" />
      </g>
    </svg>
  );
}

async function render(title: string, label: string) {
  const size =
    title.length > 100
      ? 37
      : title.length > 85
        ? 43
        : title.length > 61
          ? 51
          : title.length > 43
            ? 58
            : 65;
  const res = new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        background: '#103b30',
        color: '#fffbed',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: 790,
          padding: '55px 58px 49px 64px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            fontSize: 34,
            letterSpacing: -1,
          }}
        >
          <svg width="46" height="46" viewBox="0 0 48 48">
            <circle
              cx="24"
              cy="24"
              r="22"
              stroke="#e8bd67"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M10 33 Q24 24 38 33 M24 28 L24 14"
              stroke="#dbe4c4"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M24 24 Q13 25 12 14 Q23 14 24 24 M24 19 Q24 8 35 9 Q35 19 24 19"
              fill="#dbe4c4"
            />
          </svg>
          <span style={{ marginLeft: 14 }}>AgricultureID</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span
            style={{
              color: '#e4c47e',
              fontSize: 20,
              letterSpacing: 3,
              marginBottom: 22,
            }}
          >
            {label.toUpperCase()}
          </span>
          <div
            style={{
              fontSize: size,
              letterSpacing: -1.6,
              lineHeight: 1.13,
              wordBreak: 'break-word',
            }}
          >
            {title}
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            borderTop: '1px solid #6d8d77',
            paddingTop: 20,
            color: '#cce0bd',
            fontSize: 22,
          }}
        >
          agricultureid.com
        </div>
      </div>
      <Landscape
        sun={['#f5c354', '#f79259', '#efb370', '#ed9662'][label.length % 4]!}
      />
    </div>,
    dimensions,
  );
  return Buffer.from(await res.arrayBuffer());
}

function checkImage(png: Buffer, file: string) {
  if (
    png.length < 24 ||
    png.toString('hex', 0, 8) !== '89504e470d0a1a0a' ||
    png.readUInt32BE(16) !== dimensions.width ||
    png.readUInt32BE(20) !== dimensions.height
  )
    throw new Error('Invalid PNG ' + file);
}

async function build() {
  const dir = join('out', 'social'),
    cache = join('.next', 'cache', 'social');
  for (const folder of [dir, cache]) mkdirSync(folder, { recursive: true });
  const sitemap = readFileSync('out/sitemap.xml', 'utf8');
  const seen = new Set<string>();
  let generated = 0;
  // Utility pages also need a generic preview when shared. Their private
  // content is never available to this static build or an image renderer.
  const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1]);
  urls.push(
    SITE.url + '/compare/custom',
    SITE.url + '/my-agricultureid',
    SITE.url + '/search',
  );
  for (const loc of urls) {
    if (!loc?.startsWith(SITE.url + '/'))
      throw new Error('Unexpected canonical ' + loc);
    const path = loc.slice(SITE.url.length);
    const html = readFileSync(
      join('out', path === '/' ? 'index.html' : path + '.html'),
      'utf8',
    ).split('</head>')[0]!;
    const title = content(html, 'og:image:alt');
    const { url } = socialImage(path, title);
    if (
      seen.has(url) ||
      content(html, 'og:image') !== url ||
      content(html, 'twitter:image') !== url ||
      content(html, 'twitter:image:alt') !== title ||
      content(html, 'og:image:width') !== '1200' ||
      content(html, 'og:image:height') !== '630'
    )
      throw new Error('Inconsistent social metadata for ' + path);
    const label =
      path.split('/')[1]?.replaceAll('-', ' ') || 'Agricultural reference';
    const file = basename(url),
      cached = join(cache, file);
    let png: Buffer;
    if (existsSync(cached)) {
      png = readFileSync(cached);
    } else {
      png = await render(title, label);
      checkImage(png, file);
      writeFileSync(cached, png);
      generated++;
    }
    checkImage(png, file);
    writeFileSync(join(dir, file), png);
    seen.add(url);
  }
  if (!seen.size) throw new Error('No social images found');
  console.log('Social PNGs verified', seen.size, 'newly rendered', generated);
}
build().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
