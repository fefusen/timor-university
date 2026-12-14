# TIMOR University · 产品流程图 V1.0

本文件收录 PRD 的 18 张图。支持 Mermaid 的 Markdown 阅读器可直接预览，页码对应随附的 PDF 评审版。

## 编辑方法

1. 按图号打开下表链接的 `.mmd` 文件，在支持 Mermaid 的编辑器中修改。
2. 若维护本汇总文件，请同步更新下方同编号代码块。第 18 图使用 `erDiagram`，其余图使用 `flowchart`。
3. 导出图像后，在 Word 中选中对应的插图并使用“更改图片”，再导出 PDF。不同渲染器的布局可能略有差异。

图中的金额以 TIMOR 为单位，另有标注的除外。图 07 以实付 1,000 为例。图 14 按创世期参数展示。具体边界、预算上限和异常处理见 PRD 正文。

| 图号 | 独立源码                                                | PDF 页码 | 对应章节                               |
| ---- | ------------------------------------------------------- | -------: | -------------------------------------- |
| 01   | [业务全景](mermaid/01-业务全景.mmd)                     |        1 | TIMOR University Web3 大学产品需求文档 |
| 02   | [三端功能结构](mermaid/02-三端功能结构.mmd)             |        3 | 三端共用同一套课程、订单与账户记录     |
| 03   | [钱包注册与登录](mermaid/03-钱包注册与登录.mmd)         |        4 | 钱包签名、首次注册与会话               |
| 04   | [讲师认证与审核](mermaid/04-讲师认证与审核.mmd)         |        5 | 从学员账户申请讲师身份                 |
| 05   | [课程创建与发布](mermaid/05-课程创建与发布.mmd)         |        6 | 课程从草稿、审核到正式上架             |
| 06   | [课程购买与确认](mermaid/06-课程购买与确认.mmd)         |        7 | 兑换、授权与购买课程                   |
| 07   | [托管与分账](mermaid/07-托管与分账.mmd)                 |        8 | 托管期、自动结算与资金去向             |
| 08   | [退款与特殊申诉](mermaid/08-退款与特殊申诉.mmd)         |        9 | 普通退款与特殊申诉                     |
| 09   | [学习进度验证](mermaid/09-学习进度验证.mmd)             |       10 | 把有效学习记录换算为退款进度           |
| 10   | [免试与考试结课](mermaid/10-免试与考试结课.mmd)         |       11 | 免试与考试走两条结课路径               |
| 11   | [证书铸造与验证](mermaid/11-证书铸造与验证.mmd)         |       12 | 可转让证书与原始获证记录               |
| 12   | [代币分配与流转](mermaid/12-代币分配与流转.mmd)         |       13 | 固定发行与九项初始分配                 |
| 13   | [奖励递减与预算控制](mermaid/13-奖励递减与预算控制.mmd) |       14 | 奖励计算、递减与预算预留               |
| 14   | [单层邀请奖励](mermaid/14-单层邀请奖励.mmd)             |       15 | 邀请绑定与两次独立触发                 |
| 15   | [活动配置与审批](mermaid/15-活动配置与审批.mmd)         |       16 | 后台配置限时活动                       |
| 16   | [管理角色与权限](mermaid/16-管理角色与权限.mmd)         |       17 | 内部管理员和角色授权                   |
| 17   | [系统技术架构](mermaid/17-系统技术架构.mmd)             |       18 | 平台服务、钱包与合约如何协作           |
| 18   | [核心数据关系](mermaid/18-核心数据关系.mmd)             |       19 | 从订单追溯学习、发证与奖励             |

## 图 01　业务全景

