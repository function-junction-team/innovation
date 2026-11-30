/* I-FUNC localisation v1.2 — interface and lesson text */
(() => {
"use strict";
const DICT = {
 "Settings": [
  "Tetapan",
  "设置"
 ],
 "Language": [
  "Bahasa",
  "语言"
 ],
 "Font Size": [
  "Saiz Fon",
  "字体大小"
 ],
 "Font size": [
  "Saiz fon",
  "字体大小"
 ],
 "Small": [
  "Kecil",
  "小"
 ],
 "Medium": [
  "Sederhana",
  "中"
 ],
 "Big": [
  "Besar",
  "大"
 ],
 "Large": [
  "Sangat besar",
  "特大"
 ],
 "Read Aloud": [
  "Baca dengan lantang",
  "朗读"
 ],
 "Auto read text": [
  "Baca teks secara automatik",
  "自动朗读"
 ],
 "Close": [
  "Tutup",
  "关闭"
 ],
 "Matriculation Mathematics Learning Site": [
  "Laman Pembelajaran Matematik Matrikulasi",
  "大学预科班数学学习网站"
 ],
 "Learn to recognise function types, sketch their graphs, and read domain and range directly from the graph using the Matriculation Topic 5 framework.": [
  "Belajar mengenal pasti jenis fungsi, melakar graf serta menentukan domain dan julat daripada graf berdasarkan Topik 5 Matrikulasi.",
  "根据大学预科班第 5 课题的框架，学习识别函数类型、绘制图像并直接从图像确定定义域和值域。"
 ],
 "Chapter": [
  "Bab",
  "章节"
 ],
 "Practice": [
  "Latihan",
  "练习"
 ],
 "Function Graph Types": [
  "Jenis Graf Fungsi",
  "函数图像类型"
 ],
 "Graph Adjuster": [
  "Pelaras Graf",
  "图像调节器"
 ],
 "Recognise each function by its graph shape, then read domain and range from the picture.": [
  "Kenal pasti setiap fungsi melalui bentuk grafnya, kemudian tentukan domain dan julat daripada graf.",
  "根据图像形状识别各类函数，再从图像确定定义域和值域。"
 ],
 "Learn each parent graph type from the Topic 5 framework: recognise the shape, understand transformations, then read domain and range directly from the graph.": [
  "Pelajari setiap jenis graf fungsi asas dalam Topik 5: kenal pasti bentuk, fahami transformasi, kemudian tentukan domain dan julat terus daripada graf.",
  "学习第 5 课题中的各类基本函数图像：识别形状、理解变换，再直接从图像确定定义域和值域。"
 ],
 "Use slider-style controls to test how parameters change graph shape, domain, range, asymptotes, amplitude and period.": [
  "Gunakan peluncur untuk meneroka kesan parameter terhadap bentuk graf, domain, julat, asimptot, amplitud dan tempoh.",
  "使用滑块探索参数对图像形状、定义域、值域、渐近线、振幅和周期的影响。"
 ],
 "Return": [
  "Kembali",
  "返回"
 ],
 "Lesson": [
  "Pelajaran",
  "课程"
 ],
 "Subtopic": [
  "Subtopik",
  "子课题"
 ],
 "All Subtopics": [
  "Semua Subtopik",
  "所有子课题"
 ],
 "Concept": [
  "Konsep",
  "概念"
 ],
 "Explanation": [
  "Penerangan",
  "解释"
 ],
 "Animated visual": [
  "Visual animasi",
  "动态图示"
 ],
 "Previous Page": [
  "Halaman Sebelumnya",
  "上一页"
 ],
 "Next Page": [
  "Halaman Seterusnya",
  "下一页"
 ],
 "Start Game": [
  "Mula Permainan",
  "开始游戏"
 ],
 "Start Learning": [
  "Mula Belajar",
  "开始学习"
 ],
 "Game": [
  "Permainan",
  "游戏"
 ],
 "Restart Game": [
  "Mulakan Semula Permainan",
  "重新开始游戏"
 ],
 "Hi! How can I assist you?": [
  "Hai! Bagaimanakah saya boleh membantu anda?",
  "您好！有什么可以帮助您的吗？"
 ],
 "Mathematics Learning Assistant": [
  "Pembantu Pembelajaran Matematik",
  "数学学习助手"
 ],
 "Mathematics Learning Assistance": [
  "Bimbingan Pembelajaran Matematik",
  "数学学习辅导"
 ],
 "Explain simply": [
  "Terangkan secara ringkas",
  "简单解释"
 ],
 "Example": [
  "Contoh",
  "示例"
 ],
 "Domain & range": [
  "Domain dan julat",
  "定义域与值域"
 ],
 "Chat": [
  "Sembang",
  "对话"
 ],
 "Powered by I-FUNC INTERACTIVE KIT": [
  "Dikuasakan oleh I-FUNC INTERACTIVE KIT",
  "由 I-FUNC INTERACTIVE KIT 提供支持"
 ],
 "User Manual": [
  "Panduan Pengguna",
  "用户指南"
 ],
 "Graph type": [
  "Jenis graf",
  "图像类型"
 ],
 "Select function graph": [
  "Pilih graf fungsi",
  "选择函数图像"
 ],
 "Quadratic form": [
  "Bentuk kuadratik",
  "二次函数形式"
 ],
 "Linear": [
  "Linear",
  "一次函数"
 ],
 "Quadratic": [
  "Kuadratik",
  "二次函数"
 ],
 "Cubic": [
  "Kubik",
  "三次函数"
 ],
 "Exponential": [
  "Eksponen",
  "指数函数"
 ],
 "Power": [
  "Kuasa",
  "幂函数"
 ],
 "Logarithm": [
  "Logaritma",
  "对数函数"
 ],
 "Square root": [
  "Punca kuasa dua",
  "平方根"
 ],
 "Rational": [
  "Rasional",
  "有理函数"
 ],
 "Absolute linear": [
  "Linear nilai mutlak",
  "一次绝对值函数"
 ],
 "Absolute quadratic": [
  "Kuadratik nilai mutlak",
  "二次绝对值函数"
 ],
 "Sine": [
  "Sinus",
  "正弦函数"
 ],
 "Cosine": [
  "Kosinus",
  "余弦函数"
 ],
 "Tangent": [
  "Tangen",
  "正切函数"
 ],
 "Vertex form": [
  "Bentuk bucu",
  "顶点式"
 ],
 "Standard form": [
  "Bentuk piawai",
  "一般式"
 ],
 "gradient / reflection": [
  "kecerunan / pantulan",
  "斜率／反射"
 ],
 "stretch / reflection": [
  "regangan / pantulan",
  "伸缩／反射"
 ],
 "horizontal shift": [
  "anjakan mengufuk",
  "水平平移"
 ],
 "vertical shift": [
  "anjakan mencancang",
  "竖直平移"
 ],
 "scale / reflection": [
  "skala / pantulan",
  "缩放／反射"
 ],
 "growth rate": [
  "kadar pertumbuhan",
  "增长率"
 ],
 "exponent shift": [
  "anjakan eksponen",
  "指数平移"
 ],
 "horizontal asymptote y=d": [
  "asimptot mengufuk y=d",
  "水平渐近线 y=d"
 ],
 "coefficient / reflection": [
  "pekali / pantulan",
  "系数／反射"
 ],
 "exponent (power)": [
  "eksponen (kuasa)",
  "指数（幂）"
 ],
 "vertical asymptote x=b": [
  "asimptot mencancang x=b",
  "竖直渐近线 x=b"
 ],
 "inside multiplier": [
  "pengganda dalam ungkapan",
  "内部乘数"
 ],
 "start x = c/b": [
  "titik mula x = c/b",
  "起点 x = c/b"
 ],
 "numerator scale": [
  "skala pengangka",
  "分子缩放"
 ],
 "denominator multiplier": [
  "pengganda penyebut",
  "分母乘数"
 ],
 "vertical asymptote x=c/b": [
  "asimptot mencancang x=c/b",
  "竖直渐近线 x=c/b"
 ],
 "vertex x-value": [
  "nilai x bagi bucu",
  "顶点横坐标"
 ],
 "quadratic stretch": [
  "regangan kuadratik",
  "二次函数伸缩"
 ],
 "inside vertical change": [
  "perubahan mencancang dalam ungkapan",
  "内部竖直变化"
 ],
 "outside vertical shift": [
  "anjakan mencancang di luar ungkapan",
  "外部竖直平移"
 ],
 "amplitude / reflection": [
  "amplitud / pantulan",
  "振幅／反射"
 ],
 "period control": [
  "kawalan tempoh",
  "周期调节"
 ],
 "phase shift": [
  "anjakan fasa",
  "相位平移"
 ],
 "midline": [
  "garis tengah",
  "中线"
 ],
 "vertical stretch": [
  "regangan mencancang",
  "竖直伸缩"
 ],
 "coefficient of x": [
  "pekali x",
  "x 的系数"
 ],
 "y-intercept": [
  "pintasan-y",
  "y 轴截距"
 ],
 "Photo": [
  "Foto",
  "照片"
 ],
 "File": [
  "Fail",
  "文件"
 ],
 "Type your question…": [
  "Taip soalan anda…",
  "请输入您的问题…"
 ],
 "Type your question": [
  "Taip soalan anda",
  "请输入您的问题"
 ],
 "Send": [
  "Hantar",
  "发送"
 ],
 "Add attachment": [
  "Tambah lampiran",
  "添加附件"
 ],
 "Add photo or file": [
  "Tambah foto atau fail",
  "添加照片或文件"
 ],
 "Open AI math tutor chatbox": [
  "Buka ruang sembang tutor matematik AI",
  "打开 AI 数学辅导对话框"
 ],
 "Save Graph Image": [
  "Simpan Imej Graf",
  "保存函数图像"
 ],
 "Page": [
  "Halaman",
  "第"
 ],
 "Challenge": [
  "Cabaran",
  "挑战"
 ],
 "Constant Function": [
  "Fungsi Malar",
  "常函数"
 ],
 "Linear Function": [
  "Fungsi Linear",
  "一次函数"
 ],
 "Quadratic Function": [
  "Fungsi Kuadratik",
  "二次函数"
 ],
 "Cubic Function": [
  "Fungsi Kubik",
  "三次函数"
 ],
 "Absolute Function": [
  "Fungsi Nilai Mutlak",
  "绝对值函数"
 ],
 "Rational / Reciprocal Function": [
  "Fungsi Rasional / Salingan",
  "有理函数／倒数函数"
 ],
 "Rational Function": [
  "Fungsi Rasional",
  "有理函数"
 ],
 "Surd Function": [
  "Fungsi Surd",
  "根式函数"
 ],
 "Positive Surd Function": [
  "Fungsi Surd Positif",
  "正平方根函数"
 ],
 "Other Surd Directions": [
  "Arah Lain Graf Surd",
  "根式函数图像的其他方向"
 ],
 "Exponential Function": [
  "Fungsi Eksponen",
  "指数函数"
 ],
 "Logarithmic Function": [
  "Fungsi Logaritma",
  "对数函数"
 ],
 "Trigonometric Functions": [
  "Fungsi Trigonometri",
  "三角函数"
 ],
 "Sine Function": [
  "Fungsi Sinus",
  "正弦函数"
 ],
 "Cosine Function": [
  "Fungsi Kosinus",
  "余弦函数"
 ],
 "Tangent Function": [
  "Fungsi Tangen",
  "正切函数"
 ],
 "How To Read It": [
  "Cara Membaca Graf",
  "如何读取图像"
 ],
 "Parameter Effects": [
  "Kesan Parameter",
  "参数的影响"
 ],
 "Domain And Range": [
  "Domain dan Julat",
  "定义域与值域"
 ],
 "Transformations": [
  "Transformasi",
  "图像变换"
 ],
 "Amplitude And Period": [
  "Amplitud dan Tempoh",
  "振幅与周期"
 ],
 "Try Linear and Quadratic Changes": [
  "Terokai Perubahan Linear dan Kuadratik",
  "探索一次函数与二次函数的变化"
 ],
 "Try Exponential and Logarithmic Changes": [
  "Terokai Perubahan Eksponen dan Logaritma",
  "探索指数函数与对数函数的变化"
 ],
 "Try Trigonometric Changes": [
  "Terokai Perubahan Trigonometri",
  "探索三角函数的变化"
 ],
 "Polynomial Slider Practice": [
  "Latihan Peluncur Polinomial",
  "多项式函数滑块练习"
 ],
 "Exponential and Log Slider Practice": [
  "Latihan Peluncur Eksponen dan Logaritma",
  "指数与对数函数滑块练习"
 ],
 "Trigonometric Slider Practice": [
  "Latihan Peluncur Trigonometri",
  "三角函数滑块练习"
 ],
 "A horizontal line with one fixed output value.": [
  "Garis mengufuk dengan satu nilai output yang tetap.",
  "输出值固定不变的一条水平直线。"
 ],
 "A straight line where a controls gradient and b controls the y-intercept.": [
  "Garis lurus dengan a menentukan kecerunan dan b menentukan pintasan-y.",
  "一条直线，其中 a 决定斜率，b 决定 y 轴截距。"
 ],
 "A parabola with a turning point that controls the range.": [
  "Parabola dengan titik pusingan yang menentukan julat.",
  "具有决定值域的顶点的抛物线。"
 ],
 "An S-shaped curve with all real domain and range.": [
  "Lengkung berbentuk S dengan domain dan julat semua nombor nyata.",
  "定义域和值域均为全体实数的 S 形曲线。"
 ],
 "A V-shaped graph with a clear vertex.": [
  "Graf berbentuk V dengan bucu yang jelas.",
  "具有明显顶点的 V 形图像。"
 ],
 "Two separate branches with vertical and horizontal asymptotes.": [
  "Dua cabang berasingan dengan asimptot mencancang dan mengufuk.",
  "具有竖直和水平渐近线的两条独立分支。"
 ],
 "Square-root graphs start at an endpoint and move in one direction.": [
  "Graf punca kuasa dua bermula pada satu titik hujung dan memanjang ke satu arah.",
  "平方根函数图像从一个端点出发，向一个方向延伸。"
 ],
 "A rapid growth or decay curve with a horizontal asymptote.": [
  "Lengkung pertumbuhan atau susutan pesat dengan asimptot mengufuk.",
  "具有水平渐近线的快速增长或衰减曲线。"
 ],
 "The inverse of an exponential graph with a vertical asymptote.": [
  "Graf fungsi songsang bagi fungsi eksponen dengan asimptot mencancang.",
  "指数函数的反函数图像，具有竖直渐近线。"
 ],
 "Sine, cosine and tangent graphs with period, amplitude and asymptotes.": [
  "Graf sinus, kosinus dan tangen serta ciri tempoh, amplitud dan asimptot.",
  "正弦、余弦和正切函数图像及其周期、振幅和渐近线等性质。"
 ],
 "Move sliders for a, b, c and d to see slope, turning point and vertical shifts change.": [
  "Gerakkan peluncur a, b, c dan d untuk memerhatikan perubahan kecerunan, titik pusingan dan anjakan mencancang.",
  "移动 a、b、c、d 滑块，观察斜率、转折点和竖直平移的变化。"
 ],
 "Compare growth, reflection, shift and asymptotes using e^{x} and ln x families.": [
  "Bandingkan pertumbuhan, pantulan, anjakan dan asimptot bagi keluarga e^{x} dan ln x.",
  "比较 e^{x} 与 ln x 函数族的增长、反射、平移及渐近线。"
 ],
 "Use sliders to see amplitude, period and midline changes for sine and cosine graphs.": [
  "Gunakan peluncur untuk melihat perubahan amplitud, tempoh dan garis tengah graf sinus dan kosinus.",
  "使用滑块观察正弦和余弦图像的振幅、周期及中线变化。"
 ],
 "horizontal line": [
  "garis mengufuk",
  "水平直线"
 ],
 "Range={k}": [
  "Julat={k}",
  "值域={k}"
 ],
 "gradient a": [
  "kecerunan a",
  "斜率 a"
 ],
 "y-intercept b": [
  "pintasan-y b",
  "y 轴截距 b"
 ],
 "a>0 rises": [
  "a>0 menaik",
  "a>0 上升"
 ],
 "a<0 falls": [
  "a<0 menurun",
  "a<0 下降"
 ],
 "parabola": [
  "parabola",
  "抛物线"
 ],
 "vertex (h,k)": [
  "bucu (h,k)",
  "顶点 (h,k)"
 ],
 "a>0 minimum": [
  "a>0 minimum",
  "a>0 最小值"
 ],
 "a<0 maximum": [
  "a<0 maksimum",
  "a<0 最大值"
 ],
 "S-shape": [
  "bentuk S",
  "S 形"
 ],
 "a not equal 0": [
  "a≠0",
  "a≠0"
 ],
 "V-shape": [
  "bentuk V",
  "V 形"
 ],
 "vertex": [
  "bucu",
  "顶点"
 ],
 "x not equal b/a": [
  "x≠b/a",
  "x≠b/a"
 ],
 "y not equal 0": [
  "y≠0",
  "y≠0"
 ],
 "asymptotes": [
  "asimptot",
  "渐近线"
 ],
 "endpoint (a,0)": [
  "titik hujung (a,0)",
  "端点 (a,0)"
 ],
 "y=0 asymptote": [
  "asimptot y=0",
  "渐近线 y=0"
 ],
 "growth/decay": [
  "pertumbuhan/susutan",
  "增长／衰减"
 ],
 "asymptote y=k": [
  "asimptot y=k",
  "渐近线 y=k"
 ],
 "asymptote x=h": [
  "asimptot x=h",
  "渐近线 x=h"
 ],
 "Range=R": [
  "Julat=R",
  "值域=R"
 ],
 "amplitude 1": [
  "amplitud 1",
  "振幅 1"
 ],
 "period 2π": [
  "tempoh 2π",
  "周期 2π"
 ],
 "starts at 1": [
  "bermula pada 1",
  "起始值为 1"
 ],
 "period π": [
  "tempoh π",
  "周期 π"
 ],
 "Amplitude=|a|": [
  "Amplitud=|a|",
  "振幅=|a|"
 ],
 "Period=2π/|b|": [
  "Tempoh=2π/|b|",
  "周期=2π/|b|"
 ],
 "midline y=d": [
  "garis tengah y=d",
  "中线 y=d"
 ],
 "linear": [
  "linear",
  "一次函数"
 ],
 "quadratic": [
  "kuadratik",
  "二次函数"
 ],
 "sliders": [
  "peluncur",
  "滑块"
 ],
 "asymptote": [
  "asimptot",
  "渐近线"
 ],
 "Back": [
  "Kembali",
  "返回"
 ],
 "Next →": [
  "Seterusnya →",
  "下一步 →"
 ],
 "Done ✓": [
  "Selesai ✓",
  "完成 ✓"
 ],
 "Skip": [
  "Langkau",
  "跳过"
 ],
 "Ms. Effie is thinking…": [
  "Ms. Effie sedang berfikir…",
  "Ms. Effie 正在思考…"
 ],
 "PARENT FUNCTIONS": [
  "FUNGSI ASAS",
  "基本函数"
 ],
 "General form: f(x)=k, where k is a constant. The graph is a horizontal straight line, so the y-value stays the same for every x-value.": [
  "Bentuk umum: f(x)=k, dengan k ialah pemalar. Graf ialah garis lurus mengufuk, maka nilai y tetap bagi setiap nilai x.",
  "一般形式：f(x)=k，其中 k 为常数。图像是一条水平直线，因此每个 x 值对应的 y 值都相同。"
 ],
 "If k increases, the line moves upwards; if k decreases, it moves downwards.": [
  "Jika k meningkat, garis beranjak ke atas; jika k berkurang, garis beranjak ke bawah.",
  "k 增大时直线向上平移；k 减小时直线向下平移。"
 ],
 "Domain: (-infinity, infinity).": [
  "Domain: (-infinity, infinity).",
  "定义域：(-infinity, infinity)。"
 ],
 "Range: {k}, because the output is always one fixed value.": [
  "Julat: {k}, kerana output sentiasa satu nilai tetap.",
  "值域：{k}，因为输出始终为同一固定值。"
 ],
 "Scan the graph from left to right to get the domain, then scan from bottom to top to get the range. A constant graph covers every x-value but only one y-value.": [
  "Teliti graf dari kiri ke kanan untuk menentukan domain, kemudian dari bawah ke atas untuk menentukan julat. Graf fungsi malar meliputi semua nilai x tetapi hanya satu nilai y.",
  "从左到右观察图像以确定定义域，再从下到上观察以确定值域。常函数图像覆盖所有 x 值，但只有一个 y 值。"
 ],
 "Domain is all real numbers.": [
  "Domain ialah semua nombor nyata.",
  "定义域为全体实数。"
 ],
 "Range is the single horizontal level y=k.": [
  "Julat hanya terdiri daripada nilai y=k.",
  "值域仅包含 y=k 这一固定值。"
 ],
 "When k=0, the graph lies on the x-axis.": [
  "Apabila k=0, graf terletak pada paksi-x.",
  "k=0 时，图像位于 x 轴上。"
 ],
 "General form: f(x)=ax+b, where a is not zero. A linear function is represented by a straight line.": [
  "Bentuk umum: f(x)=ax+b, dengan a bukan sifar. Fungsi linear diwakili oleh garis lurus.",
  "一般形式：f(x)=ax+b，其中 a 不为零。一次函数的图像是一条直线。"
 ],
 "a controls the gradient of the line.": [
  "a menentukan kecerunan garis.",
  "a 决定直线的斜率。"
 ],
 "b is the y-intercept.": [
  "b ialah pintasan-y.",
  "b 是 y 轴截距。"
 ],
 "Domain: (-infinity, infinity); Range: (-infinity, infinity).": [
  "Domain: (-infinity, infinity); Julat: (-infinity, infinity).",
  "定义域：(-infinity, infinity)；值域：(-infinity, infinity)。"
 ],
 "If a>0, the line slopes upwards from left to right. If a<0, the line slopes downwards. A larger |a| makes the line steeper.": [
  "Jika a>0, garis menaik dari kiri ke kanan. Jika a<0, garis menurun. Semakin besar |a|, semakin curam garis itu.",
  "若 a>0，直线从左向右上升；若 a<0，直线从左向右下降。|a| 越大，直线越陡。"
 ],
 "Increasing b shifts the line upwards.": [
  "Peningkatan b mengalihkan garis ke atas.",
  "b 增大使直线向上平移。"
 ],
 "Decreasing b shifts the line downwards.": [
  "Pengurangan b mengalihkan garis ke bawah.",
  "b 减小使直线向下平移。"
 ],
 "The shape stays a straight line.": [
  "Bentuk graf kekal sebagai garis lurus.",
  "图像仍然是一条直线。"
 ],
 "General form: f(x)=ax^{2}+bx+c, where a is not zero. Vertex form: f(x)=a(x-h)^{2}+k.": [
  "Bentuk umum: f(x)=ax^{2}+bx+c, dengan a bukan sifar. Bentuk bucu: f(x)=a(x-h)^{2}+k.",
  "一般式：f(x)=ax^{2}+bx+c，其中 a 不为零。顶点式：f(x)=a(x-h)^{2}+k。"
 ],
 "The graph forms a parabola.": [
  "Graf berbentuk parabola.",
  "图像为抛物线。"
 ],
 "If a>0, it opens upwards and has a minimum point.": [
  "Jika a>0, graf terbuka ke atas dan mempunyai titik minimum.",
  "若 a>0，开口向上，具有最小值点。"
 ],
 "If a<0, it opens downwards and has a maximum point.": [
  "Jika a<0, graf terbuka ke bawah dan mempunyai titik maksimum.",
  "若 a<0，开口向下，具有最大值点。"
 ],
 "The domain is all real numbers. The range depends on the vertex and the opening direction.": [
  "Domain ialah semua nombor nyata. Julat bergantung pada bucu dan arah bukaan graf.",
  "定义域为全体实数。值域取决于顶点及开口方向。"
 ],
 "If a>0, Range: [k, infinity).": [
  "Jika a>0, Julat: [k, infinity).",
  "若 a>0，值域：[k, infinity)。"
 ],
 "If a<0, Range: (-infinity, k].": [
  "Jika a<0, Julat: (-infinity, k].",
  "若 a<0，值域：(-infinity, k]。"
 ],
 "A larger |a| makes the parabola narrower.": [
  "Semakin besar |a|, semakin sempit parabola.",
  "|a| 越大，抛物线越窄。"
 ],
 "General form: f(x)=ax^{3}+bx^{2}+cx+d, where a is not zero. A simpler parent form is f(x)=ax^{3}.": [
  "Bentuk umum: f(x)=ax^{3}+bx^{2}+cx+d, dengan a bukan sifar. Bentuk asas yang lebih ringkas ialah f(x)=ax^{3}.",
  "一般式：f(x)=ax^{3}+bx^{2}+cx+d，其中 a 不为零。较简单的形式为 f(x)=ax^{3}。"
 ],
 "The graph usually has an S-shaped curve.": [
  "Graf biasanya berbentuk lengkung S.",
  "图像通常呈 S 形曲线。"
 ],
 "If a>0, it generally rises from left to right.": [
  "Jika a>0, graf secara umum menaik dari kiri ke kanan.",
  "若 a>0，图像总体上从左向右上升。"
 ],
 "If a<0, it generally falls from left to right.": [
  "Jika a<0, graf secara umum menurun dari kiri ke kanan.",
  "若 a<0，图像总体上从左向右下降。"
 ],
 "For f(x)=a(x-h)^{3}+k, a controls direction and steepness, h shifts the graph horizontally, and k shifts it vertically.": [
  "Bagi f(x)=a(x-h)^{3}+k, a menentukan arah dan kecuraman, h mengalihkan graf secara mengufuk dan k secara mencancang.",
  "对于 f(x)=a(x-h)^{3}+k，a 决定方向与陡峭程度，h 控制水平平移，k 控制竖直平移。"
 ],
 "Range: (-infinity, infinity).": [
  "Julat: (-infinity, infinity).",
  "值域：(-infinity, infinity)。"
 ],
 "A larger |a| makes the graph steeper.": [
  "Semakin besar |a|, semakin curam graf.",
  "|a| 越大，图像越陡。"
 ],
 "General form: f(x)=|x-a|. A more general form is f(x)=p|x-a|+q. The graph forms a V-shape.": [
  "Bentuk umum: f(x)=|x-a|. Bentuk yang lebih umum ialah f(x)=p|x-a|+q. Graf berbentuk V.",
  "基本形式：f(x)=|x-a|。更一般的形式为 f(x)=p|x-a|+q。图像呈 V 形。"
 ],
 "For f(x)=|x-a|, the vertex is (a,0).": [
  "Bagi f(x)=|x-a|, bucunya ialah (a,0).",
  "对于 f(x)=|x-a|，顶点为 (a,0)。"
 ],
 "If p>0, the V opens upwards.": [
  "Jika p>0, graf V terbuka ke atas.",
  "若 p>0，V 形图像开口向上。"
 ],
 "If p<0, the V opens downwards.": [
  "Jika p<0, graf V terbuka ke bawah.",
  "若 p<0，V 形图像开口向下。"
 ],
 "The domain is all real numbers. The range depends on the vertex height and whether the V opens upwards or downwards.": [
  "Domain ialah semua nombor nyata. Julat bergantung pada ketinggian bucu dan arah bukaan graf V.",
  "定义域为全体实数。值域取决于顶点的纵坐标以及 V 形图像的开口方向。"
 ],
 "For y=|x-a|, Range: [0, infinity).": [
  "Bagi y=|x-a|, Julat: [0, infinity).",
  "对于 y=|x-a|，值域：[0, infinity)。"
 ],
 "For p|x-a|+q with p>0, Range: [q, infinity).": [
  "Bagi p|x-a|+q dengan p>0, Julat: [q, infinity).",
  "对于 p|x-a|+q，当 p>0 时，值域：[q, infinity)。"
 ],
 "For p<0, Range: (-infinity, q].": [
  "Bagi p<0, Julat: (-infinity, q].",
  "当 p<0 时，值域：(-infinity, q]。"
 ],
 "A common form is f(x)=1/(ax-b), where a is not zero. The graph has two separate reciprocal branches.": [
  "Bentuk lazim ialah f(x)=1/(ax-b), dengan a bukan sifar. Graf mempunyai dua cabang fungsi salingan yang berasingan.",
  "常见形式为 f(x)=1/(ax-b)，其中 a 不为零。图像具有两条独立的倒数函数分支。"
 ],
 "Vertical asymptote: x=b/a.": [
  "Asimptot mencancang: x=b/a.",
  "竖直渐近线：x=b/a。"
 ],
 "Horizontal asymptote: y=0.": [
  "Asimptot mengufuk: y=0.",
  "水平渐近线：y=0。"
 ],
 "The graph approaches the asymptotes but never touches them.": [
  "Graf menghampiri asimptot tetapi tidak menyentuhnya.",
  "图像趋近渐近线，但不与其相交。"
 ],
 "The denominator cannot be zero, so one x-value is excluded. The basic reciprocal graph also never reaches y=0.": [
  "Penyebut tidak boleh menjadi sifar, maka satu nilai x dikecualikan. Graf salingan asas juga tidak mencapai y=0.",
  "分母不能为零，因此需排除一个 x 值。基本倒数函数的图像也不会达到 y=0。"
 ],
 "Domain: (-infinity,b/a) union (b/a,infinity).": [
  "Domain: (-infinity,b/a) ∪ (b/a,infinity).",
  "定义域：(-infinity,b/a) ∪ (b/a,infinity)。"
 ],
 "Range: (-infinity,0) union (0,infinity).": [
  "Julat: (-infinity,0) ∪ (0,infinity).",
  "值域：(-infinity,0) ∪ (0,infinity)。"
 ],
 "If a<0, the branches are reflected.": [
  "Jika a<0, cabang graf mengalami pantulan.",
  "若 a<0，图像分支发生反射。"
 ],
 "General form: f(x)=sqrt(x-a). The graph starts at (a,0), curves to the right, and gives non-negative y-values.": [
  "Bentuk umum: f(x)=sqrt(x-a). Graf bermula pada (a,0), melengkung ke kanan dan menghasilkan nilai y bukan negatif.",
  "一般形式：f(x)=sqrt(x-a)。图像从 (a,0) 出发，向右延伸，y 值为非负数。"
 ],
 "Domain: [a, infinity).": [
  "Domain: [a, infinity).",
  "定义域：[a, infinity)。"
 ],
 "Range: [0, infinity).": [
  "Julat: [0, infinity).",
  "值域：[0, infinity)。"
 ],
 "The starting point is where the expression under the root becomes zero.": [
  "Titik mula ialah tempat ungkapan di bawah tanda punca menjadi sifar.",
  "起点是被开方表达式等于零的位置。"
 ],
 "A negative sign outside reflects the graph in the x-axis. Replacing x-a with a-x makes the graph face left.": [
  "Tanda negatif di luar menghasilkan pantulan pada paksi-x. Menggantikan x-a dengan a-x menjadikan graf menghala ke kiri.",
  "根号外的负号使图像关于 x 轴反射。将 x-a 替换为 a-x 会使图像朝向左侧。"
 ],
 "y=-sqrt(x-a): Domain [a,infinity), Range (-infinity,0].": [
  "y=-sqrt(x-a): Domain [a,infinity), Julat (-infinity,0].",
  "y=-sqrt(x-a)：定义域 [a,infinity)，值域 (-infinity,0]。"
 ],
 "y=sqrt(a-x): Domain (-infinity,a], Range [0,infinity).": [
  "y=sqrt(a-x): Domain (-infinity,a], Julat [0,infinity).",
  "y=sqrt(a-x)：定义域 (-infinity,a]，值域 [0,infinity)。"
 ],
 "y=-sqrt(a-x): Domain (-infinity,a], Range (-infinity,0].": [
  "y=-sqrt(a-x): Domain (-infinity,a], Julat (-infinity,0].",
  "y=-sqrt(a-x)：定义域 (-infinity,a]，值域 (-infinity,0]。"
 ],
 "Four square-root graph directions": [
  "Empat arah graf punca kuasa dua",
  "平方根函数图像的四种方向"
 ],
 "Basic form: f(x)=e^{x}. The graph is always above the x-axis and passes through (0,1).": [
  "Bentuk asas: f(x)=e^{x}. Graf sentiasa berada di atas paksi-x dan melalui (0,1).",
  "基本形式：f(x)=e^{x}。图像始终位于 x 轴上方，并经过 (0,1)。"
 ],
 "Range: (0, infinity).": [
  "Julat: (0, infinity).",
  "值域：(0, infinity)。"
 ],
 "For f(x)=ae^{b(x-h)}+k, a controls vertical stretch and reflection, b controls growth or decay rate, h shifts horizontally, and k shifts vertically.": [
  "Bagi f(x)=ae^{b(x-h)}+k, a menentukan regangan mencancang dan pantulan, b menentukan kadar pertumbuhan atau susutan, h menentukan anjakan mengufuk dan k menentukan anjakan mencancang.",
  "对于 f(x)=ae^{b(x-h)}+k，a 控制竖直伸缩与反射，b 控制增长或衰减速率，h 控制水平平移，k 控制竖直平移。"
 ],
 "If b>0, the graph shows exponential growth.": [
  "Jika b>0, graf menunjukkan pertumbuhan eksponen.",
  "若 b>0，图像体现指数增长。"
 ],
 "If b<0, the graph shows exponential decay.": [
  "Jika b<0, graf menunjukkan susutan eksponen.",
  "若 b<0，图像体现指数衰减。"
 ],
 "The horizontal asymptote becomes y=k.": [
  "Asimptot mengufuk menjadi y=k.",
  "水平渐近线变为 y=k。"
 ],
 "Basic form: f(x)=ln x. It is defined only when x>0, has vertical asymptote x=0, and passes through (1,0).": [
  "Bentuk asas: f(x)=ln x. Fungsi ini hanya ditakrifkan apabila x>0, mempunyai asimptot mencancang x=0 dan melalui (1,0).",
  "基本形式：f(x)=ln x。仅当 x>0 时有定义，竖直渐近线为 x=0，并经过 (1,0)。"
 ],
 "Domain: (0, infinity).": [
  "Domain: (0, infinity).",
  "定义域：(0, infinity)。"
 ],
 "Vertical asymptote: x=0.": [
  "Asimptot mencancang: x=0.",
  "竖直渐近线：x=0。"
 ],
 "For f(x)=a ln[b(x-h)]+k, a controls vertical stretch and reflection, b affects horizontal compression or reflection, h moves the asymptote, and k shifts vertically.": [
  "Bagi f(x)=a ln[b(x-h)]+k, a menentukan regangan mencancang dan pantulan, b mempengaruhi mampatan mengufuk atau pantulan, h mengalihkan asimptot dan k menentukan anjakan mencancang.",
  "对于 f(x)=a ln[b(x-h)]+k，a 控制竖直伸缩与反射，b 影响水平压缩或反射，h 改变渐近线位置，k 控制竖直平移。"
 ],
 "If b>0, Domain: (h, infinity).": [
  "Jika b>0, Domain: (h, infinity).",
  "若 b>0，定义域：(h, infinity)。"
 ],
 "If b<0, Domain: (-infinity, h).": [
  "Jika b<0, Domain: (-infinity, h).",
  "若 b<0，定义域：(-infinity, h)。"
 ],
 "The vertical asymptote is x=h.": [
  "Asimptot mencancang ialah x=h.",
  "竖直渐近线为 x=h。"
 ],
 "Basic form: y=sin x. The sine graph is a smooth wave that passes through the origin and repeats every 2π.": [
  "Bentuk asas: y=sin x. Graf sinus ialah gelombang licin yang melalui asalan dan berulang setiap 2π.",
  "基本形式：y=sin x。正弦函数图像是一条经过原点、每隔 2π 重复的平滑波形曲线。"
 ],
 "Range: [-1,1].": [
  "Julat: [-1,1].",
  "值域：[-1,1]。"
 ],
 "Period: 2π; x-intercepts: x=nπ.": [
  "Tempoh: 2π; pintasan-x: x=nπ.",
  "周期：2π；x 轴交点的横坐标：x=nπ。"
 ],
 "Parent graph: y=sin x. One complete cycle takes 2π.": [
  "Graf asas: y=sin x. Satu kitaran lengkap mengambil 2π.",
  "基本图像：y=sin x。一个完整周期为 2π。"
 ],
 "Basic form: y=cos x. The cosine graph is also a smooth wave, but it starts at y=1 when x=0.": [
  "Bentuk asas: y=cos x. Graf kosinus juga merupakan gelombang licin, dengan y=1 apabila x=0.",
  "基本形式：y=cos x。余弦函数图像也是平滑波形曲线，且 x=0 时 y=1。"
 ],
 "Period: 2π; y-intercept: 1.": [
  "Tempoh: 2π; pintasan-y: 1.",
  "周期：2π；y 轴截距：1。"
 ],
 "Parent graph: y=cos x. It has the same range and period as sine.": [
  "Graf asas: y=cos x. Julat dan tempohnya sama dengan fungsi sinus.",
  "基本图像：y=cos x。其值域与周期和正弦函数相同。"
 ],
 "Basic form: y=tan x. The tangent graph repeats every π and has vertical asymptotes.": [
  "Bentuk asas: y=tan x. Graf tangen berulang setiap π dan mempunyai asimptot mencancang.",
  "基本形式：y=tan x。正切函数图像每隔 π 重复，并具有竖直渐近线。"
 ],
 "Domain excludes x=π/2+nπ.": [
  "Domain mengecualikan x=π/2+nπ.",
  "定义域排除 x=π/2+nπ。"
 ],
 "Period: π.": [
  "Tempoh: π.",
  "周期：π。"
 ],
 "Parent graph: y=tan x. Each branch lies between two vertical asymptotes.": [
  "Graf asas: y=tan x. Setiap cabang terletak di antara dua asimptot mencancang.",
  "基本图像：y=tan x。每条分支位于两条竖直渐近线之间。"
 ],
 "For y=a sin[b(x-c)]+d or y=a cos[b(x-c)]+d, amplitude is |a| and period is 2π/|b|.": [
  "Bagi y=a sin[b(x-c)]+d atau y=a cos[b(x-c)]+d, amplitud ialah |a| dan tempoh ialah 2π/|b|.",
  "对于 y=a sin[b(x-c)]+d 或 y=a cos[b(x-c)]+d，振幅为 |a|，周期为 2π/|b|。"
 ],
 "a changes amplitude and reflection.": [
  "a mengubah amplitud dan pantulan.",
  "a 改变振幅及反射方向。"
 ],
 "b changes the period.": [
  "b mengubah tempoh.",
  "b 改变周期。"
 ],
 "d moves the midline to y=d.": [
  "d mengalihkan garis tengah ke y=d.",
  "d 将中线平移至 y=d。"
 ],
 "Use amplitude, period and midline to sketch trigonometric transformations.": [
  "Gunakan amplitud, tempoh dan garis tengah untuk melakar transformasi graf trigonometri.",
  "利用振幅、周期及中线绘制三角函数变换后的图像。"
 ],
 "Use the graph adjuster below to compare y=ax+b and y=a(x-b)^{2}+c. Notice slope, reflection and vertex movement.": [
  "Gunakan pelaras graf di bawah untuk membandingkan y=ax+b dan y=a(x-b)^{2}+c. Perhatikan kecerunan, pantulan dan pergerakan bucu.",
  "使用下方的图像调节器比较 y=ax+b 与 y=a(x-b)^{2}+c，观察斜率、反射及顶点的变化。"
 ],
 "a changes steepness and reflection.": [
  "a mengubah kecuraman dan pantulan.",
  "a 改变陡峭程度及反射方向。"
 ],
 "b moves the graph horizontally.": [
  "b mengalihkan graf secara mengufuk.",
  "b 使图像水平平移。"
 ],
 "c or d moves it vertically.": [
  "c atau d mengalihkan graf secara mencancang.",
  "c 或 d 使图像竖直平移。"
 ],
 "The slider graph lets you test graph transformations quickly.": [
  "Graf dengan peluncur membolehkan anda menguji transformasi graf dengan cepat.",
  "借助滑块可以快速探索图像变换。"
 ],
 "Adjust the parent graph to see how vertical shifts move asymptotes and how logarithmic graphs keep x-restrictions.": [
  "Laraskan graf asas untuk melihat cara anjakan mencancang mengubah kedudukan asimptot dan graf logaritma mengekalkan sekatan x.",
  "调节基本图像，观察竖直平移如何改变渐近线位置，以及对数函数图像如何保留对 x 的限制。"
 ],
 "Exponential domain is usually R.": [
  "Domain fungsi eksponen biasanya R.",
  "指数函数的定义域通常为 R。"
 ],
 "Logarithm needs positive input.": [
  "Logaritma memerlukan input positif.",
  "对数函数要求输入为正数。"
 ],
 "Asymptotes guide the sketch.": [
  "Asimptot membantu proses melakar graf.",
  "渐近线为绘制图像提供参考。"
 ],
 "Compare growth and logarithmic restriction in one place.": [
  "Bandingkan pertumbuhan eksponen dan sekatan logaritma di satu tempat.",
  "在同一处比较指数增长与对数函数的限制。"
 ],
 "For y=a sin(bx+c)+d, the slider a changes amplitude, b changes period, c shifts horizontally and d moves the midline.": [
  "Bagi y=a sin(bx+c)+d, peluncur a mengubah amplitud, b mengubah tempoh, c mempengaruhi anjakan mengufuk dan d mengalihkan garis tengah.",
  "对于 y=a sin(bx+c)+d，滑块 a 改变振幅，b 改变周期，c 影响水平平移，d 改变中线位置。"
 ],
 "Amplitude: |a|.": [
  "Amplitud: |a|.",
  "振幅：|a|。"
 ],
 "Period: 2π/|b|.": [
  "Tempoh: 2π/|b|.",
  "周期：2π/|b|。"
 ],
 "Midline: y=d.": [
  "Garis tengah: y=d.",
  "中线：y=d。"
 ],
 "Trig sliders make amplitude and period easier to see.": [
  "Peluncur trigonometri memudahkan pemerhatian amplitud dan tempoh.",
  "三角函数滑块使振幅和周期更直观。"
 ]
};
Object.assign(DICT,{
 "Absolute Value Function":["Fungsi Nilai Mutlak","绝对值函数"],
 "Square Root Function":["Fungsi Punca Kuasa Dua","平方根函数"],
 "Cube Root Function":["Fungsi Punca Kuasa Tiga","立方根函数"],
 "Reciprocal Function":["Fungsi Salingan","倒数函数"],
 "Domain and Range":["Domain dan Julat","定义域与值域"],
 "Graph Adjuster · Trigonometric Functions":["Pelaras Graf · Fungsi Trigonometri","图像调节器 · 三角函数"],
 "← Back":["← Kembali","← 返回"], "Skip tour":["Langkau panduan","跳过指南"], "Close tour":["Tutup panduan","关闭指南"],
 "Press Enter to continue":["Tekan Enter untuk meneruskan","按 Enter 继续"], "Press Enter to finish":["Tekan Enter untuk selesai","按 Enter 完成"]
});
const KEY='ifunc_website_language';
const langs=['en','ms','zh'];
const norm=s=>String(s).trim();
const valid=v=>langs.includes(v)?v:'en';
function read(){try{return valid(localStorage.getItem(KEY));}catch{return 'en';}}
let lang=read();
const aiPage=!!document.getElementById('chatInput') && !document.getElementById('fj-settings-panel');
const rawTexts=new WeakMap(), rawAttrs=new WeakMap();
function tr(s){if(typeof s!=='string'||lang==='en')return s;const key=norm(s);let a=DICT[key];if(a)return s.replace(key,a[lang==='ms'?0:1]);
 const option=key.match(/^([^:]+): (y = .+)$/);if(option&&DICT[option[1]])return tr(option[1])+': '+option[2];
 const numbered=key.match(/^(\d+\. )(.*)$/);if(numbered&&DICT[numbered[2]])return numbered[1]+tr(numbered[2]);
 const pg=key.match(/^(.+) \/ Page (\d+)$/);if(pg)return tr(pg[1])+' / '+(lang==='ms'?'Halaman '+pg[2]:'第 '+pg[2]+' 页');
 const ch=key.match(/^(.+) Challenge$/);if(ch&&DICT[ch[1]])return lang==='ms'?'Cabaran '+tr(ch[1]):tr(ch[1])+'挑战';
 return s;
}
const attrs=['title','aria-label','placeholder','alt'];
const excluded='script,style,textarea,code,pre,.katex,[contenteditable],#ifu-language-buttons,#ifu-tour,#ifu-tour-replay';
function allowed(el){if(!el||el.closest(excluded))return false;if(el.closest('#chatLog'))return aiPage&&!!el.closest('button,a[download]');return true;}
function applyText(n){const el=n.parentElement;if(!allowed(el))return;const current=n.nodeValue;let r=rawTexts.get(n);if(!r||current!==r.last)r={original:current,last:current};const next=tr(r.original);r.last=next;rawTexts.set(n,r);if(next!==current)n.nodeValue=next;}
function applyAttrs(el){if(!allowed(el))return;let records=rawAttrs.get(el)||{};for(const a of attrs){if(!el.hasAttribute(a))continue;const current=el.getAttribute(a);let r=records[a];if(!r||current!==r.last)r={original:current,last:current};const next=tr(r.original);r.last=next;records[a]=r;if(next!==current)el.setAttribute(a,next);}rawAttrs.set(el,records);}
function scan(root){if(!root)return;if(root.nodeType===3){applyText(root);return;}if(root.nodeType!==1&&root.nodeType!==9)return;if(root.nodeType===1&&!allowed(root))return;if(root.nodeType===1)applyAttrs(root);const walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){if(n.nodeType===3)applyText(n);else applyAttrs(n);}}
// Main page only: translate original data before formatting mathematics. Never mutate chapters, state or quiz answer keys.
let originalFormatter=null;
if(!aiPage&&typeof window.formatMathHTML==='function'){
 originalFormatter=window.formatMathHTML;
 window.formatMathHTML=function(value){return originalFormatter.call(this,tr(value));};
}
function refreshLessons(){if(aiPage||!originalFormatter)return;try{if(typeof chapters==='undefined'||typeof state==='undefined')return;const put=(id,value)=>{const el=document.getElementById(id);if(el)el.innerHTML=originalFormatter(tr(value));};const c=chapters[state.chapter];if(!c)return;put('chapterTitle',c.title);put('chapterIntro',c.intro);document.querySelectorAll('#topicGrid .topic-card').forEach((card,i)=>{const t=c.topics[i];if(!t)return;const h=card.querySelector('.topic-body h3'),p=card.querySelector('.topic-body p');if(h)h.innerHTML=(i+1)+'. '+originalFormatter(tr(t.title));if(p)p.innerHTML=originalFormatter(tr(t.summary));});if(state.topic){const slide=state.topic.slides[state.slide];if(slide){put('lessonCrumb',c.title+' / Page '+(state.slide+1));put('lessonTitle',state.topic.title);put('slideTitle',slide.title);put('slideText',slide.text);put('visualCaption',slide.caption);const keys=document.getElementById('keyList'), chips=document.getElementById('mathChips');if(keys)keys.innerHTML=slide.keys.map(k=>'<li>'+originalFormatter(tr(k))+'</li>').join('');if(chips)chips.innerHTML=slide.chips.map(k=>'<span class="math-chip">'+originalFormatter(tr(k))+'</span>').join('');}if(state.game?.active)put('gameTitle',state.topic.title+' Challenge');}}catch(e){console.warn('I-FUNC lesson localisation:',e.message);}}
// Multilingual read-aloud: website lessons follow Settings; AI follows its reply.
let lastSpeechLanguage='en';
function detectSpeechLanguage(text,previous='en'){
 const s=String(text).replace(/\[\[.*?\]\]/g,' ').replace(/\\[a-zA-Z]+/g,' ');
 const han=(s.match(/\p{Script=Han}/gu)||[]).length;
 if(han>=2)return 'zh';
 const words=s.toLowerCase().match(/[a-z]+/g)||[];
 const malay=new Set('ialah adalah yang dan dengan untuk dalam daripada kepada jika maka graf fungsi julat nombor nyata bucu paksi persamaan menentukan tentukan terangkan nilai semua punca kuasa boleh anda tidak ialah kerana bagi apabila bagaimana bagaimanakah ini itu juga seperti setiap satu dua tiga sama sebagai suatu terima kasih selamat perlu pengiraan contoh'.split(' '));
 const english=new Set('the is are a an of and to for in with from as when if then this that it you your can could how what why which explain function graph range numbers real vertex axis equation value find given all not because example thank hello hi'.split(' '));
 let ms=0,en=0;for(const w of words){if(malay.has(w))ms++;if(english.has(w))en++;}
 if(ms>=2&&ms>en)return 'ms';if(en>=2&&en>=ms)return 'en';
 if(han===1)return 'zh';if(ms>en)return 'ms';if(en>ms)return 'en';
 return valid(previous);
}
function localiseSpeechSymbols(text,language){
 const symbols=['∞','π','θ','²','³','ˣ','√','≥','≤','≠','±','×','÷','∕','∪','∩'];
 const names={en:['infinity','pi','theta','squared','cubed','to the power of x','square root of','greater than or equal to','less than or equal to','not equal to','plus or minus','times','divided by','over','union','intersection'],ms:['infiniti','pi','teta','kuasa dua','kuasa tiga','kuasa x','punca kuasa dua bagi','lebih besar daripada atau sama dengan','lebih kecil daripada atau sama dengan','tidak sama dengan','tambah atau tolak','darab','bahagi','per','kesatuan','persilangan'],zh:['无穷大','圆周率','西塔','的平方','的立方','的 x 次方','平方根','大于或等于','小于或等于','不等于','正负','乘以','除以','除以','并集','交集']};
 const map=names[valid(language)];let s=String(text);symbols.forEach((symbol,i)=>{s=s.split(symbol).join(' '+map[i]+' ');});return s.replace(/\s+/g,' ').trim();
}
function applySpeechVoice(u,mode='ai'){
 const target=mode==='website'?lang:detectSpeechLanguage(u.text,lastSpeechLanguage);
 if(mode==='ai')lastSpeechLanguage=target;
 const locale={en:'en-GB',ms:'ms-MY',zh:'zh-CN'}[target];
 u.lang=locale;u.text=localiseSpeechSymbols(u.text,target);
 const voices=window.speechSynthesis?.getVoices()||[];
 const matches=voices.filter(v=>v.lang.toLowerCase().split(/[-_]/)[0]===target);
 const female=/sonia|libby|maisie|hazel|susan|serena|zira|jenny|aria|samantha|natasha|female|xiaoxiao|xiaoyi|huihui|yating|yasmin|yasmine/i;
 const exact=matches.filter(v=>v.lang.toLowerCase().replace(/_/g,'-')===locale.toLowerCase());
 const voice=exact.find(v=>female.test(v.name))||exact[0]||matches.find(v=>female.test(v.name))||matches[0];
 if(voice){u.voice=voice;u.lang=voice.lang;}
 return target;
}
// Use translated slide content for the main-page read-aloud setting.
if(!aiPage&&typeof window.speakCurrentSlide==='function'){
 const originalSpeak=window.speakCurrentSlide;
 window.speakCurrentSlide=function(){if(lang==='en')return originalSpeak.call(this);try{
  if(!state.topic||state.chapter==='desmos'||!('speechSynthesis' in window))return;
  try{if(localStorage.getItem('fj_tts')==='0')return;}catch{}
  const slide=state.topic.slides[state.slide];const text=[slide.title,slide.text,...slide.keys].map(tr).join('. ');
  const box=document.createElement('div');if(originalFormatter)box.innerHTML=originalFormatter(text);else box.textContent=text;
  const u=new SpeechSynthesisUtterance(box.textContent);applySpeechVoice(u,'website');
  u.rate=.9;u.pitch=1.06;u.volume=1;speechSynthesis.cancel();speechSynthesis.speak(u);
 }catch(e){console.warn('I-FUNC speech:',e.message);}};
}
function syncFrame(){const frame=document.getElementById('ai-popup-iframe');if(frame?.contentWindow)try{frame.contentWindow.postMessage({type:'ifunc-language',lang},location.origin);}catch{}}
function updateButtons(){document.querySelectorAll('#ifu-language-buttons button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));}
function setLanguage(next,{persist=true}={}){lang=valid(next);if(persist)try{localStorage.setItem(KEY,lang);}catch{}document.documentElement.lang=lang==='en'?'en-GB':lang==='ms'?'ms-MY':'zh-Hans';if(!aiPage)try{if(typeof stopLessonSpeech==='function')stopLessonSpeech();}catch{}refreshLessons();scan(document.body);updateButtons();if(!aiPage)syncFrame();document.dispatchEvent(new CustomEvent('ifunc-language-change',{detail:{lang}}));}
function setup(){const panel=document.getElementById('fj-settings-panel');if(panel&&!document.getElementById('ifu-language-buttons')){const s=document.createElement('div');s.className='fj-section';s.innerHTML='<div class="fj-row-head"><span aria-hidden="true">🌐</span><span class="fj-label">Language</span></div><div id="ifu-language-buttons" role="group" aria-label="Language"><button type="button" data-lang="en">English</button><button type="button" data-lang="ms">Bahasa Melayu</button><button type="button" data-lang="zh">简体中文</button></div>';panel.appendChild(s);const css=document.createElement('style');css.textContent='#fj-settings-panel{max-height:calc(100dvh - 110px);overflow-y:auto}#ifu-language-buttons{display:grid;gap:7px}#ifu-language-buttons button{font:700 .88rem/1.3 system-ui,sans-serif;text-align:left;white-space:normal;padding:9px 12px;border:1px solid #b7d3db;border-radius:10px;color:#123852;background:#f5fafb;cursor:pointer}#ifu-language-buttons button[aria-pressed=true]{background:#dff4f2;border:2px solid #078a95;color:#0b5260}#ifu-language-buttons button:focus-visible{outline:3px solid #0d72ff;outline-offset:2px}html[lang=zh-Hans] #fj-settings-panel{font-family:"Microsoft YaHei","Noto Sans SC",sans-serif}';document.head.appendChild(css);s.addEventListener('click',e=>{const b=e.target.closest('button[data-lang]');if(b)setLanguage(b.dataset.lang);});}
 const frame=document.getElementById('ai-popup-iframe');if(frame)frame.addEventListener('load',syncFrame);
 setLanguage(lang,{persist:false});
 const observer=new MutationObserver(records=>{for(const r of records){if(r.type==='characterData')applyText(r.target);else if(r.type==='attributes')applyAttrs(r.target);else for(const n of r.addedNodes)scan(n);}});observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});
 window.addEventListener('storage',e=>{if(e.key===KEY)setLanguage(valid(e.newValue),{persist:false});});
 if(aiPage)window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===parent&&e.data?.type==='ifunc-language'&&langs.includes(e.data.lang))setLanguage(e.data.lang,{persist:false});});
}
window.IFUNC_I18N={t:tr,getLanguage:()=>lang,setLanguage,applySpeechVoice};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
