import type { CollectionEntry } from "astro:content";

type Publication = CollectionEntry<"publications">;

// Canonical venue names — maps scraped variants to the display name used everywhere
const VENUE_CANONICAL: Record<string, string> = {
	arXiv: "arXiv Preprint",
	bioRxiv: "bioRxiv Preprint",
	CORL: "CoRL",
	Corl: "CoRL",
	Neurips: "NeurIPS",
	neurips: "NeurIPS",
	"CVPR ": "CVPR"
};

// Strip trailing year + any qualifier like (Oral)/(Spotlight), then apply canonical map
export function normalizeVenue(raw: string): string {
	const stripped = raw.replace(/\s+20\d{2}.*$/, "").trim();
	return VENUE_CANONICAL[stripped] ?? stripped;
}

// Ordered by actual conference month (descending) within a shared year: NeurIPS (Dec), CoRL (Nov),
// ICCV/ECCV/CoLM (Oct), ICML (Jul), RSS (Jun/Jul), CVPR (Jun), ICLR (Apr).
// Used only to break ties when sorting papers from the same year — NOT the filter sidebar order.
const venueSortPriority = ["arXiv Preprint", "NeurIPS", "CoRL", "ICCV", "ECCV", "CoLM", "ICML", "RSS", "CVPR", "ICLR"];

const getVenuePriority = (venue: string) => {
	const index = venueSortPriority.indexOf(normalizeVenue(venue));
	return index === -1 ? venueSortPriority.length : index;
};

// Sort by: year desc → venue priority → venue name → title
export function sortPublications(publications: Publication[]): Publication[] {
	return publications.sort((a, b) => {
		if (b.data.year !== a.data.year) return b.data.year - a.data.year;
		const pa = getVenuePriority(a.data.venue);
		const pb = getVenuePriority(b.data.venue);
		if (pa !== pb) return pa - pb;
		if (pa === venueSortPriority.length) {
			const vc = normalizeVenue(a.data.venue).localeCompare(normalizeVenue(b.data.venue));
			if (vc !== 0) return vc;
		}
		return a.data.title.localeCompare(b.data.title);
	});
}

// Papers marked `selected: <n>`, in the order given by n
export function selectPublications(publications: Publication[]): Publication[] {
	return publications.filter(pub => pub.data.selected !== undefined).sort((a, b) => a.data.selected! - b.data.selected!);
}
