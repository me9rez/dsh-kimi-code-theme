[English](README.en.md) | 中文

# dsh-kimi-code-theme

把 DeepSeek Harness（DSH）Web 界面的配色与几何比例改成 Kimi Code 风格的主题插件。当前版本：0.2.0。

## 效果预览

- **浅色**：白色画布、`#f5f5f5` 次级表面、`#f9fbfc` 侧栏、KMBlue `#1783ff` 强调色、近黑主控件。
- **深色**：`#121212` 画布、`#1f1f1f` / `#292929` 层级、`#0d0d0d` 侧栏、`#1a88ff` 强调色。
- 外观设置里的「浅色 / 深色」照常生效：每个 token 都提供 light 与 dark 两个值，不是只覆盖其中一套。

## 改了什么

一个 `ctx.theme.overrideTokens` 覆盖层，共 **157 个** `--dsw-*` / `--shiki-*` token：

- 表面、遮罩、边框、文字与品牌色、链接色
- 状态色（error / success / warn / done / business）
- 按钮、hover、switch、外观选中态等控件
- 卡片、菜单、tooltip、toast、hovercard
- Markdown、JSON 树、代码块，以及 Shiki 语法高亮（GitHub 浅色/深色梯度）
- diff 行底色与标记、图表与插画填充、滚动条
- 圆角尺度：`4 / 6 / 8 / 12 / 16 px`

另有一小段 CSS，通过 DSH 稳定的 `data-*` 语义属性定位（不依赖构建哈希类名，可承受普通版本升级）：

- 文本选中背景改为蓝色水洗（浅色 0.22 / 深色 0.28 透明度）
- 视口宽度 ≥ 1280px 时，会话正文列默认宽 **760px**；手动拖动后的宽度仍然优先并被记住
- 输入框卡片：32px 超椭圆圆角、与消息列齐宽、底部贴近窗口 2px
- 聊天头部：由 76px 的块压成更安静的一行
- 用户消息前留白改为 **28px**（原为 12px）

## 不包含

- **字体**由 `dsh-better-fonts` 负责，本插件不改字体栈。
- **220px 侧栏宽度**属于独立的 `dsh-kimi-layout` 插件，本插件不包含；未安装它时侧栏保持 DSH 默认宽度。

## 安装

不需要 clone 仓库。在 DSH 侧栏打开 **插件 → 添加插件 → 安装第三方插件**，直接填入 Git 仓库 spec：

```text
github:me9rez/dsh-kimi-code-theme
```

也可以填完整 Git 地址，例如 `https://github.com/me9rez/dsh-kimi-code-theme`、`git+https://github.com/me9rez/dsh-kimi-code-theme.git` 或 `git@github.com:me9rez/dsh-kimi-code-theme.git`。

让 Agent 安装时，使用 `plugin_manager` 的 `install_bundle`，`target` 传上面任意一种 spec 即可。

安装后若界面没有变化，刷新 Web 页面即可。

## 使用与卸载

- 在外观设置中切换「浅色 / 深色」，即可看到对应的 Kimi Code 配色。
- 在插件管理中禁用或移除本插件，即可恢复 DSH 原始配色；卸载时注入的样式节点会一并清理。

## 许可证

MIT
