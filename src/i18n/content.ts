export type Language = 'en' | 'zh'
export type PageKey = 'home' | 'product' | 'useCases' | 'docs' | 'about' | 'notFound'
export type CadModelKind = 'bracket' | 'enclosure' | 'jig'

export interface CadDatum {
  label: string
  value: string
}

export interface CadExample {
  id: string
  index: string
  title: string
  prompt: string
  envelope: string
  model: CadModelKind
  parameters: readonly CadDatum[]
  constraints: number
  validation: {
    title: string
    details: readonly string[]
  }
  operations: readonly string[]
  exports: readonly string[]
}

interface HeroCopy {
  label: string
  title: string
  support: string
  primary: string
  secondary?: string
}

interface ListItem {
  title: string
  description: string
}

interface AssemblyCopy {
  name: string
  title: string
  description: string
  note: string
  steps: readonly [ListItem, ListItem, ListItem, ListItem]
}

interface SiteCopy {
  meta: Record<PageKey, string>
  a11y: {
    skip: string
    home: string
    primaryNav: string
    mobileNav: string
    footerNav: string
    openNav: string
    closeNav: string
    language: string
    selectedExample: string
  }
  nav: {
    home: string
    product: string
    useCases: string
    docs: string
    about: string
  }
  actions: {
    workspace: string
    viewProduct: string
    viewUseCases: string
    readDocs: string
    backHome: string
    backToTop: string
  }
  footer: {
    note: string
  }
  home: {
    hero: {
      lines: readonly [string, string, string]
      support: string
      action: string
      play: string
      filmTitle: string
      openVideo: string
      chaptersLabel: string
      chapters: readonly [string, string, string]
    }
    plate: {
      contents: string
      nav: string
      title: string
      requestLabel: string
      request: string
      checkLabel: string
      checks: readonly ListItem[]
      alt: string
      caption: string
      watch: string
    }
    gallery: {
      title: string
      choose: string
      play: string
      inspect: string
      bearing: AssemblyCopy
      coupling: AssemblyCopy
    }
    workflow: {
      title: string
      desktop: ListItem & { alt: string; enlarge: string }
    }
    closing: {
      label: string
      title: string
      secondary: string
    }
  }
  product: {
    hero: HeroCopy
    video: {
      label: string
      title: string
      ariaLabel: string
      fallback: string
    }
    demo: {
      label: string
      title: string
      toolbar: string
      synchronized: string
      requests: string
      requestsLabel: string
      prompt: string
      activeModel: string
      envelope: string
      viewportMode: string
      parameters: string
      constraintState: string
      fullyConstrained: string
      validation: string
      operationHistory: string
      exportManifest: string
      loaded: string
    }
    evidence: {
      label: string
      title: string
      action: string
      items: readonly {
        title: string
        label: string
        description: string
        rows: readonly string[]
      }[]
    }
  }
  useCases: {
    hero: HeroCopy
    label: string
    title: string
    support: string
    items: readonly ListItem[]
  }
  docs: {
    hero: HeroCopy
    label: string
    title: string
    files: { title: string; intro: string; items: readonly ListItem[] }
    steps: readonly ListItem[]
    disclosure: string
  }
  about: {
    hero: HeroCopy
    label: string
    title: string
    principles: readonly ListItem[]
    disclosure: string
  }
  notFound: {
    label: string
    title: string
    support: string
  }
  cadExamples: readonly CadExample[]
}

