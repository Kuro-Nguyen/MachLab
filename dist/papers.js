const papers = [
 [
  "Chỉnh lưu cầu toàn chu kỳ",
  15,
  "Buổi 03 · tr. 1, Buổi 02 · tr. 31–35",
  "Thiết kế chỉnh lưu toàn kỳ bằng bốn diode silicon, mỗi diode dẫn sụt 0,7 V. Tín hiệu thứ cấp uAB = 12√2 sin(100πt) V. Tải 1 kΩ, không tụ lọc. Biên độ, tần số và tải được thêm vào đề thiết kế của giảng viên.",
  [
   "Vẽ lại cầu, chỉ tên cặp dẫn và chiều dòng tải trong từng bán kỳ.",
   "Viết biểu thức điện áp tải rồi phác họa hai chu kỳ. Tìm đỉnh vào, đỉnh ra và tần số xung ra."
  ],
  [
   [
    "UAB đỉnh",
    "V",
    16.970562748477143
   ],
   [
    "U tải đỉnh",
    "V",
    15.570562748477142
   ],
   [
    "Tần số ra",
    "Hz",
    100
   ]
  ],
  [
   [
    "Đọc nguồn xoay chiều",
    "Từ 100π = 2πf suy ra f = 50 Hz và T = 20 ms. Hệ số trước hàm sin là Uₚ = 12√2 ≈ 16,97 V. Giá trị 12 V là hiệu dụng."
   ],
   [
    "Lần theo hai vòng dẫn",
    "Khi uAB > 1,4 V, dòng đi từ A qua D1 tới P, qua tải xuống N, qua D4 về B. Khi uAB < −1,4 V, dòng đi từ B qua D2 tới P, qua tải xuống N, qua D3 về A. Cả hai lần dòng qua tải đi từ P đến N."
   ],
   [
    "Tách đoạn khóa",
    "Khi |uAB| ≤ 1,4 V, nguồn chưa đủ mở cặp diode. Dòng và điện áp tải bằng 0. Trên toàn chu kỳ, uPN = max(0, |uAB| − 1,4 V)."
   ],
   [
    "Ghi trục và đỉnh",
    "Uₚ₍ra₎ = 16,97 − 1,4 = 15,57 V. Các đỉnh ở 5, 15, 25 và 35 ms. Khoảng cách 10 ms cho 100 Hz. Đoạn sát điểm 0 bị bẹt do có hai sụt áp."
   ]
  ],
  [
   "Vẽ cầu đúng cực và ghi đúng D1–D4, D2–D3.",
   "Chỉ ra dòng qua tải luôn từ P xuống N.",
   "Có biểu thức từng đoạn hoặc hàm max tương đương.",
   "Hình có trục, đoạn khóa, đỉnh và chu kỳ 10 ms."
  ],
  4
 ],
 [
  "Ổn áp Zener khi hở tải",
  15,
  "Buổi 02 · tr. 44–49, bài 2",
  "Zener 20 V mắc song song tải RL = 400 Ω, dòng ổn áp từ 5 đến 200 mA. RS = 100 Ω. Đề gốc không ghi Vin nên dùng Vin = 32 V. Coi điện trở động Zener bằng 0.",
  [
   "Tìm điện áp tải, dòng qua RS, RL và Zener. Xác nhận giả thiết ổn áp.",
   "Ngắt RL và xét lại điều kiện làm việc. Tính công suất trên RS và chọn một mức công suất phù hợp."
  ],
  [
   [
    "IZ có tải",
    "mA",
    70
   ],
   [
    "IZ hở tải",
    "mA",
    120
   ],
   [
    "Công suất RS",
    "W",
    1.44
   ]
  ],
  [
   [
    "Đặt giả thiết",
    "Cathode ở nút ra dương nên Zener phân cực nghịch. Thử Vout = VZ = 20 V. Chỉ giữ kết quả sau khi kiểm tra miền dòng."
   ],
   [
    "Cân bằng tại nút ra",
    "IRS = (32 − 20)/100 = 0,12 A. IL = 20/400 = 0,05 A. Theo định luật nút, IZ = IRS − IL = 70 mA. Dòng này nằm giữa 5 và 200 mA nên Vout = 20 V nhất quán."
   ],
   [
    "Bỏ nhánh tải",
    "Hở mạch làm IL = 0. Nếu Zener còn ổn áp thì IRS vẫn là 120 mA và IZ nhận trọn 120 mA. Kết quả vẫn trong miền làm việc."
   ],
   [
    "Chọn công suất",
    "RS chịu 12 V ở cả hai trạng thái. P = U²/R = 144/100 = 1,44 W. Với bài tính này chọn RS = 100 Ω loại 2 W hoặc lớn hơn. Không lấy điện áp toàn nguồn thay cho điện áp hai đầu RS."
   ]
  ],
  [
   "Nêu và kiểm tra giả thiết Vout = 20 V.",
   "Viết đúng định luật nút và tính IL = 50 mA.",
   "Giải thích vì sao hở tải làm IZ tăng.",
   "Chọn mức công suất cao hơn 1,44 W và ghi cả điện trở."
  ],
  7
 ],
 [
  "Đường tải và giới hạn điểm Q",
  20,
  "Buổi 04 · tr. 1, Buổi 03 · tr. 27–31, 43–53",
  "NPN có VCC = 10 V, RC = 450 Ω, RB = 10 kΩ, β = 100. Điều chỉnh VBB từ 0 đến 5 V. Dòng base có thành phần xoay chiều hình sin 400 µA đỉnh–đỉnh. Dùng VBE = 0,7 V và quy ước thêm VCEsat = 0,2 V.",
  [
   "Viết phương trình và vẽ đường tải ban đầu. Xác định hai giao điểm lý tưởng và dòng cực thu lớn nhất theo mô hình bão hòa.",
   "Có chọn được Q để không méo không? Chứng minh bằng biên độ dòng. Nếu không, thử RC = 200 Ω, chọn Q ở giữa miền dòng và tính VBB mới."
  ],
  [
   [
    "IC tại VCE = 0",
    "mA",
    22.22222222222222
   ],
   [
    "Biên độ IC cần có",
    "mA",
    20
   ],
   [
    "VBB sau chỉnh",
    "V",
    3.15
   ]
  ],
  [
   [
    "Vẽ đường tải",
    "VCE = 10 − 450IC với IC tính bằng A. Hai giao điểm (VCE, IC) là (10 V, 0) và (0, 22,22 mA). Với VCEsat = 0,2 V, IC tối đa ≈ 9,8/450 = 21,78 mA."
   ],
   [
    "Đổi đỉnh–đỉnh về biên độ",
    "Biên độ ib là 400/2 = 200 µA. Muốn khuếch đại tuyến tính, biên độ ic phải là β × 200 µA = 20 mA, tức toàn khoảng cần 40 mA."
   ],
   [
    "Chứng minh không tồn tại Q",
    "Muốn không ngắt cần ICQ ≥ 20 mA. Muốn không bão hòa cần ICQ ≤ 21,78 − 20 = 1,78 mA. Không thể đồng thời thỏa hai điều kiện. Chỉ dịch điểm Q không đủ."
   ],
   [
    "Kiểm tra phương án thay RC",
    "RC = 200 Ω cho giới hạn 49 mA. Chọn ICQ = 24,5 mA và VCEQ = 10 − 0,0245 × 200 = 5,1 V. Suy ra IBQ = 245 µA và VBB = 0,7 + 10 kΩ × 245 µA = 3,15 V. Dòng IC chạy từ 4,5 đến 44,5 mA, VCE thấp nhất 1,1 V nên vẫn còn dư biên."
   ]
  ],
  [
   "Ghi đúng phương trình, đơn vị và hai trục.",
   "Dùng giới hạn 21,78 mA có xét bão hòa.",
   "Chứng minh hai điều kiện của Q mâu thuẫn.",
   "Tính Q mới và kiểm tra cả hai đầu dao động."
  ],
  12
 ],
 [
  "Transistor đóng ngắt theo xung",
  15,
  "Buổi 03 · tr. 54, 76–79",
  "NPN có emitter nối đất, VCC = 5 V, RC = 820 Ω, RB = 68 kΩ, β = 125. Vin là xung vuông 0 và 5 V. Bổ sung VBE khi dẫn bằng 0,7 V và VCEsat = 0,2 V, bỏ qua dòng rò.",
  [
   "Phân tích hai mức Vin. So sánh dòng βIB dự đoán với giới hạn tải để quyết định trạng thái.",
   "Vẽ Vout tại collector theo Vin. Tìm Vin vừa đủ đưa transistor đến biên bão hòa theo mô hình này."
  ],
  [
   [
    "IB lúc Vin = 5 V",
    "µA",
    63.23529411764706
   ],
   [
    "IC khi Vin cao",
    "mA",
    5.853658536585366
   ],
   [
    "Vin ở biên",
    "V",
    3.8843902439024385
   ]
  ],
  [
   [
    "Mức thấp",
    "Vin = 0 làm B–E không dẫn. IB ≈ IC ≈ 0, vì vậy RC không sụt áp và Vout = 5 V."
   ],
   [
    "Thử giả thiết tác động",
    "Vin = 5 V cho IB = 4,3/68 kΩ ≈ 63,24 µA. Nếu đang khuếch đại thì βIB ≈ 7,90 mA."
   ],
   [
    "Giới hạn bởi RC",
    "ICsat ≈ (5 − 0,2)/820 = 5,85 mA. Dòng dự đoán vượt giới hạn nên transistor bão hòa. IC ≈ 5,85 mA và Vout ≈ 0,2 V. Xung ra đảo mức so với xung vào."
   ],
   [
    "Tính biên",
    "IB cần = ICsat/125 ≈ 46,83 µA. Vin ≈ 0,7 + 68 kΩ × 46,83 µA = 3,88 V. Phép tính dùng β và VBE cố định như giả thiết đề."
   ]
  ],
  [
   "Phân tích đúng mức vào thấp.",
   "Tính được dòng dự đoán 7,90 mA.",
   "So sánh dòng và kết luận bão hòa.",
   "Vẽ đúng hai mức ra 5 V và 0,2 V, đảo so với đầu vào."
  ],
  13
 ],
 [
  "Phân cực tầng CE có tụ ghép",
  15,
  "Buổi 04 · tr. 14, đối chiếu tr. 4–6",
  "Tầng CE có VCC = 12 V, R1 = 22 kΩ, R2 = 6,8 kΩ, RC = 1 kΩ, RE = 560 Ω, βDC = 150 và βac = 160. VBE = 0,7 V. Dùng mạch Thévenin chính xác cho phần DC.",
  [
   "Vẽ mạch tương đương một chiều, chỉ rõ vì sao bỏ được tải sau tụ và vì sao vẫn giữ RE.",
   "Tìm IE, IC, VE, VB, VC và điểm Q. Kiểm tra vùng hoạt động bằng điện áp hai tiếp giáp."
  ],
  [
   [
    "IE",
    "mA",
    3.58905
   ],
   [
    "VC",
    "V",
    8.43472
   ],
   [
    "VCE",
    "V",
    6.42485
   ]
  ],
  [
   [
    "Chuyển sang DC",
    "Hở C1, C2 và C3 ở trạng thái xác lập. Nguồn tín hiệu và tải bị tách khỏi BJT. Tụ C2 hở nên RE vẫn nối từ E xuống đất. Dùng βDC, không dùng βac."
   ],
   [
    "Rút gọn cầu phân áp",
    "VTH = 12 × 6,8/(22 + 6,8) = 2,833 V. RTH = 22 ∥ 6,8 ≈ 5,194 kΩ. Dòng IB làm điện áp thật tại base thấp hơn VTH."
   ],
   [
    "Tính ba dòng",
    "IB = (VTH − 0,7)/[RTH + (150 + 1) × 0,56 kΩ] ≈ 23,77 µA. IC = 150IB ≈ 3,565 mA. IE = 151IB ≈ 3,589 mA."
   ],
   [
    "Xác nhận Q",
    "VE = IE × 0,56 kΩ ≈ 2,010 V. VB = VE + 0,7 ≈ 2,710 V. VC = 12 − IC × 1 kΩ ≈ 8,435 V. VCE ≈ 6,425 V. BE thuận, VC > VB nên BC nghịch. Q = (6,425 V, 3,565 mA) thuộc vùng tác động."
   ]
  ],
  [
   "Mạch DC hở cả ba tụ và giữ RE.",
   "Có VTH, RTH và phương trình vòng base.",
   "Tính đúng IB, IC và hai điện thế VE, VB.",
   "Nêu Q và xác nhận BE thuận, BC nghịch."
  ],
  18
 ],
 [
  "Tầng CC và ba loại độ lợi",
  15,
  "Buổi 04 · tr. 10–12, bài kiểm tra tr. 15",
  "Tầng theo emitter có VCC = 5,5 V, R1 = 10 kΩ, R2 = 4,7 kΩ, RE = 1 kΩ, βDC = 90, βac = 100. Dùng VBE = 0,7 V, r′e = 25 mV/IE. Không có tải ngoài. Coi tụ ghép ngắn mạch ở dải giữa.",
  [
   "Xác định IE, IC, VE, VB, VC. Vẽ mạch AC và tính Rin(base), Rin.",
   "Tìm Av = vo/vb, Ai = (vo/RE)/(vb/Rin), Ap = |Av Ai| theo mô hình gần đúng của bài giảng. Nêu quan hệ pha."
  ],
  [
   [
    "IE",
    "mA",
    1.022575
   ],
   [
    "Rin",
    "kΩ",
    3.10051
   ],
   [
    "Av",
    "V/V",
    0.97614
   ]
  ],
  [
   [
    "Phân cực DC",
    "VTH = 5,5 × 4,7/14,7 ≈ 1,759 V. RTH = 10 ∥ 4,7 ≈ 3,197 kΩ. IB ≈ (1,759 − 0,7)/(3,197 + 91 × 1) ≈ 11,24 µA."
   ],
   [
    "Tính điện thế",
    "IE = 91IB ≈ 1,023 mA. IC = 90IB ≈ 1,011 mA. VE ≈ 1,023 V, VB ≈ 1,723 V, VC = 5,5 V. VC cao hơn VB, phù hợp vùng tác động."
   ],
   [
    "Tìm trở vào AC",
    "Nối mass AC cho VCC, nối tắt tụ ghép. Cực C ở mass AC, R1 và R2 cùng nối về mass. r′e ≈ 25/1,023 = 24,45 Ω. Rin(base) ≈ 100(1 + 0,02445) = 102,45 kΩ. Rin ≈ 10 ∥ 4,7 ∥ 102,45 = 3,101 kΩ."
   ],
   [
    "Tách ba hệ số",
    "Av = RE/(RE + r′e) ≈ 0,976, dương nên cùng pha. Ai = Av Rin/RE ≈ 3,03 và Ap ≈ 2,95. Dòng vào ở đây bao gồm cả phần đi vào cầu phân áp."
   ]
  ],
  [
   "Tính được phân cực và dùng βDC.",
   "Vẽ đúng mass AC ở collector và cầu phân áp.",
   "Tìm r′e, Rin(base) với βac.",
   "Ai ≈ 3,03, Ap ≈ 2,95 và cùng pha."
  ],
  21
 ],
 [
  "JFET phân cực cố định",
  20,
  "Buổi 06 · bài 3, tr. 3",
  "JFET kênh N có IDSS = 10 mA, VGS(off) = −4 V, VDD = 15 V. Điện thế đầu dưới RG = −1 V, RG = 1 MΩ, RD = 1,5 kΩ. Vi có biên độ 20 mV. Bỏ qua IG và điện dẫn ra. Tụ ghép đủ lớn, ngõ ra không tải.",
  [
   "Tìm VGS, điểm Q và kiểm tra điều kiện áp dụng Shockley.",
   "Vẽ mạch AC tương đương rồi tính gm, Av và vo khi vi = +20 mV. Giải thích dấu của vo."
  ],
  [
   [
    "IDQ",
    "mA",
    5.625
   ],
   [
    "VDSQ",
    "V",
    6.5625
   ],
   [
    "vo",
    "mV",
    -112.5
   ]
  ],
  [
   [
    "Đọc cực tính",
    "Cực S ở mass. Vì IG ≈ 0, trên RG không có sụt áp, nên VG = −1 V và VGS = −1 V."
   ],
   [
    "Tìm Q",
    "ID = 10[1 − (−1)/(−4)]² = 5,625 mA. VDS = 15 − 5,625 × 1,5 = 6,5625 V. Mức cần để bão hòa là VGS − VGS(off) = 3 V. VDS lớn hơn 3 V nên dùng được Shockley."
   ],
   [
    "Thay bằng mô hình tín hiệu nhỏ",
    "Nối mass hai nguồn DC, nối tắt tụ ghép. G nối mass qua RG. S tại mass. D nối mass qua RD song song với nguồn dòng điều khiển gm·vgs hướng từ D về S. gm₀ = 2IDSS/|VGS(off)| = 5 mS và gm = 5 × 0,75 = 3,75 mS."
   ],
   [
    "Tìm độ lợi",
    "Av = −gm RD = −3,75 × 1,5 = −5,625. Với vi = +20 mV, vo = −112,5 mV. Khi vgs tăng, dòng máng tăng và áp rơi trên RD tăng, nên điện thế D giảm."
   ]
  ],
  [
   "Xác định đúng VG = VGS = −1 V.",
   "Kiểm tra VDS ≥ 3 V và nêu Q.",
   "Mạch AC có RG, RD về mass và nguồn gm·vgs.",
   "Tìm gm, Av và giải thích sự đảo pha."
  ],
  26
 ],
 [
  "JFET cầu chia áp và chọn nghiệm",
  20,
  "Buổi 06 · bài 6, tr. 6",
  "JFET kênh N có R1 = 110 MΩ, R2 = 10 MΩ, RD = 1,8 kΩ, RS = 750 Ω. VDD = 18 V, IDSS = 6 mA, VGS(off) = −3 V. Bỏ qua dòng gate. Khi xét AC dải giữa, coi các tụ là ngắn mạch.",
  [
   "Vẽ mạch tương đương DC. Tìm VG và lập phương trình của ID theo mA.",
   "Giải phương trình, loại nghiệm không phù hợp. Tìm VGSQ, IDQ và VDSQ. Kiểm tra vùng hoạt động và vẽ mạch AC."
  ],
  [
   [
    "VGSQ",
    "V",
    -0.83772
   ],
   [
    "IDQ",
    "mA",
    3.11696
   ],
   [
    "VDSQ",
    "V",
    10.05174
   ]
  ],
  [
   [
    "Xét DC",
    "Hở cả ba tụ. Cầu phân áp không bị tải vì IG ≈ 0. VG = 18 × 10/(110 + 10) = 1,5 V. Đặt x = ID tính theo mA. Ta có VS = 0,75x và VGS = 1,5 − 0,75x."
   ],
   [
    "Thế vào Shockley",
    "x = 6[1 − (1,5 − 0,75x)/(−3)]² = 6(1,5 − 0,25x)². Khai triển và chuyển vế thu được 0,375x² − 5,5x + 13,5 = 0."
   ],
   [
    "Chọn nghiệm vật lý",
    "Δ = 5,5² − 4 × 0,375 × 13,5 = 10. Hai nghiệm là (5,5 ± √10)/0,75, tức 3,117 và 11,55. Nghiệm lớn cho VGS ≈ −7,16 V, dưới mức ngắt −3 V. Giữ 3,117 mA và VGS ≈ −0,838 V."
   ],
   [
    "Kiểm tra và đổi sang AC",
    "VDS = 18 − 3,117 × (1,8 + 0,75) ≈ 10,05 V, lớn hơn VGS − VGS(off) ≈ 2,16 V. Sang AC, CS nối tắt RS nên S ở mass. G về mass qua R1 ∥ R2, D về mass qua RD và nguồn dòng gm·vgs."
   ]
  ],
  [
   "DC hở tụ và tìm đúng VG.",
   "Lập đúng phương trình bậc hai theo mA.",
   "Giải thích loại nghiệm lớn bằng miền VGS.",
   "Kiểm tra bão hòa và vẽ đúng AC khi CS nối tắt RS."
  ],
  25
 ],
 [
  "Chứng minh độ lợi và chọn Rf",
  25,
  "Buổi 09 · kiểm tra tr. 22",
  "OpAmp lý tưởng, hồi tiếp âm, đang hoạt động tuyến tính. Bốn yêu cầu (a) không đảo, A = 50, Ri = 1 kΩ. (b) đảo, A = −300, Ri = 10 kΩ. (c) không đảo, A = 8, Ri = 12 kΩ. (d) đảo, A = −75, Ri = 2,2 kΩ.",
  [
   "Từ giả thiết OpAmp lý tưởng, chứng minh hai công thức độ lợi vòng kín. Vẽ lại cách mắc và chỉ rõ dòng qua từng nhánh hồi tiếp.",
   "Tính Rf cho cả bốn trường hợp. Ghi Rf của (d) trong phần trình bày."
  ],
  [
   [
    "Rf (a)",
    "kΩ",
    49
   ],
   [
    "Rf (b)",
    "kΩ",
    3000
   ],
   [
    "Rf (c)",
    "kΩ",
    84
   ]
  ],
  [
   [
    "Xác định điều kiện",
    "Hai dòng vào chân OpAmp bằng 0. Khi hồi tiếp âm giữ mạch tuyến tính, V− ≈ V+. Hai chân cùng thế nhưng không có dây nối trực tiếp giữa chúng."
   ],
   [
    "Không đảo",
    "V+ = Vin. Nhánh từ Vout xuống đất qua Rf rồi Ri cho V− = Vout Ri/(Ri + Rf). Đặt V− = Vin và chia cho Vin, thu A = 1 + Rf/Ri."
   ],
   [
    "Đảo",
    "V+ = 0 nên V− ≈ 0. Dòng từ Vin qua Ri là Vin/Ri. Vì chân (−) không hút dòng, toàn bộ đi tiếp qua Rf. Vin/Ri = (0 − Vout)/Rf, nên A = −Rf/Ri."
   ],
   [
    "Thế số và kiểm tra",
    "Không đảo dùng (A − 1)Ri. (a) 49 × 1 = 49 kΩ và (c) 7 × 12 = 84 kΩ. Đảo dùng |A|Ri. (b) 300 × 10 = 3 000 kΩ = 3 MΩ và (d) 75 × 2,2 = 165 kΩ. Thử lại −165/2,2 = −75."
   ]
  ],
  [
   "Nêu rõ điều kiện dùng V+ ≈ V− và dòng vào bằng 0.",
   "Chứng minh không đảo bằng cầu chia áp.",
   "Chứng minh đảo bằng phương trình nút.",
   "Vẽ đúng hai mạch và tính Rf (d) = 165 kΩ."
  ],
  32
 ],
 [
  "Vẽ xung ra của bộ so sánh",
  15,
  "Buổi 10 · kiểm tra tr. 1, hình sóng sin (b)",
  "Bộ so sánh lý tưởng có đầu (+) nhận 2 sin(2πft) V, đầu (−) giữ +1 V, mức ra ±10 V. Chọn thêm f = 1 kHz để ghi thời gian lên trục. Bỏ qua trễ chuyển mạch.",
  [
   "Tìm điều kiện ngõ ra dương. Xác định hai góc chuyển mức và hai thời điểm tương ứng trong chu kỳ đầu.",
   "Vẽ sóng vào, đường chuẩn và sóng ra trong hai chu kỳ. Tính độ rộng xung dương và phần trăm chu kỳ ở mức cao."
  ],
  [
   [
    "Góc lên",
    "°",
    30
   ],
   [
    "Góc xuống",
    "°",
    150
   ],
   [
    "Độ rộng xung",
    "µs",
    333.3333333333333
   ]
  ],
  [
   [
    "Đọc đúng chân",
    "Không dùng quy tắc hai đầu vào bằng nhau cho bộ so sánh vòng hở. Vout = +10 V nếu 2 sin θ > 1, và −10 V nếu 2 sin θ < 1. Tại t = 0 đầu ra ở mức thấp."
   ],
   [
    "Tìm giao điểm",
    "sin θ = 1/2 tại 30° và 150° trong một chu kỳ. Ở 30° sin đang tăng nên ngõ ra chuyển lên. Tại 150° nó chuyển xuống. Tại đúng điểm bằng nhau ta chỉ đánh dấu thời điểm chuyển."
   ],
   [
    "Đổi sang thời gian",
    "T = 1/f = 1 ms. Thời điểm lên là T × 30/360 ≈ 83,33 µs. Thời điểm xuống là T × 150/360 ≈ 416,67 µs."
   ],
   [
    "Vẽ theo từng khoảng",
    "Độ rộng = 416,67 − 83,33 ≈ 333,33 µs, hệ số lấp đầy = 120/360 ≈ 33,33%. Vẽ +10 V trong khoảng này, −10 V ở phần còn lại, lặp lại sau mỗi 1 ms."
   ]
  ],
  [
   "Chỉ rõ cực tính và mức ra khi t = 0.",
   "Tính thời điểm lên và xuống.",
   "Vẽ đúng sóng sin, đường +1 V và hai mức ±10 V.",
   "Đánh dấu hai chu kỳ và hệ số lấp đầy 1/3."
  ],
  34
 ],
 [
  "Thông thấp Sallen–Key Butterworth",
  15,
  "Buổi 14 · ví dụ tr. 11",
  "Cho RA = RB = 1 kΩ, CA = CB = 0,022 µF và R2 = 1 kΩ. OpAmp lý tưởng. Bảng thiết kế Butterworth bậc hai trong bài giảng cho DF ≈ 1,414. R1 nối ngõ ra tới đầu (−), R2 nối đầu (−) xuống đất.",
  [
   "Xác định tần số đặc trưng và chọn R1 để được đáp ứng Butterworth.",
   "Tìm độ lợi dải thông K. Phác họa đáp ứng biên độ trên trục tần số logarit, ghi mức tại tần số cắt và độ dốc xa điểm cắt."
  ],
  [
   [
    "fc",
    "kHz",
    7.234315595086153
   ],
   [
    "R1",
    "Ω",
    586
   ],
   [
    "K",
    "V/V",
    1.586
   ]
  ],
  [
   [
    "Nhận dạng mạng",
    "Hai tụ cho hai cực lọc. CB nối đầu (+) xuống đất. CA hồi tiếp từ ngõ ra về nút giữa RA và RB. Hai R bằng nhau, hai C bằng nhau. Đổi 0,022 µF = 22 nF."
   ],
   [
    "Tính tần số",
    "f₀ = 1/[2π√(RA RB CA CB)] = 1/(2πRC). RC = 22 µs nên f₀ ≈ 7 234 Hz. Với Butterworth bậc hai, fc = f₀."
   ],
   [
    "Đặt hệ số tắt dần",
    "Với linh kiện bằng nhau, DF = 3 − K = 2 − R1/R2. Do đó R1 = (2 − 1,414) × 1 000 = 586 Ω. Suy ra K = 1 + R1/R2 = 1,586."
   ],
   [
    "Vẽ hình và tự kiểm tra",
    "Dải thông có mức 20 log₁₀(1,586) ≈ 4,01 dB. Tại fc, độ lợi còn K/√2 ≈ 1,12, khoảng 1 dB tuyệt đối. Đó là mức giảm 3 dB so với dải thông. Độ dốc xa fc là −40 dB/decade."
   ]
  ],
  [
   "Phân biệt đúng hai nhánh tụ và đổi nF.",
   "Rút gọn từ công thức tần số chung.",
   "Dùng đúng DF = 3 − K và tỉ số R1/R2.",
   "Hình có mức dải thông, điểm −3 dB tương đối, dốc −40 dB/decade."
  ],
  45
 ],
 [
  "Thông dải đa hồi tiếp",
  20,
  "Buổi 14 · ví dụ tr. 20–21",
  "Bộ lọc thông dải đa hồi tiếp dùng R1 = 68 kΩ, R2 = 180 kΩ, R3 = 2,7 kΩ, C1 = C2 = 0,01 µF. OpAmp lý tưởng. Hãy tính theo đúng vị trí linh kiện trên sơ đồ.",
  [
   "Tính tần số trung tâm f₀, độ lớn độ lợi A₀ tại đỉnh, hệ số chọn lọc Q và băng thông BW.",
   "Kiểm tra BW bằng một công thức độc lập. Nếu tăng riêng R2 lên 4 lần, cho biết f₀, Q và BW thay đổi thế nào."
  ],
  [
   [
    "f₀",
    "Hz",
    736.13463
   ],
   [
    "Q",
    "",
    4.162743
   ],
   [
    "BW",
    "Hz",
    176.83883
   ]
  ],
  [
   [
    "Gom hai điện trở",
    "C = 0,01 µF = 10⁻⁸ F. Rp = R1 ∥ R3 = 68 × 2,7/(68 + 2,7) ≈ 2,5969 kΩ."
   ],
   [
    "Tìm tần số và độ lợi",
    "f₀ = 1/[2πC√(Rp R2)] ≈ 736,13 Hz khi thay điện trở theo Ω. Độ lớn A₀ = R2/(2R1) = 180/136 ≈ 1,324. Ở tâm dải, điện áp ra đảo pha so với ngõ vào."
   ],
   [
    "Tính độ chọn lọc",
    "Q = π f₀ C R2 ≈ π × 736,13 × 10⁻⁸ × 180 000 ≈ 4,163. BW = f₀/Q ≈ 176,84 Hz. Kiểm tra lại bằng 1/(π C R2) cho cùng kết quả."
   ],
   [
    "Xét tỉ lệ",
    "f₀ tỉ lệ nghịch với √R2 nên còn một nửa, xấp xỉ 368,07 Hz. Q tỉ lệ với f₀ R2 nên tăng gấp hai. BW tỉ lệ nghịch R2 nên còn một phần tư, khoảng 44,21 Hz."
   ]
  ],
  [
   "Tính đúng Rp và đổi C sang F.",
   "Nêu A₀ ≈ 1,324 và chỉ rõ đó là độ lớn.",
   "Đối chiếu hai biểu thức của BW.",
   "Chỉ ra cả ba tỉ lệ khi R2 tăng bốn lần."
  ],
  47
 ]
];
