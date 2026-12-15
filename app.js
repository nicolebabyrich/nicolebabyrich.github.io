const CASE_STUDIES = {
  invoiceflow: {
    tag: "CASE 01 · ENTERPRISE PROCESS AUTOMATION & DATA CONTROLS",
    title: "INVOICEFLOW E2E — TỰ ĐỘNG HÓA ĐỐI SOÁT HÓA ĐƠN SAP ↔ HẢI QUAN",
    meta: [
      { label: "Vai trò", val: "BA, Solution Builder & QA/UAT" },
      { label: "Đơn vị thực tập", val: "Coats Footwear Vietnam (08–11/2026)" },
      { label: "Công nghệ", val: "n8n (20 nodes) · Docker · JS · ExcelJS · SAP" },
      { label: "Kết quả xác thực", val: "14s Runtime · 17/17 PASS · 553/553 Parity" },
    ],
    github: "https://github.com/nicolebabyrich/invoiceflow-n8n-e2e",
    stages: [
      {
        badge: "01 · BÀI TOÁN (PROBLEM)",
        heading: "Quy trình đối soát thủ công 4 tệp Excel dễ sai sót & tắc nghẽn cuối tháng",
        points: [
          "Bộ phận Tài chính - Kế toán phải đối chiếu thủ công giữa <strong>Bảng kê Tờ khai Hải quan</strong> (<code>BaoCaoToKhai</code>), <strong>SAP Export</strong> (<code>HK63</code>, ~10.322 dòng/tháng), bảng giá gia công <strong>PIR price</strong> (1.306 mã) và mẫu <strong>Viettel e-Invoice</strong>.",
          "Dữ liệu thực tế phát sinh nhiều ngoại lệ phức tạp: hóa đơn kép (<code>2300009848/9915</code>), hóa đơn lặp trên nhiều tờ khai, dòng <code>Qty = 0</code>, lệch ngày Billing Date so với ngày thông quan, và sai số công thức <code>/10</code> cột AA.",
          "Kiểm tra bằng mắt không có dấu vết kiểm toán (Audit Log), dễ vỡ công thức <code>#N/A</code>, <code>#REF!</code> và mất thời gian tỷ lệ thuận theo số lượng chứng từ."
        ]
      },
      {
        badge: "02 · PHÂN TÍCH (ANALYSIS)",
        heading: "Mô hình hóa BPMN AS-IS / TO-BE & Thiết kế kiểm soát Fail-Closed",
        points: [
          "Khảo sát quy trình AS-IS và chuẩn hóa lại luồng TO-BE theo khung tiêu chí <strong>PPAFR</strong> (Šperka &amp; Halaška) và 4 heuristic tái thiết kế của <strong>Dumas</strong>.",
          "Đặc tả hợp đồng dữ liệu JSON cho 2 cổng đầu vào: <code>LOCAL_FOLDER</code> (đọc file SAP Excel) và <code>SAP_API</code> (<code>YINVLST</code> &amp; <code>TCURR</code>).",
          "Thiết kế cơ chế chặn cứng <strong>Fail-Closed</strong>: dừng toàn bộ luồng (<code>BLOCKED</code>) nếu thiếu file, sai lệch tổng <code>&gt; ±0,03 USD</code>, phát hiện triệt tiêu âm/dương (<code>absCheck</code>), thiếu đơn giá PIR (<code>#N/A</code>), hoặc chuỗi path traversal (<code>..</code>)."
        ]
      },
      {
        badge: "03 · THỰC HIỆN (EXECUTION)",
        heading: "Kiến trúc n8n 20 Node song song + Bộ kiểm thử 17/17 ca tự động",
        points: [
          "Đóng gói <strong>n8n v2.4.6 trên Docker</strong> tích hợp <code>exceljs</code> &amp; <code>xlsx</code>; tách Stage 1 chạy song song 2 nhánh (Hải quan &amp; Template || SAP &amp; Tỷ giá) trước khi hội tụ tại Merge <code>08M</code> và lõi xử lý <code>09_engine.js</code>.",
          "Xử lý tự động toàn bộ 6 nhóm ngoại lệ: tách hóa đơn kép, gộp tờ khai trùng bằng <code>\" và \"</code>, loại 79 dòng <code>Qty = 0</code>, kiểm thử bỏ <code>/10</code> có điều kiện, giữ nguyên trạng thái <code>NOT_UPLOADED_TO_VIETTEL</code> để kế toán duyệt cuối.",
          "Tự động xuất nhật ký kiểm toán tiếng Việt <code>*_AUDIT.xlsx</code> (múi giờ UTC+7) gắn mã băm <strong>SHA-256</strong> của tệp tờ khai."
        ]
      },
      {
        badge: "04 · KẾT QUẢ & BÀI HỌC (IMPACT)",
        heading: "14 giây thực thi · Khớp 100% kế toán thủ công (0 USD chênh lệch)",
        points: [
          "<strong>Hiệu năng:</strong> Xử lý 10.322 dòng SAP (lọc 630 dòng khớp → giữ 551 dòng chi tiết + 2 dòng ghi chú = <strong>553 dòng Viettel</strong>) chỉ trong <strong>14 giây</strong> (hỗ trợ tối đa 25.000 dòng/lần chạy).",
          "<strong>Độ chính xác:</strong> <strong>17/17 kịch bản kiểm thử</strong> (phân vùng tương đương &amp; giá trị biên ±0,03 USD) đạt PASS; đối chiếu E2E Human Parity <strong>553/553 dòng khớp 100%</strong>, <code>delta = 0 USD</code>.",
          "<strong>Bài học (Self-Reflection):</strong> Trong hệ thống tài chính, nguyên tắc <em>Fail-Closed</em> và <em>Human-in-the-Loop</em> (không tự động phát hành hóa đơn lên cổng thuế mà dừng ở <code>READY_FOR_REVIEW</code>) quan trọng ngang bằng tốc độ xử lý."
        ]
      }
    ],
    extraHtml: `
      <div class="case-subblock">
        <h4>SƠ ĐỒ LUỒNG XỬ LÝ SONG SONG N8N (20 NODE — STAGE 1 MERGE &amp; FAIL-CLOSED ENGINE)</h4>
        <div style="overflow-x:auto;">
          <svg viewBox="0 0 920 220" style="width:100%;min-width:680px;height:auto;background:#0a0e17;border-radius:10px;padding:8px;">
            <defs>
              <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                <path d="M0,0 L0,6 L7,3 z" fill="#60a5fa" />
              </marker>
            </defs>
            <rect x="14" y="80" width="110" height="52" rx="8" fill="#172554" stroke="#60a5fa"/>
            <text x="69" y="102" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">01 Form 1-Click</text>
            <text x="69" y="118" fill="#93c5fd" font-size="10" text-anchor="middle">Params &amp; Mode</text>

            <rect x="148" y="80" width="118" height="52" rx="8" fill="#172554" stroke="#60a5fa"/>
            <text x="207" y="102" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">02 Config Guard</text>
            <text x="207" y="118" fill="#93c5fd" font-size="10" text-anchor="middle">Block Path ".."</text>

            <rect x="300" y="24" width="210" height="54" rx="8" fill="#111827" stroke="#94a3b8"/>
            <text x="405" y="46" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Nhánh 1: Hải quan &amp; Template</text>
            <text x="405" y="62" fill="#cbd5e1" font-size="10" text-anchor="middle">03–06 Đọc TK* &amp; Buffer Viettel</text>

            <rect x="300" y="136" width="210" height="54" rx="8" fill="#111827" stroke="#94a3b8"/>
            <text x="405" y="158" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Nhánh 2: SAP &amp; Tỷ giá</text>
            <text x="405" y="174" fill="#cbd5e1" font-size="10" text-anchor="middle">06b–08L SAP API / Local HK63 + PIR</text>

            <rect x="542" y="80" width="96" height="52" rx="8" fill="#1e293b" stroke="#60a5fa"/>
            <text x="590" y="102" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">08M Merge</text>
            <text x="590" y="118" fill="#93c5fd" font-size="10" text-anchor="middle">CombineAll</text>

            <rect x="662" y="72" width="128" height="68" rx="8" fill="#1e3a8a" stroke="#93c5fd"/>
            <text x="726" y="96" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">09 Engine.js</text>
            <text x="726" y="112" fill="#e2e8f0" font-size="10" text-anchor="middle">Reconcile ±0.03</text>
            <text x="726" y="126" fill="#e2e8f0" font-size="10" text-anchor="middle">SHA-256 Audit</text>

            <rect x="814" y="30" width="94" height="54" rx="8" fill="#064e3b" stroke="#34d399"/>
            <text x="861" y="53" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">READY (11→16)</text>
            <text x="861" y="69" fill="#a7f3d0" font-size="9.5" text-anchor="middle">Excel + Archive</text>

            <rect x="814" y="130" width="94" height="54" rx="8" fill="#7f1d1d" stroke="#f87171"/>
            <text x="861" y="153" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">BLOCKED (18)</text>
            <text x="861" y="169" fill="#fecaca" font-size="9.5" text-anchor="middle">Audit Log Only</text>

            <line x1="124" y1="106" x2="146" y2="106" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#arrow)"/>
            <line x1="266" y1="96" x2="298" y2="54" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#arrow)"/>
            <line x1="266" y1="116" x2="298" y2="160" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#arrow)"/>
            <line x1="510" y1="51" x2="540" y2="96" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#arrow)"/>
            <line x1="510" y1="163" x2="540" y2="116" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#arrow)"/>
            <line x1="638" y1="106" x2="660" y2="106" stroke="#60a5fa" stroke-width="1.6" marker-end="url(#arrow)"/>
            <line x1="790" y1="92" x2="812" y2="60" stroke="#34d399" stroke-width="1.6" marker-end="url(#arrow)"/>
            <line x1="790" y1="120" x2="812" y2="154" stroke="#f87171" stroke-width="1.6" marker-end="url(#arrow)"/>
          </svg>
        </div>
      </div>
    `,
    artifacts: [
      { src: "assets/01_kiem_thu_thanh_phan_17_cases.png", cap: "Bộ kiểm thử tự động thành phần & hợp đồng dữ liệu: 17/17 ca kiểm thử PASS." },
      { src: "assets/02_kiem_thu_e2e_human_parity.png", cap: "Kiểm thử toàn trình E2E & Human Parity: 553/553 dòng khớp 100% tệp kế toán thủ công." },
      { src: "assets/03_audit_html_e2e_20260814.png", cap: "Báo cáo kiểm toán Audit HTML/JSON chi tiết từng bước đối soát (delta = 0 USD)." },
      { src: "assets/04_audit_excel_kientap_main_20260814.png", cap: "Nhật ký kiểm toán Excel tiếng Việt (*_AUDIT.xlsx) kèm mã băm SHA-256." }
    ]
  },

  dazone: {
    tag: "CASE 02 · FINTECH ANALYTICS & CAUSAL UPLIFT · FIRST RUNNER-UP (DAZONE 2026)",
    title: "ZALOPAY NPU QUALITY (301K TX) & HOME CREDIT CAUSAL UPLIFT POLICY (137K KH)",
    meta: [
      { label: "Thành tích", val: "Á quân (First Runner-Up) — FTU DAZONE 2026" },
      { label: "Quy mô dữ liệu", val: "301.107 giao dịch ZaloPay · 136.992 KH Home Credit" },
      { label: "Công cụ & Mô hình", val: "Python · Power BI · DoWhy · CatBoost · LightGBM · Qini" },
      { label: "Chỉ số cốt lõi", val: "Cash Qini 0.097/0.101 · Card 0.028/0.030 · GeoMean 1.007" },
    ],
    github: "https://github.com/nicolebabyrich/dazone-2026-fintech-analytics",
    stages: [
      {
        badge: "01 · BÀI TOÁN (PROBLEM)",
        heading: "Tăng trưởng bền vững thay vì 'đốt tiền' mua số lượng ảo",
        points: [
          "<strong>Vòng 2 — ZaloPay:</strong> Doanh nghiệp thu hút được 33.659 New Payment Users (NPU), nhưng cần phân biệt đâu là NPU bền vững thực sự và đâu là nhóm chỉ săn khuyến mãi một lần rồi rời bỏ.",
          "<strong>Vòng 3 — Home Credit (HouseCredit):</strong> Với telesales capacity hữu hạn trên 136.992 KH train và 34.080 KH test, cần quyết định <em>gọi Cash Loan hay Credit Card trước</em> cho từng khách hàng để tối đa hóa chuyển đổi gia tăng (incremental gain), không phải dự đoán ai vốn đã muốn mua."
        ]
      },
      {
        badge: "02 · PHÂN TÍCH (ANALYSIS)",
        heading: "NPU Quality Framework (ZaloPay) & Causal Shift (Home Credit)",
        points: [
          "<strong>ZaloPay (301.107 giao dịch):</strong> Xây dựng mô hình <strong>NPU Quality Score (0–5 điểm)</strong> từ 3 trụ cột (Retention, Tỷ lệ Organic, Mở rộng danh mục). Kết quả toàn hệ thống: 66,2% Sustainable vs. 33,8% Unsustainable; 23,0% One-and-done; <strong>39,1% phụ thuộc khuyến mãi 100%</strong>.",
          "Phân loại <strong>4 Campaign Archetypes</strong>: phát hiện nhóm <em>Organic Multiplier</em> (Campaign 7623: chi phí 10K VND, 79,4% sustainable, ROI <strong>74,4x</strong>) vượt xa nhóm <em>Subsidy Trap</em> (Campaign 9037/10249: đốt 50K–100K VND, ROI chỉ 17,9x–22,7x) và nhóm <em>Volume Promo</em> (8932: ROI 9,6x).",
          "<strong>Home Credit:</strong> Tái khung bài toán từ Propensity sang <strong>Causal Uplift</strong>; kiểm chứng phân phối treatment gần ngẫu nhiên (<code>max |SMD| = 0,0659</code>, <code>Cramér's V = 0,026</code>, assignment AUC 0,582–0,585) và vẽ Causal DAG bằng <strong>DoWhy</strong>."
        ]
      },
      {
        badge: "03 · THỰC HIỆN (EXECUTION)",
        heading: "8 Mô hình Uplift, Hàm Qini tự kiểm chứng & Policy Score 5 Nhóm",
        points: [
          "Tạo missing-flag cho 21 cột thiếu ≥10% (giữ tín hiệu lịch sử giúp Cash Qini tăng &gt;30%), chuẩn hóa log-transform tiền tệ, phân tách pipeline CatBoost vs. Sklearn/LightGBM.",
          "So sánh <strong>8 phương pháp</strong> (Random, Propensity, S-Learner CatBoost, T-Learner Logistic/HistGB/LightGBM/CatBoost, Rank-Average Ensemble); tự lập trình <strong>Qini</strong> đối chiếu khớp 4 chữ số thập phân với <code>scikit-uplift</code>.",
          "<strong>Nâng cấp Vòng 3.2:</strong> Chuyển từ pure uplift sang <strong>Policy Score</strong> kết hợp 3 thành phần (Uplift + Expected Conversion + Product Purity) và phân thành <strong>5 nhóm hành động</strong>: <em>Cash Priority</em>, <em>Card Priority</em>, <em>Business Rule Zone</em> (xử lý vùng xám sát nút bằng Cash-Fit / Card-Fit Score), <em>No Target</em>, <em>Avoid</em> (Sleeping Dogs)."
        ]
      },
      {
        badge: "04 · KẾT QUẢ & BÀI HỌC (IMPACT)",
        heading: "Á quân DAZONE 2026 — Nâng GeoMean từ 0,990 lên 1,007",
        points: [
          "<strong>Kết quả Qini:</strong> Cash đạt <strong>0,0967</strong> (0,101 trên Re-balanced Validation) với <strong>S-Learner CatBoost</strong>; Card đạt <strong>0,0275</strong> (0,030 trên Re-balanced) với <strong>T-Learner LightGBM</strong>.",
          "<strong>Hiệu quả Policy:</strong> Bổ sung Business Rule Zone giúp <strong>Geometric Mean tăng từ 0,990 lên 1,007</strong> so với baseline thuần model-driven.",
          "<strong>Bài học trung thực:</strong> T-Learner bị phương sai cao khi hiệu ứng nhỏ (trừ 2 xác suất nhiễu), nên S-Learner đơn giản lại thắng ở bài toán Cash; đồng thời luôn ưu tiên kiểm soát overfitting giữa Validation và Test (nhận xét từ BGK)."
        ]
      }
    ],
    extraHtml: `
      <div class="case-subblock">
        <h4>BẢNG SO SÁNH MÔ HÌNH UPLIFT (QINI CHUẨN HÓA TRÊN VALIDATION 25% STRATIFIED)</h4>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Bài toán</th><th>Mô hình tốt nhất</th><th>Qini_norm (Stratified)</th><th>Qini_norm (Re-balanced)</th><th>Phát hiện chính</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Cash Loan Uplift</strong></td><td>S-Learner CatBoost</td><td><strong>0.0967</strong></td><td><strong>0.101</strong></td><td>Vượt trội T-Learner (0.0472) &amp; Propensity (0.0904); Uplift@10% = 0.0878</td></tr>
              <tr><td><strong>Credit Card Uplift</strong></td><td>T-Learner LightGBM</td><td><strong>0.0275</strong></td><td><strong>0.030</strong></td><td>Tín hiệu Card yếu (base 2.7%); cần chọn lọc gắt và kết hợp Business Rule</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    artifacts: [
      { src: "assets/cert_dazone.png", cap: "Giấy Chứng nhận Á quân (First Runner-Up) DAZONE 2026 — Trường ĐH Ngoại thương (FTU)." },
      { src: "assets/campaign_quality_vs_cost.png", cap: "ZaloPay: 4 Campaign Archetypes (Organic Multiplier 7623/9448 vs. Subsidy Trap 9037/10249)." },
      { src: "assets/ecosystem_behavioral_flow.png", cap: "ZaloPay: Ma trận dịch chuyển hành vi trong hệ sinh thái (97.1% sticky Obligation, 30.2% Goods → Daily)." },
      { src: "assets/qini_cash.png", cap: "Home Credit: Qini Curve bài toán Cash Loan — S-Learner CatBoost (Qini 0.0967) dẫn đầu." },
      { src: "assets/dazone_business_rule.png", cap: "Vòng 3.2: Bổ sung Business Rule Zone nâng Geometric Mean từ 0.990 lên 1.007." }
    ]
  },

  ecomedge: {
    tag: "CASE 03 · CROSS-BORDER OPERATIONS & SUPPLY CHAIN · FIRST RUNNER-UP",
    title: "ECOMEDGE — OPERATING MODEL BLUEPRINT & UNIT ECONOMICS XUYÊN BIÊN GIỚI",
    meta: [
      { label: "Thành tích", val: "Á quân (First Runner-Up) — AIESEC EcomEdge (Đội UECOML)" },
      { label: "Phạm vi", val: "Mở rộng D2C Việt Nam sang Mỹ & Singapore (Amazon, TikTok Shop, Shopee SG)" },
      { label: "Trọng tâm", val: "E2E Order-to-Refund · Hybrid FBA/3PL · RACI · BEP & Risk Matrix" },
      { label: "Mục tiêu thiết kế", val: "Doanh thu ≥ $2.5M · CSAT > 85% · Net Margin ≥ 12%" },
    ],
    github: "https://github.com/nicolebabyrich/ecomedge-crossborder-ops",
    stages: [
      {
        badge: "01 · BÀI TOÁN (PROBLEM)",
        heading: "Thách thức vận hành & dòng tiền âm khi D2C Việt Nam tiến ra Mỹ & Singapore",
        points: [
          "Thương hiệu nội địa (Avera — POD &amp; Bạc 925; Brand Avelin — Thời trang D2C) đối mặt tỷ lệ hoàn hàng cao (15%–22% nếu ship thẳng từ VN), lead time kéo dài (9–16 ngày) và chưa có hệ thống OMS/ERP chuẩn.",
          "Giới hạn tài chính khắt khe: Working Capital $70K–$100K, trần burn rate $8K–$12K/tháng, vòng quay dòng tiền (Cash Conversion Cycle) âm <strong>-45 đến -60 ngày</strong>.",
          "<strong>Biến cố nâng cao:</strong> TikTok Shop US đột ngột yêu cầu xử lý refund <strong>≤ 24h</strong> (nếu chậm bị auto-refund + phạt 2,2% đơn hàng; quá hạn &gt;4%/tháng bị bóp traffic) và đối thủ Singapore giao trong 1,8–2,2 ngày (SLA 96%)."
        ]
      },
      {
        badge: "02 · PHÂN TÍCH (ANALYSIS)",
        heading: "Đánh giá định lượng 3 mô hình Fulfillment & Phân rã Unit Economics",
        points: [
          "So sánh đa chiều <strong>Direct VN→US</strong> ($8,9–13,5/đơn; 9–16 ngày; hoàn 15–22%) vs. <strong>3PL US</strong> ($3,8–6,2/đơn; 2–5 ngày; hoàn 5–12%) vs. <strong>Amazon FBA</strong> ($4,6–7,9/đơn; 1–3 ngày Prime; hoàn 4–10%).",
          "Đề xuất <strong>Mô hình Hybrid dứt khoát</strong> (không trả lời nước đôi): <strong>Amazon FBA</strong> cho hàng POD/Fast-movers để lấy Prime Badge &amp; tối ưu Buy Box; <strong>3PL / FBM</strong> cho trang sức bạc 925 hoặc SKU cần kiểm soát packaging, biên lợi nhuận và tùy chỉnh cá nhân hóa.",
          "Phân rã Unit Economics từ AOV ($24–$42) → COGS ($6,2–$14) → Fulfillment → Phí sàn → Ads (ROAS ≥ 3,5x) → Phí thanh toán → Chi phí hoàn trả để xác định <strong>Break-Even Point (BEP)</strong> cho từng thị trường."
        ]
      },
      {
        badge: "03 · THỰC HIỆN (EXECUTION)",
        heading: "Blueprint Vận hành E2E, RACI Matrix, Account Health KPIs & CS 5 Bước",
        points: [
          "Thiết kế <strong>SOP Vận hành E2E</strong>: Nhập kho &amp; QC (100% check lỗi, sai số kiểm kê ≤ 1%) → Phân khu Pick Zone (Fast-movers sát bàn đóng gói, buffer tồn kho 2 tuần) → Gắn barcode SKU → Fulfill → Reverse Logistics (trả hàng trong 7 ngày, hoàn tiền ≤ 5 ngày làm việc).",
          "Xây <strong>RACI Matrix</strong> phân vai rõ giữa In-house / Outsourced 3PL / Marketplace và bộ <strong>Amazon Account Health KPIs</strong>: ODR &lt; 1%, Late Shipment Rate &lt; 4%, Pre-fulfillment Cancel &lt; 2,5%, Valid Tracking Rate ≥ 95%, OTDR ≥ 90–95%.",
          "Chuẩn hóa <strong>Quy trình CS/CRM 5 bước</strong> (Triage → Auto-Ack &lt;2h → Giải pháp &lt;12h → Follow-up sau 1 ngày → Log VOC gửi về Ops) nhằm đáp ứng quy định refund ≤ 24h của TikTok Shop US."
        ]
      },
      {
        badge: "04 · KẾT QUẢ & BÀI HỌC (IMPACT)",
        heading: "Giải Á quân & Chuyển hóa thành năng lực Supply Chain / Order Mgmt",
        points: [
          "<strong>Thành tích:</strong> Đạt giải <strong>Á quân (First Runner-Up)</strong> toàn quốc (Miền Bắc) cùng đội UECOML với bộ Proposal + Financial Model Excel + Flowchart BPMN/DFD hoàn chỉnh.",
          "<strong>Giá trị ứng tuyển:</strong> Dù xuất phát là dự án thuần vận hành giả lập, bộ khung E2E Order Flow, Cost-to-Serve Comparison, RACI &amp; SLA Governance khớp trực diện với vai trò <em>Supply Chain Order Management</em> (HEINEKEN CSLP) và <em>Process Excellence</em>."
        ]
      }
    ],
    extraHtml: `
      <div class="case-subblock">
        <h4>SO SÁNH ĐỊNH LƯỢNG MÔ HÌNH FULFILLMENT &amp; NGƯỠNG KPI VẬN HÀNH</h4>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Chỉ tiêu Benchmark</th><th>Direct VN → US</th><th>3PL US</th><th>Amazon FBA</th></tr>
            </thead>
            <tbody>
              <tr><td>Fulfillment Fee</td><td>$8.9 – $13.5 / đơn</td><td><strong>$3.8 – $6.2 / đơn</strong></td><td>$4.6 – $7.9 / đơn</td></tr>
              <tr><td>Lead Time giao hàng</td><td>9 – 16 ngày</td><td>2 – 5 ngày</td><td><strong>1 – 3 ngày (Prime)</strong></td></tr>
              <tr><td>Tỷ lệ hoàn hàng</td><td>15% – 22%</td><td>5% – 12%</td><td><strong>4% – 10%</strong></td></tr>
              <tr><td>Chi phí xử lý hoàn</td><td>$9 – $17 / đơn</td><td><strong>$4 – $9 / đơn</strong></td><td>$6 – $14 / đơn</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    artifacts: [
      { src: "assets/ecomedge_cover.png", cap: "Business Case 3: Order Management & Financial Management — Mục tiêu $2.5M & Net Margin ≥12%." },
      { src: "assets/ecomedge_ops_model.png", cap: "Trần chi phí vận hành, Lead Time & Tỷ lệ hoàn theo 3 mô hình Direct VN→US / 3PL US / FBA." },
      { src: "assets/ecomedge_sop.png", cap: "SOP Vận hành Kho, QC, Fulfillment & Quy trình Xử lý Hoàn trả / CS." }
    ]
  }
};