```mermaid
flowchart TB
    N0["讲师入驻"]:::a
    N1["创建与审核课程"]:::n
    N2["上链后开放购买"]:::b
    N3["学员签名登录"]:::a
    N4["兑换或使用余额"]:::n
    N5["支付并托管"]:::b
    N6["获得结课证书"]:::g
    N7["学习并满足条件"]:::n
    N8["开通学习权限"]:::n
    N9["学员与邀请奖励"]:::g
    N10["讲师与平台分账"]:::g
    N11{"保护期结束<br/>无争议才结算"}:::d
    N0 --> N1
    N1 --> N2
    N2 --> N5
    N3 --> N4
    N4 --> N5
    N5 --> N8
    N8 --> N7
    N7 -->|"结算后"| N6
    N8 --> N11
    N11 --> N10
    N10 -->|"合资格"| N9
    classDef a fill:#183454,stroke:#183454,color:#FFFFFF
    classDef b fill:#ECF3FE,stroke:#96B5DA,color:#245896
    classDef d fill:#FFF1DB,stroke:#DFA75B,color:#854300
    classDef g fill:#E3F5F0,stroke:#79BDAF,color:#006B62
    classDef n fill:#F2F5F8,stroke:#B4C5D2,color:#163448
```

## 图 02　三端功能结构

```mermaid
flowchart TB
    N1["TIMOR University"]:::a
    N3["学员端"]:::b
    N4["讲师工作台"]:::b
    N5["运营管理端"]:::b
    N6["选课与支付<br/>兑换、订单、退款"]:::n
    N7["内容与发布<br/>课时、题库、版本"]:::n
    N8["审核与教务<br/>师生、课程、申诉"]:::n
    N9["学习与考试<br/>进度、补考、结课"]:::n
    N10["学员与数据<br/>进度、销量、完课率"]:::n
    N11["交易与运营<br/>分账、奖励、活动"]:::n
    N12["资产与邀请<br/>证书、奖励、记录"]:::g
    N13["收益与证书<br/>待结算、已到账"]:::g
    N14["治理与权限<br/>资金池、风控、审计"]:::g
    N1 --> N4
    N3 --> N6
    N4 --> N7
    N5 --> N8
    N6 --> N9
    N7 --> N10
    N8 --> N11
    N9 --> N12
    N10 --> N13
    N11 --> N14
    N1 --> N3
    N1 --> N5
    classDef a fill:#183454,stroke:#183454,color:#FFFFFF
    classDef b fill:#ECF3FE,stroke:#96B5DA,color:#245896
    classDef g fill:#E3F5F0,stroke:#79BDAF,color:#006B62
    classDef n fill:#F2F5F8,stroke:#B4C5D2,color:#163448
```

## 图 03　钱包注册与登录

```mermaid
flowchart TB
    N0["连接钱包"]:::a
    N1["请求一次性随机数"]:::n
    N2["钱包签名"]:::n
    N3["提示重新签名"]:::x
    N4{"验签与校验时效"}:::d
    N5["提交签名和原文"]:::n
    N6["填写资料及邀请码"]:::n
    N7{"账户已存在吗"}:::d
    N8["建立登录会话"]:::g
    N0 --> N1
    N1 --> N2
    N2 --> N5
    N5 --> N4
    N4 -->|"失败"| N3
    N4 -->|"通过"| N7
    N7 -->|"否"| N6
    N7 -->|"是"| N8
    N6 -->|"注册完成"| N8
    classDef a fill:#183454,stroke:#183454,color:#FFFFFF
    classDef d fill:#FFF1DB,stroke:#DFA75B,color:#854300
    classDef g fill:#E3F5F0,stroke:#79BDAF,color:#006B62
    classDef x fill:#FEF0EB,stroke:#E6A489,color:#934115
    classDef n fill:#F2F5F8,stroke:#B4C5D2,color:#163448
```

## 图 04　讲师认证与审核

```mermaid
flowchart TB
    N0["学员提交申请"]:::a
    N1{"资料完整吗"}:::d
    N2["教务人员审核"]:::n
    N3["补全后重新提交"]:::x
    N4["记录驳回理由"]:::x
    N5{"是否通过审核"}:::d
    N6["切换身份"]:::g
    N7["开放讲师工作台"]:::g
    N8["添加讲师身份"]:::b
    N0 --> N1
    N1 -->|"是"| N2
    N2 --> N5
    N5 -->|"否"| N4
    N4 --> N3
    N5 -->|"是"| N8
    N8 --> N7
    N7 --> N6
    N1 -->|"否"| N3
    N3 --> N0
    classDef a fill:#183454,stroke:#183454,color:#FFFFFF
    classDef b fill:#ECF3FE,stroke:#96B5DA,color:#245896
    classDef d fill:#FFF1DB,stroke:#DFA75B,color:#854300
    classDef g fill:#E3F5F0,stroke:#79BDAF,color:#006B62
    classDef x fill:#FEF0EB,stroke:#E6A489,color:#934115
    classDef n fill:#F2F5F8,stroke:#B4C5D2,color:#163448
```

