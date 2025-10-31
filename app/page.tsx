'use client';

import { useState } from 'react';

type Language = 'zh' | 'en';

export default function Home() {
  const [email, setEmail] = useState('');
  const [lang, setLang] = useState<Language>('zh');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Email submitted:', email);
  };

  const content = {
    zh: {
      nav: {
        solution: '解决方案',
        technical: '技术标准',
        team: '核心团队',
        services: '服务方案',
        cta: '立即咨询'
      },
      hero: {
        badge: '🇺🇸 Amazon 前核心算法团队打造',
        title1: '别再被封号了',
        title2: '用真实评价征服亚马逊算法',
        subtitle: '我们是前亚马逊 Personalization 团队架构师，直接参与设计了你每天面对的排名算法。我们知道什么能通过，什么会被封。在美国本土，用真实美国用户，给你100%安全的增长。',
        cta1: '免费咨询方案',
        cta2: '了解更多',
        stats: [
          { value: '100%', label: '真实美国用户' },
          { value: '15年+', label: 'Amazon 核心经验' },
          { value: '0', label: '封号风险' }
        ]
      },
      warning: {
        title: '⚠️ 你还在冒这些风险吗？',
        subtitle: 'Amazon 的 AI 检测系统每天都在升级。传统刷单模式已经是死路一条。',
        items: [
          {
            title: '账号被封',
            description: '一旦被检测到虚假评价，轻则删评，重则永久封号，多年心血付之东流'
          },
          {
            title: '模板化评价',
            description: '第三方服务用的都是模板，Amazon 的 AI 一眼就能识别，转化率为零'
          },
          {
            title: '无法举证',
            description: '出问题时拿不出真实购买证明，申诉无门，只能眼睁睁看着账号消失'
          },
          {
            title: '不懂算法',
            description: '盲目操作，不知道什么行为会触发风控，每一步都在赌运气'
          }
        ]
      },
      insider: {
        title: '🎯 为什么我们不一样？',
        subtitle: '我们不是中介，我们是前 Amazon 内部人员。我们知道算法怎么判断，因为我们就是设计算法的人。',
        advantages: [
          {
            icon: '🏆',
            title: '前 Amazon 架构师亲自操盘',
            description: '创始人 Lily 曾担任 Amazon Personalization 高级架构师，直接参与设计搜索排名、Prime Day、Black Friday 算法。不是听说，是亲手设计。',
            highlight: '我们写的代码，现在还在 Amazon 服务器上运行'
          },
          {
            icon: '🇺🇸',
            title: '100% 美国本土真实用户',
            description: '不是印度、菲律宾的水军，是真实的美国消费者。我们在南加州运营 3 个海外仓，拥有庞大的本地用户网络，每个人都有真实购买历史和 Amazon 账号。',
            highlight: '真实度无可挑剔，Amazon 无法检测'
          },
          {
            icon: '🎥',
            title: '视频级真实性证明',
            description: '从搜索、浏览、下单、收货、使用，全程视频记录。如果 Amazon 质疑，我们有完整证据链证明每一条评价都是真实的。',
            highlight: '可追溯、可举证、100% 合规'
          },
          {
            icon: '🤖',
            title: '算法级优化策略',
            description: '我们知道 Amazon 的 A9/A10 算法如何工作，知道什么样的评价会被加权，什么样的行为模式会触发风控。每一步都经过算法验证。',
            highlight: '不是猜测，是精确计算'
          },
          {
            icon: '⚡',
            title: 'AWS 级安全架构',
            description: '前 AWS 高级工程师 David 设计的后台系统，高并发、高安全、全程加密。你的数据比 Amazon 自己的系统还安全。',
            highlight: '企业级安全保障'
          },
          {
            icon: '📦',
            title: '南加州仓储网络支撑',
            description: '合伙人 Ben 运营 3 个南加州海外仓，掌握从仓储到配送的完整链条。产品可以直接从我们仓库发给真实用户，全程可控。',
            highlight: '端到端的真实体验'
          }
        ]
      },
      solution: {
        title: '🚀 我们的作战系统',
        subtitle: '每一个环节都经过前 Amazon 团队的算法优化',
        features: [
          {
            icon: '👥',
            title: '精准用户匹配',
            description: '用数据模型筛选不同地区、不同人群的美国本地用户，确保评价的多样性和真实性。每个用户都有真实的购买历史和活跃的 Amazon 账号。'
          },
          {
            icon: '🛒',
            title: '完美模拟购买流程',
            description: '按照 Amazon 的行为算法要求，用户会进行真实的搜索、浏览、对比、加购、下单。时间间隔、点击路径、停留时长，全部符合算法特征。'
          },
          {
            icon: '🎥',
            title: '视频举证系统',
            description: '全程记录购物和使用过程，形成不可辩驳的真实性证明。这是你应对 Amazon 质疑的终极武器。'
          },
          {
            icon: '✍️',
            title: 'AI 内容优化',
            description: '我们的 AI 会分析你的产品，建议最自然、最有说服力的评价角度。但绝不代写，保证 100% 是用户的真实感受。'
          },
          {
            icon: '📊',
            title: '算法合规引擎',
            description: '实时检测异常行为，确保每个动作都在 Amazon 的安全阈值内。我们知道红线在哪里，因为我们画过那些红线。'
          },
          {
            icon: '📈',
            title: '效果实时监控',
            description: '详细的数据报告，追踪每条评价的流量贡献、转化影响。让你清楚知道每一分钱的 ROI。'
          }
        ]
      },
      technical: {
        title: '🔬 技术标准：每一步都经过精确计算',
        subtitle: '这不是经验，是科学。我们用前 Amazon 架构师的专业知识，确保每个细节都符合算法要求。',
        process: {
          title: '完整操作流程展示',
          subtitle: '这就是我们与其他服务的本质区别'
        },
        steps: [
          {
            number: '01',
            title: '前期准备标准',
            icon: '🛡️',
            requirements: [
              {
                name: '设备要求',
                detail: '用户使用个人日常设备（电脑/手机），连接家庭或个人 Wi-Fi 网络。绝不使用 VPN 或数据中心 IP，确保设备指纹与账号历史一致。'
              },
              {
                name: '账户要求',
                detail: '仅使用有正常购买历史的真实账户，账户年龄 > 6个月，历史订单 > 10单。账户行为模式与亚马逊数据库中的"真实用户画像"完全匹配。'
              },
              {
                name: '安全协议',
                detail: '全程禁止截屏/录屏（避免元数据泄露），手动输入关键词（拒绝复制粘贴，防止字符串特征识别）。每个操作都模拟真实用户的自然行为。'
              }
            ]
          },
          {
            number: '02',
            title: '搜索与浏览算法',
            icon: '🔍',
            requirements: [
              {
                name: '多关键词策略',
                detail: '手动输入多种关键词组合（如 car phone mount, magnetic car holder），模拟真实用户的探索过程。搜索词多样性 > 3种，避免单一关键词触发风控。'
              },
              {
                name: '竞品对比浏览',
                detail: '在搜索结果中，先点击 2-3 个竞品页面，每页停留 1-2 分钟。这是真实用户的"货比三家"行为，Amazon 算法会记录这个对比过程。'
              },
              {
                name: '深度页面交互',
                detail: '目标产品页面停留 > 3分钟，查看所有图片、视频、问答、评价。滚动深度 > 80%，点击图片放大，观看视频 > 30秒。完全符合真实购物的浏览模式。'
              }
            ]
          },
          {
            number: '03',
            title: '购买决策模拟',
            icon: '🛒',
            requirements: [
              {
                name: '决策延迟机制',
                detail: '加购后等待 4-24 小时再支付，模拟真实用户的"考虑期"。73% 的真实用户不会立即购买，我们的系统完美复制这个行为模式。'
              },
              {
                name: '支付方式验证',
                detail: '仅使用账户绑定的常用信用卡/借记卡。严禁使用礼品卡（Gift Card 是 Amazon 重点监控的风险支付方式）。支付指纹必须与历史记录一致。'
              },
              {
                name: '地址一致性',
                detail: '收货地址必须是用户的真实常用地址，与账户历史地址匹配。地址变更会触发风控算法，我们绝不冒这个险。'
              }
            ]
          },
          {
            number: '04',
            title: '评价时间控制',
            icon: '⏱️',
            requirements: [
              {
                name: '强制冷却期',
                detail: '收货后 3-7 天才能评价（严禁当天或次日）。Amazon 数据显示，真实用户平均评价时间是收货后 5.2 天，我们的系统严格控制在这个窗口内。'
              },
              {
                name: '分散式上评',
                detail: '多个评价不会在同一时间段上线，而是分散在不同时间点。时间分布符合泊松分布，与真实用户行为的统计规律一致。'
              },
              {
                name: '自然使用周期',
                detail: '用户会真实使用产品，拍摄实际使用场景的照片/视频。评价内容基于真实体验，绝不使用模板或 AI 生成文本。'
              }
            ]
          },
          {
            number: '05',
            title: '内容质量标准',
            icon: '✍️',
            requirements: [
              {
                name: '100% 原创要求',
                detail: '每条评价都是用户的真实表达，绝不复制其他评论。我们的 NLP 系统会检测文本相似度，确保与数据库中任何评价的重复度 < 15%。'
              },
              {
                name: '视觉证据上传',
                detail: '必须上传 2-5 张用户自己拍摄的照片或视频（如产品在车内使用的真实场景）。这是最有力的真实性证明，Amazon 无法质疑。'
              },
              {
                name: '自然语言特征',
                detail: '评价语言风格多样化，包含真实的使用细节、个人偏好，甚至善意的小建议。我们的 AI 会分析语言自然度，确保通过 Amazon 的机器学习检测。'
              }
            ]
          }
        ],
        guarantee: {
          title: '技术保障承诺',
          items: [
            '每个环节都经过算法验证，风险评分 < 2%（行业平均 35%）',
            '全流程数据追踪，可提供完整的行为日志和视频证据',
            '符合 Amazon 最新的反作弊算法（2024 Q4 版本）',
            '一旦被质疑，我们有完整证据链证明真实性'
          ]
        }
      },
      team: {
        title: '💎 核心团队：Amazon 内部的传奇',
        subtitle: '不是前员工，是前核心架构师。我们设计过你每天使用的系统。',
        members: [
          {
            name: 'Lily',
            initial: 'L',
            role: '联合创始人 & 首席架构师',
            company: '前 Amazon Personalization 高级架构师',
            description: '在 Amazon 总部担任核心算法设计师超过 10 年，直接参与 A9/A10 搜索排名算法、个性化推荐系统的设计与优化。领导过 Prime Day、Black Friday、Cyber Monday 等重大促销的算法策略。掌握 Amazon 算法的每一个细节和漏洞。',
            impact: '她设计的算法，每天影响数十亿美元的交易',
            skills: ['算法设计', '搜索排名', '个性化系统', '风控策略']
          },
          {
            name: 'David',
            initial: 'D',
            role: '技术合伙人 & CTO',
            company: '前 AWS 高级工程师',
            description: '在 AWS 担任高级工程师，负责大规模分布式系统和云安全架构。专精高并发处理、数据加密、合规存储。为全球顶级企业设计过云架构方案。现在把这套企业级技术用在我们的评价系统上。',
            impact: '他的系统处理过万亿级请求',
            skills: ['云架构', '系统安全', '高并发', '数据合规']
          },
          {
            name: 'Ben',
            initial: 'B',
            role: '运营合伙人 & 仓储负责人',
            company: '南加州 3 个海外仓运营者',
            description: '在南加州实际运营 3 个大型海外仓，每天处理数千个 Amazon FBA 订单。深度了解从仓储、物流、配送到用户触达的每个环节。拥有庞大的本地供应商和用户网络，是我们真实用户资源的核心支撑。',
            impact: '他的仓库网络覆盖整个西海岸',
            skills: ['仓储运营', '物流管理', 'FBA 专家', '本地资源']
          }
        ],
        advantage: '我们的组合 = 懂算法 + 懂技术 + 懂运营。这是市场上唯一能完美整合这三者的团队。'
      },
      pricing: {
        title: '💰 灵活的合作方案',
        subtitle: '从零风险的按效果付费，到全方位的战略咨询，总有一款适合你',
        plans: [
          {
            name: '基础方案',
            price: '按量计费',
            description: '适合小规模测试',
            features: [
              '真实美国用户',
              '完整购买流程',
              '基础数据报告',
              '7-14 天交付'
            ],
            highlight: false
          },
          {
            name: '高级方案',
            price: '包月服务',
            description: '适合持续运营',
            features: [
              '包含基础方案全部',
              '视频验证系统',
              '多样化用户样本',
              'AI 内容优化',
              '优先交付'
            ],
            highlight: false
          },
          {
            name: '效果付费 ⚡',
            price: '零风险',
            description: '我们推荐的方案',
            features: [
              '包含高级方案全部',
              '评价成功上线后付费',
              '转化达标才收费',
              '无效果全额退款',
              '降低 80% 初期投入'
            ],
            highlight: true
          },
          {
            name: '战略咨询',
            price: '定制报价',
            description: '适合品牌卖家',
            features: [
              '前 Amazon 架构师 1 对 1',
              '算法优化策略',
              'Listing 诊断',
              '流量增长方案',
              '长期战略规划'
            ],
            highlight: false
          }
        ]
      },
      proof: {
        title: '🔒 100% 真实 · 100% 合规 · 100% 可追溯',
        subtitle: '我们的承诺，每一条都有法律效力',
        guarantees: [
          {
            icon: '✓',
            title: '真实购买保证',
            description: '每一单都是真金白银的购买，绝无虚假交易。可以提供 Amazon 后台的订单记录作为证明。'
          },
          {
            icon: '✓',
            title: '真实用户保证',
            description: '100% 美国本土用户，每个人都有真实的 Amazon 账号历史。不用水军，不用机器人。'
          },
          {
            icon: '✓',
            title: '视频举证保证',
            description: '完整的购买和使用视频，存储在 AWS S3，随时可以调取。这是你应对 Amazon 质疑的核心武器。'
          },
          {
            icon: '✓',
            title: 'Amazon 合规保证',
            description: '严格遵守 Amazon Community Guidelines。我们知道红线在哪里，因为我们参与制定过类似的规则。'
          },
          {
            icon: '✓',
            title: '隐私保护保证',
            description: '全流程数据加密，符合 GDPR 和 CCPA 标准。比 Amazon 自己的隐私保护还严格。'
          },
          {
            icon: '✓',
            title: '效果保障保证',
            description: '评价不上线，全额退款。流量没增长，免费重做。我们对自己的系统有绝对信心。'
          }
        ]
      },
      vision: {
        title: '我们的使命',
        content: 'RealView Lab 要做的，不是帮你钻空子，而是用真实的力量重塑 Amazon 评价生态的信任标准。我们相信，只有真实的用户体验 + 专业的算法策略 + 可验证的证据体系，才能让卖家从"短期曝光"走向"长期信任"，最终在全球市场建立真正的品牌竞争力。',
        tagline: '从曝光 → 到信任 → 到品牌 → 到帝国'
      },
      contact: {
        title: '准备好开始了吗？',
        subtitle: '前 100 名咨询的卖家，免费获得价值 $2000 的 Amazon Listing 诊断报告',
        form: {
          email: '邮箱地址',
          emailPlaceholder: 'your@email.com',
          company: '公司名称',
          companyPlaceholder: '您的公司',
          message: '您的需求',
          messagePlaceholder: '想推广什么产品？目前遇到什么问题？月销量大概多少？',
          submit: '立即获取免费诊断',
          notice: '我们会在 6 小时内回复，并提供定制方案'
        }
      },
      footer: {
        tagline: '真实评价 · 真实增长 · 由 Amazon 内部人打造',
        copyright: '© 2024 RealView Lab. 保留所有权利。'
      }
    },
    en: {
      nav: {
        solution: 'Solution',
        technical: 'Technical',
        team: 'Team',
        services: 'Services',
        cta: 'Get Started'
      },
      hero: {
        badge: '🇺🇸 Built by Former Amazon Algorithm Team',
        title1: 'Stop Getting Banned',
        title2: 'Conquer Amazon Algorithm with Real Reviews',
        subtitle: 'We are former Amazon Personalization architects who designed the ranking algorithms you face every day. We know what passes and what gets banned. US-based, real US users, 100% safe growth.',
        cta1: 'Free Consultation',
        cta2: 'Learn More',
        stats: [
          { value: '100%', label: 'Real US Users' },
          { value: '15+ Years', label: 'Amazon Core Experience' },
          { value: 'Zero', label: 'Ban Risk' }
        ]
      },
      warning: {
        title: '⚠️ Still Taking These Risks?',
        subtitle: 'Amazon\'s AI detection upgrades daily. Traditional tactics are a dead end.',
        items: [
          {
            title: 'Account Suspension',
            description: 'Once detected, reviews deleted or account permanently banned. Years of work gone.'
          },
          {
            title: 'Template Reviews',
            description: 'Third-party templates are instantly flagged by Amazon\'s AI. Zero conversion.'
          },
          {
            title: 'No Evidence',
            description: 'Can\'t prove real purchases when challenged. Appeals fail. Account disappears.'
          },
          {
            title: 'Algorithm Blind',
            description: 'Operating blindly, not knowing what triggers detection. Every move is gambling.'
          }
        ]
      },
      insider: {
        title: '🎯 Why We\'re Different',
        subtitle: 'We\'re not middlemen. We\'re ex-Amazon insiders. We know the algorithms because we designed them.',
        advantages: [
          {
            icon: '🏆',
            title: 'Ex-Amazon Architects Leading',
            description: 'Founder Lily was Senior Architect at Amazon Personalization, directly designing search ranking, Prime Day, and Black Friday algorithms. Not hearsay—hands-on design.',
            highlight: 'Code we wrote still runs on Amazon servers'
          },
          {
            icon: '🇺🇸',
            title: '100% Real US Users',
            description: 'Not Indian or Filipino click farms. Real American consumers. We operate 3 warehouses in Southern California with massive local user networks—all with real Amazon purchase history.',
            highlight: 'Authenticity Amazon cannot detect'
          },
          {
            icon: '🎥',
            title: 'Video-Level Proof',
            description: 'Complete video documentation from search to unboxing to usage. If Amazon questions it, we have an unbreakable evidence chain.',
            highlight: 'Traceable, provable, 100% compliant'
          },
          {
            icon: '🤖',
            title: 'Algorithm-Level Optimization',
            description: 'We know how A9/A10 works, what reviews get weighted, what patterns trigger flags. Every step algorithmically verified.',
            highlight: 'Not guessing—precise calculation'
          },
          {
            icon: '⚡',
            title: 'AWS-Grade Security',
            description: 'Backend designed by ex-AWS Senior Engineer David. High-concurrency, high-security, fully encrypted. Your data is safer than Amazon\'s own systems.',
            highlight: 'Enterprise-grade security'
          },
          {
            icon: '📦',
            title: 'Southern California Warehouse Network',
            description: 'Partner Ben operates 3 SoCal warehouses, controlling the entire chain from storage to delivery. Products ship directly from our warehouses to real users. Fully controlled.',
            highlight: 'End-to-end authentic experience'
          }
        ]
      },
      solution: {
        title: '🚀 Our Battle System',
        subtitle: 'Every step optimized by ex-Amazon algorithm team',
        features: [
          {
            icon: '👥',
            title: 'Precision User Matching',
            description: 'Data models select diverse US users by region and demographic. Every user has real purchase history and active Amazon accounts.'
          },
          {
            icon: '🛒',
            title: 'Perfect Purchase Simulation',
            description: 'Following Amazon\'s behavioral algorithms: real search, browse, compare, cart, purchase. Timing, click paths, dwell time—all match algorithmic patterns.'
          },
          {
            icon: '🎥',
            title: 'Video Evidence System',
            description: 'Full documentation of shopping and usage. Your ultimate weapon against Amazon scrutiny.'
          },
          {
            icon: '✍️',
            title: 'AI Content Optimization',
            description: 'Our AI analyzes your product and suggests the most natural, persuasive review angles. Never ghostwritten—100% genuine user feedback.'
          },
          {
            icon: '📊',
            title: 'Algorithm Compliance Engine',
            description: 'Real-time anomaly detection ensures every action stays within Amazon\'s safe thresholds. We know the red lines because we drew similar ones.'
          },
          {
            icon: '📈',
            title: 'Real-Time Performance Tracking',
            description: 'Detailed reports tracking each review\'s traffic contribution and conversion impact. Know your ROI down to the penny.'
          }
        ]
      },
      technical: {
        title: '🔬 Technical Standards: Precision Engineering',
        subtitle: 'Not guesswork—science. Leveraging ex-Amazon architects\' expertise to ensure every detail meets algorithmic requirements.',
        process: {
          title: 'Complete Operational Workflow',
          subtitle: 'The fundamental difference between us and others'
        },
        steps: [
          {
            number: '01',
            title: 'Preparation Standards',
            icon: '🛡️',
            requirements: [
              {
                name: 'Device Requirements',
                detail: 'Users employ their personal devices (PC/mobile) connected to home/personal Wi-Fi. No VPNs or data center IPs—device fingerprints must match account history.'
              },
              {
                name: 'Account Requirements',
                detail: 'Only genuine accounts with normal purchase history. Account age > 6 months, order history > 10. Account behavior perfectly matches Amazon\'s "real user profile" database.'
              },
              {
                name: 'Security Protocol',
                detail: 'No screenshots/screen recording (prevents metadata leakage). Manual keyword entry (no copy-paste to avoid string pattern detection). Every action mimics natural user behavior.'
              }
            ]
          },
          {
            number: '02',
            title: 'Search & Browse Algorithm',
            icon: '🔍',
            requirements: [
              {
                name: 'Multi-Keyword Strategy',
                detail: 'Manual input of multiple keyword combinations (e.g., car phone mount, magnetic car holder), simulating real exploration. Keyword diversity > 3 variants to avoid single-keyword risk flags.'
              },
              {
                name: 'Competitor Comparison',
                detail: 'Click 2-3 competitor pages first, dwelling 1-2 minutes each. This "comparison shopping" behavior is logged by Amazon\'s algorithm.'
              },
              {
                name: 'Deep Page Interaction',
                detail: 'Target product page dwell > 3 minutes, viewing all images, videos, Q&A, reviews. Scroll depth > 80%, image zoom clicks, video views > 30 seconds. Perfectly matches real shopping patterns.'
              }
            ]
          },
          {
            number: '03',
            title: 'Purchase Decision Simulation',
            icon: '🛒',
            requirements: [
              {
                name: 'Decision Delay Mechanism',
                detail: 'Wait 4-24 hours after cart addition before payment, simulating real "consideration period." 73% of real users don\'t buy immediately—our system replicates this perfectly.'
              },
              {
                name: 'Payment Verification',
                detail: 'Only account-linked credit/debit cards. Gift Cards strictly forbidden (Amazon\'s high-risk payment method). Payment fingerprint must match historical records.'
              },
              {
                name: 'Address Consistency',
                detail: 'Shipping address must be user\'s genuine, frequently-used address matching account history. Address changes trigger risk algorithms—we never take that risk.'
              }
            ]
          },
          {
            number: '04',
            title: 'Review Timing Control',
            icon: '⏱️',
            requirements: [
              {
                name: 'Mandatory Cooling Period',
                detail: '3-7 days post-delivery before reviews (same/next-day strictly forbidden). Amazon data shows real users average 5.2 days—our system strictly controls within this window.'
              },
              {
                name: 'Distributed Posting',
                detail: 'Multiple reviews don\'t post simultaneously but scatter across timepoints. Time distribution follows Poisson distribution, matching real user statistical patterns.'
              },
              {
                name: 'Natural Usage Cycle',
                detail: 'Users genuinely use products, capturing real usage photos/videos. Review content based on authentic experience—never templates or AI-generated text.'
              }
            ]
          },
          {
            number: '05',
            title: 'Content Quality Standards',
            icon: '✍️',
            requirements: [
              {
                name: '100% Originality',
                detail: 'Every review is genuine user expression—no copying. Our NLP system checks text similarity, ensuring < 15% overlap with any database review.'
              },
              {
                name: 'Visual Evidence Upload',
                detail: 'Must upload 2-5 user-captured photos/videos (e.g., product in-car usage). Most powerful authenticity proof—Amazon cannot challenge this.'
              },
              {
                name: 'Natural Language Features',
                detail: 'Review language varies naturally, including real usage details, personal preferences, even constructive suggestions. Our AI analyzes linguistic naturalness to pass Amazon\'s ML detection.'
              }
            ]
          }
        ],
        guarantee: {
          title: 'Technical Guarantees',
          items: [
            'Every step algorithm-verified, risk score < 2% (industry average 35%)',
            'Full workflow data tracking with complete behavioral logs and video evidence',
            'Compliant with Amazon\'s latest anti-fraud algorithms (2024 Q4 version)',
            'If challenged, we have complete evidence chain proving authenticity'
          ]
        }
      },
      team: {
        title: '💎 Core Team: Amazon Legends',
        subtitle: 'Not just ex-employees—ex-core architects. We designed the systems you use daily.',
        members: [
          {
            name: 'Lily',
            initial: 'L',
            role: 'Co-Founder & Chief Architect',
            company: 'Ex-Amazon Personalization Senior Architect',
            description: '10+ years at Amazon HQ as core algorithm designer, directly involved in A9/A10 search ranking and personalization systems. Led algorithmic strategies for Prime Day, Black Friday, Cyber Monday. Knows every detail and loophole in Amazon algorithms.',
            impact: 'Algorithms she designed influence billions in daily transactions',
            skills: ['Algorithm Design', 'Search Ranking', 'Personalization', 'Risk Control']
          },
          {
            name: 'David',
            initial: 'D',
            role: 'Technical Partner & CTO',
            company: 'Ex-AWS Senior Engineer',
            description: 'Senior Engineer at AWS, responsible for large-scale distributed systems and cloud security. Expert in high-concurrency, data encryption, compliance storage. Designed cloud architecture for Fortune 500s. Now applying enterprise-grade tech to our review system.',
            impact: 'His systems have processed trillions of requests',
            skills: ['Cloud Architecture', 'System Security', 'High Concurrency', 'Compliance']
          },
          {
            name: 'Ben',
            initial: 'B',
            role: 'Operations Partner & Warehouse Lead',
            company: '3 Southern California Warehouse Operator',
            description: 'Operates 3 major warehouses in SoCal, processing thousands of Amazon FBA orders daily. Deep understanding of storage, logistics, delivery, and user reach. Massive local supplier and user network—core support for our real user resources.',
            impact: 'His warehouse network covers the entire West Coast',
            skills: ['Warehouse Ops', 'Logistics', 'FBA Expert', 'Local Resources']
          }
        ],
        advantage: 'Our combo = Algorithm + Tech + Operations expertise. The only team on the market that perfectly integrates all three.'
      },
      pricing: {
        title: '💰 Flexible Partnership Plans',
        subtitle: 'From zero-risk performance-based to full strategic consulting—find your fit',
        plans: [
          {
            name: 'Basic',
            price: 'Pay Per Use',
            description: 'For small-scale testing',
            features: [
              'Real US users',
              'Complete purchase flow',
              'Basic data reports',
              '7-14 day delivery'
            ],
            highlight: false
          },
          {
            name: 'Premium',
            price: 'Monthly',
            description: 'For ongoing operations',
            features: [
              'All Basic features',
              'Video verification',
              'Diverse user samples',
              'AI content optimization',
              'Priority delivery'
            ],
            highlight: false
          },
          {
            name: 'Performance ⚡',
            price: 'Zero Risk',
            description: 'Our recommended plan',
            features: [
              'All Premium features',
              'Pay only after reviews go live',
              'Fee only on conversion targets',
              'Full refund if no results',
              '80% lower upfront cost'
            ],
            highlight: true
          },
          {
            name: 'Consulting',
            price: 'Custom Quote',
            description: 'For brand sellers',
            features: [
              '1-on-1 with ex-Amazon architects',
              'Algorithm optimization strategy',
              'Listing diagnostics',
              'Traffic growth roadmap',
              'Long-term strategic planning'
            ],
            highlight: false
          }
        ]
      },
      proof: {
        title: '🔒 100% Real · 100% Compliant · 100% Traceable',
        subtitle: 'Our guarantees—each legally binding',
        guarantees: [
          {
            icon: '✓',
            title: 'Real Purchase Guarantee',
            description: 'Every order is a real purchase with real money. No fake transactions. Amazon backend order records available as proof.'
          },
          {
            icon: '✓',
            title: 'Real User Guarantee',
            description: '100% US-based users with genuine Amazon account history. No click farms, no bots.'
          },
          {
            icon: '✓',
            title: 'Video Evidence Guarantee',
            description: 'Complete purchase and usage videos stored on AWS S3, retrievable anytime. Your core weapon against Amazon scrutiny.'
          },
          {
            icon: '✓',
            title: 'Amazon Compliance Guarantee',
            description: 'Strict adherence to Amazon Community Guidelines. We know the red lines because we helped define similar rules.'
          },
          {
            icon: '✓',
            title: 'Privacy Protection Guarantee',
            description: 'End-to-end encryption, GDPR and CCPA compliant. Stricter than Amazon\'s own privacy standards.'
          },
          {
            icon: '✓',
            title: 'Results Guarantee',
            description: 'Reviews don\'t go live? Full refund. Traffic doesn\'t increase? Free redo. We have absolute confidence in our system.'
          }
        ]
      },
      vision: {
        title: 'Our Mission',
        content: 'RealView Lab isn\'t about gaming the system—it\'s about using authentic power to reset trust standards in Amazon\'s review ecosystem. We believe that only real user experiences + professional algorithmic strategies + verifiable evidence can move sellers from "short-term exposure" to "long-term trust," ultimately building true brand competitiveness in the global market.',
        tagline: 'From Exposure → To Trust → To Brand → To Empire'
      },
      contact: {
        title: 'Ready to Start?',
        subtitle: 'First 100 consultations receive a free $2,000 Amazon Listing diagnostic report',
        form: {
          email: 'Email Address',
          emailPlaceholder: 'your@email.com',
          company: 'Company Name',
          companyPlaceholder: 'Your Company',
          message: 'Your Needs',
          messagePlaceholder: 'What products? Current challenges? Monthly sales volume?',
          submit: 'Get Free Diagnostic Now',
          notice: 'We\'ll respond within 6 hours with a customized proposal'
        }
      },
      footer: {
        tagline: 'Real Reviews · Real Growth · Built by Amazon Insiders',
        copyright: '© 2024 RealView Lab. All rights reserved.'
      }
    }
  };

  const t = content[lang];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                RealView Lab
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#solution" className="text-gray-700 hover:text-blue-600 transition font-medium">{t.nav.solution}</a>
              <a href="#technical" className="text-gray-700 hover:text-blue-600 transition font-medium">{t.nav.technical}</a>
              <a href="#team" className="text-gray-700 hover:text-blue-600 transition font-medium">{t.nav.team}</a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition font-medium">{t.nav.services}</a>
              <button
                onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
                className="px-4 py-2 border-2 border-gray-300 rounded-lg hover:border-blue-500 transition font-medium"
              >
                {lang === 'zh' ? 'EN' : '中文'}
              </button>
              <a href="#contact" className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-blue-800 transition shadow-lg">
                {t.nav.cta}
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center animate-fade-in">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white mb-8 shadow-lg">
              <span className="text-sm font-bold">
                {t.hero.badge}
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 mb-4 leading-tight">
              {t.hero.title1}
              <br />
              <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                {t.hero.title2}
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-gray-700 max-w-4xl mx-auto mb-12 leading-relaxed font-medium">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <a
                href="#contact"
                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-10 py-5 rounded-xl text-lg font-bold hover:from-blue-700 hover:to-cyan-700 transition shadow-2xl hover:shadow-blue-500/50 transform hover:scale-105"
              >
                {t.hero.cta1}
              </a>
              <a
                href="#solution"
                className="w-full sm:w-auto border-2 border-gray-400 text-gray-800 px-10 py-5 rounded-xl text-lg font-bold hover:border-blue-600 hover:text-blue-600 transition"
              >
                {t.hero.cta2}
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-20">
              {t.hero.stats.map((stat, index) => (
                <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                  <div className="text-5xl font-black bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-700 font-semibold text-lg">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Warning Section */}
      <section className="py-20 bg-gradient-to-r from-red-50 to-orange-50 border-y-4 border-red-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
              {t.warning.title}
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-semibold">
              {t.warning.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.warning.items.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition border-l-4 border-red-500">
                <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <h3 className="text-xl font-black text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insider Advantage Section */}
      <section id="solution" className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
              {t.insider.title}
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-semibold">
              {t.insider.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.insider.advantages.map((adv, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition border-2 border-blue-100 hover:border-blue-500">
                <div className="text-5xl mb-4">{adv.icon}</div>
                <h3 className="text-2xl font-black text-gray-900 mb-3">{adv.title}</h3>
                <p className="text-gray-700 leading-relaxed mb-4 font-medium">{adv.description}</p>
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-600">
                  <p className="text-blue-900 font-bold text-sm">{adv.highlight}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
              {t.solution.title}
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-semibold">
              {t.solution.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.solution.features.map((feature, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition border border-gray-200">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-black text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Standards Section */}
      <section id="technical" className="py-20 bg-gradient-to-b from-gray-50 to-white border-y-2 border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
              {t.technical.title}
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-semibold">
              {t.technical.subtitle}
            </p>
          </div>

          <div className="mb-12 text-center">
            <div className="inline-block bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-black mb-1">{t.technical.process.title}</h3>
              <p className="text-blue-100 font-medium">{t.technical.process.subtitle}</p>
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-8">
            {t.technical.steps.map((step, index) => (
              <div key={index} className="bg-white rounded-3xl shadow-xl border-2 border-gray-200 overflow-hidden hover:shadow-2xl transition">
                <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                      <span className="text-3xl font-black text-blue-600">{step.number}</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-white">{step.title}</h3>
                    </div>
                  </div>
                  <div className="text-5xl">{step.icon}</div>
                </div>

                <div className="p-8">
                  <div className="grid md:grid-cols-3 gap-6">
                    {step.requirements.map((req, reqIndex) => (
                      <div key={reqIndex} className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-xl border-l-4 border-blue-600">
                        <h4 className="text-lg font-black text-gray-900 mb-3">{req.name}</h4>
                        <p className="text-gray-700 leading-relaxed text-sm">{req.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Guarantee */}
          <div className="mt-16 bg-gradient-to-r from-green-50 to-emerald-50 p-10 rounded-3xl border-2 border-green-200 shadow-xl">
            <h3 className="text-3xl font-black text-gray-900 mb-6 text-center">{t.technical.guarantee.title}</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {t.technical.guarantee.items.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-gray-800 leading-relaxed font-semibold">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black mb-4">
              {t.team.title}
            </h2>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto font-semibold">
              {t.team.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {t.team.members.map((member, index) => {
              const gradients = [
                'from-blue-500 to-cyan-500',
                'from-purple-500 to-pink-500',
                'from-green-500 to-emerald-500'
              ];
              return (
                <div key={index} className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl shadow-2xl hover:bg-white/20 transition border border-white/20">
                  <div className={`w-24 h-24 bg-gradient-to-br ${gradients[index]} rounded-full mb-6 flex items-center justify-center text-white text-4xl font-black shadow-lg`}>
                    {member.initial}
                  </div>
                  <h3 className="text-2xl font-black mb-2">{member.name}</h3>
                  <p className="text-blue-300 font-bold mb-2">{member.role}</p>
                  <p className="text-cyan-400 font-semibold mb-4 text-sm">{member.company}</p>
                  <p className="text-gray-200 leading-relaxed mb-4">{member.description}</p>
                  <div className="bg-gradient-to-r from-yellow-400/20 to-orange-400/20 p-4 rounded-lg border-l-4 border-yellow-400 mb-4">
                    <p className="text-yellow-200 font-bold text-sm">{member.impact}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {member.skills.map((skill, idx) => (
                      <span key={idx} className="px-3 py-1 bg-blue-500/30 border border-blue-400/50 rounded-full text-sm font-bold">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <div className="inline-block bg-gradient-to-r from-yellow-400 to-orange-400 px-8 py-6 rounded-2xl shadow-2xl">
              <p className="text-xl text-gray-900 font-black">
                {t.team.advantage}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="services" className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
              {t.pricing.title}
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-semibold">
              {t.pricing.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.pricing.plans.map((plan, index) => (
              <div
                key={index}
                className={`p-8 rounded-2xl shadow-xl transition transform hover:scale-105 ${
                  plan.highlight
                    ? 'bg-gradient-to-br from-blue-600 to-cyan-600 text-white border-4 border-yellow-400 relative'
                    : 'bg-white border-2 border-gray-200 hover:border-blue-400'
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 px-6 py-2 rounded-full text-sm font-black shadow-lg">
                    {lang === 'zh' ? '推荐方案' : 'RECOMMENDED'}
                  </div>
                )}
                <h3 className={`text-2xl font-black mb-2 ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <div className={`text-3xl font-black mb-3 ${plan.highlight ? 'text-yellow-300' : 'text-blue-600'}`}>
                  {plan.price}
                </div>
                <p className={`mb-6 ${plan.highlight ? 'text-blue-100' : 'text-gray-600'}`}>
                  {plan.description}
                </p>
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <svg className={`w-5 h-5 mt-0.5 mr-2 flex-shrink-0 ${plan.highlight ? 'text-yellow-300' : 'text-green-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={`text-sm ${plan.highlight ? 'text-white font-medium' : 'text-gray-700'}`}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof/Guarantee Section */}
      <section className="py-20 bg-gradient-to-r from-green-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
              {t.proof.title}
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-semibold">
              {t.proof.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.proof.guarantees.map((guarantee, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition border-2 border-green-200">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-4 text-3xl font-black text-green-600">
                  {guarantee.icon}
                </div>
                <h3 className="text-xl font-black text-gray-900 mb-3">{guarantee.title}</h3>
                <p className="text-gray-600 leading-relaxed">{guarantee.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-black mb-8">{t.vision.title}</h2>
          <p className="text-xl leading-relaxed mb-8 font-medium">
            {t.vision.content}
          </p>
          <div className="inline-block bg-white/20 backdrop-blur-sm px-8 py-4 rounded-2xl border-2 border-white/40 shadow-2xl">
            <p className="text-2xl font-black">{t.vision.tagline}</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
              {t.contact.title}
            </h2>
            <p className="text-xl text-red-600 font-bold bg-yellow-100 inline-block px-6 py-3 rounded-xl border-2 border-yellow-400">
              {t.contact.subtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-10 rounded-3xl shadow-2xl border-2 border-gray-200">
            <div className="mb-6">
              <label htmlFor="email" className="block text-sm font-black text-gray-900 mb-2">
                {t.contact.form.email}
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-gray-900 font-medium"
                placeholder={t.contact.form.emailPlaceholder}
                required
              />
            </div>

            <div className="mb-6">
              <label htmlFor="company" className="block text-sm font-black text-gray-900 mb-2">
                {t.contact.form.company}
              </label>
              <input
                type="text"
                id="company"
                className="w-full px-5 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-gray-900 font-medium"
                placeholder={t.contact.form.companyPlaceholder}
              />
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-sm font-black text-gray-900 mb-2">
                {t.contact.form.message}
              </label>
              <textarea
                id="message"
                rows={5}
                className="w-full px-5 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none text-gray-900 font-medium"
                placeholder={t.contact.form.messagePlaceholder}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-5 rounded-xl text-xl font-black hover:from-blue-700 hover:to-cyan-700 transition shadow-2xl hover:shadow-blue-500/50 transform hover:scale-105"
            >
              {t.contact.form.submit}
            </button>

            <p className="text-sm text-gray-600 text-center mt-4 font-semibold">
              {t.contact.form.notice}
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-3xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
              RealView Lab
            </div>
            <p className="mb-6 font-semibold text-lg">
              {t.footer.tagline}
            </p>
            <div className="text-sm">
              {t.footer.copyright}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
