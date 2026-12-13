// Skill data configuration file
// Used to manage data for the skill display page

export interface Skill {
	id: string;
	name: string;
	description: string;
	icon: string; // Iconify icon name
	category: "frontend" | "backend" | "database" | "tools" | "other";
	level: "beginner" | "intermediate" | "advanced" | "expert";
	experience: {
		years: number;
		months: number;
	};
	projects?: string[]; // Related project IDs
	certifications?: string[];
	color?: string; // Skill card theme color
}

export const skillsData: Skill[] = [
	{
		id: "html-css",
		name: "HTML / CSS",
		description:
			"能写干净的语义化结构与响应式布局，日常折腾博客样式的主力技能。",
		icon: "vscode-icons:file-type-html",
		category: "frontend",
		level: "intermediate",
		experience: { years: 1, months: 6 },
		projects: ["mizuki-blog"],
		color: "#e34f26",
	},
	{
		id: "astro",
		name: "Astro 框架",
		description:
			"用 Astro 搭建并二次定制本站，熟悉组件、内容集合与部署流程。",
		icon: "devicon:astro",
		category: "frontend",
		level: "intermediate",
		experience: { years: 0, months: 10 },
		projects: ["mizuki-blog"],
		color: "#ff5d01",
	},
	{
		id: "git",
		name: "Git / GitHub",
		description:
			"日常用 Git 管理博客源码，熟练 GitHub Pages 部署与 GitHub Actions 自动化。",
		icon: "devicon:git",
		category: "tools",
		level: "intermediate",
		experience: { years: 1, months: 2 },
		projects: ["mizuki-blog", "friends-verse"],
		color: "#f05033",
	},
	{
		id: "photoshop",
		name: "Photoshop 图像处理",
		description:
			"会做封面图、头像与皮肤素材的后期处理，流萤桌面皮肤的壁纸与图标都出自这里。",
		icon: "devicon:photoshop",
		category: "tools",
		level: "beginner",
		experience: { years: 1, months: 0 },
		projects: ["firefly-desktop"],
		color: "#31a8ff",
	},
	{
		id: "python",
		name: "Python",
		description:
			"会写脚本处理小任务：批量处理图片、解析数据、写点自动化小工具。",
		icon: "devicon:python",
		category: "other",
		level: "beginner",
		experience: { years: 0, months: 8 },
		color: "#3776ab",
	},
	{
		id: "svelte",
		name: "Svelte 组件",
		description:
			"移植了动态页与音乐播放器等 Svelte 组件，会改数据接入与交互逻辑。",
		icon: "devicon:svelte",
		category: "frontend",
		level: "beginner",
		experience: { years: 0, months: 4 },
		projects: ["mizuki-blog", "firefly-fusion"],
		color: "#ff3e00",
	},
	{
		id: "tailwind",
		name: "Tailwind CSS",
		description:
			"日常改样式的主力工具，博客的卡片、布局、响应式全靠它。",
		icon: "devicon:tailwindcss",
		category: "frontend",
		level: "intermediate",
		experience: { years: 1, months: 0 },
		projects: ["mizuki-blog"],
		color: "#38bdf8",
	},
	{
		id: "video-editing",
		name: "视频剪辑",
		description:
			"用剪映做番剧混剪和日常 Vlog，会上字幕、卡点与简单特效。",
		icon: "material-symbols:movie",
		category: "other",
		level: "beginner",
		experience: { years: 0, months: 6 },
		color: "#ff4d6d",
	},
	{
		id: "drone",
		name: "无人机操控",
		description:
			"会操控无人机飞行，懂航拍视角与基础飞行安全，了解实名登记、禁飞区与高度限制等合规知识。",
		icon: "mdi:drone",
		category: "other",
		level: "intermediate",
		experience: { years: 0, months: 6 },
		color: "#00a3ff",
	},
	{
		id: "ai-tools",
		name: "开源 AI 工具折腾",
		description:
			"喜欢折腾各类开源 AI 工具：本地模型、语音合成、转写……装好就跑，跑完就玩 (ᐡ •͈ ·̫ •͈ ᐡ)",
		icon: "tabler:sparkles",
		category: "tools",
		level: "beginner",
		experience: { years: 0, months: 8 },
		projects: ["ollama-local-ai", "deepseek-harness"],
		color: "#a855f7",
	},
	{
		id: "mc-ecosystem",
		name: "Minecraft 生态折腾",
		description:
			"常玩整合包，会配模组、光影与启动器，下载资源、绕行镜像都门儿清。",
		icon: "mdi:minecraft",
		category: "other",
		level: "intermediate",
		experience: { years: 1, months: 6 },
		projects: ["pcl2-launcher", "mc-modpack-collection"],
		color: "#54b435",
	},
	{
		id: "markdown-writing",
		name: "Markdown 写作与排版",
		description:
			"习惯用 Markdown 写长文：标题层级、代码块、颜文字与图文混排，博客里几十篇文章都是这样码出来的。",
		icon: "simple-icons:markdown",
		category: "tools",
		level: "intermediate",
		experience: { years: 1, months: 0 },
		projects: ["mizuki-blog"],
		color: "#000000",
	},
	{
		id: "hardware-maintenance",
		name: "电脑硬件维护",
		description:
			"给自己的笔记本清灰、换内存、查掉盘，装系统、分区、排查卡顿这类活儿都能自己上手。",
		icon: "mdi:laptop-wrench",
		category: "other",
		level: "beginner",
		experience: { years: 1, months: 0 },
		color: "#607d8b",
	},
	{
		id: "rainmeter",
		name: "Rainmeter 桌面美化",
		description:
			"用 Rainmeter 搭配壁纸引擎搭桌面：悬浮时钟、天气、播放器小组件，配色跟着流萤主题走。",
		icon: "mdi:monitor-dashboard",
		category: "tools",
		level: "beginner",
		experience: { years: 0, months: 8 },
		projects: ["firefly-desktop"],
		color: "#00b4d8",
	},
	{
		id: "nodejs",
		name: "Node.js 与构建工具",
		description:
			"会用 npm / pnpm 装依赖、跑 Astro 构建，遇到报错看日志定位，能自己修好再推送部署。",
		icon: "devicon:nodejs",
		category: "frontend",
		level: "beginner",
		experience: { years: 0, months: 8 },
		projects: ["mizuki-blog", "firefly-fusion"],
		color: "#539e43",
	},
];