## 图 05　课程创建与发布

```mermaid
flowchart TB
    N0["新建课程草稿"]:::a
    N1["编辑必修课时"]:::n
    N2{"是否考试"}:::d
    N3["退回修改"]:::x
    N4["提交课程审核"]:::n
    N5["配置题库和分数"]:::n
    N6["发布版本快照"]:::n
    N7{"审核通过吗"}:::d
    N8["登记失败可重试"]:::x
    N9["登记课程上链"]:::b
    N10["确认后上架"]:::g
    N11["发证及补贴审核"]:::g
    N0 --> N1
    N1 --> N2
    N5 --> N4
    N4 --> N7
    N7 -->|"是"| N6
    N6 --> N9
    N9 -->|"成功"| N10
    N10 --> N11
    N3 --> N0
    N2 -->|"是"| N5
    N2 -->|"免试"| N4
    N7 -->|"否"| N3
    N9 -->|"失败"| N8
    classDef a fill:#183454,stroke:#183454,color:#FFFFFF
    classDef b fill:#ECF3FE,stroke:#96B5DA,color:#245896
    classDef d fill:#FFF1DB,stroke:#DFA75B,color:#854300
    classDef g fill:#E3F5F0,stroke:#79BDAF,color:#006B62
    classDef x fill:#FEF0EB,stroke:#E6A489,color:#934115
    classDef n fill:#F2F5F8,stroke:#B4C5D2,color:#163448
```

## 图 06　课程购买与确认

```mermaid
flowchart TB
    N0["课程详情"]:::a
    N1{"已有有效权益吗"}:::d
    N2["进入学习"]:::g
    N3["兑换 TIMOR"]:::b
    N4{"余额充足吗"}:::d
    N5["审核订单与授权"]:::n
    N6["失败或拒签<br/>保留订单可重新确认"]:::x
    N7{"链上确认成功吗"}:::d
    N8["钱包提交购课交易"]:::b
    N9["同步记录"]:::n
    N10["资金托管生效"]:::g
    N11["开通学习权限"]:::g
    N0 --> N1
    N1 -->|"是"| N2
    N1 -->|"否"| N4
    N4 -->|"否"| N3
    N4 -->|"是"| N5
    N5 --> N8
    N8 --> N7
    N7 -->|"否"| N6
    N7 -->|"是"| N10
    N10 --> N11
    N10 --> N9
    N3 -->|"兑换成功"| N4
    classDef a fill:#183454,stroke:#183454,color:#FFFFFF
    classDef b fill:#ECF3FE,stroke:#96B5DA,color:#245896
    classDef d fill:#FFF1DB,stroke:#DFA75B,color:#854300
    classDef g fill:#E3F5F0,stroke:#79BDAF,color:#006B62
    classDef x fill:#FEF0EB,stroke:#E6A489,color:#934115
    classDef n fill:#F2F5F8,stroke:#B4C5D2,color:#163448
```

## 图 07　托管与分账

```mermaid
flowchart TB
    N0["实付 1,000"]:::a
    N1["合约托管"]:::b
    N2{"已申请退款吗"}:::d
    N3["原路退回 1,000"]:::g
    N4{"符合普通退款吗"}:::d
    N5["等待保护期结束"]:::n
    N6["冻结并人工复核"]:::x
    N7{"存在有效争议吗"}:::d
    N8["执行分账"]:::b
    N9["激励与储备 100<br/>讲师 20、学员 30、生态 50"]:::g
    N10["平台分成 100"]:::g
    N11["讲师收入 800"]:::g
    N0 --> N1
    N1 --> N2
    N4 -->|"是"| N3
    N4 -->|"否"| N5
    N7 -->|"是"| N6
    N7 -->|"否"| N8
    N8 --> N11
    N2 -->|"否"| N5
    N2 -->|"是"| N4
    N8 --> N10
    N8 --> N9
    N5 --> N7
    classDef a fill:#183454,stroke:#183454,color:#FFFFFF
    classDef b fill:#ECF3FE,stroke:#96B5DA,color:#245896
    classDef d fill:#FFF1DB,stroke:#DFA75B,color:#854300
    classDef g fill:#E3F5F0,stroke:#79BDAF,color:#006B62
    classDef x fill:#FEF0EB,stroke:#E6A489,color:#934115
    classDef n fill:#F2F5F8,stroke:#B4C5D2,color:#163448
```

