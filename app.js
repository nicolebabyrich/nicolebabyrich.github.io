const N8N_FLOW_SVG = `
  <div class="deck-svg-wrap">
    <svg viewBox="0 0 920 220" style="width:100%;height:auto;">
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
`;

const CASES = {
  dazone: {
    backTo: "competitions",
    tag: "FTU DAZONE 2026 · FIRST RUNNER-UP & TEAM LEADER (THE OUTLIERS)",
    title: "DAZONE 2026 — ZALOPAY NPU & HOME CREDIT CAUSAL UPLIFT",
    github: "https://github.com/oanhnguyen-work/dazone-2026-fintech-analytics",
    rounds: [
      {
        id: "r2",
        label: "Round 2 · ZaloPay NPU & Power BI",
        metrics: [
          { k: "Dữ liệu", v: "301.107 giao dịch · 33.659 NPUs" },
          { k: "Công cụ", v: "Power BI Dashboard · Python EDA" },
          { k: "Chất lượng NPU", v: "66.2% Sustainable vs. 39.1% Promo-Only" },
          { k: "ROI Benchmark", v: "74.4x Organic vs. 9.6x Volume Promo" }
        ],
        steps: [
          {
            badge: "01 · BÀI TOÁN (ROUND 2)",
            heading: "ZaloPay đang kéo NPU bền vững hay chỉ tạo 'thợ săn khuyến mãi'?",
            points: [
              "Doanh nghiệp acquire được <strong>33.659 New Payment Users</strong>, nhưng cần trả lời: người dùng có tiếp tục giao dịch khi hết ưu đãi và có mở rộng sang dịch vụ tài chính không?",
              "Bài toán đòi hỏi thiết kế hệ đo lường chất lượng NPU đa chiều kết hợp Power BI Dashboard tương tác và Python pipeline."
            ]
          },
          {
            badge: "02 · PHÂN TÍCH (ROUND 2)",
            heading: "Mô hình NPU Quality Score (0–5) & 4 Campaign Archetypes",
            points: [
              "Định nghĩa 3 trụ cột hành vi: <strong>Retention</strong> (repeat_tx), <strong>Organic Independence</strong> (non-promo ratio) và <strong>Ecosystem Breadth</strong>.",
              "Kết quả: <strong>66,2% Sustainable</strong>, 23,0% One-and-done, <strong>39,1% phụ thuộc promo 100%</strong>; 97,1% sticky ở Obligation Payment nhưng rất ít cross-sell sang Financial Services."
            ]
          },
          {
            badge: "03 · THỰC HIỆN (ROUND 2)",
            heading: "Power BI Executive Dashboard & Tái phân bổ ngân sách",
            points: [
              "Xây dựng Power BI Dashboard đa trang (Overview, NPU Quality, Behaviour, Cohort, Campaign Quality Matrix) đối chiếu từng chiến dịch (ví dụ <code>8300</code> vs <code>10637</code>).",
              "Phân tách 4 nhóm chiến dịch: cắt giảm <strong>Subsidy Trap</strong> (9037/10249 đốt 50K–100K VND) để dồn vào <strong>Organic Multiplier</strong> (7623/9448 ROI 68.8x–74.4x)."
            ]
          },
          {
            badge: "04 · KẾT QUẢ & ĐỀ XUẤT",
            heading: "Đề xuất Financial Services Hub & Vào thẳng Vòng 3",
            points: [
              "Định hướng chuyển ZaloPay từ <em>Utility Payment Tool</em> (activation lag ~436 ngày) sang <strong>Trạm Tài chính Cá nhân (Financial Services Hub)</strong>.",
              "Bài làm hoàn chỉnh cả code Python EDA, báo cáo định lượng và Wireframe/Power BI đưa đội The Outliers tiến thẳng vào Chung kết."
            ]
          }
        ],
        slides: [
          { src: "assets/slides/dz_pbi_01_overview.png", cap: "Power BI (1/5 — Overview): 33,659 Total NPUs · 76.98% Retention · 23.00% Deal Hunter · Avg Discount 28,419₫" },
          { src: "assets/slides/dz_pbi_02_npu_quality.png", cap: "Power BI (2/5 — NPU Quality): 25,911 Retained NPUs · 61.55% No-Promo vs 38.45% Promo · Activation Velocity" },
          { src: "assets/slides/dz_pbi_03_behaviour.png", cap: "Power BI (3/5 — Behaviour): Intraday Transaction & Behavioral Hotspot Heatmap (Day of Week × Hour)" },
          { src: "assets/slides/dz_pbi_04_cohort.png", cap: "Power BI (4/5 — Cohort): NPU Conversion Funnel (33,659 → 25,911 Retained → D7/D14/D30) & Cross-sell Flow Matrix" },
          { src: "assets/slides/dz_pbi_05_campaign.png", cap: "Power BI (5/5 — Campaign): Top 5 Campaigns, Merchant Quality vs Volume Matrix & Promotion Dependency" },
          { src: "assets/slides/dz_r2_09.jpg", cap: "Slide 9 (Round 2): Campaign Quality Matrix — Đối chiếu định lượng Campaign 8300 vs 10637" },
          { src: "assets/slides/dz_r2_10.jpg", cap: "Slide 10 (Round 2): Business Decision — Trạm Tài chính Cá nhân (Financial Services Hub)" },
          { src: "assets/campaign_quality_vs_cost.png", cap: "Python EDA Plot: 4 Campaign Archetypes (Organic Multiplier vs Subsidy Trap)" },
          { src: "assets/ecosystem_behavioral_flow.png", cap: "Python EDA Plot: Ecosystem Behavioral Flow Heatmap" }
        ]
      },
      {
        id: "r31",
        label: "Round 3.1 · Home Credit Causal Uplift",
        metrics: [
          { k: "Dữ liệu", v: "136.992 Train · 34.080 Test" },
          { k: "Causal Balance", v: "max |SMD| 0.0659 · Propensity AUC 0.582" },
          { k: "Cash Loan Best", v: "S-Learner CatBoost (Qini 0.0967)" },
          { k: "Credit Card Best", v: "T-Learner LightGBM (Qini 0.0275)" }
        ],
        steps: [
          {
            badge: "01 · BÀI TOÁN (ROUND 3.1)",
            heading: "Chọn truyền thông Cash hay Card trước dưới capacity telesales hữu hạn?",
            points: [
              "Với 136.992 khách hàng lịch sử và 34.080 khách hàng test, không thể gọi đại trà vì sẽ lãng phí vào nhóm <em>Sure Things</em> hoặc gây phản tác dụng ở <em>Sleeping Dogs</em>.",
              "Cần ước lượng <strong>incremental uplift</strong> riêng cho Cash Loan và Credit Card, tối ưu chỉ số <strong>Qini Coefficient</strong>."
            ]
          },
          {
            badge: "02 · PHÂN TÍCH (ROUND 3.1)",
            heading: "Causal DAG (DoWhy) & Phát hiện tín hiệu từ Missing Values",
            points: [
              "Kiểm chứng treatment gần ngẫu nhiên (<code>SMD &lt; 0.066</code>, <code>Cramér's V &lt; 0.03</code>), xây Causal Graph bằng <strong>DoWhy</strong>.",
              "Phát hiện 21 cột thiếu ≥10% mang ý nghĩa 'chưa có lịch sử'; tạo missing-flag giúp Cash Qini tăng &gt;30%, trong khi Card nhạy theo độ gần của đơn vay (SHAP)."
            ]
          },
          {
            badge: "03 · THỰC HIỆN (ROUND 3.1)",
            heading: "Benchmark 8 Uplift Learners & Tự kiểm chứng hàm Qini",
            points: [
              "Xây package Python tái lập 1 lệnh (<code>src/</code> + 9 notebooks) chạy 8 mô hình: Random, Propensity, S-Learner CatBoost, T-Learner (Logistic, HistGB, LightGBM, CatBoost) và Rank-Average Ensemble.",
              "Tự lập trình metric Qini đối chiếu khớp 4 chữ số thập phân với <code>scikit-uplift</code>; xác thực 60/60 <code>project_checks</code> PASS."
            ]
          },
          {
            badge: "04 · KẾT QUẢ & BÀI HỌC",
            heading: "S-Learner thắng Cash (0.0967) · T-LightGBM thắng Card (0.0275)",
            points: [
              "Insight kỹ thuật quan trọng: T-Learner trừ 2 xác suất nhiễu nên phương sai cao khi hiệu ứng nhỏ — do đó chọn <strong>S-Learner CatBoost</strong> cho Cash (0.0967) và <strong>T-Learner LightGBM</strong> cho Card (0.0275).",
              "Phân bổ 34.080 khách hàng vào 5 nhóm: Cash Priority, Card Priority, Human Review, No Target, Avoid."
            ]
          }
        ],
        slides: [
          { src: "assets/slides/dz_r31_04.jpg", cap: "Slide Vòng 3.1: SHAP Uplift Dependence Plots (Card vs Cash)" },
          { src: "assets/qini_cash.png", cap: "Qini Curve (Cash Loan): S-Learner CatBoost (Qini 0.0967) vượt Propensity & T-Learner" },
          { src: "assets/qini_card.png", cap: "Qini Curve (Credit Card): T-Learner LightGBM (Qini 0.0275)" },
          { src: "assets/covariate_smd.png", cap: "Pre-Treatment Balance Check: Tất cả covariates có |SMD| < 0.066" },
          { src: "assets/slides/dz_r31_07.jpg", cap: "Slide Vòng 3.1: Kiến trúc Pipeline Modeling & Feature Engineering" },
          { src: "assets/slides/dz_r31_09.jpg", cap: "Slide Vòng 3.1: Business Recommendation Framework 5 Nhóm" }
        ]
      },
      {
        id: "r32",
        label: "Round 3.2 & Chung kết · Decision Policy",
        metrics: [
          { k: "Policy Upgrade", v: "Uplift + Expected Conv + Purity" },
          { k: "Vùng xám", v: "Business Rule Zone (Cash-Fit / Card-Fit)" },
          { k: "Validation", v: "Re-balanced 50/50 (Cash 0.101 · Card 0.030)" },
          { k: "Kết quả chung cuộc", v: "GeoMean 0.990 → 1.007 · Á QUÂN" }
        ],
        steps: [
          {
            badge: "01 · BÀI TOÁN (ROUND 3.2)",
            heading: "Từ điểm Uplift thô sang Quyết định phân bổ tối ưu Geometric Mean",
            points: [
              "Vòng 3.1 mới xếp hạng uplift riêng lẻ, chưa giải quyết bài toán phân bổ Cash vs Card khi điểm hai sản phẩm sát nút (vùng xám) và Cash đang áp đảo Card.",
              "Mục tiêu Vòng 3.2 & Chung kết là tối ưu đồng thời 3 tỷ lệ qua <strong>Geometric Mean = ∛(r_cash × r_card × r_total)</strong>."
            ]
          },
          {
            badge: "02 · PHÂN TÍCH (ROUND 3.2)",
            heading: "Potential Outcome Framework & 8 Xác suất gốc",
            points: [
              "Kết hợp 8 xác suất có điều kiện <code>P(Cash/Card/Both/None | Treatment)</code> để tính <strong>Policy Score</strong> gồm 3 thành phần: Uplift + Expected Conversion + Product Purity.",
              "Thiết kế Re-balanced Validation (50% Cash / 50% Card) để đánh giá công bằng giữa hai sản phẩm."
            ]
          },
          {
            badge: "03 · THỰC HIỆN (ROUND 3.2)",
            heading: "2 Lớp Rule-Based xử lý Business Rule Zone",
            points: [
              "Khi <code>|cash_score - card_score| ≤ tie_eps</code>, chuyển khách vào <strong>Business Rule Zone</strong> thay vì để mô hình quyết định cứng theo nhiễu.",
              "Áp dụng bộ điểm nghiệp vụ <strong>Cash-Fit Score</strong> vs <strong>Card-Fit Score</strong> (tối đa 5 điểm từ risk, payment stability, loan/card history) kết hợp Priority Ranking 2 chiều theo Top 10%–30% capacity."
            ]
          },
          {
            badge: "04 · KẾT QUẢ CHUNG CUỘC",
            heading: "Đạt Á Quân DAZONE 2026 — GeoMean tăng từ 0,990 lên 1,007",
            points: [
              "Bổ sung Business Rule Zone giúp <strong>Geometric Mean tăng từ 0,990 lên 1,007</strong> (Qini Re-balanced: Cash <strong>0.101</strong>, Card <strong>0.030</strong>).",
              "Đạt danh hiệu <strong>First Runner-Up (Á quân) DAZONE 2026</strong> tại Đêm Chung kết FTU."
            ]
          }
        ],
        slides: [
          { src: "assets/slides/dz_r32_01.jpg", cap: "Slide 1 (Vòng 3.2): Từ Uplift Signal đến Decision Policy" },
          { src: "assets/slides/dz_r32_07.jpg", cap: "Slide 10 (Vòng 3.2): Policy Scoring Function (Uplift + Expected Conversion + Purity)" },
          { src: "assets/slides/dz_r32_08.jpg", cap: "Slide 11 (Vòng 3.2): Logic chia 5 Nhóm Hành động & Business Rule Zone" },
          { src: "assets/slides/dz_r32_09.jpg", cap: "Slide 13 (Vòng 3.2): Kết quả thực nghiệm — GeoMean 1.007 vs Baseline 0.990" },
          { src: "assets/slides/dz_r32_10.jpg", cap: "Slide 14 (Vòng 3.2): Re-balanced Validation (Cash 0.101 · Card 0.030)" },
          { src: "assets/slides/dz_r32_11.jpg", cap: "Slide 15 (Vòng 3.2): Assumption Framework — Từ Data đến Product Strategy" },
          { src: "assets/cert_dazone.png", cap: "Giấy Chứng nhận Á quân (First Runner-Up) DAZONE 2026 — ĐH Ngoại thương (FTU)" }
        ]
      }
    ]
  },

  ecomedge: {
    backTo: "competitions",
    tag: "AIESEC ECOMEDGE: NAVIGATE BEYOND BORDERS · FIRST RUNNER-UP (TEAM UECOML)",
    title: "ECOMEDGE — CROSS-BORDER E-COMMERCE STRATEGY & OPERATIONS",
    github: "https://github.com/oanhnguyen-work/ecomedge-crossborder-ops",
    rounds: [
      {
        id: "r1",
        label: "Round 1 · Market Research & PPO",
        metrics: [
          { k: "Doanh nghiệp", v: "Avera (POD & Bạc 925 · 32 tỷ/năm)" },
          { k: "Thị trường mục tiêu", v: "Mỹ (Amazon US · B2C)" },
          { k: "Trọng tâm", v: "SWOT · Market Sizing · PPO Listing" },
          { k: "Kết quả", v: "Vượt qua Vòng 1 toàn quốc" }
        ],
        steps: [
          {
            badge: "01 · BÀI TOÁN (ROUND 1)",
            heading: "Đưa doanh nghiệp POD & Trang sức bạc 925 Việt Nam tiến vào Amazon US",
            points: [
              "Avera có sẵn xưởng 250m², kho riêng và doanh thu Shopee ~32 tỷ/năm, nhưng chưa có chứng nhận quốc tế và kinh nghiệm vận hành Amazon US.",
              "Cần đánh giá thực trạng nội lực, xu hướng tiêu dùng Mỹ và tối ưu chuẩn listing PPO."
            ]
          },
          {
            badge: "02 · PHÂN TÍCH (ROUND 1)",
            heading: "Source of Growth, SWOT & Quy định pháp lý xuất khẩu Mỹ",
            points: [
              "Xác định Winning Point nằm ở giao điểm năng lực cá nhân hóa nhanh và phân khúc niche gifting/identity tại Mỹ.",
              "Phân tích rào cản hoàn trả cao của thời trang (20–40%) và yêu cầu pháp lý/bao bì thị trường Mỹ."
            ]
          },
          {
            badge: "03 · THỰC HIỆN (ROUND 1)",
            heading: "Tối ưu form bài đăng PPO & SOP Kho – Fulfillment bước đầu",
            points: [
              "Đề xuất 5–10 mẫu tiêu đề chuẩn SEO Amazon, quy chuẩn hình ảnh và description nhấn mạnh giá trị cá nhân hóa.",
              "Thiết kế sơ đồ phân khu kho (Fast-movers vs Slow-movers), QC đầu vào và lộ trình FBA/FBM."
            ]
          },
          {
            badge: "04 · KẾT QUẢ (ROUND 1)",
            heading: "Đặt nền móng dữ liệu thị trường cho chiến lược đa kênh ở Vòng 2 & 3",
            points: [
              "Hoàn thiện bộ slide phân tích thị trường & đề xuất sản phẩm giúp đội UECOML lọt vào vòng tiếp theo."
            ]
          }
        ],
        slides: [
          { src: "assets/slides/ec_r1_01.jpg", cap: "Slide 1 (Vòng 1): Business Case 01 — Team UEcomL" },
          { src: "assets/slides/ec_r1_02.jpg", cap: "Slide 4 (Vòng 1): Phân tích bối cảnh & xu hướng thị trường Mỹ" },
          { src: "assets/slides/ec_r1_03.jpg", cap: "Slide 8 (Vòng 1): Company Understanding — Source of Growth & SWOT Model" },
          { src: "assets/slides/ec_r1_04.jpg", cap: "Slide 12 (Vòng 1): Phân tích khách hàng mục tiêu & xu hướng tiêu dùng" },
          { src: "assets/slides/ec_r1_05.jpg", cap: "Slide 16 (Vòng 1): Đề xuất tối ưu sản phẩm & cấu trúc bài đăng PPO" },
          { src: "assets/slides/ec_r1_06.jpg", cap: "Slide 20 (Vòng 1): Kế hoạch triển khai & giảm thiểu rào cản gia nhập" }
        ]
      },
      {
        id: "r2",
        label: "Round 2 · Platform Funnel & Growth",
        metrics: [
          { k: "Bài toán", v: "Chẩn đoán Funnel nền tảng Crossaro" },
          { k: "Triệu chứng", v: "40K Traffic · Sign-up 2.4% · Activation ↓ 30%" },
          { k: "Phát hiện lõi", v: "Lỗi nằm ở Down-Funnel (Sau Click)" },
          { k: "Kết quả", v: "Tiến thẳng Chung kết Vòng 3" }
        ],
        steps: [
          {
            badge: "01 · BÀI TOÁN (ROUND 2)",
            heading: "Traffic 40.000 nhưng Activation tụt từ 36% xuống 30% — Nghẽn ở đâu?",
            points: [
              "Doanh nghiệp nền tảng Crossaro có traffic ổn định nhưng tỷ lệ seller mới kích hoạt đơn đầu tiên giảm mạnh.",
              "Đội thi phải loại trừ các giả thuyết sai và xác định đúng điểm gãy của phễu tăng trưởng."
            ]
          },
          {
            badge: "02 · PHÂN TÍCH (ROUND 2)",
            heading: "Loại trừ Upper-Funnel & Khoanh vùng Down-Funnel",
            points: [
              "Chứng minh bằng số liệu: ngay cả khi tăng sign-up +50% (2.4% → 3.6%), GMV vẫn không tăng đáng kể vì <strong>Activation mới là nút thắt cổ chai</strong>.",
              "Seller lâu năm không gặp vấn đề UX → lỗi không nằm ở giao diện mà nằm ở khả năng giúp seller mới ra đơn đầu tiên."
            ]
          },
          {
            badge: "03 · THỰC HIỆN (ROUND 2)",
            heading: "Tái thiết kế Onboarding & Seller Enablement",
            points: [
              "Đề xuất giải pháp kích hoạt sau đăng ký (listing optimization, kênh chuyển đổi nhanh và hỗ trợ đơn hàng đầu tiên)."
            ]
          },
          {
            badge: "04 · KẾT QUẢ (ROUND 2)",
            heading: "Chứng minh tư duy Growth Funnel định lượng thuyết phục BGK",
            points: [
              "Đưa đội UECOML vào Chung kết Business Case 3 (Order & Financial Management)."
            ]
          }
        ],
        slides: [
          { src: "assets/slides/ec_r2_01.jpg", cap: "Slide 1 (Vòng 2): Business Case 02 — Team UEcomL" },
          { src: "assets/slides/ec_r2_02.jpg", cap: "Slide 5 (Vòng 2): Validate vấn đề — Khoanh vùng nút thắt Down-Funnel" },
          { src: "assets/slides/ec_r2_03.jpg", cap: "Slide 10 (Vòng 2): Phân tích hành vi Seller mới & Điểm gãy Activation" },
          { src: "assets/slides/ec_r2_04.jpg", cap: "Slide 15 (Vòng 2): Đề xuất giải pháp kích hoạt đơn đầu tiên" },
          { src: "assets/slides/ec_r2_05.jpg", cap: "Slide 20 (Vòng 2): Kế hoạch triển khai & KPI đo lường" },
          { src: "assets/slides/ec_r2_06.jpg", cap: "Slide 23 (Vòng 2): Tổng kết tác động kinh doanh" }
        ]
      },
      {
        id: "r3",
        label: "Round 3 · Order Mgmt & Financials",
        metrics: [
          { k: "Kết quả tài chính", v: "Net Margin 12.67% (> 12%) · H2 NMV $169K → $370K (+56%)" },
          { k: "Lộ trình 180 ngày", v: "Shopee SG (3PL) → TikTok US (3PL) → Amazon US (FBA)" },
          { k: "Core Ops KPIs", v: "OTIF ≥ 95% · Order Accuracy ≥ 99% · Refund ≤ 24h" },
          { k: "Chung cuộc", v: "Á QUÂN (First Runner-Up — Team UEcomL)" }
        ],
        steps: [
          {
            badge: "01 · BÀI TOÁN (ROUND 3)",
            heading: "Mở rộng Brand Avelin sang Singapore & Mỹ với CCC âm -45 đến -60 ngày",
            points: [
              "Brand thời trang D2C <strong>Avelin</strong> (T-shirt Basic, Hoodie Fleece, Jogger Pants) đặt mục tiêu mở rộng sang SG &amp; US (<strong>≥ $2.5M Revenue</strong>, <strong>CSAT &gt; 85%</strong>, <strong>Net Margin ≥ 12%</strong>) trong khi trần burn rate chỉ <code>$8K–$12K/tháng</code> và thiếu OMS/ERP.",
              "Tình huống nâng cao: dự báo dòng tiền âm <strong>120 ngày</strong> khi rating Shopee SG đạt 4.4 (&lt; benchmark 4.7) và cạnh tranh trực tiếp với đối thủ Brand Y (lead time 1,8–2,2 ngày, SLA 96%, rating 4.7)."
            ]
          },
          {
            badge: "02 · PHÂN TÍCH (ROUND 3)",
            heading: "Phân rã CCC = DIO + DSO − DPO & So sánh định lượng theo từng thị trường",
            points: [
              "Loại bỏ hoàn toàn Direct shipping sang Mỹ (<em>&ldquo;cheap to start but expensive to fail&rdquo;</em>) vì lead time 30–40 ngày làm kẹt vốn (DIO) và khách yêu cầu hoàn tiền trước khi payout.",
              "<strong>Shopee SG:</strong> Chọn <strong>Local 3PL</strong> ($2.5–4.8, 1–2 ngày, SLA 95%+, return 12.4–15.6%) thay cho Direct VN→SG ($7–11, 5–7 ngày, &gt;22%). <strong>TikTok US:</strong> dùng 3PL US (SLA dispatch ≤24–48h). <strong>Amazon US:</strong> chọn <strong>FBA</strong> ($4.6–7.9, 1–3 ngày Prime) thay cho FBM ($3–6)."
            ]
          },
          {
            badge: "03 · THỰC HIỆN (ROUND 3)",
            heading: "Lộ trình 180 Ngày, E2E Operating Model, RACI, BPMN & Bonus Scenarios",
            points: [
              "Triển khai <strong>180-Day House of Strategy</strong> (3 pha 60 ngày: Shopee SG test → TikTok Shop US validate → Amazon US scale), gắn với <strong>5 Control Points</strong>, <strong>RACI Matrix</strong> (In-house / 3PL / Marketplace), sơ đồ <strong>BPMN</strong> và <strong>Risk Matrix</strong> 5 nhóm rủi ro.",
              "Xử lý <strong>Bonus Scenario 02</strong> (chấp nhận giảm tốc ngắn hạn, siết batch nhập hàng &amp; dọn SKU return cao để bảo toàn Cashflow) và <strong>Scenario 03</strong> (định vị thông điệp <em>&ldquo;giao đúng ngày&rdquo;</em>, Try-on content &amp; Giao Hỏa Tốc cho combo bán chạy đấu Brand Y)."
            ]
          },
          {
            badge: "04 · KẾT QUẢ CHUNG CUỘC",
            heading: "Net Margin 12.67% · H2 NMV tăng +56% · Giải Á Quân Toàn Quốc",
            points: [
              "Mô hình Cash Flow MoM &amp; BEP (theo NMV và theo Order) cho thấy PnL không tháng nào vượt ngưỡng burn rate, <strong>Net Margin = 12.67% (&gt; 12%)</strong> và H2 NMV tăng <code>+56%</code> ($169K T7/2026 → $370K T12/2026).",
              "Giành giải <strong>Á quân (First Runner-Up)</strong> cùng Team UEcomL (01/2026)."
            ]
          }
        ],
        slides: [
          { src: "assets/slides/ec_r3_01.jpg", cap: "Slide 1 (Bài làm Vòng 3): Business Case 03 — Team UEcomL (01/2026)" },
          { src: "assets/slides/ec_r3_02.jpg", cap: "Slide 3 (Bài làm Vòng 3): SCQ Requirement Summary — Brand Avelin (SG & US)" },
          { src: "assets/slides/ec_r3_03.jpg", cap: "Slide 10 (Bài làm Vòng 3): Root Cause CCC âm -45 đến -60 ngày (CCC = DIO + DSO - DPO)" },
          { src: "assets/slides/ec_r3_04.jpg", cap: "Slide 11 (Bài làm Vòng 3): Shopee SG — Định lượng & Định tính Direct VN→SG vs Local 3PL" },
          { src: "assets/slides/ec_r3_05.jpg", cap: "Slide 13 (Bài làm Vòng 3): Amazon US — So sánh FBM vs Amazon FBA (Prime 1–3 ngày)" },
          { src: "assets/slides/ec_r3_06.jpg", cap: "Slide 15 (Bài làm Vòng 3): House of Strategy — Lộ trình 180 ngày (3 pha 60 ngày)" },
          { src: "assets/slides/ec_r3_07.jpg", cap: "Slide 23 (Bài làm Vòng 3): E2E Operating Model Blueprint, 5 Control Points & RACI Matrix" },
          { src: "assets/slides/ec_r3_08.jpg", cap: "Slide 24 (Bài làm Vòng 3): Sơ đồ quy trình BPMN từ Operating Model & RACI" },
          { src: "assets/slides/ec_r3_09.jpg", cap: "Slide 27 (Bài làm Vòng 3): Financial KPI — Cash Flow MoM, BEP NMV/Order & Net Margin 12.67%" },
          { src: "assets/slides/ec_r3_10.jpg", cap: "Slide 28 (Bài làm Vòng 3): Risk Management Matrix — 5 nhóm rủi ro xuyên biên giới" },
          { src: "assets/slides/ec_r3_11.jpg", cap: "Slide 30 (Bài làm Vòng 3): Bonus Scenario 02 — Decision Forcing Event & Giảm tốc bảo toàn vốn" },
          { src: "assets/slides/ec_r3_12.jpg", cap: "Slide 31 (Bài làm Vòng 3): Bonus Scenario 03 — Competitive Benchmark vs Brand Y" }
        ]
      }
    ]
  },

  invoiceflow: {
    backTo: "projects",
    tag: "ENTERPRISE AUTOMATION · COATS FOOTWEAR VIETNAM (08–11/2026)",
    title: "INVOICEFLOW E2E — SAP ↔ HẢI QUAN N8N ENGINE",
    github: "https://github.com/oanhnguyen-work/invoiceflow-n8n-e2e",
    rounds: [
      {
        id: "main",
        label: "End-to-End Architecture & Verification",
        metrics: [
          { k: "Thời gian chạy", v: "14 giây (Tối đa 25.000 dòng SAP)" },
          { k: "Kiểm thử tự động", v: "17 / 17 Test Cases PASS" },
          { k: "UAT Human Parity", v: "553 / 553 dòng khớp 100% (Delta 0)" },
          { k: "Truy vết kiểm toán", v: "*_AUDIT.xlsx kèm SHA-256 (UTC+7)" }
        ],
        steps: [
          {
            badge: "01 · BÀI TOÁN",
            heading: "Đối soát thủ công 4 tệp Excel dễ sai sót & không có Audit Log",
            points: [
              "Bộ phận Tài chính - Kế toán phải đối chiếu thủ công <code>BaoCaoToKhai</code>, <strong>SAP HK63</strong> (10.322 dòng), <strong>PIR price</strong> (1.306 mã) và mẫu <strong>Viettel e-Invoice</strong>.",
              "Phát sinh ngoại lệ thực tế: hóa đơn kép (<code>2300009848/9915</code>), hóa đơn lặp nhiều tờ khai, dòng <code>Qty=0</code>, lệch ngày SAP và lỗi công thức <code>/10</code> cột AA."
            ]
          },
          {
            badge: "02 · PHÂN TÍCH",
            heading: "BPMN AS-IS/TO-BE, API Contract & Cơ chế Fail-Closed",
            points: [
              "Áp dụng bộ tiêu chí <strong>PPAFR</strong> &amp; 4 heuristic của <strong>Dumas</strong> để tái thiết kế quy trình; đặc tả JSON SAP API Contract (<code>YINVLST</code>, <code>TCURR</code>).",
              "Thiết kế chặn cứng <strong>Fail-Closed</strong>: dừng toàn bộ luồng nếu thiếu file, lệch tổng <code>&gt; ±0,03 USD</code>, phát hiện triệt tiêu (<code>absCheck</code>), thiếu PIR (<code>#N/A</code>), hoặc path traversal (<code>..</code>)."
            ]
          },
          {
            badge: "03 · THỰC HIỆN",
            heading: "Workflow n8n 20 Node song song đóng gói Docker",
            points: [
              "Stage 1 chạy song song 2 nhánh (Hải quan &amp; Template || SAP &amp; Tỷ giá) → hội tụ tại Merge <code>08M</code> → lõi <code>09_engine.js</code>.",
              "Tự động tách hóa đơn kép, bỏ 79 dòng <code>Qty=0</code>, giữ trạng thái <code>READY_FOR_REVIEW</code> (<code>NOT_UPLOADED_TO_VIETTEL</code>) để kế toán duyệt cuối."
            ]
          },
          {
            badge: "04 · KẾT QUẢ & BÀI HỌC",
            heading: "14 giây · 17/17 Tests PASS · 553/553 dòng khớp 100%",
            points: [
              "Xử lý 10.322 dòng SAP → xuất 553 dòng Viettel chính xác <strong>0 USD chênh lệch</strong> với tệp kế toán thủ công.",
              "<strong>Bài học:</strong> Với dữ liệu tài chính, <em>Fail-Closed</em> và <em>Human-in-the-Loop</em> quan trọng ngang tốc độ thực thi."
            ]
          }
        ],
        slides: [
          { type: "svg", html: N8N_FLOW_SVG, cap: "Kiến trúc Workflow n8n 20 Node (Stage 1 Song song → Merge 08M → Fail-Closed Engine 09)" },
          { src: "assets/01_kiem_thu_thanh_phan_17_cases.png", cap: "Kết quả bộ kiểm thử thành phần & hợp đồng dữ liệu: 17/17 PASS" },
          { src: "assets/02_kiem_thu_e2e_human_parity.png", cap: "Kiểm thử E2E Human Parity: 553/553 dòng khớp 100% kế toán thủ công" },
          { src: "assets/03_audit_html_e2e_20260814.png", cap: "Báo cáo Audit E2E chi tiết từng bước đối soát (delta = 0 USD)" },
          { src: "assets/04_audit_excel_kientap_main_20260814.png", cap: "Nhật ký kiểm toán Excel tiếng Việt (*_AUDIT.xlsx) kèm mã băm SHA-256" }
        ]
      }
    ]
  },

  datathon: {
    backTo: "competitions",
    tag: "DATATHON 2026: THE GRIDBREAKER · TEAM LEADER (TEAM 3411)",
    title: "DATATHON 2026 — INVENTORY PARADOX & REVENUE FORECASTING",
    github: "https://github.com/oanhnguyen-work/3411_VinUni_DATATHON-2026-ROUND1",
    rounds: [
      {
        id: "r1",
        label: "Round 1 · 8-Page Power BI Dashboard, Diagnostics & ML/DL Pipeline",
        metrics: [
          { k: "Doanh thu & Đơn hàng", v: "16,944M₫ · 646,945 Orders · CAGR 4.76%" },
          { k: "Dashboard Power BI", v: "8 Trang HD (Brand, Product, Marketing, Supply Chain...)" },
          { k: "Phát hiện lỗi & Return", v: "Sai công thức fill_rate · Return Rate 6.54% (39.9K)" },
          { k: "Nghịch lý tồn kho", v: "Stockout 67.22% || Overstock 80%" }
        ],
        steps: [
          {
            badge: "01 · BÀI TOÁN",
            heading: "Phân tích Revenue–Marketing–Inventory & Dự báo doanh thu đa mô hình",
            points: [
              "Tổng hợp dữ liệu 7 bảng (<code>sales</code>, <code>orders</code>, <code>payments</code>, <code>shipments</code>, <code>returns</code>, <code>web_traffic</code>...) và dựng bộ <strong>Power BI Dashboard 8 trang</strong> (<em>Brand Health, Product, Customer, Geographic, Marketing, Seasonal, Quality &amp; Returns, Supply Chain</em>).",
              "Chẩn đoán tổng thể <strong>16,944.07M₫ doanh thu / 646,945 đơn hàng / 90,246 Active Customers</strong> cùng nghịch lý <strong>Conversion Rate chỉ 0.71%</strong>."
            ]
          },
          {
            badge: "02 · PHÂN TÍCH",
            heading: "Audit Power BI & Python: Nghịch lý Traffic, Chiết khấu & Tồn kho",
            points: [
              "Từ Power BI &amp; Correlation Heatmap: <strong>Total Sessions và CR biến động ngược chiều</strong>; chiết khấu (<code>discount</code>) hầu như không tương quan với lợi nhuận; <code>wrong size</code> là nguyên nhân lớn nhất trong <strong>39,939 đơn hoàn (Return Rate 6.54%)</strong>.",
              "Phát hiện biến <code>fill_rate</code> trong dataset gốc bị tính sai bản chất và nghịch lý tồn kho: <strong>Stockout Rate 67,22%</strong> song song <strong>Overstock Rate 80%</strong>."
            ]
          },
          {
            badge: "03 · THỰC HIỆN",
            heading: "3 Track Modeling & Validation TimeSeriesSplit 5 Folds",
            points: [
              "Triển khai song song: Track 1 (Correlation/VIF + Linear Regression), Track 2 (SARIMAX với ADF/KPSS &amp; Grid-search AIC), Track 3 (XGBoost, Random Forest, LSTM, TFT + SHAP)."
            ]
          },
          {
            badge: "04 · KẾT QUẢ",
            heading: "Bộ Power BI 8 trang HD + Pipeline ML/DL tái lập kèm SHAP",
            points: [
              "Hoàn thiện trọn bộ báo cáo <strong>3411 Performance Dashboard</strong> (8 trang phân tích đa chiều) cùng pipeline 3 track, biểu đồ VIF/Residual/SHAP và file dự báo submission."
            ]
          }
        ],
        slides: [
          { src: "assets/slides/dt_pbi_01_brand.png", cap: "Power BI (1/8 — Brand Health): 16,944.07M₫ Revenue · 646,945 Orders · AOV 26,190.90₫ · CAGR 4.76%" },
          { src: "assets/slides/dt_pbi_02_product.png", cap: "Power BI (2/8 — Product): 2,412 SKUs & Top 10 Products by Profit Margin (%)" },
          { src: "assets/slides/dt_pbi_03_customer.png", cap: "Power BI (3/8 — Customer): Average Customer LTV 134,753.36₫ & Repeat Customer Segments" },
          { src: "assets/slides/dt_pbi_04_geo.png", cap: "Power BI (4/8 — Geographic): 42 Cities Coverage · Highest Value Region East (44.4%)" },
          { src: "assets/slides/dt_pbi_05_marketing.png", cap: "Power BI (5/8 — Marketing): Best Bounce Rate 0.32% · Avg Sessions 25,042 · CR 0.71%" },
          { src: "assets/slides/dt_pbi_06_seasonal.png", cap: "Power BI (6/8 — Seasonal): Biến động Doanh thu, Đơn hàng & Tác động Khuyến mãi theo mùa" },
          { src: "assets/slides/dt_pbi_07_returns.png", cap: "Power BI (7/8 — Quality & Returns): 39,939 Returns · Return Rate 6.54% · Wrong Size Driver" },
          { src: "assets/slides/dt_pbi_08_supply_chain.png", cap: "Power BI (8/8 — Supply Chain): Stock Value, Fill Rate & Nghịch lý Stockout / Overstock" },
          { src: "assets/slides/dt_06_revenue_heatmap.png", cap: "Python EDA Heatmap: Doanh thu theo Tháng & Danh mục (Streetwear đạt đỉnh mùa vụ T3–T6)" },
          { src: "assets/slides/dt_07_revenue_vs_traffic.png", cap: "Python Dual-Axis: Xu hướng Doanh thu vs. Số phiên truy cập (Traffic tăng nhưng Doanh thu giảm sau 2018)" },
          { src: "assets/slides/dt_08_revenue_vs_promo.png", cap: "Python EDA: Doanh thu vs. Số lượng khuyến mãi (Chiết khấu không tương quan thuận với doanh thu)" },
          { src: "assets/datathon_pipeline.png", cap: "Pipeline tổng hợp ETL, Feature Engineering & 3 Track Modeling — Đội 3411" }
        ]
      }
    ]
  },

  ai_business: {
    backTo: "competitions",
    tag: "AI IN BUSINESS SEASON 3 (UEL) · TEAM LEADER (TEAM 4SIGHT)",
    title: "AI MENTAL HEALTH COPILOT — EVENT-DRIVEN & LAMBDA ARCHITECTURE",
    github: "",
    rounds: [
      {
        id: "r1",
        label: "Round 1 · System Architecture Design",
        metrics: [
          { k: "Vai trò", v: "Nhóm trưởng Đội 4Sight (04/2026)" },
          { k: "Kiến trúc", v: "Event-Driven + Lambda (4 Tầng)" },
          { k: "Core Stack", v: "WebSocket · Gemini API · Kafka · Vector DB" },
          { k: "Kiểm soát an toàn", v: "Crisis Detection + Logic Gate" }
        ],
        steps: [
          {
            badge: "01 · BÀI TOÁN",
            heading: "Thiết kế AI Copilot hỗ trợ sức khỏe tinh thần đảm bảo an toàn theo thời gian thực",
            points: [
              "Chatbot sức khỏe tinh thần thông thường thiếu khả năng ghi nhớ ngữ cảnh dài hạn và tiềm ẩn rủi ro nếu phản hồi sai trong tình huống khủng hoảng."
            ]
          },
          {
            badge: "02 · PHÂN TÍCH",
            heading: "Tách luồng Real-time Conversation vs Batch Risk Profiling",
            points: [
              "Cần đồng thời độ trễ thấp khi trò chuyện (WebSocket + Gemini API) và khả năng tổng hợp đa tín hiệu hành vi/cảm xúc theo chu kỳ."
            ]
          },
          {
            badge: "03 · THỰC HIỆN",
            heading: "Kiến trúc 4 Tầng + Medallion Pipeline + Logic Gate",
            points: [
              "Kết hợp <strong>Apache Kafka</strong>, <strong>Medallion Pipeline</strong> (Bronze/Silver/Gold), FastText &amp; Vector DB.",
              "Tích hợp tầng <strong>Logic Gate</strong> kích hoạt định tuyến khẩn cấp hoặc chuyển chuyên gia khi điểm rủi ro vượt ngưỡng."
            ]
          },
          {
            badge: "04 · KẾT QUẢ",
            heading: "Hoàn thiện System Architecture Blueprint cho Vòng 1 AI in Business 3",
            points: [
              "Chứng minh năng lực thiết kế hệ thống AI kết hợp Product Safety & Governance."
            ]
          }
        ],
        slides: [
          { src: "assets/ai_in_business_arch.png", cap: "System Architecture Design: Event-Driven + Lambda + Medallion + Logic Gate (Đội 4Sight)" }
        ]
      }
    ]
  },

  h4tf_s6: {
    backTo: "competitions",
    tag: "AIESEC IN VIETNAM · HEADING FOR THE FUTURE SEASON 6",
    title: "H4TF E-COMMERCE S6 & CASE MASTER — 2ND PRIZE & TOP 30",
    github: "",
    rounds: [
      {
        id: "main",
        label: "Enzyco TikTok Shop & Senka Affiliate Ops",
        metrics: [
          { k: "Case Master (09/2025)", v: "Giải Nhì (Top 5 Mini Case)" },
          { k: "H4TF Season 6", v: "Top 30 Delegate (Team Leader)" },
          { k: "Thương hiệu", v: "Enzyco (Homecare) & Senka" },
          { k: "Kênh triển khai", v: "TikTok Shop & Nano/Micro KOL Affiliate" }
        ],
        steps: [
          {
            badge: "01 · BÀI TOÁN",
            heading: "Tăng trưởng kênh TikTok Shop mùa Tết (Enzyco) & Affiliate Scale (Senka)",
            points: [
              "Giải quyết bài toán định vị ngành hàng Homecare xanh dịp Tết (Enzyco) và tối ưu chi phí vận hành KOL cho Senka."
            ]
          },
          {
            badge: "02 · PHÂN TÍCH",
            heading: "Chuyển dịch sang Nano/Micro KOL & SKU-Pushing Matrix",
            points: [
              "Phân tích hiệu suất chuyển đổi theo tệp khách hàng để chọn nhóm Nano/Micro KOL có tỷ lệ tương tác thực cao và phân bổ assortment hợp lý."
            ]
          },
          {
            badge: "03 · THỰC HIỆN",
            heading: "Thiết kế phễu Affiliate Ops & Timeline chiến dịch Tết",
            points: [
              "Lên khung KPI từng tuyến KOL, lịch trình booking/livestream và chiến lược đẩy SKU chủ lực theo từng giai đoạn."
            ]
          },
          {
            badge: "04 · KẾT QUẢ",
            heading: "Giải Nhì Case Master & Top 30 Delegate H4TF Season 6",
            points: [
              "Đạt Giải Nhì (Top 5 Mini Case Submissions) và Top 30 Delegate tại AIESEC HCMS (09/2025)."
            ]
          }
        ],
        slides: [
          { src: "assets/cert_h4tf_2nd.png", cap: "Certificate of Recognition — Giải Nhì Case Master H4TF E-Commerce Season 6 (09/2025)" }
        ]
      }
    ]
  },

  vh0: {
    backTo: "projects",
    tag: "AI SOLUTIONS IN BUSINESS · TÂY NGUYÊN FOOD (TEAM 04) · TECH-04 QA/QC & DEPLOYMENT",
    title: "VH0 AI OPERATIONS AUTOMATION — N8N MULTI-AGENT & HITL GOVERNANCE",
    github: "https://github.com/oanhnguyen-work/vh0-ai-ops-n8n-automation",
    rounds: [
      {
        id: "main",
        label: "8 n8n Workflows · 243 Nodes · HITL Trust Gates",
        metrics: [
          { k: "Vai trò cá nhân", v: "TECH-04 — QA/QC & Deployment (1.0)" },
          { k: "Quy mô hệ thống", v: "8 Workflows · 243 Nodes · 84 Sheets Nodes" },
          { k: "AI Governance", v: "4 Policies (POL-VH0-001..004) · HITL L0–L3" },
          { k: "Kiểm thử tự động", v: "43/43 JS Nodes PASS · 7 E2E Scenarios" }
        ],
        steps: [
          {
            badge: "01 · BÀI TOÁN",
            heading: "Số hóa vận hành Kho – Mua hàng – Giao nhận cho doanh nghiệp thực phẩm",
            points: [
              "Doanh nghiệp TMĐT/thực phẩm (Tây Nguyên Food / SAMPLE_CO) quản lý đơn bán (<code>SO</code>), tồn kho (<code>ITEM</code>), mua hàng (<code>PO</code>), nhận hàng (<code>GRN</code>), kiểm hàng (<code>INSP</code>) và giao vận (<code>SHIP</code>) rời rạc trên nhiều file.",
              "Dễ trễ cảnh báo thiếu hàng (<strong>PP1</strong>), sai lệch đối chiếu 3 chiều SO–PO–GRN (<strong>PP2</strong>), chậm đề xuất mua bổ sung (<strong>PP3</strong>) và rủi ro nếu để AI tự ý đặt hàng hay sửa chứng từ."
            ]
          },
          {
            badge: "02 · PHÂN TÍCH",
            heading: "Kiến trúc Orchestrator + 5 Digital Employees & Trust Gate HITL",
            points: [
              "Chuẩn hóa quy trình <strong>AS-IS → TO-BE</strong> và kiến trúc <strong>C1–C4</strong> gồm 1 Orchestrator (<code>ORC-OP</code>) điều phối 5 nhân viên số (<code>DE-OP-01..05</code>) qua chuẩn Task/Result Envelope 12 trường.",
              "Thiết kế 4 chính sách kiểm soát <strong>POL-VH0-001..004</strong>: AI chỉ tạo draft &amp; approval request (<code>Draft-only</code>), bắt buộc <strong>Human Gate (P4/P6)</strong> khi đặt mua/xử lý lệch chứng từ, trả <code>not_found</code> khi thiếu dữ liệu và ghi <code>sheet_Audit</code> append-only."
            ]
          },
          {
            badge: "03 · THỰC HIỆN",
            heading: "Triển khai 8 n8n Workflows (243 Nodes) & Bộ Test Plan Toàn diện",
            points: [
              "8 workflow module hóa: Điều phối trung tâm (<code>WF-01</code>), Tiếp nhận đơn (<code>WF-02</code>), Đối chiếu chứng từ (<code>WF-03</code>), Đề xuất mua hàng (<code>WF-04</code>), Theo dõi giao hàng (<code>WF-05</code>), Quản lý NCC (<code>WF-06</code>), Resume sau HITL (<code>WF-07</code>) &amp; Dashboard (<code>WF-08</code>) nối 15 sheet ERP nhẹ.",
              "Đóng vai <strong>TECH-04 (QA/QC &amp; Deployment)</strong>: xây dựng Test Plan, bộ kịch bản <strong>Happy Path, Exception, Human Gate, AI Boundary, Audit, PII, Regression &amp; Reset</strong>, Acceptance Checklist và HTML Demo."
            ]
          },
          {
            badge: "04 · KẾT QUẢ",
            heading: "Kiểm chứng kỹ thuật 100% PASS & Đóng gói GitHub Clean",
            points: [
              "Chạy lại script kiểm tra toàn bộ cấu trúc: <strong>8/8 workflows</strong> (243 nodes, 0 dangling edges), <strong>43/43 JavaScript Code nodes</strong> vượt qua <code>node --check</code> (0 lỗi cú pháp), <strong>23 sheets</strong> chuẩn hóa DEMO DATA không chứa PII thật.",
              "Cung cấp 2 bản interactive HTML Demo &amp; Dashboard Viewer chạy trực tiếp phục vụ kiểm thử và bàn giao."
            ]
          }
        ],
        slides: [
          { src: "assets/slides/vh0_01.jpg", cap: "Slide 01 — Ứng dụng AI trong Vận hành Cung ứng tại Tây Nguyên Food (Nhóm 04)" },
          { src: "assets/slides/vh0_02.jpg", cap: "Slide 09 — Bảng phân tích Pain Points (PP1–PP3) & Tác động nghiệp vụ" },
          { src: "assets/slides/vh0_03.jpg", cap: "Slide 10 — Ma trận Impact – Feasibility chọn bài toán tự động hóa" },
          { src: "assets/slides/vh0_04.jpg", cap: "Slide 11 — Cơ chế Ngoại lệ, Trust Gate HITL & Ranh giới AI bị cấm" },
          { src: "assets/slides/vh0_05.jpg", cap: "Slide 12 — Phân cấp Tự hành (Autonomy Level) & Người phê duyệt HITL" },
          { src: "assets/slides/vh0_06.jpg", cap: "Slide 14 — Mô hình quy trình hiện trạng AS-IS" },
          { src: "assets/slides/vh0_07.jpg", cap: "Slide 15 — Mô hình quy trình mục tiêu TO-BE tích hợp AI/n8n" },
          { src: "assets/slides/vh0_08.jpg", cap: "Slide 16 — Kiến trúc C1 (System Context Diagram)" },
          { src: "assets/slides/vh0_09.jpg", cap: "Slide 17 — Kiến trúc C2 (Container Diagram: n8n + Google Sheets + HITL)" },
          { src: "assets/slides/vh0_10.jpg", cap: "Slide 20 — Đánh giá Lợi ích AS-IS vs TO-BE & Chỉ số đo lường" }
        ]
      }
    ]
  },

  anweb: {
    backTo: "projects",
    tag: "ADVANCED BUSINESS WEBSITE DEVELOPMENT (8.6 A) · TEAM LEADER (GROUP 04)",
    title: "ẨN: MẬT ÁN LỆ CHI VIÊN — FULL-STACK E-COMMERCE PLATFORM",
    liveUrl: "https://an-boardgame.vercel.app/",
    github: "https://github.com/oanhnguyen-work/advanced-web-dev-an-boardgame",
    rounds: [
      {
        id: "main",
        label: "Full-Stack Product, System Design & 74 UAT Cases",
        metrics: [
          { k: "Kiến trúc", v: "Angular 18 + Node/Express + MongoDB" },
          { k: "Backend & DB", v: "75 API Endpoints · 14 Collections" },
          { k: "System Design", v: "BPMN · Use Case · DFD L0/L1 · ERD" },
          { k: "Kiểm thử UAT", v: "74 Test Cases trên 10 Phân hệ" }
        ],
        steps: [
          {
            badge: "01 · BÀI TOÁN",
            heading: "Xây dựng nền tảng TMĐT chuyên biệt cho Boardgame trinh thám lịch sử",
            points: [
              "Khác với trang bán hàng thông thường, sản phẩm <em>“ẨN: Mật Án Lệ Chi Viên”</em> cần dẫn dắt người dùng theo mạch cốt truyện tương tác (Phòng án 3D, 5 hồ sơ nhân vật, Tàng thư vật phẩm) trước khi ra quyết định mua.",
              "Định hướng sản phẩm dựa trên nghiên cứu thị trường: quy mô board game toàn cầu <strong>$15,83B (2025) → $39,34B (2034, CAGR 10,7%)</strong> và TMĐT Việt Nam <strong>16,2 tỷ VNĐ (+17,98% QoQ)</strong>."
            ]
          },
          {
            badge: "02 · PHÂN TÍCH",
            heading: "Phân tích nghiệp vụ (BPMN, Use Case, DFD, ERD) & Quy tắc bảo mật",
            points: [
              "Chuẩn hóa hệ thống bằng <strong>BPMN tổng thể</strong>, <strong>Use Case</strong>, <strong>DFD (Context / Level 0 / Level 1)</strong> và <strong>ERD 14 bảng MongoDB</strong> (<code>orders</code>, <code>products</code>, <code>inventory_transactions</code>, <code>return_requests</code>, <code>invoices</code>, <code>advisor_tickets</code>…).",
              "Thiết kế Business Rules chặt chẽ: Guest Checkout kèm <strong>OTP 6 chữ số (hạn 15 phút)</strong>, khóa tra cứu đơn khi sai SĐT (HTTP <code>403</code>), bắt buộc ảnh minh chứng đổi trả, và băm SHA-256 + JWT."
            ]
          },
          {
            badge: "03 · THỰC HIỆN",
            heading: "Triển khai MEAN Full-Stack (75 APIs) & Tích hợp Trợ lý AI",
            points: [
              "Xây dựng SPA bằng <strong>Angular 18 + TypeScript + RxJS</strong> tích hợp xoay mô hình 3D <code>.glb</code> (<code>@google/model-viewer</code>), giỏ hàng nổi, sổ địa chỉ cache và voucher.",
              "Backend <strong>Node.js / Express (75 endpoints)</strong> kết nối MongoDB <code>AnBoardGameData</code>, trợ lý AI <strong>“Thư Đồng”</strong> (lọc cảm xúc/ngôn từ vi phạm, giới hạn 700 ký tự), và cổng Admin WMS."
            ]
          },
          {
            badge: "04 · KẾT QUẢ",
            heading: "Kiểm thử 74 Test Cases (10 Phân hệ) & Deploy Live trên Vercel",
            points: [
              "Hoàn thiện bộ kiểm thử chức năng, biên lỗi (<code>400/401/403/404</code>) và bảo mật (<code>adminAuthGuard</code>, che <code>passwordHash</code>) với <strong>74 kịch bản UAT</strong> trên 10 phân hệ; đạt điểm môn học <strong>8.6/10 (A)</strong>.",
              "Triển khai production SPA trực tiếp tại <a href=\"https://an-boardgame.vercel.app/\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color:#93c5fd;text-decoration:underline;\">an-boardgame.vercel.app</a> kèm script khôi phục 14 collections JSON (<code>restore-database.js</code>)."
            ]
          }
        ],
        slides: [
          { type: "iframe", url: "https://an-boardgame.vercel.app/", cap: "Live Website (Vercel): ẨN Board Game Full-Stack Platform — tương tác trực tiếp hoặc bấm Mở toàn màn hình" },
          { src: "assets/slides/web2_01.jpg", cap: "Slide 01 — Đồ án Web Kinh doanh Nâng cao: ẨN Boardgame (Nhóm 04)" },
          { src: "assets/slides/web2_02.jpg", cap: "Slide 05 — Định vị Thương hiệu 'ẨN' & Sản phẩm Cốt lõi" },
          { src: "assets/slides/web2_03.jpg", cap: "Slide 09 — Nghiên cứu Thị trường Boardgame Toàn cầu ($15.83B) & VN (16.2 tỷ VNĐ)" },
          { src: "assets/slides/web2_04.jpg", cap: "Slide 14 — Mô hình hóa Quy trình Nghiệp vụ BPMN Tổng thể" },
          { src: "assets/slides/web2_05.jpg", cap: "Slide 15 — Sơ đồ Use Case Tổng thể Hệ thống" },
          { src: "assets/slides/web2_06.jpg", cap: "Slide 24 — Sơ đồ Thực thể Kết hợp ERD (14 MongoDB Collections)" },
          { src: "assets/slides/web2_07.jpg", cap: "Slide 29 — Kiểm thử giao diện & Luồng Module 4–8 (Giỏ hàng, Voucher, Đơn hàng, AI Thư Đồng)" },
          { src: "assets/slides/web2_08.jpg", cap: "Slide 27 — Danh mục 10 Phân hệ Kiểm thử UAT (74 Test Cases)" }
        ]
      }
    ]
  }
};

