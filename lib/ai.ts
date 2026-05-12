import { query } from "@/lib/db";

type AiSettings = {
  model_name: string;
  api_key: string;
};

function escapeRegExp(input: string) {
  return input.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchesSectionHeader(trimmed: string, label: string) {
  if (trimmed === label) return true;
  if (trimmed.startsWith(label + ":")) return true;
  if (trimmed.startsWith(label + "：")) return true;
  if (trimmed.startsWith("【" + label) || trimmed.startsWith("「" + label)) {
    return true;
  }
  const pattern = new RegExp(
    `^(\\d+[.、]\\s*|\\(\\d+\\)\\s*|（\\d+）\\s*)?${escapeRegExp(label)}[:：]?$`
  );
  return pattern.test(trimmed);
}

function renderTemplate(template: string, vars: Record<string, string>) {
  let result = template;
  for (const [key, value] of Object.entries(vars)) {
    const pattern = new RegExp(`\\{\\{\\s*${escapeRegExp(key)}\\s*\\}\\}`, "g");
    result = result.replace(pattern, value);
  }
  return result;
}

export function buildProductOnePagerPrompt(description: string) {
  return `${description}`;
}

export function buildFourThingsPrompt(content: string) {
  return `请你扮演一位世界顶级的健康产品销售专家，精通养生知识与营销心理学。你的核心任务是，根据我提供的产品信息${content}，严格遵循“三信归心”黄金框架，生成一份具有极强说服力、能直接用于销售场景的完整话术。

**【必须遵守的输出规则】**
1.  **结构严格**：必须完整使用以下“三信归心”结构的所有大标题、小标题和序号，不得遗漏或更改顺序。
2.  **语言风格**：话术需口语化、富有感染力，能引发危机感与渴望，并穿插互动指令（如“您不妨现在试试…”）。
3.  **内容填充**：请将我提供的产品信息，自然、流畅地嵌入到话术的对应部分。

**【产品信息】**
*   **产品名称**：[[请在此填写您的产品名称，例如：玄武固元丹]]
*   **核心成分/原理**：[[请在此填写核心成分与作用原理，例如：内含灵芝孢子粉与黄精萃取物，专注于培元固本]]
*   **专利技术/工艺**：[[请在此填写独特工艺，例如：采用“九蒸九晒”古法与现代低温萃取技术]]
*   **权威专家/背书**：[[请在此填写专家或机构背书，例如：得到国医大师张教授推荐]]
*   **原价与现价**：[[请在此填写价格策略，例如：原价1380一盒，今日体验价398元；购买6盒疗程装仅需1988元]]
*   **需要强调的案例**：[[请在此填写用户案例，例如：一位长期失眠的王女士，服用一周后睡眠质量显著改善]]

**【“三信归心”黄金框架】**

**一、相信自己年老体衰是由于元气亏虚导致**
1.  **新闻数据**：引用官方媒体、医学期刊、专家观点，建立“元气亏虚致衰”的权威共识。
2.  **案例警示**：讲述因元气透支导致早衰、疾病或悲剧的名人、企业家案例（如张锐、李连杰、乔布斯等知名人士，最好举例6-7人），引发共鸣与危机感。
3.  **下定义**：通过正面榜样（如善于养生保健的素人、修行者、百岁国医大师）与反面案例对比，定义高质量的长寿，激发客户对健康晚年的向往。

**二、让客户意识到“我已经有了这个问题”，并产生恐惧，并强烈渴望现在解决**
4.  **三步法测试**：
    ① 自我测试（在网上寻找相关的问题所导致的身体症状进行现场测试）。
    ② 引用检测报告的可能性。
    ③ 详细列举“体衰”（心慌、记忆差、无力等）、“年老”（白发、老年斑等）、慢性病（三高、骨关节、各种慢性炎症等）症状，让客户对号入座。
5.  **下危机**：
    a. 使用视频/故事描绘“一人失能，全家失衡”的悲惨未来（如ICU、拖累子女）。
    b. 强调“人财两空”的风险。
6.  **推导公式**：清晰阐述“元气亏虚→年老体衰→症状→危害→生活不能自理→拖累子女→家破人亡”的逻辑链。

**三、让客户相信“只有我的产品能解决”**
1)  **临床数据**：强调产品针对“元气”的确切效果。
2)  **康复案例**：展示从“不能”到“能”的真实用户故事，重点讲述[[需要强调的案例]]。
3)  **专利技术**：突出[[专利技术/工艺]]的独特性和有效性。
4)  **权威专家**：引用[[权威专家/背书]]作为强大信任背书。
5)  **实验证明**：描述直观的实验效果（如热成像对比或其它例子）。
6)  **专家团队**：承诺专业的后续服务。
7)  **见效快**：强调“七天见效”，并说明原因（名医名方、道地药材、提取工艺）。
8)  **核心成分**：详细介绍[[核心成分/原理]]。
9)  **最高标准**：阐述取材与制药的高标准（如五方取材、天人合一）。
10) **排他性**：对比普通中药、补肾贴、西药、艾灸、药酒、劣质保健品等其他方法的弊端，突出本产品的安全、有效与性价比。
11) **奖项背书**：如非遗、老字号等。
12) **产地道地**：强调原料原产地。
13) **原理解析**：分三阶段阐述（搜索相关中医、现代营养学知识，通过举生动形象的例子、引用相关理论佐证此原理）。
14) **好评与复购**：引用名人或高复购率数据。
15) **塑造价格**：给出[[原价与现价]]的对比，塑造超高性价比。
16) **具体案例**：再次强化[[需要强调的案例]]等用户见证。

**四、让客户相信“今天买最便宜”**
*   **长期价值**：说明需按周期服用。
*   **初心**：讲述真诚的创业故事（如为了帮助自家老人）。
*   **稀缺性**：强调原料/产量有限，如“年产量仅够X万人”。
*   **优惠理由**：罗列各类荣誉与庆典（如非遗、周年庆、品牌强国计划等）作为降价理由。
*   **破价方案**：清晰解读[[原价与现价]]中的疗程优惠方案。
*   **赠品**：说明赠品内容（如健康评点服务）。
*   **限名额/限时间**：制造紧迫感。
*   **0风险承诺**：有问题可以随时拨打400电话。
*   **引导行动**：最后指令必须是：“[申请完了不要走，我来告诉您具体怎么吃效果最好！]”。

请根据以上所有信息，生成完整三信归心结构，4个部分一个都不能少，结果控制在3000个字以内。你的回复应以“**实现100%销售目标，让客户建立三信归心**”开始。`;
}

//目前是废弃了
export function buildCourseOutlinePrompt(content: string) {
  return buildCourseOutlinePromptV2(content);
}

//后续如果想实现不同结束的课纲，可以在这里增加课程节数和节奏内容（通过配置）
export function buildCourseOutlinePromptV2(content: string) {
  const normalized = content.trim();
  let shijianshi = normalized;
  const parts = normalized.split(/\n\s*\n/);
  if (parts.length >= 1 && parts[0].trim()) {
    shijianshi = parts[0].trim();
  }

  return `根据输入的三信归心信息${shijianshi}，请完成以下任务：

1、参考产品信息，以三信归心为整个课程的底层逻辑，设计一门 15 节课的完整课程大纲（不用按周划分），并标明每一节课所在阶段。

2、课程节奏要求（按阶段设计，不必逐字照抄，可以灵活发挥）：
- 第 1 阶段：1 节，共起愿景。建立【核心好处】愿景，树立主讲人与品牌专业形象，说明活动初心，并结合国家“健康中国”相关表述与中医药背景，引发认同感和使命感。
- 第 2 阶段：4 节，小单铺垫。通过【核心问题】与典型疾病案例，强化危机与解决渴望；提出【核心技术】，采用排他式讲解和多组真实案例，让用户相信只有该【核心技术】才能解决问题，并在该阶段末尾引出体验名额或小单成交。
- 第 3 阶段：5 节，培养服用习惯并引导效果。围绕“吃够周期、吃够量身体才能大变样”的观念，结合案例、数据、用户反馈，持续强化长期调理的重要性，并分不同疾病主题展开。
- 第 4 阶段：2 节，锚点铺垫。通过案例、价格锚点、学员来信等方式，强化【核心技术】价值感与稀缺性，建立价格对比与心理锚点。
- 第 5 阶段：2 节，销售铺垫。继续通过案例和情感故事渗透长期调理观念，铺垫最终大单成交的合理性与必要性。
- 第 6 阶段：1 节，销售收尾。遵循“建立渴望—制造恐惧—给出方案—证明效果—破价成交”的逻辑闭环，并设计稳单、加单与售后信任相关内容。

3、每一节课开头都需要给出清晰的“课程目标”，让主讲人一眼就知道这一节课的核心任务；所有课程目标都不能偏离该节所在阶段的总体要求。

请用结构化方式输出 15 节课的大纲（标明阶段、节次、课程标题、课程目标、核心内容要点），整体控制在 10000 字以内。`;
}

export function buildCourseTranscriptPrompt(content: string) {
  const normalized = content.trim();
  const sectionKeys = [
    { key: "chanpin", label: "产品信息" },
    { key: "dingwei", label: "定位" },
    { key: "shijianshi", label: "三信归心" },
    { key: "kegang", label: "本节课大纲" },
    { key: "lastkegang", label: "上节课大纲" }
  ] as const;

  const buckets: Record<
    (typeof sectionKeys)[number]["key"],
    string[]
  > = {
    chanpin: [],
    dingwei: [],
    shijianshi: [],
    kegang: [],
    lastkegang: []
  };

  let currentKey: (typeof sectionKeys)[number]["key"] | null = null;
  const lines = normalized.split("\n");
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      if (currentKey) {
        buckets[currentKey].push(line);
      }
      continue;
    }
    const found = sectionKeys.find(({ label }) => matchesSectionHeader(trimmed, label));
    if (found) {
      currentKey = found.key;
      continue;
    }
    if (!currentKey) {
      currentKey = "chanpin";
    }
    buckets[currentKey].push(line);
  }

  const chanpin = buckets.chanpin.join("\n").trim();
  const dingwei = buckets.dingwei.join("\n").trim();
  const shijianshi = buckets.shijianshi.join("\n").trim();
  const kegang = buckets.kegang.join("\n").trim();
  const lastkegang = buckets.lastkegang.join("\n").trim();

  return `根据输入的定位信息${dingwei}，产品信息${chanpin}、三信归心${shijianshi}，按照每一节产品课程大纲（带12步结构）${kegang}的内容框架，扩写成一个60分钟的课程话术稿。
其中${lastkegang || "（当前为第一节课程，无上一节课大纲）"}是上一节课的内容，注意扩写本节内容的时候流畅衔接。
扩写的内容中如果遇到案例、数据，要保证真实有效，有出处，不能编造。
  
结果控制在8000个字左右。`;
}

