import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import sharp from "sharp";
import media from "$data/researchMedia.json";
import gridVideos from "$data/gridVideos.json";

// Generate only the thumbnails used by the grid. Full figures remain available on demand.
export async function getStaticPaths() {
	const papers = await getCollection("publications", ({ data }) =>
		data.lab && !data.draft && !!data.image && !!data.paper &&
		!(data.paper in media) && !(data.paper in gridVideos)
	);
	return papers.map(({ id, data }) => {
		if (!/^\/publications\/[\w.-]+\.(png|jpe?g|webp)$/i.test(data.image!)) {
			throw new Error(`Expected a figure in public/publications for ${id}`);
		}
		return { params: { id: id.split("/").pop()! }, props: { image: data.image } };
	});
}

export const GET: APIRoute = async ({ props }) => {
	const data = await sharp("public" + props.image)
		.resize({ width: 800, height: 450, fit: "inside", withoutEnlargement: true })
		.webp({ quality: 88 })
		.toBuffer();
	return new Response(new Uint8Array(data), { headers: { "Content-Type": "image/webp" } });
};
