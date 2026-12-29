import media from "$data/researchMedia.json";
import type { LabPaper } from "$utils/labPapers";

type Media = {
	type: string;
	src: string;
	poster?: string;
	alt?: string;
	width: number;
	height: number;
};

const byPaper: Record<string, Media> = media;
export const getMedia = (paper: LabPaper) => byPaper[paper.paper];
export const hasMedia = (paper: LabPaper) => Boolean(getMedia(paper));