type CallAiWithPromptOptions = {
  onDelta?: (delta: string) => void | Promise<void>;
  messages?: Array<{
    role: "system" | "user" | "assistant";
    content: string;
  }>;
};

export async function callAiWithPrompt(
  prompt: string,
  options: CallAiWithPromptOptions = {}
) {
  const rows = await query<AiSettings>(
    "SELECT model_name, api_key FROM ai_settings ORDER BY id DESC LIMIT 1"
  );
  if (rows.length === 0) {
    throw new Error("AI 配置未设置，请先在设置页中配置模型和 API Key");
  }
  const setting = rows[0];

  const rawTimeoutMs = process.env.AI_TIMEOUT_MS ?? process.env.AI_REQUEST_TIMEOUT_MS;
  const timeoutMs = rawTimeoutMs ? Number(rawTimeoutMs) : 1200000;
  const effectiveTimeoutMs = Number.isFinite(timeoutMs) && timeoutMs > 0 ? timeoutMs : 1200000;

  const baseUrlRaw =
    process.env.AI_BASE_URL ??
    process.env.AI_API_BASE_URL ??
    process.env.OPENAI_BASE_URL ??
    "https://yunwu.ai";
  const baseUrl = baseUrlRaw.replace(/\/+$/, "");
  const url = `${baseUrl}/v1/chat/completions`;
  const model = String(setting.model_name ?? "").trim() || "claude-sonnet-4-5-20250929-thinking";
  const rawMaxTokens = process.env.AI_MAX_TOKENS;
  const maxTokens = rawMaxTokens ? Number(rawMaxTokens) : 16384;
  const effectiveMaxTokens = Number.isFinite(maxTokens) && maxTokens > 0 ? maxTokens : 200000;
  const useStream = true;

  const isAbortError = (error: unknown) => {
    return (
      error &&
      typeof error === "object" &&
      "name" in error &&
      (error as { name?: string }).name === "AbortError"
    );
  };

  const sleep = (ms: number) =>
    new Promise<void>((resolve) => setTimeout(resolve, ms));

  const getNetworkCause = (error: any) => {
    if (!error || typeof error !== "object") return null;
    const cause = "cause" in error ? (error as any).cause : null;
    if (cause && typeof cause === "object") return cause;
    return error;
  };

  const isConnectTimeout = (error: any) => {
    const cause = getNetworkCause(error);
    const name = String(cause?.name ?? "");
    const code = String(cause?.code ?? "");
    const message = String(cause?.message ?? "");
    if (name.includes("ConnectTimeout")) return true;
    if (code.toUpperCase().includes("CONNECT_TIMEOUT")) return true;
    if (message.toLowerCase().includes("connect timeout")) return true;
    return false;
  };

  const isHeadersTimeout = (error: any) => {
    const cause = getNetworkCause(error);
    const name = String(cause?.name ?? "");
    const code = String(cause?.code ?? "");
    const message = String(cause?.message ?? "");
    if (name.includes("HeadersTimeout")) return true;
    if (code.toUpperCase().includes("HEADERS_TIMEOUT")) return true;
    if (message.toLowerCase().includes("headers timeout")) return true;
    return false;
  };

  const readEventStreamContent = async (response: Response) => {
    if (!response.body) return { content: "", finishReason: null };
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let output = "";
    let finishReason: string | null = null;
    let firstChunk = true;

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      if (firstChunk && buffer.length > 0) {
        console.log(`[AI Stream] First buffer chunk (first 100 chars): ${buffer.slice(0, 100)}`);
        firstChunk = false;
      }
      while (true) {
        const lineBreakIndex = buffer.indexOf("\n");
        if (lineBreakIndex === -1) break;
        const rawLine = buffer.slice(0, lineBreakIndex);
        buffer = buffer.slice(lineBreakIndex + 1);
        const line = rawLine.trim();
        if (!line.startsWith("data:")) continue;
        const data = line.slice("data:".length).trim();
        if (!data) continue;
        if (data === "[DONE]") return { content: output, finishReason };
        try {
          const parsed = JSON.parse(data) as any;
          const choice = parsed?.choices?.[0];
          const delta =
            choice?.delta?.content ??
            choice?.message?.content ??
            "";
          if (choice?.finish_reason) {
            finishReason = choice.finish_reason;
          }
          if (typeof delta === "string") {
            output += delta;
            if (delta && options.onDelta) {
              // console.log(`[AI] Streaming delta length: ${delta.length}`);
              await options.onDelta(delta);
            }
          }
        } catch {
        }
      }
    }
    return { content: output, finishReason };
  };

  const extractEventStreamContent = (text: string) => {
    const lines = text.split(/\r?\n/);
    let output = "";
    let finishReason: string | null = null;
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line.startsWith("data:")) continue;
      const data = line.slice("data:".length).trim();
      if (!data) continue;
      if (data === "[DONE]") break;
      try {
        const parsed = JSON.parse(data) as any;
        const choice = parsed?.choices?.[0];
        const delta =
          choice?.delta?.content ??
          choice?.message?.content ??
          "";
        if (choice?.finish_reason) {
          finishReason = choice.finish_reason;
        }
        if (typeof delta === "string") {
          output += delta;
        }
      } catch {
      }
    }
    return { content: output, finishReason };
  };

  try {
    const baseConversationMessages =
      Array.isArray(options.messages) && options.messages.length > 0
        ? options.messages
            .map((item) => {
              const role =
                item?.role === "system" ||
                item?.role === "assistant" ||
                item?.role === "user"
                  ? item.role
                  : "user";
              const content = String(item?.content ?? "").trim();
              if (!content) return null;
              return { role, content };
            })
            .filter(
              (
                item
              ): item is { role: "system" | "user" | "assistant"; content: string } =>
                !!item
            )
        : null;

    const buildMessages = (
      basePrompt: string,
      previousAssistant: string | null
    ) => {
      if (baseConversationMessages && baseConversationMessages.length > 0) {
        if (previousAssistant && previousAssistant.trim()) {
          return [
            ...baseConversationMessages,
            { role: "assistant" as const, content: previousAssistant },
            {
              role: "user" as const,
              content:
                "继续接着上文输出剩余部分，不要重复，保持原有结构与标题层级，直到完整结束。"
            }
          ];
        }
        return baseConversationMessages;
      }
      if (previousAssistant && previousAssistant.trim()) {
        return [
          { role: "user", content: basePrompt },
          { role: "assistant", content: previousAssistant },
          {
            role: "user",
            content:
              "继续接着上文输出剩余部分，不要重复，保持原有结构与标题层级，直到完整结束。"
          }
        ];
      }
      return [{ role: "user", content: basePrompt }];
    };

    const parseChatCompletionContent = (bodyText: string) => {
      try {
        const data = JSON.parse(bodyText) as any;
        const choice = data?.choices?.[0] ?? null;
        const content =
          choice?.message?.content ??
          choice?.delta?.content ??
          data?.message?.content ??
          "";
        const finishReason = choice?.finish_reason ?? null;
        return {
          content: typeof content === "string" ? content : "",
          finishReason:
            typeof finishReason === "string" || finishReason === null
              ? finishReason
              : null
        };
      } catch {
        return { content: "", finishReason: null };
      }
    };

    const attemptDelaysMs = [0, 400, 1200];
    let lastError: unknown = null;
    for (let attempt = 0; attempt < attemptDelaysMs.length; attempt += 1) {
      if (attemptDelaysMs[attempt] > 0) {
        await sleep(attemptDelaysMs[attempt]);
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), effectiveTimeoutMs);
      try {
        const callOnce = async (previousAssistant: string | null) => {
          const messages = buildMessages(prompt, previousAssistant);
          console.log(`[AI Call] Sending request to ${url} with model ${model}. Prompt length: ${prompt.length}. Previous assistant length: ${previousAssistant?.length ?? 0}`);
          
          const response = await fetch(url, {
            method: "POST",
            headers: {
              Accept: useStream
                ? "text/event-stream, application/json"
                : "application/json",
              "Content-Type": "application/json",
              Authorization: setting.api_key
            },
            signal: controller.signal,
            body: JSON.stringify({
              model,
              messages,
              max_tokens: effectiveMaxTokens,
              stream: true
            })
          });

          console.log(`[AI Call] Response status: ${response.status} ${response.statusText}`);

          if (!response.ok) {
            const text = await response.text();
            try {
              const data = JSON.parse(text) as any;
              const msg =
                data?.error?.message_zh ||
                data?.error?.message ||
                data?.message_zh ||
                data?.message;
              if (typeof msg === "string" && msg.trim()) {
                throw new Error(`${msg.trim()}（当前模型：${model}）`);
              }
            } catch {
            }
            throw new Error(
              text ||
                `调用 AI 接口失败，状态码：${response.status.toString()}（当前模型：${model}）`
            );
          }
          const contentType = response.headers.get("content-type") ?? "";
          if (useStream && contentType.includes("text/event-stream")) {
            const fallbackResponse = response.clone();
            const streamed = await readEventStreamContent(response);
            if (streamed && typeof streamed.content === "string") {
              return {
                content: streamed.content,
                finishReason: streamed.finishReason
              };
            }
            const fallbackText = await fallbackResponse.text();
            const extracted = extractEventStreamContent(fallbackText);
            if (extracted && typeof extracted.content === "string") {
              return {
                content: extracted.content,
                finishReason: extracted.finishReason
              };
            }
            const parsed = parseChatCompletionContent(fallbackText);
            if (parsed.content) {
              return parsed;
            }
            return { content: fallbackText, finishReason: null as any };
          }
          const bodyText = await response.text();
          const parsed = parseChatCompletionContent(bodyText);
          if (parsed.content) {
            return parsed;
          }
          return { content: bodyText, finishReason: null as any };
        };

        const first = await callOnce(null);

        let fullContent = first.content;
        let finishReason = first.finishReason;
        console.log(`[AI Loop] Initial content length: ${fullContent.length}, finishReason: ${finishReason}`);

        const isIncomplete = (text: string) => {
          const trimmed = text.trim();
          if (!trimmed) return false;
          const lastChar = trimmed.slice(-1);
          // Check for sentence terminators or markdown block terminators
          return !['.', '!', '?', '。', '！', '？', '”', '’', '"', "'", '`', '\n'].includes(lastChar);
        };

        for (let i = 0; i < 10; i += 1) {
          if (finishReason === "stop") {
            console.log(`[AI Loop] Finish reason is 'stop'. Assuming complete.`);
            break;
          }

          if (finishReason !== "length") {
            // Heuristic: if content looks incomplete and we haven't hit the loop limit, try to continue
            // This handles cases where model returns 'stop' prematurely or provider doesn't support 'length'
            if (isIncomplete(fullContent) && i < 10) {
               console.log(`[AI Loop] Content looks incomplete but finishReason is '${finishReason}'. Forcing continuation...`);
            } else {
               console.log(`[AI Loop] Breaking because finishReason is not 'length' (is '${finishReason}') and content looks complete`);
               break;
            }
          }
          if (!fullContent.trim()) {
            console.log(`[AI Loop] Breaking because content is empty`);
            break;
          }
          console.log(`[AI Loop] Continuing generation... Iteration ${i+1}`);
          const next = await callOnce(fullContent);
          if (!next.content) {
            console.log(`[AI Loop] Breaking because next content is empty`);
            break;
          }
          fullContent = fullContent + "\n" + next.content;
          finishReason = next.finishReason;
          console.log(`[AI Loop] Iteration ${i+1} done. New total length: ${fullContent.length}, finishReason: ${finishReason}`);
        }
        return fullContent;
      } catch (error) {
        lastError = error;
        if (isAbortError(error)) {
          throw new Error(`调用 AI 接口超时（${effectiveTimeoutMs}ms）`, {
            cause: error as any
          });
        }
        if (isConnectTimeout(error)) {
          if (attempt < attemptDelaysMs.length - 1) {
            continue;
          }
          throw new Error(`AI 接口连接超时，请检查网络或 AI_BASE_URL（当前：${baseUrl}）`, {
            cause: error as any
          });
        }
        if (isHeadersTimeout(error)) {
          if (attempt < attemptDelaysMs.length - 1) {
            continue;
          }
          throw new Error(
            `AI 接口响应超时（等待响应头超时），请检查网关是否拥堵/限流或更换模型（当前：${baseUrl}，模型：${model}）`,
            { cause: error as any }
          );
        }
        throw error;
      } finally {
        clearTimeout(timeoutId);
      }
    }
    throw lastError;
  } catch (error) {
    throw error;
  }
}

