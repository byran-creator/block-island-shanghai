# 一大会址与 10 号线西段

以现有地图的东为 +X、南为 +Z。游戏已建成兴业路旧址、新天地石库门街坊和武康路街区。站位用于下轮设计，坐标为地面出入口的初选点，地下站台中心待线路定线后再确定。

| 位置 | 世界坐标 X / Z | 游戏内动线 |
| --- | --- | --- |
| 中共一大会址 | -158 / 175 | 南京路西南、豫园西北。临兴业路朝南，入口外有人行道和独立景点传送点。 |
| 一大会址·新天地站出入口 | -158 / 195 | 新天地街坊南侧预留。出站向北，沿弄堂约 20 格到会址门前。 |
| 上海图书馆站出入口 | -245 / 184 | 新天地站以西约 87 格，预留通向武康路的北向出口。 |
| 武康路街区 | 约 X -336 至 -273，Z 43 至 193 | 红框所在的西侧街区。沿加宽的武康路向北串起洋房。向东经淮海中路梧桐街段和马当路到新天地。 |
| 武康大楼 | -311 / 162 | 武康路与淮海中路的锐角处。船艏朝东，对着新天地。地图传送落在楼前东南侧的街角广场。 |

游戏停靠顺序为南京东路 → 豫园 → 一大会址·新天地 → 上海图书馆。实线 10 号线在豫园和新天地间还有老西门，在新天地和上海图书馆间还有陕西南路。游戏压缩为两段直达。保留豫园既有站台、出入口和南京东路换乘，从豫园南端接地下西向曲线。现有大站模板的首尾空间过长，两个新站应先用短站台验证列车停靠和地图边界，再定站体尺寸。武康路以步行路线接驳。

浦西地图向西新增 64 格，既有坐标保留。大地图把北侧 z=-224 至 z=-161 的水面留在取景外，世界中仍然可达。南京东路恢复原步行铺装和两侧商厦。北京东路和九江路分别从北、南两面承担东西联络，西藏中路联络段在步行街西端之外相接，滇池路保留短支路。汉口路西段向南退至 Z=126，与九江路之间增加沿街商住楼，向东通过短接线接回原路。太仓路在北、马当路在西、西藏南路联络段在东，绕开兴业路和石库门弄堂。苏州河北岸沿用原接驳，豫园步行入口和水系保持原布局。会址街坊西扩至 X=-201，周边增设太仓路北侧石库门街坊和马当路西侧住宅小院，保留兴业路旧址与站口预留。

高架工程留给后续，拟先做延安路内陆的连续桥面、上下匝道和桥下地面道路。按现状理解外滩一带的落点，避免复刻已拆除的旧外滩下匝道。[黄浦区道路网规划](https://ghzyj.sh.gov.cn/cmsres/76/76b19554d8ac4bedb8e9086d1beba3d7/e26b4cc44f240881462909d27ed8a9a0.pdf) · [外滩滨水区改造记录](https://www.shanghai.gov.cn/nw9822/20200906/0001-9822_397499.html)

武康街区落在红框内，西侧新增陆地集中在武康街区，沿东侧接入原有浦西陆地。地图按 736 × 624 格存储，每份原始体素数组比新天地版多 4.11 MiB。武康大楼、树荫和店内设施由普通地形区块生成。四家店的门头及主理人模型沿用区域装配，玩家靠近后创建，远离时隐藏。静态道路沿用区块地形，标线按 64 格分批，行车净空索引在铺路布局固定后统一建立。原存档继续按世界坐标保存。真机运行成本需另测。

兴业路历史立面采用两层砖木尺度、青砖与红砖线脚、石门框、黑漆门和深色坡屋顶。西段后巷与南侧街坊由低层石库门住宅和窄弄堂围合，旧址以暗金铭牌和小型史料厅为主。地图点落在人行道上。

参考资料

- [武康大楼实景、船艏轮廓与骑楼](https://www.meet-in-shanghai.net/tc/news/the-microrenewal-of-the-wukang-building-block-has-been-completed-fireworks-strolling-and-temperature-004289/) · [武康路 City Walk](https://www.meet-in-shanghai.net/cn/shanghai-citywalk-route-recommendation/roam-the-city-walk-on-wukang-road-371130/)

- [南京路步行街东拓与周边车流分流](https://ghzyj.sh.gov.cn/hp/20200927/d24fca6050f043b8b69e87d7f5b32953.html) · [黄浦区新天地地区道路边界](https://service.shanghai.gov.cn/xingzhengwendangkujyh/XZGFDetails.aspx?docid=240315093707e7WTuV6LTA6AB5CGOOR)
- [会址保护修缮工程实录及现场照片](https://www.thepaper.cn/newsDetail_forward_13393442)
- [新华网兴业路76号实景报道](https://www.xinhuanet.com/video/topic/zhibo/201801/3727193.html)
- [上海市文旅推广网的新天地石库门街区资料](https://www.meet-in-shanghai.net/cn/huangpu-district/shanghai-xintiandi-714543/)
- [上海交通主管部门的 10 号线站序](https://jtw.sh.gov.cn/xygl1/20180605/0010-6980.html)
- [上海图书馆淮海路馆](https://www.library.sh.cn/service/main) · [武康路–安福路街区](https://www.shanghai.gov.cn/citywalk/20260625/3492b1b945c146fc96c4585d7b04f00d.html)
- [上海市文旅推广网的武康大楼转角资料及实景](https://www.meet-in-shanghai.net/cn/news/the-microrenewal-of-the-wukang-building-block-has-been-completed-fireworks-strolling-and-temperature-596398/)