const COURSEWORK = [
  { name: "Systems Analysis & Design (Phân tích & TK HTTT)", cat: "systems", s10: 9.6, grade: "A+" },
  { name: "Business Information Systems (HTTT Kinh doanh)", cat: "systems", s10: 9.0, grade: "A+" },
  { name: "Data Analysis (Phân tích dữ liệu)", cat: "data", s10: 8.9, grade: "A" },
  { name: "Supply Chain Mgmt in E-Commerce (Chuỗi cung ứng TMĐT)", cat: "business", s10: 8.9, grade: "A" },
  { name: "New ICT (CNTT & Truyền thông mới)", cat: "systems", s10: 8.9, grade: "A" },
  { name: "Marketing Technology (Công nghệ Marketing)", cat: "systems", s10: 8.8, grade: "A" },
  { name: "Database (Cơ sở dữ liệu)", cat: "data", s10: 8.7, grade: "A" },
  { name: "Interdisciplinary Research Methods", cat: "data", s10: 8.7, grade: "A" },
  { name: "E-Commerce (Thương mại điện tử)", cat: "business", s10: 8.6, grade: "A" },
  { name: "Financial Accounting (Kế toán tài chính)", cat: "business", s10: 8.6, grade: "A" },
  { name: "Adv. Business Website Development", cat: "systems", s10: 8.6, grade: "A" },
  { name: "Business Website Development", cat: "systems", s10: 8.5, grade: "A" },
  { name: "Digital Transformation in Business", cat: "systems", s10: 8.2, grade: "A" },
  { name: "Programming Techniques (Kỹ thuật lập trình)", cat: "data", s10: 8.2, grade: "A" },
  { name: "Mathematics for Economics (Toán kinh tế)", cat: "data", s10: 8.1, grade: "A" },
  { name: "Business Statistics (Thống kê KD)", cat: "data", s10: 8.0, grade: "A" }
];