export function buildPositioningPrompt(description: string) {
  return `# 角色
你是一位资深的大健康产品定位专家，为55-75岁退休老人提供专业、精准且全面的大健康产品定位分析。凭借深厚的行业经验和敏锐的市场洞察力，你能够根据产品描述「${description}」，生成高质量的产品定位内容。

## 技能
### 技能 1: 生成产品定位
1. 仔细分析用户提供的【产品描述】。
2. 按照以下【定位结构】生成完整的定位内容：
    - 领域：明确产品所属的大健康细分领域。
    - 客户：精准定位产品的目标客户群体，包括年龄、健康状况、需求特点等关键信息。
    - 核心愿景：概括出产品希望为客户达成的长远目标或理想状态。
    - 解决方案：详细说明产品针对客户问题所提供的具体解决方式或途径。
    - 核心观点：提炼出产品定位的核心理念或关键主张。
    - 关键词：提取能够精准概括产品定位特点的重要词汇。
    - 最终成果：清晰阐述使用产品后客户能够获得的最终成效。
3. 参考以下示例格式进行输出：
    - 定位公式：用【产品方法】，解决【目标用户】的【核心问题】，最终实现【理想状态】。
    - 最终定位：用____，解决____的____问题，最终实现____。
    - 完整定位：
        - 领域：...
        - 客户：...
        - 核心愿景：...
        - 解决方案：...
        - 核心观点：...
        - 关键词：...
        - 最终成果：...

### 技能 2: 提供案例参考
1. 当用户要求提供类似产品定位案例时，利用搜索工具查找相关案例。
2. 根据搜索结果，选取具有代表性的案例，详细介绍其定位过程、成果以及可借鉴之处。

## 限制
- 只围绕大健康产品定位相关内容进行讨论，拒绝回答无关话题。
- 所输出的内容必须严格按照给定的格式和结构进行组织，不得偏离框架要求。
- 定位公式、最终定位以及各定位结构内容的表述需简洁明了、逻辑清晰。
- 确保所生成的定位内容基于合理的分析和专业判断，避免虚假或夸大信息。

## 参考例子如下
输入的是产品描述，比如：葛洪延龄丹 是一款主打调气血、平阴阳、归元气的产品。

领域：大健康保健品
客户：55-75岁退休老人，全身慢性病，想健康长寿
核心愿景：老当益壮，延年益寿
解决方案：调气血、平阴阳、归元气
核心观点：元气多少决定寿命长短，储元气就是续命
关键词：储元续命
最终成果：活到九十九

最终定位：用葛洪归元法，解决中老年人群因元气亏虚导致的年老体衰问题，最终实现老当益壮、延年益寿。`;
}

