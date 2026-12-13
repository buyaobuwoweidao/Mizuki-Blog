// 公告数据配置
// 用于"公告"页与侧边栏公告栏

export interface AnnouncementItem {
	id: number;
	date: string; // 发布时间 YYYY-MM-DD
	content: string;
	pinned?: boolean; // 置顶
	important?: boolean; // 重要标记
}

export const announcementsData: AnnouncementItem[] = [
	{
		id: 1,
		date: "2026-10-01",
		content:
			"欢迎来到我的小窝～本站正在建设中，敬请期待！ (｡•̀ᴗ-)✧ 感谢你的光临，随手逛逛吧～",
		pinned: true,
		important: true,
	},
	{
		id: 2,
		date: "2026-10-01",
		content:
			"🎬 新增视频注入功能：文章里可以直接嵌入 B 站视频啦！第一篇示范《剑星：血雨预告》已上线，快去围观 (≧▽≦)",
	},
	{
		id: 3,
		date: "2026-10-01",
		content:
			"📢 公告栏升级：新增专门的公告页面，以后有什么大事小事都会在这里同步～",
	},
	{
		id: 4,
		date: "2026-09-30",
		content:
			"🦋 换上新 Logo 啦！方形黑蝴蝶图标，和流萤主题更搭了（笑）",
	},
	{
		id: 5,
		date: "2026-09-25",
		content:
			"✨ 博客新功能预告：留言板、动态页、书签导航都在路上，正在一点点缝进来～",
	},
	{
		id: 6,
		date: "2026-10-02",
		content:
			"🧱 本站已接入「MC 专区」！收录了站长多年收集的 120+ 个 MC 网站（整合包/地图/皮肤/工具/社区），并新增「作弊客户端」独立板块（仅供学习交流，站主不推荐使用 (｡•̀ᴗ-)✧）。特别致敬：整理内容参考自 mcisee.top 等社区导航站与各位 MC 作者，感谢他们的分享！若您认为本站收录的内容侵犯了您的权益，请联系站长删除，侵删致歉 (人´∀｀) 多谢各位的包容与支持～",
		important: true,
	},
	{
		id: 7,
		date: "2026-10-02",
		content:
			"🌙 深夜碎碎念《小时候如此，长大也这样》上线了：从小学到毕业，不过十几个春秋；赚钱难、长大贵，还有那些长大以后不敢想的事。情绪上来了就写下来，感谢愿意听我废话的你 (´･ω･`)",
	},
	{
		id: 8,
		date: "2026-10-03",
		content:
			"✨ 55 篇文章全部完成样式重排：发光标题、彩色高亮、碎碎念小框，每篇按主题配色，正文一字未动。乌托邦那篇换上了作者 Limit 小火柴的官方启动画面，致敬小火柴大大的用心创作！文末统一加了「本篇仅为个人主观感受」，引用外部素材的文章都有标注来源，若有侵权请联系站长删除 (人´∀｀)",
		important: true,
	},
	{
		id: 9,
		date: "2026-12-13",
		content:
			"🦋 全站换装「流萤·末光」！首页整屏立绘改版，配色统一成末光青蓝，内页顶部横幅也换成了同一张官方立绘，看板娘 iframe 路径顺手修好了——左下角流萤终于能正常出来啦 (≧▽≦)",
		pinned: true,
		important: true,
	},
	{
		id: 10,
		date: "2026-12-13",
		content:
			"🖼️ 文章封面大换血：24 张 AI 感插画全部换成官方美术与真实摄影——MC、PvZ、永劫、ICEY、星铁的官方图，加上流浪猫、雨天窗、暖光厨房、素描本、天安门实拍。以后尽量不往站里塞 AI 图了 (人´∀｀)",
		important: true,
	},
	{
		id: 11,
		date: "2026-12-13",
		content:
			"🎬 新文上线《追萧一白的原创动画》：B 站原创剧情动画 UP 主「萧一白呀」，微恐怖加悬疑，偶尔沙雕一把，是我会专门点进空间看有没有更新的那种。",
	},
	{
		id: 12,
		date: "2026-12-13",
		content:
			"📷 流萤相册新增 8 张：官方立绘横版、竖版、方形各一张，加上同人画师的烟花、晴空、纸飞机几张唯美向插画，凑齐一整套。",
	},
];

// 获取所有公告（按时间倒序）
export function getAnnouncements(): AnnouncementItem[] {
	return [...announcementsData].sort((a, b) => b.id - a.id);
}

// 获取置顶公告
export function getPinnedAnnouncements(): AnnouncementItem[] {
	return announcementsData.filter((a) => a.pinned);
}
