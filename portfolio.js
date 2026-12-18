// Entries follow the order of the source portfolio. Each pair is Chinese / English.
const categories = [
  ['全部','All work'], ['角色与插画','Characters & illustration'], ['游戏与场景','Games & environments'],
  ['动画与影像','Animation & film'], ['三维与交互','3D & interaction']
];
const projects = [
  ['Alice: The Dream of Ales', [1,2], ['游戏概念设计','Game concept art'],
    ['弓手 Alice 误入时间之外的世界 Ales。为了让她在拉弓时活动自如，我把披风的开口留在身前，再用下蹲和抬腿的动作稿推敲箭袋的位置。蜘蛛女 Rachel 放射状的蛛腿和蛇女 Circe 盘绕的长尾，分别勾勒出她们在这个世界里的轮廓。','Alice is an archer trying to find her way home from Ales, a world outside time. I opened the front of her cloak to leave room for her bow arm and tested the quiver against crouching and high steps. Rachel’s radiating spider legs and Circe’s coiled tail give the other two characters distinct silhouettes.']],
  ['Marianna', [1], ['角色设计与插画','Character design & illustration'],
    ['每次复生，Marianna 都会失去记忆。她曾像母亲一样照顾人鱼 Philia，如今却认不出她。黑色头纱遮住了精灵的尖耳，裙摆像鱼尾一样展开。擦过脸颊的夕阳，来自 Philia 对她的记忆。','Each time Marianna comes back to life, she loses her memories. She once cared for the mermaid Philia like a mother, but no longer recognises her. A black veil hides Marianna’s pointed ears, and the skirt opens like a tail. The sunset portrait shows her as Philia remembers her.']],
  ['Cave Village: Tanza', [2,4], ['关卡与环境设计','Level & environment design'],
    ['一座建在洞穴里的村落。以高低错落的栈道连接平台，在灰盒模型里推敲行进路线。冷绿色的晶体光穿过暗处，沿途的木构建筑和灯具为玩家标出落脚点。','A village suspended inside a cavern. I blocked out paths across platforms at different heights, then built the wooden structures and lamps that mark each landing against the green glow of the crystals.']],
  ['Oriental Secret Room', [2,4], ['实时场景与镜头','Real-time environment'],
    ['从一张俯视草图开始，我用灰阶分镜安排神像、供桌与面具的位置。我选用 Fab 的部分场景资产，在虚幻引擎中完成场景搭建、布光和镜头设计。前景的伞和灯笼遮住部分视野，让供桌上的暖光把目光引向密室深处。','I started with a floor plan and used greyscale storyboards to place the statue, altar and masks. I assembled and lit the scene in Unreal Engine using assets from Fab. In my camera compositions, umbrellas and lanterns obscure part of the view while a pool of warm light draws the eye towards the back of the chamber.']],
  ['Echo of Desert', [2], ['桌游与视觉设计','Tabletop game design'],
    ['用一套金色纹样串起沙漠地图、卡牌和标记物。从规则流程到桌面摆放，图板展示了不同类型的信息如何在一局游戏中相互对应。','A family of gold motifs ties together a desert map, playing cards and tokens. The boards trace the game from its turn structure to the arrangement of pieces on the table.']],
  ['Wag Pet App', [4], ['应用界面设计','Interface design'],
    ['从养宠人的日常需求出发，先梳理使用路径，再用线框图确定信息层级。紫色界面、明亮的黄色按钮和宠物插画贯穿各个页面。','I mapped out everyday tasks for pet owners, then used wireframes to organise each screen. A violet palette, yellow controls and small pet illustrations carry through the interface.']],
  null, // Keep the existing project URLs stable.
  ['Mushroom', [3,4], ['角色绑定与动画','Character rigging & animation'],
    ["四只蘑菇要合力逃出厨师的小屋。第四幕里，一只蘑菇从锅沿慢慢探出头。", "Four mushrooms work together to escape a chef’s cabin. In Act 4, one of them peeks over the rim of a pot."], ["团队动画", "Team animation"], ["我绘制了分镜，负责蘑菇 C 的建模、贴图和骨骼绑定，并为第四幕制作关键帧动画。", "I drew the storyboards, modelled, textured and rigged Mushroom C, and animated Act 4 using keyframes."]],
  ['A Brief Escape', [3], ['绿幕拍摄与合成','Green screen & compositing'],
    ["员工趁休息时间在公园长椅上坐下，刚放松下来就遇到了老板。", "An employee settles on a park bench for a break just as her boss walks by."], ["个人主创 · 协助拍摄", "Personal project · Shoot assistance"], ["我独立构思故事、绘制分镜，负责绿幕拍摄和后期合成，将实拍表演融入秋日公园。其他参与者仅友情出演并协助拍摄。", "I wrote and storyboarded the short, led the green-screen shoot and composited the performance into an autumn park. Others contributed cameo appearances and assisted on set."]],
  ['Words I Want to Say', [3], ['公共空间动画','Public space animation'],
    ["这部循环动画为悉尼 Muru Giligu 步行通道设计。漂浮的信件和星光映在水面，行人可以从任意一刻进入故事。", "This loop was designed for Sydney’s Muru Giligu walkway. Letters and starlight drift across water so passers-by can enter the story at any point."], ["四人团队", "Team of four"], ["团队采用了我的创意提案。我制作情绪板、风格帧和分镜，编制素材清单与排期，负责材质、水面动画、素材整合、剪辑和声音处理。", "The team selected my concept. I prepared the mood board, style frames, storyboards, asset list and schedule. I also created materials, animated the water, assembled the assets, edited the film and worked on sound."]],
  ['Cold War', [4], ['道具建模与渲染','Prop modelling & rendering'],
    ['以冷战时期的视觉资料为起点，研究金属外壳、把手和发光部件在不同角度下的质感。从材质节点到实拍背景中的渲染，逐步调整反射与阴影。','Cold War references informed the metal housing, handle and illuminated core of this prop. I tuned the surface reflections and contact shadows to place the model in a photographed environment.']],
  ['Learning You, Leaving You', [3,4], ['动作捕捉短片','Motion capture short'],
    ["人类与 AI 从试探着接近，到动作逐渐同步，再到失去平衡、彼此告别。", "A human and an AI figure approach each other, move in sync, then lose their balance and part ways."], ["四人团队", "Team of four"], ["我绘制两版分镜，设计人类与 AI 的视觉方案，拍摄动作参考，在 Maya 中合并两组 Rokoko 动捕数据。我还优化了人类角色模型，调整场景灯光，并协助队友调试 MASH 特效。", "I drew two storyboard passes, developed the character concepts, filmed movement references and combined two Rokoko captures in Maya. I also optimised the human model, adjusted lighting and helped a teammate refine the MASH effects."]],
  ['Facial Rigging', [4], ['面部绑定','Facial rigging'],
    ['从关节布局、控制器搭建到蒙皮权重与混合变形，记录面部绑定的完整过程。第 2、5、21 和 22 页下方附有动画演示。','From joint placement and facial controls to skin weights and blend shapes. Motion tests follow slides 2, 5, 21 and 22.']],
  ['Digital Cinematography II', [3], ['布光与调色','Lighting & colour grading'],
    ["同一张桌子，两个人物。三种布光让对话分别显得亲近、疏离或充满威胁。", "Three lighting setups give the same conversation a sense of intimacy, distance or threat."], ["协作拍摄", "Collaborative shoot"], ["我负责视觉方案、镜头与布光设计，绘制分镜和灯位图。同学出演并协助调整灯光。", "I directed the visual approach, designed the shots and lighting, and drew the storyboards and lighting diagrams. Classmates acted in the scene and helped adjust the lights."]],
  ['Digital Cinematography I', [3], ['镜头与构图','Camera & composition'],
    ['我选取电影《如父如子》的五个镜头作为参照，寻找拍摄地点、复现构图和光线，并在 DaVinci Resolve 中调色。图板将原片参考与我的实拍练习并列展示。','I used five shots from Like Father, Like Son as references. I scouted locations, recreated the framing and lighting, and graded the footage in DaVinci Resolve. The boards compare the original film with my recreations.']],
  ['To My Dearest Sister', [1,3], ['二维动画前期设计','2D animation pre-production'],
    ['一只礼盒牵出姐妹之间的爱与愧疚。我为 Emma 和三个年龄阶段的 Ella 设计服装与造型，用不同的色彩区分现实、回忆和幻觉，再把姐妹伸手、相握的动作串成分镜。','A gift box brings two sisters’ love and guilt to the surface. I designed Emma and three ages of Ella, using changes in colour to separate the present, memories and visions. The storyboards return to the gesture of reaching for another hand.']],
  null, // Retired project ID.
  ['本科练习', [1,2,3,4], ['角色、场景与团队作品','Character, environment & team projects'],
    ['第一张图板收录角色、场景与三维建模练习。第二张展示孤独症科普交互动画、七天 Game Jam 和两天的三维场景建模比赛，以及速写练习。','The first board explores character silhouettes, environments and 3D modelling. The second combines sketches with three team projects: an interactive animation about autism, a seven-day game jam and a two-day 3D modelling competition.'], ["三项团队作品", "Three team projects"], ["我主要制作科普动画的美术素材，独立完成 Game Jam 原型的全部编程。建模比赛中，我担任组长，统筹分工，负责主建筑与隔断的建模、贴图、材质和场景整体灯光。两项比赛中，团队均获第一名。", "I was responsible for the animation’s art assets and wrote all the code for the game jam prototype. In the modelling competition, I led the team, assigned tasks, modelled and textured the main building and partitions, and set up scene lighting. Our teams won first place in both competitions."]],
  null,
  ['Drawing & Illustration', [1], ['炭笔、静物与数字插画','Charcoal, still life & illustration'],
    ['从石雕天使衣褶里的阴影，到静物表面的反光，再到数字肖像的配色。炭笔画《Angel Blessing》获《Artists Magazine》第四届 Artists to Watch 艺术比赛第二名。','Studies in light and texture, from the carved folds of an angel’s robe to reflections in a still life and the colours of digital portraits. My charcoal drawing Angel Blessing placed second in Artists Magazine’s fourth Artists to Watch competition.']],
  ['Fairy Tailor', [1,2,4], ['游戏美术与制作流程','Game art direction'],
    ["玩家以童话修复师的身份穿越蜂蜜河、躲避滚动障碍，再跳上糖果平台。", "Players cross a honey river, dodge rolling obstacles and jump between candy platforms."], ["双人合作", "Team of two"], ["我主导美术制作流程，设计修复师、甜点女巫和道具，制作部分模型并参与材质、灯光和音效。角色以手绘稿为基础，借助 AI 细化。我手动调整了 Meshy 生成的展示模型，可玩版本使用默认角色。", "I led art production, designed the restorer, witch and props, modelled assets and contributed to materials, lighting and sound. I refined my character drawings with AI tools and adjusted the Meshy display model by hand. The playable build uses the default character."]]
];
const order = [0,1,10,3,15,19,2,9,4,17,7,11,8,12,5,14,13,20];
