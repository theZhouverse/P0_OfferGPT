# 论文相关数据
thesis_data = {
    'research_directions': [
        {
            'id': 'ai-ml',
            'name': '人工智能与机器学习',
            'description': '深度学习、神经网络、计算机视觉、自然语言处理等前沿AI技术研究',
            'popularity': 95,
            'difficulty': 'high',
            'prospects': 'excellent',
            'keywords': ['深度学习', '神经网络', 'TensorFlow', 'PyTorch', 'OpenCV'],
            'subfields': [
                '计算机视觉',
                '自然语言处理',
                '推荐系统',
                '强化学习',
                '生成对抗网络'
            ],
            'career_paths': ['AI工程师', '算法工程师', '数据科学家', '研究员'],
            'salary_range': '25-50万',
            'companies': ['字节跳动', '阿里巴巴', '腾讯', '百度', '商汤科技']
        },
        {
            'id': 'blockchain',
            'name': '区块链技术',
            'description': '分布式账本、智能合约、加密货币、去中心化应用等区块链技术研究',
            'popularity': 78,
            'difficulty': 'high',
            'prospects': 'good',
            'keywords': ['智能合约', 'Solidity', 'Web3', 'DeFi', 'NFT'],
            'subfields': [
                '智能合约开发',
                '去中心化金融',
                '数字身份认证',
                '供应链管理',
                '数字货币'
            ],
            'career_paths': ['区块链工程师', 'Web3开发者', '智能合约审计师', '产品经理'],
            'salary_range': '20-40万',
            'companies': ['蚂蚁集团', '京东数科', '腾讯云', '华为', '币安']
        },
        {
            'id': 'cloud-computing',
            'name': '云计算与分布式系统',
            'description': '云原生、微服务、容器化、分布式架构等云计算技术研究',
            'popularity': 88,
            'difficulty': 'medium',
            'prospects': 'excellent',
            'keywords': ['Docker', 'Kubernetes', '微服务', 'AWS', 'Azure'],
            'subfields': [
                '容器编排',
                '服务网格',
                '云原生架构',
                '边缘计算',
                '无服务器计算'
            ],
            'career_paths': ['云架构师', 'DevOps工程师', '系统工程师', '技术专家'],
            'salary_range': '22-45万',
            'companies': ['阿里云', '腾讯云', '华为云', '亚马逊', '微软']
        },
        {
            'id': 'iot',
            'name': '物联网技术',
            'description': '传感器网络、边缘计算、智能硬件、工业互联网等物联网技术研究',
            'popularity': 72,
            'difficulty': 'medium',
            'prospects': 'good',
            'keywords': ['传感器', '嵌入式', 'MQTT', 'LoRa', '边缘计算'],
            'subfields': [
                '智能家居',
                '工业物联网',
                '智慧城市',
                '车联网',
                '农业物联网'
            ],
            'career_paths': ['物联网工程师', '嵌入式开发', '硬件工程师', '系统集成工程师'],
            'salary_range': '18-35万',
            'companies': ['小米', '华为', '海尔', '美的', '中兴通讯']
        },
        {
            'id': 'cybersecurity',
            'name': '网络安全',
            'description': '信息安全、网络防护、密码学、安全审计等网络安全技术研究',
            'popularity': 85,
            'difficulty': 'high',
            'prospects': 'excellent',
            'keywords': ['渗透测试', '漏洞挖掘', '加密算法', '防火墙', '入侵检测'],
            'subfields': [
                'Web安全',
                '移动安全',
                '云安全',
                '工控安全',
                '数据安全'
            ],
            'career_paths': ['安全工程师', '渗透测试工程师', '安全架构师', '安全顾问'],
            'salary_range': '20-40万',
            'companies': ['奇安信', '深信服', '启明星辰', '绿盟科技', '安恒信息']
        },
        {
            'id': 'big-data',
            'name': '大数据技术',
            'description': '数据挖掘、数据仓库、实时计算、数据可视化等大数据技术研究',
            'popularity': 82,
            'difficulty': 'medium',
            'prospects': 'good',
            'keywords': ['Hadoop', 'Spark', 'Kafka', 'Elasticsearch', 'Flink'],
            'subfields': [
                '数据挖掘',
                '实时计算',
                '数据仓库',
                '商业智能',
                '数据治理'
            ],
            'career_paths': ['大数据工程师', '数据分析师', 'BI工程师', '数据架构师'],
            'salary_range': '20-38万',
            'companies': ['阿里巴巴', '腾讯', '美团', '滴滴', '字节跳动']
        }
    ],
    'thesis_recommendations': [
        {
            'id': 'ai-recommendation',
            'title': '基于深度学习的个性化推荐系统',
            'category': 'ai-ml',
            'description': '结合用户行为数据和商品特征，构建深度神经网络模型，实现精准的个性化推荐',
            'difficulty': 4,
            'innovation': 4,
            'popularity': 5,
            'techStack': ['Python', 'TensorFlow', 'Pandas', 'Redis', 'MySQL'],
            'estimatedTime': '4-6个月',
            'outline': {
                'abstract': '本文提出了一种基于深度学习的个性化推荐系统...',
                'chapters': [
                    '绪论',
                    '相关技术研究',
                    '系统设计与实现',
                    '实验结果与分析',
                    '总结与展望'
                ],
                'keyPoints': [
                    '深度学习模型设计',
                    '用户画像构建',
                    '推荐算法优化',
                    '系统性能评估'
                ]
            },
            'requirements': {
                'prerequisites': ['机器学习基础', 'Python编程', '数据库知识'],
                'hardware': '支持GPU的计算机',
                'software': ['Python 3.8+', 'TensorFlow 2.x', 'Jupyter Notebook']
            },
            'references': [
                'Deep Learning for Recommender Systems',
                'Neural Collaborative Filtering',
                'Wide & Deep Learning for Recommender Systems'
            ]
        },
        {
            'id': 'blockchain-voting',
            'title': '基于区块链的电子投票系统',
            'category': 'blockchain',
            'description': '利用区块链技术的去中心化和不可篡改特性，设计安全可信的电子投票系统',
            'difficulty': 4,
            'innovation': 5,
            'popularity': 3,
            'techStack': ['Solidity', 'Web3.js', 'React', 'Node.js', 'IPFS'],
            'estimatedTime': '5-7个月',
            'outline': {
                'abstract': '本文设计并实现了一个基于区块链的电子投票系统...',
                'chapters': [
                    '绪论',
                    '区块链技术研究',
                    '系统架构设计',
                    '智能合约实现',
                    '系统测试与分析',
                    '总结与展望'
                ],
                'keyPoints': [
                    '智能合约设计',
                    '投票隐私保护',
                    '系统安全性分析',
                    '性能优化方案'
                ]
            },
            'requirements': {
                'prerequisites': ['区块链基础', 'Solidity编程', 'Web开发'],
                'hardware': '普通计算机',
                'software': ['Node.js', 'Truffle', 'Ganache', 'MetaMask']
            },
            'references': [
                'Blockchain-based E-voting System',
                'Smart Contracts for Voting Systems',
                'Privacy-preserving Blockchain Voting'
            ]
        },
        {
            'id': 'microservice-platform',
            'title': '基于微服务架构的在线学习平台',
            'category': 'cloud-computing',
            'description': '采用微服务架构设计，构建可扩展、高可用的在线学习平台',
            'difficulty': 3,
            'innovation': 3,
            'popularity': 4,
            'techStack': ['Spring Boot', 'Docker', 'Kubernetes', 'MySQL', 'Redis'],
            'estimatedTime': '4-5个月',
            'outline': {
                'abstract': '本文基于微服务架构设计并实现了在线学习平台...',
                'chapters': [
                    '绪论',
                    '微服务架构研究',
                    '系统需求分析',
                    '系统设计与实现',
                    '系统部署与测试',
                    '总结与展望'
                ],
                'keyPoints': [
                    '微服务拆分策略',
                    '服务间通信机制',
                    '容器化部署',
                    '系统监控与运维'
                ]
            },
            'requirements': {
                'prerequisites': ['Java编程', '数据库设计', '分布式系统'],
                'hardware': '8GB内存以上计算机',
                'software': ['JDK 11+', 'Docker', 'IntelliJ IDEA']
            },
            'references': [
                'Microservices Patterns',
                'Building Microservices',
                'Spring Boot in Action'
            ]
        }
    ],
    'thesis_inspiration': {
        'trending_topics': [
            {
                'topic': 'ChatGPT与大语言模型应用',
                'description': '探索大语言模型在各领域的应用潜力',
                'hotness': 98,
                'keywords': ['GPT', 'LLM', 'Transformer', 'NLP']
            },
            {
                'topic': '元宇宙技术栈研究',
                'description': 'VR/AR、区块链、AI在元宇宙中的融合应用',
                'hotness': 85,
                'keywords': ['VR', 'AR', '区块链', '数字孪生']
            },
            {
                'topic': '碳中和与绿色计算',
                'description': '利用技术手段实现节能减排和可持续发展',
                'hotness': 72,
                'keywords': ['绿色计算', '节能算法', '可持续发展']
            },
            {
                'topic': '量子计算与密码学',
                'description': '量子计算对传统密码学的挑战与机遇',
                'hotness': 68,
                'keywords': ['量子计算', '后量子密码', '量子算法']
            }
        ],
        'innovation_areas': [
            {
                'area': '跨学科融合',
                'description': '计算机技术与生物、医学、金融等领域的结合',
                'examples': ['生物信息学', '金融科技', '数字医疗']
            },
            {
                'area': '边缘智能',
                'description': '将AI能力下沉到边缘设备，实现实时智能处理',
                'examples': ['边缘AI芯片', '智能传感器', '车载计算']
            },
            {
                'area': '隐私计算',
                'description': '在保护数据隐私的前提下进行数据分析和机器学习',
                'examples': ['联邦学习', '同态加密', '差分隐私']
            }
        ],
        'research_methods': [
            {
                'method': '实证研究',
                'description': '通过实验和数据分析验证理论假设',
                'suitable_for': ['算法优化', '系统性能评估']
            },
            {
                'method': '设计科学',
                'description': '通过设计和构建系统来解决实际问题',
                'suitable_for': ['系统开发', '架构设计']
            },
            {
                'method': '案例研究',
                'description': '深入分析特定案例，总结经验和规律',
                'suitable_for': ['技术应用', '行业分析']
            }
        ]
    }
}