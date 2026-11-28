<div align="center">

# 🐧 Linux 冒險：Kernel-7

### 在真實的 Linux 終端機裡，用玩遊戲的方式從入門到精通命令列。

<p>
  <a href="#-課程地圖"><img src="https://img.shields.io/badge/關卡-230_關-2ea043?style=for-the-badge" alt="230 Levels"></a>
  <a href="#-課程地圖"><img src="https://img.shields.io/badge/階段-11_階段-1f6feb?style=for-the-badge" alt="11 Stages"></a>
  <a href="#-離線-ai-領航員pip"><img src="https://img.shields.io/badge/離線_AI-Qwen3.5--4B-8957e5?style=for-the-badge" alt="Offline AI Qwen3.5-4B"></a>
  <a href="#-深淺主題自適應"><img src="https://img.shields.io/badge/終端機主題-淺色_%2F_深色自動適配-0ea5e9?style=for-the-badge" alt="Light & Dark Theme"></a>
  <a href="#-多語系支援"><img src="https://img.shields.io/badge/語言-繁體_%2F_简体_%2F_EN-e34c26?style=for-the-badge" alt="Trilingual"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-64748b?style=for-the-badge" alt="MIT License"></a>
</p>

<p>
  <a href="#-快速開始">快速開始</a> ·
  <a href="#-為什麼選擇-playnux">核心亮點</a> ·
  <a href="#-介面設計">介面預覽</a> ·
  <a href="#-離線-ai-領航員pip">問 Pip</a> ·
  <a href="#-課程地圖">課程地圖</a> ·
  <a href="#-slash-指令一覽">指令一覽</a> ·
  <a href="#-新增關卡與開發">開發者指南</a>
</p>

</div>

---

> **故事背景**：你是剛接手 **Kernel-7 號空間站**的新任系統管理員。前任管理員 Vega 神秘失蹤，站上的守護程序 Warden 開始做出反常舉動。  
> 領航企鵝 **Pip** 將一路陪你追查真相——每一條線索，都是你親手用 `cat`、`grep`、`find`、`ss`、`strace` 從真實檔案、日誌與程序裡挖出來的。

```bash
curl -fsSL https://raw.githubusercontent.com/Icarus603/linux-by-playing/main/install.sh | bash
playnux
```

---

## ✨ 為什麼選擇 `playnux`

大多數命令列教學網站只提供「比對字串」的假終端機。**Kernel-7 給你一顆真正的 Ubuntu 容器與常駐 Bash PTY**——怎麼解題都可以，系統只檢查最終的真實狀態。

| 核心能力 | 產品設計 |
|---|---|
| 🐚 **真實 Bash，不是模擬器** | 內建完整 Ubuntu 24.04 環境與真實 PTY，支援管線、重新導向、`vim` / `less` / `man` / `top` 全螢幕切換。 |
| 🎯 **230 關 × 11 階段漸進設計** | 從 `pwd` 一路涵蓋到 `strace`、`iptables`、`git` 與 Shell 腳本；隨進度逐步撤除鷹架，每階段末附帶 Boss 實戰。 |
| 🤖 **100% 離線 AI 助教（Pip）** | 內建本機 `Qwen3.5-4B` 模型與約 3.5 萬個知識塊（man page、tldr-pages、核心文件），結合 RAG 與劇情防劇透。 |
| 🎨 **終端機淺色 / 深色自動適配** | 透過 OSC 11 與 `$COLORFGBG` 即時偵測終端機背景（支援 Docker PTY 與即時切換），亦可用 `/theme` 手動切換。 |
| 🌐 **三語原生切換** | 支援 **繁體中文**、**简体中文**、**English**，介面、關卡、失敗回饋與 Pip 的 AI 回答語言同步切換（`/language`）。 |
| 🛡️ **安全沙盒預設** | 非特權 Docker 容器執行（預設 `--network none`、記憶體／PID 上限），並自動攔截 `rm -rf /` 等毀滅性指令。 |

---

## 🖥️ 介面設計

