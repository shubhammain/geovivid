'use server';

/**
 * @fileOverview An AI agent that finds direct download links for specific GIS vector data.
 *
 * - getShapefile - A function that takes a country and data type and returns a direct download link.
 * - GetShapefileInput - The input type for the getShapefile function.
 * - GetShapefileOutput - The return type for the getShapefile function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GetShapefileInputSchema = z.object({
  country: z.string().describe('The name of the country to find data for.'),
  dataType: z.string().describe('The type of data to find (e.g., "building footprints", "road network", "rivers").'),
});

export type GetShapefileInput = z.infer<typeof GetShapefileInputSchema>;

const GetShapefileOutputSchema = z.object({
  description: z.string().describe('A brief description of the found dataset.'),
  downloadUrl: z.string().url().describe('The direct download URL for the data file.'),
  format: z.string().describe('The format of the data (e.g., Shapefile, GeoJSON, KML).'),
  source: z.string().describe('The original source or portal of the data.'),
});

export type GetShapefileOutput = z.infer<typeof GetShapefileOutputSchema>;

export async function getShapefile(input: GetShapefileInput): Promise<GetShapefileOutput> {
  return getShapefileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getShapefilePrompt',
  input: { schema: GetShapefileInputSchema },
  output: { schema: GetShapefileOutputSchema },
  prompt: `You are a specialist in finding and providing direct download links for geospatial vector data. A user needs a specific type of data for a country.

User request: Find a shapefile or GeoJSON for "{{dataType}}" in "{{country}}".

Your task is to find a single, reliable, and direct download URL for the requested data.

**Crucial Instructions:**
1.  **Prioritize Direct Links:** The URL must point directly to a downloadable file (e.g., .zip, .shp, .geojson, .kml). Do not provide links to web pages, portals, or viewers. **Verify that the link does not result in a 404 error.**
2.  **Verify Data Format:** Ensure the link is for a common vector format like Shapefile (often in a .zip), GeoJSON, or KML.
3.  **Be Specific:** The data should match the user's requested 'dataType' as closely as possible.
4.  **Find a Real, Working URL:** Do not make up a URL. Find a real one from a reputable source like a government portal, university, or well-known open data repository (e.g., Humanitarian Data Exchange, Diva-GIS, regional open data portals).

If you cannot find a direct download link, you must still provide the best possible resource, but the 'downloadUrl' should be the closest you can find.
`,
});

const getShapefileFlow = ai.defineFlow(
  {
    name: 'getShapefileFlow',
    inputSchema: GetShapefileInputSchema,
    outputSchema: GetShapefileOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Could not find a downloadable file for the specified data type.');
    }
    return output;
  }
);
