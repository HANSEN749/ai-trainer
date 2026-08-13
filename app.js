const CATEGORIES = {
  python: { name: "Python 编程", short: "Python", index: "01" },
  data: { name: "数据处理", short: "数据", index: "02" },
  ml: { name: "机器学习", short: "机器学习", index: "03" },
  dl: { name: "深度学习", short: "深度学习", index: "04" },
  cv: { name: "计算机视觉", short: "视觉", index: "05" },
  engineering: { name: "工程与安全", short: "工程安全", index: "06" }
};

const DIFFICULTIES = { easy: "基础", medium: "进阶", hard: "挑战" };
const PREFERENCES = {
  exam: "竞赛风格",
  code: "代码阅读",
  debug: "排错诊断",
  scenario: "业务场景",
  calculation: "指标计算",
  traps: "易错陷阱"
};

const QUESTIONS = [
  { id:"py01", category:"python", difficulty:"easy", type:"single", question:"运行下面的代码，输出结果是什么？", code:"arr = [1, 0, 2, 3, 0, 4, 5, 0]\nprint(arr[:5])\nprint(arr[-2])", options:["[1, 0, 2, 3, 0]，然后是 5","[1, 0, 2, 3]，然后是 5","[1, 0, 2, 3, 0]，然后是 0","[0, 2, 3, 0, 4]，然后是 5"], answer:[0], explanation:"切片 arr[:5] 取索引 0 到 4；负索引 -2 指向倒数第二个元素 5。" },
  { id:"py02", category:"python", difficulty:"easy", type:"single", question:"哪个写法能正确统计列表中每个数字出现的次数？", code:"arr = [1, 2, 2, 3, 3, 3]", options:["count = {}\nfor x in arr: count[x] += 1","count = {}\nfor x in arr: count[x] = count.get(x, 0) + 1","count = []\nfor x in arr: count[x] = count[x] + 1","count = {}\nfor x in arr: count.append(x)"], answer:[1], explanation:"dict.get(x, 0) 能在键首次出现时提供默认值 0，避免 KeyError。" },
  { id:"py03", category:"python", difficulty:"medium", type:"single", question:"下面代码的输出是什么？", code:"a = [[1], [2]]\nb = a.copy()\nb[0].append(9)\nb.append([3])\nprint(a)", options:["[[1], [2]]","[[1, 9], [2]]","[[1, 9], [2], [3]]","[[1], [2], [3]]"], answer:[1], explanation:"list.copy() 是浅拷贝，内层列表仍共享，所以 append(9) 影响 a；外层 b.append 不影响 a。" },
  { id:"py04", category:"python", difficulty:"medium", type:"multiple", question:"关于 Python 生成器，下列说法正确的是？", options:["生成器通常按需产生值","生成器对象可以无限次从头遍历","yield 会暂停函数并保存执行状态","生成器一定比列表计算得更快"], answer:[0,2], explanation:"生成器惰性求值且会保存执行现场；迭代耗尽后不会自动复位，也不保证计算更快。" },
  { id:"py05", category:"python", difficulty:"hard", type:"single", question:"下面代码最终打印什么？", code:"def f(items=[]):\n    items.append(len(items))\n    return items\n\nprint(f(), f())", options:["[0] [0]","[0, 1] [0, 1]","[0] [0, 1]","抛出异常"], answer:[1], explanation:"默认可变参数只创建一次。两个 f() 共用同一列表；print 求值完成后，两处引用都指向 [0, 1]。" },
  { id:"py06", category:"python", difficulty:"hard", type:"single", question:"要把长度为 8 的一维 NumPy 数组与形状为 (8, 1) 的数组逐元素相加并仍得到 (8, 1)，最稳妥的写法是？", options:["a + b","a.reshape(-1, 1) + b","a.reshape(1, -1) + b","a.flatten() + b"], answer:[1], explanation:"(8,) 与 (8,1) 直接广播会得到 (8,8)；把 a 变为 (8,1) 才能得到预期形状。" },

  { id:"dt01", category:"data", difficulty:"easy", type:"single", question:"训练集有少量数值缺失。为了避免数据泄漏，中位数填充值应如何获得？", options:["用完整数据集计算","只用训练集计算，再用于训练集和验证集","训练集和验证集分别计算","直接用 0，不需要计算"], answer:[1], explanation:"所有数据变换参数都应只从训练集拟合，再一致应用到验证集和测试集。" },
  { id:"dt02", category:"data", difficulty:"easy", type:"multiple", question:"哪些变量通常适合做独热编码（One-Hot Encoding）？", options:["城市：上海、北京、深圳","学历：小学、本科、硕士（明确有序）","颜色：红、绿、蓝","连续温度值"], answer:[0,2], explanation:"独热编码适合无自然顺序的类别变量；有序类别可考虑序数编码，连续值无需独热。" },
  { id:"dt03", category:"data", difficulty:"medium", type:"single", question:"二分类数据正负样本比例为 1:99。划分训练集与验证集时，优先采用哪种方式？", options:["按原始顺序切分","普通随机切分即可","分层随机切分","只把少数类放入验证集"], answer:[2], explanation:"分层切分能让各数据子集尽量保持类别比例，减少评估波动。" },
  { id:"dt04", category:"data", difficulty:"medium", type:"single", question:"同一目标被两名标注员分别标成不同类别，首先应做什么？", options:["随机保留一个标签","删除这张图片","依据标注规范复核，并统计一致性","把两个类别都作为正确答案"], answer:[2], explanation:"先用明确的标注规范仲裁冲突并评估标注一致性，才能判断是规范、样本还是人员问题。" },
  { id:"dt05", category:"data", difficulty:"hard", type:"single", question:"标准化器先在全部样本上 fit，再进行交叉验证，最主要的问题是什么？", options:["训练速度变慢","验证折的信息进入了训练流程","特征维度变多","模型无法收敛"], answer:[1], explanation:"预处理必须在每个训练折内部拟合，否则验证折统计量泄漏，会使分数偏乐观。" },
  { id:"dt06", category:"data", difficulty:"hard", type:"multiple", question:"目标检测数据增强后，必须同步更新哪些标注信息？", options:["水平翻转后的框坐标","裁剪后目标框及可见范围","图像亮度变化后的类别编号","缩放后的框坐标"], answer:[0,1,3], explanation:"几何增强会改变空间位置，框必须同步变换；单纯亮度变化通常不改变类别。" },

  { id:"ml01", category:"ml", difficulty:"easy", type:"single", question:"训练准确率持续上升，但验证准确率先升后降，最可能发生了什么？", options:["欠拟合","过拟合","数据完全平衡","学习率一定为零"], answer:[1], explanation:"模型继续记忆训练数据却损害泛化能力，是典型过拟合信号。" },
  { id:"ml02", category:"ml", difficulty:"easy", type:"single", question:"漏检一个真正的闯红灯事件代价很高，应优先关注哪个指标？", options:["召回率 Recall","精确率 Precision","训练损失","参数量"], answer:[0], explanation:"召回率衡量真实正例中被找出的比例，漏检代价高时应优先保证召回。" },
  { id:"ml03", category:"ml", difficulty:"medium", type:"multiple", question:"以下哪些方法常用于缓解过拟合？", options:["增加正则化","数据增强","降低验证集比例到 0","早停 Early Stopping"], answer:[0,1,3], explanation:"正则化、扩充有效数据和早停都能抑制过拟合；取消可靠验证无法解决问题。" },
  { id:"ml04", category:"ml", difficulty:"medium", type:"single", question:"5 折交叉验证的正确描述是？", options:["训练 5 个完全相同且不验证的模型","每次用 1 折训练、4 折验证","每次用 4 折训练、1 折验证，共进行 5 次","只适用于深度学习"], answer:[2], explanation:"每折轮流作为验证集，其余作为训练集，最终汇总 5 次评估结果。" },
  { id:"ml05", category:"ml", difficulty:"hard", type:"single", question:"正样本极少时，模型把所有样本预测为负类仍有 99% 准确率。哪组指标更能揭示问题？", options:["Accuracy 和训练时长","Precision、Recall 和 PR-AUC","参数量和 FLOPs","MSE 和 R²"], answer:[1], explanation:"类别极不平衡时应看正类的查准、查全及 PR 曲线，Accuracy 很容易误导。" },
  { id:"ml06", category:"ml", difficulty:"hard", type:"single", question:"提高分类阈值从 0.5 到 0.8，通常会带来什么变化？", options:["Precision 倾向上升，Recall 倾向下降","Precision 和 Recall 都必然上升","Precision 倾向下降，Recall 倾向上升","两者完全不受影响"], answer:[0], explanation:"阈值提高后预测为正的条件更严格，通常误报减少但漏报增加。" },

  { id:"dl01", category:"dl", difficulty:"easy", type:"single", question:"PyTorch 验证阶段通常需要同时使用哪两个设置？", options:["model.train() 与 optimizer.step()","model.eval() 与 torch.no_grad()","model.zero_grad() 与 loss.backward()","model.compile() 与 fit()"], answer:[1], explanation:"eval() 切换 Dropout/BatchNorm 行为；no_grad() 关闭梯度记录，节省显存和计算。" },
  { id:"dl02", category:"dl", difficulty:"easy", type:"single", question:"使用 PyTorch 的 CrossEntropyLoss 进行多分类时，模型最后一层通常应输出什么？", options:["已经 softmax 的概率","未经 softmax 的 logits","类别字符串","只有一个布尔值"], answer:[1], explanation:"CrossEntropyLoss 内部包含 LogSoftmax，直接输入 logits 数值更稳定。" },
  { id:"dl03", category:"dl", difficulty:"medium", type:"single", question:"训练循环中遗漏 optimizer.zero_grad() 最直接的后果是？", options:["梯度会在多个 batch 间累积","权重永远不更新","验证集被删除","模型自动早停"], answer:[0], explanation:"PyTorch 默认累积梯度，不清零会把此前 batch 的梯度继续叠加。" },
  { id:"dl04", category:"dl", difficulty:"medium", type:"multiple", question:"迁移学习数据量较少时，合理做法包括哪些？", options:["加载预训练权重","先冻结骨干网络，只训练新分类头","一开始就用极大学习率破坏全部权重","解冻后使用较小学习率微调"], answer:[0,1,3], explanation:"预训练、分阶段训练和小学习率微调是小数据集上的常见稳健方案。" },
  { id:"dl05", category:"dl", difficulty:"hard", type:"single", question:"BatchNorm 在训练与推理阶段行为不同，推理阶段主要使用什么统计量？", options:["当前单个样本的均值方差","训练期间累计的运行均值和方差","验证集实时统计量","全零均值和单位方差"], answer:[1], explanation:"eval 模式下 BatchNorm 使用训练过程中维护的 running mean/variance。" },
  { id:"dl06", category:"dl", difficulty:"hard", type:"multiple", question:"训练损失突然变为 NaN，可优先排查哪些因素？", options:["学习率过大","输入或标签含 NaN/Inf","数值不稳定的损失计算","仅仅因为 epoch 数是奇数"], answer:[0,1,2], explanation:"学习率、异常数据和溢出/非法数学运算都可能引发 NaN。" },

  { id:"cv01", category:"cv", difficulty:"easy", type:"single", question:"目标检测中，IoU 的含义是什么？", options:["两个框交集面积除以并集面积","两个框面积之和","预测框面积除以图像面积","目标数量除以类别数量"], answer:[0], explanation:"IoU = 交集面积 / 并集面积，范围通常在 0 到 1。" },
  { id:"cv02", category:"cv", difficulty:"easy", type:"single", question:"非极大值抑制 NMS 主要解决什么问题？", options:["图像分辨率过低","同一目标产生多个重叠预测框","类别数量不足","训练数据无法读取"], answer:[1], explanation:"NMS 保留高置信度框，并抑制与其高度重叠的重复框。" },
  { id:"cv03", category:"cv", difficulty:"medium", type:"single", question:"图像从 1000×500 等比例缩放到 500×250，原框 (100, 50, 300, 150) 应变为？", options:["(50, 25, 150, 75)","(200, 100, 600, 300)","(100, 50, 300, 150)","(50, 50, 150, 150)"], answer:[0], explanation:"宽高都缩小到原来的 0.5，四个坐标也应同时乘 0.5。" },
  { id:"cv04", category:"cv", difficulty:"medium", type:"multiple", question:"评估交通目标检测模型时，哪些分析比只看总体 mAP 更有价值？", options:["查看各类别 AP","按目标尺寸分析性能","查看混淆与漏检案例","只报告训练集损失"], answer:[0,1,2], explanation:"总体 mAP 会掩盖类别、尺寸和具体错误模式，需配合细分分析。" },
  { id:"cv05", category:"cv", difficulty:"hard", type:"single", question:"两个同类别预测框置信度分别为 0.9 和 0.8，IoU 为 0.75，NMS 阈值为 0.5。标准 NMS 通常如何处理？", options:["两个都保留","保留 0.9 的框，抑制 0.8 的框","保留 0.8 的框，抑制 0.9 的框","两个都删除"], answer:[1], explanation:"先按置信度选最高框，再抑制与它 IoU 超过阈值的同类别低分框。" },
  { id:"cv06", category:"cv", difficulty:"hard", type:"single", question:"检测模型验证 mAP 较高，但部署视频中小目标漏检严重。下一步最有效的诊断是？", options:["只增加训练 epoch","按目标尺寸拆分 AP，并抽查部署域样本","删除全部小目标标注","只调高置信度阈值"], answer:[1], explanation:"先确认小目标指标与训练/部署域差异，再决定分辨率、增强或模型结构调整。" },

  { id:"eg01", category:"engineering", difficulty:"easy", type:"single", question:"保存训练好的 PyTorch 模型用于后续恢复训练，最完整的内容通常包括什么？", options:["只保存最后一次预测结果","模型参数、优化器状态、epoch 等训练状态","只保存数据集路径","只保存 loss 数值"], answer:[1], explanation:"恢复训练需要模型、优化器、进度及必要配置，只有权重不足以完整续训。" },
  { id:"eg02", category:"engineering", difficulty:"easy", type:"single", question:"收集包含人脸的道路图像时，首先应遵循什么原则？", options:["数据越多越好，无需限制","目的明确、最小必要并采取脱敏和授权措施","直接上传公共网盘","只要用于比赛就不受约束"], answer:[1], explanation:"涉及个人信息的数据应遵守目的限定、最小必要、合法授权与安全保护。" },
  { id:"eg03", category:"engineering", difficulty:"medium", type:"multiple", question:"为了让训练结果尽量可复现，应该记录哪些信息？", options:["随机种子","依赖版本与硬件环境","数据集版本和划分","模型与训练超参数"], answer:[0,1,2,3], explanation:"复现依赖代码、环境、数据、随机性和完整配置，缺一项都可能造成差异。" },
  { id:"eg04", category:"engineering", difficulty:"medium", type:"single", question:"线上输入数据分布逐渐偏离训练数据，这一现象称为什么？", options:["梯度消失","数据漂移","标签平滑","模型蒸馏"], answer:[1], explanation:"输入或目标关系随时间变化称为数据/概念漂移，需要持续监控。" },
  { id:"eg05", category:"engineering", difficulty:"hard", type:"single", question:"已固定随机种子，但 GPU 上多次训练结果仍略有不同，最合理的解释是？", options:["随机种子完全无效","某些 GPU 算子可能是非确定性的，还需设置确定性算法","Python 无法进行数值计算","模型一定存在数据泄漏"], answer:[1], explanation:"种子只是复现的一部分，底层并行算法、库版本和硬件也会影响确定性。" },
  { id:"eg06", category:"engineering", difficulty:"hard", type:"multiple", question:"一个可靠的推理接口上线前应覆盖哪些检查？", options:["输入类型、尺寸和范围校验","异常处理与超时","模型版本与日志追踪","把原始敏感数据永久写入日志"], answer:[0,1,2], explanation:"输入校验、异常机制和可追踪性是基本要求；日志应避免不必要的敏感数据。" }
];

