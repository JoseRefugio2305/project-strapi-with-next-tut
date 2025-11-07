import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,//cachea los componentes para mejorar el rendimiento, para que no se hagan peticiones innecesarias
};

export default nextConfig;