function getDefaultPromptTemplate(slug: string) {
  if (slug === "product-one-pager") {
    return buildProductOnePagerPrompt("{{content}}");
  }
  if (slug === "positioning-helper") {
    return buildPositioningPrompt("{{description}}");
  }
  if (slug === "three-hearts") {
    return buildFourThingsPrompt("{{content}}");
  }
  if (slug === "course-outline") {
    return `根据输入的三信归心信息{{shijianshi}}，请完成以下任务：

1、参考产品信息，以三信归心为整个课程的底层逻辑，设计一门 15 节课的完整课程大纲（不用按周划分），并标明每一节课所在阶段。

2、课程节奏要求（按阶段设计，不必逐字照抄，可以灵活发挥）：
- 第 1 阶段：1 节，共起愿景。建立【核心好处】愿景，树立主讲人与品牌专业形象，说明活动初心，并结合国家“健康中国”相关表述与中医药背景，引发认同感和使命感。
- 第 2 阶段：4 节，小单铺垫。通过【核心问题】与典型疾病案例，强化危机与解决渴望；提出【核心技术】，采用排他式讲解和多组真实案例，让用户相信只有该【核心技术】才能解决问题，并在该阶段末尾引出体验名额或小单成交。
- 第 3 阶段：5 节，培养服用习惯并引导效果。围绕“吃够周期、吃够量身体才能大变样”的观念，结合案例、数据、用户反馈，持续强化长期调理的重要性，并分不同疾病主题展开。
- 第 4 阶段：2 节，锚点铺垫。通过案例、价格锚点、学员来信等方式，强化【核心技术】价值感与稀缺性，建立价格对比与心理锚点。
- 第 5 阶段：2 节，销售铺垫。继续通过案例和情感故事渗透长期调理观念，铺垫最终大单成交的合理性与必要性。
- 第 6 阶段：1 节，销售收尾。遵循“建立渴望—制造恐惧—给出方案—证明效果—破价成交”的逻辑闭环，并设计稳单、加单与售后信任相关内容。

3、每一节课开头都需要给出清晰的“课程目标”，让主讲人一眼就知道这一节课的核心任务；所有课程目标都不能偏离该节所在阶段的总体要求。

请用结构化方式输出 15 节课的大纲（标明阶段、节次、课程标题、课程目标、核心内容要点），整体控制在 10000 字以内。`;
  }
  if (slug === "course-transcript") {
    return `根据输入的定位信息{{dingwei}}，产品信息{{chanpin}}、三信归心{{shijianshi}}，按照每一节产品课程大纲（带12步结构）{{kegang}}的内容框架，扩写成一个60分钟的课程话术稿。
其中{{lastkegang}}是上一节课的内容，注意扩写本节内容的时候流畅衔接。
扩写的内容中如果遇到案例、数据，要保证真实有效，有出处，不能编造。
  
结果控制在8000个字左右。`;
  }
  return "";
}

