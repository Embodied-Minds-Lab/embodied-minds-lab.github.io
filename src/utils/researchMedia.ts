import media from "$data/researchMedia.json";
import type { LabPaper } from "$utils/labPapers";

export type Media = {
	type: string;
	src: string;
	poster?: string;
	alt?: string;
	width: number;
	height: number;
};

const byPaper: Record<string, Media> = media;
export function getMedia(paper: LabPaper): Media {
	const preview = byPaper[paper.paper];
	if (preview) return preview;
	if (!paper.image) throw new Error("Missing publication figure for " + paper.id);

	// Keep the card at 16:9 and fit the entire figure inside it, including captions.
	return {
		type: "figure",
		src: paper.image,
		poster: `/previews/${paper.id}.webp`,
		width: 960,
		height: 540,
		alt: paper.imageAlt || "Figure from " + paper.title
	};
}

export const hasMedia = (paper: LabPaper) => Boolean(byPaper[paper.paper] || paper.image);
