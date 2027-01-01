import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import {ProjectItem} from '../data/projects';
import {MediaFrame, SocialMediaArtwork} from './MediaFrame';

interface ProjectCardProps {
  project: ProjectItem;
  aspectClass?: string;
}

export function ProjectCard({
  project,
  aspectClass = 'aspect-[16/10]',
}: ProjectCardProps) {
  return (
    <article className="group flex flex-col h-full">
      <Link
        to={`/work/${project.slug}`}
        className="block overflow-hidden border border-[#EADBC3] bg-[#FFF9F0] mb-5 rounded-[6px] transition-shadow duration-300 group-hover:shadow-[0_14px_34px_rgba(14,19,36,0.08)]"
      >
        {project.visualType === 'graphic-campaign' ? (
          <div className={`relative overflow-hidden ${aspectClass}`}>
            <SocialMediaArtwork className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]" />
          </div>
        ) : (
          <MediaFrame
            src={project.imageSrc || ''}
            alt={project.imageAlt}
            aspectClass={aspectClass}
            imgClassName="group-hover:scale-[1.03]"
            fallbackLabel={project.title}
          />
        )}
      </Link>

      {/* Clean unboxed metadata row */}
      <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1 text-[12.5px] text-[#555C6E] mb-2">
        <span className="font-semibold text-[#D9232E]">{project.category}</span>
        <span aria-hidden="true">·</span>
        <span>Concept Project</span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">{project.year}</span>
      </div>

      <h3 className="font-display text-[21px] md:text-[23px] font-semibold tracking-[-0.02em] text-[#0E1324] mb-2 leading-snug">
        <Link
          to={`/work/${project.slug}`}
          className="hover:text-[#D9232E] transition-colors"
        >
          {project.title}
        </Link>
      </h3>

      <p className="text-[14.5px] leading-[1.65] text-[#555C6E] mb-5 max-w-[56ch]">
        {project.shortDescription}
      </p>

      <div className="mt-auto">
        <Link
          to={`/work/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0E1324] group-hover:text-[#D9232E] transition-colors"
        >
          View Project
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
