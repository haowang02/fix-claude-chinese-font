# 修复 Claude 网页中文字体渲染

在 macOS 上，[claude.ai](https://claude.ai) 的字体栈中包含 `"Hiragino Sans"`（冬青黑体），但系统默认会将其解析为**日文字形版本**，导致界面中的中文字符以日文字形渲染，出现笔形差异。本脚本通过注入 `@font-face` 别名，将 `"Hiragino Sans"` 重定向到 macOS 内置的 **Hiragino Sans GB（冬青黑体简体中文）**，解决这一问题。

![](./imgs/example.png)

## 问题说明

| 状态 | 字体解析结果 |
|---|---|
| 修复前 | `Hiragino Sans` → 日文字形（冬青角ゴシック） |
| 修复后 | `Hiragino Sans` → 中文字形（冬青黑体简体中文） |

受影响的典型汉字包括：`直`、`骨`、`角`、`令` 等，在日文字形下笔画与标准中文写法存在明显差异。

## 安装

点击下方链接，Tampermonkey 会自动弹出安装确认页面：

**[⬇ 点击安装脚本](https://raw.githubusercontent.com/haowang02/fix-claude-chinese-font/main/fix-claude-chinese-font.user.js)**

## 工作原理

脚本在页面加载最早阶段（`document-start`）注入以下 CSS：

```css
@font-face {
    font-family: "Hiragino Sans";
    src: local("HiraginoSansGB-W3"), local("Hiragino Sans GB W3");
    font-weight: normal;
}
@font-face {
    font-family: "Hiragino Sans";
    src: local("HiraginoSansGB-W6"), local("Hiragino Sans GB W6");
    font-weight: bold;
}
```
