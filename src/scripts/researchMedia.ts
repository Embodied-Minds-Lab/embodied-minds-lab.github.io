// Only attach movie sources while needed. The static posters work without JavaScript.
const viewer = document.querySelector<HTMLDialogElement>("#reel")!;
const movie = viewer.querySelector("video")!;
const figure = viewer.querySelector<HTMLElement>(".figure-scroll")!;
const zoom = figure.querySelector("button")!;
const image = figure.querySelector("img")!;
const control = document.querySelector<HTMLButtonElement>(".video-switch")!;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
const conserve = () => reduced.matches || !!connection?.saveData;
let paused = conserve();
const previews = new Map<Element, { sync: () => void; reset: () => void }>();
const visible = new Set<Element>();
const observer = new IntersectionObserver(entries => {
	for (const entry of entries) {
		if (entry.isIntersecting) visible.add(entry.target);
		else visible.delete(entry.target);
		previews.get(entry.target)?.sync();
	}
});

function syncAll() {
	for (const preview of previews.values()) preview.sync();
}

function setPaused(value: boolean) {
	paused = value;
	control.classList.toggle("is-paused", value);
	control.querySelector("span")!.textContent = value ? "Resume videos" : "Pause videos";
	for (const preview of previews.values()) preview.reset();
	syncAll();
}

function setZoom(enlarged: boolean) {
	zoom.setAttribute("aria-pressed", String(enlarged));
	zoom.setAttribute("aria-label", enlarged ? "Zoom out" : "Zoom in");
	figure.scrollTo(0, 0);
}

for (const clip of document.querySelectorAll<HTMLElement>(".clip")) {
	const poster = clip.querySelector("img")!;
	const fallback = poster.getAttribute("src")!;
	const video = clip.querySelector("video");
	const enlarge = clip.querySelector<HTMLButtonElement>(".enlarge")!;
	const title = clip.dataset.title!;
	const src = clip.dataset.src!;
	enlarge.hidden = false;
	enlarge.addEventListener("click", () => {
		viewer.querySelector("h2")!.textContent = title;
		movie.hidden = !video;
		figure.hidden = !!video;
		viewer.showModal();
		syncAll();
		if (video) {
			movie.src = src;
			movie.poster = fallback;
			movie.muted = true;
			movie.play().catch(() => { /* The native controls remain available. */ });
		} else {
			viewer.style.setProperty("--natural", poster.getAttribute("width") + "px");
			image.alt = poster.alt;
			image.src = src;
			setZoom(false);
		}
	});

	const play = clip.querySelector<HTMLButtonElement>(".playstate");
	if (!play) continue;
	let override: boolean | undefined;
	let playing = false;
	const showState = (value: boolean) => {
		playing = value;
		clip.toggleAttribute("data-playing", value);
		play.setAttribute("aria-label", (value ? "Pause" : "Play") + " preview of " + title);
	};
	if (video) {
		video.muted = true;
		video.addEventListener("playing", () => {
			video.toggleAttribute("data-ready", true);
			showState(true);
		});
		video.addEventListener("pause", () => showState(false));
		video.addEventListener("error", () => {
			video.removeAttribute("data-ready");
			showState(false);
		});
	}
	const sync = () => {
		const run = visible.has(clip) && !document.hidden && !viewer.open && (override ?? !paused);
		if (!video) {
			// Swapping the GIF back to its poster also stops offscreen decoding.
			if (playing !== run) {
				poster.src = run ? src : fallback;
				showState(run);
			}
		} else if (!run) {
			video.pause();
		} else if (video.paused) {
			if (!video.hasAttribute("src")) video.src = src;
			video.play().catch(() => { if (video.paused) showState(false); });
		}
	};
	play.hidden = false;
	play.addEventListener("click", () => {
		override = !playing;
		sync();
	});
	previews.set(clip, { sync, reset: () => { override = undefined; } });
	observer.observe(clip);
}

control.hidden = !previews.size;
control.addEventListener("click", () => setPaused(!paused));
setPaused(paused);
reduced.addEventListener("change", () => setPaused(conserve()));
document.addEventListener("visibilitychange", syncAll);
zoom.addEventListener("click", () => setZoom(zoom.getAttribute("aria-pressed") !== "true"));
viewer.querySelector(".close-viewer")!.addEventListener("click", () => viewer.close());
viewer.addEventListener("click", event => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener("close", () => {
	movie.pause();
	movie.removeAttribute("src");
	movie.load();
	image.removeAttribute("src");
	syncAll();
});