## 图 08　退款与特殊申诉

```mermaid
flowchart TB
    N0["用户申请售后"]:::a
    N1{"普通退款符合吗"}:::d
    N2["托管原路退回"]:::g
    N3["不通过告知理由"]:::x
    N4["人工审核证据"]:::n
    N5["撤销权益与待发奖"]:::g
    N6["托管退款"]:::b
    N7{"订单已结算吗"}:::d
    N8["风险储备赔付"]:::b
    N9["关闭权益"]:::g
    N10["登记处理结果"]:::n
    N11["关权益，保留资产"]:::g
    N0 --> N1
    N1 -->|"是"| N2
    N2 --> N5
    N1 -->|"申诉"| N4
    N4 -->|"驳回"| N3
    N4 -->|"通过"| N7
    N7 -->|"否"| N6
    N7 -->|"是"| N8
    N6 --> N9
    N9 --> N10
    N8 --> N11
    N11 --> N10
    classDef a fill:#183454,stroke:#183454,color:#FFFFFF
    classDef b fill:#ECF3FE,stroke:#96B5DA,color:#245896
    classDef d fill:#FFF1DB,stroke:#DFA75B,color:#854300
    classDef g fill:#E3F5F0,stroke:#79BDAF,color:#006B62
    classDef x fill:#FEF0EB,stroke:#E6A489,color:#934115
    classDef n fill:#F2F5F8,stroke:#B4C5D2,color:#163448
```

## 图 09　学习进度验证

```mermaid
flowchart TB
    N0["播放或阅读"]:::a
    N1{"属于必修内容吗"}:::d
    N2["选修或试看<br/>不计入退款进度"]:::n
    N3["视频合并观看区间"]:::n
    N4{"按课时类型取数"}:::d
    N5["图文核验有效阅读"]:::n
    N6["视频覆盖率"]:::b
    N7["按时长累计进度"]:::b
    N8["阅读完成比例"]:::b
    N9["继续未完成课时"]:::x
    N10{"全部必修达标吗"}:::d
    N11["进入结课判断"]:::g
    N0 --> N1
    N1 -->|"否"| N2
    N1 -->|"是"| N4
    N4 -->|"视频"| N3
    N4 -->|"图文"| N5
    N3 --> N6
    N5 --> N8
    N6 --> N7
    N8 --> N7
    N7 --> N10
    N10 -->|"否"| N9
    N10 -->|"是"| N11
    classDef a fill:#183454,stroke:#183454,color:#FFFFFF
    classDef b fill:#ECF3FE,stroke:#96B5DA,color:#245896
    classDef d fill:#FFF1DB,stroke:#DFA75B,color:#854300
    classDef g fill:#E3F5F0,stroke:#79BDAF,color:#006B62
    classDef x fill:#FEF0EB,stroke:#E6A489,color:#934115
    classDef n fill:#F2F5F8,stroke:#B4C5D2,color:#163448
```

## 图 10　免试与考试结课

