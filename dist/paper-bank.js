// 12 already identifies the legacy comprehensive exam. New exercises start at 13.
papers.push(null,
[
  "Hai diode nối tiếp và điểm giữa",
  15,
  "Buổi 02 · tr. 19–25, 48 | Floyd §1–9",
  "Nguồn 12 V cấp qua R = 2 kΩ rồi qua D1 silicon và D2 germanium xuống mass. Khi dẫn, chúng sụt lần lượt 0,7 V và 0,3 V. Gọi A, B là các nút ngay trước D1 và D2.",
  [
    "Giả sử cả hai dẫn, tính VA, VB và dòng qua R.",
    "Thử đảo chiều D2, bỏ qua dòng ngược. Tìm dòng và điện áp ở A khi đó."
  ],
  [
    [
      "VA",
      "V",
      1
    ],
    [
      "VB",
      "V",
      0.3
    ],
    [
      "I",
      "mA",
      5.5
    ]
  ],
  [
    [
      "Chọn cực tính hai diode",
      "Từ cực dương qua R, cả hai anode đều hướng về nguồn. Thử thay mỗi diode bằng một sụt áp thuận."
    ],
    [
      "Tính điện thế từ mass",
      "Cathode D2 ở 0 V nên VB = 0,3 V. Đi ngược qua D1, VA = 0,3 + 0,7 = 1 V."
    ],
    [
      "Kiểm tra KVL và chiều dòng",
      "R chịu 12 − 1 = 11 V nên I = 11/2 = 5,5 mA. Dòng dương nhất quán với giả thiết."
    ],
    [
      "Xét lại khi đảo D2",
      "D2 khóa và ngắt vòng. I = 0 nên R không sụt áp, VA = 12 V. Không tiếp tục trừ cả hai ngưỡng khi mạch hở."
    ]
  ],
  [
    "Chọn cực tính hai diode",
    "Tính điện thế từ mass",
    "Kiểm tra KVL và chiều dòng",
    "Xét lại khi đảo D2"
  ],
  2,
  "two"
],
[
  "So sánh ba mô hình diode",
  15,
  "Buổi 02 · tr. 19–25, 48 | Floyd §1–9",
  "Nguồn DC 6 V, D silicon nối tiếp RL = 1 kΩ. Mô hình đầy đủ gồm nguồn ngưỡng 0,7 V nối tiếp điện trở thuận 60 Ω. Bỏ qua dòng ngược.",
  [
    "Tính dòng bằng mô hình lý tưởng, thực tế và đầy đủ.",
    "Tính điện áp tải và công suất diode theo mô hình đầy đủ. Giải thích thứ tự ba dòng."
  ],
  [
    [
      "I lý tưởng",
      "mA",
      6
    ],
    [
      "I thực tế",
      "mA",
      5.3
    ],
    [
      "I đầy đủ",
      "mA",
      5
    ]
  ],
  [
    [
      "Xét phân cực thuận",
      "Nguồn 6 V lớn hơn ngưỡng, mạch kín. Với diode lý tưởng thay bằng dây nối, I = 6/1 = 6 mA."
    ],
    [
      "Trừ điện áp ngưỡng",
      "Giữ sụt áp 0,7 V, tải còn 5,3 V. Dòng thực tế theo mô hình này là 5,3 mA."
    ],
    [
      "Cộng đúng điện trở thuận",
      "Tổng trở 1,06 kΩ cho I = 5,3/1,06 = 5 mA. Mỗi hiệu ứng bổ sung đều làm giảm dòng."
    ],
    [
      "Tách công suất linh kiện",
      "UL = 5 mA × 1 kΩ = 5 V. UD = 0,7 + 0,005 × 60 = 1 V nên PD = 5 mW."
    ]
  ],
  [
    "Xét phân cực thuận",
    "Trừ điện áp ngưỡng",
    "Cộng đúng điện trở thuận",
    "Tách công suất linh kiện"
  ],
  2,
  "half"
],
[
  "Chỉnh lưu bán kỳ có biến áp",
  15,
  "Buổi 02 · tr. 27–33 | Floyd §2–1",
  "Biến áp lý tưởng 220 V hiệu dụng, 50 Hz, N1/N2 = 20. Một diode Si 0,7 V và tải 2,2 kΩ nối vào thứ cấp. Không mắc tụ.",
  [
    "Vẽ dạng sóng vào và ra, nêu điều kiện dẫn.",
    "Tính áp hiệu dụng thứ cấp, đỉnh áp và đỉnh dòng tải. Tìm tần số xung."
  ],
  [
    [
      "U2 hiệu dụng",
      "V",
      11
    ],
    [
      "UL đỉnh",
      "V",
      14.85635
    ],
    [
      "IL đỉnh",
      "mA",
      6.7529
    ]
  ],
  [
    [
      "Áp dụng tỉ số vòng dây",
      "U2 = 220/20 = 11 V hiệu dụng. Đây chưa phải biên độ."
    ],
    [
      "Đổi sang đỉnh",
      "Um = 11√2 = 15,556 V. Chỉ khi u2 vượt 0,7 V mới có dòng."
    ],
    [
      "Vẽ phần dương còn lại",
      "uL = max(0, u2 − 0,7 V). Đỉnh còn 14,856 V, bán kỳ âm nằm trên trục 0."
    ],
    [
      "Kiểm tra dòng và chu kỳ",
      "Im = 14,856/2,2 = 6,753 mA. Mỗi chu kỳ có một xung nên tần số vẫn là 50 Hz."
    ]
  ],
  [
    "Áp dụng tỉ số vòng dây",
    "Đổi sang đỉnh",
    "Vẽ phần dương còn lại",
    "Kiểm tra dòng và chu kỳ"
  ],
  3,
  "ac"
],
[
  "Điện áp nghịch ở mạch có điểm giữa",
  15,
  "Buổi 02 · tr. 34–36 | Floyd §2–1, §2–2",
  "Cuộn thứ cấp 24 V hiệu dụng tính từ A đến B với điểm giữa M nối mass. Hai diode Si 0,7 V có cathode nối chung. Tải 1 kΩ, tần số 60 Hz, không tụ.",
  [
    "Chỉ rõ diode dẫn từng nửa chu kỳ. Phác họa uL.",
    "Tính đỉnh trên nửa cuộn, đỉnh tải, PIV mỗi diode. Có thể dùng loại chịu ngược 30 V không?"
  ],
  [
    [
      "Um nửa cuộn",
      "V",
      16.97056
    ],
    [
      "UL đỉnh",
      "V",
      16.27056
    ],
    [
      "PIV",
      "V",
      33.2411
    ]
  ],
  [
    [
      "Chia đôi điện áp trước khi đổi đỉnh",
      "Mỗi nửa cuộn có 12 V hiệu dụng nên Um = 12√2 = 16,971 V."
    ],
    [
      "Xác định đường dẫn",
      "A dương thì D1 dẫn, B dương thì D2 dẫn. Tải luôn nhận dòng cùng chiều với hai xung mỗi chu kỳ, tức 120 Hz."
    ],
    [
      "Trừ một sụt áp",
      "Mỗi đường dẫn chỉ có một diode. Tại đỉnh, cathode chung ở 16,971 − 0,7 = 16,271 V."
    ],
    [
      "Xét diode đang khóa",
      "Anode bên kia ở −16,971 V. PIV = 16,271 − (−16,971) ≈ 33,24 V, vượt 30 V nên phải chọn loại chịu áp cao hơn."
    ]
  ],
  [
    "Chia đôi điện áp trước khi đổi đỉnh",
    "Xác định đường dẫn",
    "Trừ một sụt áp",
    "Xét diode đang khóa"
  ],
  5,
  "center"
],
[
  "Chọn tụ theo giới hạn gợn áp",
  25,
  "Buổi 02 · tr. 37–43 | Floyd §2–3",
  "Cầu bốn diode Si 0,7 V dùng thứ cấp 15 V hiệu dụng, 50 Hz. Tụ song song tải hút gần như không đổi 80 mA. Gợn đỉnh–đỉnh tối đa 0,8 V. Dùng mô hình phóng tuyến tính.",
  [
    "Tìm đỉnh điện áp tụ, tần số nạp và điện dung tối thiểu.",
    "Trong các tụ 470, 1000, 2200 µF hãy chọn tụ nhỏ nhất đạt yêu cầu và dự đoán UDC. Bỏ qua dung sai."
  ],
  [
    [
      "Umax",
      "V",
      19.8132
    ],
    [
      "Cmin",
      "µF",
      1000
    ],
    [
      "UDC",
      "V",
      19.4132
    ]
  ],
  [
    [
      "Đếm diode trên vòng dẫn",
      "Cầu có hai diode dẫn cùng lúc. Umax = 15√2 − 1,4 ≈ 19,813 V."
    ],
    [
      "Đổi đúng khoảng phóng",
      "Hai đỉnh nạp trong 20 ms nên fr = 100 Hz, Δt ≈ 10 ms."
    ],
    [
      "Suy ra điện dung tối thiểu",
      "Từ ΔU ≈ IΔt/C, Cmin = 0,08/(100 × 0,8) = 0,001 F = 1000 µF. Chọn 1000 µF."
    ],
    [
      "Ước lượng mức trung bình",
      "Điện áp biến thiên gần tuyến tính từ 19,813 xuống 19,013 V nên UDC ≈ Umax − ΔU/2 = 19,413 V."
    ]
  ],
  [
    "Đếm diode trên vòng dẫn",
    "Đổi đúng khoảng phóng",
    "Suy ra điện dung tối thiểu",
    "Ước lượng mức trung bình"
  ],
  6,
  "smooth"
],
[
  "Thiết kế điện trở hạn dòng Zener",
  25,
  "Buổi 02 · tr. 44–49 | Floyd §3–1, §3–2",
  "Nguồn thay đổi 12–18 V. Zener 6 V cần IZ từ 5 đến 60 mA. Tải hút 10–25 mA độc lập với nguồn. Điện trở RS có các giá trị 150, 180, 220 Ω.",
  [
    "Lập hai bất đẳng thức để mạch ổn áp ở mọi tổ hợp nguồn và tải.",
    "Chọn RS. Kiểm tra công suất lớn nhất trên RS và Zener."
  ],
  [
    [
      "RS nhỏ nhất",
      "Ω",
      171.42857
    ],
    [
      "RS lớn nhất",
      "Ω",
      200
    ],
    [
      "PR max",
      "W",
      0.8
    ]
  ],
  [
    [
      "Lập cân bằng dòng",
      "Khi ổn áp, IZ = (Vi − 6)/RS − IL. IZ tăng theo Vi và giảm theo IL."
    ],
    [
      "Ràng buộc chống mất ổn áp",
      "Ở 12 V và 25 mA phải có 6/RS ≥ 0,030 A. Suy ra RS ≤ 200 Ω."
    ],
    [
      "Ràng buộc chống quá dòng",
      "Ở 18 V và 10 mA cần 12/RS ≤ 0,070 A, tức RS ≥ 171,43 Ω. Chỉ 180 Ω phù hợp."
    ],
    [
      "Kiểm tra hai công suất",
      "PR max = 12²/180 = 0,8 W. IZ max = 66,67 − 10 = 56,67 mA nên PZ max = 6 × 0,05667 = 0,34 W. Chọn định mức có dự phòng."
    ]
  ],
  [
    "Lập cân bằng dòng",
    "Ràng buộc chống mất ổn áp",
    "Ràng buộc chống quá dòng",
    "Kiểm tra hai công suất"
  ],
  7,
  "z"
],
[
  "Tìm điểm gãy khi tải quá nặng",
  25,
  "Buổi 02 · tr. 44–49 | Floyd §3–1, §3–2",
  "Ổn áp dùng Vi = 15 V, RS = 300 Ω, Zener 9 V. Mô hình lý tưởng cần IZ ≥ 0, bỏ qua dòng rò. Thử RL = 300 Ω rồi 900 Ω.",
  [
    "Kiểm tra giả thiết ổn áp với từng tải và tính điện áp thực tế.",
    "Tìm tải biên RL và công suất Zener ở tải 900 Ω. Phác họa VO theo RL."
  ],
  [
    [
      "VO tại 300 Ω",
      "V",
      7.5
    ],
    [
      "RL biên",
      "Ω",
      450
    ],
    [
      "PZ tại 900 Ω",
      "mW",
      90
    ]
  ],
  [
    [
      "Tính dòng tối đa cho tải",
      "Nếu đủ 9 V thì IS = (15 − 9)/300 = 20 mA. Tải 300 Ω đòi 30 mA, cho IZ âm nên giả thiết sai."
    ],
    [
      "Thay Zener khóa bằng hở mạch",
      "Mạch thành cầu chia áp. VO = 15 × 300/(300 + 300) = 7,5 V dưới ngưỡng 9 V."
    ],
    [
      "Đặt IZ bằng không",
      "Tại biên RL = 9/0,020 = 450 Ω. Trước biên VO tăng theo 15RL/(300 + RL), từ biên trở đi VO = 9 V."
    ],
    [
      "Xét tải nhẹ",
      "Với 900 Ω, IL = 10 mA. Phần 10 mA còn lại qua Zener, PZ = 9 × 10 = 90 mW."
    ]
  ],
  [
    "Tính dòng tối đa cho tải",
    "Thay Zener khóa bằng hở mạch",
    "Đặt IZ bằng không",
    "Xét tải nhẹ"
  ],
  7,
  "z"
],
[
  "Suy ngược điện áp thứ cấp",
  25,
  "Buổi 02 · tr. 37–43 | Floyd §2–3",
  "Sau cầu Si và tụ 1500 µF đo được UDC = 12 V trên tải 100 Ω. Nguồn 50 Hz. Mỗi diode dẫn sụt 0,7 V. Dùng xấp xỉ gợn tam giác nhỏ và tụ nạp đến đỉnh.",
  [
    "Suy ra dòng tải trung bình, gợn đỉnh–đỉnh và điện áp hiệu dụng thứ cấp.",
    "Giữ nguồn, thay tải bằng 200 Ω. Giải đồng thời phương trình gợn và điện áp trung bình mới."
  ],
  [
    [
      "ΔU ban đầu",
      "V",
      0.8
    ],
    [
      "U2 hiệu dụng",
      "V",
      9.75807
    ],
    [
      "UDC mới",
      "V",
      12.19672
    ]
  ],
  [
    [
      "Từ số đo ra dòng",
      "IL = 12/100 = 0,12 A. Cầu chỉnh lưu cho fr = 2 × 50 = 100 Hz."
    ],
    [
      "Tái dựng đỉnh tụ",
      "ΔU = 0,12/(100 × 0,0015) = 0,8 V. Đỉnh tụ = 12 + 0,8/2 = 12,4 V."
    ],
    [
      "Cộng lại sụt áp cầu",
      "Đỉnh thứ cấp = 12,4 + 1,4 = 13,8 V. Chia √2 được 9,758 V hiệu dụng."
    ],
    [
      "Giải lại khi tải đổi",
      "Gọi U là mức DC mới. ΔU mới = U/(200 × 100 × 0,0015) = U/30. Do đó U = 12,4 − U/60, tức U ≈ 12,197 V."
    ]
  ],
  [
    "Từ số đo ra dòng",
    "Tái dựng đỉnh tụ",
    "Cộng lại sụt áp cầu",
    "Giải lại khi tải đổi"
  ],
  6,
  "smooth"
],
[
  "Suy ra β từ hai phép đo",
  15,
  "Buổi 03 · tr. 13–16, 20 | Floyd §4–2, §4–3",
  "NPN có E nối mass, VCC = 12 V, RC = 2 kΩ, VBB = 2,7 V, RB = 100 kΩ. Đo được VC = 7 V và VBE = 0,7 V.",
  [
    "Từ hai vòng mạch, xác định IB và IC.",
    "Suy ra IE, β, α và kiểm tra phân cực hai tiếp giáp."
  ],
  [
    [
      "IB",
      "µA",
      20
    ],
    [
      "IC",
      "mA",
      2.5
    ],
    [
      "β",
      "lần",
      125
    ]
  ],
  [
    [
      "Viết vòng base",
      "Điện trở RB chịu 2,7 − 0,7 = 2 V nên IB = 2/100 kΩ = 20 µA."
    ],
    [
      "Đọc sụt áp collector",
      "RC chịu 12 − 7 = 5 V nên IC = 5/2 = 2,5 mA."
    ],
    [
      "Quy đổi cùng đơn vị",
      "IE = 2,5 + 0,02 = 2,52 mA. β = 2,5/0,02 = 125 và α = 2,5/2,52 ≈ 0,9921."
    ],
    [
      "Kiểm tra tiếp giáp",
      "B cao hơn E 0,7 V nên BE thuận. C ở 7 V cao hơn B nên BC nghịch, phù hợp vùng tích cực."
    ]
  ],
  [
    "Viết vòng base",
    "Đọc sụt áp collector",
    "Quy đổi cùng đơn vị",
    "Kiểm tra tiếp giáp"
  ],
  9,
  "npn"
],
[
  "Đặt điểm Q bằng nguồn base",
  15,
  "Buổi 03 · tr. 32–35, 58–62 | Floyd §4–3, §5–3",
  "VCC = 15 V, VBB = 3,7 V, RC = 3 kΩ, RB = 150 kΩ, β = 100, VBE = 0,7 V. Bỏ qua dòng rò.",
  [
    "Tìm điểm Q. Vẽ đường tải qua hai giao điểm lý tưởng.",
    "Giữ RB, tính VBB để đưa VCE về 7,5 V."
  ],
  [
    [
      "IB",
      "µA",
      20
    ],
    [
      "VCE ban đầu",
      "V",
      9
    ],
    [
      "VBB mới",
      "V",
      4.45
    ]
  ],
  [
    [
      "Tìm kích thích ban đầu",
      "IB = (3,7 − 0,7)/150 kΩ = 20 µA. IC = 100 × 20 µA = 2 mA."
    ],
    [
      "Xác định điểm Q",
      "VCE = 15 − 2 × 3 = 9 V. C cao hơn B, điểm Q nằm trong vùng tích cực."
    ],
    [
      "Lập đường tải",
      "IC = (15 − VCE)/3 theo mA. Đánh dấu hai điểm (15 V, 0) và (0, 5 mA) rồi nối lại."
    ],
    [
      "Tính ngược nguồn base",
      "Muốn VCE = 7,5 V phải có IC = 2,5 mA và IB = 25 µA. VBB = 0,7 + 0,025 × 150 = 4,45 V."
    ]
  ],
  [
    "Tìm kích thích ban đầu",
    "Xác định điểm Q",
    "Lập đường tải",
    "Tính ngược nguồn base"
  ],
  14,
  "npn"
],
[
  "Phân biệt tích cực và bão hòa",
  15,
  "Buổi 03 · tr. 32–39, 57–62 | Floyd §4–3, §4–5",
  "Giả thiết gần đúng VBE = 0,7 V, VCEsat = 0,2 V, β = 80. VCC = 10 V, RC = 2 kΩ và RB = 40 kΩ. VBB đổi từ 1,5 V lên 5 V.",
  [
    "Tính dòng và điện áp collector ở hai mức vào.",
    "Xác định mức VBB bắt đầu chạm giới hạn dòng theo mô hình này."
  ],
  [
    [
      "VC thấp kích",
      "V",
      6.8
    ],
    [
      "IC khi 5 V",
      "mA",
      4.9
    ],
    [
      "VBB biên",
      "V",
      3.15
    ]
  ],
  [
    [
      "Tìm trần dòng qua RC",
      "Khi bão hòa IC bị giới hạn ở (10 − 0,2)/2 = 4,9 mA."
    ],
    [
      "Xét mức vào nhỏ",
      "IB = 0,8/40 = 0,02 mA. IC = 1,6 mA dưới trần, VC = 10 − 1,6 × 2 = 6,8 V."
    ],
    [
      "Xét mức vào lớn",
      "IB = 4,3/40 = 0,1075 mA. βIB = 8,6 mA vượt trần. Lấy IC = 4,9 mA và VC = 0,2 V."
    ],
    [
      "Giải điều kiện biên",
      "IB biên = 4,9/80 = 0,06125 mA. VBB = 0,7 + 40 × 0,06125 = 3,15 V theo mô hình hai đoạn."
    ]
  ],
  [
    "Tìm trần dòng qua RC",
    "Xét mức vào nhỏ",
    "Xét mức vào lớn",
    "Giải điều kiện biên"
  ],
  11,
  "npn"
],
[
  "Điện trở emitter làm thay đổi Q",
  15,
  "Buổi 03 · tr. 63–65 | Floyd §5–3",
  "Nguồn VCC = 12 V, VBB = 3,7 V. RB = 49 kΩ, RC = 2 kΩ, RE = 1 kΩ, β = 99 và VBE = 0,7 V.",
  [
    "Viết KVL vòng base khi có RE. Tính ba dòng chân.",
    "Tìm VE, VC, VCE. Vì sao bỏ qua RE có thể làm nhận định sai vùng hoạt động?"
  ],
  [
    [
      "IB",
      "µA",
      20.13423
    ],
    [
      "VE",
      "V",
      2.013423
    ],
    [
      "VCE",
      "V",
      6
    ]
  ],
  [
    [
      "Quy dòng emitter về base",
      "IE = 100IB nên 3,7 = IB × 49 kΩ + 0,7 + 100IB × 1 kΩ."
    ],
    [
      "Giải hệ dòng",
      "IB = 3/149 kΩ = 20,134 µA. IC = 1,9933 mA và IE = 2,0134 mA."
    ],
    [
      "Tìm điện thế hai cực",
      "VE = 2,0134 V. VC = 12 − 1,9933 × 2 = 8,0134 V nên VCE = 6 V."
    ],
    [
      "Giải thích hồi tiếp",
      "Nếu IE tăng, VE tăng làm giảm điện áp kích hữu hiệu. Bỏ RE trong vòng base cho IB ≈ 61,2 µA, khiến dự báo dòng quá lớn."
    ]
  ],
  [
    "Quy dòng emitter về base",
    "Giải hệ dòng",
    "Tìm điện thế hai cực",
    "Giải thích hồi tiếp"
  ],
  15,
  "re"
],
[
  "Biên độ trước khi xén đỉnh",
  25,
  "Buổi 03 · tr. 27–31, 40–53 | Floyd §5–1",
  "VCC = 12 V, RC = 2 kΩ, β = 100. E nối mass. VBB qua RB tạo iB = 20 + Î sin(ωt) theo µA. Dùng giới hạn 0 và ICsat ứng với VCEsat = 0,2 V.",
  [
    "Vẽ đường tải, đánh dấu Q và xác định Î tối đa trước khi chạm biên.",
    "Muốn Î = 25 µA, hãy chọn dòng tĩnh base mới để hai biên đối xứng. Tính biên độ áp ra khi ấy."
  ],
  [
    [
      "VCQ cũ",
      "V",
      8
    ],
    [
      "Î giới hạn",
      "µA",
      20
    ],
    [
      "IBQ mới",
      "µA",
      29.5
    ]
  ],
  [
    [
      "Đặt hai biên đường tải",
      "IC = (12 − VCE)/2 mA. Điểm ngắt ở 12 V, điểm bão hòa ở 0,2 V và 5,9 mA."
    ],
    [
      "Tìm khoảng dự trữ",
      "ICQ = 2 mA nên VCQ = 8 V. Khoảng đến ngắt là 2 mA và đến bão hòa là 3,9 mA."
    ],
    [
      "Dùng biên gần hơn",
      "Cho phép 2 mA đỉnh ở collector, tương ứng 20 µA đỉnh ở base. Kích 25 µA sẽ chạm ngắt."
    ],
    [
      "Đặt lại tâm đoạn tuyến tính",
      "ICQ mới = 5,9/2 = 2,95 mA, IBQ = 29,5 µA. VCQ = 6,1 V. Biên độ ra = 100 × 25 µA × 2 kΩ = 5 V, đảo pha."
    ]
  ],
  [
    "Đặt hai biên đường tải",
    "Tìm khoảng dự trữ",
    "Dùng biên gần hơn",
    "Đặt lại tâm đoạn tuyến tính"
  ],
  12,
  "npn"
],
[
  "Chọn RB cho công tắc xung",
  25,
  "Buổi 03 · tr. 76–79 | Floyd §4–5",
  "NPN điều khiển bằng xung VBB từ 0 đến 3,3 V với mức cao 40% chu kỳ. VCC = 9 V, RC = 440 Ω. Dùng VCEsat = 0,2 V và VBEsat = 0,8 V. Yêu cầu β cưỡng bức không quá 10.",
  [
    "Chọn RB lớn nhất trong 1 kΩ, 1,2 kΩ, 1,5 kΩ. Kiểm tra β cưỡng bức thực.",
    "Vẽ VC và tính điện áp trung bình. Tính công suất trung bình trên RC."
  ],
  [
    [
      "IC bật",
      "mA",
      20
    ],
    [
      "RB chọn",
      "kΩ",
      1.2
    ],
    [
      "VC trung bình",
      "V",
      5.48
    ]
  ],
  [
    [
      "Tính dòng đóng",
      "Khi bật IC = (9 − 0,2)/440 = 20 mA. Muốn IC/IB ≤ 10 phải có IB ≥ 2 mA."
    ],
    [
      "Chọn trong dãy cho sẵn",
      "RB ≤ (3,3 − 0,8)/0,002 = 1250 Ω. Chọn 1,2 kΩ cho IB = 2,083 mA, β cưỡng bức = 9,6."
    ],
    [
      "Tính theo tỉ lệ thời gian",
      "VC ở 0,2 V trong 40% và 9 V trong 60% chu kỳ. Trung bình = 0,4 × 0,2 + 0,6 × 9 = 5,48 V."
    ],
    [
      "Tính công suất theo từng trạng thái",
      "RC chỉ tỏa nhiệt khi bật, PR trung bình = 0,4 × 0,02² × 440 = 70,4 mW. Không bình phương dòng trung bình."
    ]
  ],
  [
    "Tính dòng đóng",
    "Chọn trong dãy cho sẵn",
    "Tính theo tỉ lệ thời gian",
    "Tính công suất theo từng trạng thái"
  ],
  13,
  "npn"
],
[
  "Sai số của cầu phân áp không tải",
  25,
  "Buổi 03 · tr. 66–68, 71–74 | Floyd §5–2",
  "VCC = 15 V. R1 = 60 kΩ nối lên nguồn, R2 = 15 kΩ xuống mass, RC = 2 kΩ, RE = 1 kΩ, β = 59 và VBE = 0,7 V.",
  [
    "Rút gọn Thévenin, tính chính xác VB, IE và VCE.",
    "Nếu coi dòng base bằng 0 trong cầu chia áp, sai số tương đối của IE so với kết quả trên là bao nhiêu?"
  ],
  [
    [
      "VB",
      "V",
      2.616667
    ],
    [
      "IE",
      "mA",
      1.916667
    ],
    [
      "Sai số",
      "%",
      20
    ]
  ],
  [
    [
      "Rút gọn cầu chia",
      "VTH = 15 × 15/75 = 3 V, RTH = 60 ∥ 15 = 12 kΩ."
    ],
    [
      "Giải mạch có tải base",
      "IB = (3 − 0,7)/(12 + 60 × 1) = 0,031944 mA. IE = 60IB = 1,9167 mA."
    ],
    [
      "Kiểm tra điểm tĩnh",
      "VB = 1,9167 + 0,7 = 2,6167 V. IC = 1,8847 mA nên VCE = 15 − 2 × 1,8847 − 1,9167 = 9,314 V."
    ],
    [
      "Định lượng sai số",
      "Nếu VB ≈ 3 V thì IE ≈ 2,3 mA. Lấy (2,3 − 1,9167)/1,9167 × 100% ≈ 20%. Cầu chia chịu tải đáng kể."
    ]
  ],
  [
    "Rút gọn cầu chia",
    "Giải mạch có tải base",
    "Kiểm tra điểm tĩnh",
    "Định lượng sai số"
  ],
  16,
  "divider"
],
[
  "Hồi tiếp từ collector về base",
  25,
  "Buổi 03 · tr. 69–70 | Floyd §5–3",
  "E nối mass. VCC = 12 V, RC = 2 kΩ. RB = 250 kΩ đi từ C về B. VBE = 0,7 V và β ban đầu bằng 99.",
  [
    "Chứng minh vì sao dòng qua RC bằng IE rồi xác định Q.",
    "Khi β tăng lên 199, tính lại IC và giải thích vì sao IC không tăng gấp đôi."
  ],
  [
    [
      "IB cũ",
      "µA",
      25.11111
    ],
    [
      "VCE cũ",
      "V",
      6.97778
    ],
    [
      "IC mới",
      "mA",
      3.45954
    ]
  ],
  [
    [
      "Viết KCL tại C",
      "Dòng qua RC tách thành IC và IB nên IRC = (β + 1)IB = IE."
    ],
    [
      "Lập vòng hồi tiếp",
      "VCC = IRC RC + IB RB + VBE. Do đó IB = 11,3/(250 + 100 × 2) = 0,025111 mA."
    ],
    [
      "Kiểm tra Q cũ",
      "IC = 99IB = 2,486 mA và VCE = 12 − 2 × 100 × 0,025111 ≈ 6,978 V."
    ],
    [
      "Thay β và giải thích",
      "IB mới = 11,3/650 = 0,017385 mA, IC mới = 3,460 mA. Khi IC tăng, VC hạ và dòng kích qua RB giảm, kìm mức tăng IC."
    ]
  ],
  [
    "Viết KCL tại C",
    "Lập vòng hồi tiếp",
    "Kiểm tra Q cũ",
    "Thay β và giải thích"
  ],
  17,
  "feedback"
],
[
  "Từ dòng tĩnh đến mô hình AC",
  15,
  "Buổi 03 · tr. 75, 81–87 · Buổi 04 · tr. 3–5 | Floyd §6–1, §6–2",
  "Tầng CE làm việc tuyến tính với IE = 1,25 mA, βac = 120, RC = 2 kΩ, RL = 2 kΩ. Các tụ coi như ngắn mạch ở dải giữa, bỏ qua ro. Dùng 25 mV cho điện áp nhiệt.",
  [
    "Vẽ mạch AC và tính r′e, Rin(base).",
    "Tính độ lợi từ base đến tải và điện áp ra khi vb = 4 mV đỉnh."
  ],
  [
    [
      "r′e",
      "Ω",
      20
    ],
    [
      "Rin(base)",
      "kΩ",
      2.4
    ],
    [
      "Av",
      "lần",
      -50
    ]
  ],
  [
    [
      "Đổi sang tín hiệu nhỏ",
      "Đưa nguồn DC về mass AC. Tụ emitter nối tắt RE, tụ ra đưa RL song song RC."
    ],
    [
      "Tính điện trở động",
      "r′e = 25 mV/1,25 mA = 20 Ω. Dùng chính dòng tĩnh IE."
    ],
    [
      "Quy đổi về base",
      "Rin(base) ≈ βac r′e = 120 × 20 = 2400 Ω, chưa tính cầu phân áp."
    ],
    [
      "Tính độ lợi có dấu",
      "Rc = 2 ∥ 2 = 1 kΩ. Av ≈ −1000/20 = −50. Tại đỉnh dương 4 mV, vo = −200 mV."
    ]
  ],
  [
    "Đổi sang tín hiệu nhỏ",
    "Tính điện trở động",
    "Quy đổi về base",
    "Tính độ lợi có dấu"
  ],
  18,
  "ce"
],
[
  "Ảnh hưởng của tải đầu ra",
  15,
  "Buổi 03 · tr. 88–96 · Buổi 04 · tr. 5–9 | Floyd §6–3",
  "CE có IE = 1 mA, RC = 3 kΩ và RE được tụ nối tắt ở AC. Dùng r′e = 25 mV/IE, bỏ qua ro. Tải RL = 6 kΩ tháo lắp qua tụ ghép.",
  [
    "Tìm Av từ base khi hở tải rồi khi có tải. Giải thích vì sao IE không đổi.",
    "Tính tỉ lệ phần trăm độ lớn Av bị giảm và vo khi vb = 5 mV, có tải."
  ],
  [
    [
      "Av hở",
      "lần",
      -120
    ],
    [
      "Av có tải",
      "lần",
      -80
    ],
    [
      "Mức giảm",
      "%",
      33.3333
    ]
  ],
  [
    [
      "Tách riêng DC",
      "Tụ ghép hở với DC nên thay RL không làm đổi IE. Suy ra r′e = 25 Ω."
    ],
    [
      "Xét khi tháo RL",
      "Nguồn là mass AC nên collector nhìn thấy RC. Av0 = −3000/25 = −120."
    ],
    [
      "Ghép lại tải",
      "Rc = 3 × 6/(3 + 6) = 2 kΩ. Av = −2000/25 = −80, vo = −400 mV."
    ],
    [
      "So với mức ban đầu",
      "Độ lợi giảm (120 − 80)/120 = 1/3, tức 33,33%. Tầng vẫn đảo pha."
    ]
  ],
  [
    "Tách riêng DC",
    "Xét khi tháo RL",
    "Ghép lại tải",
    "So với mức ban đầu"
  ],
  19,
  "ce"
],
[
  "Chia áp tại ngõ vào CE",
  15,
  "Buổi 03 · tr. 83, 91–96 · Buổi 04 · tr. 5–8, 14 | Floyd §6–3",
  "CE ở dải giữa có IE = 1 mA, βac = 120 và R1 ∥ R2 = 6 kΩ. RC = RL = 2 kΩ, RE được bypass. Nguồn vs = 9 mV qua Rs = 1 kΩ. Lấy r′e = 25 mV/IE, bỏ qua ro.",
  [
    "Tính Rin(base) và Rin toàn tầng.",
    "Tìm vb, vo và độ lợi tính từ nguồn."
  ],
  [
    [
      "Rin",
      "kΩ",
      2
    ],
    [
      "vb",
      "mV",
      6
    ],
    [
      "vo",
      "mV",
      -240
    ]
  ],
  [
    [
      "Tính điện trở nhìn từ B",
      "r′e = 25 Ω, Rin(base) ≈ 120 × 25 = 3000 Ω."
    ],
    [
      "Ghép với cầu phân áp",
      "Rin = 3 ∥ 6 = 2 kΩ. Hai đầu nguồn DC cùng là mass trong sơ đồ AC."
    ],
    [
      "Dùng bộ chia nguồn",
      "vb = 9 × 2/(1 + 2) = 6 mV. Có 3 mV rơi trên Rs."
    ],
    [
      "Tính độ lợi toàn tuyến",
      "Av = −(2000 ∥ 2000)/25 = −40. vo = −240 mV, vo/vs = −26,67."
    ]
  ],
  [
    "Tính điện trở nhìn từ B",
    "Ghép với cầu phân áp",
    "Dùng bộ chia nguồn",
    "Tính độ lợi toàn tuyến"
  ],
  20,
  "ce"
],
[
  "Tầng đệm kéo tải thấp",
  15,
  "Buổi 04 · tr. 10–12, 15 | Floyd §6–4",
  "CC có IE = 1 mA, βac = 100, RE = 1 kΩ, RL = 1 kΩ ghép qua tụ. R1 ∥ R2 = 10,5 kΩ. Lấy r′e = 25 mV/IE. vb = 105 mV đỉnh, tụ ghép xem như ngắn mạch AC.",
  [
    "Tính điện trở emitter tương đương, Av và biên độ ra.",
    "Tìm Rin(base), Rin và giải thích tác dụng tầng đệm."
  ],
  [
    [
      "Av",
      "lần",
      0.952381
    ],
    [
      "vo đỉnh",
      "mV",
      100
    ],
    [
      "Rin",
      "kΩ",
      8.75
    ]
  ],
  [
    [
      "Chọn cực chung",
      "C nối nguồn nên ở mass AC. Tín hiệu lấy ở E. Re = 1 ∥ 1 = 0,5 kΩ."
    ],
    [
      "Tìm độ lợi dương",
      "r′e = 25 Ω, Av ≈ 500/(500 + 25) = 0,95238. Điện áp ra cùng pha."
    ],
    [
      "Tìm biên độ trên tải",
      "vo = 105 × 0,95238 = 100 mV. Dòng qua tải đạt 100 µA đỉnh."
    ],
    [
      "Đánh giá tác dụng đệm",
      "Rin(base) ≈ 100 × 525 = 52,5 kΩ. Rin = 52,5 ∥ 10,5 = 8,75 kΩ, lớn hơn nhiều so với tải 1 kΩ."
    ]
  ],
  [
    "Chọn cực chung",
    "Tìm độ lợi dương",
    "Tìm biên độ trên tải",
    "Đánh giá tác dụng đệm"
  ],
  21,
  "cc"
],
[
  "Chọn phần RE không nối tắt",
  25,
  "Buổi 03 · tr. 88–96 · Buổi 04 · tr. 5–9 | Floyd §6–3",
  "Tầng CE có IE = 1 mA, RC = 3 kΩ, RL = 6 kΩ, βac = 100. RE tổng 1 kΩ tách thành Ru và Rb. Chỉ Rb được tụ nối tắt ở dải giữa. Lấy r′e = 25 mV/IE.",
  [
    "Chọn Ru và Rb để Av từ base bằng −16. Vẽ lại mạch AC.",
    "Tính Rin(base). Nếu tụ bypass hỏng hở, độ lợi còn bao nhiêu?"
  ],
  [
    [
      "Ru",
      "Ω",
      100
    ],
    [
      "Rb",
      "Ω",
      900
    ],
    [
      "Rin(base)",
      "kΩ",
      12.5
    ]
  ],
  [
    [
      "Tính tải collector",
      "Rc = 3 ∥ 6 = 2 kΩ. r′e = 25 Ω, ở AC chỉ Ru còn nối tiếp r′e."
    ],
    [
      "Giải điều kiện độ lợi",
      "16 = 2000/(25 + Ru) nên Ru = 125 − 25 = 100 Ω."
    ],
    [
      "Bảo toàn phân cực DC",
      "Rb = 1000 − 100 = 900 Ω. Rin(base) ≈ 100 × (25 + 100) = 12,5 kΩ."
    ],
    [
      "Xét lỗi tụ hở",
      "Cả 1000 Ω trở lại đường AC nên Av ≈ −2000/1025 = −1,951. Dòng tĩnh vẫn giữ nguyên."
    ]
  ],
  [
    "Tính tải collector",
    "Giải điều kiện độ lợi",
    "Bảo toàn phân cực DC",
    "Xét lỗi tụ hở"
  ],
  19,
  "split"
],
[
  "Ba độ lợi dưới tải thực",
  25,
  "Buổi 03 · tr. 83, 91–96 · Buổi 04 · tr. 5–8, 14 | Floyd §6–3",
  "IE = 2 mA, βac = 160, R1 ∥ R2 = 2 kΩ, RC = 2 kΩ, RL = 2 kΩ. RE nối tắt ở AC. Đặt vb = 3 mV hiệu dụng. Bỏ qua ro, dùng r′e = 25 mV/IE.",
  [
    "Tính Rin và độ lợi áp có dấu. Tìm dòng vào toàn tầng và dòng tải theo trị hiệu dụng.",
    "Suy ra độ lớn Ai và Ap trên RL, kiểm tra bằng công suất trực tiếp."
  ],
  [
    [
      "Av",
      "lần",
      -80
    ],
    [
      "Độ lớn Ai",
      "lần",
      40
    ],
    [
      "Ap",
      "lần",
      3200
    ]
  ],
  [
    [
      "Lập mạch vào",
      "r′e = 12,5 Ω, Rin(base) ≈ 160 × 12,5 = 2 kΩ. Rin = 2 ∥ 2 = 1 kΩ."
    ],
    [
      "Tính điện áp tải",
      "Rc = 1 kΩ nên Av = −1000/12,5 = −80. Điện áp hiệu dụng là 240 mV, đảo pha."
    ],
    [
      "Tính hai dòng đúng cổng",
      "Ii = 3 mV/1 kΩ = 3 µA. IL = 240 mV/2 kΩ = 120 µA. Độ lớn Ai = 40."
    ],
    [
      "Đối chiếu công suất",
      "Ap = 80 × 40 = 3200. Kiểm tra PL = 28,8 µW và Pi = 9 nW, cùng cho tỉ số 3200."
    ]
  ],
  [
    "Lập mạch vào",
    "Tính điện áp tải",
    "Tính hai dòng đúng cổng",
    "Đối chiếu công suất"
  ],
  20,
  "ce"
],
[
  "Giải liên tiếp DC và AC",
  25,
  "Buổi 03 · tr. 75, 81–87 · Buổi 04 · tr. 3–5 | Floyd §6–1, §6–2",
  "VCC = 12 V, R1 = 30 kΩ, R2 = 10 kΩ, RC = 2 kΩ, RE = 1 kΩ, RL = 2 kΩ. βDC = 99, βac = 120, VBE = 0,7 V. Dùng tụ lý tưởng ở dải giữa, r′e = 25 mV/IE.",
  [
    "Rút gọn cầu phân áp, tính IE và VCE để kiểm tra Q.",
    "Từ Q tìm r′e, Av từ base và điện áp ra ứng với vb = 5 mV."
  ],
  [
    [
      "IE",
      "mA",
      2.139535
    ],
    [
      "VCE",
      "V",
      5.624186046511628
    ],
    [
      "Av",
      "lần",
      -85.5814
    ]
  ],
  [
    [
      "Tách tải khi phân tích DC",
      "Các tụ hở nên RL không ảnh hưởng Q. VTH = 12 × 10/40 = 3 V, RTH = 7,5 kΩ."
    ],
    [
      "Tính dòng có tải cầu phân áp",
      "IB = 2,3/(7,5 + 100) = 0,021395 mA. IE = 2,1395 mA, IC = 2,1181 mA."
    ],
    [
      "Kiểm tra tuyến tính",
      "VCE = 12 − 2 × 2,1181 − 2,1395 ≈ 5,624 V. VC lớn hơn VB, transistor ở vùng tích cực."
    ],
    [
      "Thay mô hình AC",
      "r′e ≈ 25/2,1395 = 11,685 Ω. Rc = 1 kΩ nên Av = −85,58 và vo ≈ −427,9 mV."
    ]
  ],
  [
    "Tách tải khi phân tích DC",
    "Tính dòng có tải cầu phân áp",
    "Kiểm tra tuyến tính",
    "Thay mô hình AC"
  ],
  18,
  "ce"
],
[
  "Nguồn yếu có cần tầng đệm?",
  25,
  "Buổi 04 · tr. 10–12, 15 | Floyd §6–4",
  "Nguồn vs = 100 mV đỉnh, Rs = 5 kΩ. Tầng CC có IE = 1 mA, βac = 100, RE = RL = 2 kΩ, R1 ∥ R2 = 10 kΩ. Lấy r′e = 25 mV/IE. Xét dải giữa.",
  [
    "So sánh điện áp trên tải khi nối trực tiếp và khi ghép qua CC. Tính cả suy hao do Rs.",
    "Tìm tỉ số cải thiện công suất trên cùng RL. Bỏ qua méo."
  ],
  [
    [
      "Trực tiếp",
      "mV",
      28.57143
    ],
    [
      "Qua CC",
      "mV",
      62.99213
    ],
    [
      "Tỉ số công suất",
      "lần",
      4.860809722066637
    ]
  ],
  [
    [
      "Xét nối trực tiếp",
      "Tải chỉ nhận 100 × 2/(5 + 2) = 28,571 mV đỉnh."
    ],
    [
      "Tính trở vào của đệm",
      "Re = 2 ∥ 2 = 1 kΩ. r′e = 25 Ω. Rin(base) ≈ 102,5 kΩ nên Rin ≈ 102,5 ∥ 10 = 9,111 kΩ."
    ],
    [
      "Ghép hai tỉ số điện áp",
      "vb = 100 × 9,111/(5 + 9,111) = 64,57 mV. Nhân Av = 1000/1025 thu được 62,99 mV."
    ],
    [
      "So sánh trên cùng tải",
      "Với dạng sin, P = Vđỉnh²/(2RL). Tỉ số = (62,99/28,571)² ≈ 4,86 lần dù Av của CC nhỏ hơn 1."
    ]
  ],
  [
    "Xét nối trực tiếp",
    "Tính trở vào của đệm",
    "Ghép hai tỉ số điện áp",
    "So sánh trên cùng tải"
  ],
  21,
  "cc"
],
[
  "Độ dẫn truyền từ điểm phân cực",
  15,
  "Buổi 05 · tr. 17–22 | Buổi 06 · tr. 1 | Floyd §7–2",
  "JFET kênh n, S nối mass, IDSS = 1,65 mA, VGS(off) = −2 V. Chọn nguồn cổng thỏa VGS + 2 V = 0,63 V. VDD = 12 V, RD = 2 kΩ và IG ≈ 0.",
  [
    "Tính VGS và dòng máng theo Shockley.",
    "Tìm gm và kiểm tra vùng làm việc qua VDS."
  ],
  [
    [
      "VGS",
      "V",
      -1.37
    ],
    [
      "ID",
      "mA",
      0.16372125
    ],
    [
      "gm",
      "mS",
      0.51975
    ]
  ],
  [
    [
      "Chọn đúng dấu điện áp ngắt",
      "VGS = 0,63 − 2 = −1,37 V, nằm trong khoảng từ −2 tới 0 V."
    ],
    [
      "Tìm hệ số Shockley",
      "a = 1 − (−1,37)/(−2) = 0,315. ID = 1,65a² ≈ 0,16372 mA."
    ],
    [
      "Tính đạo hàm tại Q",
      "gm0 = 2IDSS/2 = 1,65 mS. gm = gm0 × a = 0,51975 mS."
    ],
    [
      "Kiểm tra điều kiện bão hòa",
      "VDS = 12 − 2 × 0,16372 = 11,673 V lớn hơn VGS − VGS(off) = 0,63 V."
    ]
  ],
  [
    "Chọn đúng dấu điện áp ngắt",
    "Tìm hệ số Shockley",
    "Tính đạo hàm tại Q",
    "Kiểm tra điều kiện bão hòa"
  ],
  23,
  "jfix"
],
[
  "Biên độ tín hiệu ở cực D",
  15,
  "Buổi 05 · tr. 21 | Buổi 06 · tr. 1–4 | Floyd §7–2, §8–1, §8–2",
  "JFET có VGG = −2 V, S nối mass. IDSS = 8 mA, VGS(off) = −4 V, VDD = 16 V, RD = 3 kΩ. Bỏ qua rd và IG. vi = 15 mV đỉnh tại G.",
  [
    "Tìm điểm Q và gm.",
    "Vẽ mạch AC, tính Av và giá trị vo tại đỉnh dương đầu vào."
  ],
  [
    [
      "ID",
      "mA",
      2
    ],
    [
      "VDS",
      "V",
      10
    ],
    [
      "vo",
      "mV",
      -90
    ]
  ],
  [
    [
      "Xác định áp điều khiển",
      "IG ≈ 0 nên RG không sụt áp. VGS = −2 V và a = 1 − (−2)/(−4) = 0,5."
    ],
    [
      "Áp dụng Shockley",
      "ID = 8 × 0,5² = 2 mA. VDS = 16 − 2 × 3 = 10 V vượt mức cần thiết 2 V."
    ],
    [
      "Đưa nguồn DC về mass",
      "RG và RD cùng về mass AC. Nguồn dòng từ D tới S có gm = (2 × 8/4) × 0,5 = 2 mS."
    ],
    [
      "Đổi dòng thành áp",
      "Av = −gmRD = −6. Khi vi = +15 mV thì vo = −90 mV so với mức tĩnh 10 V."
    ]
  ],
  [
    "Xác định áp điều khiển",
    "Áp dụng Shockley",
    "Đưa nguồn DC về mass",
    "Đổi dòng thành áp"
  ],
  26,
  "jfix"
],
[
  "Tìm điện áp ngắt từ số đo",
  15,
  "Buổi 05 · tr. 29–31 | Buổi 06 · tr. 4, 6 | Floyd §7–3",
  "JFET kênh n có R1 = 7 MΩ, R2 = 1 MΩ, VDD = 16 V, RD = 2 kΩ, RS = 2 kΩ. Đo VD = 12 V. IDSS = 8 mA, IG = 0.",
  [
    "Từ mạch DC tìm ID, VG, VS, VGS và VDS.",
    "Dùng phương trình truyền đạt để suy ra VGS(off) và kiểm tra dấu."
  ],
  [
    [
      "ID",
      "mA",
      2
    ],
    [
      "VGS",
      "V",
      -2
    ],
    [
      "VGS(off)",
      "V",
      -4
    ]
  ],
  [
    [
      "Đọc điện áp trên RD",
      "Bỏ các tụ ở DC. ID = (16 − 12)/2 = 2 mA, VS = 2 × 2 = 4 V."
    ],
    [
      "Tính áp cổng không tải",
      "VG = 16 × 1/8 = 2 V nên VGS = 2 − 4 = −2 V. VDS = 12 − 4 = 8 V."
    ],
    [
      "Chọn căn phù hợp",
      "Trong miền vật lý, 1 − VGS/VGS(off) = √(2/8) = 0,5. Không lấy căn âm."
    ],
    [
      "Rút điện áp ngắt",
      "VGS(off) = −2/(1 − 0,5) = −4 V. VGS thuộc [−4, 0] V và VDS > 2 V."
    ]
  ],
  [
    "Đọc điện áp trên RD",
    "Tính áp cổng không tải",
    "Chọn căn phù hợp",
    "Rút điện áp ngắt"
  ],
  25,
  "jdiv"
],
[
  "D-MOSFET với cổng nối mass",
  15,
  "Buổi 05 · tr. 32–35 | Buổi 06 · tr. 7 | Floyd §7–4, §7–5, §7–6",
  "D-MOSFET kênh n có IDSS = 4 mA, VGS(off) = −4 V. G nối mass qua RG, S nối mass trực tiếp. VDD = 18 V, RD = 2 kΩ. Bỏ qua dòng cổng.",
  [
    "Tìm VGS, ID và VD khi chưa có tín hiệu.",
    "Thay mức DC ở đầu dưới RG bằng −1 V. Tìm lại ID, VDS và nhận xét."
  ],
  [
    [
      "ID ban đầu",
      "mA",
      4
    ],
    [
      "VD ban đầu",
      "V",
      10
    ],
    [
      "ID mới",
      "mA",
      2.25
    ]
  ],
  [
    [
      "Xác định kênh ban đầu",
      "VGS = 0 V. Loại kênh có sẵn vẫn dẫn, ID = IDSS = 4 mA khi đủ VDS."
    ],
    [
      "Kiểm tra điện áp máng",
      "VD = VDS = 18 − 4 × 2 = 10 V lớn hơn 4 V."
    ],
    [
      "Tính lại hệ số truyền",
      "Khi VGS = −1 V, a = 1 − (−1)/(−4) = 0,75. ID = 4 × 0,75² = 2,25 mA."
    ],
    [
      "Kiểm tra xu hướng",
      "VDS = 18 − 2,25 × 2 = 13,5 V. Điện áp cổng âm làm nghèo kênh nên dòng giảm và VD tăng."
    ]
  ],
  [
    "Xác định kênh ban đầu",
    "Kiểm tra điện áp máng",
    "Tính lại hệ số truyền",
    "Kiểm tra xu hướng"
  ],
  27,
  "dmos"
],
[
  "Loại nghiệm ngoại lai khi tự phân cực",
  25,
  "Buổi 05 · tr. 23–28, 41 | Buổi 06 · tr. 3 | Floyd §7–3, §8–2",
  "JFET kênh n có G qua RG xuống mass, RS = 1 kΩ, RD = 2 kΩ, VDD = 15 V, IDSS = 8 mA và VGS(off) = −4 V. IG = 0.",
  [
    "Đặt x bằng ID tính theo mA và giải đầy đủ phương trình bậc hai.",
    "Loại nghiệm sai bằng hai điều kiện vật lý. Tìm VDS và gm tại Q."
  ],
  [
    [
      "ID",
      "mA",
      2
    ],
    [
      "VDS",
      "V",
      9
    ],
    [
      "gm",
      "mS",
      2
    ]
  ],
  [
    [
      "Thế điện áp hồi tiếp",
      "VG = 0, VS = x V nên VGS = −x V. Shockley cho x = 8(1 − x/4)²."
    ],
    [
      "Phân tích đa thức",
      "Khai triển và nhân hai vế với 2 được x² − 10x + 16 = 0, tức (x − 2)(x − 8) = 0."
    ],
    [
      "Loại nghiệm 8 mA",
      "Nghiệm này đòi VGS = −8 V dưới ngưỡng ngắt và VDS = 15 − 8 × 3 = −9 V trái giả thiết."
    ],
    [
      "Kiểm tra nghiệm còn lại",
      "ID = 2 mA, VGS = −2 V và VDS = 15 − 2 × 3 = 9 V. gm = (16/4) × (1 − 2/4) = 2 mS."
    ]
  ],
  [
    "Thế điện áp hồi tiếp",
    "Phân tích đa thức",
    "Loại nghiệm 8 mA",
    "Kiểm tra nghiệm còn lại"
  ],
  24,
  "jself"
],
[
  "Nguồn chung có rd và tải ngoài",
  25,
  "Buổi 05 · tr. 21 | Buổi 06 · tr. 1–4 | Floyd §7–2, §8–1, §8–2",
  "JFET phân cực cầu chia với R1 = 5 MΩ, R2 = 1 MΩ, RD = 3 kΩ, RS = 2 kΩ được nối tắt AC. VDD = 18 V, IDQ = 2 mA, gm = 3 mS, rd = 60 kΩ. Ghép RL = 12 kΩ và nguồn có Rsig = 100 kΩ qua tụ lý tưởng.",
  [
    "Tính VGSQ, VDSQ, Zi, Zo khi tháo tải. Vẽ tương đương AC.",
    "Tính Av từ cổng khi có tải và độ lợi từ nguồn khi tính cả Rsig."
  ],
  [
    [
      "VGSQ",
      "V",
      -1
    ],
    [
      "Zo",
      "kΩ",
      2.85714
    ],
    [
      "vo/vsig",
      "lần",
      -6.18131868
    ]
  ],
  [
    [
      "Kiểm tra Q",
      "VG = 18/6 = 3 V. VS = 2 × 2 = 4 V nên VGS = −1 V. VDS = 18 − 2 × 5 = 8 V."
    ],
    [
      "Tính trở vào và ra",
      "S ở mass AC. Zi = 5 ∥ 1 = 0,8333 MΩ. Khi triệt tín hiệu vào, Zo = 3 ∥ 60 = 2,857 kΩ."
    ],
    [
      "Đưa tải vào cực máng",
      "R tương đương = 1/(1/3 + 1/60 + 1/12) = 30/13 ≈ 2,308 kΩ. Av = −3 × 30/13 ≈ −6,923."
    ],
    [
      "Tính suy hao nguồn",
      "vg/vsig = 833,33/(833,33 + 100) = 0,89286. Nhân với −90/13 thu được −6,181."
    ]
  ],
  [
    "Kiểm tra Q",
    "Tính trở vào và ra",
    "Đưa tải vào cực máng",
    "Tính suy hao nguồn"
  ],
  26,
  "jload"
],
[
  "Kiểm tra miền làm việc E-MOSFET",
  25,
  "Buổi 05 · tr. 36–41 | Floyd §7–4, §7–5, §7–6",
  "E-MOSFET kênh n có Vth = 2 V và ID(on) = 8 mA tại VGS(on) = 6 V. S nối mass. VDD = 12 V, R1 = 2 MΩ, R2 = 1 MΩ, RD = 3 kΩ. Dùng ID = K(VGS − Vth)² khi bão hòa.",
  [
    "Từ thông số ON tìm K, VGS, ID và VDS. Kiểm tra nghiệm.",
    "Tính RD lớn nhất để vẫn dùng được mô hình bão hòa. Nhận xét nếu chọn 5,6 kΩ."
  ],
  [
    [
      "K",
      "mA/V²",
      0.5
    ],
    [
      "VDS",
      "V",
      6
    ],
    [
      "RD max",
      "kΩ",
      5
    ]
  ],
  [
    [
      "Hiệu chuẩn hệ số K",
      "K = 8/(6 − 2)² = 0,5 mA/V². Công thức đề cho đã gộp mọi hệ số vào K."
    ],
    [
      "Tìm áp vượt ngưỡng",
      "VGS = 12 × 1/(2 + 1) = 4 V. VGS − Vth = 2 V dương nên có kênh dẫn."
    ],
    [
      "Thử vùng bão hòa",
      "ID = 0,5 × 2² = 2 mA. VDS = 12 − 3 × 2 = 6 V ≥ 2 V, nghiệm hợp lệ."
    ],
    [
      "Áp điều kiện biên",
      "12 − 2RD ≥ 2 với RD theo kΩ, do đó RD ≤ 5 kΩ. 5,6 kΩ sẽ cho 0,8 V theo phép thử nên phải đổi mô hình."
    ]
  ],
  [
    "Hiệu chuẩn hệ số K",
    "Tìm áp vượt ngưỡng",
    "Thử vùng bão hòa",
    "Áp điều kiện biên"
  ],
  28,
  "emos"
],
[
  "Thiết kế cầu chia cho Q đã chọn",
  25,
  "Buổi 05 · tr. 29–31 | Buổi 06 · tr. 4, 6 | Floyd §7–3",
  "JFET có IDSS = 8 mA, VGS(off) = −4 V. Yêu cầu IDQ = 2 mA, VDSQ = 8 V với VDD = 18 V và RS = 2 kΩ. Chọn cầu chia có dòng 2 µA, IG ≈ 0.",
  [
    "Suy ra VGSQ, VG và các điện trở R1, R2.",
    "Chọn RD. Kiểm tra điều kiện vùng bão hòa và công suất trên kênh."
  ],
  [
    [
      "R1",
      "MΩ",
      8
    ],
    [
      "R2",
      "MΩ",
      1
    ],
    [
      "RD",
      "kΩ",
      3
    ]
  ],
  [
    [
      "Đảo phương trình truyền đạt",
      "VGS = −4(1 − √(2/8)) = −2 V. Chọn nhánh căn dương của hệ số truyền."
    ],
    [
      "Xác định điện thế G",
      "VS = 2 × 2 = 4 V. VG = VS + VGS = 2 V."
    ],
    [
      "Chọn hai điện trở",
      "R2 = 2 V/2 µA = 1 MΩ, R1 = (18 − 2) V/2 µA = 8 MΩ."
    ],
    [
      "Hoàn tất vòng máng",
      "VD = VS + 8 = 12 V nên RD = 6/2 = 3 kΩ. VDS = 8 V > 2 V và PD = 8 × 2 = 16 mW."
    ]
  ],
  [
    "Đảo phương trình truyền đạt",
    "Xác định điện thế G",
    "Chọn hai điện trở",
    "Hoàn tất vòng máng"
  ],
  25,
  "jdiv"
],
[
  "Tín hiệu vi sai và giới hạn ngõ ra",
  15,
  "Buổi 08 · tr. 3–7, 15–20, 27–28 · Buổi 12 · tr. 3 | Floyd §12–1, §12–2",
  "Op-Amp vòng hở có A = 80 000, nguồn ±15 V, ngõ ra chỉ đạt ±12 V. Điện áp vi sai vd = v+ − v− là sin biên độ 0,10 mV quanh 0.",
  [
    "Tìm điện áp ra đỉnh–đỉnh và biên độ vi sai tối đa để còn tuyến tính.",
    "Tăng biên độ vào lên 0,20 mV, phác họa ngõ ra và tính lại giá trị đỉnh–đỉnh."
  ],
  [
    [
      "Vpp đầu",
      "V",
      16
    ],
    [
      "vd giới hạn",
      "mV",
      0.15
    ],
    [
      "Vpp sau",
      "V",
      24
    ]
  ],
  [
    [
      "Đổi đúng đơn vị",
      "0,10 mV = 0,00010 V. Biên độ ra lý thuyết bằng 80 000 × 0,00010 = 8 V."
    ],
    [
      "So với biên ngõ ra",
      "8 V nhỏ hơn 12 V. Sóng ra từ −8 đến +8 V nên Vpp = 16 V."
    ],
    [
      "Quy giới hạn về đầu vào",
      "vd,max = 12/80 000 = 0,00015 V = 0,15 mV. Không dùng 15 V của nguồn nuôi."
    ],
    [
      "Cắt ngọn sóng",
      "Biên độ mới lý thuyết là 16 V. Phần vượt giới hạn bị cắt ở ±12 V, còn 24 V đỉnh–đỉnh."
    ]
  ],
  [
    "Đổi đúng đơn vị",
    "So với biên ngõ ra",
    "Quy giới hạn về đầu vào",
    "Cắt ngọn sóng"
  ],
  29,
  "open"
],
[
  "Dòng hồi tiếp của tầng đảo",
  15,
  "Buổi 09 · tr. 9–15, 22 | Floyd §12–4 đến §12–6",
  "Op-Amp lý tưởng, đầu cộng nối mass, Ri = 5 kΩ, Rf = 40 kΩ, giới hạn ra ±10 V. Vi = +0,75 V.",
  [
    "Chứng minh biểu thức độ lợi bằng KCL ở nút N. Tính dòng qua Rf theo chiều N tới ngõ ra.",
    "Tính Vo và tìm độ lớn Vi tối đa chưa xén."
  ],
  [
    [
      "Av",
      "lần",
      -8
    ],
    [
      "If",
      "µA",
      150
    ],
    [
      "Vi max",
      "V",
      1.25
    ]
  ],
  [
    [
      "Kiểm tra dấu hồi tiếp",
      "Rf nối ngõ ra với đầu trừ. Khi tuyến tính, VN = V+ = 0 và i− = 0."
    ],
    [
      "Viết KCL tại mass ảo",
      "(Vi − 0)/Ri = (0 − Vo)/Rf nên Av = −Rf/Ri = −8."
    ],
    [
      "Thay số và kiểm tra",
      "If = 0,75/5000 = 150 µA. Vo = −8 × 0,75 = −6 V nằm trong giới hạn."
    ],
    [
      "Tìm biên đầu vào",
      "Cần 8 lần độ lớn Vi không vượt 10 V nên Vi lớn nhất theo trị tuyệt đối bằng 1,25 V."
    ]
  ],
  [
    "Kiểm tra dấu hồi tiếp",
    "Viết KCL tại mass ảo",
    "Thay số và kiểm tra",
    "Tìm biên đầu vào"
  ],
  32,
  "inv"
],
[
  "Đưa tín hiệu cảm biến lên 4 V",
  15,
  "Buổi 09 · tr. 3–8, 11, 22 | Floyd §12–3 đến §12–5",
  "Tầng không đảo lý tưởng, Rg = 2 kΩ nối đầu trừ xuống mass. Muốn Vin = 0,40 V cho Vout = 4 V, giới hạn ra ±9 V.",
  [
    "Tìm Rf và dòng chạy qua cầu hồi tiếp.",
    "Nếu Vin = 1,2 V, dự báo Vout và tính V− thực tế. Có còn dùng được quy tắc ngắn mạch ảo không?"
  ],
  [
    [
      "Rf",
      "kΩ",
      18
    ],
    [
      "If",
      "mA",
      0.2
    ],
    [
      "V− khi bão hòa",
      "V",
      0.9
    ]
  ],
  [
    [
      "Lập quan hệ hồi tiếp",
      "Ở vùng tuyến tính, V− = Vin = Vo Rg/(Rg + Rf), suy ra Av = 1 + Rf/Rg."
    ],
    [
      "Chọn điện trở",
      "Av yêu cầu = 4/0,4 = 10. Rf = (10 − 1) × 2 = 18 kΩ."
    ],
    [
      "Tìm dòng qua cầu",
      "Dòng vào Op-Amp bằng 0 nên If = 4/(18 + 2) = 0,2 mA."
    ],
    [
      "Kiểm tra khi quá tầm",
      "Lý thuyết cho 12 V nên ra bão hòa +9 V. V− = 9 × 2/20 = 0,9 V khác 1,2 V, không còn ngắn mạch ảo."
    ]
  ],
  [
    "Lập quan hệ hồi tiếp",
    "Chọn điện trở",
    "Tìm dòng qua cầu",
    "Kiểm tra khi quá tầm"
  ],
  31,
  "non"
],
[
  "Mạch cộng hai tín hiệu trái dấu",
  15,
  "Buổi 10 · tr. 12–14 · Buổi 12 · tr. 8–12 | Floyd §13–2",
  "Bộ cộng đảo lý tưởng với R1 = 10 kΩ, R2 = 20 kΩ, Rf = 40 kΩ. V1 = 1,2 V, V2 = −0,8 V. Giới hạn ngõ ra ±12 V.",
  [
    "Tính các dòng đi vào nút cộng theo quy ước từ nguồn đến N và suy ra Vo.",
    "Giữ V1, tìm V2 để Vo = 0."
  ],
  [
    [
      "I1",
      "µA",
      120
    ],
    [
      "Vo",
      "V",
      -3.2
    ],
    [
      "V2 cân bằng",
      "V",
      -2.4
    ]
  ],
  [
    [
      "Xác định điện thế N",
      "Có hồi tiếp âm và đầu cộng nối mass. Thử VN ≈ 0, i− = 0."
    ],
    [
      "Tính dòng có dấu",
      "I1 = 1,2/10 = 0,12 mA. I2 = −0,8/20 = −0,04 mA nghĩa là dòng thực rời N về nguồn 2."
    ],
    [
      "Viết KCL",
      "If = 0,08 mA. Vo = −40 × 0,08 = −3,2 V, phù hợp giới hạn."
    ],
    [
      "Đặt tổng dòng bằng 0",
      "Muốn Vo = 0 thì I2 = −0,12 mA. Suy ra V2 = −0,12 × 20 = −2,4 V."
    ]
  ],
  [
    "Xác định điện thế N",
    "Tính dòng có dấu",
    "Viết KCL",
    "Đặt tổng dòng bằng 0"
  ],
  36,
  "sum"
],
[
  "Hai ngưỡng và trạng thái nhớ",
  25,
  "Buổi 10 · tr. 6–8 · Buổi 12 · tr. 4–5 | Floyd §13–1",
  "Bộ Schmitt đảo có Vin vào chân trừ. R1 = 33 kΩ nối ngõ ra về chân cộng, R2 = 18 kΩ từ chân cộng xuống mass. Ngõ ra ±10 V. Vin đi từ −6 V lên 6 V rồi giảm tới −6 V.",
  [
    "Tìm ngưỡng trên, ngưỡng dưới và độ rộng vòng trễ.",
    "Vẽ đặc tuyến có mũi tên. Tại Vin = 1 V cho biết ngõ ra trên từng lượt."
  ],
  [
    [
      "UTP",
      "V",
      3.52941
    ],
    [
      "LTP",
      "V",
      -3.52941
    ],
    [
      "Độ rộng",
      "V",
      7.05882
    ]
  ],
  [
    [
      "Xác định hồi tiếp dương",
      "V+ = Vo × 18/(33 + 18). Không đặt V+ = V− trong cả chu kỳ."
    ],
    [
      "Theo chiều tăng",
      "Ban đầu Vo = +10 V, V+ = +3,529 V. Khi Vin vượt mức này ngõ ra chuyển xuống −10 V."
    ],
    [
      "Theo chiều giảm",
      "V+ nay là −3,529 V. Vin phải giảm qua ngưỡng dưới thì ngõ ra mới trở lại +10 V."
    ],
    [
      "Đọc trạng thái trong vòng trễ",
      "Bề rộng = 3,529 − (−3,529) ≈ 7,059 V. Tại 1 V, lượt tăng cho +10 V, lượt giảm cho −10 V."
    ]
  ],
  [
    "Xác định hồi tiếp dương",
    "Theo chiều tăng",
    "Theo chiều giảm",
    "Đọc trạng thái trong vòng trễ"
  ],
  35,
  "schmitt"
],
[
  "Tích phân xung hai mức có điều kiện đầu",
  25,
  "Buổi 10 · tr. 15 · Buổi 12 · tr. 13 | Floyd §13–3",
  "Bộ tích phân đảo lý tưởng dùng Ri = 10 kΩ và Cf = 100 nF. vo(0) = +2 V. vi bằng +2 V trong 0–2 ms rồi −1 V trong 2–5 ms. Biên ra ±10 V.",
  [
    "Viết vo theo từng khoảng và vẽ sóng liên tục tại thời điểm chuyển mức.",
    "Tính thời điểm đầu tiên vo qua 0 và giá trị tại 2 ms, 5 ms. Kiểm tra bão hòa."
  ],
  [
    [
      "Qua 0 lần đầu",
      "ms",
      1
    ],
    [
      "vo(2 ms)",
      "V",
      -2
    ],
    [
      "vo(5 ms)",
      "V",
      1
    ]
  ],
  [
    [
      "Tính hằng số thời gian",
      "RiCf = 10 000 × 100 × 10⁻⁹ = 1 ms. KCL cho dvo/dt = −vi/(RiCf)."
    ],
    [
      "Tích phân đoạn đầu",
      "Lấy t theo ms, vo = 2 − 2t. Qua 0 khi t = 1 và đạt −2 V tại 2 ms."
    ],
    [
      "Giữ liên tục điện áp tụ",
      "Đoạn sau có dốc +1 V/ms, bắt đầu từ −2 V nên vo = −2 + (t − 2). Tại 5 ms, vo = 1 V."
    ],
    [
      "Kiểm tra hình và biên",
      "Nối (0, 2), (2, −2), (5, 1) bằng hai đoạn thẳng. Không có bước nhảy, cả hai cực trị nằm trong ±10 V."
    ]
  ],
  [
    "Tính hằng số thời gian",
    "Tích phân đoạn đầu",
    "Giữ liên tục điện áp tụ",
    "Kiểm tra hình và biên"
  ],
  37,
  "integral"
],
[
  "Biến tam giác lệch thành xung",
  25,
  "Buổi 10 · tr. 16 · Buổi 12 · tr. 13 | Floyd §13–3",
  "Mạch vi phân đảo lý tưởng có Ci = 10 nF, Rf = 50 kΩ. Tín hiệu tam giác lặp lại, tăng từ −2 lên +2 V trong 1 ms rồi giảm về −2 V trong 0,25 ms. Giới hạn ra ±6 V.",
  [
    "Tìm vo trên mỗi sườn, xét bão hòa và vẽ hai chu kỳ. Bỏ qua quá độ tại đỉnh.",
    "Tính giá trị trung bình thực tế của đầu ra và giải thích dấu."
  ],
  [
    [
      "vo sườn lên",
      "V",
      -2
    ],
    [
      "vo sườn xuống",
      "V",
      6
    ],
    [
      "Vo trung bình",
      "V",
      -0.4
    ]
  ],
  [
    [
      "Lập công thức vi phân",
      "Dòng qua Ci = Ci dvi/dt. Theo KCL, vo = −RfCi dvi/dt, RfCi = 0,5 ms."
    ],
    [
      "Xét sườn tăng",
      "Độ dốc = 4/1 = 4 V/ms. Vo = −0,5 × 4 = −2 V trong 1 ms."
    ],
    [
      "Xét sườn giảm",
      "Độ dốc = −4/0,25 = −16 V/ms. Theo mô hình xén lý tưởng, +8 V bị giới hạn ở +6 V trong 0,25 ms."
    ],
    [
      "Tính diện tích có dấu",
      "Chu kỳ 1,25 ms. Trung bình = (−2 × 1 + 6 × 0,25)/1,25 = −0,4 V. Xén phần dương khiến hai diện tích không còn triệt tiêu."
    ]
  ],
  [
    "Lập công thức vi phân",
    "Xét sườn tăng",
    "Xét sườn giảm",
    "Tính diện tích có dấu"
  ],
  38,
  "diff"
],
[
  "Giới hạn đồng thời bởi băng thông và SR",
  25,
  "Buổi 08 · tr. 32 · Buổi 09 · tr. 16–19 | Floyd §12–2, §12–7, §12–8",
  "Op-Amp một cực có GBW = 2 MHz, slew rate 0,5 V/µs, ngõ ra ±10 V. Tầng không đảo dùng Rf = 90 kΩ và Rg = 10 kΩ. Cần tín hiệu sin ra 8 V đỉnh.",
  [
    "Ước lượng băng thông tín hiệu nhỏ và giới hạn tần số do tốc độ biến thiên.",
    "Ở 20 kHz hãy tìm biên độ đỉnh lớn nhất thỏa SR. Nêu giới hạn chi phối."
  ],
  [
    [
      "BW",
      "kHz",
      200
    ],
    [
      "f theo SR",
      "kHz",
      9.94718
    ],
    [
      "Vp ở 20 kHz",
      "V",
      3.97887
    ]
  ],
  [
    [
      "Tính độ lợi nhiễu",
      "Tầng không đảo có 1 + 90/10 = 10. Băng thông nhỏ xấp xỉ GBW/10 = 200 kHz."
    ],
    [
      "Đạo hàm dạng sin",
      "Với vo = Vp sin(2πft), độ dốc lớn nhất bằng 2πfVp. Đổi SR = 500 000 V/s."
    ],
    [
      "So hai giới hạn",
      "f ≤ 500 000/(2π × 8) = 9,947 kHz, thấp hơn 200 kHz. Biên độ 8 V vẫn nằm trong giới hạn điện áp."
    ],
    [
      "Tính ngược biên độ",
      "Ở 20 kHz, Vp ≤ 500 000/(2π × 20 000) ≈ 3,979 V. Tốc độ biến thiên giới hạn tín hiệu lớn."
    ]
  ],
  [
    "Tính độ lợi nhiễu",
    "Đạo hàm dạng sin",
    "So hai giới hạn",
    "Tính ngược biên độ"
  ],
  33,
  "non"
],
[
  "Điện áp ra của RC thông thấp",
  15,
  "Buổi 13 · tr. 5–8 | Floyd §15–1",
  "R = 10 kΩ nối tiếp, C = 10 nF xuống mass. Lấy ra trên C, bỏ qua tải. Tín hiệu vào 2 V hiệu dụng.",
  [
    "Lập hàm truyền dùng ZC. Tìm fc và điện áp ra tại fc.",
    "Tính biên độ tương đối và pha tại 2fc. Phác họa đường biên độ."
  ],
  [
    [
      "fc",
      "Hz",
      1591.54943
    ],
    [
      "Vo tại fc",
      "V",
      1.414214
    ],
    [
      "Pha tại 2fc",
      "°",
      -63.43495
    ]
  ],
  [
    [
      "Chọn đúng nhánh ra",
      "H = ZC/(R + ZC) = 1/(1 + jωRC). Tần số thấp cho H gần 1."
    ],
    [
      "Đổi đơn vị",
      "RC = 10⁴ × 10⁻⁸ = 10⁻⁴ s. fc = 1/(2πRC) ≈ 1591,55 Hz."
    ],
    [
      "Đọc mức tại điểm cắt",
      "Tại fc, độ lớn H = 1/√2. Vo hiệu dụng = 2/√2 = 1,414 V."
    ],
    [
      "Đọc pha và độ dốc",
      "Tại 2fc, độ lớn H = 1/√5 ≈ 0,447 và pha = −arctan(2) = −63,43°. Xa fc, đồ thị giảm 20 dB/decade."
    ]
  ],
  [
    "Chọn đúng nhánh ra",
    "Đổi đơn vị",
    "Đọc mức tại điểm cắt",
    "Đọc pha và độ dốc"
  ],
  42,
  "lp"
],
[
  "Tách thành phần DC bằng RC",
  15,
  "Buổi 13 · tr. 5–8 | Floyd §15–1",
  "Tụ 100 nF nối tiếp điện trở 10 kΩ, lấy ra trên R. Vi = 3 V DC cộng sóng sin 1 V đỉnh tại 100 Hz. Bỏ qua tải và quá độ.",
  [
    "Viết hàm truyền, xác định thành phần DC và fc.",
    "Tính biên độ đỉnh và pha tín hiệu ra tại 100 Hz. Vẽ một chu kỳ."
  ],
  [
    [
      "fc",
      "Hz",
      159.15494
    ],
    [
      "Vo đỉnh",
      "V",
      0.532018
    ],
    [
      "Pha",
      "°",
      57.8581
    ]
  ],
  [
    [
      "Viết bộ chia phức",
      "H = R/(R + 1/jωC) = jωRC/(1 + jωRC). Tại DC tụ hở, đầu ra về 0 V."
    ],
    [
      "Xác định tần số cắt",
      "RC = 0,001 s, fc ≈ 159,155 Hz. Tại 100 Hz, x = f/fc ≈ 0,62832."
    ],
    [
      "Tìm hệ số truyền",
      "Độ lớn H = x/√(1 + x²) = 0,532. Tín hiệu ra có biên độ 0,532 V."
    ],
    [
      "Đặt đúng pha",
      "Pha = 90° − arctan(x) ≈ 57,86°. Vẽ sin sớm pha, tâm 0 V, chu kỳ 10 ms."
    ]
  ],
  [
    "Viết bộ chia phức",
    "Xác định tần số cắt",
    "Tìm hệ số truyền",
    "Đặt đúng pha"
  ],
  42,
  "hp"
],
[
  "Đọc độ lợi và tần số riêng",
  15,
  "Buổi 14 · tr. 5–7, 9–17 | Floyd §15–2, §15–3, §15–4",
  "Tầng Sallen–Key thông thấp linh kiện bằng nhau, RA = RB = 2 kΩ, CA = CB = 10 nF. R1 = 5 kΩ, R2 = 10 kΩ. Op-Amp lý tưởng.",
  [
    "Tính K, tần số riêng f₀ và hệ số Q. Có phải Butterworth không?",
    "Tính độ lớn H ngay tại f₀. Phân biệt f₀ với điểm giảm 3 dB."
  ],
  [
    [
      "K",
      "lần",
      1.5
    ],
    [
      "f₀",
      "Hz",
      7957.74715
    ],
    [
      "Q",
      "lần",
      0.666667
    ]
  ],
  [
    [
      "Đọc cầu hồi tiếp",
      "Tầng không đảo cho K = 1 + R1/R2 = 1,5."
    ],
    [
      "Tính tần số riêng",
      "Với cặp R và C bằng nhau, f₀ = 1/(2πRC) = 1/(2π × 2 × 10⁻⁵) ≈ 7957,75 Hz."
    ],
    [
      "Tính độ tắt dần",
      "DF = 3 − K = 1,5. Q = 1/DF = 0,6667, khác 1/√2 nên không phải Butterworth."
    ],
    [
      "Đánh giá tại f₀",
      "Phần thực mẫu chuẩn hóa triệt tiêu, độ lớn H = KQ = 1. Tỉ số với dải thông là 2/3, tức −3,52 dB. Vì vậy f₀ khác fc."
    ]
  ],
  [
    "Đọc cầu hồi tiếp",
    "Tính tần số riêng",
    "Tính độ tắt dần",
    "Đánh giá tại f₀"
  ],
  45,
  "sklp"
],
[
  "Đọc hai mép dải thông",
  15,
  "Buổi 14 · tr. 18–19 | Floyd §15–1, §15–5",
  "Đo mạch thông dải bậc hai ở hình được fL = 800 Hz, fH = 1250 Hz tại mức giảm 3 dB so với đỉnh. Biên độ ở đỉnh bằng 3 V khi giữ đầu vào cố định.",
  [
    "Tìm tần số trung tâm, băng thông và Q.",
    "Đánh dấu hai biên và mức điện áp tại biên. Giải thích cách chọn tâm trên trục log."
  ],
  [
    [
      "f₀",
      "Hz",
      1000
    ],
    [
      "BW",
      "Hz",
      450
    ],
    [
      "Q",
      "lần",
      2.22222
    ]
  ],
  [
    [
      "Xác định mốc tham chiếu",
      "Tại hai biên, biên độ bằng 3/√2 ≈ 2,121 V theo quy ước nửa công suất."
    ],
    [
      "Lấy trung bình nhân",
      "f₀ = √(800 × 1250) = 1000 Hz. Hai tỉ số f₀/fL và fH/f₀ đều bằng 1,25 nên cân trên trục log."
    ],
    [
      "Tính băng thông",
      "BW = fH − fL = 1250 − 800 = 450 Hz. Băng thông dùng hiệu theo Hz."
    ],
    [
      "Tính độ chọn lọc",
      "Q = f₀/BW = 1000/450 ≈ 2,22. Vẽ đỉnh giữa hai biên, mức thấp dần ở cả hai phía."
    ]
  ],
  [
    "Xác định mốc tham chiếu",
    "Lấy trung bình nhân",
    "Tính băng thông",
    "Tính độ chọn lọc"
  ],
  46,
  "mfb"
],
[
  "Thiết kế thông cao Butterworth",
  25,
  "Buổi 14 · tr. 5–7, 9–17 | Floyd §15–2, §15–3, §15–4",
  "Sallen–Key thông cao bậc hai có hai tụ 4,7 nF bằng nhau, RA = RB = R. Mục tiêu fc = 5 kHz, R2 = 10 kΩ. Dùng DF = √2, Op-Amp lý tưởng.",
  [
    "Tính R và R1. Chọn R gần nhất trong 6,2 kΩ, 6,8 kΩ và 7,5 kΩ.",
    "Tính lại fc sau khi chọn. Vẽ tiệm cận và ghi hệ số khuếch đại ở fc."
  ],
  [
    [
      "R lý tưởng",
      "kΩ",
      6.77255
    ],
    [
      "R1",
      "kΩ",
      5.85786
    ],
    [
      "fc thực",
      "Hz",
      4979.82
    ]
  ],
  [
    [
      "Nhận dạng thông cao",
      "Hai tụ nằm nối tiếp trên đường tín hiệu. Với linh kiện bằng nhau và đáp ứng Butterworth, fc = 1/(2πRC)."
    ],
    [
      "Chọn điện trở lọc",
      "R = 1/(2π × 5000 × 4,7 × 10⁻⁹) ≈ 6772,55 Ω, gần nhất là 6,8 kΩ."
    ],
    [
      "Thiết lập độ tắt dần",
      "K = 3 − √2 = 1,5858. R1 = (K − 1)R2 = 5,858 kΩ."
    ],
    [
      "Kiểm tra đáp ứng mới",
      "fc ≈ 4979,8 Hz. Xa dưới fc, biên độ tăng 40 dB/decade. Tại fc độ lợi bằng K/√2 ≈ 1,121, lên cao tiến tới K."
    ]
  ],
  [
    "Nhận dạng thông cao",
    "Chọn điện trở lọc",
    "Thiết lập độ tắt dần",
    "Kiểm tra đáp ứng mới"
  ],
  45,
  "skhp"
],
[
  "Khi đồng hồ đo làm lệch điểm cắt",
  25,
  "Buổi 13 · tr. 5–8 | Floyd §15–1",
  "Mạch RC thông thấp có R = 10 kΩ, C = 10 nF. Một thiết bị có điện trở vào RL = 10 kΩ mắc song song tụ. Nguồn lý tưởng.",
  [
    "Rút gọn Thévenin nhìn từ tụ. Tìm hệ số truyền DC và điểm cắt thực so với dải thông mới.",
    "Với Vi = 4 V hiệu dụng ở điểm cắt mới, tìm Vo. So sánh fc với lúc chưa có thiết bị."
  ],
  [
    [
      "K DC",
      "lần",
      0.5
    ],
    [
      "fc mới",
      "Hz",
      3183.09886
    ],
    [
      "Vo",
      "V",
      1.414214
    ]
  ],
  [
    [
      "Xét giới hạn DC",
      "Tụ hở mạch, cầu chia cho K = RL/(R + RL) = 0,5. Đây là mốc mới khi tính mức giảm 3 dB."
    ],
    [
      "Tìm điện trở nhìn từ C",
      "Triệt nguồn áp độc lập bằng dây nối. RTH = R ∥ RL = 5 kΩ."
    ],
    [
      "Tính hằng số thời gian",
      "RTH C = 50 µs, fc = 1/(2π × 50 µs) ≈ 3183,1 Hz, gấp đôi tần số 1591,55 Hz khi không tải."
    ],
    [
      "Đặt đúng mốc biên độ",
      "Ở fc mới, Vo = 4 × 0,5/√2 ≈ 1,414 V. Không lấy 4/√2 vì tải đã làm giảm độ lợi DC."
    ]
  ],
  [
    "Xét giới hạn DC",
    "Tìm điện trở nhìn từ C",
    "Tính hằng số thời gian",
    "Đặt đúng mốc biên độ"
  ],
  42,
  "loaded"
],
[
  "Thiết kế ngược bộ lọc đa hồi tiếp",
  25,
  "Buổi 14 · tr. 20–22 | Floyd §15–5, §15–6",
  "Thông dải đa hồi tiếp dùng C1 = C2 = 10 nF, cần f₀ = 1 kHz, BW = 200 Hz và độ lớn A₀ = 2. Dùng mô hình Op-Amp lý tưởng trong slide.",
  [
    "Suy ra Q, R2 từ BW rồi tính R1 từ độ lợi đỉnh.",
    "Tìm Rp = R1 ∥ R3 và R3. Nêu điều kiện để R3 dương và thử lại f₀."
  ],
  [
    [
      "R2",
      "kΩ",
      159.15494
    ],
    [
      "R1",
      "kΩ",
      39.78874
    ],
    [
      "R3",
      "kΩ",
      1.657864
    ]
  ],
  [
    [
      "Tìm hồi tiếp từ băng thông",
      "Q = 1000/200 = 5. Từ BW = 1/(πCR2) suy ra R2 = 159,155 kΩ."
    ],
    [
      "Tìm nhánh vào",
      "A₀ = R2/(2R1) nên R1 = R2/4 = 39,789 kΩ."
    ],
    [
      "Đảo công thức tần số",
      "Rp = 1/[(2πCf₀)²R2] = 1591,55 Ω. Cần Rp nhỏ hơn R1 để R3 dương."
    ],
    [
      "Giải điện trở song song",
      "R3 = Rp R1/(R1 − Rp) ≈ 1,658 kΩ. Thế lại f₀ = 1/[2πC√(RpR2)] thu được 1000 Hz."
    ]
  ],
  [
    "Tìm hồi tiếp từ băng thông",
    "Tìm nhánh vào",
    "Đảo công thức tần số",
    "Giải điện trở song song"
  ],
  47,
  "mfb"
],
[
  "Tìm hai biên từ Q và kiểm tra sai lệch tụ",
  25,
  "Buổi 14 · tr. 18–19 | Floyd §15–1, §15–5",
  "Bộ lọc thông dải đa hồi tiếp bậc hai có f₀ = 2 kHz, Q = 5 và C1 = C2. Cả hai tụ thực tế cùng lớn hơn thiết kế 10%, các điện trở giữ nguyên.",
  [
    "Từ tích và hiệu hai tần số biên, tính fL và fH danh định.",
    "Tính f₀, BW và Q sau sai lệch. Kiểm tra tín hiệu 2 kHz còn trong dải nửa công suất không."
  ],
  [
    [
      "fL",
      "Hz",
      1809.9751
    ],
    [
      "fH",
      "Hz",
      2209.9751
    ],
    [
      "f₀ mới",
      "Hz",
      1818.1818
    ]
  ],
  [
    [
      "Lập hai phương trình",
      "BW = 2000/5 = 400 Hz. Ta có fH = fL + 400 và fL × fH = 2000²."
    ],
    [
      "Lấy nghiệm dương",
      "fL = √(2000² + 200²) − 200 ≈ 1809,975 Hz, fH ≈ 2209,975 Hz. Không trừ trực tiếp nửa BW khỏi f₀."
    ],
    [
      "Áp dụng tỉ lệ của C",
      "f₀ và BW đều tỉ lệ nghịch với C nên lần lượt bằng 1818,18 Hz và 363,64 Hz. Q vẫn bằng 5."
    ],
    [
      "Đối chiếu mép dải mới",
      "Chia hai biên cho 1,1 được khoảng 1645,43 đến 2009,07 Hz. Tần số 2 kHz vẫn lọt dải nhưng sát mép cao."
    ]
  ],
  [
    "Lập hai phương trình",
    "Lấy nghiệm dương",
    "Áp dụng tỉ lệ của C",
    "Đối chiếu mép dải mới"
  ],
  46,
  "mfb"
]
)

// DC circuits from lecture 03 also have a dedicated BJT lesson.
for(const [id,l] of [[22,12],[24,9],[27,12],[28,9]]){papers[id][10]=papers[id][8];papers[id][8]=l}
