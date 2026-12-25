import { getCollection, getEntry } from 'astro:content';
import type { APIRoute } from 'astro';
export const GET: APIRoute = async ({ site }) => {
  const company = await getEntry('business', 'company');
  if (!company) throw new Error('Dados da empresa não encontrados');
  const services = (await getCollection('services')).sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
  const lines = [`# ${company.data.name}`, '', `> ${company.data.description}`, '', '## Serviços', '', ...services.map(service => `- [${service.data.title}](${new URL(`/servicos/${service.id}/`, site)}): ${service.data.description}`), ''];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
