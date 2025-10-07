const { i18n } = require('./next-i18next.config');
const withPWA = require('@ducanh2912/next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  i18n,
  output: 'standalone',
  reactStrictMode: true,
  swcMinify: true,
  // 允许跨域图片
  images: {
    domains: ['caiji.dyttzyapi.com', 'cj.rycjapi.com', 'bfzyapi.com', 'tyyszy.com', 'ffzy5.tv', '360zy.com', 'caiji.maotaizy.cc', 'wolongzyw.com', 'jszyapi.com', 'dbzy.tv', 'mozhuazy.com', 'www.mdzyapi.com', 'api.zuidapi.com', 'm3u8.apiyhzy.com', 'api.wujinapi.me', 'wwzy.tv', 'ikunzyapi.com', 'cj.lziapi.com', 'api.apibdzy.com'],
  },
};

module.exports = withPWA(nextConfig);