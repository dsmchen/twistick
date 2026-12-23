import 'server-only';

import { cacheLife } from 'next/cache';
import { QUERIES } from './hygraph';

type HomePage = { heading: string | null; subheading: string | null };

export async function getHomePage(): Promise<HomePage | null> {
  'use cache';
  cacheLife('minutes');

  const res = await QUERIES.homePage.$send();

  return (res?.page as HomePage | null | undefined) ?? null;
}
