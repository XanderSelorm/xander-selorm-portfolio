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
      <Hero ghostWords={[]}>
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
      <Section>
        <h1 className="text-2xl font-bold">{props.project.name}</h1>

        {/* Role badge */}
        {props.project.role && (
          <p className="text-sm font-medium text-primary mono_font tracking-wider uppercase">
            {props.project.role}
          </p>
        )}

        {/* Structured content when available, otherwise plain description */}
        {props.project.problem || props.project.outcome ? (
          <div className="w-full max-w-[65ch] space-y-8">
            {props.project.problem && (
              <div className="space-y-2">
                <h2 className="text-lg font-semibold text-foreground">The Problem</h2>
                <p className="text-muted-foreground leading-relaxed">{props.project.problem}</p>
              </div>
            )}
            {props.project.description && (
              <div className="space-y-2">
                <h2 className="text-lg font-semibold text-foreground">Overview</h2>
                <p className="text-muted-foreground leading-relaxed">{props.project.description}</p>
              </div>
            )}
            {props.project.outcome && (
              <div className="space-y-2">
                <h2 className="text-lg font-semibold text-foreground">The Outcome</h2>
                <p className="text-muted-foreground leading-relaxed">{props.project.outcome}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="w-full max-w-[65ch] space-y-10">
            <p>{props.project.description}</p>
          </div>
        )}

        <div className="flex w-fit flex-wrap text-center text-base font-semibold hover:text-primary hover:underline">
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
