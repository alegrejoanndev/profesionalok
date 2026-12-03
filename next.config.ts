import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  serverExternalPackages: ['pg', 'sharp'],
  // Permite que la prueba automática (npm run test:webhook) use una carpeta de compilación separada
  // Contacto se unificó con Quiénes somos
  async redirects() {
    return [{ source: '/contacto', destination: '/quienes-somos#contacto', permanent: true }];
  },
  distDir: process.env.NEXT_DIST_DIR ?? '.next',
};

export default nextConfig;
