# 本地安装指南（v666.0.0）

这份文档是给你自己电脑安装这个"改好的本地定制版插件"用的。

这次准备的版本号是：`666.0.0`

## 先说最重要的结论

OpenCode 官方文档对"本地插件目录自动加载"的说法是：

- 全局目录：`~/.config/opencode/plugins/`
- 项目目录：`.opencode/plugins/`
- 自动加载对象：**JavaScript 或 TypeScript 文件**

大白话就是：**这个目录会自动扫顶层的 `.js/.ts` 插件文件，不是把一个插件包文件夹整个当插件来自动加载。**

所以这次正确安装方式分成两种：

1. **方式 A：单文件自动加载**（最贴近官方"本地插件目录"用法）
2. **方式 B：在 `opencode.json` 里显式引用本地目录或本地文件**（适合完整解压后的插件包）

如果你想最稳、最不绕，**推荐优先用方式 B**。

## 你会拿到什么

先把两个容易混的词说清楚：

- **构建**：把 TypeScript 编译成可运行的 JavaScript 产物，命令是 `npm run build`
- **打包**：把这个插件整理成一个 npm 安装包 `.tgz` 文件，命令是 `npm pack`

大白话就是：

- 只执行 `npm run build`，你会看到 `dist/`，**不会**看到 `.tgz`
- 要拿到 `opencode-openai-codex-key-666.0.0.tgz`，还得再执行一次 `npm pack`

如果你是从源码仓库自己本地出包，建议按这个顺序执行：

```bash
npm run build
npm pack
```

执行完以后你会拿到两类东西：

- 构建产物：`dist/`
- 安装包：`opencode-openai-codex-key-666.0.0.tgz`

打包完成后，仓库根目录会出现一个 npm 安装包：

- `opencode-openai-codex-key-666.0.0.tgz`

这个文件就是你最方便保存、复制、归档的"安装包"。

另外，仓库里本身也有完整构建产物：

- 构建产物目录：`dist/`
- 插件入口文件：`dist/index.js`

## 你的 Windows 路径

**重要提示**：`opencode.json` 是 JSON 配置文件，**不支持** `%USERPROFILE%` 这种环境变量写法，必须用**绝对路径**。

Windows 下你的实际路径通常是：

- `C:\Users\<你的用户名>\.config\opencode\plugins`
- `C:\Users\<你的用户名>\.config\opencode\opencode.json`

如果你不确定自己的用户名，可以在 PowerShell 里执行：
```powershell
$env:USERPROFILE
```

或者 cmd 里执行：
```cmd
echo %USERPROFILE%
```

然后把返回的路径后面加上 `.config\opencode\...` 就是你的实际路径。

## 安装方式 A：放单个插件文件到 plugins 目录

这是官方文档明确支持的本地自动加载方式。

### 第 1 步：准备插件入口文件

这次真正的插件入口文件是：

- `dist/index.js`

但是它还依赖同级相对路径里的 `lib/` 文件，所以不能只裸拷这一个文件后就不管。

### 第 2 步：把入口文件放到插件目录顶层

把下面这个文件复制到：

- 目标：`C:\Users\<你的用户名>\.config\opencode\plugins\opencode-openai-codex-key-666.js`

来源：

- `E:\Programs\project\cnooc\agents\agent_plugins\opencode-openai-codex-key\dist\index.js`

### 第 3 步：把依赖的 `lib` 目录也放到同级

再把整个目录复制到：

- 来源：`E:\Programs\project\cnooc\agents\agent_plugins\opencode-openai-codex-key\dist\lib`
- 目标：`C:\Users\<你的用户名>\.config\opencode\plugins\lib`

这里要说明一下：

- OpenCode 自动识别的是顶层 `.js/.ts` 插件文件
- `lib` 目录不是"被当成插件扫描"的目录
- 它只是给 `opencode-openai-codex-key-666.js` 做相对引用依赖用的

也就是说，这里可以有子目录，但**不能指望把一个插件包文件夹直接丢进 plugins 目录就自动生效**。

### 第 4 步：如果之前有旧版本插件文件，先移走

如果 `C:\Users\<你的用户名>\.config\opencode\plugins` 里之前已经有同类旧插件文件，建议你先备份或移走，避免冲突。

### 第 5 步：重启 OpenCode

把 OpenCode 完全关掉，再打开。

大白话就是：**让它重新扫描 `plugins` 目录顶层的 `.js/.ts` 文件。**

## 安装方式 B：推荐，在 opencode.json 里显式引用本地目录或文件

这个方式更适合你现在手里有完整打包产物的情况，也更不容易和 `plugins` 目录下的其他文件打架。

### 第 1 步：解压安装包到一个你固定保存的位置

把这个文件：

- `opencode-openai-codex-key-666.0.0.tgz`

解压到一个你自己好管理的位置，比如：

- `C:\Users\<你的用户名>\tools\opencode-openai-codex-key-666`