const english: SiteCopy = {
  meta: {
    home: 'WordsWave — Natural-language CAD workspace',
    product: 'Product — WordsWave',
    useCases: 'Use cases — WordsWave',
    docs: 'Docs — WordsWave',
    about: 'About — WordsWave',
    notFound: 'Page not found — WordsWave',
  },
  a11y: {
    skip: 'Skip to main content',
    home: 'WordsWave home',
    primaryNav: 'Primary navigation',
    mobileNav: 'Mobile navigation',
    footerNav: 'Footer navigation',
    openNav: 'Open navigation',
    closeNav: 'Close navigation',
    language: 'Language',
    selectedExample: 'Selected example',
  },
  nav: {
    home: 'Home',
    product: 'Product',
    useCases: 'Use cases',
    docs: 'Docs',
    about: 'About',
  },
  actions: {
    workspace: 'Open workspace',
    viewProduct: 'Explore product',
    viewUseCases: 'View use cases',
    readDocs: 'Read docs',
    backHome: 'Back home',
    backToTop: 'Back to top',
  },
  footer: {
    note: 'The interactive model on this website is an illustrative preview of the WordsWave workspace.',
  },
  home: {
    hero: {
      lines: ['Describe the part', 'Create the model', 'Review the result'],
      support: 'Open a bearing housing in WordsWave. Rotate the saved model, cut through the flange, then look straight down the stepped bore.',
      action: 'Explore exploded assemblies',
      play: 'Play recording',
      filmTitle: 'Bearing housing in the WordsWave workspace',
      openVideo: 'Open the recording',
      chaptersLabel: 'Play from a chapter',
      chapters: ['Rotate the housing', 'Cut a section', 'Look down the bore'],
    },
    plate: {
      contents: 'On this page', nav: 'Motor mount example',
      title: 'A motor mount, from request to drawing',
      requestLabel: 'Example request',
      request: 'Make a 120 × 80 mm motor mounting plate from 2 mm 5052 aluminum. Round the corners to R5. Add a 35 mm through hole at the center and four mounting holes for M5 screws on a centered 90 × 50 mm pattern.',
      checkLabel: 'What to check in the model',
      checks: [
        { title: 'Hole spacing', description: 'Measure between hole centers. With the pattern centered, each mounting hole sits 15 mm from the two nearest edges.' },
        { title: 'Screw fit', description: 'M5 identifies the screw size. Specify whether the plate needs tapped or clearance holes before settling on the hole diameter.' },
        { title: 'Plate thickness', description: 'The top view shows hole positions. Turn the plate on edge or inspect its thickness parameter to check the 2 mm stock.' },
      ],
      alt: 'Oblique CAD view of the motor mount with four corner holes and a larger central opening.',
      caption: 'The plate in the recorded AutoCAD session. The four mounting holes surround the central opening.',
      watch: 'Watch the motor mount being made',
    },
    gallery: {
      title: 'Exploded assemblies',
      choose: 'Choose an assembly',
      play: 'Play teardown',
      inspect: 'Inspect an assembly step',
      bearing: {
        name: 'Bearing housing',
        title: 'Under the end cover',
        description: 'The end cover holds the bearing in a recess in the housing. All three parts share the shaft axis.',
        note: 'Assembly animation · 92 × 70 mm mounting flange',
        steps: [
          { title: 'Assembled', description: 'The central opening leaves a clear path for the shaft.' },
          { title: 'Withdraw the screws', description: 'Four socket screws secure the cover to the housing.' },
          { title: 'Lift the cover', description: 'The bearing shield and steel rings come into view.' },
          { title: 'Lift out the bearing', description: 'The empty recess reveals the shoulder that locates the bearing.' },
        ],
      },
      coupling: {
        name: 'Jaw coupling',
        title: 'Between the two hubs',
        description: 'The jaws of one hub press against an elastic insert. The insert transfers torque to the jaws of the other hub.',
        note: 'Assembly animation · two keyed hubs and a six-lobe insert',
        steps: [
          { title: 'Assembled', description: 'The orange insert sits between alternating metal jaws.' },
          { title: 'Slide off the blue hub', description: 'Its three jaws withdraw along the shaft axis.' },
          { title: 'Separate the silver hub', description: 'The second set of jaws clears the insert.' },
          { title: 'Inspect the insert', description: 'Turn the insert to see the lobes that cushion the two halves.' },
        ],
      },
    },
    workflow: {
      title: 'Inside a bearing housing',
      desktop: {
        title: 'Section through the seat',
        description: 'The cutaway exposes the shoulder between the wider bearing seat and the smaller bore.',
        alt: 'WordsWave desktop section view showing the shoulder inside the bearing housing and its flange mounting holes.',
        enlarge: 'Open the full-size desktop section view',
      },
    },
    closing: {
      label: 'Start with a specific engineering request',
      title: 'Create the model, review the output, and continue editing.',
      secondary: 'Explore product capabilities',
    },
  },
  product: {
    hero: {
      label: 'Product',
      title: 'Create, edit, and review CAD in one workspace.',
      support:
        'Use natural language to generate or modify a design, inspect the result, adjust parameters, run available checks, and download files.',
      primary: 'Open workspace',
      secondary: 'View use cases',
    },
    video: {
      label: 'Product demo',
      title: 'See the workspace in use.',
      ariaLabel: 'WordsWave product demo',
      fallback: 'Your browser cannot play this product demo.',
    },
    demo: {
      label: 'Interactive preview',
      title: 'Inspect a complete sample result.',
      toolbar: 'WordsWave / Interactive preview',
      synchronized: 'Sample model loaded',
      requests: 'Example requests',
      requestsLabel: 'Example engineering requests',
      prompt: 'Engineering request',
      activeModel: 'Sample model',
      envelope: 'Overall size',
      viewportMode: 'Isometric / constraints shown',
      parameters: 'Parameters',
      constraintState: 'Constraint state',
      fullyConstrained: 'Fully constrained',
      validation: 'Engineering checks',
      operationHistory: 'Operation history',
      exportManifest: 'Export formats',
      loaded: 'loaded',
    },
    evidence: {
      label: 'Model review',
      title: 'Review the model information before download.',
      action: 'View use cases',
      items: [
        {
          title: 'Model parameters',
          label: 'Named values',
          description: 'Review named dimensions, material, clearances, and feature values.',
          rows: ['Named dimensions', 'Units', 'Revision values'],
        },
        {
          title: 'Geometry checks',
          label: 'Model checks',
          description: 'Review solid integrity, constraint state, and available interference results.',
          rows: ['Watertight solid', 'Constraint state', 'Interference results'],
        },
        {
          title: 'Manufacturing checks',
          label: 'Available checks',
          description: 'Review available wall thickness, draft, and tool-access results.',
          rows: ['Minimum wall', 'Draft direction', 'Tool access'],
        },
        {
          title: 'Operation history',
          label: 'Build sequence',
          description: 'Follow the ordered steps used to create the model.',
          rows: ['Sketch', 'Feature sequence', 'Change history'],
        },
        {
          title: 'Export formats',
          label: 'Available files',
          description: 'Review the geometry and supporting files available for download.',
          rows: ['STEP / STL', 'SVG / DXF', 'Model information'],
        },
      ],
    },
  },
  useCases: {
    hero: {
      label: 'Use cases',
      title: 'CAD workflows for common mechanical design tasks.',
      support: 'Create editable designs for brackets, fixtures, enclosures, and prototype mechanisms.',
      primary: 'Explore product',
      secondary: 'Read docs',
    },
    label: 'Applications',
    title: 'Common engineering use cases.',
    support: 'Start with an engineering request, then review the resulting model and available checks.',
    items: [
      {
        title: 'Brackets + mounts',
        description: 'Start with the mounting face. Give the plate thickness and hole pattern, then say which side must sit flush so ribs and fillets stay clear.',
      },
      {
        title: 'Jigs + fixtures',
        description: 'Identify the face the workpiece rests on and the pins that locate it. Check how the part enters the fixture and where the clamp and tool need space.',
      },
      {
        title: 'Product enclosures',
        description: 'Locate the circuit board, fixing holes and connectors before setting wall thickness. Section the closed case to check the tallest component against the lid.',
      },
      {
        title: 'Prototype mechanisms',
        description: 'Begin with two mating parts and define their axis or direction of travel. Change one dimension and check the clearance along that path.',
      },
    ],
  },
  docs: {
    hero: {
      label: 'Docs',
      title: 'Understand the core CAD workflow.',
      support: 'Try a thickness change on a motor mount, compare it with the previous revision, then choose a file for the next person.',
      primary: 'Explore product',
    },
    label: 'Core workflow',
    title: 'Change the plate thickness and preserve the hole pattern.',
    files: {
      title: 'Choosing a file format',
      intro: 'Open the file list for the revision you reviewed. The formats available depend on what the task produced.',
      items: [
        { title: 'STEP', description: 'For exchanging solid geometry with another CAD tool. After import, check the units and measure a known feature. The original feature history may not carry across.' },
        { title: 'STL', description: 'For a slicer or mesh viewer. Check the units and overall dimensions before slicing, especially if the receiving software asks you to choose a unit.' },
        { title: 'DXF', description: 'For a 2D outline or hole pattern when the task includes a drawing. Check one known distance and make sure the view contains the contours you need.' },
      ],
    },
    steps: [
      {
        title: 'Describe',
        description: 'Specify the plate outline, thickness and hole spacing. State that the 90 mm horizontal dimension runs between hole centers and that the pattern is centered.',
      },
      {
        title: 'Review',
        description: 'Request a single edit: increase the thickness from 2 to 3 mm and keep the outline and hole positions unchanged.',
      },
      {
        title: 'Verify',
        description: 'Check thickness from the side, then compare hole size and spacing from above before committing the revision.',
      },
      {
        title: 'Export',
        description: 'Identify the revision, units, material and change when handing off the file. Choose STEP if the recipient needs a solid and the task produced one.',
      },
    ],
    disclosure: 'Follow a single change from the initial dimensions to the revision you hand over.',
  },
  about: {
    hero: {
      label: 'About',
      title: 'An AI engineering workspace for CAD creation and review.',
      support: 'WordsWave connects natural-language engineering requests with editable CAD models, engineering checks, history, and file export.',
      primary: 'Explore product',
    },
    label: 'Product approach',
    title: 'Designed for practical engineering work.',
    principles: [
      {
        title: 'Editable models',
        description: 'Generated designs remain available for parameter and feature changes.',
      },
      {
        title: 'Reviewable results',
        description: 'Model parameters, operation history, and available checks are presented for review.',
      },
      {
        title: 'Clear workflow',
        description: 'The engineering request, model review, and available exports are handled in one workspace.',
      },
    ],
    disclosure: 'This website presents the current WordsWave product direction and workflow.',
  },
  notFound: {
    label: '404',
    title: 'Page not found.',
    support: 'The page may have moved or the address may be incorrect.',
  },
  cadExamples: [
    {
      id: 'mounting-bracket',
      index: '01',
      title: 'Mounting bracket',
      prompt:
        'Create a 120 × 80 mm mounting bracket with a 36 mm rise, four M8 clearance holes, and 4 mm edge fillets.',
      envelope: '120 × 80 × 36 mm',
      model: 'bracket',
      parameters: [
        { label: 'Plate', value: '6.0 mm' },
        { label: 'Holes', value: 'Ø 8.5 mm' },
        { label: 'Fillet', value: 'R 4.0 mm' },
        { label: 'Material', value: '6061-T6' },
      ],
      constraints: 8,
      validation: {
        title: 'Ready for review',
        details: ['Watertight solid', 'Minimum wall 6.0 mm', 'Hole spacing verified'],
      },
      operations: ['Sketch', 'Extrude', 'Hole ×4', 'Fillet'],
      exports: ['STEP', 'STL', 'SVG'],
    },
    {
      id: 'electronics-enclosure',
      index: '02',
      title: 'Electronics enclosure',
      prompt:
        'Build a 160 × 96 × 42 mm electronics enclosure with a removable lid, PCB bosses, side vents, and 0.3 mm assembly clearance.',
      envelope: '160 × 96 × 42 mm',
      model: 'enclosure',
      parameters: [
        { label: 'Wall', value: '2.4 mm' },
        { label: 'Clearance', value: '0.3 mm' },
        { label: 'Corner', value: 'R 8.0 mm' },
        { label: 'Draft', value: '1.5°' },
      ],
      constraints: 14,
      validation: {
        title: 'Assembly checks complete',
        details: ['Lid clearance checked', 'Draft check passed', 'Boss spacing constrained'],
      },
      operations: ['Shell', 'Bosses ×4', 'Vent array', 'Lid split'],
      exports: ['STEP', 'STL', 'DXF'],
    },
    {
      id: 'alignment-jig',
      index: '03',
      title: 'Alignment jig',
      prompt:
        'Design a 210 × 70 mm alignment jig with two 6 mm datum pins, a 3 mm locating pocket, and engraved setup labels.',
      envelope: '210 × 70 × 24 mm',
      model: 'jig',
      parameters: [
        { label: 'Datums', value: '96 mm' },
        { label: 'Pins', value: 'Ø 6.0 mm' },
        { label: 'Pocket', value: '3.0 mm' },
        { label: 'Label depth', value: '0.4 mm' },
      ],
      constraints: 11,
      validation: {
        title: 'Fixture checks complete',
        details: ['Datum alignment checked', 'Tool access clear', 'Engraving depth valid'],
      },
      operations: ['Base', 'Pockets ×2', 'Datum pins', 'Labels'],
      exports: ['STEP', 'STL', 'PDF'],
    },
  ],
}