```mermaid
flowchart TB
    N0["完成全部必修"]:::a
    N1{"该版本是否免试"}:::d
    N2["抽题并提交"]:::n
    N3["检查订单状态"]:::n
    N4["确认完课"]:::g
    N5{"成绩达标吗"}:::d
    N6{"已结算或免费吗"}:::d
    N7["核验发放资格"]:::b
    N8["发放完课 NFT"]:::g
    N9["等待到期或解冻"]:::n
    N10{"付费且符合奖励吗"}:::d
    N11["发放 TIMOR"]:::g
    N0 --> N1
    N1 -->|"否"| N2
    N1 -->|"是"| N4
    N2 --> N5
    N5 -->|"是"| N4
    N4 --> N3
    N3 --> N6
    N6 -->|"否"| N9
    N6 -->|"是"| N7
    N7 --> N8
    N7 --> N10
    N10 -->|"是"| N11
    N5 -->|"未过补考"| N2
    N9 --> N6
    classDef a fill:#183454,stroke:#183454,color:#FFFFFF
    classDef b fill:#ECF3FE,stroke:#96B5DA,color:#245896
    classDef d fill:#FFF1DB,stroke:#DFA75B,color:#854300
    classDef g fill:#E3F5F0,stroke:#79BDAF,color:#006B62
    classDef n fill:#F2F5F8,stroke:#B4C5D2,color:#163448
```

## 图 11　证书铸造与验证

```mermaid
flowchart TB
    N0["发布或结课达标"]:::a
    N1["生成唯一签发键"]:::n
    N2{"是否已经铸造"}:::d
    N3["失败先查询再补发"]:::x
    N4["平台代付铸造"]:::b
    N5["返回已有证书"]:::g
    N6["转移 NFT 所有权"]:::b
    N7["记录首次获证人"]:::g
    N8["公开验证页"]:::b
    N9["查询当前持有人"]:::n
    N10["核对原始签发记录"]:::n
    N11["展示两种身份及状态"]:::g
    N0 --> N1
    N1 --> N2
    N4 -->|"失败"| N3
    N4 -->|"确认"| N7
    N7 --> N6
    N7 --> N8
    N5 --> N8
    N6 --> N9
    N9 --> N10
    N10 --> N11
    N8 --> N11
    N2 -->|"是"| N5
    N2 -->|"否"| N4
    classDef a fill:#183454,stroke:#183454,color:#FFFFFF
    classDef b fill:#ECF3FE,stroke:#96B5DA,color:#245896
    classDef d fill:#FFF1DB,stroke:#DFA75B,color:#854300
    classDef g fill:#E3F5F0,stroke:#79BDAF,color:#006B62
    classDef x fill:#FEF0EB,stroke:#E6A489,color:#934115
    classDef n fill:#F2F5F8,stroke:#B4C5D2,color:#163448
```

## 图 12　代币分配与流转

```mermaid
flowchart TB
    N1["固定发行 1,000 万"]:::a
    N3["销售及流动性<br/>200 万＋150 万"]:::n
    N4["两类激励与活动<br/>150＋150＋30＋20 万"]:::n
    N5["生态、团队、风险<br/>各 100 万"]:::n
    N6["一级市场兑换<br/>二级储备暂不启用"]:::b
    N7["讲师与学员奖励<br/>含活动及邀请"]:::g
    N8["风险储备<br/>特殊退款赔付"]:::n
    N9["用户钱包"]:::b
    N10["支付课程订单"]:::b
    N11["结算与分配"]:::g
    N12["讲师和平台 90%"]:::g
    N13["补充激励池 5%"]:::g
    N14["补充生态储备 5%"]:::g
    N1 --> N4
    N3 --> N6
    N4 --> N7
    N5 --> N8
    N6 --> N9
    N7 -->|"可再购"| N10
    N9 --> N10
    N10 --> N11
    N11 --> N14
    N1 --> N3
    N1 --> N5
    N11 --> N12
    N11 --> N13
    classDef a fill:#183454,stroke:#183454,color:#FFFFFF
    classDef b fill:#ECF3FE,stroke:#96B5DA,color:#245896
    classDef g fill:#E3F5F0,stroke:#79BDAF,color:#006B62
    classDef n fill:#F2F5F8,stroke:#B4C5D2,color:#163448
```

## 图 13　奖励递减与预算控制

