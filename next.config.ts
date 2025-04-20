import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  sassOptions: {
    includePaths: ['.'],
  },
  images: {
    domains: ['khrmfzezrwjplqgzjsej.supabase.co'],
  },
  // Ignora erros de ESLint durante o build
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Ignora erros de TypeScript durante o build
  typescript: {
    ignoreBuildErrors: true,
  },
  compiler: {
    removeConsole: true
},
  // Permitir erros de output
  output: 'standalone',
  // Forçar build mesmo com warnings
  poweredByHeader: false,
  // Ignorar erros de tamanho de página
  experimental: {
    largePageDataBytes: 512 * 100000, // 50MB
  },
};

export default nextConfig;;