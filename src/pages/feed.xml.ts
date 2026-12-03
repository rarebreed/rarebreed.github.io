import type { APIContext } from 'astro';
import { generateRssResponse } from '../lib/rss';

export function GET(context: APIContext) {
  return generateRssResponse(context);
}
