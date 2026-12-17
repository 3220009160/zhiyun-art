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
    ['从一张俯视草图开始，我用灰阶分镜安排神像、供桌与面具的位置。在虚幻引擎里，前景的伞和灯笼挡住部分视野，供桌上的一束暖光把目光带到密室深处。','I started with a floor plan and used greyscale storyboards to place the statue, altar and masks. In Unreal Engine, umbrellas and lanterns obscure part of the view while a pool of warm light draws the eye towards the back of the chamber.']],
  ['Echo of Desert', [2], ['桌游与视觉设计','Tabletop game design'],
    ['用一套金色纹样串起沙漠地图、卡牌和标记物。从规则流程到桌面摆放，图板展示了不同类型的信息如何在一局游戏中相互对应。','A family of gold motifs ties together a desert map, playing cards and tokens. The boards trace the game from its turn structure to the arrangement of pieces on the table.']],
  ['Wag Pet App', [4], ['应用界面设计','Interface design'],
    ['从养宠人的日常需求出发，先梳理使用路径，再用线框图确定信息层级。紫色界面、明亮的黄色按钮和宠物插画贯穿各个页面。','I mapped out everyday tasks for pet owners, then used wireframes to organise each screen. A violet palette, yellow controls and small pet illustrations carry through the interface.']],
  null, // Keep the existing project URLs stable.
  ['Mushroom', [3,4], ['角色绑定与动画','Character rigging & animation'],
    ['一只蘑菇从锅里探出头。为了让简单的造型也能传达情绪，我从分镜出发，搭建骨骼与控制器，调整表情形变，再把动作放回小屋的灯光里。','A small mushroom peeks out of a cauldron. I worked from storyboards through joint placement, controls and facial blend shapes to see how much expression this simple silhouette could carry.']],
  ['A Brief Escape', [3], ['绿幕拍摄与合成','Green screen & compositing'],
    ['长椅上的人物从摄影棚走进了秋日的公园。把分镜、绿幕拍摄和合成画面放在一起，可以看到落叶与逆光如何改变人物周围的空间。','A figure on a bench moves from a green screen stage into an autumn park. The storyboard, shoot and composite show how falling leaves and backlight change the space around the character.']],
  ['Words I Want to Say', [3], ['公共空间动画','Public space animation'],
    ['为悉尼 Muru Giligu 通道创作的四人团队项目。团队采用了我的循环动画提案，让漂浮的信件与星光映在水面上，行人从任何一刻看起都能进入故事。我负责风格帧、分镜、水面动画、画面整合、声音与剪辑。','Our four-person team used my concept for a looping installation in Sydney’s Muru Giligu walkway. Letters and starlight drift across water so passers-by can enter the story at any point. My work included style frames, storyboards, water animation, compositing, sound and editing.']],
  ['Cold War', [4], ['道具建模与渲染','Prop modelling & rendering'],
    ['以冷战时期的视觉资料为起点，研究金属外壳、把手和发光部件在不同角度下的质感。从材质节点到实拍背景中的渲染，逐步调整反射与阴影。','Cold War references informed the metal housing, handle and illuminated core of this prop. I tuned the surface reflections and contact shadows to place the model in a photographed environment.']],
  ['Learning You, Leaving You', [3,4], ['动作捕捉短片','Motion capture short'],
    ['人类和人工智能角色在同一束灯光下相遇。我为团队绘制了两版分镜，提出角色视觉方案，拍摄动作参考，并在 Maya 中整理骨骼命名、合并两组 Rokoko 动捕数据。','A human and an AI figure meet under a single spotlight. I developed visual concepts for both characters, drew two storyboard passes, filmed movement references and combined two sets of Rokoko motion data in Maya.']],
  ['Facial Rigging', [4], ['面部绑定','Facial rigging'],
    ['从眼球和眉毛的关节位置入手，对照左右两侧的控制关系，观察小幅度的眉眼调整怎样改变角色的表情。','A study of the eye and brow joints in a facial rig. Mirroring controls across the face helped me test how a slight adjustment to the brows changes the expression.']],
  ['Digital Cinematography II', [3], ['布光与调色','Lighting & colour grading'],
    ['同一张桌子，两个人物。改变主光的位置、色温和反差，让一场对话从暖色调的亲近感，转向冷静和疏离。','Two people across a table. Changes in key light, colour temperature and contrast shift the same conversation from warm and familiar to cool and distant.']],
  ['Digital Cinematography I', [3], ['镜头与构图','Camera & composition'],
    ['从双人镜头到过肩镜头和特写，通过摄影机高度、焦点和前景遮挡，观察观众与人物之间的距离如何变化。','A sequence of two-shots, over-the-shoulder compositions and close-ups explores how camera height, focus and foreground framing affect our sense of distance from the subjects.']],
  ['To My Dearest Sister', [1,3], ['二维动画前期设计','2D animation pre-production'],
    ['一只礼盒牵出姐妹之间的爱与愧疚。我为 Emma 和三个年龄阶段的 Ella 设计服装与造型，用不同的色彩区分现实、回忆和幻觉，再把姐妹伸手、相握的动作串成分镜。','A gift box brings two sisters’ love and guilt to the surface. I designed Emma and three ages of Ella, using changes in colour to separate the present, memories and visions. The storyboards return to the gesture of reaching for another hand.']],
  ['Presence, Disappearance, and Memory', [3,4], ['粒子与动态影像','Particles & motion studies'],
    ['用发光的粒子勾勒人体，观察轮廓在聚拢、散开时还能保留多少动作痕迹。草图与制作记录呈现了从光迹到人形的变化。','How much of a gesture remains when the body dissolves? These sketches and motion tests trace a figure as points of light gather and scatter.']],
  ['Fantasy Character Studies', [1], ['幻想角色与场景习作','Fantasy character studies'],
    ['把角色的服装、剪影和所处的环境放在同一张设定板上，比较不同造型在草原、城堡和森林中的辨识度。','Costume, silhouette and setting share a single study board. I compared character designs against grasslands, castles and forests.']],
  ['Interactive Animation', [3,4], ['交互动画与界面','Interactive animation'],
    ['沿着月亮的轨迹组织夜景中的镜头和交互提示。画面下方的分镜记录了色彩、人物位置和场景切换的节奏。','The moon’s path guides the framing and interaction cues in a night scene. A sequence of boards maps shifts in colour, character placement and timing.']],
  ['Drawing & Illustration', [1], ['炭笔、静物与数字插画','Charcoal, still life & illustration'],
    ['从石雕天使衣褶里的阴影，到静物表面的反光，再到数字肖像的配色。炭笔画《Angel Blessing》获《Artists Magazine》第四届 Artists to Watch 艺术比赛第二名。','Studies in light and texture, from the carved folds of an angel’s robe to reflections in a still life and the colours of digital portraits. My charcoal drawing Angel Blessing placed second in Artists Magazine’s fourth Artists to Watch competition.']],
  ['Fairy Tailor', [1,2,4], ['游戏美术与制作流程','Game art direction'],
    ['在这款两人合作开发的单人跑酷游戏中，我主导美术制作流程，设计童话修复师、甜点女巫和道具，参与建模与材质制作。角色以手绘稿为基础，借助 AI 细化，展示模型由 Meshy 生成后手动调整。可玩版本使用默认角色。','I led the art pipeline for this two-person team’s single-player runner. I designed the fairy-tale restorer, dessert witch and props, and worked on models and materials. The characters began as hand drawings with AI-assisted refinement. The showcase model was generated in Meshy and adjusted by hand. The playable build uses the default character.']]
];
const order = [0,1,20,3,15,19,2,9,4,17,7,11,8,16,10,12,5,18,14,13];
