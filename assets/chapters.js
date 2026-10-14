// 全书目录。n: 原书章号；en: 原书标题；t: 中文标题；by: 这一章的作者（全书 8 位作者，「作者认为」要写对人）；
// blk: 0 框架，1 英国，2 德国，3 美国，4 日本；kind: 总论 / 国家（卫星视角）/ 公司（直升机视角）；
// words: 原文词数（含这一章前面一页的 Prologue，不含尾注）；secs: 原书小标题分出的节数（不含 Prologue）；d: 一句话（本站写的）。
window.CM_BLOCKS = ["框架", "英国", "德国", "美国", "日本"];
window.CM_CHAPTERS = [
  { n: 1, blk: 0, kind: "总论", words: 6275, secs: 6, by: "Thomas K. McCraw", en: "Introduction", t: "导论", d: "三次工业革命、四个层次：读全书要带的工具" },
  { n: 2, blk: 1, kind: "公司", words: 11436, secs: 11, by: "Nancy F. Koehn", en: "Josiah Wedgwood and the First Industrial Revolution", t: "Wedgwood 与第一次工业革命", d: "一个陶工怎样同时发明了工厂纪律和品牌营销" },
  { n: 3, blk: 1, kind: "国家", words: 14976, secs: 7, by: "Peter Botticelli", en: "British Capitalism and the Three Industrial Revolutions", t: "英国资本主义与三次工业革命", d: "英国第一个工业化，又怎样被追上" },
  { n: 4, blk: 1, kind: "公司", words: 12210, secs: 18, by: "Peter Botticelli", en: "Rolls-Royce and the Rise of High-Technology Industry", t: "Rolls-Royce 与高科技工业", d: "不走量产的发动机厂，怎样靠设计和维修撑过两场大战" },
  { n: 5, blk: 2, kind: "国家", words: 17170, secs: 10, by: "Jeffrey Fear", en: "German Capitalism", t: "德国资本主义", d: "政体几度断裂，合作式制度和老公司一直延续" },
  { n: 6, blk: 2, kind: "公司", words: 13710, secs: 17, by: "Jeffrey Fear", en: "August Thyssen and German Steel", t: "August Thyssen 与德国钢铁", d: "一个钢铁大亨怎样在卡特尔和关税里扩张" },
  { n: 7, blk: 2, kind: "公司", words: 13136, secs: 6, by: "David A. Moss", en: "The Deutsche Bank", t: "德意志银行", d: "一家银行怎样把存贷、承销、持股和监事会揽到一身" },
  { n: 8, blk: 3, kind: "公司", words: 12814, secs: 10, by: "Thomas K. McCraw, Richard S. Tedlow", en: "Henry Ford, Alfred Sloan, and the Three Phases of Marketing", t: "Ford、Sloan 与营销的三个阶段", d: "Ford 一款车统一市场，Sloan 五个牌子把它切开" },
  { n: 9, blk: 3, kind: "国家", words: 17646, secs: 13, by: "Thomas K. McCraw", en: "American Capitalism", t: "美国资本主义", d: "为市场而生的国家，政府频繁出手搭起企业温室" },
  { n: 10, blk: 3, kind: "公司", words: 16681, secs: 8, by: "Rowena Olegario", en: "IBM and the Two Thomas J. Watsons", t: "IBM 与两代 Watson", d: "推销员父子用租赁和兼容让 IBM 称霸计算机" },
  { n: 11, blk: 4, kind: "公司", words: 15055, secs: 6, by: "Jeffrey R. Bernstein", en: "Toyoda Automatic Looms and Toyota Automobiles", t: "丰田织机与丰田汽车", d: "一个家族两次追上西方：先是织机，后是汽车" },
  { n: 12, blk: 4, kind: "国家", words: 17327, secs: 5, by: "Jeffrey R. Bernstein", en: "Japanese Capitalism", t: "日本资本主义", d: "「日本特色」多是二十世纪冲突与政策的产物" },
  { n: 13, blk: 4, kind: "公司", words: 13262, secs: 6, by: "Jeffrey R. Bernstein", en: "7-Eleven in America and Japan", t: "7-Eleven 在美国和日本", d: "冰站起家的招牌，日本学生用数据救了美国老师" },
  { n: 14, blk: 0, kind: "总论", words: 4191, secs: 3, by: "Thomas K. McCraw", en: "Retrospect and Prospect", t: "回顾与展望", d: "十二个案例收成几条结论，坦白增长之谜未解" },
];
// 已经写好的章节（主编统一维护）
window.CM_READY = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
