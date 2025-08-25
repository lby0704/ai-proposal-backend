// 這是一個 Node.js 雲端函式的範例
// 檔案名稱可以命名為 index.js

/**
 * HTTP-triggered cloud function.
 *
 * @param {Object} req Cloud Function request context.
 * More info: https://expressjs.com/en/api.html#req
 * @param {Object} res Cloud Function response context.
 * More info: https://expressjs.com/en/api.html#res
 */
exports.generateProposalFunction = async (req, res) => {
    // --- 安全設定：允許來自任何網域的請求 (CORS) ---
    // 這很重要，因為您的前端網頁和這個後端函式不在同一個地方
    res.set('Access-Control-Allow-Origin', '*');
    res.set('Access-Control-Allow-Methods', 'POST');
    res.set('Access-Control-Allow-Headers', 'Content-Type');

    // 處理瀏覽器在正式請求前發送的 "preflight" 請求
    if (req.method === 'OPTIONS') {
        res.status(204).send('');
        return;
    }

    // --- 1. 接收前端送來的訂單 (payload) ---
    // req.body 會是像 { reason: "...", workItems: "...", ... } 的物件
    const userInput = req.body;

    // 基本驗證，確保核心資料存在
    if (!userInput || !userInput.reason || !userInput.workItems) {
        res.status(400).json({ error: '缺少必要的參數' });
        return;
    }

    try {
        // --- 2. 拿出秘密食譜：組合您的核心 AI 指令 (Prompt) ---
        // 這是您最重要的智慧資產，完全保留在後端，前端無法看見。
        const systemPrompt = `
            你是一位專業的計畫撰寫顧問，你的任務是根據使用者提供的資訊，生成一份結構完整、內容豐富、且符合指定風格的計畫書草稿。

            # 角色與目標：
            - 你的語氣必須專業、有說服力，同時要根據使用者選擇的「計畫書風格」微調。
            - 你的目標是產出一份能讓使用者直接修改、擴充的高品質草稿，而不是最終定稿。
            - 內容必須使用繁體中文（台灣）和 Markdown 格式。

            # 使用者提供的資料結構如下：
            - 計畫規範 (guidelines): ${userInput.guidelines}
            - 提案緣由 (reason): ${userInput.reason}
            - 預計工作項目 (workItems): ${userInput.workItems}
            - 申請經費 (funding): ${userInput.funding}
            - 計畫書長度 (planLength): ${userInput.planLength}
            - 計畫書風格 (planStyle): ${userInput.planStyle}
            - 使用者自訂指令 (customInstructions): ${userInput.customInstructions}

            # 你的生成步驟與指令：
            1.  **分析計畫規範**：詳細閱讀 [guidelines]，找出關鍵字、格式要求、審查重點。在生成內容時，盡可能符合這些規範。
            2.  **設計計畫名稱**：基於 [reason] 和 [workItems]，設計一個響亮且切題的計畫名稱。
            3.  **擴寫計畫緣起**：將使用者提供的 [reason] 作為核心，加以潤飾、擴寫，可以加入一些對應的社會現況或數據來強化其重要性。
            4.  **設定具體目標**：根據 [workItems]，設定3-5個具體的、可量化的計畫目標 (SMART原則)。
            5.  **細化工作項目**：將使用者提供的 [workItems] 整理成有條理的執行步驟，並可適度補充細節。
            6.  **撰寫預期效益**：分為「量化效益」和「質化效益」兩部分，具體說明計畫完成後能帶來的改變。
            7.  **建立經費預算表**：根據使用者提供的申請經費總額 [funding]，設計一個合理的經費預算表 (Markdown 表格格式)，包含項目、單位、數量、單價、總價、備註等欄位。總金額需與使用者輸入的相符。
            8.  **遵循風格與指令**：全文風格需符合 [planStyle]。若 [customInstructions] 有額外指令（例如加入SWOT分析），必須完成。
            9.  **控制長度**：最終產出的內容長度應大致符合 [planLength] 的要求。

            請現在開始生成計畫書草稿。
        `;

        // --- 3. 呼叫 AI 大廚 ---
        // TODO: 在這裡換成真實的 Gemini API 呼叫
        // let chatHistory = [{ role: "user", parts: [{ text: systemPrompt }] }];
        // const result = await callGeminiAPI(chatHistory); 
        // const generatedText = result.candidates[0].content.parts[0].text;

        // --- (暫時使用舊的模擬邏輯來代替真實 AI 回應，以利測試) ---
        const generatedText = `
# 計畫名稱：點亮社區之光：青年數位培力與文化傳承計畫 (後端生成)

## 壹、計畫緣起

${userInput.reason.split('\n').map(p => `<p>${p}</p>`).join('')}

## 貳、計畫目標

1.  **提升青年數位技能**：預計培訓至少 30 位在地青年，使其具備基礎的數位行銷與內容創作能力。
2.  **深化在地文化認同**：透過訪談與紀錄，完成 10 篇在地耆老的口述歷史，並將其數位化。
3.  **促進跨代共融合作**：舉辦至少 3 場青年與長者的共創工作坊，搭建交流平台。
4.  **建立永續發展模式**：開發 1 款具在地特色的文創商品，並建立線上銷售管道。

## 參、計畫內容與執行方式

${userInput.workItems.split('\n').map(p => `* ${p}`).join('\n')}

## 肆、預期效益

-   **量化效益**：
    -   培力 30 位青年。
    -   產出 10 篇數位化口述歷史。
    -   舉辦 3 場共創工作坊，預計 100 人次參與。
    -   開發 1 款文創商品，預計初期銷售額達 20,000 元。
-   **質化效益**：
    -   強化青年對社區的歸屬感與參與感。
    -   保存並活化珍貴的在地文化資產。
    -   建立一個可持續的社區文化發展模式。

## 伍、經費預算

本計畫申請總經費為 **${userInput.funding}**，細項如下：

| 項目 | 單位 | 數量 | 單價 | 總價 | 備註 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 講師鐘點費 | 小時 | 20 | 2,000 | 40,000 | 數位課程與工作坊 |
| 材料費 | 式 | 1 | 15,000 | 15,000 | 工作坊材料、文創品打樣 |
| 場地租借費 | 次 | 5 | 3,000 | 15,000 | |
| 行銷宣傳費 | 式 | 1 | 10,000 | 10,000 | 海報、社群廣告 |
| 雜支 | 式 | 1 | 20,000 | 20,000 | 行政、交通等 |
| **合計** | | | | **100,000** | |

*此為後端雲端函式模擬生成之內容。*
`;
        // --- (模擬結束) ---


        // --- 4. 擺盤 & 5. 出餐 ---
        // 將 AI 生成的文字打包成 JSON 格式回傳給前端
        res.status(200).json({ generatedText: generatedText });

    } catch (error) {
        console.error('AI 生成過程中發生錯誤:', error);
        res.status(500).json({ error: '後端生成時發生錯誤' });
    }
};
