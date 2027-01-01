import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {getProjectBySlug, PROJECTS} from '../../../data/projects';
import {ProjectDetailPage} from '../../../views/ProjectDetailPage';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({slug: project.slug}));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{slug: string}>;
}): Promise<Metadata> {
  const {slug} = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {title: 'Project Not Found'};
  }
  return {
    title: `${project.title} (Concept Project)`,
    description: project.shortDescription,
  };
}

export default async function Page({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }
  return <ProjectDetailPage project={project} />;
}
