import { motion } from 'framer-motion';
import { BookOpen, Calendar, FileText, ExternalLink } from 'lucide-react';
import Hero from '@/components/Hero';
import SectionHeader from '@/components/SectionHeader';
import { useSiteContent } from '@/lib/siteContentContext';



const Courses = () => {
  const { content } = useSiteContent();

  return (
    <div className="min-h-screen">
      <Hero showScrollIndicator={false} />

      <section className="section-container">
        <SectionHeader
          title="Courses"
          // subtitle="Courses taught by Prof. Kim and lab members"
        />

        <div className="mt-8 space-y-8">
          {content.courses.map((courseGroup) => (
            <section key={courseGroup.term}>
              <h2
                className="mb-4 text-3xl font-bold"
                style={{ fontFamily: 'Comic Sans MS, Comic Sans, cursive' }}
              >
                {courseGroup.term}:
              </h2>
              <ul className="list-disc space-y-2 pl-8">
                {courseGroup.courses.map((course) => (
                  <li
                    key={course}
                    className="text-2xl"
                    style={{ fontFamily: 'Comic Sans MS, Comic Sans, cursive' }}
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {content.courses.length === 0 && (
            <p className="text-muted-foreground">Courses will be added soon.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Courses;