const EXTRA_MODALS = {
  h4tf_s6: {
    tag: "AIESEC IN VIETNAM · E-COMMERCE CASE & AFFILIATE OPS",
    title: "HEADING FOR THE FUTURE SEASON 6 & CASE MASTER — 2ND PRIZE & TOP 30",
    body: `
      <p><strong>Bài toán &amp; Thành tích:</strong> Đạt <strong>Giải Nhì (Top 5 Mini Case Submissions)</strong> tại <em>Case Master For Career Prep</em> (09/2025) với chiến dịch Tết cho thương hiệu <strong>Enzyco</strong> trên TikTok Shop và đạt <strong>Top 30 Delegate</strong> (Team Leader) với mô hình vận hành Affiliate cho <strong>Senka</strong>.</p>
      <ul>
        <li><strong>Enzyco (TikTok Shop):</strong> Xây dựng chiến lược tiếp cận ngành hàng Homecare mùa Tết, tối ưu nội dung chuyển đổi và phễu bán hàng live/short video.</li>
        <li><strong>Senka (Affiliate Ops):</strong> Thiết kế quy trình vận hành Nano/Micro KOLs theo KPI chuyển đổi, phân bổ Product Assortment, lịch trình chiến dịch và chiến lược đẩy SKU chủ lực.</li>
      </ul>
      <div class="artifact-grid" style="margin-top:16px;">
        <div class="artifact-card" onclick="openLightbox('assets/cert_h4tf_2nd.png','Chứng nhận Giải Nhì H4TF E-Commerce Season 6 (09/2025)')">
          <img src="assets/cert_h4tf_2nd.png" alt="Certificate H4TF 2nd Prize"/>
          <div class="artifact-caption">Certificate of Recognition — Giải Nhì (Top 5 Mini Case)</div>
        </div>
      </div>
    `
  },
  datathon: {
    tag: "DATATHON 2026: THE GRIDBREAKER · TEAM LEADER (TEAM 3411)",
    title: "REVENUE–MARKETING–INVENTORY DIAGNOSTICS & ML/DL FORECASTING",
    body: `
      <p><strong>Vai trò:</strong> Nhóm trưởng Đội 3411 tại Vòng 1 Datathon 2026: The Gridbreaker. <a href="https://github.com/nicolebabyrich/3411_VinUni_DATATHON-2026-ROUND1" target="_blank" rel="noopener noreferrer" style="color:#60a5fa;text-decoration:underline;">GitHub Repo ↗</a></p>
      <ul>
        <li><strong>Phát hiện lỗ hổng dữ liệu (Data Audit):</strong> Gộp 7 bảng (<code>sales, orders, order_items, payments, shipments, returns, web_traffic</code>); phát hiện sai lệch công thức <code>fill_rate</code> trong dữ liệu gốc (chia số ngày còn hàng thay vì lượng đáp ứng / nhu cầu) và lộ nghịch lý tồn kho: <strong>Stockout Rate 67,22%</strong> song song <strong>Overstock Rate 80%</strong>.</li>
        <li><strong>3 Track Modeling &amp; Validation:</strong> Triển khai song song Correlation/VIF + Linear Regression, SARIMAX (ADF/KPSS, Grid-search AIC), và ML/Deep Learning (XGBoost, Random Forest, LSTM, TFT) với <strong>5-fold TimeSeriesSplit</strong> và diễn giải <strong>SHAP</strong>.</li>
      </ul>
      <div class="artifact-grid" style="margin-top:16px;">
        <div class="artifact-card" onclick="openLightbox('assets/datathon_pipeline.png','Pipeline tổng hợp ETL, Feature Engineering & 3 Track Modeling — Đội 3411')">
          <img src="assets/datathon_pipeline.png" alt="Datathon Pipeline"/>
          <div class="artifact-caption">Pipeline tổng hợp ETL &amp; 3 Track Modeling (SARIMAX / XGBoost / LSTM / TFT)</div>
        </div>
      </div>
    `
  },
  ai_business: {
    tag: "AI IN BUSINESS SEASON 3 (UEL) · TEAM LEADER (TEAM 4SIGHT)",
    title: "AI MENTAL HEALTH COPILOT — EVENT-DRIVEN & LAMBDA ARCHITECTURE",
    body: `
      <p><strong>Vai trò:</strong> Nhóm trưởng Đội 4Sight tham dự Vòng 1 cuộc thi <em>AI in Business Mùa 3</em> (Khoa HTTT — UEL, 04/2026).</p>
      <ul>
        <li><strong>Kiến trúc hệ thống 4 tầng:</strong> Kết hợp luồng thời gian thực và batch theo kiến trúc <strong>Event-Driven + Lambda</strong>: WebSocket API Gateway, <strong>Gemini API</strong>, <strong>Apache Kafka</strong>, Medallion Pipeline (Bronze/Silver/Gold), FastText &amp; Vector DB.</li>
        <li><strong>An toàn &amp; Kiểm soát (Logic Gate):</strong> Tích hợp tầng phát hiện khủng hoảng (Crisis Detection) và cơ chế Logic Gate kích hoạt định tuyến khẩn cấp hoặc chuyển chuyên gia tâm lý khi vượt ngưỡng rủi ro.</li>
      </ul>
      <div class="artifact-grid" style="margin-top:16px;">
        <div class="artifact-card" onclick="openLightbox('assets/ai_in_business_arch.png','Sơ đồ System Architecture Design — AI Mental Health Copilot (Đội 4Sight)')">
          <img src="assets/ai_in_business_arch.png" alt="AI Mental Health Copilot Architecture"/>
          <div class="artifact-caption">System Architecture Design: Event-Driven + Lambda + Logic Gate</div>
        </div>
      </div>
    `
  },
  nckh: {
    tag: "SCIENTIFIC RESEARCH (UEL) & SAP ACADEMIC CONFERENCE 2026",
    title: "2 ĐỀ TÀI NCKH ƯU TIÊN PHÊ DUYỆT & CHỨNG NHẬN SAP VIỆT NAM 2026",
    body: `
      <ul>
        <li><strong>Đề tài NCKH Sinh viên 2025 (Nhóm trưởng — Ưu tiên phê duyệt):</strong> <em>Phát triển hệ thống mô phỏng khách hàng ảo tích hợp học máy giám sát để dự báo hiệu quả chiến dịch trong thương mại điện tử</em> (GVHD: TS. Nguyễn Thôn Dã).</li>
        <li><strong>Đề tài NCKH Sinh viên 2026–2027 (Thành viên — Ưu tiên phê duyệt):</strong> <em>The Sustainability Paradox of Responsible Agentic AI: A Human-in-the-Loop Perspective on Decent Work</em> (GVHD: ThS. Lâm Hồng Thanh).</li>
        <li><strong>Hội nghị Cộng đồng Học thuật SAP Việt Nam 2026 (SAP University Alliances × UEH):</strong> Thực hành <em>Business Builders</em>, <em>SAP Analytics Cloud</em> và <em>SAP Learning Hub</em>.</li>
      </ul>
      <div class="artifact-grid" style="margin-top:16px;">
        <div class="artifact-card" onclick="openLightbox('assets/cert_sap_2026.png','Chứng nhận tham dự Hội nghị Cộng đồng Học thuật SAP Việt Nam 2026 (SAP University Alliances × UEH)')">
          <img src="assets/cert_sap_2026.png" alt="SAP Vietnam 2026 Certificate"/>
          <div class="artifact-caption">Chứng nhận tham dự Hội nghị Cộng đồng Học thuật SAP Việt Nam 2026 (SAP University Alliances × UEH)</div>
        </div>
      </div>
    `
  }
};

