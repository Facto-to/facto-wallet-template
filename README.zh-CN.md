# Grok Bot 里的 Facto 钱包

[English](README.md)

直接在 Grok Bot 聊天里打开的卡包。它会列出你在 Facto 保存的每一张卡，告诉你一笔消费刷哪张返现最多，以及因此多赚了多少。这个仓库包含钱包的源码，以及 Bot 制作钱包时遵循的说明。

![使用示例数据的四个页面，依次是我的卡、多赚了多少、值得一看和单张卡](docs/screens-zh.png)

<sub>图中为示例数据，返现比例和活动可能已经变化。</sub>

## 功能

- **我的卡** 用真实卡面叠放，平时用的卡在最前面，上方提示现在该用哪张。点开一张卡，可以看到消费、返现比例、上限和活动。
- **多赚了多少** 显示这个月比一直用平时那张卡多拿了多少返现。
- **值得一看** 列出活动和剩余额度、有变化的权益，以及每张卡在哪些地方返得更多。
- **设置** 管理地区、货币、时区、提醒，以及 Bot 可以做什么。
- 不离开聊天就能记一笔消费，也可以撤销。
- 支持中文和英文。

## 工作原理

```
Grok Bot ──读取──▶ template/wallet-page.md ──下载──▶ dist/facto-wallet.canvas.tsx（固定的一次提交，核对 sha256）
   │
   └─发布──▶ 用户聊天里的私有 Page ──调用──▶ Facto，使用用户自己的连接
```

钱包是一个 Grok Page，也就是一个只能从 `grok/canvas` 引入内容的 React 文件。它没有自己的服务器，也不保存数据。所有数字都在 Page 打开时从 Facto 读取，保存任何内容之前，Grok 都会先问用户。

Bot 只改文件里三处有标记的地方。

| 标记 | 填什么 |
|---|---|
| `// pictures` | 用户卡片的图片名，最多 20 个 |
| `// language 1 of 2` | `"zh"` 或 `"en"`，决定钱包自身的文字 |
| `// language 2 of 2` | 同样的语言，决定 Facto 返回的文字 |

## 快速开始

### 使用钱包

你需要 Grok Bot 和 Facto 连接。如果 Bot 还没有连接 Facto，先添加下面这个自定义连接器并登录。

```
https://facto-agent-beta.vercel.app/mcp
```

然后把 [`template/wallet-page.md`](template/wallet-page.md) 的内容作为技能交给 Bot，再让它打开你的钱包。

### 在电脑上预览

需要 Node.js 20 或更高版本。

```bash
git clone https://github.com/Facto-to/facto-wallet-template.git
cd facto-wallet-template
npm install
npm run preview
```

中文版在 <http://localhost:4173>，英文版在 <http://localhost:4173/?lang=en>。预览使用虚构数据，不需要账号，也不会保存任何内容。卡面图片来自 Facto 网站，没有网络时会显示卡名。

预览用一个简单的替身代替 Grok 的组件，所以滚动、键盘和关闭 Page 的表现要在真实应用里检查。

## 目录

| 路径 | 内容 |
|---|---|
| `src/wallet.canvas.tsx` | 用来阅读和修改的源码 |
| `dist/facto-wallet.canvas.tsx` | Bot 下载的打包文件，请勿手动修改 |
| `dist/SHA256SUMS` | 打包文件的校验值 |
| `template/wallet-page.md` | Bot 制作 Page 时遵循的说明 |
| `preview/` | 示例数据和 `grok/canvas` 的替身 |
| `scripts/` | 打包、检查和预览脚本 |

## 开发

| 命令 | 作用 |
|---|---|
| `npm run preview` | 用示例数据打开钱包，刷新后重新打包 |
| `npm run build` | 从 `src/` 生成 `dist/`，并显示校验值 |
| `npm run check` | `dist/` 过期、缺少标记，或用了 Grok 拒绝的写法时报错 |

Grok 会拒绝使用 `innerHTML`、`setAttribute`、`matchMedia`、`prefers-color-scheme`、`fetch` 或 `<form>` 的 Page。这份清单来自我们自己的测试，可能不完整，也可能变化。

### 发布新版本

1. 修改 `src/wallet.canvas.tsx`，运行 `npm run build`，提交 `src/` 和 `dist/`。
2. 在 `template/wallet-page.md` 里，把地址换成这次提交的完整哈希，并更新校验值。
3. 运行 `npm run check`，再提交一次。

地址指向某一次提交，所以之后 `main` 上的改动不会意外影响到 Bot。Bot 还会核对校验值，内容不同就拒绝使用。已经在用户聊天里的钱包保持原样，直到用户让 Bot 重新制作。

## 隐私

- 源码里没有个人数据，Page 只有用户自己能看到。
- Page 只通过用户在 Grok 里授权的连接与 Facto 通信。
- 提交 issue 时，请不要附上卡号、账户信息或自己钱包的截图。

## 限制

- 钱包只显示四种常见付款的返现比例，分别是 $50 线下消费、$40 外卖、$30 打车和 $20 AI 订阅。其他金额请直接问 Bot。
- 添加卡片或更改等级需要在聊天里完成。
- 返现金额根据公开条款估算，实际到账以发卡方为准。

## 参与贡献

欢迎提交 issue 和 pull request。提交前请运行 `npm run build` 和 `npm run check`。如果改动看得见，请附上预览截图。

## 许可证

目前还没有选定许可证，因此保留所有权利。你可以在这里阅读代码，使用或改编需要得到 Facto 许可。来自 Lucide 的图标遵循其自身的许可证，见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

卡片名称、卡面设计和标志归各自所有者所有。Facto 与各发卡方、卡组织和 Grok 的开发方没有隶属或背书关系。
