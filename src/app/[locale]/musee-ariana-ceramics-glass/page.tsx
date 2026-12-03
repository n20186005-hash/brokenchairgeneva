import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import content from '@/lib/arianaCompanion.json';
import { buildAlternates, siteConfig } from '@/lib/site';

const path = '/musee-ariana-ceramics-glass';
const languages = ['en', 'zh'] as const;

export function generateStaticParams() {
  return languages.map((locale) => ({ locale }));
}

function getContent(locale: string) {
  if (locale !== 'en' && locale !== 'zh') notFound();
  return content[locale];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const data = getContent(locale);
  return {
    title: data.title,
    description: data.description,
    alternates: buildAlternates(locale, path),
    openGraph: { title: data.title, description: data.description, url: `${siteConfig.baseUrl}/${locale}${path}`, type: 'article' },
  };
}

export default async function ArianaCompanion({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const data = getContent(locale);
  setRequestLocale(locale);
  const zh = locale === 'zh';
  const label = zh ? '阿丽亚娜博物馆主指南' : 'Musée Ariana main guide';
  const [before, after] = data.intro.split(label);
  const references = [
    ['https://www.musee-ariana.ch/media/7895/download?attachment=', zh ? '阿丽亚娜博物馆：馆藏导览' : 'Musée Ariana: Collection guide'],
    ['https://www.musee-ariana.ch/media/959/download?attachment=', zh ? '阿丽亚娜博物馆：欧洲锡釉陶教学资料' : 'Musée Ariana: Faïence européenne educational dossier'],
    ['https://www.musee-ariana.ch/sites/default/files/2025-06/2024_rapport-activite_Musee-Ariana.pdf', zh ? '阿丽亚娜博物馆：2024年报' : 'Musée Ariana: 2024 activity report'],
    ['https://www.geneve.com/en/events/le-verre-au-dela-de-la-matiere', zh ? '日内瓦旅游局：Cirva 玻璃展' : 'Geneva Tourism: Le verre, au-delà de la matière'],
    ['https://www.geneve.com/en/events/le-verre-au-dela-de-la-matiere-les-collections-du-cirva-6723119', zh ? '日内瓦旅游局：2026年12月6日展览参观' : 'Geneva Tourism: Exhibition visit on 6 December 2026'],
    ['https://culture-accessible.ch/lieux/musee-ariana-musee-suisse-de-la-ceramique-et-du-verre', zh ? 'Culture accessible Genève：阿丽亚娜参观辅助与触觉教学区' : 'Culture accessible Genève: Ariana visitor support and tactile teaching area'],
  ];
  return (
    <div className="ariana-companion min-h-screen" style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <style>{`.ariana-companion > header { background: var(--bg-secondary) !important; border-bottom: 1px solid var(--border-color) !important; } .ariana-companion > header a { color: var(--text-primary) !important; }`}</style>
      <Header />
      <main className="pt-16">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <h1 className="font-display text-3xl sm:text-4xl font-bold mb-6">{data.title}</h1>
          <p className="text-lg leading-8 mb-10" style={{ color: 'var(--text-secondary)' }}>
            {before}<a className="underline" style={{ color: 'var(--accent)' }} href={`/${locale}/attractions/musee-ariana`}>{label}</a>{after}
          </p>
          {data.sections.map((section) => <section key={section.title} className="mb-10">
            <h2 className="font-display text-2xl font-semibold mb-4">{section.title}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph} className="leading-8 mb-4" style={{ color: 'var(--text-secondary)' }}>{paragraph}</p>)}
          </section>)}
          <section className="mb-10" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="font-display text-2xl font-semibold mb-5">{zh ? '常见问题' : 'Frequently asked questions'}</h2>
            {data.faq.map(([question, answer]) => <div key={question} className="mb-6">
              <h3 className="text-lg font-semibold mb-2">{question}</h3>
              <p className="leading-8" style={{ color: 'var(--text-secondary)' }}>{answer}</p>
            </div>)}
          </section>
          <section data-references>
            <h2 className="font-display text-xl font-semibold mb-4">{zh ? '参考资料' : 'References'}</h2>
            <ul className="space-y-3">{references.map(([href, title]) => <li key={href}><a href={href} className="underline text-sm" style={{ color: 'var(--accent)' }}>{title}</a></li>)}</ul>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
