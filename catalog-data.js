// 中澳大宗海运双清到门 · 全品类货物与经验密度数据库（完整全覆盖版）
// 基准来源：/Users/Apple/Desktop/澳洲物流/中澳大宗海运全品类分级与报价对照总表.md（待归档至总纲目录）
// densityKgPerCbm：行业常见打包装箱经验密度（KG/立方），用于客户只知道重量不知道体积时自动反推估算方数

window.LOGISTICS_CONFIG = {
  brandName: "中澳大宗海运 · 业务员报价中台",
  warehouseCN: "广东中山仓",
  costPerCbm: 1000,
  minCbm: 1.0,
  maxKgPerCbm: 500,
  overLengthCm: 300,
  overLengthFeeRate: 0.30,
  tailgateFeePerPallet: 550,
  accessPin: "8888",
  tiers: {
    1: {
      id: 1,
      name: "第一档 · 普通货大宗专线",
      shortName: "普货大宗",
      pricePerCbm: 1600,
      color: "emerald",
      badgeText: "1,600 元/方",
      desc: "无原木竹藤 / 无电无磁 / 非食品药妆 / 全新常规普货"
    },
    2: {
      id: 2,
      name: "第二档 · 普通敏感货专线",
      shortName: "普通敏感",
      pricePerCbm: 2200,
      color: "blue",
      badgeText: "2,200 元/方",
      desc: "原木制品 / 带电带磁与全新设备 / 常规零食饮品 / 洗护日化"
    },
    3: {
      id: 3,
      name: "第三档 · 高敏食品/农副/特敏专线",
      shortName: "高敏/特敏",
      pricePerCbm: 3000,
      color: "rose",
      badgeText: "3,000 元/方",
      desc: "肉蛋奶 / 五谷大米 / 酱料料酒 / 中药蜂蜜 / 化妆品 / 竹藤 / 二手设备"
    },
    0: {
      id: 0,
      name: "🚫 绝对禁运红线（坚决不接）",
      shortName: "禁运不接",
      pricePerCbm: 0,
      color: "slate",
      badgeText: "禁止承运",
      desc: "烟酒类及中国法律明令禁止出口物品"
    }
  }
};

