const labData = {
  "assumptions": "各題都是獨立的假設案例。當事人具有職災保險被保險人身分，除題目明示外，沒有其他法定排除事由。本實驗室只討論職災保險上的職業傷害認定。",
  "choices": [
    [
      "possible",
      "有可能受到職災保險保障。"
    ],
    [
      "unlikely",
      "較可能不受職災保險保障。"
    ],
    [
      "more",
      "還需要更多資訊。"
    ]
  ],
  "cases": [
    {
      "id": "01",
      "title": "今天不當牛馬",
      "character": "牛牛",
      "situation": "牛牛下班後與朋友去 KTV 唱歌兩小時，結束後騎車回家，途中發生車禍。",
      "reference_choice": "unlikely",
      "explanation": "唱歌兩小時屬非日常生活所必需的私人娛樂，較可能中斷通勤關聯。娛樂結束後開始返家，保障不會當然恢復。",
      "query": "下班後 KTV 唱歌兩小時 私人娛樂 中斷通勤 返家 應經途中",
      "source_ids": [
        "LAW14",
        "LAW17",
        "LAW18"
      ]
    },
    {
      "id": "02",
      "title": "下班還要接小孩",
      "character": "馬馬",
      "situation": "馬馬下班後依照平常返家路線，順道前往附近幼兒園接孩子，途中發生車禍。",
      "reference_choice": "possible",
      "explanation": "合理時間及通勤路線上的日常接送行為，不一定屬於應排除的私人行為。本題依平常路線順道接孩子，有理由認定為職業傷害，仍須依實際時間、路線等事實審查。",
      "query": "下班 通勤 應經途中 順道 幼兒園 接小孩 日常生活所必需",
      "source_ids": [
        "LAW14",
        "LAW17",
        "LAW19"
      ]
    },
    {
      "id": "03",
      "title": "白天學生，晚上牛馬",
      "character": "牛牛",
      "situation": "在學的牛牛下課後，直接騎車前往打工的便利商店，於合理通勤路線上發生事故。",
      "reference_choice": "possible",
      "explanation": "在學學生直接往返學校與勞動場所的應經途中，發生事故受傷也適用職災保險規範。本題有理由認定為職業傷害。",
      "query": "學生 下課 學校 直接前往 勞動場所 打工 應經途中",
      "source_ids": [
        "LAW14"
      ]
    },
    {
      "id": "04",
      "title": "下班了還要送文件",
      "character": "狐狸經理",
      "situation": "牛牛打卡下班後，狐狸經理要求他送公司文件給客戶。牛牛依指示前往客戶所在地，於合理路線上發生車禍。",
      "reference_choice": "possible",
      "explanation": "打卡後仍可能執行雇主指派的職務。本題合理路線上的送件事故，有理由認定為職業傷害。",
      "query": "打卡下班 雇主指派 送文件 客戶 工作場所外 職務 合理途徑",
      "source_ids": [
        "LAW15"
      ]
    },
    {
      "id": "05",
      "title": "休假日的奪命電話",
      "character": "牛牛",
      "situation": "牛牛星期日在家休假，狐狸經理突然要求他立即回公司處理急件。牛牛直接前往公司途中發生事故。",
      "reference_choice": "possible",
      "explanation": "非工作時間受雇主臨時指派出勤，於直接前往勞動場所的合理途徑發生事故，本題有理由認定為職業傷害。",
      "query": "星期日 休假 非工作時間 臨時指派 出勤 直接前往 公司",
      "source_ids": [
        "LAW15"
      ]
    },
    {
      "id": "06",
      "title": "尾牙到底算不算上班",
      "character": "狐狸經理",
      "situation": "公司在工作群組宣布全體員工務必參加尾牙，不得無故缺席。牛牛從家中直接前往會場，於合理路線上發生車禍。",
      "reference_choice": "possible",
      "explanation": "公司明確指派參加，牛牛由家中循合理途徑前往，本題有理由認定為職業傷害。私人聚餐仍應分別看雇主有無指派與實際往返情形。",
      "query": "公司 全體員工 不得缺席 雇主指派 尾牙 活動 會場 合理途徑",
      "source_ids": [
        "LAW16"
      ]
    },
    {
      "id": "07",
      "title": "再趕也不能闖紅燈",
      "character": "牛牛",
      "situation": "牛牛在合理的下班返家路線上，於有燈光號誌管制的交岔路口違規闖紅燈，並因此發生車禍。",
      "reference_choice": "unlikely",
      "explanation": "依題目明示的號誌管制路口闖紅燈事實，適用法定排除，不得視為職業傷害。其他交通違規仍須核對是否屬列舉排除。",
      "query": "合理下班路線 燈光號誌 管制 交岔路口 違規 闖紅燈 法定排除",
      "source_ids": [
        "LAW14",
        "LAW17"
      ]
    },
    {
      "id": "08",
      "title": "都到家門口了！",
      "character": "牛牛",
      "situation": "牛牛辛苦工作了一整天，終於回到租屋大樓。沒想到，在走上公共樓梯、尚未進入自己家門時，不小心踩空跌倒，造成腳踝骨折。",
      "reference_choice": "possible",
      "explanation": "通勤終點要看是否已抵達日常居、住處所。牛牛仍在返家必經的公共樓梯，尚未進入自己居住處所，依題目事實有理由認定為職業傷害。",
      "query": "下班 返家 通勤終點 租屋 公共樓梯 共有空間 日常居住處所 尚未抵達",
      "source_ids": [
        "LAW14",
        "LAW20"
      ]
    },
    {
      "id": "09",
      "title": "加班到一半餓扁了",
      "character": "牛牛",
      "situation": "狐狸經理又要求牛牛加班了！晚上七點，牛牛餓得受不了，決定先到附近的便當店買晚餐，再回公司繼續工作。公司並未規定員工必須在工作場所用餐。沒想到，牛牛在購餐的合理往返途中發生車禍。",
      "reference_choice": "possible",
      "explanation": "牛牛仍在加班，且公司沒有規定必須在工作場所用餐。必要外出用餐的應經途中發生事故，依題目事實有理由認定為職業傷害。這題適用審查準則第16條；下班後買晚餐則要另外看與返家通勤的關聯。",
      "query": "晚上七點 加班 用餐 工作場所 必要外出 購餐 往返 回公司 第16條",
      "source_ids": [
        "LAW21"
      ]
    }
  ],
  "sources": {
    "LAW14": {
      "title": "審查準則第4條第1、2項",
      "url": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=N0050008",
      "note": ""
    },
    "LAW15": {
      "title": "審查準則第9條第1、2項",
      "url": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=N0050008",
      "note": ""
    },
    "LAW16": {
      "title": "審查準則第10條第1項",
      "url": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=N0050008",
      "note": ""
    },
    "LAW17": {
      "title": "審查準則第17條第1、4款",
      "url": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=N0050008",
      "note": ""
    },
    "LAW18": {
      "title": "行政院勞工委員會95年1月25日勞保3字第0950000377號函",
      "url": "https://www.bli.gov.tw/0108267.html",
      "note": "歷史函釋引用舊準則第18條第1項第1款；相關私人行為排除對照現行準則第17條第1款，通勤基礎對照第4條。"
    },
    "LAW19": {
      "title": "行政院勞工委員會95年8月16日勞保3字第0950037118號函",
      "url": "https://www.bli.gov.tw/0108267.html",
      "note": "歷史函釋引用舊準則第18條；時間及應經途中對照現行第4條，私人行為與列舉排除事由對照現行第17條。"
    },
    "LAW20": {
      "title": "行政院勞工委員會93年1月9日勞保3字第0930001397號令",
      "url": "https://www.bli.gov.tw/0108267.html",
      "note": "歷史行政令引用當時《勞工保險被保險人因執行職務而致傷病審查準則》第4條；對照現行審查準則第4條第1項。"
    },
    "LAW21": {
      "title": "審查準則第16條",
      "url": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=N0050008",
      "note": ""
    }
  }
};
