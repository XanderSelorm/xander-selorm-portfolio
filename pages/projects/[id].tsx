import Hero from 'components/hero';
import Layout from 'components/Layout';
import ProjectCard from 'components/projectCard';
import Section from 'components/section';
import type { GetStaticPaths, GetStaticProps, NextPage } from 'next';
import Link from 'next/link';
import { getProjects, getProject } from 'lib/data-service';
import { IProject } from 'shared/interfaces';
import Image from 'next/image';
import { FiArrowUpRight } from 'react-icons/fi';

interface Props {
  project: IProject;
}
const ProjectDetails: NextPage<Props> = (props: Props) => {
  return (
    <Layout
      title={props.project.name}
      description={props.project.description}
      canonicalPath={`/projects/${props.project.id}`}
    >
      {/* <!-- Hero --> */}
      <Hero ghostWords={[]} className="pb-0">
        <>
          <section
            className={`relative h-60 w-full overflow-clip rounded-lg bg-primary text-primary-foreground`}
          >
            <Image
              src={props.project.image}
              alt={`${props.project.name} hero image`}
              fill
              style={{ objectFit: 'cover' }}
            />
          </section>
        </>
      </Hero>

      {/* <!-- Project Detail --> */}
      <Section className="pt-0" hasInnerContainerWidth={false}>
        {/* Role sits above the title, like the "// label" over other pages' headlines */}
        {props.project.role && (
          <p className="self-start text-start text-sm font-medium text-primary mono_font tracking-wider uppercase">
            {props.project.role}
          </p>
        )}
        <h1 className="self-start text-start max-w-4xl text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
          {props.project.name}
        </h1>

        {/* Structured content when available, otherwise plain description */}
        {props.project.problem || props.project.outcome ? (
          <div className="w-full max-w-[65ch] space-y-8 pt-4 text-start">
            {props.project.problem && (
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-foreground">The Problem</h2>
                <p className="text-lg leading-relaxed text-foreground/80">{props.project.problem}</p>
              </div>
            )}
            {props.project.description && (
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-foreground">Overview</h2>
                <p className="text-lg leading-relaxed text-foreground/80">{props.project.description}</p>
              </div>
            )}
            {props.project.outcome && (
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-foreground">The Outcome</h2>
                <p className="text-lg leading-relaxed text-foreground/80">{props.project.outcome}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="w-full max-w-[65ch] pt-4 text-start">
            <p className="text-lg leading-relaxed text-foreground/90">{props.project.description}</p>
          </div>
        )}

        <div className="self-start flex w-fit flex-wrap pt-2 text-base font-semibold hover:text-primary hover:underline">
          {props.project.url ? (
            <Link href={props.project.url} target="_blank">
              <div className="flex cursor-pointer flex-nowrap items-center space-x-2">
                <div>{props.project.linkText ?? 'See more'}</div>{' '}
                <FiArrowUpRight />
              </div>
            </Link>
          ) : (
              <p className="text-primary">Coming Soon</p>
          )}
        </div>
      </Section>
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths<{ id: string }> = async () => {
  const projects = await getProjects();
  return {
    paths: projects.map(p => ({ params: { id: p.id } })),
    fallback: 'blocking',
  };
};

export const getStaticProps: GetStaticProps = async context => {
  const id = context.params?.id as string;
  const project = await getProject(id);

  if (!project) {
    return { redirect: { destination: '/404', permanent: false } };
  }

  return { props: { project }, revalidate: 30 };
};

export default ProjectDetails;