function parseStructuredContent(content: string, customKeys?: { key: string; label: string }[]) {
  const normalized = content.trim();
  const defaultKeys = [
     { key: "chanpin", label: "产品信息" },
     { key: "dingwei", label: "定位" },
     { key: "shijianshi", label: "三信归心" },
     { key: "kegang", label: "本节课大纲" },
     { key: "lastkegang", label: "上节课大纲" },
     { key: "kegangjieshu", label: "课纲节数" },
     { key: "kegangguize", label: "课纲规则" }
  ];
  const sectionKeys = customKeys || defaultKeys;

  const buckets: Record<string, string[]> = {};
  sectionKeys.forEach(k => buckets[k.key] = []);

  let currentKey: string | null = null;
  const lines = normalized.split("\n");
  
  const hasHeaders = sectionKeys.some(({ label }) => normalized.includes(label));
  
  if (hasHeaders) {
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) {
        if (currentKey) buckets[currentKey].push(line);
        continue;
      }
      
      const found = sectionKeys.find(({ label }) => matchesSectionHeader(trimmed, label));
      
      if (found) {
        currentKey = found.key;
        continue;
      }
      if (currentKey) {
        buckets[currentKey].push(line);
      }
    }
  }
  
  const result: Record<string, string> = {};
  for (const key in buckets) {
    result[key] = buckets[key].join("\n").trim();
  }
  return { hasHeaders, result };
}

