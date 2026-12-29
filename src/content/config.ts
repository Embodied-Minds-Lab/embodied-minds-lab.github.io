import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

// Note and Jotting collections removed (directories no longer exist)

/**
 * Preface collection configuration
 * Represents introductory content, site announcements, or special pages
 */
const preface = defineCollection({
	// Load all markdown files
	loader: glob({ pattern: "**/*.md", base: "./src/content/preface" }),
	schema: z.object({
		timestamp: z.date()		// Creation timestamp
	})
});

/**
 * Information collection configuration
 * Represents static content like about pages, policies, or site information
 */
const information = defineCollection({
	// Load both markdown and YAML files for mixed content types
	loader: glob({ pattern: "**/*.(md|yaml)", base: "./src/content/information" })
});

/**
 * Publications collection configuration
 * Represents academic publications metadata
 */
const publications = defineCollection({
    // Load all markdown files except those starting with underscore
    loader: glob({ pattern: ["**/*.md", "!**/_*.md", "!**/_*/*.md"], base: "./src/content/publications" }),
    schema: z.object({
        title: z.string(),
        authors: z.array(z.string()),
        venue: z.string(),
        year: z.number().int(),
        track: z.string().optional(),
        award: z.string().optional(),
        image: z.string().optional(),
        imageAlt: z.string().optional(),
        paper: z.string().url().optional(),
        website: z.string().url().optional(),
        code: z.string().url().optional(),
        codeLabel: z.string().optional(),
        blog: z.string().url().optional(),
        post: z.string().url().optional(),
        link: z.string().url().optional(),
        doi: z.string().optional(),
        tags: z.array(z.string()).optional(),
        // Opt in only after public release and confirmation of lab affiliation.
        lab: z.boolean().default(false),
        // Defaults to preprints for arXiv and conferences otherwise.
        kind: z.enum(["conferences", "other", "preprints"]).optional(),
        // Signature works shown under "Selected Research" on the homepage and Publications page.
        // The rank orders the homepage. The Selected filter preserves archive order.
        selected: z.number().int().positive().optional(),
        question: z.string().optional(),
        featuredTitle: z.string().optional(),
        featuredPdf: z.string().url().optional(),
        draft: z.boolean().default(false)
    })
});

export const collections = { preface, information, publications };