window.CARGO_CATALOG = [
  // ================= 第三档：高敏食品 / 农副 / 特敏专线 (3,000 元/方) =================
  // 1. 肉蛋奶及动物源食品
  { id: "t3-01", name: "大米 / 五常大米 / 东北大米", category: "五谷杂粮与农副干货", tier: 3, densityKgPerCbm: 700, defaultUnitKg: 1, keywords: "大米,五常米,东北大米,香米,泰国米,珍珠米,粳米,米,粮食", note: "极高密度重货，1方通常可装650~750KG，超过500KG按重折算" },
  { id: "t3-02", name: "小米 / 糯米 / 黑米 / 薏米 / 杂粮豆类", category: "五谷杂粮与农副干货", tier: 3, densityKgPerCbm: 650, defaultUnitKg: 5, keywords: "小米,糯米,黑米,薏米,红豆,绿豆,黄豆,黑豆,杂粮,八宝粥,杂粮粥,玉米碴,燕麦,藜麦", note: "高密度五谷豆类，按实际体积与重量÷500取大值" },
  { id: "t3-03", name: "面粉 / 淀粉 / 玉米淀粉 / 糯米粉", category: "五谷杂粮与农副干货", tier: 3, densityKgPerCbm: 600, defaultUnitKg: 25, keywords: "面粉,高筋面粉,低筋面粉,淀粉,红薯淀粉,玉米淀粉,糯米粉,粘米粉,生粉", note: "袋装粉类重货，注意防潮密封" },
  { id: "t3-04", name: "火腿肠（双汇等肉肠）", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 280, defaultUnitKg: 10, keywords: "火腿肠,双汇,双汇火腿肠,玉米肠,肉肠,王中王,热狗肠,鸡肉肠,鱼肠", note: "中密度箱装食品，1方约250~320KG" },
  { id: "t3-05", name: "凤爪 / 卤味鸭脖 / 鸭掌 / 鸡爪 / 猪蹄", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 220, defaultUnitKg: 5, keywords: "凤爪,王小卤,有友,泡椒凤爪,虎皮凤爪,鸭脖,周黑鸭,绝味,卤味,鸭掌,鸡爪,猪蹄,鸡翅,卤蛋", note: "小袋独立包装偏蓬松，1方约200~250KG" },
  { id: "t3-06", name: "牛肉干 / 猪肉脯 / 肉松", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 240, defaultUnitKg: 5, keywords: "牛肉干,风干牛肉,猪肉脯,靖江猪肉脯,肉松,海苔肉松,肉干,牛肉粒", note: "高敏肉类零食" },
  { id: "t3-07", name: "腊肉 / 腊肠 / 广式香肠 / 烤肠", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 320, defaultUnitKg: 5, keywords: "腊肉,腊肠,广式香肠,川味香肠,香肠,熏肉,火腿,金华火腿,培根,烤肠,台式烤肠", note: "真空腌腊肉制品，注意海运高温保质期" },
  { id: "t3-08", name: "午餐肉罐头 / 肉罐头 / 鱼罐头", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 520, defaultUnitKg: 12, keywords: "午餐肉,梅林午餐肉,肉罐头,红烧肉罐头,鱼罐头,豆豉鲮鱼,罐头", note: "金属罐装高密度重货" },
  { id: "t3-09", name: "自热火锅 / 自热米饭（含肉包）", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 170, defaultUnitKg: 0.4, keywords: "自热火锅,自热米饭,自嗨锅,海底捞自热,小火锅,懒人火锅", note: "盒装较泡，1方约150~190KG（注意发热包需确认包装）" },
  { id: "t3-10", name: "螺蛳粉 / 酸辣粉 / 含肉方便面", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 180, defaultUnitKg: 0.35, keywords: "螺蛳粉,螺狮粉,好欢螺,李子柒,酸辣粉,嗨吃家,方便面,泡面,康师傅,统一,红烧牛肉面,拌面,含肉", note: "含动物油/肉包/腐竹料包走三档（纯素无肉可走二档）" },
  { id: "t3-11", name: "酸奶 / 果奶 / 旺仔牛奶 / AD钙奶", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 480, defaultUnitKg: 6, keywords: "酸奶,安慕希,莫斯利安,果奶,旺仔牛奶,AD钙奶,娃哈哈,养乐多,营养快线,常温奶,纯牛奶,乳饮,含乳饮料", note: "整箱液态乳饮重货，1方约450~520KG" },
  { id: "t3-12", name: "奶油蛋糕 / 蛋黄酥 / 月饼 / 烘焙糕点", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 200, defaultUnitKg: 2, keywords: "奶油蛋糕,蛋糕,蛋黄酥,月饼,五仁月饼,莲蓉蛋黄,流心月饼,绿豆糕,肉松小贝,奶酪包,面包,糕点", note: "含蛋奶烘焙品，海运柜内高温请注意保质期" },
  { id: "t3-13", name: "皮蛋 / 松花蛋 / 咸鸭蛋", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 380, defaultUnitKg: 5, keywords: "皮蛋,松花蛋,变蛋,咸鸭蛋,高邮咸鸭蛋,流油咸蛋,海鸭蛋,蛋黄,蛋制品", note: "易碎品，建议泡沫箱加固或打木架" },
  { id: "t3-14", name: "奶粉 / 奶片 / 奶酪棒 / 炼乳", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 340, defaultUnitKg: 5, keywords: "奶粉,成人奶粉,羊奶粉,奶片,内蒙古奶片,奶酪棒,芝士,炼乳,淡奶,黄油,奶油", note: "乳制品类高敏货" },
  { id: "t3-15", name: "宠物粮 / 猫粮 / 狗粮 / 猫条 / 宠物零食", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 350, defaultUnitKg: 10, keywords: "宠物粮,猫粮,狗粮,猫条,猫罐头,冻干,宠物零食,磨牙棒,含动物成分", note: "含动物肉类成分宠物食品走第三档" },

  // 2. 五谷农副与干货香料
  { id: "t3-16", name: "干香菇 / 干木耳 / 银耳 / 菌菇干货", category: "五谷杂粮与农副干货", tier: 3, densityKgPerCbm: 160, defaultUnitKg: 5, keywords: "香菇,干香菇,花菇,木耳,黑木耳,干木耳,银耳,白木耳,虫草花,竹荪,茶树菇,羊肚菌,菌菇,松茸,干货", note: "干货菌菇体积较泡，1方约140~180KG" },
  { id: "t3-17", name: "红枣 / 桂圆干 / 葡萄干 / 核桃坚果", category: "五谷杂粮与农副干货", tier: 3, densityKgPerCbm: 260, defaultUnitKg: 5, keywords: "红枣,和田大枣,灰枣,桂圆,桂圆干,龙眼干,葡萄干,核桃,瓜子,洽洽瓜子,花生,开心果,腰果,碧根果,坚果,果干,山楂", note: "干果坚果农副类" },
  { id: "t3-18", name: "干辣椒 / 花椒 / 八角 / 桂皮 / 香叶 / 孜然香料", category: "五谷杂粮与农副干货", tier: 3, densityKgPerCbm: 180, defaultUnitKg: 5, keywords: "干辣椒,辣椒面,辣椒粉,花椒,青花椒,麻椒,八角,大料,桂皮,香叶,孜然,草果,白芷,小茴香,十三香,五香粉,卤料包,香料", note: "中餐馆高频刚需天然香料" },
  { id: "t3-19", name: "干海带 / 紫菜 / 干贝 / 虾米 / 海味干货", category: "五谷杂粮与农副干货", tier: 3, densityKgPerCbm: 240, defaultUnitKg: 5, keywords: "海带,干海带,紫菜,海苔,干贝,瑶柱,虾米,虾皮,海米,干鱿鱼,墨鱼干,鱼干,小鱼干,海参,鲍鱼干,花胶,海味干货", note: "干制海产农副品" },

  // 3. 酱料、腌菜与料酒
  { id: "t3-20", name: "料酒（烹饪用黄酒/料酒）", category: "酱料、腌菜与料酒", tier: 3, densityKgPerCbm: 500, defaultUnitKg: 12, keywords: "料酒,葱姜料酒,烹饪料酒,厨用黄酒,花雕料酒", note: "仅烹饪用料酒可走第三档（饮用白酒/红酒/啤酒绝对禁运）" },
  { id: "t3-21", name: "火锅底料（牛油/清油/番茄/菌汤）", category: "酱料、腌菜与料酒", tier: 3, densityKgPerCbm: 460, defaultUnitKg: 15, keywords: "火锅底料,牛油底料,清油底料,桥头,名扬,海底捞底料,麻辣烫底料,酸菜鱼调料,浓缩汤底", note: "中餐馆/华超核心爆款，密度高接近500KG/方" },
  { id: "t3-22", name: "豆瓣酱 / 老干妈 / 辣椒酱 / 腐乳", category: "酱料、腌菜与料酒", tier: 3, densityKgPerCbm: 500, defaultUnitKg: 15, keywords: "豆瓣酱,郫县豆瓣,老干妈,辣椒酱,牛肉酱,香菇酱,芝麻酱,花生酱,甜面酱,黄豆酱,沙茶酱,腐乳,王致和,酱料", note: "玻璃瓶装易碎且重，必须加固防漏防碎" },
  { id: "t3-23", name: "酱油 / 蚝油 / 陈醋 / 米醋 / 食用油 / 香油", category: "酱料、腌菜与料酒", tier: 3, densityKgPerCbm: 520, defaultUnitKg: 15, keywords: "酱油,生抽,老抽,海天,李锦记,蚝油,陈醋,老陈醋,米醋,白醋,香油,芝麻油,花椒油,藤椒油,辣椒油,食用油,菜籽油,花生油,调味料", note: "液体调味料高密度重货，须密封加固防漏液" },
  { id: "t3-24", name: "自制腌菜 / 泡菜 / 榨菜 / 酸菜 / 梅干菜", category: "酱料、腌菜与料酒", tier: 3, densityKgPerCbm: 420, defaultUnitKg: 10, keywords: "腌菜,自制腌菜,泡菜,四川泡菜,榨菜,乌江榨菜,酸菜,老坛酸菜,梅干菜,雪菜,咸菜,萝卜干,外婆菜,下饭菜", note: "发酵腌制品，需做好密封防胀袋漏液" },
  { id: "t3-25", name: "商用预制菜 / 半成品料理包", category: "酱料、腌菜与料酒", tier: 3, densityKgPerCbm: 450, defaultUnitKg: 10, keywords: "预制菜,料理包,常温料理包,盖浇饭料包,扣肉,梅菜扣肉,佛跳墙,半成品菜", note: "常温灭菌预制菜/料理包（不接需冷链冷冻生鲜）" },

  // 4. 中药材、滋补与蜂蜜
  { id: "t3-26", name: "中药材 / 当归 / 黄芪 / 三七 / 艾条 / 膏贴", category: "中药材、滋补与蜂蜜", tier: 3, densityKgPerCbm: 200, defaultUnitKg: 5, keywords: "中药材,中药,当归,黄芪,党参,三七,西洋参,人参,阿胶,鹿茸,艾条,艾灸,艾灸贴,膏药,中成药,感冒药,连花清瘟,草药", note: "合规出口养生中药材与中成药膏贴" },
  { id: "t3-27", name: "花茶 / 菊花 / 玫瑰花 / 金银花 / 胖大海", category: "中药材、滋补与蜂蜜", tier: 3, densityKgPerCbm: 150, defaultUnitKg: 3, keywords: "花茶,菊花,胎菊,玫瑰花茶,金银花,胖大海,茉莉花茶,桂花,决明子,蒲公英,养生茶,代用茶", note: "花草茶体积偏泡，区别于普通绿红茶" },
  { id: "t3-28", name: "陈皮 / 枸杞 / 滋补燕窝 / 保健品", category: "中药材、滋补与蜂蜜", tier: 3, densityKgPerCbm: 220, defaultUnitKg: 5, keywords: "陈皮,新会陈皮,枸杞,宁夏枸杞,黑枸杞,燕窝,即食燕窝,保健品,维生素,营养补充剂,蛋白粉,益生菌,胶原蛋白", note: "高货值滋补品建议选购3%~5%全额保价" },
  { id: "t3-29", name: "蜂蜜 / 蜂王浆 / 蜂胶", category: "中药材、滋补与蜂蜜", tier: 3, densityKgPerCbm: 550, defaultUnitKg: 10, keywords: "蜂蜜,土蜂蜜,洋槐蜜,枣花蜜,蜂王浆,蜂胶,蜂巢蜜,蜂产品", note: "澳洲严格管控蜂产品，属高敏重货" },

  // 5. 化妆品与美妆护肤
  { id: "t3-30", name: "化妆品 / 护肤品 / 水乳精华面霜 / 面膜", category: "化妆品与美妆护肤", tier: 3, densityKgPerCbm: 320, defaultUnitKg: 5, keywords: "化妆品,护肤品,水乳,爽肤水,乳液,精华,精华液,面霜,眼霜,防晒,防晒霜,隔离,面膜,卸妆油,卸妆水,洁面,洗面奶,美容院产品", note: "区别于常规洗发水/洗衣液（二档），护肤彩妆走三档" },
  { id: "t3-31", name: "彩妆 / 口红 / 粉底液 / 美甲胶 / 美瞳", category: "化妆品与美妆护肤", tier: 3, densityKgPerCbm: 280, defaultUnitKg: 3, keywords: "彩妆,口红,唇釉,粉底液,气垫,眼影,散粉,定妆粉,腮红,睫毛膏,眉笔,美甲胶,指甲油,甲油胶,美瞳,隐形眼镜,香水", note: "美妆彩妆、美甲胶、美瞳归第三档" },

  // 6. 竹藤草编制品
  { id: "t3-32", name: "竹藤制品 / 藤椅 / 竹编篮 / 竹席草席", category: "竹藤草编制品", tier: 3, densityKgPerCbm: 140, defaultUnitKg: 8, keywords: "竹藤,竹藤制品,竹编,竹编篮,藤椅,藤编家具,藤篮,竹席,草席,凉席,草帽,竹木工艺品,竹篮,编织篮,草编", note: "体积偏泡；区别于实木家具（二档），竹藤草编走三档" },
  { id: "t3-33", name: "干花 / 永生花 / 树皮松果 / 羊毛羽毛制品", category: "竹藤草编制品", tier: 3, densityKgPerCbm: 130, defaultUnitKg: 5, keywords: "干花,永生花,仿真干花,树皮,松果,毛毡,羊毛,羊毛被,羊绒,羽毛,羽绒,羽绒被,羽绒服", note: "天然动植物检疫高敏材质" },

  // 7. 二手设备与特敏品
  { id: "t3-34", name: "二手设备 / 二手餐饮厨房设备 / 二手机械", category: "二手设备与特敏品", tier: 3, densityKgPerCbm: 350, defaultUnitKg: 50, keywords: "二手设备,二手厨房,二手餐饮设备,二手机械,二手机床,二手农机,旧设备,旧机器,带油机械,带气机械", note: "澳洲对二手设备泥土/油污检疫极严，全新设备走二档，二手走三档" },
  { id: "t3-35", name: "二手家具 / 二手家电 / 美容仪器", category: "二手设备与特敏品", tier: 3, densityKgPerCbm: 240, defaultUnitKg: 30, keywords: "二手家具,旧家具,二手家电,旧家电,美容仪器,美容仪,医美仪器,脱毛仪,射频仪,品牌敏感,大牌,高仿", note: "二手家具家电及美容仪器走三档" },
  { id: "t3-36", name: "粽子 / 汤圆 / 罐头水果 / 含乳奶茶原料", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 420, defaultUnitKg: 10, keywords: "粽子,肉粽,蛋黄粽,腊八粥,糖水罐头,黄桃罐头,荔枝罐头,八宝粥罐头,奶盖粉,芝士粉,厚椰乳,椰浆,淡奶油", note: "含肉蛋粽子、含乳奶茶原料及糖水罐头走三档" },
  { id: "t3-37", name: "檀香 / 沉香 / 线香 / 佛像木雕 / 香烛", category: "中药材、滋补与蜂蜜", tier: 3, densityKgPerCbm: 240, defaultUnitKg: 5, keywords: "檀香,沉香,线香,盘香,艾香,佛香,香烛,纸钱,佛像,木雕佛像,佛珠,手串,念珠,神台", note: "华人家庭/庙宇常用香品与木雕工艺品" },
  { id: "t3-38", name: "家用医疗器械 / 护理液 / 轮椅 / 制氧机", category: "二手设备与特敏品", tier: 3, densityKgPerCbm: 220, defaultUnitKg: 10, keywords: "医疗器械,血压计,血糖仪,制氧机,雾化器,呼吸机,轮椅,电动轮椅,护理床,拐杖,医用口罩,护理液,眼药水,滴眼液,跌打药油,红花油,云南白药", note: "个人/商业合规医疗护理用品走三档" },
  { id: "t3-39", name: "紫砂壶 / 玉石水晶 / 工艺摆件 / 首饰", category: "二手设备与特敏品", tier: 3, densityKgPerCbm: 320, defaultUnitKg: 5, keywords: "紫砂壶,茶壶,玉石,水晶,玛瑙,翡翠,银饰,首饰,项链,耳环,手镯,摆件,石雕,铜雕,茶宠", note: "易碎/高货值工艺品建议打木架并选购3%~5%全额保价" },

  // ================= 第二档：普通敏感货专线 (2,200 元/方) =================
  // 1. 原木与木制品
  { id: "t2-01", name: "实木家具（实木餐桌 / 床架 / 柜子 / 茶几）", category: "原木与木制品", tier: 2, densityKgPerCbm: 220, defaultUnitKg: 40, keywords: "实木家具,实木,原木,实木餐桌,实木床,实木柜,实木茶几,实木椅,红木,胡桃木,橡木,松木,原木家具", note: "免客户自办熏蒸！板式家具走一档，竹藤家具走三档" },
  { id: "t2-02", name: "实木地板 / 木制厨具 / 木菜板 / 木框木箱", category: "原木与木制品", tier: 2, densityKgPerCbm: 380, defaultUnitKg: 20, keywords: "实木地板,木地板,木制厨具,木菜板,砧板,案板,木勺,木筷,木质展示架,木相框,木摆件,木雕,木包装箱,木盒,木托盘", note: "原木制品免熏蒸通道" },

  // 2. 带电、带磁与全新电器
  { id: "t2-03", name: "全新商用餐饮设备（封口机 / 制冰机 / 烤箱 / 冷柜）", category: "带电、带磁与全新电器", tier: 2, densityKgPerCbm: 260, defaultUnitKg: 40, keywords: "商用设备,商用餐饮设备,封口机,制冰机,商用电磁炉,烤箱,商用烤箱,咖啡机,奶茶机,摇摇机,果糖机,展示冷柜,冷柜,冰箱,冰柜,榨汁机,和面机,压面机,蒸箱,炸炉,奶茶设备", note: "限全新设备（二手设备走第三档）" },
  { id: "t2-04", name: "家用小家电（电饭煲 / 破壁机 / 空气炸锅 / 吸尘器）", category: "带电、带磁与全新电器", tier: 2, densityKgPerCbm: 200, defaultUnitKg: 6, keywords: "小家电,家用电器,厨房电器,电饭煲,电压力锅,破壁机,豆浆机,空气炸锅,微波炉,吸尘器,扫地机器人,吹风机,电风扇,加湿器,除湿机,投影仪,电视,净水器,饮水机,按摩椅,筋膜枪", note: "无澳洲SAA认证小家电均可出" },
  { id: "t2-05", name: "电动工具 / LED灯带 / 发光字 / 强磁弱磁", category: "带电、带磁与全新电器", tier: 2, densityKgPerCbm: 300, defaultUnitKg: 10, keywords: "电动工具,电钻,角磨机,电锯,LED,LED灯带,发光字,霓虹灯,招牌灯箱,磁铁,强磁,弱磁,带磁,电机,马达,水泵", note: "带电带磁工具及商业灯箱发光字" },
  { id: "t2-06", name: "电脑 / 笔记本 / 台式机 / 显卡 / 手机 / 平板", category: "带电、带磁与全新电器", tier: 2, densityKgPerCbm: 220, defaultUnitKg: 5, keywords: "电脑,笔记本,笔记本电脑,台式电脑,台式机,电脑主机,主机,显卡,主板,CPU,内存条,硬盘,显示器,键盘,鼠标,平板,iPad,手机,相机,单反,打印机,路由器,3C数码,电子产品", note: "全新电脑/数码/显卡/配件走二档（二手电脑/二手设备走第三档）；高货值建议选购3%~5%全额保价" },
  { id: "t2-06b", name: "蓝牙音箱 / 耳机 / 带电池玩具 / 电动童车", category: "带电、带磁与全新电器", tier: 2, densityKgPerCbm: 190, defaultUnitKg: 5, keywords: "蓝牙音箱,音箱,耳机,蓝牙耳机,充电宝,移动电源,带电,带电池,电池,锂电池,电动童车,平衡车,滑板车,电动自行车,电动车,无人机,遥控车", note: "内置电池/带电数码及电动童车" },

  // 3. 常规零食与干货（不含肉蛋奶）
  { id: "t2-07", name: "膨化零食 / 薯片 / 锅巴 / 糖果 / 巧克力 / 饼干", category: "常规零食与干货", tier: 2, densityKgPerCbm: 150, defaultUnitKg: 5, keywords: "膨化零食,零食,薯片,锅巴,虾条,米饼,糖果,软糖,硬糖,棒棒糖,巧克力,饼干,威化,曲奇,蛋卷,果冻,布丁,魔芋爽,卫龙", note: "不含肉蛋奶常规零食，包装蓬松较轻（1方约130~170KG）" },
  { id: "t2-08", name: "辣条 / 豆干 / 素肉 / 魔芋爽（纯植物蛋白）", category: "常规零食与干货", tier: 2, densityKgPerCbm: 260, defaultUnitKg: 5, keywords: "辣条,大面筋,豆干,豆皮,素肉,素毛肚,素牛排,豆腐干,兰花干,豆制品零食", note: "纯植物蛋白素零食走二档" },
  { id: "t2-09", name: "挂面 / 干面条 / 粉丝 / 粉条 / 腐竹 / 素方便面", category: "常规零食与干货", tier: 2, densityKgPerCbm: 240, defaultUnitKg: 10, keywords: "挂面,干面条,拉面,刀削面,米粉,河粉,米线,粉丝,龙口粉丝,粉条,红薯粉,宽粉,腐竹,豆腐皮,纯素方便面,年糕", note: "不含肉包蛋奶的干面粉条类" },
  { id: "t2-10", name: "常规茶叶（绿茶 / 红茶 / 乌龙茶 / 普洱）", category: "常规零食与干货", tier: 2, densityKgPerCbm: 200, defaultUnitKg: 5, keywords: "茶叶,绿茶,龙井,碧螺春,红茶,金骏眉,正山小种,乌龙茶,铁观音,大红袍,岩茶,普洱,白茶,黑茶,茶饼,茶包", note: "商业包装常规茶叶走二档（花草茶/中药茶走三档）" },

  // 4. 常规瓶装饮品与纯水
  { id: "t2-11", name: "椰汁 / 椰子水 / 瓶装饮料 / 凉茶", category: "常规瓶装饮品与纯水", tier: 2, densityKgPerCbm: 520, defaultUnitKg: 6.5, keywords: "椰汁,椰树椰汁,椰树牌椰汁,椰子水,瓶装饮料,易拉罐饮料,饮料,凉茶,王老吉,加多宝,豆奶,维他奶,露露,杏仁露,核桃露", note: "高密度重货！24罐整箱约6.5KG，超500KG按重折算" },
  { id: "t2-12", name: "果汁茶饮 / 矿泉水 / 苏打水 / 气泡水 / 咖啡液", category: "常规瓶装饮品与纯水", tier: 2, densityKgPerCbm: 550, defaultUnitKg: 12, keywords: "果汁,茶饮,冰红茶,冰绿茶,东方树叶,元气森林,康师傅茶,农夫山泉,矿泉水,纯净水,苏打水,气泡水,可乐,雪碧,芬达,咖啡液,速溶咖啡,植脂末,果糖,果糖浆,奶茶粉,珍珠,芋圆,烧仙草", note: "非乳类饮品与纯水走二档，整箱极压秤" },

  // 5. 常规洗护与家居日化
  { id: "t2-13", name: "洗发水 / 沐浴露 / 洗衣液 / 洗洁精 / 牙膏", category: "常规洗护与家居日化", tier: 2, densityKgPerCbm: 460, defaultUnitKg: 10, keywords: "洗发水,洗发露,沐浴露,护发素,洗手液,洗衣液,洗衣凝珠,洗衣粉,柔顺剂,洗洁精,牙膏,漱口水,湿巾,卫生巾,纸尿裤,尿不湿,纸巾,抽纸,香薰蜡烛,香薰,驱蚊液,清洁剂,日化", note: "常规洗护日化走二档（护肤品/化妆品走三档）" },

  // 6. 无认证/轻敏跨境品
  { id: "t2-14", name: "TPR / 捏捏乐解压玩具 / 无认证儿童玩具", category: "无认证/轻敏跨境品", tier: 2, densityKgPerCbm: 167, defaultUnitKg: 15, keywords: "捏捏,捏捏乐,TPR,解压玩具,慢回弹,盲盒,手办,积木,毛绒玩具,公仔,玩偶,儿童玩具,玩具,益智玩具,潮玩", note: "实测300KG约占1.8方（密度约167KG/方）" },
  { id: "t2-15", name: "美甲工具 / 假发 / 眼镜框 / 太阳镜 / 成人用品", category: "无认证/轻敏跨境品", tier: 2, densityKgPerCbm: 180, defaultUnitKg: 5, keywords: "美甲工具,美甲片,穿戴甲,美甲灯,光疗灯,假发,发饰,发夹,眼镜,眼镜框,太阳镜,墨镜,老花镜,成人用品,情趣用品,纹身贴,纹身机", note: "无认证轻敏跨境小商品" },
  { id: "t2-16", name: "全自动麻将机 / 娃娃机 / 点歌机 / KTV设备", category: "带电、带磁与全新电器", tier: 2, densityKgPerCbm: 220, defaultUnitKg: 65, keywords: "麻将机,全自动麻将机,麻将桌,四口麻将机,娃娃机,抓娃娃机,街机,游戏机,点歌机,KTV,卡拉OK,功放,麦克风,话筒", note: "澳洲华人爆款！1台全自动麻将机打木架约0.8~1.0方，重约70~90KG" },
  { id: "t2-17", name: "大家电（空调 / 洗衣机 / 烘干机 / 洗碗机 / 油烟机）", category: "带电、带磁与全新电器", tier: 2, densityKgPerCbm: 210, defaultUnitKg: 45, keywords: "大家电,空调,挂机空调,柜机空调,洗衣机,烘干机,洗烘一体机,洗碗机,油烟机,抽油烟机,集成灶,热水器,电热水器,智能马桶盖", note: "限全新大家电（二手走三档）；含冷媒空调请提前确认" },
  { id: "t2-18", name: "燃气设备（中式燃气炒炉 / 猛火灶 / 燃气灶 / 燃气热水器）", category: "带电、带磁与全新电器", tier: 2, densityKgPerCbm: 240, defaultUnitKg: 35, keywords: "燃气灶,燃气炒炉,猛火灶,商用炒炉,煲仔炉,煤气灶,燃气热水器,燃气烤箱,烧烤炉燃气", note: "澳洲安装所需燃气认证由客户自行负责" },
  { id: "t2-19", name: "太阳能板 / 户外电源 / 储能电池 / 逆变器", category: "带电、带磁与全新电器", tier: 2, densityKgPerCbm: 320, defaultUnitKg: 25, keywords: "太阳能板,光伏板,太阳能,户外电源,储能电源,储能电池,磷酸铁锂,逆变器,发电机,充电桩", note: "带大容量锂电池/储能设备请提前确认包装规格" },
  { id: "t2-20", name: "智能门锁 / 监控摄像头 / 智能家居 / 个护小电器", category: "带电、带磁与全新电器", tier: 2, densityKgPerCbm: 230, defaultUnitKg: 5, keywords: "智能门锁,指纹锁,密码锁,监控,摄像头,行车记录仪,智能窗帘,窗帘电机,电动牙刷,冲牙器,剃须刀,理发器,卷发棒,直发器", note: "带电智能家居与个护电器" },
  { id: "t2-21", name: "实木乐器 / 电乐器（钢琴 / 古筝 / 吉他 / 电鼓）", category: "原木与木制品", tier: 2, densityKgPerCbm: 180, defaultUnitKg: 20, keywords: "钢琴,电钢琴,电子琴,古筝,琵琶,二胡,古琴,吉他,木吉他,电吉他,尤克里里,小提琴,大提琴,电子鼓,乐器", note: "实木及带电乐器建议打木架防损" },
  { id: "t2-22", name: "装修辅料胶水（美缝剂 / 瓷砖胶 / 防水涂料 / 玻璃胶）", category: "常规洗护与家居日化", tier: 2, densityKgPerCbm: 650, defaultUnitKg: 20, keywords: "美缝剂,瓷砖胶,防水涂料,防水胶,腻子粉,硅酮胶,玻璃胶,结构胶,免钉胶,填缝剂,水性漆", note: "仅限非易燃水性环保装修辅料（易燃油漆/天那水禁运）" },

  // ================= 第一档：普通货大宗专线 (1,600 元/方) =================
  // 1. 家具与建材（非实木/非竹藤）
  { id: "t1-01", name: "板式家具 / 金属家具 / 铁艺 / 桌椅柜子", category: "家具与建材（非实木）", tier: 1, densityKgPerCbm: 190, defaultUnitKg: 35, keywords: "板式家具,刨花板,密度板,人造板,颗粒板,金属家具,铁艺家具,不锈钢家具,办公桌,电脑桌,电竞椅,办公椅,餐桌,餐椅,书架,鞋柜,衣柜,电视柜,床头柜,柜子,家具", note: "非实木/非竹藤常规家具，按体积计费" },
  { id: "t1-02", name: "布艺沙发 / 皮质沙发 / 软体床 / 床垫", category: "家具与建材（非实木）", tier: 1, densityKgPerCbm: 130, defaultUnitKg: 50, keywords: "沙发,布艺沙发,皮沙发,真皮沙发,科技布沙发,软体床,床垫,乳胶床垫,弹簧床垫,榻榻米", note: "大件泡货（非原木外露框架），1方约110~150KG" },
  { id: "t1-03", name: "瓷砖 / 地砖 / 大理石 / 岩板 / 复合地板", category: "家具与建材（非实木）", tier: 1, densityKgPerCbm: 850, defaultUnitKg: 25, keywords: "瓷砖,地砖,墙砖,通体砖,大理石,岩板,岩板餐桌,复合地板,SPC地板,强化地板,石塑地板,地板砖,踢脚线", note: "极重货！1方重约800~1000KG，按重量÷500折算；易碎建议打木架" },
  { id: "t1-04", name: "卫浴洁具（马桶 / 花洒 / 浴室柜 / 洗手盆）", category: "家具与建材（非实木）", tier: 1, densityKgPerCbm: 240, defaultUnitKg: 30, keywords: "卫浴,洁具,马桶,智能马桶,花洒,水龙头,浴室柜,洗手盆,台盆,面盆,浴缸,淋浴房,镜柜,地漏", note: "陶瓷易碎品建议打木架；澳洲WaterMark安装认证客户自理" },
  { id: "t1-05", name: "铝合金门窗 / 断桥铝型材 / 玻璃门", category: "家具与建材（非实木）", tier: 1, densityKgPerCbm: 260, defaultUnitKg: 30, keywords: "铝合金,断桥铝,门窗,推拉门,系统窗,铝型材,塑钢窗,阳光房,防护栏,楼梯扶手,玻璃门", note: "单边超3米加收30%超规格装卸费；玻璃易碎须打木架" },
  { id: "t1-06", name: "灯具灯饰 / 窗帘 / 百叶窗 / 墙纸 / 地毯", category: "家具与建材（非实木）", tier: 1, densityKgPerCbm: 170, defaultUnitKg: 10, keywords: "灯具,吊灯,吸顶灯,壁灯,台灯,落地灯,射灯,筒灯,灯饰,窗帘,遮光窗帘,百叶窗,卷帘,窗帘杆,墙纸,壁纸,墙布,地毯,化纤地毯,门垫", note: "不含电池常规灯具与软装；窗帘杆超3米加收30%" },

  // 2. 五金工具与装修辅料
  { id: "t1-07", name: "手动五金工具 / 门锁合页 / 螺丝紧固件", category: "五金工具与装修辅料", tier: 1, densityKgPerCbm: 550, defaultUnitKg: 20, keywords: "五金,五金工具,手动工具,扳手,螺丝刀,钳子,锤子,卷尺,门锁,指纹锁无电,合页,滑轨,拉手,螺丝,螺母,螺栓,紧固件,铁钉,支架", note: "重货五金配件，易触发500KG/方限重" },
  { id: "t1-08", name: "水管管件（PVC / PPR / 不锈钢）/ 电线电缆", category: "五金工具与装修辅料", tier: 1, densityKgPerCbm: 380, defaultUnitKg: 15, keywords: "水管,管件,PVC管,PPR管,不锈钢管,波纹管,阀门,接头,电线,电缆,线管,开关面板,插座", note: "长水管单边3米以内正常算，超过3米加收30%装卸费" },
  { id: "t1-09", name: "仓库货架 / 不锈钢商用厨房台 / 水槽 / 排烟罩", category: "五金工具与装修辅料", tier: 1, densityKgPerCbm: 280, defaultUnitKg: 35, keywords: "货架,仓库货架,重型货架,角钢货架,不锈钢台,厨房操作台,工作台,不锈钢水槽,洗菜盆,排烟罩,油烟罩,不锈钢推车", note: "餐馆/仓库常用不锈钢大件（不带电）" },

  // 3. 商超与餐饮非食品耗材
  { id: "t1-10", name: "陶瓷 / 玻璃 / 不锈钢餐具厨具 / 锅碗瓢盆", category: "商超与餐饮耗材", tier: 1, densityKgPerCbm: 320, defaultUnitKg: 15, keywords: "餐具,厨具,陶瓷餐具,碗,盘子,碟子,杯子,玻璃杯,保温杯,水杯,不锈钢餐具,筷子不锈钢,勺子,叉子,炒锅,汤锅,平底锅,高压锅,锅碗瓢盆,托盘", note: "陶瓷玻璃易碎品建议打木架" },
  { id: "t1-11", name: "一次性餐盒 / 纸杯 / 奶茶杯 / 打包袋 / 吸管", category: "商超与餐饮耗材", tier: 1, densityKgPerCbm: 120, defaultUnitKg: 8, keywords: "一次性餐盒,餐盒,外卖盒,打包盒,纸杯,一次性杯子,奶茶杯,注塑杯,封口膜,打包袋,塑料袋,手提袋,无纺布袋,吸管,外卖保温箱,保温袋,餐巾纸盒", note: "餐饮耗材极轻极泡（1方约100~140KG），按实际体积计费" },
  { id: "t1-12", name: "包装纸箱 / 纸盒 / 气泡膜 / 胶带 / 展示柜", category: "商超与餐饮耗材", tier: 1, densityKgPerCbm: 150, defaultUnitKg: 10, keywords: "纸箱,纸盒,包装纸箱,包装盒,飞机盒,彩盒,礼盒,气泡膜,珍珠棉,缠绕膜,封箱胶带,胶带,不干胶标签,超市货架,展示柜,展示架,广告牌,易拉宝", note: "折平纸箱较重，成型纸盒较泡" },

  // 4. 服装鞋帽与家纺
  { id: "t1-13", name: "服装鞋帽 / 男女装 / 童装 / 工作服 / 鞋子", category: "服装鞋帽与家纺", tier: 1, densityKgPerCbm: 180, defaultUnitKg: 15, keywords: "服装,衣服,男装,女装,童装,T恤,卫衣,裤子,裙子,外套,工作服,制服,围裙,袜子,内衣,帽子,鞋子,运动鞋,皮鞋,拖鞋,凉鞋,靴子", note: "无侵权大牌Logo常规服饰鞋帽" },
  { id: "t1-14", name: "箱包 / 背包 / 行李箱 / 床上四件套 / 家纺", category: "服装鞋帽与家纺", tier: 1, densityKgPerCbm: 160, defaultUnitKg: 12, keywords: "箱包,背包,双肩包,书包,女包,手提包,行李箱,拉杆箱,床上用品,四件套,床单,被套,被子,棉被,化纤被,枕头,抱枕,靠垫,毛巾,浴巾,桌布,家纺", note: "化纤/纯棉家纺（非羽绒/羊毛原毛，无大牌侵权）" },

  // 5. 日用百货与塑料收纳
  { id: "t1-15", name: "塑料收纳箱 / 衣架 / 清洁工具 / 文具 / 手机壳", category: "日用百货与塑料收纳", tier: 1, densityKgPerCbm: 150, defaultUnitKg: 10, keywords: "收纳箱,收纳盒,整理箱,衣架,裤架,塑料制品,垃圾桶,水桶,脸盆,拖把,扫帚,簸箕,抹布,海绵擦,清洁工具,文具,笔记本,文件夹,中性笔,手机壳,数据线,手机支架,硅胶日用品,日用百货", note: "轻泡日用百货与塑料收纳" },

  // 6. 户外、运动、宠物与汽配
  { id: "t1-16", name: "露营户外装备（帐篷 / 折叠桌椅 / 天幕 / 烧烤架）", category: "户外、运动与汽配", tier: 1, densityKgPerCbm: 200, defaultUnitKg: 15, keywords: "露营,户外,帐篷,折叠桌,折叠椅,蛋卷桌,露营车,营地车,天幕,烧烤架,烧烤炉,保温箱,充气泳池,泳衣,遮阳伞,沙滩椅,渔具,鱼竿", note: "澳洲反季热销户外露营品类" },
  { id: "t1-17", name: "健身器材 / 哑铃 / 杠铃 / 瑜伽垫 / 自行车", category: "户外、运动与汽配", tier: 1, densityKgPerCbm: 400, defaultUnitKg: 25, keywords: "健身器材,哑铃,杠铃,壶铃,深蹲架,龙门架,动感单车,无电跑步机,瑜伽垫,弹力带,跳绳,篮球,足球,羽毛球拍,乒乓球桌,自行车,山地车,公路车", note: "哑铃/杠铃片属极重货，必按重量÷500折算方数" },
  { id: "t1-18", name: "宠物用品（宠物窝 / 牵引绳 / 食盆 / 非原木猫爬架）", category: "户外、运动与汽配", tier: 1, densityKgPerCbm: 160, defaultUnitKg: 10, keywords: "宠物用品,宠物窝,猫窝,狗窝,牵引绳,项圈,狗笼,航空箱,猫砂盆,塑料食盆,猫爬架,猫抓板纸质,宠物推车,宠物衣服", note: "非原木/非食品类宠物日用品（猫粮/猫条走三档）" },
  { id: "t1-19", name: "普通汽车配件（脚垫 / 坐垫 / 外观塑料件）", category: "户外、运动与汽配", tier: 1, densityKgPerCbm: 220, defaultUnitKg: 15, keywords: "汽配,汽车配件,脚垫,汽车脚垫,坐垫,座套,后备箱垫,遮阳挡,保险杠,中网,尾翼,行李架,雨刮器,车衣,改装件", note: "非带油、非带电、非石棉普通汽配" },
  { id: "t1-20", name: "母婴大件（婴儿床 / 推车 / 餐椅 / 滑梯 / 学习桌）", category: "日用百货与塑料收纳", tier: 1, densityKgPerCbm: 160, defaultUnitKg: 15, keywords: "母婴,婴儿床,婴儿推车,婴儿车,童车无电,儿童餐椅,安全座椅,儿童滑梯,爬行垫,游戏围栏,学习桌,儿童书桌,书包", note: "非实木/非带电母婴与儿童用品（实木婴儿床走二档）" },
  { id: "t1-21", name: "书籍 / 绘本 / 印刷品 / 装饰画 / 婚庆道具", category: "日用百货与塑料收纳", tier: 1, densityKgPerCbm: 500, defaultUnitKg: 15, keywords: "书,书籍,中文书,教材,绘本,漫画,杂志,宣传册,传单,海报,菜单,名片,装饰画,油画,挂画,婚纱,礼服,婚庆道具,仿真花,假花,灯笼,春联,圣诞树,圣诞装饰,气球", note: "书籍非常压秤（1方约600~700KG），按重量÷500折算；装饰画如含实木框走二档" },
  { id: "t1-22", name: "人造草坪 / 遮阳棚 / 户外地板 / 穿衣镜 / 亚克力板", category: "家具与建材（非实木）", tier: 1, densityKgPerCbm: 300, defaultUnitKg: 25, keywords: "人造草坪,假草皮,草坪,遮阳棚,雨棚,凉亭,塑木地板,WPC地板,花盆,穿衣镜,全身镜,镜子,亚克力板,PVC板,格栅,背景墙,石膏线,护栏,工具棚", note: "镜子/亚克力易碎建议打木架；单边超3米加收30%装卸费" },
  { id: "t1-23", name: "非实木乐器与手搓麻将（架子鼓 / 铜管 / 棋牌）", category: "户外、运动与汽配", tier: 1, densityKgPerCbm: 220, defaultUnitKg: 15, keywords: "架子鼓,爵士鼓,镲片,萨克斯,小号,口琴,乐器支架,谱架,手搓麻将,麻将牌,扑克牌,象棋,围棋,桌游,台球桌,台球杆", note: "非实木/非带电乐器及棋牌用品（全自动麻将机走二档）" },

  // ================= 绝对禁运红线 (0) =================
  { id: "t0-01", name: "香烟 / 电子烟 / 烟丝 / 雪茄（烟草类）", category: "绝对禁运红线", tier: 0, densityKgPerCbm: 0, defaultUnitKg: 0, keywords: "香烟,中华,玉溪,华子,烟,电子烟,悦刻,烟弹,烟油,烟丝,雪茄,槟榔", note: "绝对禁运！坚决不接！" },
  { id: "t0-02", name: "白酒 / 红酒 / 啤酒 / 洋酒（饮用酒类）", category: "绝对禁运红线", tier: 0, densityKgPerCbm: 0, defaultUnitKg: 0, keywords: "白酒,茅台,五粮液,红酒,葡萄酒,啤酒,青啤,洋酒,威士忌,伏特加,清酒,米酒,果酒,酒", note: "饮用酒类绝对禁运！（仅烹饪用料酒可走第三档）" },
  { id: "t0-03", name: "易燃易爆 / 危化品 / 管制刀具 / 仿真枪 / 激光笔", category: "绝对禁运红线", tier: 0, densityKgPerCbm: 0, defaultUnitKg: 0, keywords: "纯酒精,酒精,压力罐,气罐,打火机,烟花,爆竹,油漆,天那水,强酸,刀具,管制刀具,匕首,弹簧刀,蝴蝶刀,指虎,仿真枪,水弹枪,电击器,防狼喷雾,激光笔,毒品,货币,现金", note: "中国法律及澳洲边境明令禁止物品，坚决不接！" },
  { id: "t0-04", name: "种子 / 苗木 / 土壤 / 活体生鲜 / 人造石英石台面", category: "绝对禁运红线", tier: 0, densityKgPerCbm: 0, defaultUnitKg: 0, keywords: "种子,菜籽,花种,苗木,树苗,盆栽,泥土,土壤,活体,宠物活体,新鲜水果,新鲜蔬菜,生鲜,鲜肉,人造石英石,石英石台面,石棉,魔芋果冻,蒟蒻果冻,象牙", note: "澳洲生物安全及边境绝对禁止进口物品，坚决不接！" }
];
