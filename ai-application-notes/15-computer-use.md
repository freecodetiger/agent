# Computer Use：让 AI 操作真实软件界面

> 这篇讲 Computer Use、Browser Agent 和传统 RPA 的关系。

![Computer Use 让 AI 理解屏幕并执行点击输入](./assets/images/15-computer-use.png)

_图：Computer Use 走的是界面路径，AI 需要理解屏幕、DOM 或辅助功能树，再执行操作。_

## 先说一个真实问题

公司内部有一个老系统，没有 API，只有网页后台。运营每天要登录、筛选订单、下载报表、复制数据到另一个系统。

Tool Calling 很难直接接入，因为没有现成接口。人能做，是因为人会看屏幕、点按钮、填表单。Computer Use 想让 AI 也能做这类事。

## 你可以先这样理解

Computer Use 像让 AI 坐到电脑前。

它不只是调用接口，而是观察屏幕或网页结构，理解按钮、输入框、表格和弹窗，然后执行点击、输入、滚动等动作。

## 核心名词慢慢看

Computer Use 是让 AI 操作计算机界面的能力。GUI Agent 面向图形界面，Browser Agent 或 Web Agent 面向浏览器。

Screen Understanding 是理解屏幕内容。Screenshot Parsing 是从截图里解析元素。Visual Grounding 是把“点击右上角保存”定位到具体坐标或元素。UI Automation 是界面自动化，Browser Automation 是浏览器自动化。

RPA 是传统机器人流程自动化，通常依赖固定规则和流程。Accessibility Tree 是系统提供给辅助功能的界面结构。DOM 是网页文档对象模型。Playwright 和 Selenium 是常见浏览器自动化工具。

## 一个具体场景

Browser Agent 可以打开供应商后台，登录账号，按日期筛选发票，下载 PDF，再上传到财务系统。它可能结合截图理解、DOM 定位和 Playwright 操作。

但如果页面结构变了、验证码出现、权限过期，它就需要错误恢复和人工接管。

## 和其他概念的关系

Computer Use 和 [Tool Calling](./07-tool-calling-and-function-calling.md) 都是行动能力。区别是 Tool Calling 走 API，Computer Use 操作界面。复杂任务可能由 [Agent](./09-agent.md) 调度，也需要 [Observability](./18-observability.md) 记录每一步。

## 常见误区

### 误区一：有 API 就不需要 Computer Use

如果 API 完整、稳定、可授权，优先用 API。Computer Use 的价值在没有 API、接 API 成本高或界面流程必须保留时更明显。

### 误区二：Computer Use 比 RPA 天然更可靠

不一定。AI 更灵活，也更不可预测。传统 RPA 在固定流程里可能更稳定。

### 误区三：能看屏幕就等于能理解业务

界面理解只是第一步。业务规则、权限和异常处理仍然要设计。

## 代表产品或框架

Claude Computer Use、OpenAI Operator、ChatGPT Agent、Google Project Mariner、Browser Use、Browserbase、Stagehand、Skyvern、Playwright、Selenium、UiPath、Power Automate 都在不同层面覆盖界面自动化。

## 如果只记住三点

- Computer Use 解决的是“没有 API 也要操作软件”的问题。
- Browser Agent 的价值在真实网页流程，但稳定性和安全边界很关键。
- 它不是替代 Tool Calling，而是补上界面操作这条路。

## 下一步读什么

下一篇读 [Multi-Agent：不是多开几个 AI 就叫协作](./16-multi-agent.md)。当任务需要多个角色协作时，就会进入多智能体问题。
