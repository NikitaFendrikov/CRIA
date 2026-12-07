export default {
  async rewrites() {
    return { fallback: [{ source: "/FAQ", destination: "/faq" }] };
  },
};