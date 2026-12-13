import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.psicologojeffersonbastidas.com",
          },
        ],
        destination: "https://psicologojeffersonbastidas.com/:path*",
        permanent: true,
      },
      {
        source: "/riesgo-psicosocial-empresas",
        destination: "/",
        permanent: true,
      },
      {
        source:
          "/blog/psicoterapia-online-en-colombia-pereira-armenia-medellin-bogota-ejecafetero",
        destination: "/psicoterapia-online",
        permanent: true,
      },
      {
        source: "/psicologo-online-armenia",
        destination: "/psicoterapia-online",
        statusCode: 301,
      },
      {
        source: "/psicologo-online-medellin",
        destination: "/psicoterapia-online",
        statusCode: 301,
      },
      {
        source: "/psicologo-online-bogota",
        destination: "/psicoterapia-online",
        statusCode: 301,
      },
      {
        source: "/psicologo-online-cali",
        destination: "/psicoterapia-online",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif)",
        locale: false,
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
