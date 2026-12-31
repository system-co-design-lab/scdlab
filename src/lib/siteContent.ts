import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

export interface CmsImage {
  asset?: {
    _ref?: string;
    _id?: string;
  };
}

export interface Publication {
  category: string;
  authors: string;
  title: string;
  venue: string;
  details: string;
  link?: string;
}

export interface SiteContent {
  hero: {
    title: string;
    subtitle: string;
    backgroundImage: CmsImage | null;
  };
  home: {
    introduction: string[];
    recruitmentTitle: string;
    recruitment: string[];
  };
  investigator: {
    name: string;
    title: string;
    department: string;
    photo: CmsImage | null;
    email: string;
    bio: string;
    researchBio: string;
    education: Array<{
      degree: string;
      years: string;
      institution: string;
      advisor: string;
      dissertation: string;
    }>;
    experience: string[];
    honors: Array<{ title: string; years: string; description: string }>;
    services: Array<{ title: string; years: string; description: string }>;
    contact: { email: string; phone: string; address: string };
  };
  publications: Publication[];
  researchAreas: Array<{
    title: string;
    shortDescription: string;
    description: string;
    projects: string[];
  }>;
  projects: Array<{
    title: string;
    description: string;
    longDescription: string;
    image: CmsImage | null;
    duration: string;
    team: string[];
    status: string;
    link: string;
  }>;
  courses: Array<{ term: string; courses: string[] }>;
  members: Array<{
    name: string;
    role: string;
    photo: CmsImage | null;
    bio: string;
    email: string;
    website: string;
    researchInterests: string[];
  }>;
  gallery: Array<{
    title: string;
    images?: CmsImage[];
    image: CmsImage | null;
    description: string;
    date: string;
  }>;
  schedule: Array<{    
    category?: string;
    title: string;
    date: string;
    time: string;
    location: string;
    description: string;
  }>;
}

