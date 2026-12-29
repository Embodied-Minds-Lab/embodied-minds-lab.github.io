import { archive, leadPapers } from "$data/publicationOrder";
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

const defaultVenues = ["NeurIPS", "CoRL", "ICCV", "ECCV", "CoLM", "RSS", "ICML", "CVPR", "ICRA", "ICLR", "arXiv"];

function rank(order: string[], value: string) {
	const index = order.indexOf(value);
	return index < 0 ? order.length : index;
}

function arxivId(paper: LabPaper) {
	return paper.paper.match(/arxiv\.org\/(?:abs|pdf)\/(\d{4}\.\d+)/)?.[1] ?? "";
}

function comparePapers(a: LabPaper, b: LabPaper) {
	// Pin the homepage selections once, then follow the personal site's archive.
	if (a.selected !== b.selected) return (a.selected ?? Infinity) - (b.selected ?? Infinity);

	const lead = rank(leadPapers, a.id) - rank(leadPapers, b.id);
	if (lead || a.year !== b.year) return lead || b.year - a.year;

	const year = archive[a.year];
	const groups = year ? Object.keys(year) : defaultVenues;
	const groupFor = (paper: LabPaper) => groups.find(key => year?.[key]?.includes(paper.id)) ?? paper.venue;
	const groupA = groupFor(a);
	const groupB = groupFor(b);
	if (groupA !== groupB) {
		return rank(groups, groupA) - rank(groups, groupB) || groupA.localeCompare(groupB, "en");
	}

	// Fall back to newest first for new groups (including ICLR 2027) and preprints.
	const order = year?.[groupA] ?? [];
	return rank(order, a.id) - rank(order, b.id)
		|| arxivId(b).localeCompare(arxivId(a), "en")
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