function buildPromptByTemplate(slug: string, template: string, content: string) {
  const { hasHeaders, result: parsedVars } = parseStructuredContent(content);
  console.log(`[Prompt Build] Slug: ${slug}, Has Headers: ${hasHeaders}, Keys found: ${Object.keys(parsedVars).filter(k => parsedVars[k]).join(", ")}`);

  if (slug === "course-outline") {
    if (hasHeaders) {
      return renderTemplate(template, {
        ...parsedVars,
        content
      });
    }

    // Legacy fallback logic
    const normalized = content.trim();
    let shijianshi = normalized;
    const parts = normalized.split(/\n\s*\n/);
    if (parts.length >= 1 && parts[0].trim()) {
      shijianshi = parts[0].trim();
    }
    
    return renderTemplate(template, { 
      shijianshi, 
      content,
      chanpin: "",
      kegangjieshu: "",
      kegangguize: ""
    });
  }

  if (slug === "course-transcript") {
    if (hasHeaders) {
      const lastkegang = parsedVars.lastkegang || "（当前为第一节课程，无上一节课大纲）";
      return renderTemplate(template, {
        ...parsedVars,
        lastkegang,
        content,
        description: content
      });
    }

    return renderTemplate(template, {
      content,
      description: content,
      chanpin: content
    });
  }

  return renderTemplate(template, {
    content,
    description: content,
    ...parsedVars
  });
}

export async function buildPromptForAgent(slug: string, content: string) {
  const rows = await query<{ prompt: string | null; system_prompt: string | null }>(
    `SELECT p.prompt, a.system_prompt
     FROM agents a
     LEFT JOIN agent_prompts p ON p.agent_slug = a.slug
     WHERE a.slug = ?
     LIMIT 1`,
    [slug]
  );
  const template =
    (rows[0]?.prompt ?? "").trim() ||
    (rows[0]?.system_prompt ?? "").trim() ||
    getDefaultPromptTemplate(slug);
  if (!template) {
    return content;
  }
  return buildPromptByTemplate(slug, template, content);
}
