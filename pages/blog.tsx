import Image from 'next/image';
import Link from 'next/link';
import type { GetStaticProps, NextPage } from 'next';
import { FiArrowUpRight } from 'react-icons/fi';
import Layout from 'components/Layout';
import Hero from 'components/hero';
import Section from 'components/section';

const DEVTO_USERNAME = 'xanderselorm';
const DEVTO_PROFILE = `https://dev.to/${DEVTO_USERNAME}`;

interface Post {
  id: number;
  title: string;
  description: string;
  url: string;
  coverImage: string | null;
  publishedAt: string;
  readingTime: number;
  tags: string[];
}

interface Props {
  posts: Post[];
}

// Fixed locale + UTC so the server-rendered date matches the client.
const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

const Blog: NextPage<Props> = ({ posts }) => {
  return (
    <Layout
      title="Blog"
      description="Articles by Alexander Selorm Kubi on frontend engineering, micro frontends, design and the craft of building software."
      canonicalPath="/blog"
    >
      <Hero ghostWords={['WRITE']} orbVariant="subtle" className="pb-0 min-h-[65dvh] justify-center">
        <p className="self-start text-start text-sm font-medium tracking-widest text-primary mono_font">
          // Blog
        </p>
        <h1 className="self-start text-start text-5xl sm:text-6xl lg:text-8xl font-extrabold tracking-tight leading-[1.05]">
          What I&apos;ve learned,{' '}
          <span className="whitespace-nowrap text-primary">written down.</span>
        </h1>
      </Hero>

      <Section className="pt-0" hasInnerContainerWidth={false}>
        {posts.length === 0 ? (
          <p className="self-start text-start text-lg text-foreground/80">
            Posts couldn&apos;t be loaded right now. You can read them all on{' '}
            <Link href={DEVTO_PROFILE} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
              dev.to
            </Link>
            .
          </p>
        ) : (
          <ul className="w-full divide-y divide-border text-start">
            {posts.map(post => (
              <li key={post.id} className="group relative py-8 first:pt-0 md:grid md:grid-cols-[1fr_280px] md:gap-10 md:items-center">
                <div className="space-y-3">
                  <p className="text-xs font-medium tracking-wider text-muted-foreground mono_font uppercase">
                    <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                    {' · '}
                    {post.readingTime} min read
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug transition-colors group-hover:text-primary">
                    <Link
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-ring"
                    >
                      {post.title}
                      <FiArrowUpRight className="ml-1.5 inline h-5 w-5 align-baseline opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    </Link>
                  </h2>
                  <p className="max-w-[65ch] text-base leading-relaxed text-foreground/80 line-clamp-2">
                    {post.description}
                  </p>
                  {post.tags.length > 0 && (
                    <ul className="flex flex-wrap gap-2 pt-1" aria-label="Tags">
                      {post.tags.map(tag => (
                        <li key={tag} className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
                          #{tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {post.coverImage && (
                  <div className="relative mt-5 aspect-[1000/420] w-full overflow-hidden rounded-xl bg-muted md:mt-0">
                    <Image
                      src={post.coverImage}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 280px, 100vw"
                      style={{ objectFit: 'cover' }}
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </Section>
    </Layout>
  );
};

interface DevToArticle {
  id: number;
  title: string;
  description: string;
  url: string;
  cover_image: string | null;
  published_at: string;
  reading_time_minutes: number;
  tag_list: string[];
}

export const getStaticProps: GetStaticProps<Props> = async () => {
  try {
    const res = await fetch(`https://dev.to/api/articles?username=${DEVTO_USERNAME}&per_page=100`);
    if (!res.ok) throw new Error(`dev.to responded ${res.status}`);
    const articles: DevToArticle[] = await res.json();

    const posts: Post[] = articles.map(a => ({
      id: a.id,
      title: a.title,
      // dev.to descriptions are excerpts with stray newlines and spaces.
      description: a.description.replace(/\s+/g, ' ').trim(),
      url: a.url,
      coverImage: a.cover_image,
      publishedAt: a.published_at,
      readingTime: a.reading_time_minutes,
      tags: a.tag_list,
    }));

    return { props: { posts }, revalidate: 3600 };
  } catch (err) {
    // On revalidation, throwing keeps the last good page live.
    // At build time, render the fallback instead of failing the deploy.
    if (process.env.NEXT_PHASE !== 'phase-production-build') throw err;
    return { props: { posts: [] }, revalidate: 60 };
  }
};

export default Blog;
