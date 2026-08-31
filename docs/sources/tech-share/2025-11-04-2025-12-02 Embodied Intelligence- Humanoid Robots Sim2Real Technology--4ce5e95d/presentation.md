# 2025-12-02 Embodied Intelligence: Humanoid Robots Sim2Real Technology - Presentation Text

- Message ID: reply-chain-summary-1762222311326
- Author: Yue Zhao
- Posted: 2025-11-04T02:11:51.326Z
- Source files: 1

## SharePoint: 讲稿.pdf

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/%E8%AE%B2%E7%A8%BF.pdf
- Local source: data\teams\files\讲稿.pdf

⼈形机器⼈ Sim-to-Real ⸺ 弥合虚拟与现实的控制鸿沟
⽬录
1. 开场与破题
2. 开场互动
3. 训练四阶段管线
4. Sim-to-Real 的技术突破
5. 未来⽅向
6. 结语
⼀、开场与破题
今天，我想和⼤家聊⼀个既前沿⼜令⼈兴奋的话题⸺⼈形机器⼈（Humanoid Robots）。
⼈形机器⼈⼀直被称为“机器⼈皇冠上的明珠”。为什么？因为它们和我们⼀样⸺⼀样的身体结
构、⼀样的⾃由度分布、⼀样要在复杂多变的真实世界中迈步、抓取、平衡、操作。但这也意
味着，它们需要⼀个极其复杂的“运动⼤脑”来⽀撑每⼀个动作。
⽽要让⼀台拥有⼏⼗个⾃由度的⼈形机器⼈在现实中优雅地⾛路、灵活地做事，远⽐我们想象
得难。当今世界各⼤公司都在努⼒攻克这个⽅向。今天，我们就以“Sim-to-Real（仿真到现
实）”为主线，聊聊如何让⼀个只在电脑⾥“学会⾛路”的机器⼈，真的在现实世界⾥稳稳地迈出第
⼀步。
⼆、互动 Q&A
问题 1：⾃由度
⼈体⼤约有 230–250 个⾃由度。那么⼀个典型的⼈形机器⼈呢？
答案：约 70 个⾃由度（例如“天链”机器⼈）。
结构示例：头部 5、双臂 36、⼿部 30、腰 4、双腿 14。可⻅控制维度⾮常⾼，每⼀个动作
都是多关节、多系统协调的结果。
问题 2：任务难度

-- 1 of 3 --

哪类任务最难？跳舞/跑步（运动）还是抓取（操作）？
答案：最难的是全身协作任务（Whole-body Tasks），例如边⾛边操作或跑酷，需要下肢动
态平衡与上肢精细操作同时完成。
问题 3：训练流程
机器⼈训练的四个阶段：
1. 数据采集（Data Acquisition）
2. 策略⽣成（Policy Generation）
3. 仿真验证（Simulation Validation）
4. 现实迁移（Real-World Transfer）
多出的现实迁移阶段，源于现实世界的不确定性与成本、安全要求。
⼩故事：某团队在仿真中训练机器⼈跑步表现完美，但第⼀次在真实机器⼈上测试时在起步阶
段摔倒⸺这就是 Sim-to-Real Gap 的直观体现。
三、训练四阶段管线（详解）
3.1 数据采集：⾼质量的“⽼师”
常⽤⽅式：
VR 遥操作（VR Teleoperation）：研究员戴 VR，动作映射到机器⼈。
动作捕捉（Motion Capture）：Vicon/Xsens 精准采样⼈类动作。
直接示教（Direct Teaching）：⼿动拖动机械臂记录轨迹。
提示：数据质量决定策略上限。
3.2 策略⽣成：VLA × RL 双引擎
两种核⼼⽅法：
⽅法 	⽤途 	擅⻓任务
VLA（视觉-语⾔-动作模型） 从演示学习动作序列 操作任务（抓取、组装）
RL（强化学习） 	试错与奖励优化 	运动任务（⾏⾛、奔跑、平衡）
代表性⼯作：VLA：π0, NVIDIA GR00T；RL：ASAP, HIL-SERL。
3.3 仿真训练：⾼效训练场

-- 2 of 3 --

常⽤平台：MuJoCo（精确动⼒学）、IsaacGym/IsaacLab（GPU 并⾏）。仿真可以在短时间内
做⼤量失败与优化，是现实测试的低成本替代。
3.4 现实迁移（Sim-to-Real Transfer）
现实迁移的挑战包括物理建模偏差、传感器噪声、通信与执⾏延迟、地⾯不平等因素，这些都
会让仿真中看似完美的策略在现实中失败。
四、Sim-to-Real 的技术突破
4.1 域随机化（Domain Randomization）
在仿真中随机化物理与感知参数（质量、摩擦、延迟、噪声等），迫使策略学习对环境变化的鲁
棒性，从⽽更容易迁移到现实。
示例随机项：质量 ±30% 、摩擦系数范围 0.3–2.0、观测⾼斯噪声、延迟 0–40ms 等
4.2 策略迁移（Policy Migration）
特权信息蒸馏（Privileged Info Distillation）：Teacher（仿真全信息）指导
Student（现实可观测信息），常⽤于 OmniH2O 类⽅法。
Delta Action（增量动作）：学习动作偏差以提⾼适应性，代表⽅案包括 ASAP。
转换函数（Transic-like frameworks）：学习仿真到现实的映射，减少分布漂移。
4.3 全身协调：SoFTA（Slow-Fast Dual-Agent Framework）
问题：下肢需要低频控制（例如 50Hz）以保证步态与稳定，上肢需要⾼频控制（100Hz+）以
实现精细操作。SoFTA 将控制分为“慢速智能体”与“快速智能体”，分别负责步态和平衡与精细
操作，并通过协调机制实现全身任务。
五、未来⽅向
复杂任务泛化：VLA + RL 融合，实现更⼴泛任务理解与执⾏。
复杂地形与动态运动：如 KungfuBot、MoRE 等项⽬展示了更⾼阶的动态能⼒。
更多传感器与⻓期在线学习：提升机器⼈在现实世界中的⾃适应能⼒。
六、结语
Sim-to-Real 是通⽤⼈形机器⼈落地的必经之路。它涵盖了 AI、控制、仿真、材料、传感等多
学科协作。当我们真正解决 Sim-to-Real 的问题，⼈形机器⼈将不再局限于实验室演示，⽽会
⾛进家庭、⼯⼚和城市，成为现实世界的 AI 助⼿。

-- 3 of 3 --

