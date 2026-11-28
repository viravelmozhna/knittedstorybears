// Marks where the "pattern-after-intro" ad goes in a pattern post: right after
// the intro, before the first "Abbreviations" / "Terms and stitches" block (or
// the "The pattern is written in English" line, whichever comes first).
// It only adds an empty <div data-ad-anchor>; the ad itself is the AdSlot
// component on the pattern page. Posts without such a block get no anchor.
const textOf = (n) => (n.type === 'text' ? n.value : (n.children ?? []).map(textOf).join(''));

const START = /^\s*(abbreviations?\b|terms and stitches|the pattern is written in english)/i;
const BLOCK = /^(p|h[1-6])$/;

export default function rehypeAdAnchor() {
	return (tree) => {
		const kids = tree.children;
		const at = kids.findIndex((n) => n.type === 'element' && BLOCK.test(n.tagName) && START.test(textOf(n)));
		if (at <= 0) return;
		kids.splice(at, 0, {
			type: 'element',
			tagName: 'div',
			properties: { dataAdAnchor: 'pattern-after-intro' },
			children: [],
		});
	};
}
