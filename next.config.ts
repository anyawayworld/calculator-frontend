import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js がプロジェクトルートを誤認識しないように指定
  outputFileTracingRoot: __dirname,

  // 他にオプションを追加したければここに
};

export default nextConfig;
