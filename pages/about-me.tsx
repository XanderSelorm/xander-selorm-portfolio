import Hero from 'components/hero';
import Layout from 'components/Layout';
import Section from 'components/section';
import type { GetStaticProps, NextPage } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getAboutMeData } from 'lib/data-service';
import { AboutMeData } from 'shared/interfaces';

interface Props {
  aboutMeData: AboutMeData;
}

const About: NextPage<Props> = ({ aboutMeData }) => {
  return (
    <Layout
      title="About Me"
      description="Learn more about Alexander Selorm Kubi — a software engineer from Accra, Ghana with experience building scalable web applications and leading engineering teams."
      canonicalPath="/about-me"
    >
      <Hero ghostWords={['LEARN', 'GROW']} orbVariant="subtle" className="pb-0">
        {/* Label */}
        <p className="self-start text-start text-sm font-medium tracking-widest text-primary mono_font">
          // About me: Alexander Selorm Kubi
        </p>

        {/* Headline */}
        <h1 className="self-start text-start text-5xl sm:text-6xl lg:text-8xl font-extrabold tracking-tight leading-[1.05]">
          Still learning,{' '}
          <span className="whitespace-nowrap text-primary">still building.</span>
        </h1>
      </Hero>

      {/* Brief / intro */}
      <Section className="pt-0" hasInnerContainerWidth={false}>
        <div className="max-w-[65ch] space-y-6 text-start">
          {aboutMeData.brief.map((item, index) => (
            <p key={index} className="text-lg leading-relaxed text-foreground/90">
              {item}
            </p>
          ))}
        </div>
      </Section>

      {/* Experience, Skills, Tools, Education, Certifications */}
      {/* <Section className=""> 
        <div className="grid w-full gap-5 md:grid-cols-2">
          <div className="w-full space-y-10 text-start">
            <div id="experience" className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground md:text-left">
                Work experience 💼
              </h3>
              <div className="space-y-8">
                {aboutMeData.workExperience.map((item, idx) => (
                  <div
                    key={idx}
                    className="relative border-l border-border pl-6 pb-1"
                  >
                    <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-primary" />
                    <p className="text-lg font-semibold text-foreground text-left">
                      {item.workType}
                    </p>
                    <p className="text-base font-medium text-primary text-left">
                      {item.title}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1 text-left">
                      {item.duration}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="w-full space-y-10 text-start">
            <div id="Skills" className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground md:text-left">
                Skills 🪄
              </h3>
              <div className="flex flex-wrap gap-2">
                {aboutMeData.skills.map((item, index) => (
                  <span
                    key={index}
                    className="rounded-md bg-muted px-3 py-1 text-sm font-medium text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div id="Tech" className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground md:text-left">
                Tools 👨🏾‍💻
              </h3>
              <div className="">
                <p className="leading-7 text-muted-foreground">
                  {aboutMeData.tools.map((item, index) => (
                    <span key={index}>
                      {index === aboutMeData.tools.length - 1 && ' and '}
                      {item}
                      {index !== aboutMeData.tools.length - 1 && ', '}
                    </span>
                  ))}
                </p>
              </div>
            </div>
            <div id="education" className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground md:text-left">
                Education 🎓
              </h3>
              <div className="space-y-4">
                {aboutMeData.education.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-border bg-card p-4"
                  >
                    <p className="font-semibold text-foreground text-left">
                      {item.schoolName}
                    </p>
                    <p className="text-sm text-muted-foreground text-left">
                      {item.programme}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div id="Courses" className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground md:text-left">
                Professional Courses 📄
              </h3>
              <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                {aboutMeData.certifications.map((item, index) => (
                  <li key={index} className="text-left">
                    <Link
                      href={item.link ?? ''}
                      target="_blank"
                      className="hover:text-primary transition-colors underline decoration-dotted underline-offset-4"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>*/}
    </Layout>
  );
};

export const getStaticProps: GetStaticProps = async () => {
  const aboutMeData = await getAboutMeData();
  return { props: { aboutMeData }, revalidate: 30 };
};

export default About;
