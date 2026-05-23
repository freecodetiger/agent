# Evaluation：别只看 demo，先判断它有没有变好

> 这篇讲 AI 应用为什么需要持续评估，而不是凭感觉看几条样例。

![Evaluation 用测试集和评审标准比较模型输出](./assets/images/17-evaluation.png)

_图：Evaluation 关注一次改动是否真的变好，需要测试集、标准答案、评审和指标。_

## 先说一个真实问题

你改了一版 Prompt，demo 里有三条回答明显更好了。于是你上线。第二天客服反馈：退款类问题变好了，但物流类问题变差了；回答更长了，成本也涨了。

这时你会发现，没有 Evaluation，就很难知道一次改动到底是进步还是退化。

## 你可以先这样理解

Evaluation 像考试和质检。

不是为了证明模型厉害，而是为了持续回答一个朴素问题：这次改动有没有让系统在重要场景里变好？

## 核心名词慢慢看

Eval 或 Evaluation 是评估。Benchmark 是基准测试，Test Set 是测试集，Golden Dataset 是人工整理的高质量标准数据。Regression Test 是回归测试，用来防止新改动破坏旧能力。

LLM-as-a-Judge 是让模型当评委。Human Evaluation 是人工评估。Pairwise Evaluation 是比较两个答案哪个更好。

Faithfulness 看回答是否忠于资料。Relevance 看是否回答了问题。Accuracy 看事实是否正确。Groundedness 看答案是否有依据。Toxicity 看是否有害。Latency、Cost、Success Rate 分别对应延迟、成本和成功率。

## 一个具体场景

RAG 系统升级了重排序模型。你不能只看一两个问题。应该准备一批真实用户问题，标注标准答案或关键依据，比较升级前后的相关性、引用正确率、延迟和成本。

如果准确率提高 2%，但延迟翻倍，是否值得上线，要看业务场景。

## 和其他概念的关系

Evaluation 可以评估 [Prompt](./01-prompt-and-chatbot.md)、[RAG](./05-rag.md)、[Tool Calling](./07-tool-calling-and-function-calling.md)、[Agent](./09-agent.md) 和 [Workflow](./11-workflow.md)。它和 [Observability](./18-observability.md) 不同：Evaluation 更像上线前后判断质量，Observability 更像运行中看发生了什么。

## 常见误区

### 误区一：跑一次 Benchmark 就算评估

Benchmark 有参考价值，但你的业务问题、用户分布和风险标准可能完全不同。

### 误区二：LLM-as-a-Judge 一定客观

模型评委也会偏。重要任务最好混合人工标注、规则检查和抽样复核。

### 误区三：只评估答案质量就够了

上线系统还要看成本、延迟、成功率、拒答率、人工转接率和用户反馈。

## 代表工具

LangSmith、Langfuse、Helicone、Arize Phoenix、Ragas、DeepEval、TruLens、OpenAI Evals、Promptfoo、Humanloop 都可用于评估链路的不同部分。

## 如果只记住三点

- Evaluation 是判断改动有没有变好的工程方法。
- Golden Dataset 和回归测试比零散 demo 更可靠。
- AI 应用的质量还包括成本、延迟和成功率。

## 下一步读什么

下一篇读 [Observability：上线后要知道 AI 到底做了什么](./18-observability.md)。评估告诉你该不该上线，观测告诉你上线后发生了什么。