```text
KERNEL-7  階段 3/11 搜尋與定位 · 已完成 44/230  連勝 2              資深工程師 1714 XP ━━━━━━━╸━━
  ▄███▄   ╭──────────────────────────────────────────────────────────────────────────────╮
 ▐█o o█▌  │ 一個專案有成百上千個檔案，不可能一個個 grep。加上 -r（recursive，遞迴）就能讓   │
▗▐█ v █▌▖ │ grep 搜尋「整個目錄底下的所有檔案」：grep -r 關鍵字 目錄。                      │
 ▝▜███▛▘  ╰──────────────────────────────────────────────────────────────────────────────╯
  ▀▘ ▝▀   ╭──────────────────────────────────────────────────────────────────────────────╮
          │ ◆ 任務 3-09 · grep -r 遞迴搜尋                                               │
          │ 在 project 目錄底下搜尋 api_key=，answer 提交 = 後面的值。                    │
          │ 指令  grep                                                                   │
          ╰──────────────────────────────────────────────────────────────────────────────╯
~ $ grep -r api_key= project
project/config/prod.env:api_key=k3y-8812-zz

──────────────────────────────────────────────────────────────────────────────────────────
player@kernel-7:~$ █ 輸入指令… help 查看說明 · ! 和 Pip 聊天
──────────────────────────────────────────────────────────────────────────────────────────
↑↓ 歷史 · Tab 補全 · ! 和 Pip 聊天 · /levels 選關 · /help 指令 · /quit 離開
```

- **固定頂部舞台**：Pip（含打字機效果與動畫）與目前關卡的金框任務卡常駐頂端，目標一目了然。
- **可捲動紀錄區**：指令輸出（`$`）與自然語言對話（`●`）保留在中間區域，隨時往上捲動回顧；支援滑鼠拖曳選取即複製。
- **全螢幕程式無縫接管**：執行 `man`、`less`、`vim`、`top` 時自動交出終端機，離開後立刻回到遊戲 HUD。

---

## 🎨 深淺主題自適應

`playnux` 預設為 **自動模式（`auto`）**，會透過 `$COLORFGBG` 與 **OSC 11** 主動查詢終端機實際背景色，無論在深色或淺色終端機（如 Ghostty、iTerm2、Kitty、WezTerm、Apple Terminal）中皆可保持清晰對比；即使在 Docker 容器內也能正常偵測並跟隨系統深淺模式即時切換。

- `/theme`：開啟主題選擇器（支援 `↑↓` 即時預覽）
- `/theme auto` · `/theme light` · `/theme dark`：直接切換並儲存偏好（亦可透過 `LBP_THEME` 環境變數指定）

---

## 💬 離線 AI 領航員：Pip

| 使用方式 | 說明 |
|---|---|
| **`!` 聊天模式** | 在輸入框行首輸入 `!` 進入聊天模式（輸入框轉為藍色），用自然語言連續提問，Pip 會記得最近幾輪對話與終端機操作記錄；`Esc` 回到指令模式。 |
| **`/ask 問題`** | 單次提問，不切換輸入模式。 |
| **`/explain [指令]`** | 請 Pip 解釋指定指令的用途、常見選項與陷阱；不加參數則自動整理本關會用到的指令。 |
| **`/why`** | 根據上一個指令的結束碼與輸出診斷失敗原因。 |

Pip 會先檢索離線知識庫，再交由本機 `Qwen3.5-4B` 產生回答；詢問劇情時只會依據你「已經查到的線索」推論，不劇透。相關文件見 [docs/MODELS.md](docs/MODELS.md)、[docs/STORY.md](docs/STORY.md) 與 [THIRD_PARTY.md](THIRD_PARTY.md)。

---

## 🚀 快速開始

### 環境需求

