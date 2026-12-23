import {
  countryRecords,
  explorerCountries,
} from '@/lib/calendars/explorer-data';

// One static JSON file per country. No external API or runtime query.
export const dynamic = 'force-static';
export const dynamicParams = false;
export function generateStaticParams() {
  return explorerCountries.map(({ code }) => ({ file: code + '.json' }));
}
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  const country = explorerCountries.find(({ code }) => file === code + '.json');
  if (!country) return new Response(null, { status: 404 });
  return Response.json(countryRecords(country.code));
}