```mermaid
flowchart TB
    N0["业务事件达标"]:::a
    N1["去重并确定阶段"]:::n
    N2["按实付计算基础额"]:::n
    N3["驳回并记录原因"]:::x
    N4{"通过风控吗"}:::d
    N5["应用活动与封顶"]:::n
    N6["暂停新增名额"]:::n
    N7{"预算是否可用"}:::d
    N8["预留额度与版本"]:::b
    N9["取消并释放预留"]:::x
    N10{"结算条件成立吗"}:::d
    N11["发放并核销"]:::g
    N0 --> N1
    N1 --> N2
    N2 --> N5
    N5 --> N4
    N4 -->|"否"| N3
    N4 -->|"是"| N7
    N7 -->|"否"| N6
    N7 -->|"是"| N8
    N10 -->|"退款"| N9
    N10 -->|"是"| N11
    N8 --> N10
    classDef a fill:#183454,stroke:#183454,color:#FFFFFF
    classDef b fill:#ECF3FE,stroke:#96B5DA,color:#245896
    classDef d fill:#FFF1DB,stroke:#DFA75B,color:#854300
    classDef g fill:#E3F5F0,stroke:#79BDAF,color:#006B62
    classDef x fill:#FEF0EB,stroke:#E6A489,color:#934115
    classDef n fill:#F2F5F8,stroke:#B4C5D2,color:#163448
```

## 图 14　单层邀请奖励

```mermaid
flowchart TB
    N0["分享专属邀请链接"]:::a
    N1["新用户注册时绑定"]:::n
    N2{"有效且非自邀吗"}:::d
    N3["首笔有效付费结算"]:::n
    N4["锁定直接邀请人"]:::b
    N5["无邀请奖励"]:::x
    N6["购课部分 3%"]:::n
    N7["首次付费完课<br/>对应订单已结算"]:::n
    N8["完课部分 1%"]:::n
    N9["核算购课金额"]:::b
    N10["累计最高 40<br/>按每位受邀人封顶"]:::g
    N11["核算完课金额"]:::b
    N0 --> N1
    N1 --> N2
    N4 --> N3
    N4 --> N7
    N3 --> N6
    N7 --> N8
    N6 --> N9
    N9 --> N10
    N8 --> N11
    N11 --> N10
    N2 -->|"否"| N5
    N2 -->|"是"| N4
    classDef a fill:#183454,stroke:#183454,color:#FFFFFF
    classDef b fill:#ECF3FE,stroke:#96B5DA,color:#245896
    classDef d fill:#FFF1DB,stroke:#DFA75B,color:#854300
    classDef g fill:#E3F5F0,stroke:#79BDAF,color:#006B62
    classDef x fill:#FEF0EB,stroke:#E6A489,color:#934115
    classDef n fill:#F2F5F8,stroke:#B4C5D2,color:#163448
```

## 图 15　活动配置与审批

```mermaid
flowchart TB
    N0["运营新建活动"]:::a
    N1["配置对象与预算"]:::n
    N2["预览边界样例"]:::n
    N3["退回调整"]:::x
    N4{"独立审批通过吗"}:::d
    N5["提交活动版本"]:::n
    N6["暂停或结束"]:::n
    N7["到时上线"]:::b
    N8["保留已确认名额"]:::g
    N9["不新增预留"]:::x
    N10{"资格与余额充足吗"}:::d
    N11["预留、发放与对账"]:::g
    N0 --> N1
    N1 --> N2
    N2 --> N5
    N5 --> N4
    N4 -->|"否"| N3
    N3 --> N0
    N4 -->|"是"| N7
    N7 --> N6
    N7 --> N10
    N10 -->|"否"| N9
    N10 -->|"是"| N11
    N8 --> N11
    N6 --> N8
    classDef a fill:#183454,stroke:#183454,color:#FFFFFF
    classDef b fill:#ECF3FE,stroke:#96B5DA,color:#245896
    classDef d fill:#FFF1DB,stroke:#DFA75B,color:#854300
    classDef g fill:#E3F5F0,stroke:#79BDAF,color:#006B62
    classDef x fill:#FEF0EB,stroke:#E6A489,color:#934115
    classDef n fill:#F2F5F8,stroke:#B4C5D2,color:#163448
```

## 图 16　管理角色与权限

