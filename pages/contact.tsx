import Hero from 'components/hero';
import Layout from 'components/Layout';
import Section from 'components/section';
import ChannelPill from 'components/ChannelPill';
import type { NextPage } from 'next';
import Link from 'next/link';
import { useState } from 'react';
import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';
import { FaXTwitter } from 'react-icons/fa6';

const channels = [
  {
    id: 'email',
    icon: FiMail,
    label: 'Email',
    href: 'mailto:parity_flame_3s@icloud.com',
    defaultExpanded: true,
  },
  {
    id: 'linkedin',
    icon: FiLinkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/XanderSelorm/',
    external: true,
  },
  {
    id: 'twitter',
    icon: FaXTwitter,
    label: 'X',
    href: 'https://www.twitter.com/XanderSelorm/',
    external: true,
  },
  {
    id: 'github',
    icon: FiGithub,
    label: 'GitHub',
    href: 'https://github.com/XanderSelorm',
    external: true,
  },
];


const Contact: NextPage = () => {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <Layout
      title="Contact"
      description="Get in touch with Alexander Selorm Kubi — available for freelance work, collaborations, and engineering opportunities."
      canonicalPath="/contact"
      footerHasBorderTop={false}
    >
      <Hero isFullHeight ghostWords={['CONNECT']} orbVariant="shifted">
        {/* Label */}
        <p className="text-sm font-medium tracking-widest text-primary mono_font">
          // Get in touch
        </p>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-extrabold tracking-tight leading-[1.05]">
          Let&apos;s build it{' '}
          <span className="text-primary">intentionally.</span>
        </h1>

        {/* Sub-copy */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed">
          Open to freelance projects, full-time roles, and interesting
          collaborations. Based in Accra, Ghana, and available remotely.
        </p>

        {/* Channel pill buttons */}
        <div className="grid w-full grid-cols-2 gap-2 pt-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
          {channels.map((channel) => (
            <ChannelPill
              key={channel.id}
              id={channel.id}
              icon={channel.icon}
              label={channel.label}
              href={channel.href}
              external={channel.external}
              defaultExpanded={channel.defaultExpanded}
              activeId={activeId}
              onHover={setActiveId}
            />
          ))}
        </div>
      </Hero>
    </Layout>
  );
};

export default Contact;
