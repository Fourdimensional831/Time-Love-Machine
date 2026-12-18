// 相册按顺序添加路径，每四张自动分成一页。
// 也可写成 { src: "photos/spring.jpg", alt: "春天的合照" }。
const journalPhotos = (category, count) => Array.from({length: count}, (_, i) => {
  const file = String(i + 1).padStart(3, "0") + ".webp";
  return { src: "assets/journals/" + category + "/" + file,
    alt: category + " 照片 " + (i + 1) };
});
window.photos = {
  loves: journalPhotos("loves", 6),
  arguments: journalPhotos("arguments", 4),
  trips: journalPhotos("trips", 54).filter((_, i) => !new Set([5,7,15,16,19,20,21,22,23,24,25,26,27,28,29,32,33,34,36,37,38,39,41,42,52,54]).has(i + 1)),
  foods: [
    "两杯青绿色的冰饮", "砂锅里的米饭和肉", "水边的露台餐桌", "屋檐下的湖景和茶具",
    "鸳鸯火锅", "暖光下的小吃和红碗", "一桌拌面和小菜", "白色方盘里的凉菜和汤锅",
    "辣椒和香菜铺满的肉菜", "两道菜和一盅汤", "一桌家常菜和小番茄", "炒肉、米饭和可乐",
    "绿托盘上的煎蛋拌饭", "香菜盖着的砂锅饭", "吧台上的玻璃罐", "木桌上的汤面",
    "铺满红辣椒的烤鱼", "烤盘、蔬菜和米饭", "几碗不同的饭菜", "小锅里的辣味菜",
    "白桌上的两碗饭菜和小菜", "炭火上的烤串", "一桌面条、米饭和小菜", "热腾腾的两锅汤",
    "手里的两杯咖啡", "杯盖上放着筷子的纸杯", "圆桌上的一杯饮料", "货架上排满的袋装面",
    "贴满彩色便签的泡面货架", "两碗面和小菜拼盘", "便签墙前的两碗面", "筷子夹起的面条",
    "两碗热面和三格小菜", "自助泡面店的霓虹招牌", "货架上的绿色瓶装饮料", "玉米味零食的包装",
    "手里拿着巧克力冰淇淋甜筒", "巧克力冰淇淋和水果特写", "锅里的两只螃蟹", "一碗铺着肉片的面",
    "肉片面和红色汤勺", "撒了葱花的金黄色汤面", "一碗辣椒炒肉", "烤盘上的肉和蒜瓣",
    "薯条、纸袋和两杯饮料"
  ].map((alt, i) => {
    const file = String(i + 1).padStart(3, "0") + ".webp";
    return { src: "assets/journals/foods/" + file, alt };
  }),
  movies: journalPhotos("movies", 5).filter((_, i) => ![3, 4].includes(i + 1)),
  future: journalPhotos("future", 1)
};
