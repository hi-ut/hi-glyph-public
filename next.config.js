// https://zenn.dev/duo3/articles/dbb8115309059e
const dns = require("dns");
dns.setDefaultResultOrder("ipv4first");

const createNextIntlPlugin = require("next-intl/plugin");
const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {},
  },
  compiler: {
    removeConsole: true,
  },
  transpilePackages: ["kage-editor-comp"],
};

module.exports = withNextIntl(nextConfig);
