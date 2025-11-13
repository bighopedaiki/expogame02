// --- 1. カードデータの定義 ---
const cardData = [
    {
        id: 1,
        name: "日本のナショナルデーのアップグレード",
        budget: 40,
        popularity: 4,
        foreign_eval: 4,
        economic_impact: 0
    },
    {
        id: 2,
        name: "国際交流イベント",
        budget: -50,
        popularity: 40,
        foreign_eval: 95,
        economic_impact: 0
    },
    {
        id: 3,
        name: "タイプＸパビリオンの設置",
        budget: -100, 
        popularity: 1,
        foreign_eval: 2,
        economic_impact: 0
    },
    {
        id: 4,
        name: "万博外交の実施",
        budget: -100,
        popularity: 4,
        foreign_eval: 4,
        economic_impact: 0
    },
    { 
        id: 5,
        name: "日本館のアップグレード",
        budget: 0,
        popularity: 0,
        foreign_eval: 0,
        economic_impact: 0,
        
        hasOptions: true, // 分岐ありカード
        options: [
            {
                optionName: "大",
                budget: -200,
                popularity: 4,
                foreign_eval: 5,
                economic_impact: 0,
                statusKey: "upgrade_large"
            },
            {
                optionName: "小",
                budget: -150,
                popularity: 2,
                foreign_eval: 1,
                economic_impact: 0,
                statusKey: "upgrade_small"
            }
        ]
    },
    {
        id: 6,
        name: "参加招請の追加実施",
        budget: -10, // 1回あたりの値
        popularity: 1,  // 1回あたりの値
        foreign_eval: 3,  // 1回あたりの値
        economic_impact: 0,
        
        isRepeatable: true, // 複数回選択可能カード
        maxSelections: 5,   // 最大選択回数
    },
    {
        id: 7,
        name: "テーマウィークの開催",
        budget: -60,
        popularity: -1,
        foreign_eval: 3,
        economic_impact: 0
    },
    {
        id: 8,
        name: "ジェグテックの整備",
        budget: -80,
        popularity: 3,
        foreign_eval: 3,
        economic_impact: 0
    },
    {
        id: 9,
        name: "万博国際交流プログラムの実施",
        budget: -50,
        popularity: 2,
        foreign_eval: 3,
        economic_impact: 0
    },
    {
        id: 10,
        name: "バーチャル万博の展開",
        budget: -150,
        popularity: 1,
        foreign_eval: 3,
        economic_impact: 0
    },
    {
        id: 11,
        name: "国際大会(スポーツ等)の開催",
        budget: -250,
        popularity: 3,
        foreign_eval: 3,
        economic_impact: 0
    },
    {
        id: 12,
        name: "国際会議の開催",
        budget: -150,
        popularity: 2,
        foreign_eval: 3,
        economic_impact: 0
    },
    {
        id: 13,
        name: "国際バザール場の設置",
        budget: -20,
        popularity: 3,
        foreign_eval: 3,
        economic_impact: 0
    },
    {
        id: 14,
        name: "こども向け文化イベント",
        budget: -30,
        popularity: 3,
        foreign_eval: 2,
        economic_impact: 0
    },
    { 
        id: 15,
        name: "途上国支援",
        budget: 0,
        popularity: 0,
        foreign_eval: 0,
        economic_impact: 0,
        
        hasOptions: true, // 分岐ありカード
        options: [
            {
                optionName: "大",
                budget: -120,
                popularity: 5,
                foreign_eval: 5,
                economic_impact: 0,
                statusKey: "upgrade_large"
            },
            {
                optionName: "小",
                budget: -60,
                popularity: -3,
                foreign_eval: 4,
                economic_impact: 0,
                statusKey: "upgrade_small"
            }
        ]
    }
    // ... 他のカードを追加する場合はここに追加
];


// 選択されたカードのID（数値）またはオプションデータ付きオブジェクトを保持する配列
let selectedCards = []; 

// HTMLの要素を取得
const cardContainer = document.getElementById('card-container');
const totalStatsElement = document.getElementById('total-stats');


// --- 2. カードの描画 ---
function renderCards() {
    cardContainer.innerHTML = '';
    
    cardData.forEach(card => {
        const cardElement = document.createElement('div');
        
        cardElement.classList.add('card');
        cardElement.dataset.cardId = card.id;

        // 選択状態のチェック
        const isSelected = selectedCards.some(item => {
            const itemId = typeof item === 'number' ? item : item.id;
            return itemId === card.id;
        });
        
        if (isSelected) {
            cardElement.classList.add('selected');
        }

        // カードの内容（HTML）を作成
        // 複数回選択可能カードの場合、現在の選択回数を表示する
        const selectionCount = countCardSelections(card.id);
        const countDisplay = selectionCount > 0 && card.isRepeatable ? 
                             `<p style="font-weight: bold; color: green;">選択数: ${selectionCount}/${card.maxSelections} 回</p>` : '';

        // リピート可能カードの場合、ステータスは1回あたりの値を表示する
        const displayBudget = card.isRepeatable ? card.budget : (card.budget === 0 && card.hasOptions ? '選択肢を参照' : card.budget);
        const displayPop = card.isRepeatable ? card.popularity : (card.popularity === 0 && card.hasOptions ? '選択肢を参照' : card.popularity);
        const displayForeign = card.isRepeatable ? card.foreign_eval : (card.foreign_eval === 0 && card.hasOptions ? '選択肢を参照' : card.foreign_eval);
        const displayEconomic = card.isRepeatable ? card.economic_impact : (card.economic_impact === 0 && card.hasOptions ? '選択肢を参照' : card.economic_impact);


        cardElement.innerHTML = `
            <h3>${card.name}</h3>
            ${countDisplay}
            <p>予算: ${displayBudget}</p>
            <p>国民からの評価: ${displayPop}</p>
            <p>海外からの評価: ${displayForeign}</p>
            <p>経済効果: ${displayEconomic}</p>
        `;

        // クリックイベントを設定
        cardElement.addEventListener('click', () => {
            toggleCardSelection(card.id);
        });

        cardContainer.appendChild(cardElement);
    });
}