const WRITING_PROMPTS = [
  { id:"w01", category:"python", difficulty:"easy", title:"重复数组中的零", text:"实现 duplicate_zeros(arr)，原地复制每个 0，数组长度保持不变。\n示例：[1,0,2,3,0,4,5,0] → [1,0,0,2,3,0,0,4]", answer:"def duplicate_zeros(arr):\n    zeros = arr.count(0)\n    i = len(arr) - 1\n    j = i + zeros\n    while i >= 0:\n        if j < len(arr):\n            arr[j] = arr[i]\n        if arr[i] == 0:\n            j -= 1\n            if j < len(arr):\n                arr[j] = 0\n        i -= 1\n        j -= 1\n    return arr" },
  { id:"w02", category:"python", difficulty:"easy", title:"类别计数", text:"不使用 collections.Counter，编写函数统计列表中每个类别出现次数，返回字典。", answer:"def count_labels(labels):\n    result = {}\n    for label in labels:\n        result[label] = result.get(label, 0) + 1\n    return result" },
  { id:"w03", category:"data", difficulty:"medium", title:"无泄漏的数据预处理", text:"用伪代码写出：划分数据、拟合缺失值填充器和标准化器、训练模型、验证模型的正确顺序。", answer:"X_train, X_val, y_train, y_val = train_test_split(...)\n\nimputer.fit(X_train)\nX_train = imputer.transform(X_train)\nX_val = imputer.transform(X_val)\n\nscaler.fit(X_train)\nX_train = scaler.transform(X_train)\nX_val = scaler.transform(X_val)\n\nmodel.fit(X_train, y_train)\npred = model.predict(X_val)" },
  { id:"w04", category:"ml", difficulty:"medium", title:"手算分类指标", text:"写出 TP、FP、FN 条件下 Precision、Recall、F1 的公式，并说明漏检代价高时优先优化哪个指标。", answer:"Precision = TP / (TP + FP)\nRecall = TP / (TP + FN)\nF1 = 2 * Precision * Recall / (Precision + Recall)\n\n漏检代价高时优先优化 Recall，同时结合业务约束控制 Precision。" },
  { id:"w05", category:"ml", difficulty:"hard", title:"交叉验证流水线", text:"用 sklearn 风格代码写一个包含 StandardScaler、LogisticRegression、5 折交叉验证的 Pipeline，避免预处理泄漏。", answer:"from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_score\n\npipe = Pipeline([\n    ('scaler', StandardScaler()),\n    ('model', LogisticRegression(max_iter=1000))\n])\nscores = cross_val_score(pipe, X, y, cv=5, scoring='f1')" },
  { id:"w06", category:"dl", difficulty:"medium", title:"PyTorch 训练循环", text:"写出一个最小但顺序正确的单 batch PyTorch 训练步骤。", answer:"model.train()\noptimizer.zero_grad()\nlogits = model(inputs)\nloss = criterion(logits, targets)\nloss.backward()\noptimizer.step()" },
  { id:"w07", category:"dl", difficulty:"medium", title:"PyTorch 验证循环", text:"写出验证阶段关键代码，要求正确处理模型模式、梯度和指标累计。", answer:"model.eval()\ntotal_loss = 0.0\ncorrect = 0\nwith torch.no_grad():\n    for inputs, targets in val_loader:\n        logits = model(inputs)\n        total_loss += criterion(logits, targets).item()\n        pred = logits.argmax(dim=1)\n        correct += (pred == targets).sum().item()" },
  { id:"w08", category:"cv", difficulty:"easy", title:"计算 IoU", text:"实现 box_iou(box_a, box_b)。框格式为 (x1, y1, x2, y2)，需要处理无交集情况。", answer:"def box_iou(a, b):\n    ix1 = max(a[0], b[0])\n    iy1 = max(a[1], b[1])\n    ix2 = min(a[2], b[2])\n    iy2 = min(a[3], b[3])\n    inter = max(0, ix2 - ix1) * max(0, iy2 - iy1)\n    area_a = max(0, a[2] - a[0]) * max(0, a[3] - a[1])\n    area_b = max(0, b[2] - b[0]) * max(0, b[3] - b[1])\n    union = area_a + area_b - inter\n    return inter / union if union else 0.0" },
  { id:"w09", category:"cv", difficulty:"hard", title:"目标框同步缩放", text:"图像从 (old_w, old_h) 缩放到 (new_w, new_h)，编写函数同步更新一组 xyxy 目标框。", answer:"def resize_boxes(boxes, old_w, old_h, new_w, new_h):\n    boxes = boxes.copy().astype(float)\n    sx, sy = new_w / old_w, new_h / old_h\n    boxes[:, [0, 2]] *= sx\n    boxes[:, [1, 3]] *= sy\n    return boxes" },
  { id:"w10", category:"engineering", difficulty:"medium", title:"保存训练检查点", text:"写出 PyTorch 保存 checkpoint 的核心字段，以及恢复模型与优化器的代码。", answer:"torch.save({\n    'epoch': epoch,\n    'model_state': model.state_dict(),\n    'optimizer_state': optimizer.state_dict(),\n    'best_metric': best_metric,\n}, 'checkpoint.pt')\n\nckpt = torch.load('checkpoint.pt', map_location=device)\nmodel.load_state_dict(ckpt['model_state'])\noptimizer.load_state_dict(ckpt['optimizer_state'])\nstart_epoch = ckpt['epoch'] + 1" },
  { id:"w11", category:"engineering", difficulty:"hard", title:"推理接口输入校验", text:"写出一个图像推理函数的输入校验清单或伪代码：文件类型、大小、解码、通道、异常处理。", answer:"def predict(file):\n    if file is None: raise ValueError('missing file')\n    if file.content_type not in ALLOWED_TYPES: raise ValueError('type')\n    if file.size > MAX_BYTES: raise ValueError('size')\n    image = safe_decode(file)\n    if image is None: raise ValueError('decode')\n    if image.ndim != 3 or image.shape[2] not in (3, 4): raise ValueError('channels')\n    image = normalize_channels(image)\n    return run_with_timeout(image)" },
  { id:"w12", category:"data", difficulty:"hard", title:"检测标注质量", text:"设计一个目标检测数据标注检查函数，至少列出 5 项自动检查规则。", answer:"1. 类别编号必须在允许集合内\n2. x1 < x2 且 y1 < y2\n3. 坐标不能越过图像边界\n4. 框面积不能为 0 或异常巨大\n5. 图像与标注文件一一对应\n6. 检查重复框与高度重叠冲突框\n7. 统计每类数量、框尺寸和长宽比分布并定位异常值" }
];

