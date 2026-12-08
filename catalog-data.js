// 中澳大宗海运双清到门 · 全品类货物与经验密度数据库
// 基准来源：/Users/Apple/Desktop/澳洲物流/中澳大宗海运全品类分级与报价对照总表.md（待归档至总纲目录）
// densityKgPerCbm：行业常见打包装箱经验密度（KG/立方），用于客户只知道重量不知道体积时自动反推估算方数

window.LOGISTICS_CONFIG = {
  brandName: "中澳大宗海运 · 业务员报价中台",
  warehouseCN: "广东中山仓",
  costPerCbm: 1000, // 内部拿货成本（元/方）
  minCbm: 1.0, // 最低起运方数
  maxKgPerCbm: 500, // 单方限重（KG）
  overLengthCm: 300, // 超长红线（cm）
  overLengthFeeRate: 0.30, // 超长加收 30%
  tailgateFeePerPallet: 550, // 私人住宅尾板卸货费（元/托）
  accessPin: "8888", // 默认团队登录口令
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
  { id: "t3-01", name: "大米 / 五常大米", category: "五谷杂粮与农副干货", tier: 3, densityKgPerCbm: 700, defaultUnitKg: 1, keywords: "大米,五常米,东北大米,香米,米,粮食", note: "极高密度重货，1方通常可装650~750KG，极易触发500KG/方限重" },
  { id: "t3-02", name: "小米 / 糯米 / 黑米 / 杂粮豆类", category: "五谷杂粮与农副干货", tier: 3, densityKgPerCbm: 650, defaultUnitKg: 5, keywords: "小米,糯米,黑米,薏米,红豆,绿豆,黄豆,杂粮,面粉,淀粉", note: "重货五谷，装箱密度高" },
  { id: "t3-03", name: "火腿肠（双汇等肉肠）", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 280, defaultUnitKg: 10, keywords: "火腿肠,双汇,肉肠,香肠,热狗肠", note: "中密度箱装食品，1方约250~320KG" },
  { id: "t3-04", name: "凤爪 / 卤味鸭脖 / 鸡爪", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 220, defaultUnitKg: 5, keywords: "凤爪,王小卤,有友,鸭脖,卤味,鸭掌,鸡爪,猪蹄", note: "小袋独立包装较蓬松，1方约200~250KG" },
  { id: "t3-05", name: "牛肉干 / 猪肉脯 / 腊肉腊肠", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 260, defaultUnitKg: 5, keywords: "牛肉干,猪肉脯,腊肉,腊肠,广式香肠,肉松,午餐肉", note: "高敏肉类制品" },
  { id: "t3-06", name: "自热火锅 / 螺蛳粉 / 酸辣粉（含肉包）", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 180, defaultUnitKg: 0.4, keywords: "自热火锅,自热米饭,螺蛳粉,酸辣粉,方便面,含肉", note: "盒装/袋装偏泡，1方约160~200KG" },
  { id: "t3-07", name: "酸奶 / 果奶 / 常温乳饮", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 480, defaultUnitKg: 6, keywords: "酸奶,果奶,旺仔牛奶,AD钙奶,牛奶,乳饮,炼乳,奶粉", note: "整箱液态乳饮较重，1方约450~520KG" },
  { id: "t3-08", name: "奶油蛋糕 / 蛋黄酥 / 月饼", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 200, defaultUnitKg: 2, keywords: "奶油蛋糕,蛋黄酥,月饼,奶片,奶酪棒,糕点", note: "含蛋奶烘焙品，注意海运高温保质期" },
  { id: "t3-09", name: "皮蛋 / 咸鸭蛋", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 380, defaultUnitKg: 5, keywords: "皮蛋,松花蛋,咸鸭蛋,鸭蛋,蛋制品", note: "易碎品，建议加固包装或打木架" },
  { id: "t3-10", name: "含动物成分宠物粮 / 猫条", category: "肉蛋奶及动物源食品", tier: 3, densityKgPerCbm: 350, defaultUnitKg: 10, keywords: "猫粮,狗粮,宠物粮,猫条,宠物零食", note: "含肉/动物源成分走第三档" },
  { id: "t3-11", name: "香菇 / 木耳 / 菌菇 / 红枣干果", category: "五谷杂粮与农副干货", tier: 3, densityKgPerCbm: 160, defaultUnitKg: 5, keywords: "香菇,木耳,银耳,虫草花,竹荪,红枣,桂圆,葡萄干,坚果,核桃,瓜子,花生", note: "干货菌菇体积偏泡，1方约140~180KG" },
  { id: "t3-12", name: "花椒 / 干辣椒 / 八角香料 / 干海味", category: "五谷杂粮与农副干货", tier: 3, densityKgPerCbm: 180, defaultUnitKg: 5, keywords: "花椒,干辣椒,八角,桂皮,香叶,孜然,香料,海带,紫菜,干贝,虾米", note: "中餐馆高频刚需干香料" },
  { id: "t3-13", name: "料酒（烹饪用）", category: "酱料、腌菜与料酒", tier: 3, densityKgPerCbm: 500, defaultUnitKg: 12, keywords: "料酒,黄酒料酒,烹饪酒", note: "仅烹饪用料酒可走三档（饮用酒禁运）" },
  { id: "t3-14", name: "火锅底料 / 豆瓣酱 / 辣椒酱 / 调味油", category: "酱料、腌菜与料酒", tier: 3, densityKgPerCbm: 480, defaultUnitKg: 15, keywords: "火锅底料,牛油底料,豆瓣酱,老干妈,辣椒酱,腐乳,蚝油,酱油,陈醋,米醋,香油,食用油,预制菜", note: "液体/酱料需密封防漏，密度高接近500KG/方" },
  { id: "t3-15", name: "自制腌菜 / 泡菜 / 榨菜 / 酸菜", category: "酱料、腌菜与料酒", tier: 3, densityKgPerCbm: 420, defaultUnitKg: 10, keywords: "腌菜,自制腌菜,泡菜,榨菜,酸菜,梅干菜,咸菜", note: "发酵腌制品，需做好密封防胀袋漏液" },
  { id: "t3-16", name: "中药材 / 枸杞 / 陈皮 / 花茶", category: "中药材、滋补与蜂蜜", tier: 3, densityKgPerCbm: 190, defaultUnitKg: 5, keywords: "中药材,当归,黄芪,党参,三七,西洋参,阿胶,艾条,艾灸,花茶,菊花,玫瑰花,陈皮,枸杞,燕窝,保健品", note: "养生滋补与中药材类" },
  { id: "t3-17", name: "蜂蜜 / 蜂王浆 / 蜂胶", category: "中药材、滋补与蜂蜜", tier: 3, densityKgPerCbm: 550, defaultUnitKg: 10, keywords: "蜂蜜,蜂王浆,蜂胶,蜂产品", note: "高密度液态，易碎瓶装建议加固" },
  { id: "t3-18", name: "化妆品 / 护肤品 / 美妆彩妆", category: "化妆品与美妆护肤", tier: 3, densityKgPerCbm: 300, defaultUnitKg: 5, keywords: "化妆品,护肤品,水乳,精华,面霜,防晒,口红,粉底,面膜,指甲油,美瞳,隐形眼镜,美容院", note: "注意区别：常规洗发水/洗衣液走二档，化妆品走三档" },
  { id: "t3-19", name: "竹藤制品 / 藤椅 / 干花羊毛", category: "竹藤草编制品", tier: 3, densityKgPerCbm: 140, defaultUnitKg: 8, keywords: "竹藤,竹编,藤椅,藤编家具,竹席,草席,草帽,干花,永生花,羊毛,羽毛", note: "体积偏大较泡，注意区别：实木家具走二档" },
  { id: "t3-20", name: "二手设备 / 二手家具 / 美容仪器", category: "二手设备与特敏品", tier: 3, densityKgPerCbm: 320, defaultUnitKg: 50, keywords: "二手设备,二手厨房,二手机械,二手家具,二手家电,美容仪器,大牌,品牌敏感", note: "注意区别：全新商用设备走二档，二手设备走三档" },

  // ================= 第二档：普通敏感货专线 (2,200 元/方) =================
  { id: "t2-01", name: "椰汁 / 椰子水 / 瓶装饮料", category: "常规瓶装饮品与纯水", tier: 2, densityKgPerCbm: 520, defaultUnitKg: 6.5, keywords: "椰汁,椰树椰汁,椰子水,瓶装饮料,饮料,凉茶,王老吉", note: "高密度重货！24罐整箱约6.5KG，1方超500KG按重折算" },
  { id: "t2-02", name: "果汁茶饮 / 矿泉水 / 苏打水", category: "常规瓶装饮品与纯水", tier: 2, densityKgPerCbm: 550, defaultUnitKg: 12, keywords: "果汁,茶饮,冰红茶,东方树叶,元气森林,矿泉水,农夫山泉,苏打水,气泡水,咖啡液,植脂末,果糖", note: "非乳类饮品走二档，整箱极压秤" },
  { id: "t2-03", name: "实木家具 / 木制厨具（免熏蒸）", category: "原木与木制品", tier: 2, densityKgPerCbm: 220, defaultUnitKg: 35, keywords: "实木家具,实木餐桌,实木床,木地板,菜板,木勺,木筷,木框,原木", note: "免客户自办熏蒸；竹藤类请选第三档" },
  { id: "t2-04", name: "全新商用餐饮设备（封口机/制冰机等）", category: "带电、带磁与全新电器", tier: 2, densityKgPerCbm: 260, defaultUnitKg: 40, keywords: "封口机,制冰机,商用电磁炉,烤箱,咖啡机,奶茶机,展示冷柜,全新设备", note: "限全新设备（二手设备请选第三档）" },
  { id: "t2-05", name: "家用小家电 / 电动工具 / 3C数码", category: "带电、带磁与全新电器", tier: 2, densityKgPerCbm: 200, defaultUnitKg: 8, keywords: "电饭煲,破壁机,空气炸锅,吸尘器,吹风机,电风扇,电动工具,LED灯带,发光字,蓝牙音箱,耳机,电动童车,带电,带磁", note: "带电/带磁小家电及数码配件" },
  { id: "t2-06", name: "膨化零食 / 糖果饼干 / 素辣条", category: "常规零食与干货", tier: 2, densityKgPerCbm: 150, defaultUnitKg: 5, keywords: "薯片,锅巴,膨化零食,糖果,巧克力,饼干,威化,辣条,豆干,素肉,果冻", note: "不含肉蛋奶的纯素常规零食，较轻偏泡" },
  { id: "t2-07", name: "挂面 / 粉丝粉条 / 纯素方便面 / 常规茶叶", category: "常规零食与干货", tier: 2, densityKgPerCbm: 230, defaultUnitKg: 10, keywords: "挂面,干面条,粉丝,粉条,腐竹,素方便面,茶叶,绿茶,红茶,乌龙茶,普洱", note: "常规商业包装，不含花茶中药材" },
  { id: "t2-08", name: "常规洗护日化（洗发水/沐浴露/洗衣液）", category: "常规洗护与家居日化", tier: 2, densityKgPerCbm: 450, defaultUnitKg: 10, keywords: "洗发水,沐浴露,护发素,洗手液,洗衣液,洗衣凝珠,洗洁精,牙膏,湿巾,香薰蜡烛", note: "重货液态日化；美妆化妆品请选第三档" },
  { id: "t2-09", name: "TPR / 捏捏乐玩具 / 无认证玩具", category: "无认证/轻敏跨境品", tier: 2, densityKgPerCbm: 167, defaultUnitKg: 15, keywords: "捏捏,捏捏乐,TPR,解压玩具,玩具,假发,太阳镜,美甲工具,成人用品", note: "实测300KG约占1.8方（密度约167KG/方）" },

  // ================= 第一档：普通货大宗专线 (1,600 元/方) =================
  { id: "t1-01", name: "板式家具 / 金属家具 / 沙发", category: "家具与建材（非实木）", tier: 1, densityKgPerCbm: 180, defaultUnitKg: 40, keywords: "板式家具,密度板,铁艺家具,不锈钢家具,布艺沙发,皮沙发,桌椅,柜子", note: "非实木/非竹藤常规家具，偏泡按体积算" },
  { id: "t1-02", name: "瓷砖 / 地砖 / 大理石 / 岩板", category: "家具与建材（非实木）", tier: 1, densityKgPerCbm: 850, defaultUnitKg: 25, keywords: "瓷砖,地砖,大理石,岩板,复合地板,SPC地板", note: "超重货！1方重约800~1000KG，必按重量÷500折算方数；建议打木架" },
  { id: "t1-03", name: "卫浴洁具 / 铝合金门窗 / 灯具窗帘", category: "家具与建材（非实木）", tier: 1, densityKgPerCbm: 240, defaultUnitKg: 20, keywords: "马桶,花洒,浴室柜,洗手盆,铝合金,断桥铝,门窗,灯具,窗帘,百叶窗,墙纸,地毯", note: "注意：单边超3米加收30%装卸费；易碎品建议打木架" },
  { id: "t1-04", name: "五金工具 / 水管管件 / 不锈钢厨房台", category: "五金工具与装修辅料", tier: 1, densityKgPerCbm: 450, defaultUnitKg: 20, keywords: "五金,扳手,螺丝,门锁,水管,PVC,PPR,电线电缆,货架,不锈钢水槽,排烟罩", note: "偏重货；长水管若超3米加收30%超规格装卸费" },
  { id: "t1-05", name: "一次性餐盒 / 纸杯 / 包装纸盒 / 餐具", category: "商超与餐饮耗材", tier: 1, densityKgPerCbm: 130, defaultUnitKg: 10, keywords: "餐盒,纸杯,打包袋,吸管,奶茶杯,封口膜,纸箱,纸盒,包装盒,气泡膜,胶带,陶瓷餐具,锅碗", note: "餐饮耗材极泡（1方约110~150KG），按实际体积算" },
  { id: "t1-06", name: "服装鞋帽 / 箱包 / 床上家纺", category: "服装鞋帽与家纺", tier: 1, densityKgPerCbm: 180, defaultUnitKg: 15, keywords: "服装,衣服,鞋子,拖鞋,箱包,行李箱,四件套,被褥,毛巾,抱枕", note: "无侵权大牌Logo，非羽绒/羊毛原毛" },
  { id: "t1-07", name: "塑料收纳 / 清洁工具 / 常规文具", category: "日用百货与塑料收纳", tier: 1, densityKgPerCbm: 150, defaultUnitKg: 10, keywords: "收纳箱,衣架,塑料制品,垃圾桶,拖把,文具,手机壳,数据线,硅胶日用品", note: "轻泡日用百货" },
  { id: "t1-08", name: "露营户外 / 健身器材 / 宠物用品 / 汽配", category: "户外、运动与汽配", tier: 1, densityKgPerCbm: 260, defaultUnitKg: 20, keywords: "帐篷,折叠桌椅,天幕,烧烤架,哑铃,杠铃,瑜伽垫,自行车,宠物窝,猫爬架,汽配,脚垫", note: "哑铃/杠铃等铁制器材属重货，按实重÷500折算" },

  // ================= 绝对禁运红线 (0) =================
  { id: "t0-01", name: "香烟 / 电子烟 / 白酒 / 红酒 / 啤酒（烟酒类）", category: "绝对禁运红线", tier: 0, densityKgPerCbm: 0, defaultUnitKg: 0, keywords: "香烟,烟,电子烟,烟丝,雪茄,白酒,红酒,啤酒,洋酒,酒,茅台", note: "绝对禁运！坚决不接！（仅烹饪用料酒可走第三档）" },
  { id: "t0-02", name: "易燃易爆 / 危化品 / 管制刀具 / 活体生鲜", category: "绝对禁运红线", tier: 0, densityKgPerCbm: 0, defaultUnitKg: 0, keywords: "纯酒精,压力罐,打火机,烟花,刀具,毒品,活体,新鲜水果,蔬菜,货币", note: "中国法律明令禁止出口物品，坚决不接！" }
];
