import { cropRecords, comparisonCrops } from '@/lib/calendars/explorer-data';

// One static JSON file per crop. No external API or runtime query.
export const dynamic = 'force-static';
export const dynamicParams = false;
export function generateStaticParams() {
  return comparisonCrops.map(({ crop }) => ({ file: crop + '.json' }));
}
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  const choice = comparisonCrops.find(({ crop }) => file === crop + '.json');
  if (!choice) return new Response(null, { status: 404 });
  return Response.json(cropRecords(choice.crop));
}