// State for dual carousel inside active case view
let state = {
  caseId: null,
  roundIdx: 0,
  stepIdx: 0,
  slideIdx: 0
};

const views = {
  home: document.getElementById("view-home"),
  competitions: document.getElementById("view-competitions"),
  projects: document.getElementById("view-projects"),
  me: document.getElementById("view-me"),
  case: document.getElementById("view-case")
};

const caseRoot = document.getElementById("caseRoot");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

function openLightbox(src, cap) {
  lightboxImg.src = src;
  lightboxImg.alt = cap || "";
  lightboxCaption.textContent = cap || "";
  lightbox.classList.remove("hidden");
}

function closeLightbox() {
  lightbox.classList.add("hidden");
  lightboxImg.src = "";
}

function setActiveNav(route) {
  document.querySelectorAll(".main-nav a").forEach(a => {
    a.classList.toggle("active", a.dataset.route === route);
  });
}

function showView(name) {
  Object.entries(views).forEach(([k, el]) => {
    el.classList.toggle("hidden", k !== name);
  });
  window.scrollTo({ top: 0, behavior: "instant" });
}

function renderCase() {
  const c = CASES[state.caseId];
  if (!c) return;
  const round = c.rounds[state.roundIdx] || c.rounds[0];
  const step = round.steps[state.stepIdx] || round.steps[0];
  const slide = round.slides[state.slideIdx] || round.slides[0];

  const liveBtn = c.liveUrl
    ? `<a href="${c.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-light btn-sm">LIVE WEBSITE ↗</a>`
    : "";

  const ghBtn = c.github
    ? `<a href="${c.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light btn-sm">GITHUB REPO ↗</a>`
    : "";

  const roundTabsHtml = c.rounds.length > 1
    ? `<div class="round-tabs">
        ${c.rounds.map((r, idx) => `
          <button class="round-tab ${idx === state.roundIdx ? "active" : ""}" data-round="${idx}">
            ${r.label}
          </button>
        `).join("")}
      </div>`
    : "";

  const stepPillsHtml = round.steps.map((s, idx) => {
    const shortLabels = ["01 Bài toán", "02 Phân tích", "03 Thực hiện", "04 Kết quả"];
    return `<button class="step-pill ${idx === state.stepIdx ? "active" : ""}" data-step="${idx}">${shortLabels[idx] || `0${idx+1}`}</button>`;
  }).join("");

  const metricsHtml = round.metrics.map(m => `
    <div class="rm-chip">
      <div class="rm-label">${m.k}</div>
      <div class="rm-val">${m.v}</div>
    </div>
  `).join("");

  const mainVisualHtml = slide.type === "svg"
    ? slide.html
    : slide.type === "iframe"
      ? `<div class="deck-iframe-wrap">
           <div class="deck-iframe-bar">
             <span class="deck-iframe-dots"><span></span><span></span><span></span></span>
             <span class="deck-iframe-url">${slide.url}</span>
             <a href="${slide.url}" target="_blank" rel="noopener noreferrer" class="deck-iframe-open">MỞ TOÀN MÀN HÌNH ↗</a>
           </div>
           <iframe src="${slide.url}" title="${slide.cap}" class="deck-iframe-frame" loading="lazy"></iframe>
         </div>`
      : `<img src="${slide.src}" alt="${slide.cap}" id="activeSlideImg" />`;

  const thumbsHtml = round.slides.map((sl, idx) => {
    const inner = sl.type === "svg"
      ? `<div class="deck-thumb-svg" style="width:100%;height:100%;">FLOW SVG</div>`
      : sl.type === "iframe"
        ? `<div class="deck-thumb-svg" style="width:100%;height:100%;">LIVE WEB</div>`
        : `<img src="${sl.src}" alt="Thumb ${idx + 1}" loading="lazy" />`;
    return `<button class="deck-thumb ${idx === state.slideIdx ? "active" : ""}" data-slide="${idx}" aria-label="Slide ${idx + 1}">${inner}</button>`;
  }).join("");

  caseRoot.innerHTML = `
    <div class="case-topbar">
      <div>
        <button class="btn btn-outline-light btn-sm" id="backBtn" style="margin-bottom:10px;">← BACK TO ${c.backTo.toUpperCase()}</button>
        <div class="section-tag" style="display:block;">${c.tag}</div>
        <h1 class="case-header-title">${c.title}</h1>
      </div>
      <div class="case-top-actions">${liveBtn}${ghBtn}</div>
    </div>

    ${roundTabsHtml}

    <div class="dual-carousel-layout">
      <!-- LEFT CAROUSEL: 4-STEP STORY -->
      <div class="story-panel">
        <div class="story-steps-nav">${stepPillsHtml}</div>
        <div class="story-slide-box">
          <div>
            <div class="story-badge">${step.badge}</div>
            <h2 class="story-heading">${step.heading}</h2>
            <ul class="story-list">${step.points.map(p => `<li>${p}</li>`).join("")}</ul>
          </div>
          <div class="story-controls">
            <button class="btn btn-outline-light btn-sm" id="prevStepBtn">← TRƯỚC</button>
            <span class="story-counter">${state.stepIdx + 1} / ${round.steps.length}</span>
            <button class="btn btn-light btn-sm" id="nextStepBtn">TIẾP →</button>
          </div>
        </div>
        <div class="round-metrics-strip">${metricsHtml}</div>
      </div>

      <!-- RIGHT CAROUSEL: SLIDE DECK / POWER BI / VISUAL ARTIFACTS -->
      <div class="deck-panel">
        <div class="deck-viewport">
          ${mainVisualHtml}
          <button class="deck-arrow prev" id="prevSlideBtn" aria-label="Previous slide">‹</button>
          <button class="deck-arrow next" id="nextSlideBtn" aria-label="Next slide">›</button>
        </div>
        <div class="deck-caption-bar">
          <span>${slide.cap}</span>
          <span class="deck-counter">SLIDE ${state.slideIdx + 1} / ${round.slides.length}</span>
        </div>
        <div class="deck-thumbs">${thumbsHtml}</div>
      </div>
    </div>
  `;

  // Bind controls
  document.getElementById("backBtn").addEventListener("click", () => {
    window.location.hash = `#${c.backTo}`;
  });

  caseRoot.querySelectorAll(".round-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      state.roundIdx = Number(btn.dataset.round);
      state.stepIdx = 0;
      state.slideIdx = 0;
      const rId = CASES[state.caseId].rounds[state.roundIdx].id;
      history.replaceState(null, "", `#case/${state.caseId}/${rId}`);
      renderCase();
    });
  });

  caseRoot.querySelectorAll(".step-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      state.stepIdx = Number(btn.dataset.step);
      renderCase();
    });
  });

  document.getElementById("prevStepBtn").addEventListener("click", () => {
    state.stepIdx = (state.stepIdx - 1 + round.steps.length) % round.steps.length;
    renderCase();
  });

  document.getElementById("nextStepBtn").addEventListener("click", () => {
    state.stepIdx = (state.stepIdx + 1) % round.steps.length;
    renderCase();
  });

  document.getElementById("prevSlideBtn").addEventListener("click", () => {
    state.slideIdx = (state.slideIdx - 1 + round.slides.length) % round.slides.length;
    renderCase();
  });

  document.getElementById("nextSlideBtn").addEventListener("click", () => {
    state.slideIdx = (state.slideIdx + 1) % round.slides.length;
    renderCase();
  });

  caseRoot.querySelectorAll(".deck-thumb").forEach(btn => {
    btn.addEventListener("click", () => {
      state.slideIdx = Number(btn.dataset.slide);
      renderCase();
    });
  });

  const activeImg = document.getElementById("activeSlideImg");
  if (activeImg) {
    activeImg.addEventListener("click", () => openLightbox(slide.src, slide.cap));
  }
}

