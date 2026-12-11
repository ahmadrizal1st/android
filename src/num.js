// Nomor materi ("1 …") dan "Modul N" dibungkus .num supaya bisa diberi warna.
// Judul berasal dari frontmatter/markdown, jadi dibungkus di browser.
const wrap = (selector, pattern) =>
	document.querySelectorAll(selector).forEach((el) => {
		const text = el.firstChild;
		if (text?.nodeType !== Node.TEXT_NODE) return;
		const m = text.textContent.match(pattern);
		if (!m) return;
		const num = document.createElement('span');
		num.className = 'num';
		num.textContent = m[2];
		text.textContent = text.textContent.slice(m[0].length);
		el.prepend(num);
	});

wrap(
	[
		'.sidebar-content a > span:first-child',
		'.sidebar-content summary span',
		'h1#_top',
		'.pagination-links .link-title',
		'.right-sidebar-panel a span',
		'mobile-starlight-toc a span',
		'.sl-link-card .title',
		'.ss-links a',
		'.ss-title',
	].join(),
	/^(\s*)(Modul \d+|\d+)(?= |$)/,
);
// judul bernomor "1. Struktur …" di beranda
wrap('.sl-markdown-content h3, .right-sidebar-panel a span', /^(\s*)(\d+\.)(?= )/);
document.querySelectorAll('.mini-head, .sb-mini a').forEach((el) => /\d/.test(el.textContent) && el.classList.add('num'));
