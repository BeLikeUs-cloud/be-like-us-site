import React, {useState} from 'react';

// Default export React component (single-file template ready to deploy on Vercel)
// Tailwind required in the project. This file is a single-page starting point
// for a clean, premium, black & white Be Like Us site. Replace assets and tweak styles.

export default function BeLikeUsSite(){
  const [lang, setLang] = useState('pt'); // 'pt' or 'en'

  const t = {
    pt: {
      heroTitle: 'Be Like Us.',
      heroSubtitle: 'Curadoria de moda urbana • Coleções limitadas',
      ctaPrimary: 'Explorar looks',
      ctaSecondary: 'Lista VIP',
      aboutTitle: 'Sobre a Be Like Us',
      aboutText: 'Marca curatorial de moda urbana — conteúdo, curadoria, consignação e peças autorais limitadas.',
      blogTitle: 'Do blog',
      shopTitle: 'Coleção limitada',
      contact: 'Contato',
    },
    en: {
      heroTitle: 'Be Like Us.',
      heroSubtitle: 'Curated urban fashion • Limited drops',
      ctaPrimary: 'Explore looks',
      ctaSecondary: 'Join VIP list',
      aboutTitle: 'About Be Like Us',
      aboutText: 'Curatorial urban brand — content, curation, consignment and small-batch drops.',
      blogTitle: 'From the blog',
      shopTitle: 'Limited collection',
      contact: 'Contact',
    }
  };

  const S = t[lang];

  return (
    <div className="min-h-screen bg-white text-black antialiased font-sans">
      {/* Top Nav */}
      <header className="w-full border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={'/mnt/data/A_digital_graphic_features_the_phrase_"BE_LIKE_US.png'} alt="Be Like Us" className="h-8 w-auto object-contain"/>
            <span className="sr-only">Be Like Us</span>
          </div>

          <nav className="hidden md:flex gap-6 items-center text-sm">
            <a href="#blog" className="hover:underline">{S.blogTitle}</a>
            <a href="#shop" className="hover:underline">{S.shopTitle}</a>
            <a href="#about" className="hover:underline">{S.aboutTitle}</a>
            <a href="#contact" className="hover:underline">{S.contact}</a>
            <button onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')} className="px-3 py-1 border rounded text-xs">{lang === 'pt' ? 'EN' : 'PT'}</button>
          </nav>

          <div className="md:hidden">
            <button aria-label="toggle menu" className="px-3 py-2 border rounded text-xs" onClick={()=>alert('mobile menu placeholder')}>
              Menu
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">{S.heroTitle}</h1>
            <p className="mt-4 text-gray-700 max-w-md">{S.heroSubtitle}</p>

            <div className="mt-6 flex gap-3">
              <a href="#blog" className="px-4 py-2 bg-black text-white rounded text-sm font-medium">{S.ctaPrimary}</a>
              <a href="#contact" className="px-4 py-2 border rounded text-sm">{S.ctaSecondary}</a>
            </div>

            <div className="mt-8 text-xs text-gray-500">
              <p>Be Like Us — curadoria urbana, afiliados e consignação. Conteúdo bilíngue em PT/EN.</p>
            </div>
          </div>

          <div className="w-full">
            <div className="border rounded p-6 bg-gray-50">
              <div className="h-60 md:h-72 w-full bg-black flex items-center justify-center text-white text-sm">Hero visual placeholder</div>
              <p className="mt-3 text-xs text-gray-500">Use aqui um lookbook ou carrossel de imagens — imagens grandes funcionam melhor.</p>
            </div>
          </div>
        </section>

        {/* Blog preview */}
        <section id="blog" className="mt-14">
          <h2 className="text-2xl font-semibold">{S.blogTitle}</h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({length:3}).map((_,i)=> (
              <article key={i} className="border rounded overflow-hidden">
                <div className="h-40 bg-gray-100 flex items-center justify-center">Imagem {i+1}</div>
                <div className="p-4">
                  <h3 className="font-medium">Título do post {i+1} ({lang==='pt'?'PT':'EN'})</h3>
                  <p className="mt-2 text-xs text-gray-600">Resumo curto do post, com link afiliado e CTA para ler no blog.</p>
                  <div className="mt-3">
                    <a className="text-xs font-medium text-black underline" href="#">Ler artigo</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Shop / Collection */}
        <section id="shop" className="mt-14">
          <h2 className="text-2xl font-semibold">{S.shopTitle}</h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border rounded p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Drop 01 — Hoodie Oversized</p>
                <p className="text-xs text-gray-600">Peça 01/10 • Pré-venda</p>
              </div>
              <div>
                <a href="#" className="px-3 py-1 border rounded text-xs">Ver</a>
              </div>
            </div>
            <div className="border rounded p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Drop 01 — Cargo Pants</p>
                <p className="text-xs text-gray-600">Peça 02/10 • Pré-venda</p>
              </div>
              <div>
                <a href="#" className="px-3 py-1 border rounded text-xs">Ver</a>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mt-14">
          <h2 className="text-2xl font-semibold">{S.aboutTitle}</h2>
          <p className="mt-3 text-gray-700 max-w-prose">{S.aboutText}</p>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-14 pb-20">
          <h2 className="text-2xl font-semibold">{S.contact}</h2>
          <form className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-xl">
            <input placeholder={lang==='pt'?'Nome':'Name'} className="p-3 border rounded" />
            <input placeholder={lang==='pt'?'Email':'Email'} className="p-3 border rounded" />
            <textarea placeholder={lang==='pt'?'Mensagem':'Message'} className="p-3 border rounded md:col-span-2" rows={4}></textarea>
            <div className="md:col-span-2">
              <button type="button" className="px-4 py-2 bg-black text-white rounded">Enviar</button>
            </div>
          </form>
        </section>
      </main>

      <footer className="border-t mt-10">
        <div className="max-w-5xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <div>© {new Date().getFullYear()} Be Like Us. All rights reserved.</div>
          <div className="flex gap-4 mt-3 md:mt-0">
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Terms</a>
            <a href="#" className="hover:underline">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