const chinese: SiteCopy = {
  meta: {
    home: 'WordsWave — 自然语言 CAD 工作区',
    product: '产品 — WordsWave',
    useCases: '应用场景 — WordsWave',
    docs: '文档 — WordsWave',
    about: '关于 — WordsWave',
    notFound: '页面未找到 — WordsWave',
  },
  a11y: {
    skip: '跳到主要内容',
    home: 'WordsWave 首页',
    primaryNav: '主导航',
    mobileNav: '移动端导航',
    footerNav: '页脚导航',
    openNav: '打开导航',
    closeNav: '关闭导航',
    language: '语言',
    selectedExample: '已选示例',
  },
  nav: {
    home: '首页',
    product: '产品',
    useCases: '应用场景',
    docs: '文档',
    about: '关于',
  },
  actions: {
    workspace: '打开工作区',
    viewProduct: '查看产品',
    viewUseCases: '查看应用场景',
    readDocs: '阅读文档',
    backHome: '返回首页',
    backToTop: '返回顶部',
  },
  footer: {
    note: '产品页里的交互模型供试阅，首页另有实际操作录屏。',
  },
  home: {
    hero: {
      lines: ['写下设计要求', '生成零件模型', '逐项核对尺寸'],
      support: '用文字交代零件的尺寸和做法，在浏览器里检查模型。这段实录里，工程师转动轴承座、剖开法兰，再从上方看孔内的台阶。',
      action: '查看零件拆解',
      play: '播放实录',
      filmTitle: 'WordsWave 工作区实录 · 法兰轴承座',
      openVideo: '打开实机录屏',
      chaptersLabel: '选择录屏播放起点',
      chapters: ['旋转轴承座', '打开剖切', '切到俯视'],
    },
    plate: {
      contents: '首页目录', nav: '安装板实例',
      title: '一块电机安装板，该怎么描述？',
      requestLabel: '需求可以这样写',
      request: '做一块电机安装板，用 2 毫米厚的 5052 铝板。板长 120 毫米、宽 80 毫米，四角做成半径 5 毫米的圆角。正中开一个直径 35 毫米的通孔。四个 M5 螺钉安装孔按矩形居中排列，横向孔距 90 毫米，纵向孔距 50 毫米。',
      checkLabel: '模型出来后，核对三处',
      checks: [
        { title: '孔距', description: '孔距从孔中心量。按这组尺寸，四个安装孔的中心到相邻两条板边都应是 15 毫米。' },
        { title: '孔径', description: 'M5 是螺钉规格。螺钉要穿过铝板，还是要拧进铝板？先定连接方式，再定孔径。' },
        { title: '板厚', description: '俯视图能看清孔位。要核对板厚，还得转到侧面量一量，或查看厚度参数是否为 2 毫米。' },
      ],
      alt: 'AutoCAD 中的电机安装板，中央是大通孔，四角各有一个安装孔。',
      caption: '录屏中的安装板。斜着看，中心孔、四个安装孔和板边都看得清。',
      watch: '看这块板的建模实录',
    },
    gallery: {
      title: '拆开看看，零件怎样配合',
      choose: '选择装配件',
      play: '播放拆解',
      inspect: '查看拆解步骤',
      bearing: {
        name: '法兰轴承座',
        title: '端盖下面有什么？',
        description: '端盖将轴承固定在座孔内。沿轴线依次移开紧固件、端盖和轴承，就能看清轴承怎样落在台肩上。',
        note: '装配拆解动画 · 安装底板 92 × 70 mm',
        steps: [
          { title: '装配状态', description: '端盖中央留有开口，供轴穿过。' },
          { title: '取出螺钉', description: '四颗内六角螺钉把端盖固定在轴承座上。' },
          { title: '提起端盖', description: '端盖移开后，可以看到轴承的防尘盖和内外圈。' },
          { title: '取出轴承', description: '轴承离开座孔，露出定位用的台肩。' },
        ],
      },
      coupling: {
        name: '梅花联轴器',
        title: '两个轮毂如何传递扭矩？',
        description: '一个轮毂的凸爪挤压中间的弹性体，再由弹性体推动另一个轮毂。拆开后，两侧凸爪交错的位置一目了然。',
        note: '装配拆解动画 · 两个带键槽轮毂与一个六瓣弹性体',
        steps: [
          { title: '装配状态', description: '橙色弹性体填在交错的金属凸爪之间。' },
          { title: '移开蓝色轮毂', description: '三只凸爪沿轴线退出。' },
          { title: '分离银色轮毂', description: '另一侧的凸爪也与弹性体脱开。' },
          { title: '转动弹性体', description: '单独查看六个弹性瓣，它们在两侧凸爪之间起缓冲作用。' },
        ],
      },
    },
    workflow: {
      title: '剖开一个法兰轴承座',
      desktop: {
        title: '从剖面看座孔',
        description: '剖切后，大座孔和小通孔之间的台肩露了出来，能看清支承轴承的位置。',
        alt: 'WordsWave 桌面剖切视图显示轴承座内部台肩、中心通孔和法兰安装孔。',
        enlarge: '查看桌面剖切大图',
      },
    },
    closing: {
      label: '从具体工程需求开始',
      title: '把手头的零件画出来',
      secondary: '看建模示例',
    },
  },
  product: {
    hero: {
      label: '产品',
      title: '用文字建模，在图上核对尺寸',
      support: '先看安装板的建模实录，再试着切换下面三个零件，看看尺寸、建模步骤和导出文件分别在哪儿。',
      primary: '打开工作区',
      secondary: '查看应用场景',
    },
    video: {
      label: '产品演示',
      title: '电机安装板是怎么画出来的？',
      ariaLabel: 'WordsWave 产品演示',
      fallback: '当前浏览器无法播放此产品演示。',
    },
    demo: {
      label: '交互预览',
      title: '选一个零件，看看它的尺寸和做法',
      toolbar: 'WordsWave / 交互预览',
      synchronized: '示例模型已加载',
      requests: '示例需求',
      requestsLabel: '工程需求示例',
      prompt: '工程需求',
      activeModel: '示例模型',
      envelope: '外形尺寸',
      viewportMode: '等轴测 / 显示约束',
      parameters: '参数',
      constraintState: '约束状态',
      fullyConstrained: '完全约束',
      validation: '工程检查',
      operationHistory: '操作历史',
      exportManifest: '导出格式',
      loaded: '已加载',
    },
    evidence: {
      label: '模型检查',
      title: '交给下一位同事前，查些什么？',
      action: '查看应用场景',
      items: [
        {
          title: '模型参数',
          label: '尺寸名称和数值',
          description: '按名称找到孔径、板厚或间隙。改过尺寸，再核对数值和单位。',
          rows: ['尺寸名称', '单位', '修改后的数值'],
        },
        {
          title: '几何检查',
          label: '模型检查',
          description: '看实体是否封闭、草图是否还留有自由度。有干涉检查结果时，再看零件是否相碰。',
          rows: ['封闭实体', '约束状态', '干涉结果'],
        },
        {
          title: '制造检查',
          label: '可用检查',
          description: '按加工方法看报告。薄壁件留意最薄处，注塑件留意拔模方向，切削件留意刀具能否伸进去。',
          rows: ['最小壁厚', '拔模方向', '刀具空间'],
        },
        {
          title: '操作历史',
          label: '构建顺序',
          description: '顺着草图、拉伸、开孔往回看，找到要改的那一步。',
          rows: ['草图', '特征顺序', '变更历史'],
        },
        {
          title: '导出格式',
          label: '可用文件',
          description: '接着改实体可用 STEP，准备切片可用 STL。下载前先核对版本。',
          rows: ['STEP / STL', 'SVG / DXF', '模型信息'],
        },
      ],
    },
  },
  useCases: {
    hero: {
      label: '应用场景',
      title: '支架、夹具和外壳，各该盯住哪些尺寸？',
      support: '装支架要对孔，做夹具要定基准，画外壳要给电路板留位置。零件用途不同，第一句话要交代的事也不同。',
      primary: '查看产品',
      secondary: '阅读文档',
    },
    label: '应用',
    title: '按零件用途写需求',
    support: '把装配时最怕出错的地方先写下来。模型画好后，就从这些地方查起。',
    items: [
      {
        title: '支架与安装件',
        description: '先说明支架贴在哪个面上，再给板厚、安装孔径和中心距。若一侧要贴平，写明圆角和加强筋可以放在哪一侧。',
      },
      {
        title: '工装与夹具',
        description: '定义基准、定位特征和刀具空间间隙。',
      },
      {
        title: '产品外壳',
        description: '给出电路板长宽、固定孔位置和接口朝向，再定壁厚。合盖前看看剖面，检查支柱和板上的螺钉孔是否对齐，最高的元件会不会顶住上盖。',
      },
      {
        title: '原型机构',
        description: '先画相互配合的两件，标出转轴或滑动方向。试改一个关键尺寸，再看相邻零件有没有挡住行程。',
      },
    ],
  },
  docs: {
    hero: {
      label: '文档',
      title: '第一次用 WordsWave 画零件',
      support: '从一块安装板入手，试着写需求、复核孔位，再给同事导出合适的文件。',
      primary: '查看产品',
    },
    label: '核心流程',
    title: '怎样改一处尺寸，又保住原来的孔位？',
    files: {
      title: '导出时选哪种格式？',
      intro: '先打开刚核对过的版本，再看文件列表。这次任务生成了哪些文件，就能下载哪些文件。',
      items: [
        { title: 'STEP', description: '要把实体交给同事，用另一套 CAD 软件接着设计，可以选 STEP。对方打开后，先复核一个已知尺寸。原模型的草图和建模步骤不一定会一起带过去。' },
        { title: 'STL', description: '要把模型送进切片软件，可以选 STL。导入时留意单位，再核对外形尺寸。比如安装板长 120 毫米，切片软件里看到的也应是 120 毫米。' },
        { title: 'DXF', description: '只需要板件的平面轮廓和孔位，可以看文件列表里有没有 DXF。打开图后，先量孔距，再核对要用的轮廓线是否齐全。' },
      ],
    },
    steps: [
      {
        title: '描述',
        description: '先定底板长宽、板厚和孔距。写“横向孔距 90 毫米”时，注明从孔中心量，并说明孔组是否居中。',
      },
      {
        title: '提出修改',
        description: '例如原板厚 2 毫米，现在想改成 3 毫米。可以写“只把板厚改为 3 毫米，外形和所有孔位保持原样”。',
      },
      {
        title: '对照两版模型',
        description: '从侧面核对板厚，再从正面复核孔径和孔距。确认改对后，再把这次修改提交为新版本。',
      },
      {
        title: '导出',
        description: '把确认过的版本交给同事，并说明单位、材料和改动。若对方要接着改实体，先看看文件列表里有没有 STEP。',
      },
    ],
    disclosure: '下面用一次板厚修改举例。先写清改哪儿、哪些尺寸要保留，再对照修改前后的模型。',
  },
  about: {
    hero: {
      label: '关于',
      title: 'WordsWave 能帮你做什么？',
      support: '把零件的用途、尺寸和装配要求写下来，就可以开始建模。拿到第一版后，还能接着改参数、查剖面，把确认过的版本交给同事。',
      primary: '查看产品',
    },
    label: '产品方式',
    title: '零件改过几轮，怎样看得明白？',
    principles: [
      {
        title: '可编辑模型',
        description: '孔径变了，先找到对应的孔特征和直径参数，再告诉工作区要改成多少。',
      },
      {
        title: '看清改动',
        description: '转动模型能看外形，剖切能看内部。遇到阶梯孔，只看俯视图容易漏掉深度，还要对照剖面和参数。',
      },
      {
        title: '交接版本',
        description: '让同事打开已经提交的版本，针对具体特征写评论。下次改图时，就知道这条意见指的是哪个孔。',
      },
    ],
    disclosure: '以修改孔径为例，找到对应的特征，看清改动，再把同一版模型交给审阅的人。',
  },
  notFound: {
    label: '404',
    title: '页面未找到。',
    support: '页面可能已移动，或地址有误。',
  },
  cadExamples: [
    {
      id: 'mounting-bracket',
      index: '01',
      title: '安装支架',
      prompt: '做一个长 120 毫米、宽 80 毫米、高 36 毫米的安装支架。开四个供 M8 螺钉穿过的孔，边缘倒 R4 圆角。',
      envelope: '120 × 80 × 36 mm',
      model: 'bracket',
      parameters: [
        { label: '板厚', value: '6.0 mm' },
        { label: '孔径', value: 'Ø 8.5 mm' },
        { label: '圆角', value: 'R 4.0 mm' },
        { label: '材料', value: '6061-T6' },
      ],
      constraints: 8,
      validation: {
        title: '可以审图',
        details: ['封闭实体', '最小壁厚 6.0 mm', '孔距已验证'],
      },
      operations: ['草图', '拉伸', '孔 ×4', '圆角'],
      exports: ['STEP', 'STL', 'SVG'],
    },
    {
      id: 'electronics-enclosure',
      index: '02',
      title: '电子设备外壳',
      prompt: '构建 160 × 96 × 42 mm 电子设备外壳，包含可拆上盖、PCB 支柱、侧面通风口与 0.3 mm 装配间隙。',
      envelope: '160 × 96 × 42 mm',
      model: 'enclosure',
      parameters: [
        { label: '壁厚', value: '2.4 mm' },
        { label: '间隙', value: '0.3 mm' },
        { label: '转角', value: 'R 8.0 mm' },
        { label: '拔模', value: '1.5°' },
      ],
      constraints: 14,
      validation: {
        title: '装配检查完成',
        details: ['上盖间隙已检查', '拔模检查通过', '支柱间距已约束'],
      },
      operations: ['抽壳', '支柱 ×4', '通风阵列', '上盖分割'],
      exports: ['STEP', 'STL', 'DXF'],
    },
    {
      id: 'alignment-jig',
      index: '03',
      title: '对齐夹具',
      prompt: '设计 210 × 70 mm 对齐夹具，包含两个 6 mm 基准销、3 mm 定位槽与雕刻装配标记。',
      envelope: '210 × 70 × 24 mm',
      model: 'jig',
      parameters: [
        { label: '基准距', value: '96 mm' },
        { label: '销径', value: 'Ø 6.0 mm' },
        { label: '槽深', value: '3.0 mm' },
        { label: '刻字深度', value: '0.4 mm' },
      ],
      constraints: 11,
      validation: {
        title: '夹具检查完成',
        details: ['基准对齐已检查', '刀具空间充足', '刻字深度有效'],
      },
      operations: ['底座', '凹槽 ×2', '基准销', '标记'],
      exports: ['STEP', 'STL', 'PDF'],
    },
  ],
}

export const content: Record<Language, SiteCopy> = {
  en: english,
  zh: chinese,
}
