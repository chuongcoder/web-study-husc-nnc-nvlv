(function() {
    "use strict";

    // 1. Tự động ẩn trên trang đăng nhập (dang-nhap.html)
    const fileName = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (fileName === "dang-nhap.html" || fileName === "login.html") return;
    if (fileName === "index.html" && document.querySelector("input[type='password']")) return;

    // 2. Cấu hình HUSC AI Chat Bot
    const CONFIG = {
        botName: "HUSC AI Chat Bot",
        botSubtitle: "Trợ lý AI Học tập & Giáo trình",
        defaultGeminiApiKey: "", // Có thể dán sẵn API Key Gemini vào đây
        geminiModel: "gemini-2.5-flash",
        primaryLogo: "Logo-DH-Khoa-Hoc-Hue-HUSC_2.webp",
        fallbackLogo: "assets/image/Logo-DH-Khoa-Hoc-Hue-HUSC_2.webp"
    };

    const savedUser = localStorage.getItem("husc_logged_in_user") || "26t1050011@husc.edu.vn";
    const userHandle = savedUser.includes("@") ? savedUser.split("@")[0] : savedUser;
    const studentName = userHandle.toLowerCase() === "26t1050011" ? "Nguyễn Ngọc Chương" : savedUser;

    // 3. Chèn CSS giao diện
    const style = document.createElement("style");
    style.textContent = [
        "#husc-ai-launcher{position:fixed;right:22px;bottom:22px;z-index:9998;display:flex;align-items:center;gap:10px;background:linear-gradient(135deg,#0f3c68,#165b9c 60%,#0284c7);color:#fff;border:none;border-radius:999px;padding:10px 18px 10px 12px;font-family:'Be Vietnam Pro',system-ui,sans-serif;font-size:13.5px;font-weight:700;cursor:pointer;box-shadow:0 10px 28px rgba(15,60,104,.35);transition:transform .2s}",
        "#husc-ai-launcher:hover{transform:translateY(-3px)}",
        ".husc-ai-av{width:34px;height:34px;border-radius:50%;background:#fff;padding:3px;display:flex;align-items:center;justify-content:center;position:relative}",
        ".husc-ai-av img{width:100%;height:100%;object-fit:contain}",
        ".husc-ai-dot{position:absolute;right:-1px;bottom:-1px;width:10px;height:10px;background:#22c55e;border:2px solid #fff;border-radius:50%}",
        "#husc-ai-window{position:fixed;right:22px;bottom:84px;width:385px;max-width:calc(100vw - 28px);height:535px;max-height:calc(100vh - 110px);background:#fff;border-radius:18px;box-shadow:0 20px 50px rgba(15,23,42,.25);border:1px solid #e2e8f0;display:none;flex-direction:column;overflow:hidden;z-index:9999;font-family:'Be Vietnam Pro',system-ui,sans-serif}",
        "#husc-ai-window.open{display:flex}",
        ".husc-ai-head{background:linear-gradient(135deg,#0f3c68,#165b9c);color:#fff;padding:13px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px}",
        ".husc-ai-head-l{display:flex;align-items:center;gap:10px}",
        ".husc-ai-head-logo{width:36px;height:36px;border-radius:50%;background:#fff;padding:4px;object-fit:contain}",
        ".husc-ai-title{font-size:14.5px;font-weight:800;margin:0}",
        ".husc-ai-sub{font-size:11px;color:#bae6fd;margin-top:2px}",
        ".husc-ai-acts{display:flex;gap:6px}",
        ".husc-ai-ibtn{background:rgba(255,255,255,.16);border:none;color:#fff;width:30px;height:30px;border-radius:8px;cursor:pointer;font-size:14px}",
        ".husc-ai-ibtn:hover{background:rgba(255,255,255,.28)}",
        ".husc-ai-cfg{background:#f8fafc;border-bottom:1px solid #e2e8f0;padding:12px 14px;display:none;font-size:12px;color:#334155}",
        ".husc-ai-cfg.open{display:block}",
        ".husc-ai-cfg-row{display:flex;gap:6px;margin-top:6px}",
        ".husc-ai-cfg-row input{flex:1;padding:7px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:12px}",
        ".husc-ai-cfg-row button{background:#165b9c;color:#fff;border:none;border-radius:8px;padding:0 12px;font-weight:700;cursor:pointer}",
        ".husc-ai-msgs{flex:1;padding:14px;overflow-y:auto;background:#f1f5f9;display:flex;flex-direction:column;gap:10px}",
        ".husc-ai-msg{display:flex;flex-direction:column;max-width:85%}",
        ".husc-ai-msg.bot{align-self:flex-start}",
        ".husc-ai-msg.user{align-self:flex-end}",
        ".husc-ai-bbl{padding:10px 13px;border-radius:14px;font-size:13px;line-height:1.5;word-wrap:break-word}",
        ".husc-ai-msg.bot .husc-ai-bbl{background:#fff;color:#0f172a;border:1px solid #e2e8f0;border-bottom-left-radius:4px}",
        ".husc-ai-msg.user .husc-ai-bbl{background:#165b9c;color:#fff;border-bottom-right-radius:4px}",
        ".husc-ai-bbl a{color:#165b9c;font-weight:700;text-decoration:underline}",
        ".husc-ai-time{font-size:10px;color:#94a3b8;margin-top:3px;padding:0 4px}",
        ".husc-ai-msg.user .husc-ai-time{text-align:right}",
        ".husc-ai-chips{padding:8px 12px;background:#fff;border-top:1px solid #f1f5f9;display:flex;gap:6px;overflow-x:auto}",
        ".husc-ai-chip{flex-shrink:0;border:1px solid #bfdbfe;background:#eff6ff;color:#165b9c;font-size:11.5px;font-weight:600;padding:5px 10px;border-radius:999px;cursor:pointer}",
        ".husc-ai-chip:hover{background:#dbeafe}",
        ".husc-ai-bar{padding:10px 12px;background:#fff;border-top:1px solid #e2e8f0;display:flex;align-items:center;gap:8px}",
        ".husc-ai-bar input{flex:1;border:1px solid #cbd5e1;border-radius:999px;padding:9px 14px;font-size:13px;outline:none}",
        ".husc-ai-bar input:focus{border-color:#165b9c}",
        ".husc-ai-send{width:38px;height:38px;border-radius:50%;border:none;background:#165b9c;color:#fff;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}",
        ".husc-ai-send:hover{background:#0f3c68}"
    ].join("\n");
    document.head.appendChild(style);

    // 4. Tạo giao diện HTML
    const root = document.createElement("div");
    root.id = "husc-ai-chatbot-root";
    root.innerHTML = [
        '<button type="button" id="husc-ai-launcher" aria-label="Mở HUSC AI Chat Bot">',
        '  <span class="husc-ai-av">',
        '    <img src="' + CONFIG.primaryLogo + '" alt="HUSC AI" onerror="if(!this.dataset.f){this.dataset.f=\'1\';this.src=\'' + CONFIG.fallbackLogo + '\';}else{this.style.display=\'none\';}" />',
        '    <span class="husc-ai-dot"></span>',
        '  </span>',
        '  <span>' + CONFIG.botName + '</span>',
        '</button>',
        '<section id="husc-ai-window">',
        '  <header class="husc-ai-head">',
        '    <div class="husc-ai-head-l">',
        '      <img src="' + CONFIG.primaryLogo + '" alt="Logo" class="husc-ai-head-logo" onerror="if(!this.dataset.f){this.dataset.f=\'1\';this.src=\'' + CONFIG.fallbackLogo + '\';}else{this.style.display=\'none\';}" />',
        '      <div><h4 class="husc-ai-title">' + CONFIG.botName + '</h4><div class="husc-ai-sub">● ' + CONFIG.botSubtitle + '</div></div>',
        '    </div>',
        '    <div class="husc-ai-acts">',
        '      <button type="button" class="husc-ai-ibtn" id="huscAiCfgBtn" title="Cài đặt Gemini API Key">⚙</button>',
        '      <button type="button" class="husc-ai-ibtn" id="huscAiClrBtn" title="Xóa lịch sử chat">🗑</button>',
        '      <button type="button" class="husc-ai-ibtn" id="huscAiClsBtn" title="Đóng">✕</button>',
        '    </div>',
        '  </header>',
        '  <div class="husc-ai-cfg" id="huscAiCfgPanel">',
        '    <div><strong>🔑 Kết nối Google Gemini AI thực tế:</strong></div>',
        '    <div class="husc-ai-cfg-row">',
        '      <input type="password" id="huscAiKeyInp" placeholder="Dán API Key AIzaSy..." />',
        '      <button type="button" id="huscAiSaveBtn">Lưu</button>',
        '    </div>',
        '  </div>',
        '  <div class="husc-ai-msgs" id="huscAiMsgs"></div>',
        '  <div class="husc-ai-chips" id="huscAiChips">',
        '    <button type="button" class="husc-ai-chip" data-q="Tìm giáo trình & sách ngoại ngữ">📚 Sách Map</button>',
        '    <button type="button" class="husc-ai-chip" data-q="Xem khóa học & thi online">🎓 Khóa học &amp; Thi</button>',
        '    <button type="button" class="husc-ai-chip" data-q="Kiểm tra đơn hàng của tôi">🧾 Đơn hàng</button>',
        '    <button type="button" class="husc-ai-chip" data-q="Mã giảm giá sinh viên">🎁 Mã giảm giá</button>',
        '  </div>',
        '  <form class="husc-ai-bar" id="huscAiForm">',
        '    <input type="text" id="huscAiInp" placeholder="Nhập câu hỏi cho HUSC AI Chat Bot..." autocomplete="off" />',
        '    <button type="submit" class="husc-ai-send" aria-label="Gửi">➤</button>',
        '  </form>',
        '</section>'
    ].join("");
    document.body.appendChild(root);

    // 5. Logic hội thoại & gọi AI
    const msgsEl = document.getElementById("huscAiMsgs");
    const winEl = document.getElementById("husc-ai-window");
    const inpEl = document.getElementById("huscAiInp");
    const cfgPanel = document.getElementById("huscAiCfgPanel");
    const keyInp = document.getElementById("huscAiKeyInp");

    const CHAT_KEY = "husc_ai_chat_history_" + userHandle;
    const API_KEY_STORE = "husc_ai_gemini_api_key";
    keyInp.value = localStorage.getItem(API_KEY_STORE) || CONFIG.defaultGeminiApiKey;

    function nowTime() {
        return new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
    }

    function loadHistory() {
        try {
            const arr = JSON.parse(localStorage.getItem(CHAT_KEY) || "[]");
            if (arr.length > 0) return arr;
        } catch (e) {}
        return [{
            sender: "bot",
            html: "Xin chào <strong>" + studentName + "</strong>! 👋<br>Mình là <strong>" + CONFIG.botName + "</strong>. Mình có thể giúp bạn tìm giáo trình, sách ngoại ngữ, kiểm tra đơn hàng và giải đáp kiến thức môn học!",
            time: nowTime()
        }];
    }

    let history = loadHistory();

    function render() {
        msgsEl.innerHTML = history.map(function(m) {
            return '<div class="husc-ai-msg ' + m.sender + '"><div class="husc-ai-bbl">' + m.html + '</div><div class="husc-ai-time">' + m.time + '</div></div>';
        }).join("");
        msgsEl.scrollTop = msgsEl.scrollHeight;
    }

    function pushMsg(sender, html) {
        history.push({ sender: sender, html: html, time: nowTime() });
        if (history.length > 40) history = history.slice(-40);
        localStorage.setItem(CHAT_KEY, JSON.stringify(history));
        render();
    }

    function localReply(text) {
        const q = text.toLowerCase();
        if (q.includes("đơn hàng") || q.includes("hóa đơn") || q.includes("vật phẩm")) {
            let orders = [];
            try { orders = JSON.parse(localStorage.getItem("husc_orders") || "[]"); } catch (e) {}
            const total = 6 + orders.length;
            const latest = orders.length > 0 ? "<br>• Mới nhất: <strong>" + orders[0].course + "</strong> (" + orders[0].priceText + ")" : "";
            return "Tài khoản <strong>" + studentName + "</strong> hiện có <strong>" + total + " đơn hàng</strong>." + latest + '<br>👉 Xem chi tiết tại <a href="don-hang.html">Đơn hàng</a> hoặc <a href="kho-vat-pham.html">Kho vật phẩm</a>.';
        }
        if (q.includes("giảm giá") || q.includes("mã")) {
            return "🎁 <strong>Mã ưu đãi sinh viên HUSC:</strong><br>• <strong>HUSC20</strong>: Giảm 20% tổng tiền sách.<br>• <strong>SINHVIEN</strong>: Giảm ngay 30.000đ.<br>• Freeship đơn sách từ 300.000đ.";
        }
        if (q.includes("sách") || q.includes("giáo trình") || q.includes("ngoại ngữ") || q.includes("jlpt") || q.includes("hsk") || q.includes("ielts")) {
            return '📚 <strong>Tủ sách Giáo trình &amp; Ngoại ngữ Sách Map:</strong> Đầy đủ sách Đại cương, CNTT, Kinh tế – Luật, Y Dược – Kỹ thuật và Ngoại ngữ (JLPT, HSK, IELTS, VSTEP, TOPIK, Tiếng Đức).<br>👉 Mở ngay <a href="sach-map.html">Trang Sách Map</a>.';
        }
        if (q.includes("khóa học") || q.includes("thi") || q.includes("câu hỏi")) {
            return '🎓 Truy cập nhanh khu vực học tập:<br>• <a href="khoa-hoc-cua-toi.html">Khóa học của tôi</a> &amp; <a href="khoa-hoc.html">Tất cả khóa học</a><br>• <a href="thi-online.html">Thi Online</a> &amp; <a href="cau-hoi-da-luu.html">Câu hỏi đã lưu</a>';
        }
        return 'Mình đã ghi nhận câu hỏi: <em>"' + text + '"</em>.<br>Bấm biểu tượng <strong>⚙</strong> ở góc trên khung chat để nhập <strong>Gemini API Key</strong> bật AI giải đáp chuyên sâu mọi học phần, hoặc mở nhanh <a href="sach-map.html">Sách Map</a> / <a href="don-hang.html">Đơn hàng</a>.';
    }

    async function askAI(prompt) {
        const apiKey = (localStorage.getItem(API_KEY_STORE) || CONFIG.defaultGeminiApiKey).trim();
        if (!apiKey) return localReply(prompt);

        const url = "https://generativelanguage.googleapis.com/v1beta/models/" + CONFIG.geminiModel + ":generateContent?key=" + encodeURIComponent(apiKey);
        try {
            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    system_instruction: { parts: [{ text: "Bạn là " + CONFIG.botName + ", trợ lý AI hỗ trợ sinh viên Đại học Khoa học Huế (HUSC) và hệ thống Mapstudy. Trả lời ngắn gọn, rõ ràng bằng tiếng Việt." }] },
                    contents: [{ role: "user", parts: [{ text: prompt }] }]
                })
            });
            const data = await res.json();
            if (!res.ok) throw new Error((data.error && data.error.message) || "Lỗi API");
            const reply = data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0].text;
            if (!reply) return localReply(prompt);
            return reply.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
        } catch (err) {
            return "⚠️ Lỗi Gemini API (" + err.message + "):<br><br>" + localReply(prompt);
        }
    }

    async function send(raw) {
        const text = raw.trim();
        if (!text) return;
        pushMsg("user", text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"));
        inpEl.value = "";

        const waitEl = document.createElement("div");
        waitEl.className = "husc-ai-msg bot";
        waitEl.innerHTML = '<div class="husc-ai-bbl">Đang trả lời...</div>';
        msgsEl.appendChild(waitEl);
        msgsEl.scrollTop = msgsEl.scrollHeight;

        const replyHtml = await askAI(text);
        waitEl.remove();
        pushMsg("bot", replyHtml);
    }

    // 6. Gắn sự kiện nút bấm
    document.getElementById("husc-ai-launcher").addEventListener("click", function() {
        winEl.classList.toggle("open");
        if (winEl.classList.contains("open")) {
            render();
            inpEl.focus();
        }
    });
    document.getElementById("huscAiClsBtn").addEventListener("click", function() { winEl.classList.remove("open"); });
    document.getElementById("huscAiCfgBtn").addEventListener("click", function() { cfgPanel.classList.toggle("open"); });
    document.getElementById("huscAiSaveBtn").addEventListener("click", function() {
        const val = keyInp.value.trim();
        localStorage.setItem(API_KEY_STORE, val);
        cfgPanel.classList.remove("open");
        pushMsg("bot", val ? "✅ Đã lưu API Key! <strong>" + CONFIG.botName + "</strong> đã sẵn sàng." : "ℹ️ Đã chuyển về chế độ trợ lý nội bộ.");
    });
    document.getElementById("huscAiClrBtn").addEventListener("click", function() {
        localStorage.removeItem(CHAT_KEY);
        history = loadHistory();
        render();
    });
    document.getElementById("huscAiForm").addEventListener("submit", function(e) {
        e.preventDefault();
        send(inpEl.value);
    });
    document.querySelectorAll("#huscAiChips .husc-ai-chip").forEach(function(btn) {
        btn.addEventListener("click", function() { send(btn.getAttribute("data-q")); });
    });

    render();
})();