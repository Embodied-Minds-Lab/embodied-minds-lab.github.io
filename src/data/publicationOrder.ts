// After the selected papers, follow the personal site's archive order.
export const leadPapers = ["pub_185", "pub_187"]; // Energy-Based Reasoners, RAX

// Groups follow the personal archive. Explicit IDs can split a venue across
// the year. Unlisted papers use their venue as the group.
export const archive: Record<number, Record<string, string[]>> = {
	2026: {
		Tutorial: [],
		NeurIPS: [
			"pub_087", "pub_181", // Orals
			"pub_180", "pub_179", // Spotlights
			"pub_194", "pub_195", "pub_196", "pub_183", "pub_177", "pub_147", "pub_005",
			"pub_176", "pub_175", "pub_182", "pub_178", "pub_174", "pub_173", "pub_172",
			"pub_171", "pub_170", "pub_169"
		],
		"Findings of EMNLP": [],
		CoRL: ["pub_167", "pub_166", "pub_089", "pub_165", "pub_164"],
		IROS: [],
		ECCV: ["pub_148", "pub_149"],
		RSS: [],
		ICML: ["pub_151", "pub_162", "pub_152", "pub_002", "pub_153", "pub_154", "pub_155"],
		ACL: [],
		CVPR: ["pub_090", "pub_157", "pub_091"],
		ICRA: ["pub_004", "pub_092"],
		ISPASS: [],
		ICLR: [
			"pub_093", "pub_094", "pub_006", "pub_095", "pub_096",
			"pub_097", "pub_098", "pub_099", "pub_100", "pub_101"
		],
		"RA-L": ["pub_102", "pub_103", "pub_158"],
		arXiv: []
	},
	2025: {
		arXiv: [],
		"Fall reports": ["pub_106"], // Gemini Robotics 1.5 precedes NeurIPS
		NeurIPS: ["pub_008", "pub_009", "pub_107", "pub_011", "pub_012", "pub_013", "pub_014", "pub_015"],
		JAIR: [],
		"T-RO": [],
		"Technical Report": ["pub_108", "pub_109"],
		CoLM: [],
		ICCV: [],
		IROS: [],
		ICML: ["pub_023", "pub_024", "pub_025"],
		ISPASS: [],
		CVPR: [],
		ICRA: ["pub_028", "pub_029", "pub_030"],
		ICLR: ["pub_031", "pub_032", "pub_033", "pub_034", "pub_035", "pub_036"],
		"IEEE Aerospace": []
	}
};
