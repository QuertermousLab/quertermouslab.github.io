// Site-wide content. Editable text lives in the JSON files next to this one
// (edit them on GitHub or in Pages CMS); this module just types and re-exports it.
import labJson from './lab.json';
import homeJson from './home.json';
import themesJson from './themes.json';
import consortiaJson from './consortia.json';
import datasetsJson from './datasets.json';
import galleryJson from './gallery.json';

export const lab = labJson;
export const home = homeJson;
export const pipeline = homeJson.pipeline;
export const consortia = consortiaJson;
export const dataResources = datasetsJson as { title: string; kind: string; url: string; desc: string; code?: string }[];
export const gallery = galleryJson.photos;

/** Perturb Atlas: public viewer of the lab's CRISPRi screens (repo QuertermousLab/perturb-atlas, same domain). */
export const perturbAtlas = '/perturb-atlas/';

/** ATHENA Co-Lab portal (collaborators only, Cloudflare Access login; repo QuertermousLab/athena). */
export const athenaPortal = 'https://athena-colab.pages.dev';

export type Theme = {
  id: string;
  title: string;
  short: string;
  color: string;
  illustration: 'locus' | 'smc' | 'atlas' | 'perturb';
  body: string[];
  papers: string[]; // PMIDs
  methods: string[];
};
export const themes = themesJson as Theme[];

/** Public IGVF measurement sets from the lab (data.igvf.org), grouped by assay. */
export const igvf = {
  portal: 'https://data.igvf.org/search/?type=MeasurementSet&lab.title=Thomas+Quertermous%2C+Stanford',
  api: 'https://api.data.igvf.org/search/?type=MeasurementSet&lab.title=Thomas+Quertermous%2C+Stanford&format=json&limit=all',
  // fallback counts if the portal cannot be reached at build time (Sept 2026)
  fallback: { 'Parse Perturb-seq': 19, 'TAP-seq': 14, 'in vivo Perturb-seq': 4 } as Record<string, number>,
  assays: {
    'Parse Perturb-seq': 'CRISPRi of transcription start sites of genes at CAD loci in HCASMC-hTERT cells, scRNA-seq readout.',
    'TAP-seq': 'CRISPRi of candidate cis-regulatory elements across CAD loci, targeted scRNA-seq readout.',
    'in vivo Perturb-seq': 'AAV guide library against 19 genes in Myh11-Cre; Rosa26-LSL-dCas9-KRAB mouse aortic SMCs.',
  } as Record<string, string>,
};

/** Lab GitHub organization. */
export const github = { org: 'https://github.com/QuertermousLab' };

/** Software listed under "Code on GitHub" on the Resources page. */
export const software = [
  {
    name: 'Omics Studio',
    kind: 'Genomics viewers · self-hosted',
    url: 'https://github.com/QuertermousLab/omics-studio',
    desc: 'Self-hosted tools for a lab’s genomics data: Genome Canvas (IGV.js genome browser) and GREAT, Omics Canvas spatial, single-cell, multiome/ATAC and CRISPR screen viewers, and native macOS apps.',
  },
  {
    name: 'Refract',
    kind: 'Graphs & statistics · desktop app',
    url: 'https://github.com/zhaoshuoxp/Refract',
    desc: 'Graphs and statistics for scientists: a free desktop app that opens and saves .prism and .pzfx project files, with 49 analyses checked value for value and reproducible Python scripts.',
  },
  {
    name: 'Open Vector Editor Desktop',
    kind: 'Plasmid & sequence editor · desktop app',
    url: 'https://github.com/zhaoshuoxp/OpenVectorEditor',
    desc: 'A cross-platform desktop vector editor for plasmid maps and DNA sequences, built on TeselaGen’s Open Vector Editor, with installers for macOS and Windows.',
  },
];
