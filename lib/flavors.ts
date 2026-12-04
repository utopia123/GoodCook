/**
 * 川菜 24 味型对照表
 *
 * 来源：周南提供的《味型对照表》图片（2026-12-04），三类 24 种。
 * 字段按原表四列组织：味型 / 口味特点 / 主要调味品 / 代表菜肴。
 * 文案照原文录入，未做改写；调味品与菜肴保持「、」分隔的原始表述。
 */

export type FlavorGroupId = 'mala' | 'spicy' | 'fresh'

export type FlavorGroup = {
  id: FlavorGroupId
  name: string
  /** 该类别下的味型序号区间（含端点） */
  from: number
  to: number
}

export type Flavor = {
  /** 原表序号 1–24 */
  id: number
  name: string
  group: FlavorGroupId
  /** 口味特点 */
  taste: string
  /** 主要调味品（原文，顿号分隔） */
  seasonings: string
  /** 代表菜肴（原文，顿号分隔） */
  dishes: string
}

export const FLAVOR_GROUPS: FlavorGroup[] = [
  { id: 'mala', name: '麻辣（含）类味型', from: 1, to: 10 },
  { id: 'spicy', name: '辛香类味型', from: 11, to: 18 },
  { id: 'fresh', name: '咸鲜酸甜类味型', from: 19, to: 24 },
]

