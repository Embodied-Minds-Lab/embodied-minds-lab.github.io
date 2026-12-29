import { getCollection, type CollectionEntry } from "astro:content";

type Publication = CollectionEntry<"publications">["data"];

export type LabPaper = Pick<Publication,
	"title" | "authors" | "venue" | "year" | "award" | "track" | "website" |
	"code" | "codeLabel" | "post" | "blog" | "selected" | "question" | "featuredTitle" | "featuredPdf" | "image" | "imageAlt"
> & {
	id: string;
	paper: string;
	kind: NonNullable<Publication["kind"]>;
	searchTerms: string;
};

const kindOrder = ["conferences", "other", "preprints"];
const venueOrder = ["NeurIPS", "CoRL", "ECCV", "ICCV", "CoLM", "ICML", "RSS", "CVPR", "ICLR"];

function venueRank(venue: string) {
	const index = venueOrder.indexOf(venue);
	return index < 0 ? venueOrder.length : index;
}

// Selected papers lead each year. Group the rest by venue, newest preprints first.
function comparePapers(a: LabPaper, b: LabPaper) {
	return b.year - a.year
		|| (a.selected ?? Number.MAX_SAFE_INTEGER) - (b.selected ?? Number.MAX_SAFE_INTEGER)
		|| kindOrder.indexOf(a.kind) - kindOrder.indexOf(b.kind)
		|| venueRank(a.venue) - venueRank(b.venue)
		|| a.venue.localeCompare(b.venue, "en")
		|| (a.venue === "arXiv" ? b.paper.localeCompare(a.paper, "en") : 0)
		|| a.title.localeCompare(b.title, "en");
}

export async function getLabPapers(locale: string): Promise<LabPaper[]> {
	const entries = await getCollection("publications", ({ id, data }) =>
		id.startsWith(`${locale}/`) && data.lab && !data.draft
	);
	const papers: LabPaper[] = [];
	for (const { id, data } of entries) {
		if (!data.paper) continue;
		const { title, authors, venue, year, award, track, website, code, codeLabel, post, blog, selected, question, paper } = data;
		const kind = data.kind ?? (venue === "arXiv" ? "preprints" : "conferences");
		const searchTerms = [
			...(data.tags ?? []), track, award, paper.split("/").pop(),
			venue === "arXiv" ? "arXiv preprint" : venue
		].filter(Boolean).join(" ");
		papers.push({
			image: data.image, imageAlt: data.imageAlt,
			featuredTitle: data.featuredTitle, featuredPdf: data.featuredPdf,
			id: id.slice(locale.length + 1), title, authors, venue, year, award, track,
			paper, website, code, codeLabel, post, blog, selected, question, kind, searchTerms
		});
	}
	return papers.sort(comparePapers);
}