```mermaid
flowchart TB
    N0["授权人邀请"]:::a
    N1["管理员激活并验证"]:::n
    N2["关联一个或多角色"]:::b
    N3["菜单与按钮"]:::n
    N4["业务权限及范围"]:::n
    N5["接口操作"]:::n
    N6["拒绝并记录"]:::x
    N7{"服务端校验通过吗"}:::d
    N8{"涉及链上资金吗"}:::d
    N9["记录审计日志"]:::g
    N10["按授权执行"]:::g
    N11["独立多签审批"]:::b
    N0 --> N1
    N1 --> N2
    N2 --> N5
    N5 --> N4
    N4 --> N3
    N4 --> N7
    N7 -->|"否"| N6
    N7 -->|"是"| N8
    N11 -->|"批准后"| N10
    N10 --> N9
    N8 -->|"是"| N11
    N8 -->|"否"| N10
    classDef a fill:#183454,stroke:#183454,color:#FFFFFF
    classDef b fill:#ECF3FE,stroke:#96B5DA,color:#245896
    classDef d fill:#FFF1DB,stroke:#DFA75B,color:#854300
    classDef g fill:#E3F5F0,stroke:#79BDAF,color:#006B62
    classDef x fill:#FEF0EB,stroke:#E6A489,color:#934115
    classDef n fill:#F2F5F8,stroke:#B4C5D2,color:#163448
```

## 图 17　系统技术架构

```mermaid
flowchart TB
    N0["学员端与讲师端"]:::a
    N1["业务 API 与权限"]:::b
    N2["平台管理端"]:::a
    N3["用户钱包"]:::b
    N4["应用服务<br/>教务、订单、风控"]:::n
    N5["数据库与媒体存储"]:::n
    N6["单条 EVM 测试链"]:::b
    N7["事件索引与对账"]:::n
    N8["异步执行器<br/>发证、奖励、结算"]:::n
    N9["代币与一级销售"]:::g
    N10["课程与资金托管"]:::g
    N11["奖励与 NFT 合约"]:::g
    N0 --> N1
    N2 --> N1
    N0 --> N3
    N3 --> N6
    N1 --> N4
    N4 --> N5
    N6 -->|"事件"| N7
    N7 -->|"回写"| N4
    N5 --> N8
    N6 --> N9
    N6 --> N10
    N6 --> N11
    N8 -->|"受限交易"| N6
    classDef a fill:#183454,stroke:#183454,color:#FFFFFF
    classDef b fill:#ECF3FE,stroke:#96B5DA,color:#245896
    classDef g fill:#E3F5F0,stroke:#79BDAF,color:#006B62
    classDef n fill:#F2F5F8,stroke:#B4C5D2,color:#163448
```

## 图 18　核心数据关系

```mermaid
erDiagram
    USERS {
        string user_id PK
        string wallet
    }
    ORDERS {
        string order_id PK
        string user_id FK
        string version_id FK
    }
    VERSIONS {
        string version_id PK
        string course_id FK
    }
    INVITES {
        string invite_id PK
        string invitee_id FK
    }
    ENROLLMENTS {
        string enrollment_id PK
        string order_id FK
    }
    LESSONS {
        string lesson_id PK
        string version_id FK
    }
    REFUNDS {
        string refund_id PK
        string order_id FK
    }
    COMPLETIONS {
        string completion_id PK
        string enrollment_id FK
    }
    PROGRESS {
        string progress_id PK
        string lesson_id FK
        string enrollment_id FK
    }
    ISSUES {
        string issue_id PK
        string source_key
    }
    CERTIFICATES {
        string token_id PK
        string issue_id FK
    }
    PAYOUTS {
        string payment_id PK
        string issue_id FK
    }
    USERS ||--o{ ORDERS : "下单"
    USERS ||--o| INVITES : "被邀请"
    VERSIONS ||--o{ ORDERS : "售出"
    VERSIONS ||--o{ LESSONS : "包含"
    ORDERS ||--o| ENROLLMENTS : "开通"
    ENROLLMENTS ||--o| COMPLETIONS : "完成"
    LESSONS ||--o{ PROGRESS : "学习"
    ORDERS ||--o{ REFUNDS : "申诉"
    ENROLLMENTS ||--o{ PROGRESS : "跟踪"
    COMPLETIONS ||--o{ ISSUES : "触发"
    ISSUES ||--o| CERTIFICATES : "铸造"
    ISSUES ||--o| PAYOUTS : "发币"
```