export const FLAVORS: Flavor[] = [
  {
    id: 1,
    name: '麻辣味',
    group: 'mala',
    taste: '麻味突出、辣味适度，兼具咸、鲜、香、辛',
    seasonings: '花椒（粒、粉、油）、辣椒（鲜、干、面）、辣酱等',
    dishes: '水煮鱼、水煮牛肉、麻婆豆腐',
  },
  {
    id: 2,
    name: '红油味',
    group: 'mala',
    taste: '香、辣，辣而不燥，香味醇厚',
    seasonings: '特制红油、酱油、白糖等，多用于凉菜',
    dishes: '红油耳页、红油鸡丝',
  },
  {
    id: 3,
    name: '泡椒味',
    group: 'mala',
    taste: '鲜香微辣、略带回甜、微酸',
    seasonings: '川红泡椒、醪糟汁、冰糖',
    dishes: '泡椒双脆、泡椒仔兔',
  },
  {
    id: 4,
    name: '酸辣味',
    group: 'mala',
    taste: '醇酸微辣、咸鲜味浓',
    seasonings: '各种辣椒、生姜（取姜辣）、醋、胡椒粉等',
    dishes: '酸辣鱿鱼、酸辣海参、酸辣蕨根粉等',
  },
  {
    id: 5,
    name: '糊辣味',
    group: 'mala',
    taste: '香辣咸鲜、糊香突出',
    seasonings: '干辣椒或辣椒面、花椒',
    dishes: '糊辣鲫鱼、炝炒类菜',
  },
  {
    id: 6,
    name: '鱼香味',
    group: 'mala',
    taste: '甜酸咸鲜辣兼备，姜葱蒜香味突出',
    seasonings: '泡红辣椒、姜、蒜、葱、醋、白糖',
    dishes: '鱼香肉丝、鱼香茄子',
  },
  {
    id: 7,
    name: '怪味',
    group: 'mala',
    taste: '麻、辣、咸、鲜、甜、酸、香众味融合，和谐而富层次',
    seasonings: '花椒粉或油、红油、麻酱、川盐、酱油、醋、姜、葱、蒜、白糖、芝麻等',
    dishes: '怪味鸡丝、怪味兔丁等，多用于凉菜',
  },
  {
    id: 8,
    name: '家常味',
    group: 'mala',
    taste: '咸鲜微辣、略带回甜或醋香',
    seasonings: '郫县豆瓣、泡红椒、永川豆豉、白糖、姜、蒜等',
    dishes: '家常豆腐、回锅肉',
  },
  {
    id: 9,
    name: '陈皮味',
    group: 'mala',
    taste: '麻辣味厚、陈皮香味突出、略带回甜',
    seasonings: '陈皮、干辣椒、花椒、红油、醪糟、白糖、醋、香油等',
    dishes: '陈皮牛肉、陈皮兔丁，多用于凉菜',
  },
  {
    id: 10,
    name: '椒麻味',
    group: 'mala',
    taste: '椒麻辛香、咸鲜适口',
    seasonings: '花椒粒及油、小葱、醋、鲜汤、芝麻油等',
    dishes: '椒麻鸡、椒麻去骨鸭掌等，多用于凉菜',
  },
  {
    id: 11,
    name: '姜汁味',
    group: 'spicy',
    taste: '咸鲜微辣、姜味醇厚',
    seasonings: '姜汁、酱油、醋、白糖等',
    dishes: '姜汁鸡、姜汁豇豆、红杏鸡',
  },
  {
    id: 12,
    name: '蒜泥味',
    group: 'spicy',
    taste: '咸鲜微辣、蒜香突出，多用于凉菜',
    seasonings: '大蒜、红酱油、红油、白糖、川盐等',
    dishes: '蒜泥白肉、蒜泥茄子',
  },
  {
    id: 13,
    name: '芥末味',
    group: 'spicy',
    taste: '咸鲜微辣、冲辣突出，多用于凉菜',
    seasonings: '芥籽粉、芥末油或膏、白醋、盐、白糖等',
    dishes: '芥末肚丝、芥末鸭掌',
  },
  {
    id: 14,
    name: '烟熏味',
    group: 'spicy',
    taste: '气味芳香、烟香突出、咸鲜可口且滋味醇厚',
    seasonings: '熏料（茶叶、柏枝、樟叶、花生壳、稻壳及白糖等）、五香粉或香辛料、川盐等',
    dishes: '樟茶鸭、烟熏香肠、茶香鸡',
  },
  {
    id: 15,
    name: '糟香味',
    group: 'spicy',
    taste: '咸鲜醇香、糟味突出、略带回甜',
    seasonings: '（黄）酒糟、糟油或醪糟、川盐、白糖或冰糖',
    dishes: '香糟肉、糟醉冬笋',
  },
  {
    id: 16,
    name: '五香味',
    group: 'spicy',
    taste: '咸鲜醇香，香料味浓',
    seasonings: '多种天然香辛料、川盐、冰糖（色）、姜、葱等',
    dishes: '香酥鸭、各种川式卤味',
  },
  {
    id: 17,
    name: '酱香味',
    group: 'spicy',
    taste: '咸鲜微甜、酱香浓郁',
    seasonings: '甜面酱、干黄酱、川盐、酱油等',
    dishes: '太白酱肉、酱爆鸭舌',
  },
  {
    id: 18,
    name: '椒盐味',
    group: 'spicy',
    taste: '咸鲜香麻',
    seasonings: '花椒粉、川盐等',
    dishes: '椒盐茄饼、椒盐里脊',
  },
  {
    id: 19,
    name: '咸鲜味',
    group: 'fresh',
    taste: '咸鲜适度、清香可口，本味突出',
    seasonings: '川盐、鲜汤，偶用酱油、白糖、香油、姜、葱等',
    dishes: '开水白菜、白汁鱼肚',
  },
  {
    id: 20,
    name: '糖醋味',
    group: 'fresh',
    taste: '甜酸味浓、回味咸鲜',
    seasonings: '白糖、醋、酱油、川盐等',
    dishes: '糖醋排骨、糖醋鲤鱼',
  },
  {
    id: 21,
    name: '荔枝味',
    group: 'fresh',
    taste: '甜酸咸鲜、味似荔枝',
    seasonings: '川盐、醋、白糖、酱油等',
    dishes: '锅巴肉片、宫保鸡丁',
  },
  {
    id: 22,
    name: '麻酱味',
    group: 'fresh',
    taste: '咸鲜醇香、麻酱浓郁',
    seasonings: '芝麻酱、香油、川盐、鸡汤或汁、白醋等（偶加红油）',
    dishes: '麻酱鱼肚、麻酱凤尾',
  },
  {
    id: 23,
    name: '醇甜味',
    group: 'fresh',
    taste: '纯甜而香、醇厚柔美',
    seasonings: '白糖、饴糖、冰糖、蜂蜜、蜜饯、桂花等',
    dishes: '玫瑰锅炸、糖粘羊尾',
  },
  {
    id: 24,
    name: '咸甜味',
    group: 'fresh',
    taste: '咸甜并重，兼有鲜香',
    seasonings: '川盐、冰糖或白糖、偶用醪糟汁与五香粉等',
    dishes: '樱桃肉、冰糖肘子',
  },
]

/** 按类别分组，供页面直接渲染 */
export function flavorsByGroup(): { group: FlavorGroup; items: Flavor[] }[] {
  return FLAVOR_GROUPS.map((group) => ({
    group,
    items: FLAVORS.filter((f) => f.group === group.id),
  }))
}

/** 关键词搜索：匹配味型名、口味特点、调味品、代表菜 */
export function searchFlavors(keyword: string): Flavor[] {
  const q = keyword.trim().toLowerCase()
  if (!q) return FLAVORS
  return FLAVORS.filter((f) =>
    [f.name, f.taste, f.seasonings, f.dishes].some((v) =>
      v.toLowerCase().includes(q),
    ),
  )
}