const COURSEWORK = [
  { name: "Phân tích và thiết kế HTTT (Systems Analysis & Design)", cat: "systems", label: "Systems & BA", cr: 3, s10: 9.6, s4: 4.0, grade: "A+" },
  { name: "Hệ thống thông tin kinh doanh (Business Information Systems)", cat: "systems", label: "Systems & BA", cr: 2, s10: 9.0, s4: 4.0, grade: "A+" },
  { name: "Phân tích dữ liệu (Data Analysis)", cat: "data", label: "Data & Quant", cr: 3, s10: 8.9, s4: 3.5, grade: "A" },
  { name: "Công nghệ thông tin & truyền thông mới (New ICT)", cat: "systems", label: "Systems & BA", cr: 2, s10: 8.9, s4: 3.5, grade: "A" },
  { name: "Cơ sở dữ liệu (Database)", cat: "data", label: "Data & Quant", cr: 3, s10: 8.7, s4: 3.5, grade: "A" },
  { name: "Phương pháp nghiên cứu liên ngành (Research Methods)", cat: "data", label: "Data & Quant", cr: 2, s10: 8.7, s4: 3.5, grade: "A" },
  { name: "Giới thiệu ngành TMĐT (Intro to E-Commerce)", cat: "business", label: "Business & Finance", cr: 2, s10: 8.7, s4: 3.5, grade: "A" },
  { name: "Thương mại điện tử (E-Commerce)", cat: "business", label: "Business & Finance", cr: 3, s10: 8.6, s4: 3.5, grade: "A" },
  { name: "Kế toán tài chính (Financial Accounting)", cat: "business", label: "Business & Finance", cr: 3, s10: 8.6, s4: 3.5, grade: "A" },
  { name: "Phát triển web KD nâng cao (Adv. Business Web Dev)", cat: "systems", label: "Systems & BA", cr: 2, s10: 8.6, s4: 3.5, grade: "A" },
  { name: "Kỹ năng lãnh đạo (Leadership)", cat: "business", label: "Business & Finance", cr: 2, s10: 8.6, s4: 3.5, grade: "A" },
  { name: "Phát triển web kinh doanh (Business Web Dev)", cat: "systems", label: "Systems & BA", cr: 3, s10: 8.5, s4: 3.5, grade: "A" },
  { name: "Thiết kế đồ họa & đa phương tiện", cat: "systems", label: "Systems & BA", cr: 3, s10: 8.5, s4: 3.5, grade: "A" },
  { name: "Marketing & Quản trị học (Marketing / Management)", cat: "business", label: "Business & Finance", cr: 5, s10: 8.3, s4: 3.5, grade: "A" },
  { name: "Kỹ thuật lập trình (Programming Techniques)", cat: "data", label: "Data & Quant", cr: 3, s10: 8.2, s4: 3.5, grade: "A" },
  { name: "Chuyển đổi số trong kinh doanh (Digital Transformation)", cat: "systems", label: "Systems & BA", cr: 3, s10: 8.2, s4: 3.5, grade: "A" },
  { name: "Toán kinh tế (Mathematics for Economics)", cat: "data", label: "Data & Quant", cr: 3, s10: 8.1, s4: 3.5, grade: "A" },
  { name: "Thống kê trong kinh doanh (Business Statistics)", cat: "data", label: "Data & Quant", cr: 3, s10: 8.0, s4: 3.5, grade: "A" },
];