const STORAGE_KEY = "aiTrainerCompetitionV1";
const todayKey = () => new Date().toISOString().slice(0, 10);
const defaultData = () => ({ attempts:{}, favorites:[], history:[], writing:{}, daily:{} });

let saved = loadSaved();
let route = "practice";
let quiz = null;
let setup = { category:"all", difficulty:"all", count:10, preferences:["exam","scenario"], focus:"" };
let mistakeFilter = "all";
let writingIndex = 0;
let materialTrashMode = false;

function loadSaved() {
  try { return { ...defaultData(), ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") }; }
  catch { return defaultData(); }
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  updateTodayCount();
}

function cloneTemplate(id) {
  const app = document.getElementById("app");
  app.replaceChildren(document.getElementById(id).content.cloneNode(true));
  app.focus({ preventScroll:true });
}

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[char]);
}

function renderInlineMarkdown(value) {
  const codeTokens=[];
  let source=String(value||"").replace(/`([^`\n]+)`/g,(_,code)=>{const token=`@@MDINLINE${codeTokens.length}@@`;codeTokens.push(`<code>${escapeHtml(code)}</code>`);return token;});
  source=escapeHtml(source)
    .replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>")
    .replace(/__([^_\n]+)__/g,"<strong>$1</strong>")
    .replace(/\*([^*\n]+)\*/g,"<em>$1</em>");
  codeTokens.forEach((html,index)=>{source=source.replace(`@@MDINLINE${index}@@`,html);});
  return source;
}

function renderMarkdown(value) {
  const blocks=[];
  let source=String(value||"").replace(/```([a-zA-Z0-9_-]*)\n?([\s\S]*?)```/g,(_,language,code)=>{const token=`@@MDBLOCK${blocks.length}@@`;blocks.push(`<pre class="markdown-code"><code data-language="${escapeHtml(language)}">${escapeHtml(code.trim())}</code></pre>`);return `\n${token}\n`;});
  const output=[];
  let listType=null;
  const closeList=()=>{if(listType){output.push(`</${listType}>`);listType=null;}};
  source.split("\n").forEach(rawLine=>{
    const line=rawLine.trimEnd();
    const blockMatch=line.trim().match(/^@@MDBLOCK(\d+)@@$/);
    if(blockMatch){closeList();output.push(blocks[Number(blockMatch[1])]||"");return;}
    if(!line.trim()){closeList();return;}
    const heading=line.match(/^(#{1,4})\s+(.+)$/);
    if(heading){closeList();const level=Math.min(6,heading[1].length+2);output.push(`<h${level}>${renderInlineMarkdown(heading[2])}</h${level}>`);return;}
    const unordered=line.match(/^\s*[-*]\s+(.+)$/);
    const ordered=line.match(/^\s*\d+[.)]\s+(.+)$/);
    if(unordered||ordered){const nextType=unordered?"ul":"ol";if(listType!==nextType){closeList();listType=nextType;output.push(`<${nextType}>`);}output.push(`<li>${renderInlineMarkdown((unordered||ordered)[1])}</li>`);return;}
    closeList();
    const quote=line.match(/^>\s?(.+)$/);
    if(quote){output.push(`<blockquote>${renderInlineMarkdown(quote[1])}</blockquote>`);return;}
    output.push(`<p>${renderInlineMarkdown(line.trim())}</p>`);
  });
  closeList();
  return output.join("");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function setRoute(next) {
  route = next;
  document.querySelectorAll(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.route === next));
  if (next === "practice") renderPracticeHome();
  if (next === "mistakes") renderMistakes();
  if (next === "handwrite") renderWriting();
  if (next === "progress") renderProgress();
}

function attemptsList() { return Object.values(saved.attempts); }
function totals() {
  return attemptsList().reduce((acc, item) => ({ answered:acc.answered + item.total, correct:acc.correct + item.correct }), { answered:0, correct:0 });
}
function mistakeQuestions() {
  const byId = new Map([...QUESTIONS, ...(saved.generatedQuestions || [])].map(q => [q.id, q]));
  return Object.values(saved.attempts).filter(a => a.wrong > 0 && !a.mastered).map(a => ({ ...a, question:byId.get(a.id) })).filter(x => x.question);
}
function updateTodayCount() { document.getElementById("todayCount").textContent = saved.daily[todayKey()] || 0; }

function renderPracticeHome() {
  cloneTemplate("practiceHomeTemplate");
  const total = totals();
  const mistakes = mistakeQuestions().length;
  const accuracy = total.answered ? Math.round(total.correct / total.answered * 100) : 0;
  document.getElementById("welcomeLine").textContent = total.answered ? `已累计完成 ${total.answered} 题，继续补强薄弱模块。` : "先完成一组混合题，系统会开始识别你的薄弱点。";
  document.getElementById("statStrip").innerHTML = [
    ["累计作答", `${total.answered} 题`], ["总正确率", `${accuracy}%`], ["待复习错题", `${mistakes} 题`], ["连续训练", `${streakDays()} 天`]
  ].map(([label,value]) => `<div class="stat-item"><span>${label}</span><strong>${value}</strong></div>`).join("");

  document.getElementById("categoryChoices").innerHTML = `<button class="choice-chip ${setup.category === "all" ? "active" : ""}" data-value="all">全部模块</button>` + Object.entries(CATEGORIES).map(([key,c]) => `<button class="choice-chip ${setup.category === key ? "active" : ""}" data-value="${key}">${c.short}</button>`).join("");
  document.getElementById("difficultyChoices").innerHTML = [["all","混合"],["easy","基础"],["medium","进阶"],["hard","挑战"]].map(([key,label]) => `<button class="segment ${setup.difficulty === key ? "active" : ""}" data-value="${key}">${label}</button>`).join("");
  document.getElementById("countChoices").innerHTML = [5,10,20].map(value => `<button class="segment ${setup.count === value ? "active" : ""}" data-value="${value}">${value}</button>`).join("");
  document.getElementById("preferenceChoices").innerHTML = Object.entries(PREFERENCES).map(([key,label]) => `<button class="preference-chip ${setup.preferences.includes(key) ? "active" : ""}" data-value="${key}">${label}</button>`).join("");
  document.getElementById("customFocus").value = setup.focus;

  const updateSetup = () => {
    document.getElementById("matchCount").textContent = `内置 ${filteredQuestions().length} 题可用`;
  };
  updateSetup();
  document.querySelectorAll("#categoryChoices button").forEach(b => b.addEventListener("click", () => { setup.category = b.dataset.value; renderPracticeHome(); }));
  document.querySelectorAll("#difficultyChoices button").forEach(b => b.addEventListener("click", () => { setup.difficulty = b.dataset.value; renderPracticeHome(); }));
  document.querySelectorAll("#countChoices button").forEach(b => b.addEventListener("click", () => { setup.count = Number(b.dataset.value); renderPracticeHome(); }));
  document.querySelectorAll("#preferenceChoices button").forEach(b => b.addEventListener("click", () => { setup.preferences = setup.preferences.includes(b.dataset.value) ? setup.preferences.filter(x=>x!==b.dataset.value) : [...setup.preferences,b.dataset.value]; b.classList.toggle("active"); }));
  document.getElementById("customFocus").addEventListener("input", event => { setup.focus=event.target.value.trim(); });

  document.getElementById("moduleGrid").innerHTML = Object.entries(CATEGORIES).map(([key,c]) => {
    const qs = QUESTIONS.filter(q => q.category === key);
    const stat = categoryStats(key);
    return `<button class="module-card" data-category="${key}"><span class="module-index">${c.index}</span><strong>${c.name}</strong><span>${qs.length} 道内置题 · ${stat.total ? `正确率 ${stat.accuracy}%` : "尚未练习"}</span></button>`;
  }).join("");
  document.querySelectorAll(".module-card").forEach(b => b.addEventListener("click", () => { setup.category = b.dataset.category; setup.difficulty = "all"; startQuiz(shuffle(filteredQuestions()).slice(0, 10), CATEGORIES[setup.category].name); }));
  document.getElementById("quickStart").addEventListener("click", () => startQuiz(selectAdaptiveQuestions(10), "智能混合训练"));
  document.getElementById("startCustom").addEventListener("click", () => startQuiz(shuffle(filteredQuestions()).slice(0, setup.count), "专项训练"));
  document.getElementById("generateCustom").addEventListener("click", generateQuestions);
  document.getElementById("materialFile").addEventListener("change", uploadMaterialFile);
  document.getElementById("addMaterialText").addEventListener("click", addTextMaterial);
  document.getElementById("toggleMaterialTrash").addEventListener("click", () => { materialTrashMode=!materialTrashMode; loadMaterials(); });
  loadMaterials();
}

function filteredQuestions() {
  return QUESTIONS.filter(q => (setup.category === "all" || q.category === setup.category) && (setup.difficulty === "all" || q.difficulty === setup.difficulty));
}

function selectAdaptiveQuestions(count) {
  const weighted = QUESTIONS.map(q => {
    const a = saved.attempts[q.id];
    let weight = !a ? 4 : Math.max(1, 6 - (a.correct / a.total) * 5);
    if (a?.wrong) weight += Math.min(4, a.wrong);
    if (a?.mastered) weight = 0.5;
    return { q, weight:weight * Math.random() };
  });
  return weighted.sort((a,b) => b.weight - a.weight).slice(0,count).map(x => x.q);
}

function startQuiz(questions, title="练习") {
  if (!questions.length) return showToast("当前条件下没有可用题目");
  quiz = { title, questions, index:0, selected:[], answered:false, correct:0, results:[] };
  renderQuestion();
}

function renderQuestion() {
  cloneTemplate("quizTemplate");
  const q = quiz.questions[quiz.index];
  document.getElementById("questionIndex").textContent = `${quiz.index + 1} / ${quiz.questions.length}`;
  document.getElementById("quizScore").textContent = `答对 ${quiz.correct}`;
  document.getElementById("quizProgress").style.width = `${quiz.index / quiz.questions.length * 100}%`;
  document.getElementById("questionTags").innerHTML = `<span class="tag">${CATEGORIES[q.category]?.name || q.category}</span><span class="tag ${q.difficulty}">${DIFFICULTIES[q.difficulty] || q.difficulty}</span><span class="tag">${q.type === "multiple" ? "多选题" : "单选题"}</span>`;
  document.getElementById("questionText").textContent = q.question;
  if (q.code) {
    const code = document.getElementById("questionCode");
    code.classList.remove("hidden");
    code.querySelector("code").textContent = q.code;
  }
  document.getElementById("multiHint").classList.toggle("hidden", q.type !== "multiple");
  const list = document.getElementById("optionsList");
  list.innerHTML = q.options.map((option,i) => `<button class="option-button" data-index="${i}"><span class="option-letter">${String.fromCharCode(65+i)}</span><span class="option-copy">${escapeHtml(option)}</span><span class="option-state"></span></button>`).join("");
  list.querySelectorAll("button").forEach(button => button.addEventListener("click", () => selectOption(Number(button.dataset.index))));
  const favorite = document.getElementById("favoriteQuestion");
  favorite.setAttribute("aria-pressed", saved.favorites.includes(q.id));
  favorite.addEventListener("click", () => toggleFavorite(q.id, favorite));
  document.getElementById("submitAnswer").addEventListener("click", submitOrNext);
  document.getElementById("skipQuestion").addEventListener("click", skipQuestion);
  document.getElementById("exitQuiz").addEventListener("click", () => { if (confirm("退出后，本组未完成题目不会计入记录。")) setRoute("practice"); });
}

function selectOption(index) {
  if (quiz.answered) return;
  const q = quiz.questions[quiz.index];
  if (q.type === "single") quiz.selected = [index];
  else quiz.selected = quiz.selected.includes(index) ? quiz.selected.filter(i => i !== index) : [...quiz.selected, index];
  document.querySelectorAll(".option-button").forEach((b,i) => b.classList.toggle("selected", quiz.selected.includes(i)));
  document.getElementById("submitAnswer").disabled = quiz.selected.length === 0;
}

function submitOrNext() {
  if (quiz.answered) return nextQuestion();
  const q = quiz.questions[quiz.index];
  const selected = [...quiz.selected].sort((a,b)=>a-b);
  const answer = [...q.answer].sort((a,b)=>a-b);
  const correct = selected.length === answer.length && selected.every((v,i) => v === answer[i]);
  quiz.answered = true;
  quiz.correct += correct ? 1 : 0;
  quiz.results.push({ id:q.id, correct, selected });
  recordAttempt(q, correct);
  document.querySelectorAll(".option-button").forEach((button,i) => {
    button.disabled = true;
    button.classList.remove("selected");
    if (answer.includes(i)) { button.classList.add("correct"); button.querySelector(".option-state").textContent = "✓"; }
    else if (selected.includes(i)) { button.classList.add("wrong"); button.querySelector(".option-state").textContent = "×"; }
  });
  const feedback = document.getElementById("answerFeedback");
  feedback.classList.remove("hidden");
  feedback.classList.toggle("incorrect", !correct);
  feedback.innerHTML = `<strong>${correct ? "回答正确" : `回答错误 · 正确答案 ${answer.map(i => String.fromCharCode(65+i)).join("、")}`}</strong><div class="markdown-body">${renderMarkdown(q.explanation)}</div>`;
  const expandButton = document.getElementById("expandKnowledge");
  expandButton.classList.remove("hidden");
  expandButton.addEventListener("click", () => openQuestionExpansion(q, selected, correct), { once:true });
  document.getElementById("submitAnswer").textContent = quiz.index === quiz.questions.length - 1 ? "查看结果" : "下一题";
  document.getElementById("skipQuestion").disabled = true;
  document.getElementById("quizScore").textContent = `答对 ${quiz.correct}`;
}

function skipQuestion() {
  const q = quiz.questions[quiz.index];
  quiz.results.push({ id:q.id, correct:false, selected:[], skipped:true });
  recordAttempt(q, false);
  nextQuestion();
}

function nextQuestion() {
  if (quiz.index >= quiz.questions.length - 1) return renderResult();
  quiz.index += 1;
  quiz.selected = [];
  quiz.answered = false;
  quiz.expansion = null;
  quiz.expansionToken = null;
  renderQuestion();
}

function recordAttempt(q, correct) {
  const current = saved.attempts[q.id] || { id:q.id, category:q.category, total:0, correct:0, wrong:0, mastered:false };
  current.total += 1;
  current.correct += correct ? 1 : 0;
  current.wrong += correct ? 0 : 1;
  current.last = Date.now();
  if (!correct) current.mastered = false;
  saved.attempts[q.id] = current;
  saved.daily[todayKey()] = (saved.daily[todayKey()] || 0) + 1;
  persist();
}

function questionPayload(q, selected, correct) {
  const attempt=saved.attempts[q.id] || {};
  return {
    question:{category:q.category,difficulty:q.difficulty,type:q.type,question:q.question,code:q.code||"",options:q.options,answer:q.answer,explanation:q.explanation},
    selected,
    correct,
    mastery:{total:attempt.total||0,correct:attempt.correct||0,wrong:attempt.wrong||0},
    preferences:setup.preferences.map(key=>PREFERENCES[key]),
    focus:setup.focus
  };
}

async function openQuestionExpansion(q, selected, correct) {
  const button=document.getElementById("expandKnowledge");
  button.disabled=true;
  button.textContent="正在拓展…";
  document.getElementById("knowledgeExpansion").classList.remove("hidden");
  document.getElementById("retryExpansion").onclick=()=>loadQuestionExpansion(q,selected,correct);
  await loadQuestionExpansion(q,selected,correct);
}

async function loadQuestionExpansion(q, selected, correct) {
  const token=`${q.id}_${Date.now()}`;
  quiz.expansionToken=token;
  document.getElementById("knowledgeLoading")?.classList.remove("hidden");
  document.getElementById("knowledgeContent")?.classList.add("hidden");
  document.getElementById("knowledgeError")?.classList.add("hidden");
  document.getElementById("knowledgeTools")?.classList.add("hidden");
  document.getElementById("followupArea")?.classList.add("hidden");
  try {
    const response=await fetch("/api/expand",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(questionPayload(q,selected,correct))});
    const data=await response.json();
    if(!response.ok) throw new Error(data.error||"拓展内容生成失败");
    if(quiz.expansionToken!==token || quiz.questions[quiz.index]?.id!==q.id) return;
    quiz.expansion={questionId:q.id,card:data.card,messages:[],payload:questionPayload(q,selected,correct)};
    renderKnowledgeCard(data.card,data.searchMode);
    const variantButton=document.getElementById("generateVariant");
    variantButton.onclick=()=>generateVariantQuestion(q,variantButton);
    document.getElementById("followupForm").onsubmit=sendFollowup;
  } catch(error) {
    if(quiz.expansionToken!==token) return;
    document.getElementById("knowledgeLoading")?.classList.add("hidden");
    const errorPanel=document.getElementById("knowledgeError");
    errorPanel?.classList.remove("hidden");
    const errorText=document.getElementById("knowledgeErrorText");
    if(errorText) errorText.textContent=`AI 拓展暂时不可用：${error.message}`;
  }
}

function renderKnowledgeCard(card, searchMode) {
  document.getElementById("knowledgeLoading").classList.add("hidden");
  document.getElementById("knowledgeError").classList.add("hidden");
  document.getElementById("sourceMode").textContent="AI 自主整理";
  const optionAnalysis=(card.optionAnalysis||[]).map((item,index)=>`<div class="option-analysis"><strong>${escapeHtml(item.label||String.fromCharCode(65+index))}</strong><div class="markdown-body">${renderMarkdown(item.analysis||"")}</div></div>`).join("");
  const listSection=(title,items)=>items?.length?`<section class="knowledge-section"><h3>${title}</h3><ul>${items.map(item=>`<li>${renderInlineMarkdown(item)}</li>`).join("")}</ul></section>`:"";
  const sources=(card.sources||[]).filter(item=>item?.title).map(item=>{const title=escapeHtml(item.title);const url=String(item.url||"");return `<li>${url.startsWith("https://")?`<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${title}</a>`:title}${item.note?` · ${escapeHtml(item.note)}`:""}</li>`;}).join("");
  const html=`
    <section class="knowledge-section"><h3>核心结论</h3><div class="markdown-body">${renderMarkdown(card.summary||"")}</div></section>
    <section class="knowledge-section"><h3>原理拆解</h3><div class="markdown-body">${renderMarkdown(card.principle||"")}</div></section>
    <section class="knowledge-section"><h3>逐项分析</h3><div class="option-analysis-list">${optionAnalysis}</div></section>
    <section class="knowledge-section"><h3>实操联系</h3><div class="markdown-body">${renderMarkdown(card.practical||"")}</div>${card.example?`<div class="markdown-body">${renderMarkdown(card.example.includes("```")?card.example:`\`\`\`\n${card.example}\n\`\`\``)}</div>`:""}</section>
    ${listSection("常见陷阱",card.pitfalls)}
    <section class="knowledge-section"><h3>记忆方法</h3><div class="markdown-body">${renderMarkdown(card.mnemonic||"")}</div></section>
    ${listSection("关联知识",card.related)}
    <details class="knowledge-sources"><summary>查看资料依据与来源</summary>${sources?`<ul>${sources}</ul>`:"<p class=\"subtle\">本次未返回可核验的外部来源。</p>"}</details>`;
  const content=document.getElementById("knowledgeContent");
  content.innerHTML=html;
  content.classList.remove("hidden");
  document.getElementById("knowledgeTools").classList.remove("hidden");
  document.getElementById("followupArea").classList.remove("hidden");
  const trigger=document.getElementById("expandKnowledge");
  trigger.textContent="已展开知识点";
}

async function sendFollowup(event) {
  event.preventDefault();
  const input=document.getElementById("followupInput");
  const question=input.value.trim();
  if(!question || !quiz.expansion) return;
  const form=event.currentTarget;
  const button=form.querySelector("button");
  addFollowupMessage("user",question);
  input.value="";
  button.disabled=true;
  button.textContent="思考中…";
  try {
    const response=await fetch("/api/follow-up",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({context:quiz.expansion.payload,card:quiz.expansion.card,messages:quiz.expansion.messages.slice(-6),question})});
    const data=await response.json();
    if(!response.ok) throw new Error(data.error||"追问失败");
    addFollowupMessage("assistant",data.answer);
  } catch(error) { addFollowupMessage("assistant",`暂时无法回答：${error.message}`); }
  finally { if(document.body.contains(button)){button.disabled=false;button.textContent="发送";} }
}

function addFollowupMessage(role, text) {
  quiz.expansion.messages.push({role,content:text});
  const list=document.getElementById("followupMessages");
  const message=document.createElement("div");
  message.className=`followup-message ${role}${role==="assistant"?" markdown-body":""}`;
  if(role==="assistant") message.innerHTML=renderMarkdown(text); else message.textContent=text;
  list.appendChild(message);
}

async function generateVariantQuestion(q, button) {
  button.disabled=true;
  button.textContent="正在生成变式…";
  try {
    const response=await fetch("/api/variant",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:q,card:quiz.expansion?.card||{},avoid:quiz.questions.map(item=>item.question)})});
    const data=await response.json();
    if(!response.ok) throw new Error(data.error||"变式题生成失败");
    const variant={...data.question,id:`variant_${Date.now()}`,source:"variant"};
    saved.generatedQuestions=[...(saved.generatedQuestions||[]),variant].slice(-100);
    persist();
    quiz.questions.splice(quiz.index+1,0,variant);
    showToast("变式题已加入下一题");
    nextQuestion();
  } catch(error) { showToast(error.message); button.disabled=false; button.textContent="生成一道变式题"; }
}

function renderResult() {
  cloneTemplate("resultTemplate");
  const percent = Math.round(quiz.correct / quiz.questions.length * 100);
  const wrong = quiz.questions.length - quiz.correct;
  document.getElementById("resultPercent").textContent = `${percent}%`;
  document.getElementById("resultTitle").textContent = percent >= 90 ? "状态很好，继续保持难度" : percent >= 70 ? "基础稳定，错题需要再过一遍" : "薄弱点已经暴露，马上重练";
  document.getElementById("resultNote").textContent = quiz.title;
  document.getElementById("resultStats").innerHTML = `<div class="result-stat"><span>答对</span><strong>${quiz.correct}</strong></div><div class="result-stat"><span>答错</span><strong>${wrong}</strong></div><div class="result-stat"><span>本组题数</span><strong>${quiz.questions.length}</strong></div>`;
  document.getElementById("resultList").innerHTML = quiz.results.map((r,i) => { const q=quiz.questions.find(x=>x.id===r.id); return `<div class="result-row ${r.correct ? "" : "incorrect"}"><span class="status-dot"></span><strong>${i+1}. ${escapeHtml(q.question)}</strong><span>${CATEGORIES[q.category]?.short || q.category}</span></div>`; }).join("");
  const wrongQuestions = quiz.results.filter(r=>!r.correct).map(r=>quiz.questions.find(q=>q.id===r.id));
  const retry = document.getElementById("retryMistakes");
  retry.disabled = wrongQuestions.length === 0;
  retry.addEventListener("click", () => startQuiz(wrongQuestions, "本组错题重练"));
  saved.history.unshift({ date:Date.now(), title:quiz.title, total:quiz.questions.length, correct:quiz.correct });
  saved.history = saved.history.slice(0,30);
  persist();
  document.querySelectorAll("[data-route]").forEach(bindRouteButton);
}

function renderMistakes() {
  cloneTemplate("mistakesTemplate");
  const all = mistakeQuestions();
  document.getElementById("mistakeSubtitle").textContent = all.length ? `${all.length} 道题等待再次验证，答对一次不会自动移除。` : "当前没有待复习错题。";
  document.getElementById("mistakeFilters").innerHTML = `<button class="filter-button ${mistakeFilter === "all" ? "active" : ""}" data-value="all">全部</button>` + Object.entries(CATEGORIES).map(([key,c]) => `<button class="filter-button ${mistakeFilter === key ? "active" : ""}" data-value="${key}">${c.short}</button>`).join("");
  document.querySelectorAll(".filter-button").forEach(b => b.addEventListener("click", () => { mistakeFilter=b.dataset.value; renderMistakes(); }));
  const list = all.filter(x => mistakeFilter === "all" || x.question.category === mistakeFilter);
  document.getElementById("mistakeList").innerHTML = list.length ? list.map((item,i) => `<article class="mistake-card"><span class="mistake-number">${i+1}</span><div><h3>${escapeHtml(item.question.question)}</h3><div class="mistake-meta"><span>${CATEGORIES[item.question.category]?.name || item.question.category}</span><span>错误 ${item.wrong} 次</span><span>最近 ${formatDate(item.last)}</span></div></div><button class="master-button" data-id="${item.id}">标记掌握</button></article>`).join("") : `<div class="empty-state"><strong>这一栏已经清空</strong><span>继续练习，新错题会自动进入这里。</span></div>`;
  document.querySelectorAll(".master-button").forEach(b => b.addEventListener("click", () => { saved.attempts[b.dataset.id].mastered=true; persist(); renderMistakes(); }));
  const practice = document.getElementById("practiceMistakes");
  practice.disabled = all.length === 0;
  practice.addEventListener("click", () => startQuiz(shuffle(all).slice(0,20).map(x=>x.question), "错题强化"));
}

function renderWriting() {
  cloneTemplate("handwriteTemplate");
  const p = WRITING_PROMPTS[writingIndex];
  document.getElementById("promptCounter").textContent = `${writingIndex + 1} / ${WRITING_PROMPTS.length}`;
  document.getElementById("promptTags").innerHTML = `<span class="tag">${CATEGORIES[p.category].name}</span><span class="tag ${p.difficulty}">${DIFFICULTIES[p.difficulty]}</span>`;
  document.getElementById("promptTitle").textContent = p.title;
  document.getElementById("promptText").textContent = p.text;
  const textarea = document.getElementById("typedAnswer");
  textarea.value = saved.writing[p.id]?.draft || "";
  const updateLength = () => { document.getElementById("answerLength").textContent = `${textarea.value.length} 字`; saved.writing[p.id] = { ...(saved.writing[p.id] || {}), draft:textarea.value }; persist(); };
  updateLength();
  textarea.addEventListener("input", updateLength);
  textarea.addEventListener("keydown", event => {
    if (event.key === "Tab") { event.preventDefault(); const start=textarea.selectionStart; textarea.setRangeText("    ",start,textarea.selectionEnd,"end"); updateLength(); }
  });
  document.getElementById("clearTypedAnswer").addEventListener("click", () => { if (textarea.value && confirm("清空当前输入？")) { textarea.value=""; updateLength(); } });
  document.getElementById("prevPrompt").addEventListener("click", () => { writingIndex=(writingIndex-1+WRITING_PROMPTS.length)%WRITING_PROMPTS.length; renderWriting(); });
  document.getElementById("nextPrompt").addEventListener("click", () => { writingIndex=(writingIndex+1)%WRITING_PROMPTS.length; renderWriting(); });
  document.getElementById("revealReference").addEventListener("click", event => {
    const ref=document.getElementById("referenceAnswer"); ref.textContent=p.answer; ref.classList.remove("hidden"); event.currentTarget.classList.add("hidden"); document.getElementById("selfCheck").classList.remove("hidden");
  });
  document.getElementById("aiReviewAnswer").addEventListener("click", () => reviewTypedAnswer(p, textarea));
  document.querySelectorAll("[data-rating]").forEach(b => b.addEventListener("click", () => {
    saved.writing[p.id] = { ...(saved.writing[p.id] || {}), rating:b.dataset.rating, reviewedAt:Date.now() }; persist(); showToast("已记录，下次会按掌握度安排"); writingIndex=(writingIndex+1)%WRITING_PROMPTS.length; renderWriting();
  }));
}

function renderProgress() {
  cloneTemplate("progressTemplate");
  const total=totals(), accuracy=total.answered ? Math.round(total.correct/total.answered*100) : 0;
  document.getElementById("progressOverview").innerHTML = [["累计作答",total.answered],["总正确率",`${accuracy}%`],["待复习",mistakeQuestions().length],["代码训练",Object.values(saved.writing).filter(x=>x.rating).length]].map(([a,b])=>`<div class="overview-card"><span>${a}</span><strong>${b}</strong></div>`).join("");
  document.getElementById("masteryList").innerHTML = Object.entries(CATEGORIES).map(([key,c])=>{ const s=categoryStats(key); return `<div class="mastery-row"><span>${c.name}</span><div class="mastery-bar"><span style="width:${s.accuracy}%"></span></div><strong>${s.total?s.accuracy:"--"}${s.total?"%":""}</strong></div>`; }).join("");
  document.getElementById("historyList").innerHTML = saved.history.length ? saved.history.map(h=>`<div class="history-row"><strong>${escapeHtml(h.title)}</strong><span>${formatDate(h.date)}</span><span>${h.correct}/${h.total} · ${Math.round(h.correct/h.total*100)}%</span></div>`).join("") : `<div class="empty-state"><strong>还没有训练记录</strong><span>完成一组选择题后，这里会显示趋势。</span></div>`;
  document.getElementById("resetProgress").addEventListener("click", () => { if(confirm("确定清空全部答题、错题和代码训练记录？此操作无法撤销。")){ saved=defaultData(); persist(); renderProgress(); } });
}

function categoryStats(category) {
  const items=attemptsList().filter(a=>a.category===category); const total=items.reduce((s,a)=>s+a.total,0); const correct=items.reduce((s,a)=>s+a.correct,0); return { total, correct, accuracy:total?Math.round(correct/total*100):0 };
}
function streakDays() {
  let streak=0, date=new Date(); while(saved.daily[date.toISOString().slice(0,10)]) { streak++; date.setDate(date.getDate()-1); } return streak;
}
function formatDate(ts) { return new Intl.DateTimeFormat("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(ts)); }
function toggleFavorite(id, button) { saved.favorites = saved.favorites.includes(id) ? saved.favorites.filter(x=>x!==id) : [...saved.favorites,id]; persist(); button.setAttribute("aria-pressed",saved.favorites.includes(id)); showToast(saved.favorites.includes(id)?"已收藏":"已取消收藏"); }
function bindRouteButton(button) { button.addEventListener("click", () => setRoute(button.dataset.route)); }

async function generateQuestions() {
  const button=document.getElementById("generateCustom"); const original=button.textContent; button.disabled=true; button.textContent="正在生成…";
  try {
    const weak=Object.entries(CATEGORIES).map(([key,c])=>({module:c.name,...categoryStats(key)})).sort((a,b)=>a.accuracy-b.accuracy).slice(0,3);
    const response=await fetch("/api/generate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({ category:setup.category, difficulty:setup.difficulty, count:Math.min(setup.count,10), preferences:setup.preferences.map(x=>PREFERENCES[x]), focus:setup.focus, weak, avoid:[...QUESTIONS,...(saved.generatedQuestions||[])].slice(-60).map(q=>q.question) })});
    const payload=await response.json(); if(!response.ok) throw new Error(payload.error||"生成失败");
    const generated=payload.questions.map((q,i)=>({ ...q, id:`ai_${Date.now()}_${i}`, source:"ai" }));
    saved.generatedQuestions=[...(saved.generatedQuestions||[]),...generated].slice(-100); persist(); startQuiz(generated,"AI 实时专项题");
  } catch(error) { showToast(error.message.includes("Failed to fetch") ? "请通过本地服务启动并配置 AI" : error.message); }
  finally { if(document.body.contains(button)){ button.disabled=false; button.textContent=original; } }
}

async function loadMaterials() {
  const list=document.getElementById("materialList");
  if(!list) return;
  try {
    const data=await fetch(`/api/materials${materialTrashMode?"?trash=1":""}`).then(r=>r.json());
    document.getElementById("materialCount").textContent=materialTrashMode?`${data.materials.length} 份已删除`:`${data.materials.length} 份资料`;
    const toggle=document.getElementById("toggleMaterialTrash");
    toggle.textContent=materialTrashMode?"返回资料库":`回收站${data.trashCount?` (${data.trashCount})`:""}`;
    list.innerHTML=data.materials.length ? data.materials.map(item=>`<div class="material-item ${materialTrashMode?"deleted":""}"><strong>${escapeHtml(item.name)}</strong><span>${item.chars.toLocaleString()} 字</span><button class="${materialTrashMode?"restore":""}" type="button" data-material-id="${item.id}">${materialTrashMode?"恢复":"移到回收站"}</button></div>`).join("") : `<div class="empty-state"><strong>${materialTrashMode?"回收站是空的":"还没有资料"}</strong><span>${materialTrashMode?"删除的资料会在这里保留 7 天。":"上传 PDF 或粘贴文字后，AI 会优先参考。"}</span></div>`;
    list.querySelectorAll("button").forEach(button=>button.addEventListener("click",()=>materialTrashMode?restoreMaterial(button.dataset.materialId):deleteMaterial(button.dataset.materialId)));
  } catch { list.innerHTML="<span class=\"subtle\">启动网页服务后可使用资料库与 AI 出题。</span>"; }
}

async function uploadMaterialFile(event) {
  const file=event.target.files[0];
  if(!file) return;
  if(file.size>20*1024*1024){ showToast("文件不能超过 20MB"); event.target.value=""; return; }
  const label=event.target.closest("label").querySelector("span"); const old=label.textContent; label.textContent="正在提取…";
  try {
    const base64=await fileToBase64(file);
    const response=await fetch("/api/materials",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:file.name,type:file.type||"application/octet-stream",base64})});
    const data=await response.json(); if(!response.ok) throw new Error(data.error||"上传失败");
    showToast(`已加入资料库：${data.material.name}`); loadMaterials();
  } catch(error) { showToast(error.message); }
  finally { label.textContent=old; event.target.value=""; }
}

async function addTextMaterial() {
  const input=document.getElementById("materialText"); const text=input.value.trim();
  if(text.length<20) return showToast("文字资料至少输入 20 个字");
  const button=document.getElementById("addMaterialText"); button.disabled=true; button.textContent="正在添加…";
  try {
    const response=await fetch("/api/materials",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:`文字笔记 ${new Date().toLocaleDateString("zh-CN")}`,type:"text/plain",text})});
    const data=await response.json(); if(!response.ok) throw new Error(data.error||"添加失败");
    input.value=""; showToast("文字资料已加入"); loadMaterials();
  } catch(error) { showToast(error.message); }
  finally { button.disabled=false; button.textContent="添加文字资料"; }
}

async function deleteMaterial(id) {
  if(!confirm("把这份资料移到回收站？7 天内可以恢复。")) return;
  try { const response=await fetch(`/api/materials/${encodeURIComponent(id)}`,{method:"DELETE"}); if(!response.ok) throw new Error(); loadMaterials(); showToast("资料已移到回收站"); }
  catch { showToast("删除失败"); }
}

async function restoreMaterial(id) {
  try { const response=await fetch(`/api/materials/${encodeURIComponent(id)}/restore`,{method:"POST"}); if(!response.ok) throw new Error(); loadMaterials(); showToast("资料已恢复"); }
  catch { showToast("恢复失败"); }
}

function fileToBase64(file) {
  return new Promise((resolve,reject)=>{ const reader=new FileReader(); reader.onload=()=>resolve(String(reader.result).split(",")[1]); reader.onerror=()=>reject(new Error("无法读取文件")); reader.readAsDataURL(file); });
}

async function reviewTypedAnswer(prompt, textarea) {
  const button=document.getElementById("aiReviewAnswer");
  if(!textarea.value.trim()) return showToast("先输入你的答案再提交批改");
  button.disabled=true; button.textContent="AI 正在批改…";
  const panel=document.getElementById("aiReview"); panel.classList.remove("hidden"); panel.textContent="正在检查正确性、完整性和竞赛时间内的可实现性…";
  try {
    const response=await fetch("/api/review",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:prompt.title,task:prompt.text,answer:textarea.value,reference:prompt.answer,difficulty:prompt.difficulty})});
    const data=await response.json(); if(!response.ok) throw new Error(data.error||"批改失败");
    panel.innerHTML=`<strong>得分：${data.score}/100</strong><div class="markdown-body">${renderMarkdown(data.feedback)}</div><h3>改进建议</h3><ul>${data.improvements.map(item=>`<li>${renderInlineMarkdown(item)}</li>`).join("")}</ul>`;
    document.getElementById("selfCheck").classList.remove("hidden");
    saved.writing[prompt.id]={...(saved.writing[prompt.id]||{}),aiScore:data.score,lastReview:Date.now()}; persist();
  } catch(error) { panel.textContent=error.message; }
  finally { button.disabled=false; button.textContent="AI 批改"; }
}

document.querySelectorAll("[data-route]").forEach(bindRouteButton);
updateTodayCount();
setRoute("practice");
