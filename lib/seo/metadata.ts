import type { Metadata } from "next";

export const SITE_URL = "https://psicologojeffersonbastidas.com";
export const AUTHOR_NAME = "Jefferson Bastidas Mejía";
export const DEFAULT_SOCIAL_IMAGE = "/images/jefferson-bastidas-psicologo-manizales.webp";

interface SeoMetadataInput {
  title: string;
  description: string;
  path: string;
}

export function buildSeoMetadata({
  title,
  description,
  path,
}: SeoMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    authors: [{ name: AUTHOR_NAME }],
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Jefferson Bastidas Psicólogo",
      locale: "es_CO",
      type: "website",
      images: [
        {
          url: DEFAULT_SOCIAL_IMAGE,
          width: 1200,
          height: 1800,
          alt: "Jefferson Bastidas Mejía, psicólogo en Manizales y psicoterapia online",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_SOCIAL_IMAGE],
    },
  };
}
