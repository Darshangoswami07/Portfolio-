export const site = {
  name: 'Darshan Goswami',
  title: 'Full Stack Developer | MERN Stack Developer',
  role: 'Full Stack Developer',
  location: 'New Delhi, India',
  email: 'goswamidarshan12345@gmail.com',
  linkedin: 'https://linkedin.com/in/darshan-goswami-b09137222',
  github: 'https://github.com/Darshangoswami07',
  url: 'https://portfolio-rouge-ten-ric6b2uei5.vercel.app',
} as const;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || site.url;