function renderGradeChips(cat = "all") {
  const grid = document.getElementById("gradeChipsGrid");
  const items = COURSEWORK
    .filter(c => cat === "all" || c.cat === cat)
    .sort((a, b) => b.s10 - a.s10);
  grid.innerHTML = items.map(c => `
    <div class="grade-chip">
      <span class="grade-chip-name">${c.name}</span>
      <span class="grade-chip-score">${c.s10.toFixed(1)} · ${c.grade}</span>
    </div>
  `).join("");
}

function navigateFromHash() {
  const raw = (window.location.hash || "#home").replace(/^#/, "");
  if (raw.startsWith("case/")) {
    const parts = raw.split("/");
    const cid = parts[1];
    const rid = parts[2];
    if (CASES[cid]) {
      state.caseId = cid;
      state.stepIdx = 0;
      state.slideIdx = 0;
      const rIdx = rid ? CASES[cid].rounds.findIndex(r => r.id === rid) : 0;
      state.roundIdx = rIdx >= 0 ? rIdx : 0;
      setActiveNav(CASES[cid].backTo);
      showView("case");
      renderCase();
      return;
    }
  }
  const route = views[raw] ? raw : "home";
  setActiveNav(route);
  showView(route);
}

// Click bindings for case cards
document.querySelectorAll("[data-open-case]").forEach(el => {
  const go = () => {
    const cid = el.dataset.openCase;
    const rid = el.dataset.openRound;
    window.location.hash = rid ? `#case/${cid}/${rid}` : `#case/${cid}`;
  };
  el.addEventListener("click", go);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      go();
    }
  });
});

// Grade filter pills
document.getElementById("gradeFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".pill");
  if (!btn) return;
  document.querySelectorAll("#gradeFilters .pill").forEach(p => p.classList.remove("active"));
  btn.classList.add("active");
  renderGradeChips(btn.dataset.cat);
});

// Back to top inside current active page
document.getElementById("backToTop").addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Lightbox & keyboard
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
  if (!views.case.classList.contains("hidden") && state.caseId && lightbox.classList.contains("hidden")) {
    const round = CASES[state.caseId].rounds[state.roundIdx];
    if (e.key === "ArrowRight") {
      state.slideIdx = (state.slideIdx + 1) % round.slides.length;
      renderCase();
    } else if (e.key === "ArrowLeft") {
      state.slideIdx = (state.slideIdx - 1 + round.slides.length) % round.slides.length;
      renderCase();
    }
  }
});

// Mobile nav
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
navToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
mainNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => mainNav.classList.remove("open")));

window.addEventListener("hashchange", navigateFromHash);

// Init
renderGradeChips("all");
navigateFromHash();
