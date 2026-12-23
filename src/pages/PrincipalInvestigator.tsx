import { motion } from 'framer-motion';
import { Mail, GraduationCap } from 'lucide-react';
import Hero from '@/components/Hero';
import professorImage from '@/components/assets/professor.jpg';
import { getCmsImageUrl } from '@/lib/siteContent';
import { useSiteContent } from '@/lib/siteContentContext';

const People = () => {
  const { content } = useSiteContent();
  const investigator = content.investigator;

  return (
    <div className="min-h-screen">
      <Hero showScrollIndicator={false} />

      {/* Principal Investigator Modern Layout */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-16 py-16">
        <div className="flex flex-col md:flex-row gap-14 items-center md:items-start">
          {/* PI Photo */}
          <div className="flex-shrink-0 w-56 h-56 md:w-64 md:h-64 rounded-3xl overflow-hidden border-4 border-accent/40 shadow-2xl bg-gradient-to-br from-accent/10 to-transparent">
            <img
              src={getCmsImageUrl(investigator.photo, professorImage)}
              alt={investigator.name}
              className="w-full h-full object-contain"
            />
          </div>
          {/* PI Info */}
          <div className="flex-1 min-w-0">
            <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-3 tracking-tight flex flex-wrap items-center gap-3">
              {investigator.name}
              <span className="text-2xl md:text-3xl font-semibold text-muted-foreground"></span>
            </h2>
            <div className="flex flex-wrap gap-4 items-center mb-3">
              <span className="inline-block bg-accent/20 text-accent px-4 py-2 rounded-full text-base font-semibold">{investigator.title}</span>
              {investigator.department && (
                <span className="inline-block bg-secondary/30 text-muted-foreground px-4 py-2 rounded-full text-base font-medium">{investigator.department}</span>
              )}
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed max-w-3xl text-lg">{investigator.bio}</p>
            <p className="text-muted-foreground mb-6 leading-relaxed max-w-3xl text-lg">{investigator.researchBio}</p>
            <div className="flex flex-wrap gap-6 mb-6">
              {/* <a href={`mailto:${professor.email}`} className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors text-lg">
                <Mail className="w-5 h-5" />
                {professor.email}
              </a>
              <a href={professor.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors text-lg">
                <Globe className="w-5 h-5" />
                Website
              </a> */}
            </div>
            <div className="mb-4">
              {/* <h4 className="font-bold text-foreground mb-2 text-xl">Research Interests</h4> */}
              <div className="flex flex-wrap gap-3">
                {/* {professor.interests.map((interest) => (
                  <span key={interest} className="px-4 py-2 rounded-full bg-accent/10 text-accent text-base font-semibold">
                    {interest}
                  </span>
                ))} */}
              </div>
            </div>
          </div>
        </div>
        {/* Visual Bio and Experience Section - Stacked */}
        <div className="mt-12 flex flex-col gap-12">
          {/* Education */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <GraduationCap className="w-8 h-8 text-accent" />
              <h4 className="font-semibold text-2xl text-foreground">Education</h4>
            </div>
            <div className="pl-12 space-y-5 text-base">
              {investigator.education.map((entry) => (
                <div key={`${entry.degree}-${entry.years}`}>
                  <div>
                    <span className="font-bold italic text-xl">{entry.degree}</span>
                    {entry.years && (
                      <span className="italic text-lg text-muted-foreground"> ({entry.years})</span>
                    )}
                  </div>
                  {entry.institution && (
                    <div className="font-medium text-lg">{entry.institution}</div>
                  )}
                  {entry.advisor && <div className="mt-2">Advisor: {entry.advisor}</div>}
                  {entry.dissertation && (
                    <div className="mt-2">
                      Dissertation/notes: <span className="italic">{entry.dissertation}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          {/* Professional Experience */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <Mail className="w-8 h-8 text-accent" />
              <h4 className="font-semibold text-2xl text-foreground">Professional Experience</h4>
            </div>
            <ul className="space-y-3 text-base text-muted-foreground pl-12">
              {investigator.experience.map((experience) => (
                <li key={experience} className="font-medium">{experience}</li>
              ))}
            </ul>
          </div>
          {/* Honors */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-accent/10 text-accent text-2xl font-bold">🏅</span>
              <h4 className="font-semibold text-2xl text-foreground">Honors</h4>
            </div>
            <div className="pl-12 space-y-6 text-base">
              {investigator.honors.map((honor) => (
                <div key={`${honor.title}-${honor.years}`}>
                  <span className="font-bold">{honor.title}</span>
                  {honor.years && <span className="italic"> ({honor.years})</span>}
                  {honor.description && <div>{honor.description}</div>}
                </div>
              ))}
            </div>
          </div>
          {/* Services */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-accent/10 text-accent text-2xl font-bold">🛠️</span>
              <h4 className="font-semibold text-2xl text-foreground">Services</h4>
            </div>
            <div className="pl-12 space-y-6 text-base">
              {investigator.services.map((service) => (
                <div key={`${service.title}-${service.years}-${service.description}`}>
                  <span className="font-bold">{service.title}</span>
                  {service.years && <span className="italic"> ({service.years})</span>}
                  {service.description && <div>{service.description}</div>}
                </div>
              ))}
            </div>
          </div>

           <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-accent/10 text-accent text-2xl font-bold">📩</span>
              <h4 className="font-semibold text-2xl text-foreground">Contact</h4>
            </div>
            <div className="pl-12 space-y-6 text-base">
              <div>
                <span className="font-bold">Email : </span>
                <span className="italic"> {investigator.contact.email || investigator.email}</span>
        
              </div>
              <div>
                <span className="font-bold">Phone : </span>
                <span className="italic"> {investigator.contact.phone}</span>
        
              </div>
              <div>
                <span className="font-bold">Address : </span>
                <span className="italic"> {investigator.contact.address}</span>
        
              </div>
              
            </div>
          </div>

          
            
        </div>
      </section>

      

      

      
     
    </div>
  );
};

export default People;
