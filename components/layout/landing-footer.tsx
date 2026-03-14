import Link from 'next/link';
import { HeartPulse, Github, Twitter, Linkedin } from 'lucide-react';

export function LandingFooter() {
  const footerLinks = [
    {
      title: 'Product',
      links: [
        { name: 'Features', href: '#' },
        { name: 'Pricing', href: '#' },
        { name: 'Integrations', href: '#' },
        { name: 'Changelog', href: '#' },
      ],
    },
    {
      title: 'Solutions',
      links: [
        { name: 'For Surgeons', href: '#' },
        { name: 'For Hospitals', href: '#' },
        { name: 'For Clinics', href: '#' },
        { name: 'Security', href: '#' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Documentation', href: '#' },
        { name: 'Help Center', href: '#' },
        { name: 'Blog', href: '#' },
        { name: 'Case Studies', href: '#' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About', href: '#' },
        { name: 'Careers', href: '#' },
        { name: 'Contact', href: '#' },
        { name: 'Privacy Policy', href: '#' },
      ],
    },
  ];

  return (
    <footer className="border-t border-[#E9DED5] bg-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-12">
          
          <div className="col-span-2 lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary text-white shadow-sm">
                <HeartPulse className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-[#1E1915]">
                Surgi<span className="text-primary">Flow</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              AI-powered surgical workflow management platform to optimize operating rooms, reduce delays, and improve patient outcomes.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-[#FDF3ED] flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors duration-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#FDF3ED] flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#FDF3ED] flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors duration-300">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {footerLinks.map((column) => (
            <div key={column.title} className="col-span-1 lg:col-span-1">
              <h3 className="text-sm font-semibold text-[#1E1915] mb-4 uppercase tracking-wider">{column.title}</h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href as any}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-[#E9DED5] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} SurgiFlow Platform. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