export const defaultSiteContent: SiteContent = {
  hero: {
    title: "Scalable Architecture Lab",
    subtitle:
      "SAL is recruiting passionate undergraduate, masters, and Ph.D students interested in computer architecture, memory systems, and high-performance computing.",
    backgroundImage: null,
  },
  home: {
    introduction: [
      "Our lab conducts research at the intersection of software systems, computer architecture, and hardware accelerators, with a focus on end-to-end co-design for data-centric computing. Our work targets the fundamental performance, energy-efficiency, and scalability challenges arising in modern big data and AI-driven applications.",
      "We emphasize cross-layer optimization, spanning algorithms, runtimes, memory systems, and reconfigurable/custom hardware, to bridge the gap between application demands and system capabilities. A key application domain of the lab is bioinformatics, bio-signals analysis, and drug discovery, where massive, irregular data workloads demand novel co-designed solutions beyond conventional CPU/GPU platforms.",
      "Our research integrates open-source hardware and software ecosystems, including FPGA-based acceleration, domain-specific architectures, and system-level evaluation, to deliver practical, reproducible, and high-impact systems research.",
    ],
    recruitmentTitle: "Recruitment",
    recruitment: [
      "The System Co-Design Lab is actively seeking highly motivated Master’s and PhD students interested in research at the interface of software systems, computer architecture, and hardware design. We welcome students with backgrounds or strong interests in systems software, performance modeling, architectural simulation, RTL/HDL design, FPGA prototyping, and EDA-related sub-domains.",
      "Students in the lab gain hands-on experience across the full research stack, from algorithm and system-level analysis to hardware implementation and evaluation, and are encouraged to pursue publishable, open, and impactful research in data-centric computing and bioinformatics-driven workloads.",
    ],
  },
  investigator: {
    name: "Aman Sinha (辛艾曼), PhD",
    title: "Principal Investigator",
    department: "",
    photo: null,
    email: "amansinha.sw@gmail.com",
    bio: "Aman Sinha is an Assistant Professor of the Institute of Integrated Circuit Design (IICD) at National Sun Yat-Sen University (NSYSU), Taiwan.",
    researchBio:
      "His research interests include diverse aspects of Hardware-Software System Co-Design, including Algorithmic Optimizations, Memory-Centric Computing, Reconfigurable Systems, RISC-V SoCs, Domain-Specific Accelerators, and Distributed Computing. His current research focuses on accelerating key bioinformatics and drug discovery applications to enable affordable and real-time Personalized Medicine.",
    education: [
      {
        degree: "Ph.D. in Electrical Engineering and Computer Science",
        years: "2019–2024",
        institution: "National Yang Ming Chiao Tung University (NYCU), Taiwan",
        advisor: "Prof. Bo-Cheng Lai",
        dissertation:
          "Parallel and Distributed Near-Memory Computing Hardware–Software Co-Design for Genomic Big Data Analysis Pipelines (基因組大數據分析管線之平行分散式近儲存運算硬體軟體協同設計)",
      },
      {
        degree: "M.S. in Electrical Engineering and Computer Science",
        years: "2017–2019",
        institution: "National Yang Ming Chiao Tung University (NYCU), Taiwan",
        advisor: "Prof. Bo-Cheng Lai",
        dissertation: "Promoted to Direct Ph.D. Program",
      },
      {
        degree: "B.Tech in Information & Technology",
        years: "2011–2015",
        institution: "National Institute of Science & Technology, India",
        advisor: "",
        dissertation: "",
      },
    ],
    experience: [
      "Assistant Professor, NSYSU, January 2026 – Present",
      "Postdoctoral Research Fellow, NYCU, December 2024 – January 2026",
      "Project Engineer, NYCU, July 2024 – November 2024",
    ],
    honors: [
      {
        title: "Best Paper Award, MCSoc",
        years: "2023",
        description:
          "International Symposium on Embedded Multicore/Many-core Systems-on-Chip",
      },
      {
        title: "Industrial Doctoral Fellowship",
        years: "2019–2021",
        description: "Atgenomix, Taiwan",
      },
      {
        title: "Master’s Research Fellowship",
        years: "2017–2019",
        description: "NCTU–ITRI Joint Cooperation Project",
      },
    ],
    services: [
      {
        title: "Program Committee Member",
        years: "2025",
        description: "IEEE International Conference on Omni-layer Intelligent Systems (COINS)",
      },
      {
        title: "Organizing Committee Member",
        years: "2025",
        description:
          "International Symposium on Embedded Multicore/Many-core Systems-on-Chip (MCSoc)",
      },
      {
        title: "Program Committee Member",
        years: "2025",
        description: "International Joint Conference on Artificial Intelligence (IJCAI)",
      },
      {
        title: "Artifact Evaluation Committee Member",
        years: "2025",
        description: "IEEE/ACM Symposium on Microarchitecture (MICRO)",
      },
      {
        title: "Program Committee Member",
        years: "2025",
        description: "The European Conference on Artificial Intelligence (ECAI)",
      },
      {
        title: "Session Chair",
        years: "2024",
        description:
          "International Symposium on Embedded Multicore/Many-core Systems-on-Chip (MCSoc)",
      },
    ],
    contact: {
      email: "amansinha.sw@gmail.com",
      phone: "xyz",
      address: "xyz",
    },
  },
  publications: [
    {
      category: "Journals",
      authors:
        "Aman Sinha, Huei-Chun Yang, Pei-Yi-Liu, Yen-Shi Kuo, Yuhao Fang, Tien-Shuo Chang, Ke-Han Li, and Bo-Cheng Lai",
      title:
        "DSIM: Distributed Sequence Matching on Near-DRAM Accelerator for Genome Assembly",
      venue:
        "IEEE Journal on Emerging and Selected Topics in Circuits and Systems",
      details: "12.2 (June 2023), pages 486–499. Impact Factor: 3.7",
    },
    {
      category: "Journals",
      authors: "Aman Sinha, Bo-Cheng Lai, and Jhih-Yong Mai",
      title: "A Bin-Based Indexing for Scalable Range Join on Genomic Data",
      venue:
        "IEEE/ACM Transactions on Computational Biology and Bioinformatics",
      details: "20.3 (January 2023), pages 2210–2222. Impact Factor: 3.6",
    },
    {
      category: "Conference Papers",
      authors: "Aman Sinha, Shih-Chen Lo, and Bo-Cheng Lai",
      title: "Multi-Dimensional Range Joins on HBM-Enabled FPGAs",
      venue:
        "International Symposium on Circuits and Systems (ISCAS)",
      details: "London, United Kingdom, May 2025. Accepted.",
    },
    {
      category: "Conference Papers",
      authors: "Aman Sinha and Bo-Cheng Lai",
      title: "Near-DRAM Accelerated Matrix Multiplications",
      venue:
        "17th International Symposium on Embedded Multicore/Many-core System-on-Chip (MCSoC)",
      details: "Kuala Lumpur, Malaysia, December 2024.",
    },
    {
      category: "Conference Papers",
      authors: "Aman Sinha, Pei-Yi Liu, Yuhao Fang, Jhih-Yong Mai, and Bo-Cheng Lai",
      title: "GRONA: A Framework for Gather-and-Reduce on Near-Memory Accelerators",
      venue:
        "16th International Symposium on Embedded Multicore/Many-core System-on-Chip (MCSoC)",
      details: "Singapore, December 2023.",
    },
    {
      category: "Conference Papers",
      authors: "Aman Sinha, Yuhao Fang, and Bo-Cheng Lai",
      title:
        "REGAL: Reprogrammable Engines for Genome Analysis on LPDDR4x-based Stacked DRAM",
      venue: "International Symposium on Circuits and Systems (ISCAS)",
      details: "Monterey, California, USA, May 2023.",
    },
    {
      category: "Conference Papers",
      authors: "Aman Sinha, Jhih-Yong Mai, and Bo-Cheng Lai",
      title: "MSIM: A Highly Parallel Near-Memory Accelerator for MinHash Sketch",
      venue: "35th International System-on-Chip Conference (SOCC)",
      details: "Belfast, United Kingdom, September 2022.",
    },
    {
      category: "Conference Papers",
      authors: "Aman Sinha and Bo-Cheng Lai",
      title:
        "DP2: A Highly Parallel Range Join for Genome Analysis on Distributed Computing Platform",
      venue:
        "International Conference on High Performance Computing & Simulation (HPCS)",
      details: "Dublin, Ireland, July 2019.",
    },
    {
      category: "Poster and Workshop Presentations",
      authors: "Aman Sinha, Shih-Chen Lo, and Bo-Cheng Lai",
      title:
        "Accelerating Range-Joins for Big Data Genomic Variant Annotation on HBM-enabled FPGAs",
      venue: "Design Automation Conference (DAC 2024)",
      details: "San Francisco, USA, June 2024.",
    },
    {
      category: "Poster and Workshop Presentations",
      authors: "Yuhao Fang, Aman Sinha, and Bo-Cheng Lai",
      title:
        "REAL-GSM: Re-programmable Engines for Acceleration on LPDDR4x-based Stacked DRAM to Support Genomic String Matching",
      venue:
        "4th HPCA Workshop on Accelerator Architecture in Computational Biology and Bioinformatics (AACBB 2022)",
      details: "New York, USA, June 2022.",
    },
    {
      category: "Poster and Workshop Presentations",
      authors: "Aman Sinha and Bo-Cheng Lai",
      title: "A Bin-based Indexing for Scalable Range Join on Genomic Data",
      venue: "Design Automation Conference (DAC 2020)",
      details: "San Francisco, USA, June 2020.",
    },
    {
      category: "Patents",
      authors: "翁伯丞, 辛安, 等",
      title:
        "執行局部對齊的方法、變異點判別方法、及用於促進變異點偵測的處理裝置和系統",
      venue: "Taiwan Invention Patent",
      details: "2025.",
    },
    {
      category: "Patents",
      authors: "Bo-Cheng Lai and Aman Sinha",
      title:
        "Method for Performing Local Alignment, Method of Variant Calling, and Processing Device and System for Facilitating Variant Calling",
      venue: "US Invention Patent",
      details: "2025.",
    },
  ],
  researchAreas: [],
  projects: [],
  courses: [
    {
      term: "2025 Spring",
      courses: [
        "Computer Architecture (IICD503)",
        "Open Source Prototype Systems and Applications (IICD532)",
      ],
    },
  ],
  members: [],
  gallery: [],
  schedule: [],
};