注意：npm 的 `.tgz` 解压后通常会多一层 `package` 目录。

如果解压后是这样：

```text
C:\Users\<你的用户名>\tools\opencode-openai-codex-key-666\package\package.json
```

那你要把 `package` 里面的内容上移一层，整理成这样：

```text
C:\Users\<你的用户名>\tools\opencode-openai-codex-key-666\package.json
C:\Users\<你的用户名>\tools\opencode-openai-codex-key-666\dist\index.js
```

### 第 2 步：修改 opencode.json

打开：

- `C:\Users\<你的用户名>\.config\opencode\opencode.json`

**重要**：JSON 配置文件中必须用**绝对路径**，不支持环境变量（如 `%USERPROFILE%`）。

把插件项改成指向本地路径。

你可以写"本地目录路径"（**把 `<你的用户名>` 换成你实际的用户名**）：

```json
{
  "plugin": [
    "C:\\Users\\<你的用户名>\\tools\\opencode-openai-codex-key-666"
  ]
}
```

也可以直接写"本地入口文件路径"（**把 `<你的用户名>` 换成你实际的用户名**）：

```json
{
  "plugin": [
    "C:\\Users\\<你的用户名>\\tools\\opencode-openai-codex-key-666\\dist\\index.js"
  ]
}
```

**如何找到自己的正确路径**：

在 PowerShell 里执行：
```powershell
$env:USERPROFILE
```

或者 cmd 里执行：
```cmd
echo %USERPROFILE%
```

假设返回的是 `C:\Users\Shane`，那你就把配置写成：
```json
{
  "plugin": [
    "C:\\Users\\Shane\\tools\\opencode-openai-codex-key-666"
  ]
}
```

### 第 3 步：删掉旧的线上版本声明

如果你之前写的是：

```json
{
  "plugin": ["opencode-openai-codex-key@4.4.0"]
}
```

或者其他线上 npm 版本，建议你先删掉，避免它和本地版同时加载。

### 第 4 步：配置模型

根据你的 OpenCode 版本，二选一：

#### 新版本 OpenCode（推荐）

把仓库里的：

- `config/opencode-modern.json`

内容合并到你的：

- `C:\Users\<你的用户名>\.config\opencode\opencode.json`

#### 老版本 OpenCode

把仓库里的：

- `config/opencode-legacy.json`

内容合并到你的：

- `C:\Users\<你的用户名>\.config\opencode\opencode.json`

### 第 5 步：登录并填写接口信息

执行：

```bash
opencode auth login
```

然后按提示选择：

- `OpenAI`
- `Third-party Codex API (API Key + URL)`

再填写：

- 你的 API Base URL
- 你的 API Key

### 第 6 步：重启 OpenCode

修改完配置后，把 OpenCode 完整关闭再启动一次。

### 第 7 步：手动验证

你可以先跑这些命令中的任意一条：

```bash
opencode run "hello" --model=openai/gpt-5.4
```

```bash
opencode run "hello" --model=openai/gpt-5.3-codex-high
```

```bash
opencode run "hello" --model=openai/gpt-5.4-mini
```

如果请求能正常走出去，就说明这个本地版已经生效。

## 这次版本和之前版本怎么区分

这次我已经把插件版本号改成了：

- `666.0.0`

所以你可以通过这些地方区分：

1. 安装包文件名里有 `666.0.0`
2. 解压目录名你可以自己带上 `666`
3. `package.json` 里的版本号就是 `666.0.0`

## 如果安装后没生效，优先检查这几项

1. 你是不是把"整个插件文件夹"直接丢进了 `plugins` 目录，结果没有放顶层 `.js/.ts` 插件文件
2. 你是不是把 `.tgz` 解压后还多留了一层 `package/`
3. 你在 `opencode.json` 里是不是还保留着旧的 npm 版本插件声明
4. OpenCode 有没有彻底重启
5. 如果你用的是方式 A，`dist/index.js` 依赖的 `lib/` 有没有一起放到正确位置
6. **最重要**：你在 `opencode.json` 里写的是不是绝对路径？环境变量（如 `%USERPROFILE%`）在 JSON 配置中**不会**自动展开

## 你最少只要记住这几步

如果你只想看最短版本，我建议你直接按"方式 B"做：

1. 找到 `opencode-openai-codex-key-666.0.0.tgz`
2. 解压到 `C:\Users\<你的用户名>\tools\opencode-openai-codex-key-666`
3. 确保里面直接有 `package.json` 和 `dist\index.js`
4. **先执行 `echo %USERPROFILE%` 拿到你的实际路径**
5. 在 `C:\Users\<你的用户名>\.config\opencode\opencode.json` 里把 `plugin` 改成**绝对路径**
6. 合并 `config/opencode-modern.json` 或 `config/opencode-legacy.json`
7. 执行 `opencode auth login`
8. 重启 OpenCode
9. 用 `openai/gpt-5.4` 或 `openai/gpt-5.4-mini` 跑一条命令测试

这样最稳。
