import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {getServiceBySlug, SERVICES} from '../../../data/services';
import {ServiceDetailPage} from '../../../views/ServiceDetailPage';

export function generateStaticParams() {
  return SERVICES.map((service) => ({slug: service.slug}));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{slug: string}>;
}): Promise<Metadata> {
  const {slug} = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return {title: 'Service Not Found'};
  }
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function Page({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }
  return <ServiceDetailPage service={service} />;
}
