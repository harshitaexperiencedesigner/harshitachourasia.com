/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "framerusercontent.com" }],
  },
  // Projects archived under NDA: old links land on the project list instead of a 404
  async redirects() {
    return [
      { source: "/projects/msil-footlight-app", destination: "/projects", permanent: false },
      { source: "/projects/vida-wireless-charging-kiosk", destination: "/projects", permanent: false },
    ]
  },
}
export default nextConfig
