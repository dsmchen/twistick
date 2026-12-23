import 'server-only';
import type { RichTextContent } from '@graphcms/rich-text-types';
import { cacheLife } from 'next/cache';
import { QUERIES } from './hygraph';

type TwistickMetadata = { title: string | null; description: string | null };
type HomePage = {
  heading: string | null;
  subheading: string | null;
  richText: { raw: RichTextContent } | null;
};

export async function getTwistickMetadata(): Promise<TwistickMetadata | null> {
  const res = await QUERIES.twistickMetadata.$send();

  return (res?.metadata as TwistickMetadata | null | undefined) ?? null;
}

export async function getHomePage(): Promise<HomePage | null> {
  'use cache';
  cacheLife('minutes');

  const res = await QUERIES.homePage.$send();

  return (res?.page as HomePage | null | undefined) ?? null;
}
