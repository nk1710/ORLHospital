/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  output: "standalone",
  experimental: {
    cpus: 1,
    workerThreads: false,
    webpackBuildWorker: false,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "https",
        hostname: "www.drdhirendrasinghkushwah.in",
      },
      {
        protocol: "https",
        hostname: "drdhirendrasinghkushwah.in",
      },
      {
        protocol: "https",
        hostname: "www.drdhirendrasinghkushwah.com",
      },
      {
        protocol: "https",
        hostname: "drdhirendrasinghkushwah.com",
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
            value: "drdhirendrasinghkushwah.in",
          },
        ],
        destination: "https://www.drdhirendrasinghkushwah.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.drdhirendrasinghkushwah.in",
          },
        ],
        destination: "https://www.drdhirendrasinghkushwah.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "drdhirendrasinghkushwah.com",
          },
        ],
        destination: "https://www.drdhirendrasinghkushwah.com/:path*",
        permanent: true,
      },
      {
        source: "/specialities/ent-and-gynae-clinic",
        destination: "/",
        permanent: true,
      },
      {
        source: "/head-neck-surgery",
        destination: "/specialities/head-neck-surgery",
        permanent: true,
      },
      {
        source: "/septoplasty",
        destination: "/specialities/septoplasty",
        permanent: true,
      },
      {
        source: "/nose-sinus-rhinology",
        destination: "/specialities/nose-sinus-rhinology",
        permanent: true,
      },
      {
        source: "/mastoidectomy",
        destination: "/specialities/mastoidectomy",
        permanent: true,
      },
      {
        source: "/skull-base-surgery",
        destination: "/specialities/skull-base-surgery",
        permanent: true,
      },
      {
        source: "/stapedotomy",
        destination: "/specialities/stapedotomy-surgery",
        permanent: true,
      },
      {
        source: "/tonsillectomy-surgery",
        destination: "/specialities/tonsillectomy-surgery",
        permanent: true,
      },
      {
        source: "/pediatric-ent",
        destination: "/specialities/pediatric-ent",
        permanent: true,
      },
      {
        source: "/laryngology",
        destination: "/specialities/laryngology",
        permanent: true,
      },
      {
        source: "/conditions/head-neck",
        destination: "/specialities/head-neck-surgery",
        permanent: true,
      },
      {
        source: "/conditions/nose-sinus-treatment",
        destination: "/conditions/nose-sinus",
        permanent: true,
      },
      {
        source: "/conditions/voice-throat",
        destination: "/conditions/voice-throat-disorders-treatment-delhi",
        permanent: true,
      },
      {
        source: "/blog.html",
        destination: "/featuredblog",
        permanent: true,
      },
      {
        source: "/contact.html",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/about.html",
        destination: "/about/drdhirendrasinghkushwah",
        permanent: true,
      },
      {
        source: "/gallery.html",
        destination: "/gallery",
        permanent: true,
      },
      {
        source: "/facilities.html",
        destination: "/facilities",
        permanent: true,
      },
      {
        source: "/best-ent-doctor-jasola-delhi.html",
        destination: "/location/jasola",
        permanent: true,
      },
      {
        source: "/best-ent-doctor-cr-park-delhi.html",
        destination: "/location/cr-park",
        permanent: true,
      },
      {
        source: "/best-ent-doctor-south-delhi.html",
        destination: "/location/arjun-nagar",
        permanent: true,
      },
      {
        source: "/best-ent-doctor-palwal-haryana.html",
        destination: "/location/palwal",
        permanent: true,
      },
      {
        source: "/conditions/hearing-loss",
        destination: "/conditions/hearingloss",
        permanent: true,
      },
      {
        source: "/conditions/ear-infection",
        destination: "/conditions/ear-infections",
        permanent: true,
      },
      {
        source: "/problems",
        destination: "/conditions/ear-infections",
        permanent: true,
      },
      {
        source: "/city",
        destination: "/location",
        permanent: true,
      },
      {
        source: "/treatment",
        destination: "/conditions/sinusitis",
        permanent: true,
      },
      {
        source: "/conditions/cholesteatoma",
        destination: "/specialities/mastoidectomy",
        permanent: true,
      },
      {
        source: "/services/cochlear-implant",
        destination: "/specialities/cochlear-hearing-implants",
        permanent: true,
      },
      {
        source: "/treatments/fess",
        destination: "/specialities/nose-sinus-rhinology",
        permanent: true,
      },
      {
        source: "/clinics/:slug",
        destination: "/location/:slug",
        permanent: true,
      },
      {
        source: "/ear",
        destination: "/specialities/otology",
        permanent: true,
      },
      {
        source: "/neuro-otology",
        destination: "/specialities/neuro-otology",
        permanent: true,
      },
      {
        source: "/login",
        destination: "/auth/login",
        permanent: true,
      },
      {
        source: "/ent-specialist-delhi",
        destination: "/about/drdhirendrasinghkushwah",
        permanent: true,
      },
      {
        source: "/treatment/sinus-treatment-delhi",
        destination: "/conditions/sinusitis",
        permanent: true,
      },
      {
        source: "/treatment/hearing-loss-treatment-delhi",
        destination: "/conditions/hearingloss",
        permanent: true,
      },
      {
        source: "/treatment/ear-infection-treatment-delhi",
        destination: "/conditions/ear-infections",
        permanent: true,
      },
      {
        source: "/surgery/cochlear-implant-delhi",
        destination: "/specialities/cochlear-hearing-implants",
        permanent: true,
      },
      {
        source: "/surgery/fess-surgery-delhi",
        destination: "/surgery/sinus-fess-cost-delhi",
        permanent: true,
      },
      {
        source: "/conditions/skull-base",
        destination: "/specialities/skull-base-surgery",
        permanent: true,
      },
      {
        source: "/conditions/throat-voice",
        destination: "/conditions/voice-throat-disorders-treatment-delhi",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
      {
        source: "/images/:path*",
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

