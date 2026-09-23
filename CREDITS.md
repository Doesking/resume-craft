# 致谢与来源说明 / Credits & Attributions

本项目 **ResumeCraft（简历工坊）** 为 **原创单文件实现**，采用 [MIT License](./LICENSE) 开源发布。  
发布本文件的目的：**说明借鉴了什么、调用了什么、如何避免版权纠纷**，并欢迎社区在此基础上继续改进。

---

## 一、原创性声明

| 项目 | 说明 |
|------|------|
| 源码 | `index.html` 内 HTML / CSS / JavaScript **全部为本仓库原创编写**，未复制其他项目的受版权保护的代码或模板文件 |
| 简历模板视觉 | 清爽 / 现代 / 经典 / 极简 / 侧栏 / 时间线 / 杂志 / 头条等 8 套版式均为 **原创新绘** |
| 文案 | 示例简历、例句库、面试题要点、润色规则为 **原创撰写**（虚构人物，仅供演示） |
| 导出 | Word（OOXML + ZIP）为 **自研最小实现**，未引入 docx 生成库 |
| 图标 | 内联 **手写 stroke SVG**，造型思路参考 Feather / Lucide（ISC）一类线性图标语言，**非直接拷贝其图标文件** |
| 字体 | 仅使用系统字体栈（如 PingFang SC、Microsoft YaHei、system-ui 等），**未打包第三方字体** |

---

## 二、依赖与调用（请知悉）

**ResumeCraft 运行时不调用任何第三方 API，也不加载任何第三方 JS/CSS CDN。**

### 2.1 运行时（纯浏览器能力）

| 能力 | 用途 | 备注 |
|------|------|------|
| `localStorage` | 简历与设置本地持久化 | 数据不出本机 |
| `FileReader` / `Blob` / `URL` | 导入文本、导出下载 | |
| `DecompressionStream` | 解析 `.docx`（ZIP deflate） | 需较新浏览器 |
| `Canvas` | 证件照压缩 | |
| `Clipboard` / `execCommand` | 复制求职信等 | |
| `window.print` | 打印 / 另存 PDF | |
| 浏览器打印样式 `@page` | A4 简历输出 | |

### 2.2 构建与运行

| 项 | 说明 |
|----|------|
| 构建 | **无**（零构建、零依赖、单文件） |
| Node / npm 包 | **不依赖** |
| 外部字体 / CDN / 统计埋点 | **不使用** |

### 2.3 可选的「投递助手」说明（重要）

「投递助手」**不会**联网投递简历，也 **不会** 调用 OpenAI 或任何模型 API。

它只做一件事：**在本地生成配置文本**，供你手动复制到 **独立的开源工具**：

- [loks666/get_jobs](https://github.com/loks666/get_jobs)（工作无忧）— **其代码未包含在本仓库中**，使用须遵守该仓库自身的许可与服务条款  
- 配置模板里出现的 `BASE_URL=https://api.openai.com` 等，仅是 **get_jobs 的示例配置字段**，与 ResumeCraft 无关；你也可以不填 AI 相关字段  
- 企业微信机器人 URL 同理，仅为 get_jobs 可能用到的占位符  

**ResumeCraft 自身始终离线可用。**

---

## 三、设计与产品思想借鉴（未复制代码）

下列开源项目在 **产品思路、简历写作方法、信息架构** 上给过启发。  
我们 **只吸收公开讨论中的通用最佳实践**，**未复制其源码、未再分发其模板文件**：

| 项目 | 借鉴点 | 链接 |
|------|--------|------|
| geekcompany/ResumeSample | FAB 表达（做了什么 / 好在哪 / 效益）、量化与可追踪 | https://github.com/geekcompany/ResumeSample |
| dyweb/awesome-resume-for-chinese | 中文简历模板合集启发「多岗位多版式」 | https://github.com/dyweb/awesome-resume-for-chinese |
| visiky/resume | 多模板 + 主题色 + 模块自定义的产品形态 | https://github.com/visiky/resume |
| mmmlllnnn/ResumeCollection | 行业 / 岗位差异化排版 | https://github.com/mmmlllnnn/ResumeCollection |
| loks666/get_jobs | 投递关键词、打招呼语、平台配置的流程参考（配置生成器对接） | https://github.com/loks666/get_jobs |
| apachecn/Interview | 技能点与面试考察点对应关系的启发 | https://github.com/apachecn/Interview |
| reactive-resume/reactive-resume | 隐私优先、实时预览、多格式导出、自托管心智 | https://github.com/reactive-resume/reactive-resume |
| tidyresume / resuminator 等 | 本地优先、外观自定义、单双栏布局等交互范式 | 检索 “resume builder open source” |
| shadcn/ui、Ant Design、Linear 等 | 动效时长 / 缓动 / 按压反馈等 **通用交互规范**（非组件代码） | 见各自主仓库 |

> 图标风格词汇参考：[Feather](https://github.com/feathericons/feather) / [Lucide](https://github.com/lucide-icons/lucide)（ISC）。本仓库使用 **自绘路径**，未直接引入其图标资源包。

---

## 四、商标与第三方

- 「简历工坊」「ResumeCraft」为本项目名称，便于识别。  
- 文中出现的 Boss 直聘、猎聘、51job、智联、GitHub、Word、WPS 等名称归其各自权利人所有，仅作 **功能兼容性/流程说明**，不表示任何官方合作或背书。  
- 示例中的公司名、人名、邮箱、链接均为 **虚构**，若与真实主体重合属巧合。

---

## 五、如何避免版权纠纷（给贡献者）

1. **不要**把其他仓库的模板 `.tex` / 主题包 / 专有字体 / 商用素材直接拷进本仓库。  
2. 需要灵感时，**重写实现**，并在 PR 描述里写清「参考了哪里、改了什么」。  
3. 新增第三方资源前：确认许可证兼容 **MIT**，并在本文件「依赖与调用」中登记。  
4. 示例简历请使用 **虚构人物**，不要塞入真实身份证号、手机号或密钥。  
5. 若认为本项目某处与您的作品存在重合并希望处理，请开 Issue，我们会在核实后修改或下架相关内容。

---

## 六、License

代码与文档默认遵循 [MIT License](./LICENSE)。  
你可以在保留版权与许可声明的前提下自由使用、修改、分发；**请勿将本项目宣称为官方商业简历服务**。