// --- 3. 選択回数をカウントする関数 ---
function countCardSelections(cardId) {
    let count = 0;
    selectedCards.forEach(item => {
        const itemId = typeof item === 'number' ? item : item.id;
        if (itemId === cardId) {
            count++;
        }
    });
    return count;
}


// --- 4. カードの選択・解除ロジック (プロンプト方式に変更) ---
function toggleCardSelection(cardId) {
    const card = cardData.find(c => c.id === cardId); 
    
    // IDが一致するものをすべて除去（解除処理）
    const initialCount = countCardSelections(cardId);
    selectedCards = selectedCards.filter(item => (typeof item === 'number' ? item : item.id) !== cardId);

    // 今回のクリックが「解除」でなかった場合（つまり、すべて解除された直後）のみ新規選択の処理へ
    if (initialCount === 0) { 
        
        if (card.hasOptions) {
            // ID: 5 (オプションがある場合)
            showOptionSelection(card);
            
        } else if (card.isRepeatable) {
            // ID: 6 (複数回選択可能カードの場合) - プロンプト方式
            
            const max = card.maxSelections;
            const input = prompt(`「${card.name}」は何回実施しますか？\n（最大 ${max} 回まで）\n\n1回あたりのステータス:\n予算: ${card.budget} / 評価: ${card.popularity} / 海外: ${card.foreign_eval}`);
            
            const numToAdd = parseInt(input);

            if (!isNaN(numToAdd) && numToAdd > 0 && numToAdd <= max) {
                for (let i = 0; i < numToAdd; i++) {
                    selectedCards.push(card.id);
                }
            } else if (input !== null && input.trim() !== "") {
                alert(`無効な入力です。1から${max}までの半角数字を入力してください。`);
            }
            // キャンセルの場合は何もしない
            
        } else {
            // 通常のカード
            selectedCards.push(card.id);
        }
    }
    
    // 画面を再描画して、選択状態を更新
    renderCards();
    // 合計値を再計算して表示
    calculateAndRenderTotalStats(); 
}


// --- 5. 分岐するタイプのカード (ID: 5) ---
function showOptionSelection(card) {
    let message = `「${card.name}」を選択しました。どちらのアップグレードを選びますか？\n\n`;
    let optionsText = "";
    
    card.options.forEach((opt, index) => {
        optionsText += `${index + 1}: ${opt.optionName} (予算: ${opt.budget}, 評価: ${opt.popularity}, 海外: ${opt.foreign_eval})\n`;
    });

    const selection = prompt(message + optionsText + "\n1または2を入力してください:");

    if (selection === "1" || selection === "2") {
        const selectedOption = card.options[parseInt(selection) - 1];
        
        selectedCards.push({
            id: card.id,
            name: card.name + ' (' + selectedOption.optionName + ')',
            option: selectedOption
        });
        
        renderCards();
        calculateAndRenderTotalStats();
        
    } else {
        alert("選択がキャンセルされました。");
    }
}


// --- 6. 合計値の計算と表示ロジック ---
function calculateAndRenderTotalStats() {
    
    // 初期値の定義
    const totalStats = { budget: 0, popularity: 0, foreign_eval: 0, economic_impact: 0 };
    let selectedCardCount = 0;

    selectedCards.forEach(item => {
        selectedCardCount++;
        
        if (typeof item === 'number') {
            // 🌟 通常のカード または 複数回選択カード (ID: 1-4, 6) の場合
            const card = cardData.find(c => c.id === item);
            if (card) {
                totalStats.budget += card.budget;
                totalStats.popularity += card.popularity;
                totalStats.foreign_eval += card.foreign_eval;
                totalStats.economic_impact += card.economic_impact;
            }
        } else if (typeof item === 'object' && item.option) {
            // 🌟 オプション付きカード (ID: 5) の場合
            const option = item.option;
            totalStats.budget += option.budget;
            totalStats.popularity += option.popularity;
            totalStats.foreign_eval += option.foreign_eval;
            totalStats.economic_impact += option.economic_impact;
        }
    });

    // 合計値をHTMLに表示
    totalStatsElement.innerHTML = `
        <h2>選択中の合計ステータス</h2>
        <p>合計予算: <strong>${totalStats.budget}</strong></p>
        <p>合計国民からの評価: <strong>${totalStats.popularity}</strong></p>
        <p>合計海外からの評価: <strong>${totalStats.foreign_eval}</strong></p>
        <p>合計経済効果: <strong>${totalStats.economic_impact}</strong></p>
        <p>（実行施策数: ${selectedCardCount}枚）</p>
    `;
}


// ページが読み込まれたら、最初のカードを描画し、合計値を表示する
renderCards();
calculateAndRenderTotalStats();