import { Twitter, Linkedin, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';

const socialLinks = [
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
];

export default function SocialLinks() {
  return (
    <div className="flex items-center space-x-2">
      <p className="text-sm text-muted-foreground">Connect with me:</p>
      {socialLinks.map((link) => (
        <Button key={link.name} variant="ghost" size="icon" asChild>
          <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.name}>
            <link.icon className="h-5 w-5 text-muted-foreground transition-colors hover:text-accent" />
          </a>
        </Button>
      ))}
    </div>
  );
}
