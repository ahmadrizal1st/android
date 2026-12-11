// @ts-check
import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// alamat situs dari Vercel/Netlify saat build; og:image wajib URL penuh
const site = process.env.VERCEL_PROJECT_PRODUCTION_URL
	? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
	: process.env.URL;

export default defineConfig({
	site,
	integrations: [
		starlight({
			title: 'Tutor Android',
			logo: { src: './src/assets/android.png' },
			favicon: '/favicon.png',
			components: {
				Search: './src/components/Search.astro',
				ThemeSelect: './src/components/ThemeSelect.astro',
				Sidebar: './src/components/Sidebar.astro',
			},
			head: [
				...(site
					? [
							{ tag: 'meta', attrs: { property: 'og:image', content: `${site}/og.jpg` } },
							{ tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
							{ tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
							{ tag: 'meta', attrs: { name: 'twitter:image', content: `${site}/og.jpg` } },
						]
					: []),
				{
					tag: 'script',
					// sebelum render supaya komponen Kbd langsung menampilkan tombol yang benar
					content: `document.documentElement.dataset.os=/Mac|iPhone|iPad|iPod/i.test(navigator.platform)?'mac':/Linux|X11/i.test(navigator.platform)&&!/Android/i.test(navigator.userAgent)?'linux':'win';`,
				},
				{ tag: 'script', content: `addEventListener('DOMContentLoaded',()=>{${readFileSync('./src/num.js', 'utf8')}});` },
				{
					tag: 'script',
					content: `addEventListener('click',e=>{const x=e.target.closest('a[href]');if(x&&x.protocol.startsWith('http')&&x.origin!==location.origin){x.target='_blank';x.rel='noopener'}const a=e.target.closest('.sl-anchor-link');if(a)navigator.clipboard?.writeText(a.href).then(()=>{let t=document.getElementById('toast');if(!t){t=document.body.appendChild(document.createElement('div'));t.id='toast';t.setAttribute('role','status')}t.textContent='Tautan disalin';t.classList.add('show');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('show'),1800)})});if(localStorage.getItem('sidebar-mini'))document.documentElement.classList.add('sidebar-mini');let t;addEventListener('scroll',()=>{document.documentElement.classList.add('is-scrolling');clearTimeout(t);t=setTimeout(()=>document.documentElement.classList.remove('is-scrolling'),900)},{passive:true});`,
				},
			],
			defaultLocale: 'root',
			locales: { root: { label: 'Bahasa Indonesia', lang: 'id' } },
			customCss: ['@fontsource/jetbrains-mono/400.css', './src/styles/custom.css', './src/styles/iconsax-starlight.css'],
			sidebar: [
				{ label: 'Modul 1 Activity & Intent', items: [{ autogenerate: { directory: 'modul-1' } }] },
				{ label: 'Modul 2 RecyclerView', collapsed: true, items: [{ autogenerate: { directory: 'modul-2' } }] },
				{ label: 'Modul 3 Jetpack Compose', collapsed: true, items: [{ autogenerate: { directory: 'modul-3' } }] },
				{ label: 'Modul 4 MVVM & StateFlow', collapsed: true, items: [{ autogenerate: { directory: 'modul-4' } }] },
				{ label: 'Modul 5 Room CRUD', collapsed: true, items: [{ autogenerate: { directory: 'modul-5' } }] },
				{ label: 'Modul 6 REST API', collapsed: true, items: [{ autogenerate: { directory: 'modul-6' } }] },
				{ label: 'Modul 7 Firebase', collapsed: true, items: [{ autogenerate: { directory: 'modul-7' } }] },
				{ label: 'Modul 8 Pengujian & Rilis', collapsed: true, items: [{ autogenerate: { directory: 'modul-8' } }] },
			],
		}),
	],
});