// DOM helpers
const caseDetailPanel = document.getElementById("caseDetailPanel");
const extraModal = document.getElementById("extraModal");
const modalBody = document.getElementById("modalBody");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

function openLightbox(src, cap) {
  lightboxImg.src = src;
  lightboxImg.alt = cap || "";
  lightboxCaption.textContent = cap || "";
  lightbox.classList.remove("hidden");
}
window.openLightbox = openLightbox;

function closeLightbox() {
  lightbox.classList.add("hidden");
  lightboxImg.src = "";
}

function openCaseStudy(key, scroll = true) {
  const c = CASE_STUDIES[key];
  if (!c) return;

  const metaHtml = c.meta.map(m => `
    <div class="meta-pill">
      <div class="meta-pill-label">${m.label}</div>
      <div class="meta-pill-val">${m.val}</div>
    </div>
  `).join("");

  const stagesHtml = c.stages.map(s => `
    <div class="stage-card">
      <div class="stage-badge">${s.badge}</div>
      <h4>${s.heading}</h4>
      <ul>${s.points.map(p => `<li>${p}</li>`).join("")}</ul>
    </div>
  `).join("");

  const artifactsHtml = c.artifacts.map(a => `
    <div class="artifact-card" data-lb-src="${a.src}" data-lb-cap="${a.cap}">
      <img src="${a.src}" alt="${a.cap}" loading="lazy" />
      <div class="artifact-caption">${a.cap} (Click để phóng to)</div>
    </div>
  `).join("");

  const ghBtn = c.github
    ? `<a href="${c.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light btn-sm">GITHUB REPO ↗</a>`
    : "";

  caseDetailPanel.innerHTML = `
    <div class="case-detail-top">
      <div>
        <div class="section-tag">${c.tag}</div>
        <h3 class="case-detail-title">${c.title}</h3>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${ghBtn}
        <button class="btn btn-light btn-sm" id="closeCaseBtn">ĐÓNG ✕</button>
      </div>
    </div>
    <div class="case-meta-grid">${metaHtml}</div>
    <div class="stages-grid">${stagesHtml}</div>
    ${c.extraHtml || ""}
    <div class="case-subblock">
      <h4>MINH CHỨNG &amp; BIỂU ĐỒ THỰC TẾ (CLICK ĐỂ XEM RÕ)</h4>
      <div class="artifact-grid">${artifactsHtml}</div>
    </div>
  `;

  caseDetailPanel.classList.remove("hidden");
  document.getElementById("closeCaseBtn").addEventListener("click", () => {
    caseDetailPanel.classList.add("hidden");
    history.replaceState(null, "", "#case-studies");
  });

  caseDetailPanel.querySelectorAll(".artifact-card").forEach(card => {
    card.addEventListener("click", () => openLightbox(card.dataset.lbSrc, card.dataset.lbCap));
  });

  if (window.location.hash !== `#case/${key}`) {
    history.replaceState(null, "", `#case/${key}`);
  }
  if (scroll) {
    caseDetailPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function openExtraModal(key) {
  const m = EXTRA_MODALS[key];
  if (!m) return;
  modalBody.innerHTML = `
    <div class="section-tag">${m.tag}</div>
    <h3 class="case-detail-title" style="margin-bottom:14px;">${m.title}</h3>
    <div style="color:#a8b0bc;font-size:14.5px;display:grid;gap:10px;">${m.body}</div>
  `;
  extraModal.classList.remove("hidden");
}

function closeExtraModal() {
  extraModal.classList.add("hidden");
}

// Render coursework table
function renderGrades(cat = "all") {
  const tbody = document.getElementById("gradeTableBody");
  const rows = COURSEWORK
    .filter(r => cat === "all" || r.cat === cat)
    .sort((a, b) => b.s10 - a.s10);

  tbody.innerHTML = rows.map(r => `
    <tr>
      <td><strong>${r.name}</strong></td>
      <td>${r.label}</td>
      <td>${r.cr}</td>
      <td><strong>${r.s10.toFixed(1)}</strong></td>
      <td>${r.s4.toFixed(1)}</td>
      <td><span class="grade-badge">${r.grade}</span></td>
    </tr>
  `).join("");
}

// Event bindings
document.querySelectorAll(".open-case-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    openCaseStudy(btn.dataset.case);
  });
});

document.querySelectorAll(".case-index-item").forEach(item => {
  item.addEventListener("click", () => openCaseStudy(item.dataset.case));
});

document.querySelectorAll(".gallery-card").forEach(card => {
  const trigger = () => {
    if (card.dataset.modalType === "case") {
      openCaseStudy(card.dataset.target);
    } else {
      openExtraModal(card.dataset.target);
    }
  };
  card.addEventListener("click", trigger);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      trigger();
    }
  });
});

document.getElementById("gradeFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".pill");
  if (!btn) return;
  document.querySelectorAll("#gradeFilters .pill").forEach(p => p.classList.remove("active"));
  btn.classList.add("active");
  renderGrades(btn.dataset.cat);
});

document.getElementById("modalClose").addEventListener("click", closeExtraModal);
document.getElementById("modalBackdrop").addEventListener("click", closeExtraModal);
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox();
    closeExtraModal();
  }
});

// Mobile nav
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
navToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
mainNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => mainNav.classList.remove("open")));

// Init
renderGrades("all");
if (window.location.hash.startsWith("#case/")) {
  const k = window.location.hash.replace("#case/", "");
  if (CASE_STUDIES[k]) openCaseStudy(k, false);
}
