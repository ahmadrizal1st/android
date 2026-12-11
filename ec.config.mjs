// Dipisah dari astro.config karena opsi berupa fungsi tidak bisa dipakai komponen <Code>.
export default {
	themes: ['github-dark-default', 'github-light-default'],
	styleOverrides: {
		borderRadius: '0',
		codeFontFamily: "'JetBrains Mono', Consolas, monospace",
		codeBackground: ({ theme }) => (theme.type === 'dark' ? '#1E1F22' : '#F7F8FA'),
		frames: { frameBoxShadowCssValue: 'none' },
	},
};
