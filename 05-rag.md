# RAG：让大模型从凭记忆回答变成翻资料回答

> 这篇讲 RAG 为什么是企业知识库、智能客服和文档问答绕不开的一关。

![RAG 先检索资料再生成回答](./assets/images/05-rag.png)

_图：RAG 的主线是问题进入检索器，相关资料进入上下文，模型再生成有依据的回答。_

## 先说一个真实问题

刚开始用大模型时，很多人会遇到同一个问题：它说话很流畅，但你不知道它说的是不是事实。

公司内部文档、最新政策、产品手册、合同条款，这些内容模型训练时不一定见过。即使见过，也可能已经过时。于是一个很自然的问题出现了：能不能让模型先查资料，再回答？

这就是 RAG 想解决的问题。

## 你可以先这样理解

RAG 像一场开卷考试。

模型不是单凭记忆答题，而是先从资料里找到相关内容，再根据资料组织答案。关键不只是“开卷”，而是能不能快速翻到正确那一页。

## 核心名词慢慢看

RAG 是 Retrieval-Augmented Generation，中文常叫检索增强生成。Retriever 负责检索资料，Generator 负责基于资料生成答案。

Chunking 是把长文档切成片段。Chunk Size 是每段多长，Chunk Overlap 是相邻片段重叠多少。切得太碎，语义不完整；切得太大，噪声太多。

Indexing 是把资料处理后建立索引，方便检索。Query Rewrite 是改写用户问题，让它更适合搜索；Query Expansion 是扩展查询词，提高召回概率。

Context Injection 是把检索结果注入模型上下文。Grounding 是让回答扎根于资料。Citation 是引用来源。Hallucination Reduction 是减少幻觉，但注意，RAG 只能降低风险，不能保证永远正确。

## 一个具体场景

做一个合同问答助手时，用户问：“这份合同提前终止要赔多少钱？”

系统不能让模型凭常识回答。它要先找到合同里的终止条款、赔偿条款和例外条件，再把这些片段交给模型。最好还要给出引用，让用户知道答案来自哪一页。

如果检索错了，生成再漂亮也没用。

## 和其他概念的关系

RAG 依赖 [Embedding](./03-embedding.md) 和 [Vector Database](./04-vector-database.md)。RAG 效果差时，经常要看 [Re-ranking](./06-reranking-and-search-quality.md) 和 [Evaluation](./17-evaluation.md)，而不是只改 Prompt。

## 常见误区

### 误区一：RAG 就是把文档塞进 Prompt

文档少时可以这样做。文档多了，上下文放不下，相关内容找不到，模型还会被无关信息干扰。

### 误区二：RAG 一定能消除幻觉

RAG 能让回答更有依据，但如果资料检索错、资料本身错、引用片段不完整，模型仍然可能答错。

### 误区三：大模型越强，RAG 越不重要

企业数据、实时数据和私有知识不会自动进入模型。模型越强，越需要可靠的资料入口。

## 代表产品或框架

LangChain、LlamaIndex、Haystack 常用于搭建 RAG 链路。Dify、RAGFlow、AnythingLLM、MaxKB 更偏产品化知识库。NotebookLM、Perplexity、Glean 展示了面向个人研究、网页搜索和企业搜索的不同形态。

## 如果只记住三点

- RAG 的核心是先检索，再生成。
- 真正难的常常不是回答，而是找对资料。
- 引用、评估和检索质量决定 RAG 能不能上线。

## 下一步读什么

下一篇读 [Re-ranking：搜得多不等于答得好](./06-reranking-and-search-quality.md)。很多 RAG 失败，不是模型不会答，而是给它看的资料不够好。