| 你需要準備 | 完全不需要 |
|---|---|
| **Docker**（macOS 推薦 [OrbStack](https://orbstack.dev)）與 **git** | 本機安裝 Bun / Node / Python / 編譯器 |
| **7 GB 以上**可用磁碟與足夠記憶體（預設容器上限 `5 GB`） | 任何帳號、API Key 或遊戲中連線（建置後完全離線） |

> [!NOTE]
> **關於首次建置**：本專案為從原始碼建置（無預建映像）。第一次執行 `playnux` 會在本地編譯 `llama.cpp`、下載約 `2.6 GB` 的 `Qwen3.5-4B` 模型並建立 RAG 知識庫（約需十幾分鐘，視網路與 CPU 而定）；完成後映像約 `6.5 GB`，之後啟動皆為秒開。  
> 若只想快速體驗核心關卡與離線知識庫（不含 4B 對話模型），可改建精簡版：
> ```bash
> docker build --build-arg WITH_LLM=0 -t lbp:dev .
> ```

### 安裝方式

**方式一：一行安裝（推薦）**

```bash
curl -fsSL https://raw.githubusercontent.com/Icarus603/linux-by-playing/main/install.sh | bash
playnux
```

腳本會將倉庫 clone 至 `~/.local/share/playnux`，並在 `~/.local/bin/playnux` 建立執行指令（請確認 `~/.local/bin` 已加入 `PATH`）。

**方式二：從原始碼執行**

```bash
git clone https://github.com/Icarus603/linux-by-playing.git
cd linux-by-playing
./playnux
```

### 日常 CLI 指令

| 指令 | 說明 |
|---|---|
| `playnux` | 啟動或繼續遊戲（未建置映像時自動建置） |
| `playnux update` | `git pull` 並重建映像以取得最新關卡與功能 |
| `playnux build` | 強制重新建置 Docker 映像 |
| `playnux reset` | 重置所有遊戲進度（須輸入 `yes` 確認） |
| `playnux verify` | 執行全部關卡自動化解答驗證（開發用） |
| `playnux shell` | 直接進入容器內除錯 |

進度存檔於 `~/.linux-by-playing`，與 Docker 映像完全分離，重建或更新映像不會遺失進度；記憶體上限可透過 `LBP_MEM` 調整。

---

## ⌨️ Slash 指令一覽

輸入 `/` 會彈出可篩選的指令選單（`↑↓` 選擇、`Enter` 執行、`Tab` 填入、`Esc` 關閉）：

| 類別 | 指令 | 說明 |
|---|---|---|
| **一般** | `/help` · `/quit` | 查看所有指令、安全離開遊戲（進度自動存檔，`Ctrl-D` 亦可） |
| **解題輔助** | `/hint` · `/explain [指令]` · `/why` | 顯示提示（會少拿部分 XP）、解釋指令、診斷上一指令失敗原因 |
| **提問與狀態** | `/ask 問題` · `/clear` · `/copy` | 單次提問、清空紀錄區、複製上一指令輸出到剪貼簿 |
| **關卡導覽** | `/levels` · `/goto [2-03]` · `/prev` · `/next` · `/continue` | 選關（`←→` 跳階段，可重玩已通關）、前後切關、回到最新進度 |
| **關卡控制** | `/restart` · `/skip` · `/reset` | 重來本關、跳過本關、重置全部進度（須 `/reset confirm`） |
| **進度與挑戰** | `/map` · `/stats` · `/badges` · `/lore` · `/hard` | 階段總覽、等級 XP、成就徽章、日誌碎片、困難模式（無提示且 XP ×1.5） |
| **外觀與語言** | `/theme [auto\|dark\|light]` · `/language [tw\|cn\|en]` | 切換深淺配色主題、切換介面／關卡／Pip 回答語言 |
| **彩蛋** | `/tip` · `/joke` · `/dance` | Linux 小技巧、工程師笑話、看 Pip 跳舞 |

---

## 🎮 遊戲化機制

- **連勝與速通**：連續不用提示通關可累積連勝加分；在標準時間內過關獲得快速通關獎勵。
- **指令高爾夫（Command Golf）**：部分關卡設有字元數目標，用更精簡的指令過關額外 `+10 XP`。
- **困難模式（`/hard`）**：隱藏提示與建議指令標籤，所有獲得經驗值 `×1.5`。
- **成就徽章與劇情碎片**：達成特定里程碑解鎖徽章，通關關鍵節點拼湊前任管理員留下的日誌線索。

---

## 📚 課程地圖

共 **11 個階段、230 道關卡**，每階段結尾皆有一場綜合實戰 Boss，第 11 階段最後更有同時修復五種系統故障的終極值班考驗。完整指令清單見 [docs/CURRICULUM.md](docs/CURRICULUM.md)。

| 階段 | 主題 | 涵蓋重點 |
|---|---|---|
| **1** | 生存入門 | `pwd`、`ls`、`cd`、`cat`、絕對與相對路徑 |
| **2** | 檔案與目錄 | `touch`、`mkdir`、`cp`、`mv`、`rm`、萬用字元、連結 |
| **3** | 搜尋與定位 | `find`、`grep`、`xargs`、`locate`、正規表示式 |
| **4** | 文字處理與管線 | 重新導向、`\|`、`sort`、`uniq`、`cut`、`tr`、`sed`、`awk` |
| **5** | 權限與使用者 | `chmod`、`chown`、`sudo`、群組、Sticky / Setgid、ACL |
| **6** | 程序與資源 | `ps`、`top`、`kill`、`bg`/`fg`、`nohup`、`nice`、`df`/`du` |
| **7** | 系統管理 | `systemctl`、`journalctl`、`cron`、`logrotate`、環境變數 |
| **8** | Shell 腳本 | 變數、條件判斷、迴圈、函式、`getopts`、`trap`、`shellcheck` |
| **9** | 網路 | `ip`、`ping`、`curl`、`jq`、`ss`、`nc`、`iptables`、`ssh`/`scp` |
| **10** | 編輯器與開發工具 | `nano`、`vim`、`tmux`、`git`、`make`、`diff`/`patch` |
| **11** | 精通 | `strace`、`ldd`、`strings`、`xxd`、`/proc`、系統安全加固與終章 |

---

## 🧩 新增關卡與開發

<details>
<summary>專案結構、關卡 YAML 規格與開發者驗證指令</summary>

### 目錄結構

```text
src/engine/          關卡載入、判定、存檔、徽章、verify 引擎
src/shell/           PTY 常駐 bash、輸出緩衝
src/hud/             Ink 介面、Pip、主題偵測、slash 指令（透過 ink.ts 轉接）
src/ask/             RAG 檢索與本機 LLM 對話整合
src/i18n/            繁體 / 簡體（OpenCC）/ 英文多語系字典與測試
docker/              玩家 bashrc、入口腳本、模擬 systemctl/journalctl
levels/              230 道關卡 YAML（11 個階段）
docs/                課程地圖、I18N、模型與劇情設計文件
vendor/ink/          訂製版 Ink（詳見 vendor/ink/NOTICE.md）
```

### 新增關卡 YAML

在 `levels/<階段>/` 新增 YAML 檔案，欄位定義見 [src/engine/types.ts](src/engine/types.ts)：

| 欄位 | 說明 |
|---|---|
| `setup` / `check` / `solution` | 建立關卡環境 / 判定腳本（`exit 0` 通過，stdout 第一行作為具體失敗回饋）/ 參考解答 |
| `cwd` / `cleanup` | 玩家起始目錄 / 離開關卡時清理系統層副作用 |
| `reveal` | 通關後 Pip 揭露的劇情碎片 |
| `golf` + `golf_solution` | 高爾夫字元數目標與驗證可達成的最短解答 |

`check` 腳本可用環境變數：`LBP_LAST`（最後輸入指令）、`LBP_CWD`、`LBP_ANSWER`、`LBP_RC`（上一指令結束碼）。  
撰寫後可執行 `playnux verify <關卡 id>` 驗證（含反斜線的字串請使用 YAML 區塊純量 `|`；`pgrep -f` 建議寫成 `[s]tubborn` 以免匹配檢查腳本自身）。多語系檢查流程見 [docs/I18N.md](docs/I18N.md)。

</details>

---

## 📝 授權與聲明

- **原創授權**：本專案原創程式碼與關卡內容採 [MIT License](LICENSE) 授權。
- **第三方內容**：內建知識庫（tldr-pages `CC BY 4.0`、Linux kernel Documentation `GPL-2.0`、系統 man page）、`llama.cpp`（MIT）與 `Qwen3.5-4B`（Apache-2.0）等授權與來源詳見 [THIRD_PARTY.md](THIRD_PARTY.md)。
- **關於 `vendor/ink`**：訂製版 Ink 來源授權狀態與替換邊界（[src/hud/ink.ts](src/hud/ink.ts)）詳見 [vendor/ink/NOTICE.md](vendor/ink/NOTICE.md) 與 [THIRD_PARTY.md](THIRD_PARTY.md)。
- **模擬 init**：容器內不執行真實 systemd，`systemctl` / `journalctl` 為介面一致的模擬指令（`systemctl --version` 會如實說明）。