const { backgroundImage: _backgroundImage, ...heroInitialValue } =
  defaultSiteContent.hero;
const { photo: _investigatorPhoto, ...investigatorInitialValue } =
  defaultSiteContent.investigator;

export const siteContentInitialValue = {
  ...defaultSiteContent,
  hero: heroInitialValue,
  investigator: investigatorInitialValue,
};

const projectId =
  import.meta.env.VITE_SANITY_PROJECT_ID?.trim() || "8utbeerw";
export const sanityDataset =
  import.meta.env.VITE_SANITY_DATASET?.trim() || "production";
export const isSanityConfigured =
  projectId.length > 0 && projectId !== "your-project-id";

export const sanityConfig = {
  projectId: isSanityConfigured ? projectId : "your-project-id",
  dataset: sanityDataset,
  apiVersion: "2025-01-01",
  useCdn: true,
};

const sanityClient = isSanityConfigured ? createClient(sanityConfig) : null;
const imageBuilder = sanityClient ? imageUrlBuilder(sanityClient) : null;

export function getCmsImageUrl(
  image: CmsImage | null | undefined,
  fallback = "",
): string {
  const assetRef = image?.asset?._ref;
  if (!assetRef || !imageBuilder) return fallback;
  return imageBuilder
    .image({ asset: { _ref: assetRef } })
    .auto("format")
    .url();
}

const siteContentQuery = '*[_type == "siteContent" && _id == "siteContent"][0]';

export function mergeSiteContent(
  remote: Partial<SiteContent> | null,
): SiteContent {
  if (!remote) return defaultSiteContent;

  return {
    ...defaultSiteContent,
    ...remote,
    hero: { ...defaultSiteContent.hero, ...remote.hero },
    home: { ...defaultSiteContent.home, ...remote.home },
    investigator: {
      ...defaultSiteContent.investigator,
      ...remote.investigator,
      contact: {
        ...defaultSiteContent.investigator.contact,
        ...remote.investigator?.contact,
      },
    },
    publications: remote.publications ?? defaultSiteContent.publications,
    researchAreas: remote.researchAreas ?? defaultSiteContent.researchAreas,
    projects: remote.projects ?? defaultSiteContent.projects,
    courses: remote.courses ?? defaultSiteContent.courses,
    members: remote.members ?? defaultSiteContent.members,
    gallery: remote.gallery ?? defaultSiteContent.gallery,
    schedule: remote.schedule ?? defaultSiteContent.schedule,
  };
}

export async function fetchSiteContent(): Promise<Partial<SiteContent> | null> {
  if (!sanityClient) return null;
  return sanityClient.fetch<Partial<SiteContent> | null>(siteContentQuery);
}
