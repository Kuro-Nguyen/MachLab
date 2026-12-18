const course=[
 [
  [
   "Từ chất bán dẫn đến diode",
   "Buổi 02 · tr. 2–10 | Floyd §1–2 đến §1–6",
   "Nếu các electron đều mang điện âm, vì sao ta còn nói đến một dòng điện dương trong silicon?",
   "Hãy hình dung một hàng ghế có đúng một chỗ trống. Mỗi người lần lượt nhích sang trái lấp chỗ trống thì chỗ trống lại dịch sang phải. Trong silicon, electron có thể lấp vị trí thiếu electron ở liên kết bên cạnh. Ta gọi vị trí thiếu đó là lỗ trống.|Silicon có 4 electron hóa trị để tạo liên kết. Khi nhận đủ năng lượng, một electron có thể lên vùng dẫn và để lại một lỗ trống. Pha tạp nguyên tố nhóm V cho thêm electron tự do, tạo loại N. Tạp chất nhóm III để thiếu một electron liên kết, tạo loại P.|Ở ranh giới P và N, electron và lỗ trống khuếch tán sang phía kia rồi tái hợp. Các ion cố định còn lại tạo điện trường cản khuếch tán. Vùng ít hạt tải di động này là vùng nghèo, còn gọi là vùng hiếm. Đó là phần quyết định cách diode hoạt động.",
   "P – anode (A)   •   N – cathode (K)",
   "Một nguyên tử có 5 electron hóa trị thay chỗ silicon. Bốn electron tham gia liên kết.|Electron thứ năm liên kết yếu nên dễ đi vào vùng dẫn. Đây là bán dẫn loại N.|Ghép với loại P để tạo diode. Phía có electron là hạt tải đa số chính là cathode, ứng với vạch ngang trên ký hiệu.",
   "N và P gọi theo hạt tải đa số. Mỗi khối bán dẫn vẫn trung hòa điện khi xét toàn khối.",
   [
    "Hạt tải điện đa số trong bán dẫn loại P là gì?",
    "Lỗ trống",
    "Electron",
    "Proton tự do",
    "Ion dương cố định",
    "Pha tạp nhóm III tạo một liên kết thiếu electron. Lỗ trống có thể dịch chuyển khi electron lân cận lấp vào."
   ],
   [
    "Một mẫu silicon pha tạp nhóm V được ghép với mẫu loại P. Điều gì xảy ra sát tiếp giáp khi cân bằng, chưa nối nguồn?",
    "Ion cố định tạo điện trường trong vùng nghèo",
    "Mọi electron trong khối N đều biến mất",
    "Hai bên đều trở thành kim loại",
    "Một dòng điện liên tục chạy ra mạch ngoài",
    "Mẫu nhóm V là loại N. Electron từ N khuếch tán sang P và tái hợp với lỗ trống.|Ion dương còn ở phía N và ion âm ở phía P tạo điện trường. Khi cân bằng, dòng trôi bù dòng khuếch tán."
   ]
  ],
  [
   "Khi nào diode dẫn điện?",
   "Buổi 02 · tr. 10–18, 26 | Floyd §1–7, §1–8",
   "Cả hai đầu diode đều có điện áp dương so với đất. Liệu nó có dẫn?",
   "Điện áp là chênh lệch điện thế giữa hai điểm. Để xét diode, lấy điện thế anode trừ cathode. Vạch trên thân nhiều diode là phía cathode. Dòng quy ước khi dẫn thuận đi từ A sang K.|Phân cực thuận làm hẹp vùng nghèo. Với diode silicon, dòng thường tăng rất nhanh gần 0,7 V. Trên đồ thị V–I, trục ngang là điện áp, trục đứng là dòng. Khi nhiệt độ tăng, để có cùng dòng thuận thường chỉ cần điện áp thấp hơn.|Phân cực nghịch làm rộng vùng nghèo. Trước đánh thủng chỉ có dòng rò rất nhỏ. Qua ngưỡng đánh thủng, dòng nghịch tăng mạnh. Luôn xét điện trở giới hạn dòng khi giải bài.",
   "VAK = VA − VK",
   "Tháo diode trong suy nghĩ và đọc điện thế hở mạch. Giả sử A ở 2 V, K ở 3 V.|VAK = 2 − 3 = −1 V. Anode thấp thế hơn cathode.|Diode bị phân cực nghịch. Nếu chưa đánh thủng, có thể coi dòng bằng 0.",
   "0,7 V là giá trị gần đúng của mô hình silicon. Đường cong thật không đột ngột bật tại một điểm.",
   [
    "Với VA = 1 V và VK = 4 V, VAK bằng bao nhiêu?",
    "−3 V",
    "3 V",
    "5 V",
    "0,7 V",
    "Giữ đúng thứ tự A trừ K. Ta có 1 − 4 = −3 V nên diode bị phân cực nghịch."
   ],
   [
    "Nguồn nhiệt làm nóng một diode silicon. Trên đặc tuyến V–I, tại cùng một dòng thuận, điều gì thường xảy ra?",
    "Điện áp thuận giảm",
    "Điện áp thuận tăng",
    "Điện áp luôn đúng 0,7 V",
    "Điện áp buộc phải âm",
    "Nhiệt độ tăng làm giảm thế rào. Nhìn theo một đường ngang ở cùng IF, giao điểm với đặc tuyến dịch sang trái."
   ]
  ],
  [
   "Ba mô hình và cách tính dòng",
   "Buổi 02 · tr. 19–25, 48 | Floyd §1–9",
   "Một diode nối tiếp điện trở 1 kΩ và nguồn 5 V. Vì sao có người tính được 5 mA, người khác lại ra 4,3 mA?",
   "Trong một vòng kín, tổng điện áp rơi trên các linh kiện bằng điện áp nguồn. Điện trở R hạn chế dòng I theo định luật Ohm, VR = I × R. Chia volt cho kiloohm sẽ cho miliampe.|Diode lý tưởng khi dẫn là dây nối. Mô hình thực dùng sụt áp thuận 0,7 V với silicon. Mô hình hoàn chỉnh thêm điện trở thuận r′d và xét cả điện trở rò lớn khi phân cực nghịch.|Hãy giả sử diode dẫn rồi tính dòng. Nếu ra số âm, giả thiết dẫn thuận sai. Thay diode bằng hở mạch và kiểm tra lại điện áp. Giao điểm đường tải I = (VS − VD)/R với đặc tuyến diode là điểm làm việc Q.",
   "Khi dẫn, I = (VS − Vγ) / (R + r′d)",
   "Với nguồn 5 V, R = 1 kΩ và anode hướng về cực dương, mô hình lý tưởng cho I = 5/1 = 5 mA.|Mô hình thực dành 0,7 V cho diode. Điện trở nhận 4,3 V nên dòng là 4,3 mA.|Nếu r′d = 20 Ω thì tổng trở nhánh dẫn là 1,02 kΩ. Dòng còn 4,3/1,02 ≈ 4,22 mA.",
   "Khi diode ngắt, VAK do phần còn lại của mạch quyết định. Không tự gán 0,7 V.",
   [
    "Diode silicon dẫn theo mô hình thực. Nguồn 3,7 V, R = 1 kΩ nối tiếp. Dòng bằng bao nhiêu?",
    "3 mA",
    "3,7 mA",
    "0,7 mA",
    "3 A",
    "VR = 3,7 − 0,7 = 3 V.|I = 3 V / 1 kΩ = 3 mA."
   ],
   [
    "Nguồn 6 V cấp thuận qua 510 Ω. Vγ = 0,7 V và r′d = 20 Ω. Điểm Q (VD, I) là gì?",
    "0,9 V và 10 mA",
    "0,7 V và 10 mA",
    "0,9 V và 12 mA",
    "0 V và 11,76 mA",
    "I = (6 − 0,7)/(510 + 20) = 0,01 A.|VD = 0,7 + 0,01 × 20 = 0,9 V. Kiểm tra 0,9 + 0,01 × 510 = 6 V."
   ]
  ],
  [
   "Biến áp và chỉnh lưu bán kỳ",
   "Buổi 02 · tr. 27–33 | Floyd §2–1",
   "Làm sao biến một sóng sin đổi chiều liên tục thành dòng chỉ đi một chiều qua tải?",
   "Một nguồn DC thường gồm biến áp, chỉnh lưu, lọc và ổn áp. Với biến áp lý tưởng, số vòng dây quyết định tỉ số điện áp. Với sóng sin, điện áp hiệu dụng RMS nhân √2 cho điện áp đỉnh Vp.|Nối diode trước điện trở tải, anode về nguồn. Bán kỳ dương đủ lớn làm diode dẫn, bán kỳ âm bị chặn. Điện áp tải nhấp nhô nhưng không đổi dấu. Mỗi chu kỳ đầu vào cho một xung.|Với diode lý tưởng, lấy trung bình cả chu kỳ, kể cả nửa chu kỳ bằng 0, sẽ được Vp/π. Nếu tính đỉnh ra thực tế thì trừ sụt áp của một diode.",
   "U₂/U₁ = N₂/N₁   •   Vtb = Vđỉnh/π (lý tưởng)",
   "Biến áp 10 phần sơ cấp, 1 phần thứ cấp nhận 120 V RMS. Thứ cấp có 12 V RMS.|Đỉnh thứ cấp là 12√2 ≈ 16,97 V. Đỉnh tải với diode silicon là 16,97 − 0,7 ≈ 16,27 V.|Nếu đề yêu cầu trung bình theo mô hình lý tưởng, dùng 16,97/π ≈ 5,40 V.",
   "Đọc kỹ ký hiệu RMS và đỉnh. Không trừ 0,7 V trực tiếp vào số RMS để tìm đỉnh.",
   [
    "Chỉnh lưu bán kỳ lý tưởng với đỉnh vào 10 V. Điện áp trung bình trên tải là bao nhiêu?",
    "3,18 V",
    "6,37 V",
    "7,07 V",
    "10 V",
    "Chỉ một nửa sóng đi qua. Vtb = 10/π ≈ 3,18 V."
   ],
   [
    "Biến áp lý tưởng có Np/Ns = 5, đầu vào sin 50 V RMS, 60 Hz. Một diode Si chỉnh lưu bán kỳ. Đỉnh tải và tần số xung là bao nhiêu?",
    "13,44 V và 60 Hz",
    "9,3 V và 60 Hz",
    "14,14 V và 120 Hz",
    "12,74 V và 120 Hz",
    "Thứ cấp có 50/5 = 10 V RMS. Đỉnh là 10√2 ≈ 14,14 V.|Một diode làm mất 0,7 V, còn 13,44 V. Một xung mỗi chu kỳ nên tần số là 60 Hz."
   ]
  ],
  [
   "Chỉnh lưu toàn kỳ và cầu diode",
   "Buổi 02 · tr. 29–34 | Floyd §2–2",
   "Có cách nào dùng cả nửa âm của hình sin mà dòng qua tải vẫn cùng chiều?",
   "Ở cầu bốn diode, mỗi bán kỳ có một cặp diode dẫn. Khi nguồn đổi dấu, cặp dẫn đổi theo. Dòng đi qua tải vẫn cùng chiều nên phần âm được lật lên. Mỗi chu kỳ có hai đỉnh.|Mạch dùng biến áp có điểm giữa chỉ cần hai diode. Mỗi lần chỉ một diode dẫn, nhưng cũng chỉ một nửa cuộn thứ cấp cấp tải. Nếu đề cho điện áp hai đầu toàn cuộn thì chia đôi trước.|Với diode lý tưởng và đỉnh tải như nhau, trung bình toàn kỳ gấp hai bán kỳ. Trong mạch cầu thực, tổng sụt áp trên hai diode silicon khoảng 1,4 V.",
   "Vtb = 2Vđỉnh/π (lý tưởng)   •   fgợn = 2fnguồn",
   "Đỉnh toàn cuộn thứ cấp là 20 V. Với cầu, đỉnh tải ≈ 20 − 1,4 = 18,6 V.|Nếu thay bằng mạch có điểm giữa, đỉnh mỗi nửa cuộn là 10 V. Đỉnh tải ≈ 10 − 0,7 = 9,3 V.|Nguồn 50 Hz tạo ra 100 đỉnh mỗi giây trong cả hai trường hợp.",
   "Bốn diode trong cầu nhưng chỉ có hai diode trên đường dòng điện trong mỗi bán kỳ.",
   [
    "Nguồn 50 Hz qua cầu diode. Tần số xung trên tải là bao nhiêu?",
    "100 Hz",
    "50 Hz",
    "25 Hz",
    "200 Hz",
    "Hai nửa chu kỳ đều tạo xung cùng chiều. 2 × 50 = 100 Hz."
   ],
   [
    "Muốn đỉnh tải của cầu silicon bằng 15 V, điện áp sin RMS thứ cấp xấp xỉ bao nhiêu?",
    "11,60 V",
    "10,61 V",
    "16,40 V",
    "11,10 V",
    "Cộng trả sụt áp trên hai diode để có đỉnh thứ cấp 15 + 1,4 = 16,4 V.|Đổi sang RMS bằng cách chia √2, được 11,60 V."
   ]
  ],
  [
   "Điện áp nghịch cực đại PIV",
   "Buổi 02 · tr. 34–36 | Floyd §2–1, §2–2",
   "Vì sao cần kiểm tra cả diode đang khóa?",
   "PIV là điện áp nghịch lớn nhất mà mạch đặt lên một diode. Tìm nó bằng cách nhìn mạch tại đỉnh sóng, xác định các diode dẫn, rồi lấy điện thế K trừ A của diode khóa.|Với tải thuần trở, không tụ lọc và diode lý tưởng, PIV của mạch bán kỳ hay mạch cầu bằng đỉnh thứ cấp. Mạch có điểm giữa đặt hai đầu cuộn ở hai dấu trái nhau, nên PIV bằng hai lần đỉnh nửa cuộn.|Bài giảng gợi ý dự phòng 20% khi chọn mức chịu áp. Khi có tụ, điện áp giữ trên tụ có thể cộng vào điện áp nghịch, cần xét lại các nút.",
   "PIV = max(VK − VA)   •   Mức dự phòng ≈ 1,2 × PIV",
   "Mỗi nửa cuộn đạt 12 V đỉnh, lấy điểm giữa làm mốc 0 V. Một đầu ở +12 V và đầu kia ở −12 V.|Diode lý tưởng đang dẫn kéo cathode chung lên +12 V. Anode diode khóa ở −12 V.|PIV = 12 − (−12) = 24 V. Dự phòng 20% cho 28,8 V, có thể chọn mức 30 V hoặc cao hơn.",
   "PIV đo trên diode khóa. Đừng nhầm với điện áp đỉnh tải.",
   [
    "Cầu lý tưởng, tải trở không tụ, đỉnh thứ cấp 18 V. PIV mỗi diode là bao nhiêu?",
    "18 V",
    "9 V",
    "36 V",
    "16,6 V",
    "Cặp dẫn nối tải vào hai đầu thứ cấp nên diode khóa chịu toàn bộ 18 V ở đỉnh."
   ],
   [
    "Chỉnh lưu điểm giữa lý tưởng, tải trở, mỗi nửa cuộn 10 V RMS. Chọn mức thấp nhất đủ dự phòng 20% trong các đáp án.",
    "35 V",
    "30 V",
    "20 V",
    "15 V",
    "Mỗi nửa cuộn có đỉnh 10√2 V nên PIV = 20√2 ≈ 28,28 V.|Nhân 1,2 được 33,94 V. Mức 35 V đáp ứng."
   ]
  ],
  [
   "Tụ lọc và độ nhấp nhô",
   "Buổi 02 · tr. 37–43 | Floyd §2–3",
   "Giữa hai đỉnh sóng, ai tiếp tục cấp dòng cho tải?",
   "Tụ C mắc song song với tải RL tích điện gần đỉnh. Khi nguồn hạ, diode khóa và tụ xả qua tải. Đến lúc nguồn vượt điện áp tụ cộng sụt áp diode, tụ lại nạp. Lần nạp đầu có thể tạo dòng xung lớn vì tụ chưa có điện.|Độ gợn Vr(pp) là hiệu giữa đỉnh cao nhất và đáy kế tiếp của điện áp ra. Tăng C hoặc tăng RL giúp tụ xả chậm hơn. Trong công thức dưới đây, f là số xung sau chỉnh lưu mỗi giây.|Khi độ gợn nhỏ, coi đoạn xả gần thẳng. Lấy điện áp đỉnh sau chỉnh lưu trừ nửa độ gợn để ước tính VDC. Chia độ gợn cho VDC để có hệ số nhấp nhô theo bài giảng.",
   "Vr(pp) ≈ Vp/(f RL C)   •   r = Vr(pp)/VDC",
   "Cầu 50 Hz cho f = 100 Hz. Vp = 10 V, RL = 1 kΩ, C = 1000 µF = 0,001 F.|f RL C = 100 × 1000 × 0,001 = 100. Vậy Vr(pp) ≈ 0,1 V.|VDC ≈ 10 − 0,05 = 9,95 V. Hệ số r ≈ 0,1/9,95 ≈ 1,01%.",
   "Đổi µF sang F bằng cách nhân 10⁻⁶. Dùng tần số gợn, không mặc định dùng 50 Hz.",
   [
    "Giữ nguyên tải và tần số. Tăng điện dung gấp đôi thì độ gợn nhỏ thay đổi thế nào?",
    "Giảm còn một nửa",
    "Tăng gấp đôi",
    "Tăng gấp bốn",
    "Giữ nguyên",
    "C nằm ở mẫu của Vp/(f RL C). Khi C tăng gấp đôi, lượng điện áp mất đi giữa hai lần nạp giảm một nửa."
   ],
   [
    "Cầu 50 Hz, Vp sau chỉnh lưu 12 V, tải 600 Ω. C tối thiểu xấp xỉ bao nhiêu để độ gợn không quá 0,2 V?",
    "1000 µF",
    "500 µF",
    "2000 µF",
    "100 µF",
    "Cầu tạo 100 xung mỗi giây. C ≥ 12/(100 × 600 × 0,2) F.|C ≥ 0,001 F = 1000 µF."
   ]
  ],
  [
   "Ổn áp bằng diode Zener",
   "Buổi 02 · tr. 44–49 | Floyd §3–1, §3–2",
   "Tháo tải ra khỏi mạch ổn áp có thể làm dòng qua Zener tăng lên. Vì sao?",
   "Zener làm việc ở vùng đánh thủng nghịch được kiểm soát. Nối cathode về nút ra dương và anode xuống đất, song song với tải. Điện trở RS từ nguồn đến nút ra giới hạn tổng dòng.|Giả sử Zener giữ Vout ≈ VZ. Tính dòng qua RS rồi trừ dòng tải để tìm phần còn lại đi qua Zener. Hở tải khiến toàn bộ dòng qua RS dồn vào Zener.|Chỉ chấp nhận giả thiết nếu IZ thuộc khoảng cho phép từ IZK đến IZM. Nếu IZ âm, bỏ giả thiết ổn áp và thử tính cầu chia áp khi Zener ngắt. Kiểm tra công suất bằng P = U × I.",
   "IZ = (Vin − VZ)/RS − VZ/RL",
   "Dùng dữ kiện trang 49 và giả sử Vin = 32 V. VZ = 20 V, RS = 100 Ω, RL = 400 Ω. Khoảng cho phép 5–200 mA.|IRS = (32 − 20)/100 = 120 mA. Tải lấy 20/400 = 50 mA. IZ = 70 mA, nằm trong khoảng cho phép.|Hở tải thì IZ = 120 mA, vẫn hợp lệ. RS tỏa 12 × 0,12 = 1,44 W nên mức 2 W cao hơn giá trị tính được.",
   "Hở tải nghĩa là IL bằng 0. Dòng qua RS vẫn tồn tại nếu Zener còn ổn áp.",
   [
    "Dòng qua điện trở nối tiếp là 40 mA, tải lấy 15 mA. Dòng qua Zener bằng bao nhiêu?",
    "25 mA",
    "55 mA",
    "40 mA",
    "15 mA",
    "Tại nút ra, IRS = IL + IZ. Lấy 40 − 15 = 25 mA."
   ],
   [
    "VZ = 20 V, RS = 100 Ω, RL = 400 Ω. Để 5 mA ≤ IZ ≤ 200 mA, Vin nằm trong khoảng nào?",
    "25,5 đến 45 V",
    "20,5 đến 40 V",
    "25 đến 40 V",
    "20 đến 45 V",
    "Tải luôn lấy 50 mA nếu ổn áp, nên IRS nằm trong 55–250 mA.|Vin = 20 + 100 × IRS, với dòng tính bằng A. Hai biên là 25,5 và 45 V."
   ]
  ]
 ],
 [
  [
   "Ba chân của transistor",
   "Buổi 03 · tr. 8–14 | Floyd §4–1, §4–2",
   "Một dòng điện rất nhỏ có thể điều khiển dòng lớn hơn nhiều. Phần nào của transistor làm được điều đó?",
   "Transistor lưỡng cực (BJT) có ba vùng bán dẫn xếp theo thứ tự N–P–N hoặc P–N–P. Cực phát E (emitter) cung cấp hạt tải, cực nền B (base) là lớp rất mỏng ở giữa, cực thu C (collector) thu phần lớn hạt tải đi qua B.|Khi NPN khuếch đại, tiếp giáp B–E phân cực thuận. Electron từ E đi vào B. Chỉ một phần nhỏ tái hợp ở lớp nền mỏng và pha tạp nhẹ. Điện trường của tiếp giáp B–C phân cực nghịch kéo phần lớn điện tử còn lại về C. Vì vậy dòng nền nhỏ đi kèm dòng thu lớn.|Trên ký hiệu, chân có mũi tên là E. Mũi tên chỉ chiều dòng quy ước, hướng ra với NPN và hướng vào với PNP. Hai loại có chiều dòng và cực tính phân cực ngược nhau.",
   "VBE = VB − VE  ·  VCE = VC − VE  ·  VCB = VC − VB",
   "Giả sử đo các chân của NPN so với cùng mốc 0 V, được VE = 1 V, VB = 1,7 V và VC = 6 V.|Lấy điện thế chân đứng trước trừ chân đứng sau. VBE = 1,7 − 1 = 0,7 V, B–E đang phân cực thuận.|VCB = 6 − 1,7 = 4,3 V. Vùng N ở C cao thế hơn vùng P ở B nên B–C phân cực nghịch.|VCE = 6 − 1 = 5 V. Kiểm tra lại bằng VCB + VBE = 4,3 + 0,7 = 5 V.",
   "Mũi tên chỉ dòng quy ước. Electron trong NPN đi theo chiều ngược lại.",
   [
    "Trong ký hiệu BJT, chân mang mũi tên hướng ra xa cực nền là chân nào của loại nào?",
    "E của NPN",
    "C của NPN",
    "E của PNP",
    "B của PNP",
    "Tìm mũi tên để nhận ra cực phát E.|Hướng ra cho biết dòng quy ước đi ra khỏi E, đúng với NPN."
   ],
   [
    "PNP có VE = 5 V, VB = 4,3 V và VC = 1 V. Cặp (VBE, VCB) bằng bao nhiêu?",
    "(−0,7 V, −3,3 V)",
    "(+0,7 V, +3,3 V)",
    "(−0,7 V, −4 V)",
    "(+0,7 V, −3,3 V)",
    "VBE = VB − VE = 4,3 − 5 = −0,7 V.|VCB = VC − VB = 1 − 4,3 = −3,3 V. Giá trị −4 V thuộc về VCE."
   ]
  ],
  [
   "Dòng điện và hệ số α, β",
   "Buổi 03 · tr. 13–16, 20 | Floyd §4–2, §4–3",
   "Ở cực thu có dòng 2 mA trong khi cực nền chỉ nhận 20 µA. Phần dòng còn lại đến từ đâu?",
   "Với NPN đang khuếch đại, dòng quy ước đi vào C và B rồi cùng ra ở E. Nguồn cấp cho mạch cực thu cung cấp năng lượng. Dòng nền chỉ điều khiển lượng dòng đi qua cực thu.|Dùng độ lớn các dòng. Định luật nút cho IE = IC + IB. Lấy IC chia cho IB ta được hệ số khuếch đại dòng β. Lấy IC chia cho IE ta được α, luôn nhỏ hơn 1 khi IB dương.|Thay IC = βIB vào phương trình nút, ta có IE = (β + 1)IB. Chia IC cho IE rồi rút gọn IB để đổi qua lại giữa α và β.",
   "IE = IC + IB  ·  β = IC/IB  ·  α = β/(β + 1)  ·  β = α/(1 − α)",
   "Cho IC = 2 mA và IB = 20 µA. Vì 1 mA = 1 000 µA nên IB = 0,020 mA.|IE = 2 + 0,020 = 2,020 mA.|β = 2/0,020 = 100 và α = 2/2,020 ≈ 0,9901.|α gần 1 phù hợp với việc hầu hết dòng cực phát đi qua cực thu.",
   "β là tỉ số hai dòng cùng đơn vị. Dùng 2 mA chia thẳng cho số 20 tính bằng µA sẽ sai 1 000 lần.",
   [
    "NPN đang khuếch đại với β = 80 và IB = 25 µA. IC bằng bao nhiêu?",
    "2 mA",
    "2,025 mA",
    "0,32 mA",
    "20 mA",
    "Dùng IC = βIB = 80 × 25 = 2 000 µA.|Chia cho 1 000 được 2 mA. Nếu cộng thêm IB thì mới ra IE."
   ],
   [
    "Một BJT có α = 0,98 và IE = 5 mA. Tìm đồng thời IB và β.",
    "100 µA và 49",
    "100 µA và 50",
    "4,9 mA và 49",
    "20 µA và 98",
    "IC = αIE = 4,9 mA.|IB = IE − IC = 0,1 mA = 100 µA.|β = IC/IB = 4,9/0,1 = 49. Tỉ số IE/IB mới bằng 50."
   ]
  ],
  [
   "Nhận dạng CE, CB và CC",
   "Buổi 03 · tr. 17–26, 81–85 | Floyd §6–3, §6–4, §6–5",
   "Khi sơ đồ bị xoay hoặc vẽ lại, làm sao nhận ra ngay chân chung?",
   "Cứ đánh dấu chân nhận tín hiệu và chân lấy tín hiệu ra. Chân còn lại làm mốc chung cho hai cổng tín hiệu. Nguồn áp một chiều lý tưởng có điện áp không đổi nên khi chỉ xét phần biến thiên, nó tương đương dây nối xuống mass (mốc 0 V).|CE là cực phát chung, vào B và ra C. CB là cực nền chung, vào E và ra C. CC là cực thu chung, vào B và ra E. Buổi 03 cũng dùng EC và BC theo thứ tự tên chân trước, chữ chung sau.|Ở CE, khi điện áp vào tăng nhẹ, dòng thu tăng, sụt áp trên điện trở thu tăng và điện áp ra giảm. Ở CC, điện áp E bám theo B. Ở CB, tăng điện áp E khi B cố định làm dòng thu giảm nên điện áp C tăng.",
   "CE đảo pha 180°  ·  CB và CC cùng pha ở dải giữa  ·  Av = vout/vin",
   "Một tầng có C nối trực tiếp với nguồn +10 V, tín hiệu qua tụ vào B và lấy ra tại E.|Với tín hiệu xoay chiều ở dải giữa, coi các tụ ghép đủ lớn như dây dẫn.|C luôn ở +10 V trong mạch lý tưởng, tức phần biến thiên tại C bằng 0. Đây là chân chung.|Vậy tầng này là CC. Nếu VB tăng 10 mV, VE cũng tăng xấp xỉ 10 mV khi độ lợi gần 1.",
   "Chân nối nguồn DC vẫn có thể là chân chung của tín hiệu AC. Hãy tìm đường tín hiệu trước khi nhìn vị trí trên hình.",
   [
    "Một tầng nhận tín hiệu tại B và lấy ra tại C, còn E ở mass. Đây là cấu hình nào?",
    "CE",
    "CB",
    "CC",
    "Không có chân chung",
    "Hai chân dùng cho tín hiệu là B và C.|Chân còn lại là E, viết là CE hay EC trong bài giảng."
   ],
   [
    "Một tầng giữ B cố định đối với AC, nhận tín hiệu tại E và lấy ra tại C qua điện trở nối lên nguồn. Khi VE tăng nhẹ trong vùng tuyến tính, kết quả nào đúng?",
    "CB, VC tăng",
    "CB, VC giảm",
    "CE, VC giảm",
    "CC, VC tăng",
    "B là chân chung nên mạch thuộc loại CB.|VBE = VB − VE giảm, làm IC giảm.|Sụt áp ICRC giảm nên VC = VCC − ICRC tăng."
   ]
  ],
  [
   "Ngắt, khuếch đại và bão hòa",
   "Buổi 03 · tr. 32–39, 57–62 | Floyd §4–3, §4–5",
   "Nếu βIB dự đoán dòng lớn hơn cả mức nguồn và điện trở có thể cấp, chuyện gì xảy ra?",
   "Hãy xét NPN silic có E nối mass và điện trở RC từ nguồn dương VCC đến C. Khi B–E chưa đủ phân cực thuận, mô hình gần đúng cho IB và IC bằng 0. Đó là vùng ngắt, còn gọi là vùng ngưng.|Trong vùng tác động, B–E thuận và B–C nghịch. Có thể dùng VBE ≈ 0,7 V và IC ≈ βIB. Sau khi tính, cần kiểm tra lại VC > VB để bảo đảm B–C vẫn nghịch.|Khi cả B–E và B–C đều thuận, transistor bão hòa. Lúc bão hòa sâu, VCE thường được lấy xấp xỉ 0,2 V nếu đề không quy định khác. Lúc này nguồn và RC giới hạn dòng thu.",
   "IC(tác động) ≈ βIB  ·  IC(bão hòa) ≈ (VCC − VCEsat)/RC khi VE = 0",
   "Cho VCC = 5 V, RC = 1 kΩ, β = 100 và IB = 80 µA, E nối mass.|Thử giả thiết tác động. IC = 100 × 80 µA = 8 mA, khi đó VC = 5 − 8 × 1 = −3 V.|Kết quả vô lý với nguồn đơn này. Chuyển sang mô hình bão hòa với VCEsat = 0,2 V.|IC ≈ (5 − 0,2)/1 = 4,8 mA. Dùng V chia kΩ sẽ được mA.",
   "0,7 V và 0,2 V chỉ là số gần đúng của hai điện áp khác nhau. 0,7 V thường gắn với B–E, còn 0,2 V gắn với C–E khi bão hòa sâu.",
   [
    "NPN silic có VE = 0 V, VB = 0,7 V và VC = 4 V. Hai tiếp giáp cho thấy vùng nào?",
    "Tác động",
    "Ngắt",
    "Bão hòa sâu",
    "Đánh thủng ngược B–E",
    "B cao hơn E khoảng 0,7 V nên B–E thuận.|C cao hơn B nên B–C nghịch. Đây là điều kiện khuếch đại thuận."
   ],
   [
    "NPN có VE = 0 V, VCC = 10 V, RC = 2 kΩ, β = 120, IB = 50 µA. Nếu VCEsat = 0,2 V, dự đoán tốt nhất cho IC là gì?",
    "4,9 mA, bão hòa",
    "6 mA, tác động",
    "5 mA, tác động",
    "0 mA, ngắt",
    "Thử IC = 120 × 50 µA = 6 mA.|RC khi đó cần 12 V, vượt quá 10 V của nguồn.|Lấy VCEsat = 0,2 V nên IC ≈ 9,8/2 = 4,9 mA."
   ]
  ],
  [
   "Đường tải và điểm tĩnh Q",
   "Buổi 03 · tr. 27–31, 40–53 | Floyd §5–1",
   "Vì sao tín hiệu hình sin có thể bị cắt mất một đỉnh sau khi qua tầng khuếch đại?",
   "Với E nối mass, nguồn VCC chia điện áp cho RC và transistor. Hễ IC tăng thì VCE phải giảm. Trên đồ thị có trục ngang VCE và trục đứng IC, mọi cặp giá trị thỏa phương trình mạch nằm trên một đường thẳng gọi là đường tải DC.|Giữ IB không đổi và tìm giao điểm giữa đặc tuyến ra ứng với IB đó và đường tải. Đây là điểm tĩnh Q khi chưa có tín hiệu xoay chiều. Trên họ đường đặc tuyến, chuyển sang đường IB lớn hơn thường làm Q đi lên và sang trái.|Nếu không có tải AC bổ sung, tín hiệu làm điểm làm việc tức thời dịch qua lại quanh Q trên cùng đường tải. Muốn tránh cắt đỉnh, cả hai phía phải còn đủ khoảng dao động. Với sóng sin, biên độ đỉnh bằng nửa giá trị đỉnh–đỉnh.",
   "VCE = VCC − ICRC  ·  Q = (VCEQ, ICQ)  ·  Vđỉnh = Vpp/2",
   "Với VCC = 12 V, RC = 2 kΩ và E nối mass, đặt IC = 0 thì VCE = 12 V. Đây là giao điểm với trục ngang.|Đặt VCE = 0 thì IC = 12/2 = 6 mA. Nối hai giao điểm để có đường tải lý tưởng.|Chọn IB = 20 µA và β = 100 trong vùng tác động. ICQ = 2 mA, VCEQ = 12 − 2 × 2 = 8 V.|Từ 8 V lên mức ngắt 12 V chỉ còn 4 V. Một tín hiệu ra đòi tăng 5 V so với Q sẽ bị cắt phía trên.",
   "Đường tải cho biết các cặp dòng và áp có thể có. Cần thêm điều kiện phân cực mới xác định được đúng một điểm Q.",
   [
    "VCC = 9 V, RC = 3 kΩ, E nối mass. Đường tải cắt trục IC tại đâu nếu đặt VCE = 0?",
    "3 mA",
    "9 mA",
    "0 mA",
    "27 mA",
    "Ở giao điểm này, toàn bộ 9 V đặt trên RC.|IC = 9 V/3 kΩ = 3 mA."
   ],
   [
    "Một tầng CE có Q tại VCEQ = 3 V. Trong mô hình giới hạn từ 0,2 V đến 10 V, biên độ đỉnh–đỉnh lớn nhất của sóng sin đối xứng quanh Q là bao nhiêu?",
    "5,6 Vpp",
    "2,8 Vpp",
    "9,8 Vpp",
    "14 Vpp",
    "Phía giảm còn 3 − 0,2 = 2,8 V và phía tăng còn 10 − 3 = 7 V.|Sóng đối xứng bị giới hạn bởi phía hẹp hơn, tức 2,8 V đỉnh.|Nhân đôi biên độ đỉnh được 5,6 Vpp."
   ]
  ],
  [
   "BJT làm công tắc",
   "Buổi 03 · tr. 76–79 | Floyd §4–5",
   "Đưa xung cao vào B nhưng lại thấy xung thấp ở C. Mạch có bị mắc ngược không?",
   "Xét công tắc NPN có E nối mass, B nhận Vin qua RB và C nối nguồn qua RC. Điện áp ra đo ở C. Vin thấp làm BJT ngắt, gần như không có dòng qua RC nên C được kéo lên VCC.|Khi Vin đủ cao, dòng qua RB kích transistor bão hòa và kéo C xuống gần 0 V. Ở đầu ra, mỗi khoảng cao của xung vào trở thành khoảng thấp. Muốn vẽ dạng sóng, giữ nguyên thời điểm đổi mức và thay giá trị điện áp từng đoạn.|Để kiểm tra mức cao có đủ mạnh, tính dòng mà tải cần khi bão hòa rồi chia cho β để ước lượng dòng nền tối thiểu theo mô hình bài tập. Khi xét nhiều giá trị β, dùng β nhỏ nhất để kiểm tra.",
   "IB ≈ (Vin − 0,7 V)/RB khi dẫn  ·  IB cần ≈ ICsat/β  ·  Vout = VC",
   "Dùng số liệu buổi 03 trang 78 với VCC = 5 V, RB = 68 kΩ, RC = 0,82 kΩ và β = 125. Giả sử VCEsat = 0,2 V.|Vin = 0 V cho IB ≈ 0. Transistor ngắt và Vout ≈ 5 V.|Vin = 5 V cho IB ≈ 4,3/68 = 0,0632 mA. Dự đoán βIB ≈ 7,90 mA.|Tải chỉ cần ICsat ≈ 4,8/0,82 = 5,85 mA. Transistor bão hòa nên Vout ≈ 0,2 V, gần 0 V như dạng xung lý tưởng.",
   "Chỉ kết luận mức ra thấp gần 0 V sau khi kiểm tra dòng nền. Nếu thiếu dòng, transistor có thể vẫn ở vùng tác động.",
   [
    "Ở công tắc NPN có E nối mass, C nối +5 V qua RC, không tải ngoài, Vout tại C bằng bao nhiêu khi BJT ngắt?",
    "Gần 5 V",
    "Gần 0 V",
    "Gần 0,7 V",
    "Gần 0,2 V",
    "IC gần bằng 0 nên trên RC gần như không có sụt áp.|C ở gần mức nguồn 5 V."
   ],
   [
    "Công tắc NPN có E nối mass, Vin cao 3,3 V, VBE = 0,7 V, β tối thiểu 50. Tải cần 10 mA khi bão hòa. Theo điều kiện βIB ≥ 10 mA, RB lớn nhất là bao nhiêu?",
    "13 kΩ",
    "16,5 kΩ",
    "26 kΩ",
    "260 Ω",
    "Dòng B cần ít nhất 10 mA/50 = 0,2 mA.|Điện áp trên RB là 3,3 − 0,7 = 2,6 V.|RB tối đa = 2,6/0,2 = 13 kΩ. RB lớn hơn làm dòng B giảm dưới mức yêu cầu."
   ]
  ]
 ],
 [
  [
   "Phân cực cố định",
   "Buổi 03 · tr. 32–35, 58–62 | Floyd §4–3, §5–3",
   "Có hai điện trở và ba dòng điện. Nên bắt đầu giải từ đâu?",
   "Phân cực là tạo các điện áp và dòng một chiều để chọn điểm làm việc Q. Trong mạch NPN phân cực cố định, E nối mass, B nhận nguồn VBB qua RB, C nhận nguồn VCC qua RC. Nếu cả hai điện trở cùng nối lên một nguồn thì VBB = VCC.|Bắt đầu từ vòng B–E. Trừ sụt áp B–E ra khỏi nguồn để biết điện áp trên RB, rồi dùng định luật Ohm tính IB. Giả sử đang tác động để tìm IC và IE. Cuối cùng xét vòng C–E để tính VC và kiểm tra VC > VB.|Nếu β thay đổi mà IB gần như giữ nguyên, IC có thể thay đổi đáng kể. Đây là lý do cần kiểm tra lại điểm Q khi thay transistor.",
   "IB = (VBB − VBE)/RB  ·  IC = βIB  ·  VCE = VCC − ICRC khi VE = 0",
   "Buổi 03 trang 32 cho VBB = 6 V, VCC = 9 V, RB = 22 kΩ, RC = 220 Ω, VBE = 0,7 V và β = 90.|IB = (6 − 0,7)/22 ≈ 0,2409 mA. Giữ thêm chữ số để tránh sai số làm tròn.|IC ≈ 90 × 0,2409 = 21,68 mA, IE ≈ 21,92 mA.|Đổi 220 Ω = 0,220 kΩ. VCE = 9 − 21,68 × 0,220 ≈ 4,23 V. VCB = 4,23 − 0,7 = 3,53 V, hợp với vùng tác động. Làm tròn IB sớm về 0,24 mA sẽ ra VCE ≈ 4,25 V như slide.",
   "Nếu RB nối sang một nguồn riêng, dùng đúng nguồn đó để tính IB. VCC chỉ thay được VBB khi hai nhánh chung nguồn.",
   [
    "E nối mass, RB = 100 kΩ từ +5,7 V đến B, VBE = 0,7 V. Dòng nền là bao nhiêu?",
    "50 µA",
    "57 µA",
    "5 µA",
    "0,5 mA",
    "Điện áp trên RB là 5,7 − 0,7 = 5 V.|IB = 5/100 = 0,05 mA = 50 µA."
   ],
   [
    "NPN phân cực cố định có E nối mass, RB và RC cùng nối lên 10 V. Cần ICQ = 2 mA, VCEQ = 6 V, β = 100 và VBE = 0,7 V. Chọn cặp nào?",
    "RB = 465 kΩ, RC = 2 kΩ",
    "RB = 500 kΩ, RC = 2 kΩ",
    "RB = 465 kΩ, RC = 3 kΩ",
    "RB = 46,5 kΩ, RC = 2 kΩ",
    "VCEQ = 6 V lớn hơn VB nên dùng IB = 2/100 = 0,02 mA.|RB = (10 − 0,7)/0,02 = 465 kΩ.|RC phải chịu 10 − 6 = 4 V, vậy RC = 4/2 = 2 kΩ."
   ]
  ],
  [
   "Ổn định dòng bằng RE",
   "Buổi 03 · tr. 63–65 | Floyd §5–3",
   "Vì sao thêm một điện trở dưới chân E lại giúp giảm sự thay đổi của dòng thu?",
   "Giữ RB nối từ VCC tới B, thêm RE từ E xuống mass. Khi IE tăng, VE = IERE tăng. Do đó phần điện áp còn lại để đẩy dòng qua RB giảm, kéo IB và IC giảm theo. Đây là hồi tiếp âm.|Viết tổng điện áp vòng vào, VCC = IBRB + VBE + IERE. Trong vùng tác động, IE = (β + 1)IB. Thay vào rồi nhóm các hạng chứa IB để thấy RE ảnh hưởng đến dòng nền mạnh gấp β + 1 lần một điện trở cùng giá trị đặt ở B.|Ở vòng ra, tính riêng VC và VE rồi lấy hiệu. Tránh nhầm điện áp chân C so với mass với điện áp giữa hai chân C và E.",
   "IB = (VCC − VBE)/[RB + (β + 1)RE]  ·  VCE = VCC − ICRC − IERE",
   "Cho VCC = 10,7 V, VBE = 0,7 V, RB = 99 kΩ, RE = 1 kΩ, RC = 0,5 kΩ và β = 100.|IB = 10/(99 + 101 × 1) = 0,05 mA. Do đó IC = 5 mA và IE = 5,05 mA.|VE = 5,05 V, VB = 5,75 V và VC = 10,7 − 5 × 0,5 = 8,2 V.|VC > VB nên giả thiết đúng. VCE = 8,2 − 5,05 = 3,15 V.",
   "Dòng qua RE là IE. Chỉ thay bằng IC khi đã chấp nhận gần đúng và β đủ lớn.",
   [
    "Khi IE = 2 mA, RE = 680 Ω nối xuống mass và VBE = 0,7 V, VB là bao nhiêu?",
    "2,06 V",
    "1,36 V",
    "0,66 V",
    "0,7 V",
    "VE = 2 mA × 0,68 kΩ = 1,36 V.|VB = VE + VBE = 1,36 + 0,7 = 2,06 V."
   ],
   [
    "NPN có RB = 100 kΩ và RC = 1 kΩ cùng nối lên 10,7 V, RE = 1 kΩ xuống mass, β = 99 và VBE = 0,7 V. Dùng IE = (β + 1)IB để tìm VCE.",
    "0,75 V",
    "5,75 V",
    "0,80 V",
    "5,70 V",
    "IB = 10/(100 + 100 × 1) = 0,05 mA, IC = 4,95 mA và IE = 5 mA.|VE = 5 V, VB = 5,7 V và VC = 10,7 − 4,95 = 5,75 V. VC vẫn cao hơn VB một chút.|VCE = 5,75 − 5 = 0,75 V. Gần ranh giới này, việc làm tròn IE thành IC có ảnh hưởng rõ."
   ]
  ],
  [
   "Cầu phân áp và Thévenin",
   "Buổi 03 · tr. 66–68, 71–74 | Floyd §5–2",
   "Khi gắn BJT vào giữa hai điện trở chia áp, điện áp tại nút giữa có còn như lúc để hở?",
   "R1 nối từ VCC đến B, R2 nối từ B xuống mass. Khi chưa gắn transistor, điện áp tại B bằng điện áp trên R2. Gắn transistor vào, dòng IB rẽ khỏi cầu nên VB giảm. Nếu IB rất nhỏ so với dòng R2, có thể coi cầu cứng và bỏ qua sự giảm này.|Để tính cả ảnh hưởng của IB, thay cầu bằng nguồn Thévenin VTH nối tiếp RTH. VTH là điện áp khi hở B. Đặt nguồn áp lý tưởng về 0 V thì hai đầu xa của R1 và R2 đều ở mass, do đó RTH = R1 ∥ R2 = R1R2/(R1 + R2).|Vòng vào trở về bài có RE với nguồn VTH và điện trở RTH. Vòng ra vẫn dùng VCC. Kiểm tra chéo bằng VB = VTH − IBRTH = VE + VBE.",
   "VTH = VCC·R2/(R1 + R2)  ·  IB = (VTH − VBE)/[RTH + (β + 1)RE]",
   "Buổi 03 trang 72–73 có VCC = 10 V, R1 = 10 kΩ, R2 = 5,6 kΩ, RC = 1 kΩ, RE = 0,56 kΩ, β = 100 và VBE ≈ 0,7 V.|Tính VTH ≈ 3,590 V và RTH ≈ 3,590 kΩ. Nếu bỏ qua tải ở B, IE ≈ (3,590 − 0,7)/0,56 = 5,16 mA.|Khi tính cả IB, ta có IB ≈ 2,890/(3,590 + 101 × 0,56) = 0,0480 mA. Suy ra IC ≈ 4,80 mA, IE ≈ 4,85 mA.|VCE ≈ 10 − 4,804 × 1 − 4,852 × 0,56 = 2,48 V. Nếu dùng IC ≈ IE như slide, giá trị xấp xỉ là 2,43 V.",
   "RTH có đơn vị điện trở. Nếu R1 và R2 tính bằng kΩ thì kết quả RTH cũng là kΩ, kể cả khi con số tình cờ trùng với VTH.",
   [
    "R1 = 30 kΩ nối từ +12 V đến B và R2 = 10 kΩ từ B xuống mass. Khi tháo BJT, VTH là bao nhiêu?",
    "3 V",
    "9 V",
    "4 V",
    "6 V",
    "Hai điện trở mắc nối tiếp khi không có dòng nền.|VTH là áp trên R2 nên VTH = 12 × 10/(30 + 10) = 3 V."
   ],
   [
    "NPN có VCC = 12 V, R1 trên 30 kΩ, R2 dưới 10 kΩ, RE = 1 kΩ, RC = 2 kΩ, β = 99, VBE = 0,7 V. Khi tính tải của B, VB gần nhất với giá trị nào?",
    "2,84 V",
    "3,00 V",
    "2,14 V",
    "3,16 V",
    "VTH = 3 V và RTH = 30 × 10/40 = 7,5 kΩ.|IB = (3 − 0,7)/(7,5 + 100) ≈ 0,0214 mA.|VB = 3 − 0,0214 × 7,5 ≈ 2,84 V. VC ≈ 7,76 V nên giả thiết tác động phù hợp."
   ]
  ],
  [
   "Hồi tiếp từ cực thu",
   "Buổi 03 · tr. 69–70 | Floyd §5–3",
   "Dời đầu trên của RB từ nguồn sang chân C. Tại sao lúc này phải tính lại dòng qua RC?",
   "Trong mạch này, RC nối từ nguồn xuống C, RB nối từ C về B, còn RE nối E xuống mass. Tại nút C, dòng qua RC tách thành dòng IC đi vào transistor và dòng IB đi qua RB. Vậy dòng qua RC bằng IC + IB = IE.|Khi IC tăng, sụt áp trên RC tăng và VC giảm. Nguồn cấp dòng cho B chính là nút C nên IB giảm, chống lại xu hướng tăng ban đầu. Đó là cơ chế hồi tiếp từ cực thu.|Đi theo vòng từ nguồn qua RC, RB, B–E rồi RE. Tổng sụt áp là IE(RC + RE) + IBRB + VBE. Thay IE = (β + 1)IB để giải. Khi β lớn, bài giảng có thể dùng β thay cho β + 1.",
   "IB = (VCC − VBE)/[RB + (β + 1)(RC + RE)]  ·  VCE = VCC − IE(RC + RE)",
   "Cho VCC = 10,7 V, VBE = 0,7 V, β = 99, RC = 1 kΩ, RE = 0,5 kΩ, RB = 100 kΩ nối từ C tới B.|IB = 10/[100 + 100 × (1 + 0,5)] = 0,040 mA. Vậy IC = 3,96 mA và IE = 4 mA.|VC = 10,7 − 4 × 1 = 6,7 V và VE = 4 × 0,5 = 2 V. VCE = 4,7 V.|Kiểm tra bằng đường khác. VB = 2 + 0,7 = 2,7 V nên (VC − VB)/RB = 4/100 = 0,04 mA.",
   "Đừng áp dụng công thức phân cực cố định cho RB nối từ C về B. Điện áp đầu trên RB lúc này là VC và thay đổi theo dòng.",
   [
    "RB nối từ C về B. Nếu dòng qua RC là 3,03 mA và IB = 30 µA thì IC bằng bao nhiêu?",
    "3,00 mA",
    "3,06 mA",
    "3,03 mA",
    "2,73 mA",
    "Dòng qua RC chia làm hai nhánh IC và IB.|Đổi IB = 0,03 mA rồi lấy 3,03 − 0,03 = 3,00 mA."
   ],
   [
    "NPN có E nối mass, RC = 2 kΩ từ +8,7 V đến C và RB = 200 kΩ từ C về B. Cho β = 99 và VBE = 0,7 V. Tính VC khi giữ cả IB trong dòng qua RC.",
    "4,7 V",
    "4,74 V",
    "0,78 V",
    "8,0 V",
    "RE bằng 0 nên IB = (8,7 − 0,7)/(200 + 100 × 2) = 0,02 mA.|Dòng qua RC là IE = 100 × 0,02 = 2 mA.|VC = 8,7 − 2 × 2 = 4,7 V. Dùng riêng IC = 1,98 mA cho RC sẽ ra 4,74 V."
   ]
  ],
  [
   "Từ điểm Q đến tín hiệu nhỏ",
   "Buổi 03 · tr. 75, 81–87 · Buổi 04 · tr. 3–5 | Floyd §6–1, §6–2",
   "Một tín hiệu chỉ vài milivôn đi qua mạch có nguồn 12 V. Hai mức điện áp này liên quan thế nào?",
   "Xét tín hiệu tại B như một dao động nhỏ quanh giá trị nền. Ví dụ VB = 2 V và phần biến thiên đỉnh 10 mV thì điện áp tức thời chạy từ 1,99 V đến 2,01 V. Phân tích DC xác định nền, còn phân tích AC tìm phần biến thiên.|Ở trạng thái xác lập DC, tụ ghép và tụ nối tắt cực phát là mạch hở. Tính IE tại Q trước. Sang mạch AC ở dải giữa, coi các tụ đủ lớn là dây dẫn và đặt nguồn áp DC lý tưởng về mass. Thay BJT bằng mô hình tín hiệu nhỏ quanh Q.|Điện trở động r′e mô tả sự thay đổi của tiếp giáp B–E. Dòng tĩnh càng lớn thì r′e càng nhỏ. Buổi 04 và Floyd dùng 25 mV, buổi 03 trang 87 dùng 26 mV. Chọn theo đề và giữ nhất quán suốt bài.",
   "r′e ≈ 25 mV/IE  ·  rπ ≈ βac·r′e  ·  ic ≈ βac·ib",
   "Dùng mạch buổi 04 trang 4, VCC = 12 V, R1 = 22 kΩ, R2 = 6,8 kΩ, RE = 560 Ω, RC = 1 kΩ, βDC = 150 và βac = 160.|Mở các tụ. VTH ≈ 2,833 V, RTH ≈ 5,194 kΩ. Lấy VBE = 0,7 V, IB = (2,833 − 0,7)/(5,194 + 151 × 0,56) ≈ 0,02377 mA.|IE ≈ 3,589 mA, IC ≈ 3,565 mA, VE ≈ 2,01 V, VB ≈ 2,71 V và VC ≈ 8,43 V. Q ở vùng tác động.|Sang AC, r′e = 25 mV/3,589 mA ≈ 6,97 Ω. Khi E ở mass AC, điện trở nhìn vào B xấp xỉ 160 × 6,97 ≈ 1,12 kΩ.",
   "RE là linh kiện ngoài có giá trị ghi trên sơ đồ. r′e là điện trở bên trong suy ra từ dòng tĩnh. Tụ nối tắt RE không loại bỏ r′e.",
   [
    "Dùng quy ước 25 mV của buổi 04. Nếu IE = 2,5 mA thì r′e bằng bao nhiêu?",
    "10 Ω",
    "10 kΩ",
    "0,1 Ω",
    "62,5 Ω",
    "r′e = 25 mV/2,5 mA.|Hai tiền tố mili triệt tiêu nên kết quả là 10 Ω."
   ],
   [
    "Tầng CE có E ở mass AC, IE = 2 mA, βDC = 90 và βac = 120. Dùng 25 mV. Điện trở nhìn vào riêng chân B là bao nhiêu?",
    "1,50 kΩ",
    "1,125 kΩ",
    "1,56 kΩ",
    "12,5 Ω",
    "r′e = 25/2 = 12,5 Ω.|Điện trở nhìn vào B dùng hệ số tín hiệu nhỏ βac.|Rin(base) ≈ 120 × 12,5 = 1 500 Ω. Chưa ghép song song điện trở phân cực."
   ]
  ],
  [
   "Độ lợi áp của tầng CE",
   "Buổi 03 · tr. 88–96 · Buổi 04 · tr. 5–9 | Floyd §6–3",
   "Tháo tụ mắc song song RE, điện áp một chiều gần như giữ nguyên nhưng tín hiệu ra nhỏ hẳn. Vì sao?",
   "Khi điện áp B tăng, dòng C tăng và điện áp C giảm. Vì thế độ lợi áp có dấu âm nếu đo từ B đến C. Một số slide chỉ ghi độ lớn của độ lợi, lúc vẽ sóng phải khôi phục chiều đảo pha.|Tụ nối tắt RE đủ lớn ở dải giữa giữ E gần như cố định đối với AC. Nếu tháo tụ, VE thay đổi cùng chiều với VB, làm phần biến thiên VBE nhỏ lại. Ký hiệu Ru là phần điện trở cực phát còn tham gia mạch AC. Ru bằng 0 khi tụ nối tắt toàn bộ RE, bằng RE khi không có tụ.|Nếu có tải RL qua tụ ghép ở C, điện trở thu đối với AC là Rc = RC ∥ RL. Khi không tải, Rc = RC. Các công thức sau dùng mô hình gần đúng với β lớn và bỏ qua điện trở ra nội tại của transistor.",
   "Av ≈ −Rc/(r′e + Ru)  ·  Rc = RC ∥ RL  ·  vout = Av·vb",
   "Cho RC = 2 kΩ, RL = 2 kΩ, r′e = 10 Ω và RE = 90 Ω. Hai điện trở thu và tải song song cho Rc = 1 kΩ.|Không có tụ nối tắt, Ru = 90 Ω nên Av ≈ −1 000/(10 + 90) = −10.|Thêm tụ đủ lớn song song RE làm Ru ≈ 0, vậy Av ≈ −1 000/10 = −100.|Nếu vb tức thời tăng 2 mV và Q còn đủ khoảng dao động, vout giảm 200 mV trong trường hợp có tụ.",
   "Chỉ bỏ phần RE thực sự bị tụ nối tắt trong mạch AC. Khi tính Q ở DC, toàn bộ RE vẫn có mặt.",
   [
    "CE không tải có RC = 1,2 kΩ, r′e = 12 Ω, E ở mass AC. Độ lợi áp có dấu bằng bao nhiêu?",
    "−100",
    "+100",
    "−0,01",
    "+0,01",
    "Đổi 1,2 kΩ = 1 200 Ω.|Av ≈ −1 200/12 = −100. Dấu âm biểu thị đảo pha."
   ],
   [
    "CE có RC = 3 kΩ, RL = 6 kΩ ghép qua tụ, r′e = 10 Ω. Tụ cực phát chỉ nối tắt một phần RE, còn 40 Ω tham gia AC. Nếu vb tăng 5 mV, vout biến thiên thế nào trong vùng tuyến tính?",
    "Giảm 200 mV",
    "Tăng 200 mV",
    "Giảm 300 mV",
    "Giảm 1 V",
    "Rc = 3 ∥ 6 = 2 kΩ.|Av ≈ −2 000/(10 + 40) = −40.|vout = −40 × 5 mV = −200 mV. Dùng riêng RC sẽ cho độ lớn quá cao."
   ]
  ],
  [
   "Trở kháng và độ lợi công suất",
   "Buổi 03 · tr. 83, 91–96 · Buổi 04 · tr. 5–8, 14 | Floyd §6–3",
   "Vì sao nguồn phát 10 mV mà khi nối vào mạch, chân B chỉ còn nhận được 5 mV?",
   "Nguồn tín hiệu có thể có điện trở nối tiếp Rs. Khi ghép với trở vào Rin của mạch, chúng tạo thành cầu chia áp. Muốn biết điện áp thực sự đến B, trước hết phải tính Rin.|Với CE phân cực bằng cầu chia áp, hai điện trở R1 và R2 cùng nối về mass AC. Chúng song song với điện trở nhìn riêng vào B, xấp xỉ βac(r′e + Ru). Để ước lượng trở ra của tầng, bỏ tải ngoài, đặt tín hiệu vào bằng 0. Trong mô hình đơn giản, Rout ≈ RC.|Khi tính độ lợi dòng cấp tải, dùng dòng qua RL và dòng đi vào cả tầng. Với tải thuần trở, độ lợi công suất là tích độ lớn hai độ lợi đo trên cùng cặp cổng. Nếu đề định nghĩa dòng ra là dòng thu, phải dùng ic thay cho dòng tải.",
   "Rin = R1 ∥ R2 ∥ Rin(base)  ·  vb = vs·Rin/(Rs + Rin)  ·  Ap = ∣Av∣·∣Ai∣",
   "Xét CE có R1 = R2 = 20 kΩ, βac = 100, r′e = 10 Ω và Ru = 90 Ω. Vậy Rin(base) ≈ 100 × 100 = 10 kΩ.|Rin = 20 ∥ 20 ∥ 10 = 5 kΩ. Với Rs = 5 kΩ và vs = 10 mV hiệu dụng, vb = 5 mV và iin = 5 mV/5 kΩ = 1 µA.|Nếu RC = RL = 2 kΩ, ∣Av∣ ≈ 1 000/100 = 10. Điện áp hiệu dụng trên tải là 50 mV.|Dòng tải = 50 mV/2 kΩ = 25 µA. Vậy ∣Ai∣ = 25 và Ap = 10 × 25 = 250.",
   "βac là tỉ số ic/ib trong transistor. Độ lợi dòng của cả tầng còn tùy phần dòng đi qua mạng phân cực và tải.",
   [
    "Tầng CE có R1 = R2 = 12 kΩ và Rin(base) = 6 kΩ. Rin của cả tầng là bao nhiêu?",
    "3 kΩ",
    "6 kΩ",
    "12 kΩ",
    "30 kΩ",
    "Hai điện trở 12 kΩ song song cho 6 kΩ.|Ghép tiếp song song với 6 kΩ nhìn vào B, ta được 3 kΩ."
   ],
   [
    "Đo trên cùng cặp cổng của một tầng CE có Rin = 3 kΩ, tải RL = 1,5 kΩ và ∣Av∣ = 20. Nếu Ai tính theo dòng tải chia dòng vào cả tầng, độ lợi công suất bằng bao nhiêu?",
    "800",
    "400",
    "200",
    "40",
    "∣Ai∣ = (vout/RL)/(vin/Rin) theo độ lớn của điện áp hiệu dụng.|Thay số, ∣Ai∣ = 20 × 3/1,5 = 40.|Ap = ∣Av∣ × ∣Ai∣ = 20 × 40 = 800. Chỉ bình phương độ lợi áp khi trở hai cổng đang xét bằng nhau."
   ]
  ],
  [
   "Tầng CC bám điện áp",
   "Buổi 04 · tr. 10–12, 15 | Floyd §6–4",
   "Nếu độ lợi áp nhỏ hơn 1, vì sao vẫn dùng tầng cực thu chung để khuếch đại?",
   "CC lấy tín hiệu ra tại E. Điện áp E bám theo B vì VBE chỉ thay đổi ít với tín hiệu nhỏ. Ở DC, E thấp hơn B khoảng 0,7 V với NPN silic đang dẫn. Với phần biến thiên AC, tín hiệu ra cùng pha và gần bằng tín hiệu vào.|Đặt Re là điện trở ngoài từ E xuống mass trong mạch AC. Nếu tải RL nối qua tụ thì Re = RE ∥ RL. Ở DC, tụ ghép tải hở nên chỉ dùng RE. Với β lớn, điện trở nhìn vào B xấp xỉ βac(r′e + Re).|Mạch có thể nhận tín hiệu từ nguồn chỉ cấp được ít dòng rồi cấp dòng lớn hơn cho tải. Đó là chức năng tầng đệm. Khi có cầu phân áp, vẫn phải ghép song song R1 và R2 lúc tính trở vào cả tầng.",
   "Re = RE ∥ RL  ·  Av ≈ Re/(r′e + Re)  ·  Rin(base) ≈ βac(r′e + Re)",
   "Giải mạch buổi 04 trang 15 với C nối +5,5 V, R1 = 10 kΩ, R2 = 4,7 kΩ, RE = 1 kΩ, βDC = 90, βac = 100, VBE = 0,7 V, không tải ngoài.|VTH ≈ 1,759 V, RTH ≈ 3,197 kΩ. IB ≈ (1,759 − 0,7)/(3,197 + 91 × 1) ≈ 11,24 µA. Suy ra IE ≈ 1,023 mA và IC ≈ 1,011 mA.|VE ≈ 1,023 V, VB ≈ 1,723 V, VC = 5,5 V. Dùng 25 mV, r′e ≈ 24,45 Ω.|Av ≈ 1 000/(1 000 + 24,45) = 0,976. Rin(base) ≈ 102,45 kΩ nhưng Rin = 3,197 ∥ 102,45 ≈ 3,10 kΩ.|Nếu lấy dòng ra là dòng qua RE, ∣Ai∣ ≈ 0,976 × 3,10/1 ≈ 3,03 và Ap ≈ 2,95.",
   "Đừng trừ 0,7 V khỏi biên độ của tín hiệu nhỏ. Sụt áp này dùng cho mức DC giữa B và E.",
   [
    "Tầng CC có Av = 0,98. Nếu tín hiệu tại B tăng thêm 20 mV trong vùng tuyến tính, E thay đổi thế nào?",
    "Tăng 19,6 mV",
    "Giảm 19,6 mV",
    "Giảm 680 mV",
    "Tăng 20,4 mV",
    "Đây là phần biến thiên AC nên nhân với độ lợi.|0,98 × 20 mV = 19,6 mV. Dấu dương cho biết E tăng cùng chiều B."
   ],
   [
    "CC có RE = 470 Ω, tải RL = 470 Ω qua tụ đủ lớn, r′e = 15 Ω và βac = 100. Cặp Av và Rin(base) nào phù hợp nhất?",
    "0,94 và 25 kΩ",
    "0,97 và 48,5 kΩ",
    "−0,94 và 25 kΩ",
    "0,94 và 1,5 kΩ",
    "Tính Re = 470 ∥ 470 = 235 Ω cho tín hiệu AC.|Av ≈ 235/(235 + 15) = 0,94.|Rin(base) ≈ 100 × 250 = 25 kΩ. Bỏ qua RL sẽ làm cả hai giá trị lớn hơn."
   ]
  ]
 ],
 [
  [
   "Ba cực của JFET",
   "Buổi 05 · tr. 3–12, 17–20 | Floyd §7–1, §7–2",
   "Làm sao điều chỉnh dòng qua một kênh dẫn khi gần như không có dòng đi vào chân điều khiển?",
   "Hình dung một ống mềm có thể bị ép hẹp từ hai bên. Trong JFET kênh n, hai đầu ống là cực máng D và cực nguồn S. Cực cổng G điều khiển bề rộng kênh bằng điện trường. Các vùng tiếp giáp với cổng thuộc loại p. JFET kênh p có cấu trúc đảo lại.|Khi VDS dương, electron đi từ S đến D nên dòng quy ước đi từ D đến S. Hạ điện thế G xuống dưới S làm tiếp giáp cổng phân cực nghịch. Vùng nghèo mở rộng vào kênh, làm dòng máng ID giảm. Dòng cổng IG rất nhỏ nên dòng qua S gần bằng dòng qua D.|Khi VDS đủ lớn, đầu kênh gần D thắt lại và ID gần như ổn định. Đây là vùng bão hòa dùng để khuếch đại. Nếu làm VGS âm đến mức ngắt VGS(off), ID mới giảm về gần 0.",
   "VGS = VG − VS  ·  VDS = VD − VS  ·  IG ≈ 0  ·  ID ≈ IS",
   "Giả sử đo được VG = 1 V, VS = 3 V và VD = 9 V so với đất.|Lấy S làm mốc, ta có VGS = 1 − 3 = −2 V và VDS = 9 − 3 = 6 V.|Với JFET kênh n có VGS(off) = −5 V, cổng đang phân cực nghịch và kênh vẫn dẫn.|Mức VDS bắt đầu bão hòa xấp xỉ VGS − VGS(off) = 3 V. Ở 6 V, linh kiện đã trong vùng bão hòa nếu chưa đánh thủng.",
   "VG dương so với đất vẫn có thể cho VGS âm. Luôn trừ điện thế tại S.",
   [
    "Cực nào của JFET điều khiển độ rộng kênh?",
    "Cổng G",
    "Máng D",
    "Nguồn S",
    "Cực nền B",
    "Điện thế cổng so với nguồn quyết định độ rộng vùng nghèo.|Kênh dẫn nối hai cực D và S."
   ],
   [
    "JFET kênh n có VGS(off) = −4 V. Đo được VG = 2 V, VS = 3 V, VD = 5 V. Mạch còn thiếu bao nhiêu VDS để vừa chạm vùng bão hòa?",
    "1 V",
    "2 V",
    "3 V",
    "Đã bão hòa",
    "VGS = −1 V và VDS hiện bằng 2 V.|Ngưỡng thắt kênh phía máng là −1 − (−4) = 3 V.|Nếu giữ VGS cố định, VDS cần tăng thêm 1 V."
   ]
  ],
  [
   "Tính dòng bằng phương trình Shockley",
   "Buổi 05 · tr. 17–22 | Buổi 06 · tr. 1 | Floyd §7–2",
   "Nếu cổng đi được nửa quãng đường từ 0 V đến điện áp ngắt, dòng máng còn một nửa hay một phần tư?",
   "Trên đồ thị đặc tuyến máng, mỗi đường ứng với một VGS. Đọc ID ở đoạn gần nằm ngang của từng đường rồi ghép các điểm đó, ta có đặc tuyến truyền đạt ID theo VGS. Tại VGS = 0, dòng trong vùng này là IDSS.|Với JFET kênh n trong vùng bão hòa, lấy VGS từ VGS(off) đến 0 V. Tính phần còn lại 1 − VGS/VGS(off), rồi bình phương trước khi nhân với IDSS. Đi hết nửa khoảng điện áp chỉ còn một phần tư dòng.|Nếu đề cho VPo là độ lớn dương của điện áp thắt kênh, hãy đặt VGS(off) = −VPo trước khi thế số.",
   "ID = IDSS × [1 − VGS/VGS(off)]²",
   "Dùng đồ thị trang 20 với IDSS = 12 mA, VGS(off) = −5 V và VGS = −2 V.|Tỉ số hai điện áp âm là (−2)/(−5) = 0,4.|Tính ID = 12 × (1 − 0,4)² = 4,32 mA.|Kiểm tra trên đường VGS = −2 V. Giá trị 4,32 mA ứng với đoạn bão hòa từ VDS khoảng 3 V trở lên.",
   "Nếu VGS âm hơn điện áp ngắt, mô hình cho ID ≈ 0. Bình phương một số âm ngoài miền áp dụng sẽ tạo ra dòng giả.",
   [
    "JFET kênh n bão hòa có IDSS = 8 mA và VGS(off) = −4 V. Khi VGS = −2 V, ID bằng bao nhiêu?",
    "2 mA",
    "4 mA",
    "6 mA",
    "8 mA",
    "VGS/VGS(off) = 0,5.|Nhân 8 mA với 0,5² = 0,25 để được 2 mA."
   ],
   [
    "JFET kênh n bão hòa có IDSS = 1,65 mA, VPo = 2 V. Nếu VGS + VPo = 0,63 V thì ID xấp xỉ bao nhiêu?",
    "164 µA",
    "520 µA",
    "774 µA",
    "1 370 µA",
    "VGS = 0,63 − 2 = −1,37 V và VGS(off) = −2 V.|Phần trong ngoặc là 1 − 1,37/2 = 0,315.|ID = 1,65 × 0,315² ≈ 0,164 mA = 164 µA."
   ]
  ],
  [
   "Tự phân cực và chọn nghiệm",
   "Buổi 05 · tr. 23–28, 41 | Buổi 06 · tr. 3 | Floyd §7–3, §8–2",
   "Chỉ có nguồn dương, làm sao tạo ra VGS âm cho JFET kênh n?",
   "Phân cực nghĩa là đặt điện áp và dòng một chiều trước khi đưa tín hiệu vào. Với phân cực cố định, nối S xuống đất và đưa một điện áp âm qua RG tới G. Khi IG ≈ 0, RG gần như không gây sụt áp.|Với tự phân cực, G về đất qua RG còn S về đất qua RS. Dòng ID nâng điện thế S lên nên VGS tự âm. Nếu ID tăng, VGS âm hơn, khiến dòng có xu hướng giảm lại.|Khi tính điểm tĩnh Q, coi các tụ là hở mạch. Thế VGS vào phương trình Shockley, chọn nghiệm đúng miền rồi kiểm tra VDS còn đủ lớn để bão hòa. Cặp ID và VDS này mô tả Q.",
   "VGS = −ID × RS  ·  VDS = VDD − ID × (RD + RS)",
   "Cho IDSS = 8 mA, VGS(off) = −4 V, RD = RS = 1 kΩ, VDD = 12 V. Đặt x là trị số ID theo mA.|Vì mA nhân kΩ được V nên VGS = −x V. Ta có x = 8(1 − x/4)².|Khai triển thành x² − 10x + 16 = 0. Hai nghiệm là 2 và 8.|Loại 8 vì VGS = −8 V vượt quá mức ngắt. Với 2 mA, VGS = −2 V và VDS = 12 − 2 × 2 = 8 V, lớn hơn mức cần thiết 2 V.",
   "Khi RS khác 0, VD và VDS khác nhau. Điện áp rơi trên RS cũng phải được trừ khỏi nguồn.",
   [
    "JFET tự phân cực có G nối đất qua RG, ID = 8 mA và RS = 1 kΩ. Tính VGS khi bỏ qua IG.",
    "−8 V",
    "+8 V",
    "0 V",
    "−0,008 V",
    "VG ≈ 0 V, còn VS = 8 mA × 1 kΩ = 8 V.|Lấy VG trừ VS được −8 V."
   ],
   [
    "Mạch tự phân cực có IDSS = 9 mA, VGS(off) = −3 V, RS = 2 kΩ, RD = 1 kΩ và VDD = 12 V. Nghiệm Q nào đúng trong vùng bão hòa?",
    "1 mA và 9 V",
    "2,25 mA và 5,25 V",
    "1 mA và 11 V",
    "3 mA và 3 V",
    "Đặt x = ID theo mA. Ta có x = 9(1 − 2x/3)², tức 4x² − 13x + 9 = 0.|Hai nghiệm là 1 và 2,25. Nghiệm lớn làm VGS = −4,5 V, thấp hơn ngưỡng ngắt.|Với x = 1, VDS = 12 − 1 × 3 = 9 V, thỏa điều kiện bão hòa."
   ]
  ],
  [
   "Phân cực bằng cầu chia áp",
   "Buổi 05 · tr. 29–31 | Buổi 06 · tr. 4, 6 | Floyd §7–3",
   "Cổng được nối về nguồn dương qua một cầu điện trở. JFET kênh n vẫn phân cực nghịch bằng cách nào?",
   "Đọc từ trên xuống. R1 nối VDD với G, R2 nối G xuống đất. Vì dòng cổng gần bằng 0, dòng qua hai điện trở gần bằng nhau. Điện áp trên R2 chính là VG.|Điện trở RS nâng VS lên cao hơn VG. Đặt VGS = VG − ID × RS rồi giải cùng phương trình Shockley. Khi đã biết ID, có thể tính trực tiếp VS, VD và VDS.|Nguồn dòng là một cách phân cực khác. Nếu đề đã cho dòng nguồn IS và coi IG = 0, dùng ID = IS để tính các điện áp trước.",
   "VG = VDD × R2/(R1 + R2)  ·  VGS = VG − ID × RS",
   "Bài 6 buổi 06 cho VDD = 18 V, R1 = 110 MΩ, R2 = 10 MΩ, RD = 1,8 kΩ, RS = 0,75 kΩ, IDSS = 6 mA và VGS(off) = −3 V.|VG = 18 × 10/120 = 1,5 V. Đặt x = ID theo mA để viết VGS = 1,5 − 0,75x theo V.|Shockley cho x = 6(1,5 − 0,25x)². Giải phương trình 0,375x² − 5,5x + 13,5 = 0 được 3,117 và 11,55.|Loại 11,55 vì lớn hơn IDSS khi VGS âm. Giữ ID ≈ 3,117 mA, suy ra VGS ≈ −0,838 V.|VDS = 18 − 3,117 × 2,55 ≈ 10,05 V. Giá trị này lớn hơn mức bão hòa khoảng 2,16 V.",
   "Tử số của công thức chia áp là điện trở từ G xuống đất. Đổi vị trí R1 và R2 sẽ làm thay đổi hoàn toàn điểm tĩnh.",
   [
    "R1 = 3 MΩ nối từ 12 V tới G, R2 = 1 MΩ nối G xuống đất. Bỏ qua dòng cổng, VG bằng bao nhiêu?",
    "3 V",
    "4 V",
    "9 V",
    "12 V",
    "Hai điện trở có tổng 4 MΩ.|Phần điện áp trên R2 là 12 × 1/4 = 3 V."
   ],
   [
    "Cho VDD = 24 V, R1 trên = 5,6 MΩ, R2 dưới = 1 MΩ, RD = RS = 2,7 kΩ và ID = 2,5 mA. Tìm lần lượt VGS và VDS khi IG ≈ 0.",
    "−3,11 V và 10,5 V",
    "3,64 V và 17,25 V",
    "−6,75 V và 10,5 V",
    "−3,11 V và 17,25 V",
    "VG = 24/6,6 ≈ 3,64 V. VS = 2,5 × 2,7 = 6,75 V.|VGS ≈ 3,64 − 6,75 = −3,11 V.|VD = 24 − 6,75 = 17,25 V và VDS = 17,25 − 6,75 = 10,5 V."
   ]
  ],
  [
   "Khuếch đại nguồn chung",
   "Buổi 05 · tr. 21 | Buổi 06 · tr. 1–4 | Floyd §7–2, §8–1, §8–2",
   "Điện áp vào tăng một chút mà điện áp ra lại giảm. Dấu âm xuất hiện ở đâu?",
   "Tại điểm tĩnh Q, độ truyền dẫn gm cho biết ID đổi bao nhiêu khi VGS thay đổi một lượng nhỏ. Nếu gm = 3 mS, tăng 1 mV ở cổng làm dòng máng tăng khoảng 3 µA khi S cố định.|Ở dải giữa, coi tụ ghép đủ lớn là dây nối và nguồn DC là đất xoay chiều. Với S nối đất xoay chiều, thay JFET bằng nguồn dòng gm × vgs từ D đến S và điện trở rd song song. Dòng tăng làm sụt áp trên RD tăng, nên điện áp ở D giảm.|Ký hiệu ∥ nghĩa là mắc song song. Trở kháng vào xấp xỉ RG hoặc R1 ∥ R2. Trở kháng ra xấp xỉ RD ∥ rd. Khi gắn tải RL, tính thêm RL song song ở đầu ra.",
   "gm = (−2IDSS/VGS(off)) × [1 − VGS/VGS(off)]  ·  Av ≈ −gm × (RD ∥ rd ∥ RL)",
   "Bài 3 buổi 06 có S nối đất, VGS = −1 V, VGS(off) = −4 V, IDSS = 10 mA, VDD = 15 V và RD = 1,5 kΩ.|ID = 10 × 0,75² = 5,625 mA nên VDS ≈ 6,56 V, đủ để bão hòa.|gm = (20/4) × 0,75 = 3,75 mS. Bỏ qua rd và tải ngoài, Av ≈ −3,75 × 1,5 = −5,625.|Với vi = +20 mV, thành phần xoay chiều ở đầu ra vo ≈ −112,5 mV. Dạng sóng đảo pha với đầu vào.",
   "Công thức trên cần S ở đất xoay chiều. Nếu RS không có tụ nối tắt, phản hồi qua RS làm giảm độ lợi.",
   [
    "Mạch nguồn chung có S nối đất, gm = 2 mS, RD = 3 kΩ, bỏ qua tải và rd. Độ lợi áp gần bằng bao nhiêu?",
    "−6",
    "+6",
    "−1,5",
    "−0,006",
    "1 mS × 1 kΩ = 1.|Av ≈ −2 × 3 = −6 vì ngõ ra tại D đảo pha."
   ],
   [
    "Mạch nguồn chung có S nối đất, gm = 4 mS, RD = RL = 2 kΩ, rd rất lớn. Nguồn tín hiệu 30 mV qua 100 kΩ cấp cho trở vào 200 kΩ. Điện áp tín hiệu ra là bao nhiêu?",
    "−80 mV",
    "−120 mV",
    "−160 mV",
    "+80 mV",
    "Cầu chia ở đầu vào cho vi = 30 × 200/300 = 20 mV.|Tải hiệu dụng là 2 ∥ 2 = 1 kΩ nên Av ≈ −4.|vo = −4 × 20 = −80 mV."
   ]
  ],
  [
   "D-MOSFET và kênh có sẵn",
   "Buổi 05 · tr. 32–35 | Buổi 06 · tr. 7 | Floyd §7–4, §7–5, §7–6",
   "Cổng được cách điện bằng một lớp oxit. Vì sao điện áp đặt lên nó vẫn điều khiển được dòng điện?",
   "Lớp SiO₂ chặn dòng điện một chiều ở cổng nhưng điện trường vẫn tác động lên hạt tải trong kênh. D-MOSFET có sẵn kênh dẫn giữa D và S, nên với VDS đủ lớn, VGS = 0 vẫn cho dòng IDSS.|Ở loại kênh n, VGS âm đẩy electron ra khỏi kênh, làm dòng giảm. VGS dương hút thêm electron, làm dòng tăng. Đó là hai chế độ nghèo và tăng cường. Trong vùng bão hòa, ta dùng dạng phương trình bình phương giống JFET theo mô hình của bài.|Muốn phân cực ở VGS = 0, hãy kiểm tra cả G và S có cùng điện thế DC hay không. Chỉ nối G xuống đất vẫn chưa đủ nếu có RS.",
   "ID = IDSS × [1 − VGS/VGS(off)]²  ·  Khi VG = VS thì ID = IDSS trong vùng bão hòa",
   "Bài 7 buổi 06 có G nối đất qua 1 MΩ, RS = 0,43 kΩ, RD = 1,2 kΩ, VDD = 14 V, IDSS = 6 mA và VGS(off) = −1 V.|Đặt x = ID theo mA. Suy ra VGS = −0,43x theo V và x = 6(1 − 0,43x)².|Giữ nghiệm x ≈ 1,26. Nghiệm còn lại làm VGS thấp hơn −1 V.|Ta được VS ≈ 0,542 V, VGS ≈ −0,542 V, VD ≈ 12,49 V và VDS ≈ 11,95 V.",
   "D-MOSFET kênh n có thể cho ID lớn hơn IDSS khi VGS dương. Đừng loại nghiệm chỉ dựa vào tên IDSS.",
   [
    "D-MOSFET kênh n trong vùng bão hòa có G và S cùng nối đất. Với IDSS = 4 mA, ID bằng bao nhiêu?",
    "4 mA",
    "0 mA",
    "2 mA",
    "8 mA",
    "Hai cực cùng điện thế nên VGS = 0.|Kênh có sẵn và dòng ở điểm này bằng IDSS."
   ],
   [
    "D-MOSFET kênh n có IDSS = 4 mA, VGS(off) = −2 V, S nối đất và VG = +1 V. Với VDD = 15 V, RD = 1 kΩ, VDS bằng bao nhiêu theo mô hình bình phương?",
    "6 V",
    "11 V",
    "14 V",
    "9 V",
    "VGS = +1 V nên dòng tăng lên 4 × [1 − 1/(−2)]² = 9 mA.|Sụt áp trên RD là 9 V nên VDS = 15 − 9 = 6 V.|VDS lớn hơn 1 − (−2) = 3 V, phù hợp giả thiết bão hòa."
   ]
  ],
  [
   "E-MOSFET và điện áp ngưỡng",
   "Buổi 05 · tr. 36–41 | Floyd §7–4, §7–5, §7–6",
   "Với E-MOSFET kênh n, bao nhiêu phần điện áp cổng thực sự góp vào công thức tính dòng?",
   "E-MOSFET kênh n không có sẵn kênh dẫn liên tục khi VGS = 0. Khi VGS vượt ngưỡng Vth, điện trường tạo kênh dẫn. Phần vượt ngưỡng VGS − Vth quyết định dòng trong mô hình bão hòa.|Tìm hằng số K từ cặp thông số ID(on), VGS(on). Sau đó mới dùng VGS do mạch phân cực tạo ra. Mô hình này coi ID ≈ 0 dưới ngưỡng và chỉ dùng phương trình bình phương khi VDS ≥ VGS − Vth > 0.|Ở mạch hồi tiếp từ D về G qua RG, nếu dòng cổng và dòng qua vôn kế đều không đáng kể thì RG gần như không sụt áp. Khi ấy VG ≈ VD và VGS ≈ VDS.",
   "K = ID(on)/[VGS(on) − Vth]²  ·  ID = K × (VGS − Vth)²",
   "Trang 39 cho ID(on) = 200 mA ở 4 V, Vth = 2 V, S nối đất. Suy ra K = 200/(4 − 2)² = 50 mA/V².|Cầu chia có R1 trên = 100 kΩ, R2 dưới = 15 kΩ, VDD = 24 V. Ta được VGS = 24 × 15/115 ≈ 3,1304 V.|ID ≈ 50 × (3,1304 − 2)² ≈ 63,9 mA.|Với RD = 200 Ω, VDS ≈ 24 − 0,0639 × 200 = 11,22 V. Kết quả lớn hơn 1,13 V nên mô hình phù hợp.",
   "VGS(on) là điện áp thử của nhà sản xuất. Dùng điện áp thực tế của mạch để tính ID tại Q.",
   [
    "E-MOSFET kênh n có Vth = 2 V, K = 5 mA/V² và VDS = 10 V. Tại VGS = 1 V, mô hình lý tưởng cho ID bao nhiêu?",
    "0 mA",
    "5 mA",
    "10 mA",
    "45 mA",
    "So sánh VGS với ngưỡng trước khi bình phương.|1 V thấp hơn 2 V nên mô hình coi linh kiện ngắt."
   ],
   [
    "Mạch hồi tiếp từ D đến G qua 10 MΩ có S nối đất, nguồn 15 V và RD = 4,7 kΩ. Vôn kế lý tưởng đo được VG = 5 V. Bỏ qua IG, ID gần bằng bao nhiêu?",
    "2,13 mA",
    "1,06 mA",
    "3,19 mA",
    "0,5 µA",
    "Dòng qua điện trở hồi tiếp gần bằng 0 nên VD ≈ VG = 5 V.|RD chịu điện áp 15 − 5 = 10 V.|ID ≈ 10/4,7 = 2,13 mA."
   ]
  ]
 ],
 [
  [
   "Vòng hở và bão hòa",
   "Buổi 08 · tr. 3–7, 15–20, 27–28 · Buổi 12 · tr. 3 | Floyd §12–1, §12–2",
   "Chỉ chênh nhau một phần mười milivôn, sao hai đầu vào lại tạo được hàng chục vôn ở đầu ra?",
   "Nhìn tam giác OpAmp, tìm hai chân tín hiệu (+) và (−) bên trái cùng chân ra ở đỉnh. Hai chân nguồn cấp năng lượng cho mạch, đôi khi được lược đi trên hình. Dấu (+) và (−) ở đầu vào cho biết chiều tác động lên đầu ra.|Khi chưa có đường đưa tín hiệu ra trở lại đầu vào, mạch làm việc vòng hở. Lấy điện áp chân (+) trừ điện áp chân (−), rồi nhân với độ lợi vòng hở Aₒₗ. Cả hai điện áp đều đo so với cùng mốc 0 V.|Nếu kết quả vượt mức ra cho phép, đầu ra dừng ở mức giới hạn theo đúng dấu. Đó là bão hòa. Trên đồ thị, các đỉnh sóng bị cắt phẳng. Với linh kiện thực, giới hạn còn phụ thuộc vào tải.",
   "Vd = V₊ − V₋    •    Vout = Aₒₗ × Vd khi chưa bão hòa",
   "Ở ví dụ buổi 08, Aₒₗ = 10⁵, chân (−) nối đất và chân (+) nhận sóng sin biên độ 100 µV. Giả sử giới hạn ra là ±5 V.|Tại đỉnh dương, 100 µV = 0,0001 V. Nhân 10⁵ được 10 V nên đầu ra chỉ đạt +5 V.|Đầu ra vừa chạm giới hạn khi độ lớn Vd = 5/10⁵ = 50 µV. Trong khoảng từ −50 đến +50 µV, nó vẫn theo dạng sin.|Ở đỉnh âm, đầu ra dừng tại −5 V. Khoảng cách từ đáy đến đỉnh là 5 − (−5) = 10 V.",
   "Đọc riêng điện áp nguồn và biên độ ra cực đại. Một OpAmp cấp nguồn ±15 V có thể chỉ cho ra đến ±12 V.",
   [
    "V₊ = 12 mV, V₋ = 15 mV. Điện áp vi sai Vd bằng bao nhiêu?",
    "−3 mV",
    "+3 mV",
    "27 mV",
    "−27 mV",
    "Đặt điện áp chân (+) trước trong phép trừ.|Vd = 12 − 15 = −3 mV. Cả hai đầu vào đều dương nhưng hiệu vẫn âm."
   ],
   [
    "Sóng sin vi sai đối xứng có biên độ 0,15 mV. Với Aₒₗ = 80 000, nguồn ±15 V và giới hạn ra ±12 V, điện áp ra đỉnh–đỉnh là bao nhiêu?",
    "24 V",
    "12 V",
    "30 V",
    "15 V",
    "Đổi 0,15 mV thành 0,00015 V. Đỉnh dương đạt 80 000 × 0,00015 = 12 V.|Đỉnh âm đạt −12 V. Lấy cực đại trừ cực tiểu, ta có 12 − (−12) = 24 V."
   ]
  ],
  [
   "Tín hiệu chung và sai số",
   "Buổi 08 · tr. 21–26, 29–31 · Buổi 09 · tr. 13–15 | Floyd §12–2, §12–6",
   "Nếu hai dây cảm biến cùng bắt một nhiễu 50 mV, tín hiệu chênh lệch nhỏ giữa chúng có còn đọc được không?",
   "Thử cộng 50 mV vào cả hai số của một phép trừ. Hiệu của chúng vẫn giữ nguyên. OpAmp lý tưởng cũng loại bỏ phần giống nhau ở hai ngõ vào. Phần có ích là chênh lệch Vd. Phần chung Vcm là trung bình hai điện áp.|OpAmp thực khuếch đại phần vi sai với độ lợi Ad và để lọt một phần tín hiệu chung với độ lợi Acm. Tỉ số CMRR càng cao thì mạch càng giỏi loại bỏ phần chung. Đổi tỉ số điện áp sang decibel bằng 20 lần logarit cơ số 10.|Hai chân vào thực còn hút hoặc cấp những dòng nhỏ. Với hai dòng cùng hướng, trung bình là dòng phân cực, độ chênh tuyệt đối là dòng bù. Điện áp bù VOS là hiệu điện áp cần đặt giữa hai đầu vào để đưa đầu ra về 0 V trong điều kiện đo.",
   "CMRR = Ad / độ lớn Acm    •    CMRR(dB) = 20 log₁₀(CMRR)",
   "Hai điện áp 102 mV và 100 mV có hiệu 2 mV và phần chung 101 mV.|Nhiễu cùng tăng thêm 50 mV làm hai điện áp thành 152 và 150 mV. Hiệu vẫn là 2 mV.|Nếu Ad = 100 000 và Acm = 0,5 thì CMRR = 100 000/0,5 = 200 000.|Đổi sang dB được 20 log₁₀(200 000) ≈ 106 dB.",
   "CMRR mô tả tỉ số hai độ lợi. Muốn so sánh phần tín hiệu và phần nhiễu ở đầu ra, còn phải biết biên độ từng phần ở đầu vào.",
   [
    "Hai dòng đi vào OpAmp là 70 nA và 90 nA. Dòng phân cực trung bình và dòng bù lần lượt bằng bao nhiêu?",
    "80 nA và 20 nA",
    "160 nA và 20 nA",
    "20 nA và 80 nA",
    "80 nA và 10 nA",
    "Trung bình hai dòng là (70 + 90)/2 = 80 nA.|Độ lớn chênh lệch là 90 − 70 = 20 nA."
   ],
   [
    "Độ lợi vi sai là 200 000 và CMRR bằng 100 dB. Nếu chỉ có tín hiệu chung 2 mV, biên độ đầu ra là bao nhiêu? Bỏ qua sai số khác.",
    "4 mV",
    "2 mV",
    "0,004 mV",
    "0,4 V",
    "Đổi ngược từ dB, CMRR = 10^(100/20) = 100 000.|Độ lợi đồng pha có độ lớn 200 000/100 000 = 2.|Nhân với 2 mV được 4 mV."
   ]
  ],
  [
   "Khuếch đại không đảo",
   "Buổi 09 · tr. 3–8, 11, 22 | Floyd §12–3 đến §12–5",
   "Làm sao buộc OpAmp chỉ khuếch đại 5 lần trong khi bản thân nó có thể khuếch đại tới 100 000 lần?",
   "Đưa Vin vào chân (+). Nối Rf từ đầu ra về chân (−), Ri từ chân (−) xuống đất. Khi đầu ra tăng, điện áp chân (−) cũng tăng. Chênh lệch hai chân nhỏ lại và hạn chế mức tăng ban đầu. Đó là hồi tiếp âm.|Trong vùng tuyến tính với hồi tiếp âm ổn định, có thể coi hai điện áp đầu vào bằng nhau và dòng vào mỗi chân bằng 0. Cầu chia áp cho V₋ = Vout × Ri/(Ri + Rf). Đặt V₋ ≈ Vin rồi giải ra Vout.|Nếu nối thẳng đầu ra về chân (−) và bỏ Ri, ta có mạch theo áp. Mạch đệm này có độ lợi 1, trở kháng vào cao và trở kháng ra thấp. Nhờ vậy, cảm biến yếu có thể điều khiển tải mà ít bị sụt áp.",
   "Acl ≈ 1 + Rf/Ri    •    Vout ≈ Acl × Vin",
   "Cần đổi 0,4 V thành 2 V cùng dấu. Chọn mạch không đảo vì tín hiệu giữ nguyên dấu.|Độ lợi cần là 2/0,4 = 5. Suy ra Rf/Ri = 5 − 1 = 4.|Chọn Ri = 10 kΩ, tính Rf = 40 kΩ.|Kiểm tra ngược, 2 × 10/(10 + 40) = 0,4 V tại chân (−), khớp với chân (+).",
   "Hai chân có điện áp gần bằng nhau nhưng giữa chúng không có dây nối. Khi đầu ra bão hòa, cần bỏ giả thiết V₊ ≈ V₋.",
   [
    "Mạch không đảo tuyến tính có Rf = 30 kΩ, Ri = 10 kΩ và Vin = 0,5 V. Vout là bao nhiêu?",
    "2 V",
    "1,5 V",
    "−1,5 V",
    "−2 V",
    "Tính độ lợi 1 + 30/10 = 4.|Nhân 4 với 0,5 V được 2 V cùng dấu."
   ],
   [
    "Mạch không đảo dùng Ri = 2 kΩ và cho phép đầu ra đến ±9 V. Để tín hiệu vào đỉnh 1,5 V vừa chạm giới hạn, cần chọn Rf bằng bao nhiêu?",
    "10 kΩ",
    "12 kΩ",
    "8 kΩ",
    "6 kΩ",
    "Tính độ lợi tại giới hạn bằng 9/1,5 = 6.|Từ 1 + Rf/Ri = 6 suy ra Rf = 5 × 2 kΩ = 10 kΩ."
   ]
  ],
  [
   "Khuếch đại đảo",
   "Buổi 09 · tr. 9–15, 22 | Floyd §12–4 đến §12–6",
   "Chân vào gần như không nhận dòng. Vậy dòng qua điện trở đầu vào đi đâu?",
   "Nối chân (+) xuống đất. Vin đi qua Ri đến chân (−), còn Rf nối từ đó tới đầu ra. Nhờ hồi tiếp âm khi mạch tuyến tính, chân (−) gần 0 V. Ta gọi nút này là đất ảo.|Dòng Vin/Ri đi tới nút đất ảo rồi đi tiếp qua Rf vì dòng vào OpAmp gần bằng 0. Do đó Vin/Ri = (0 − Vout)/Rf. Muốn kéo dòng đi từ nút 0 V qua Rf, đầu ra phải âm khi Vin dương.|Nguồn tín hiệu nhìn thấy trở kháng vào xấp xỉ Ri. Với nguồn áp lý tưởng, có thể nối chân (+) qua điện trở Ri song song Rf xuống đất để giảm sai số do hai dòng phân cực gần bằng nhau.",
   "Acl ≈ −Rf/Ri    •    Rb = Ri × Rf / (Ri + Rf)",
   "Cho Vin = 0,2 V, Ri = 10 kΩ, Rf = 40 kΩ và mạch đang tuyến tính.|Dòng qua Ri là 0,2 V/10 kΩ = 20 µA. Cùng dòng đó đi qua Rf.|Điện áp giảm trên Rf là 20 µA × 40 kΩ = 0,8 V. Bắt đầu từ 0 V nên Vout = −0,8 V.|Nếu cần cân bằng điện trở ở hai chân, chọn Rb = 10 × 40/(10 + 40) = 8 kΩ.",
   "Đất ảo có điện thế gần 0 V nhưng không phải đường thoát dòng xuống đất. Khi viết phương trình nút phải tính dòng hồi tiếp.",
   [
    "Mạch đảo tuyến tính có Ri = 5 kΩ, Rf = 20 kΩ. Với Vin = −0,3 V, đầu ra là bao nhiêu?",
    "+1,2 V",
    "−1,2 V",
    "+1,5 V",
    "−0,075 V",
    "Độ lợi là −20/5 = −4.|Nhân −4 với −0,3 V được +1,2 V."
   ],
   [
    "Hai tầng đảo tuyến tính mắc nối tiếp. Tầng đầu có Ri = 10 kΩ, Rf = 30 kΩ. Tầng sau có Ri = 5 kΩ. Muốn biến 0,2 V thành +3 V, cần Rf tầng sau bằng bao nhiêu?",
    "25 kΩ",
    "20 kΩ",
    "75 kΩ",
    "15 kΩ",
    "Tầng đầu cho −3 × 0,2 = −0,6 V.|Tầng sau cần độ lợi 3/(−0,6) = −5.|Giải −Rf/5 kΩ = −5, được Rf = 25 kΩ."
   ]
  ],
  [
   "Băng thông và tốc độ",
   "Buổi 08 · tr. 32 · Buổi 09 · tr. 16–19 | Floyd §12–2, §12–7, §12–8",
   "Mạch cho kết quả đúng khi đo bằng điện áp một chiều. Vì sao sóng nhanh lại nhỏ đi hoặc bị méo?",
   "Băng thông cho biết mạch khuếch đại được một dải tần rộng đến đâu. Tại tần số cắt cao, độ lợi điện áp còn khoảng 70,7% so với giá trị ở tần số thấp. Với OpAmp có một cực trội, tăng độ lợi không đảo thường làm giảm băng thông theo cùng tỉ lệ.|Tích độ lợi và băng thông được gọi là GBW. Dùng độ lợi dạng số lần để chia GBW. Nếu đề cho độ lợi theo dB, đổi về số lần trước.|Tốc độ thay đổi điện áp ra cực đại gọi là slew rate, ký hiệu SR. Đầu ra cần thời gian để đi từ mức thấp lên mức cao. Ngay cả khi chưa vượt giới hạn điện áp, cạnh xung vẫn có thể bị nghiêng.",
   "BW ≈ GBW/Acl (không đảo)    •    Δt tối thiểu = độ lớn ΔVout / SR",
   "Giả sử GBW = 2 MHz và độ lợi không đảo là 20. Băng thông xấp xỉ 2 000 kHz/20 = 100 kHz.|Muốn mở rộng lên 200 kHz với cùng linh kiện, giảm độ lợi còn 10.|Nếu SR = 0,5 V/µs và đầu ra cần đi từ −2 V đến +2 V, mức thay đổi là 4 V.|Thời gian chuyển mức ít nhất là 4/0,5 = 8 µs.",
   "Đừng lấy riêng đỉnh dương làm ΔV. Hãy lấy mức cuối trừ mức đầu, nhất là khi tín hiệu đi qua 0 V.",
   [
    "Đầu ra tăng đều từ −9 V đến +9 V trong 3 µs ở tốc độ cực đại. SR bằng bao nhiêu?",
    "6 V/µs",
    "3 V/µs",
    "18 V/µs",
    "0,167 V/µs",
    "Mức thay đổi là 9 − (−9) = 18 V.|Chia cho 3 µs được 6 V/µs."
   ],
   [
    "OpAmp một cực trội có GBW = 1 MHz, SR = 0,5 V/µs. Mạch không đảo cần BW ít nhất 50 kHz. Độ lợi lớn nhất xấp xỉ bao nhiêu và đầu ra cần tối thiểu bao lâu để tăng từ 0 đến 5 V?",
    "20 lần và 10 µs",
    "20 lần và 2,5 µs",
    "50 lần và 10 µs",
    "10 lần và 5 µs",
    "Độ lợi lớn nhất xấp xỉ 1 000/50 = 20 lần.|Thời gian tăng tối thiểu là 5/0,5 = 10 µs. Hai giới hạn phải được kiểm tra riêng."
   ]
  ],
  [
   "So sánh và chặn áp",
   "Buổi 10 · tr. 4–6, 9–11 · Buổi 12 · tr. 3–4 | Floyd §13–1",
   "Làm sao biến sóng sin thành chuỗi mức cao và thấp chỉ bằng cách chọn một mốc điện áp?",
   "Mạch so sánh dùng độ lợi vòng hở rất lớn. Nếu V₊ lớn hơn V₋, đầu ra tiến tới mức cao. Khi V₊ nhỏ hơn V₋, đầu ra tiến tới mức thấp. Với mô hình hai mức, chỉ cần xét dấu của điện áp vi sai.|Đặt Vin vào chân (+), điện áp mốc Vref vào chân (−). Đánh dấu các thời điểm đường Vin cắt đường ngang Vref. Giữa hai giao điểm, thử một điểm để quyết định mức ra. Nếu đổi chỗ hai đầu vào, hai mức ra cũng đổi chỗ.|Để chặn biên độ, có thể dùng hai Zener mắc nối tiếp ngược chiều giữa đầu ra và chân (−) của mạch đảo có chân (+) nối đất. Mỗi chiều có một diode dẫn thuận và một diode đánh thủng ngược. Khi đủ dòng, độ lớn áp chặn xấp xỉ VZ + 0,7 V nếu cả hai Zener giống nhau.",
   "V₊ > V₋ ⇒ mức cao    •    V₊ < V₋ ⇒ mức thấp",
   "Ở bài ôn buổi 12, đặt sóng sin 2 sin(ωt) V vào chân (+), mốc +1 V vào chân (−) và giới hạn ra ±10 V.|Ngưỡng cắt thỏa 2 sin(ωt) = 1. Trong chu kỳ đầu, hai góc tương ứng là 30° và 150°.|Từ sau 30° đến trước 150°, sóng nằm trên mốc nên đầu ra là +10 V. Các khoảng còn lại ngoài hai giao điểm cho −10 V.|Độ rộng phần cao chiếm (150° − 30°)/360° = 1/3 chu kỳ.",
   "Với mạch so sánh vòng hở, không được đặt V₊ = V₋. Tại đúng điểm bằng nhau, mô hình lý tưởng hai mức chưa cho biết mức ra duy nhất.",
   [
    "Vin = +7 V ở chân (−), mốc +5 V ở chân (+), đầu ra giới hạn ±12 V. Mức ra là bao nhiêu?",
    "−12 V",
    "+12 V",
    "+2 V",
    "−2 V",
    "Vd = 5 − 7 = −2 V.|Hiệu âm đưa đầu ra về mức thấp −12 V."
   ],
   [
    "Chân (+) nối đất. Hai Zener 4,7 V mắc nối tiếp ngược chiều từ đầu ra về chân (−). Vin dương qua điện trở vào chân (−), đủ dòng chặn, giới hạn ra ±12 V. Mỗi diode dẫn thuận rơi 0,7 V. Vout xấp xỉ bao nhiêu?",
    "−5,4 V",
    "+5,4 V",
    "−4,7 V",
    "−9,4 V",
    "Vin dương vào chân đảo khiến đầu ra đi về phía âm.|Một Zener phân cực ngược và một Zener dẫn thuận nên tổng độ lớn là 4,7 + 0,7 = 5,4 V.|Mức này nằm trong khả năng đầu ra nên Vout ≈ −5,4 V."
   ]
  ],
  [
   "Hai ngưỡng chuyển mạch",
   "Buổi 10 · tr. 6–8 · Buổi 12 · tr. 4–5 | Floyd §13–1",
   "Tín hiệu hơi rung quanh ngưỡng làm mạch bật tắt liên tục. Có thể cho mạch nhớ trạng thái cũ không?",
   "Đặt Vin vào chân (−). Nối R₁ từ đầu ra đến chân (+), R₂ từ chân (+) xuống đất. Đây là hồi tiếp dương. Điện áp ngưỡng tự thay đổi theo mức đầu ra, tạo thành mạch Schmitt có trễ.|Khi đầu ra cao, chân (+) ở ngưỡng trên UTP. Vin tăng vượt UTP làm đầu ra xuống thấp và chân (+) chuyển về ngưỡng dưới LTP. Muốn đầu ra lên lại, Vin phải giảm xuống dưới LTP.|Khoảng cách UTP − LTP là độ rộng vùng trễ. Nếu Vin nằm giữa hai ngưỡng thì cần nhìn trạng thái trước đó. Những dao động nhỏ trong vùng này không làm đầu ra đổi mức.",
   "β = R₂/(R₁ + R₂)    •    UTP = βVcao    •    LTP = βVthấp",
   "Buổi 12 cho R₁ = 47 kΩ, R₂ = 18 kΩ và giới hạn ±10 V. Phần áp đưa về là β = 18/(47 + 18) ≈ 0,277.|Tính hai ngưỡng bằng cách nhân β với từng mức ra. Ta được UTP ≈ +2,77 V và LTP ≈ −2,77 V.|Giả sử đầu ra ban đầu cao. Vin tăng từ 0 lên 3 V làm đầu ra chuyển xuống −10 V.|Khi Vin về lại 0 V, nó chưa xuống dưới −2,77 V nên đầu ra vẫn là −10 V.",
   "Công thức này dùng cho Schmitt đảo có R₂ nối đất. Nếu thay điểm nối đất bằng nguồn tham chiếu khác, cần tính lại điện áp nút.",
   [
    "Mạch Schmitt đảo có R₁ = 30 kΩ từ đầu ra đến chân (+), R₂ = 10 kΩ xuống đất, hai mức ra ±8 V. UTP và LTP bằng bao nhiêu?",
    "+2 V và −2 V",
    "+6 V và −6 V",
    "+4 V và −4 V",
    "+8 V và −8 V",
    "Cầu chia áp đưa về 10/(30 + 10) = 1/4 điện áp ra.|Hai ngưỡng là +8/4 = +2 V và −8/4 = −2 V."
   ],
   [
    "Mạch Schmitt đảo có ngưỡng ±2 V, mức ra ±10 V. Ban đầu đầu ra cao, Vin đi liên tục theo thứ tự 0 V, 3 V, 1 V, −1 V, −3 V. Mức ra tại 1 V và sau cùng lần lượt là gì?",
    "−10 V rồi +10 V",
    "+10 V rồi −10 V",
    "Đều +10 V",
    "Đều −10 V",
    "Lúc Vin lên 3 V, tín hiệu vượt ngưỡng trên nên đầu ra xuống −10 V.|Khi Vin về 1 V rồi −1 V, nó vẫn chưa xuống dưới −2 V. Đầu ra giữ mức thấp.|Đến −3 V, tín hiệu vượt ngưỡng dưới theo chiều giảm. Đầu ra trở về +10 V."
   ]
  ],
  [
   "Mạch cộng và DAC",
   "Buổi 10 · tr. 12–14 · Buổi 12 · tr. 8–12 | Floyd §13–2",
   "Nếu nhiều nguồn cùng đưa dòng về một nút, làm sao cho tín hiệu này đóng góp gấp đôi tín hiệu kia?",
   "Trong mạch cộng đảo, mỗi điện áp đầu vào có điện trở riêng dẫn tới chân (−). Chân (+) nối đất. Khi mạch tuyến tính, từng nhánh tạo dòng Vk/Rk đi về đất ảo. Tổng dòng đi qua Rf nên đầu ra là tổng có trọng số và đảo dấu.|Hệ số của từng ngõ vào là −Rf/Rk. Giảm một nửa Rk sẽ tăng gấp đôi ảnh hưởng của ngõ đó. Nếu cần tổng dương, mắc thêm tầng đảo có độ lợi −1. Muốn có phép trừ, có thể đảo riêng một tín hiệu trước khi cộng đảo.|Mạch chuyển số sang tương tự, gọi là DAC, dùng các điện trở tỉ lệ theo lũy thừa của 2. Mỗi bit chọn điện áp 0 V hoặc mức cao. Bit quan trọng nhất đi qua điện trở nhỏ nhất nên tạo dòng lớn nhất.",
   "Vout = −Rf × (V₁/R₁ + V₂/R₂ + …)",
   "Buổi 12 yêu cầu tổng dương với các trọng số 0,1, 0,2, 0,3 và 0,4. Dùng tầng cộng đảo có Rf = 10 kΩ rồi đảo dấu thêm một lần.|Với hệ số 0,1 cần R₁ = 10/0,1 = 100 kΩ. Tương tự, R₂ = 50 kΩ, R₃ ≈ 33,33 kΩ và R₄ = 25 kΩ.|Nối đầu ra tầng cộng vào mạch đảo có hai điện trở bằng nhau để toàn mạch cho dấu dương.|Thử cả bốn đầu vào cùng 1 V. Tầng đầu cho −1 V, tầng sau cho +1 V vì tổng các hệ số bằng 1.",
   "Nếu các điện trở khác nhau, không thể cộng trực tiếp các điện áp. Trước tiên hãy tính từng dòng hoặc từng tích điện áp với trọng số.",
   [
    "Mạch cộng đảo tuyến tính có R₁ = R₂ = Rf = 22 kΩ, V₁ = 1 V, V₂ = 1,8 V và chân (+) nối đất. Vout bằng bao nhiêu?",
    "−2,8 V",
    "+2,8 V",
    "−1,4 V",
    "+0,8 V",
    "Hai hệ số cùng bằng −22/22 = −1.|Vout = −(1 + 1,8) = −2,8 V."
   ],
   [
    "DAC cộng đảo tuyến tính có Rf = 40 kΩ. D₃, D₂, D₁, D₀ lần lượt qua 25, 50, 100, 200 kΩ. Mức 1 là 5 V, mức 0 là 0 V. Mã 1010 cho điện áp ra nào?",
    "−10 V",
    "+10 V",
    "−5 V",
    "−12 V",
    "Đọc từ trái qua phải, chỉ D₃ và D₁ ở 5 V.|Hai đóng góp là −40 × 5/25 = −8 V và −40 × 5/100 = −2 V.|Cộng hai nhánh được −10 V."
   ]
  ],
  [
   "Mạch tích phân",
   "Buổi 10 · tr. 15 · Buổi 12 · tr. 13 | Floyd §13–3",
   "Nếu giữ đầu vào ở +1 V, vì sao đầu ra có thể giảm đều theo thời gian?",
   "Thay điện trở hồi tiếp trong mạch đảo bằng tụ C. Dòng qua điện trở vào R đi vào tụ và làm thay đổi điện tích. Điện áp đầu ra vì thế phụ thuộc cả tín hiệu hiện tại lẫn lượng điện tích đã tích lũy.|Khi Vin không đổi và mạch tuyến tính, dòng qua tụ cũng không đổi. Đầu ra là đường thẳng có độ dốc −Vin/(RC). Vin dương làm đầu ra dốc xuống, Vin âm làm đầu ra dốc lên. Vin bằng 0 giữ nguyên mức cuối trong mô hình lý tưởng.|Khi vẽ sóng từng đoạn, lấy điện áp cuối đoạn trước làm điểm đầu đoạn sau. Nếu sóng đầu vào thay đổi liên tục, dùng diện tích có dấu dưới đường Vin theo thời gian và chia cho −RC để tìm độ thay đổi của đầu ra.",
   "Vout cuối = Vout đầu − Vin × Δt/(RC) khi Vin không đổi",
   "Ở buổi 12, R = 56 kΩ, C = 0,022 µF và Vin tăng lên 5 V. Nhân kΩ với µF ta được ms, nên RC = 1,232 ms.|Khi Vin giữ ở 5 V, độ dốc đầu ra bằng −5/1,232 ≈ −4,06 V/ms.|Nếu ban đầu Vout = 0 V và sau 0,5 ms mạch chưa bão hòa thì Vout ≈ 0 − 4,06 × 0,5 = −2,03 V.|Trên giấy, nối hai điểm (0 ms, 0 V) và (0,5 ms, −2,03 V) bằng một đoạn thẳng.",
   "Độ dốc có đơn vị V/s hoặc V/ms. Nhân với khoảng thời gian cùng đơn vị rồi cộng mức đầu để ra điện áp.",
   [
    "Mạch tích phân đảo có RC = 2 ms, Vin = 4 V không đổi. Trong vùng tuyến tính, độ dốc đầu ra là bao nhiêu?",
    "−2 V/ms",
    "+2 V/ms",
    "−8 V/ms",
    "−0,5 V/ms",
    "Dùng độ dốc −Vin/(RC).|Thay số được −4 V/2 ms = −2 V/ms."
   ],
   [
    "Mạch tích phân đảo lý tưởng có RC = 1 ms, Vout ban đầu +1 V. Vin giữ +2 V trong 2 ms rồi −1 V trong 3 ms. Nếu chưa bão hòa, Vout cuối cùng là bao nhiêu?",
    "0 V",
    "−3 V",
    "+3 V",
    "−1 V",
    "Đoạn đầu làm đầu ra giảm 2 × 2/1 = 4 V. Mức cuối đoạn là 1 − 4 = −3 V.|Đoạn sau làm đầu ra tăng 1 × 3/1 = 3 V.|Mức cuối là −3 + 3 = 0 V."
   ]
  ],
  [
   "Mạch vi phân",
   "Buổi 10 · tr. 16 · Buổi 12 · tr. 13 | Floyd §13–3",
   "Cùng ở mức 2 V nhưng một tín hiệu đang tăng còn tín hiệu kia đang giảm. Mạch nào phân biệt được hai trường hợp này?",
   "Đổi vị trí hai linh kiện của mạch tích phân. Tụ C nằm trên đường tín hiệu vào chân (−), điện trở R nằm trên đường hồi tiếp và chân (+) nối đất. Dòng qua tụ phụ thuộc vào tốc độ thay đổi của Vin.|Mạch vi phân đảo nhân độ dốc đầu vào với −RC. Đoạn đi lên cho mức âm, đoạn đi xuống cho mức dương, đoạn ngang cho 0 V. Bởi vậy, sóng tam giác biến thành các mức chữ nhật.|Để vẽ đầu ra, đánh dấu từng thời điểm Vin đổi độ dốc rồi tính riêng các đoạn thẳng. Tại góc nhọn, chỉ xét hai phía của điểm gấp. Băng thông và tốc độ chuyển mức hữu hạn sẽ làm các cạnh thực tế bớt sắc.",
   "Vout = −RC × dVin/dt    •    Đoạn thẳng dùng ΔVin/Δt",
   "Theo bài ôn buổi 12, tín hiệu tăng từ 0 lên 5 V trong 5 µs rồi giảm về 0 V trong 5 µs. Cho R = 10 kΩ, C = 0,001 µF.|Tính RC = 0,01 ms = 10 µs. Độ dốc ở nửa đầu bằng 5/5 = 1 V/µs.|Mức ra nửa đầu bằng −10 × 1 = −10 V. Nửa sau có độ dốc −1 V/µs nên mức ra là +10 V.|Nếu mạch cho phép cả hai mức, vẽ hai đoạn ngang −10 V và +10 V, mỗi đoạn dài 5 µs.",
   "Xác định vị trí tụ trước khi tính. Tụ ở đầu vào cho mạch vi phân, tụ hồi tiếp cho mạch tích phân trong hai cấu hình đảo vừa học.",
   [
    "Vin giữ ở +3 V trên một đoạn phẳng. Đầu ra vi phân đảo lý tưởng trong đoạn này bằng bao nhiêu?",
    "0 V",
    "+3 V",
    "−3 V",
    "Tăng đều",
    "Vin không đổi nên ΔVin = 0.|Nhân độ dốc bằng 0 với −RC vẫn được 0 V."
   ],
   [
    "Mạch vi phân đảo có R = 20 kΩ, C = 2 nF. Vin đi từ +3 V xuống −1 V trong 20 µs theo đường thẳng. Nếu chưa bão hòa, Vout là bao nhiêu?",
    "+8 V",
    "−8 V",
    "+4 V",
    "−4 V",
    "RC = 20 kΩ × 2 nF = 40 µs.|Độ dốc là (−1 − 3)/20 = −0,2 V/µs.|Vout = −40 × (−0,2) = +8 V."
   ]
  ],
  [
   "Dao động cầu Wien",
   "Buổi 11 · tr. 8–17 | Floyd §16–1 đến §16–3",
   "Mạch chỉ có nguồn một chiều, không nhận tín hiệu bên ngoài. Sóng sin bắt đầu từ đâu?",
   "Một nhiễu rất nhỏ khi cấp nguồn có thể khởi động dao động. Mạng hồi tiếp dương chọn một phần tín hiệu ra và đưa nó trở về đầu vào. Nếu sau một vòng tín hiệu cùng pha và lớn hơn ban đầu, biên độ sẽ tăng dần.|Cầu Wien dùng một nhánh RC nối tiếp và một nhánh RC song song. Khi hai R bằng nhau, hai C bằng nhau, tại tần số f₀ mạng này giữ nguyên pha nhưng chỉ truyền 1/3 biên độ. Tầng không đảo cần khuếch đại 3 lần để bù đúng phần suy hao khi ổn định.|Lúc khởi động, đặt độ lợi tầng khuếch đại lớn hơn 3 một chút. Khi biên độ tăng, một mạch điều chỉnh, chẳng hạn dùng Zener như trong bài giảng, đưa độ lợi về gần 3 để tránh cắt đỉnh.",
   "f₀ = 1/(2πRC)    •    Khi ổn định, A × 1/3 = 1",
   "Chọn hai điện trở mạng chọn tần đều bằng 10 kΩ và hai tụ đều bằng 10 nF. Tích RC = 100 µs.|Tần số f₀ = 1/(2π × 0,0001) ≈ 1 592 Hz.|Đặt Ri = 10 kΩ trong tầng không đảo. Để 1 + Rf/Ri = 3 khi ổn định, cần Rf = 20 kΩ.|Kiểm tra sau một vòng, biên độ được nhân 3 rồi chia 3 nên giữ nguyên.",
   "Phân biệt độ lợi của riêng tầng khuếch đại là 3 với độ lợi của cả vòng là 1. Hai điện trở đặt độ lợi cũng có vai trò khác hai điện trở chọn tần.",
   [
    "Mạng hồi tiếp cầu Wien truyền 1/3 biên độ, tầng khuếch đại có độ lợi 2,7 lần. Ở tần số cùng pha, biên độ sẽ thế nào qua nhiều vòng?",
    "Giảm dần",
    "Giữ nguyên",
    "Tăng dần",
    "Đảo dấu mỗi vòng",
    "Độ lợi vòng là 2,7 × 1/3 = 0,9.|Mỗi vòng còn 90% biên độ cũ nên dao động suy giảm."
   ],
   [
    "Cầu Wien cân bằng cần tạo sóng gần 1 kHz. Hai tụ đều 10 nF, Ri của tầng không đảo là 5 kΩ. Chọn R cho mỗi nhánh RC và Rf khi ổn định thế nào?",
    "R ≈ 15,9 kΩ, Rf = 10 kΩ",
    "R ≈ 15,9 kΩ, Rf = 15 kΩ",
    "R ≈ 100 kΩ, Rf = 10 kΩ",
    "R ≈ 1,59 kΩ, Rf = 5 kΩ",
    "Giải R = 1/(2πf₀C) ≈ 1/(2π × 1 000 × 10⁻⁸) ≈ 15,9 kΩ.|Tầng không đảo cần độ lợi 3, suy ra Rf = (3 − 1) × 5 kΩ = 10 kΩ."
   ]
  ],
  [
   "Xung vuông và tam giác",
   "Buổi 11 · tr. 3–7, 18–19 | Floyd §16–5",
   "Làm sao dùng cùng một mạch để lấy ra cả xung vuông lẫn sóng tam giác?",
   "Mạch đa hài được phân loại theo số trạng thái bền. Mạch lưỡng ổn có hai trạng thái bền, đơn ổn có một, còn đa hài tự dao động không có trạng thái bền. Ở mạch hai transistor trong bài giảng, tụ nạp và xả khiến hai transistor luân phiên ngắt và bão hòa.|Với mạch tích thoát dùng OpAmp, ghép một bộ so sánh có trễ với một bộ tích phân đảo. Đầu ra so sánh ở mức dương làm điện áp tích phân dốc xuống. Khi điện áp này chạm ngưỡng dưới, so sánh chuyển âm và đường dốc quay lên. Đến ngưỡng trên, chu kỳ lặp lại.|Theo sơ đồ trang 19, R₁ và C thuộc tầng tích phân. R₂ nối đầu ra so sánh với chân (+) của bộ so sánh, R₃ nối đầu ra tích phân về cùng nút. Nếu hai mức so sánh là ±Vm, biên độ đỉnh của sóng tam giác là Vp = Vm × R₃/R₂.",
   "Vp = Vm × R₃/R₂    •    f = R₂/(4R₁CR₃)",
   "Cho mức so sánh ±10 V, R₂ = 2R₃, R₁ = 10 kΩ và C = 10 nF. Hai ngưỡng là ±10/2 = ±5 V.|Tích R₁C = 100 µs. Khi xung vuông ở +10 V, độ dốc tam giác là −10/100 = −0,1 V/µs.|Từ +5 đến −5 V cần 10/0,1 = 100 µs. Lượt đi lên cũng cần 100 µs.|Cả chu kỳ là 200 µs, do đó f = 1/0,0002 = 5 kHz.",
   "Thời gian đi từ đỉnh xuống đáy chỉ là nửa chu kỳ. Tỉ số R₃/R₂ ở mạch này phụ thuộc cách nối hai ngõ ra về chân (+).",
   [
    "Mạch tích thoát có đầu ra bộ so sánh đang ở +8 V. Tầng tích phân đảo đang làm việc trong vùng tuyến tính. Điện áp ra của bộ tích phân diễn biến thế nào?",
    "Giảm tuyến tính",
    "Tăng tuyến tính",
    "Giữ nguyên +8 V",
    "Giữ nguyên 0 V",
    "Độ dốc tầng tích phân bằng −Vin/(R₁C).|Vin = +8 V không đổi nên độ dốc là một hằng số âm."
   ],
   [
    "Mạch trang 19 có R₁ = 10 kΩ, C = 10 nF. R₂ nối ngõ ra so sánh về chân (+), R₃ nối ngõ ra tích phân về đó. Nếu R₂ = 4R₃ và mức so sánh là ±8 V, biên độ đỉnh tam giác và tần số là bao nhiêu?",
    "2 V và 10 kHz",
    "4 V và 10 kHz",
    "2 V và 2,5 kHz",
    "8 V và 5 kHz",
    "Tính đỉnh Vp = 8 × 1/4 = 2 V.|Tích R₁C = 100 µs. Thay vào f = (R₂/R₃)/(4R₁C) được 4/(4 × 100 µs) = 10 kHz.|Kiểm tra chu kỳ 100 µs gồm hai sườn bằng nhau, mỗi sườn 50 µs."
   ]
  ]
 ],
 [
  [
   "Đọc đường đáp ứng tần số",
   "Buổi 13 · tr. 3–4, 6–12 | Buổi 14 · tr. 6 | Floyd §10–2, §15–1",
   "Đưa lần lượt một âm trầm và một âm cao có cùng biên độ qua mạch. Âm nào sẽ nhỏ đi?",
   "Để đo đáp ứng, giữ nguyên biên độ sóng sin đầu vào rồi thay đổi tần số f. Tại mỗi f, chia biên độ ra cho biên độ vào để có độ lợi biên độ A. Vẽ f trên trục ngang, A trên trục đứng. Đoạn cao gần như phẳng là dải thông, đoạn thấp là dải chắn.|Thông thấp giữ phần bên trái, thông cao giữ phần bên phải. Thông dải có đỉnh ở giữa và làm yếu cả hai đầu. Triệt dải tạo một vùng lõm ở giữa. Mạch thực có khoảng chuyển tiếp nên tín hiệu không mất hẳn ngay tại mép dải.|Khi đồ thị biểu diễn theo decibel, hạ khoảng 3 dB so với mốc dải thông tương ứng biên độ còn khoảng 70,7%. Hãy xác định mốc này trước khi tìm tần số cắt fc.",
   "A = biên độ ra / biên độ vào  ·  G(dB) = 20 log₁₀(A)  ·  A(fc) ≈ 0,707 × A dải thông",
   "Một bộ lọc cho biên độ ra 2 V ở tần số thấp rồi giảm khi f tăng. Giữ biên độ vào bằng 1 V.|Độ lợi dải thông là 2, tương ứng 20 log₁₀(2) ≈ 6,02 dB.|Tại fc, biên độ ra còn khoảng 2 × 0,707 = 1,414 V, tương ứng độ lợi khoảng 3,01 dB.|Tần số cao bị giảm, vậy đây là mạch thông thấp.",
   "Mốc −3 dB nằm dưới mức dải thông khoảng 3 dB. Chỉ đọc trực tiếp tại −3 dB trên trục đứng khi dải thông được đặt ở 0 dB.",
   [
    "Mạch truyền tốt tín hiệu 100 Hz và 10 kHz nhưng làm yếu mạnh vùng quanh 1 kHz. Thuộc loại nào?",
    "Triệt dải",
    "Thông dải",
    "Thông thấp",
    "Thông cao",
    "Hai đầu dải tần còn tín hiệu, phần giữa bị suy giảm.|Đây là đặc điểm của bộ lọc triệt dải, còn gọi là triệt thông."
   ],
   [
    "Mạch có độ lợi dải thông 20 dB. Nếu biên độ vào là 0,2 V, biên độ ra tại điểm cắt −3 dB tương đối xấp xỉ bao nhiêu?",
    "1,41 V",
    "0,141 V",
    "2 V",
    "1 V",
    "20 log₁₀(A) = 20 nên A = 10.|Biên độ ra trong dải thông bằng 0,2 × 10 = 2 V.|Ở điểm cắt còn khoảng 0,707 × 2 = 1,41 V."
   ]
  ],
  [
   "RC thông thấp và thông cao",
   "Buổi 13 · tr. 5–8 | Floyd §15–1",
   "Cùng một điện trở và một tụ điện, vì sao chỉ đổi chỗ lấy tín hiệu ra đã đảo được loại lọc?",
   "Xét R và C nối tiếp với nguồn lý tưởng, đầu ra không bị tải. Khi f thấp, dung kháng XC = 1/(2πfC) lớn, điện áp chủ yếu rơi trên tụ. Khi f cao, dung kháng giảm và điện áp chủ yếu rơi trên điện trở.|Lấy ra trên C được thông thấp, còn gọi là hạ thông. Lấy ra trên R được thông cao, còn gọi là thượng thông. Tại fc, XC = R. Hai điện áp lệch pha 90° nên mỗi biên độ bằng 1/√2 lần biên độ nguồn.|Muốn giảm fc còn một nửa, tăng gấp đôi R hoặc C. Đổi R sang Ω và C sang F trước khi tính để có fc theo Hz.",
   "fc = 1/(2πRC)  ·  A thấp = 1/√[1 + (f/fc)²]  ·  A cao = 1/√[1 + (fc/f)²] với f > 0",
   "Cho R = 10 kΩ, C = 10 nF. Lấy tín hiệu trên C nên đây là mạch thông thấp.|RC = 10 000 × 10 × 10⁻⁹ = 10⁻⁴ s, suy ra fc ≈ 1 592 Hz.|Ở f = 2fc, độ lợi biên độ là 1/√5 ≈ 0,447.|Nếu đầu vào có biên độ 2 V, đầu ra còn 2 × 0,447 ≈ 0,894 V.",
   "10 nF = 0,01 µF. Nhập nhầm nano thành micro khiến kết quả lệch 1 000 lần.",
   [
    "Tụ mắc nối tiếp đầu vào, R nối từ nút ra xuống đất. Mạch lấy áp trên R sẽ cho thành phần nào đi qua tốt hơn?",
    "Tần số cao",
    "Tần số thấp",
    "Chỉ điện áp một chiều",
    "Mọi tần số như nhau",
    "Tụ có dung kháng nhỏ khi tần số cao.|Phần lớn điện áp lúc ấy rơi trên R, đúng vị trí lấy ra."
   ],
   [
    "Mạch RC thông cao có C = 10 nF. Chọn R gần nhất để tại 1 kHz, biên độ ra bằng 1/√2 lần biên độ vào. Giả sử nguồn lý tưởng và không tải.",
    "15,9 kΩ",
    "1,59 kΩ",
    "100 kΩ",
    "159 kΩ",
    "Điều kiện biên độ cho biết fc = 1 000 Hz.|R = 1/(2πfcC) = 1/(2π × 1 000 × 10⁻⁸).|Suy ra R ≈ 15 915 Ω, gần 15,9 kΩ."
   ]
  ],
  [
   "Giữ hay triệt một dải tần",
   "Buổi 13 · tr. 9–12 | Floyd §15–1, §15–6",
   "Cần giữ một âm duy nhất hay bỏ tiếng ù mà vẫn nghe được những âm xung quanh?",
   "Ở mạch RC thông dải trang 9, tín hiệu đi qua R1 và C2 nối tiếp. Nút ra có C1 và R2 mắc song song xuống đất. Khi f rất thấp, C2 gần như chặn tín hiệu. Khi f rất cao, C1 kéo tín hiệu ra về gần 0. Chỉ khoảng giữa còn biên độ đáng kể.|Nếu R1 = R2 = R và C1 = C2 = C, mạch không tải đạt đỉnh bằng một phần ba biên độ vào. Điều này cho thấy ngay trong dải thông, mạch thụ động vẫn có thể suy hao.|Mạch triệt dải Twin-T ghép song song hai nhánh chữ T thông thấp và thông cao. Khi các linh kiện được chọn cân bằng, hai đóng góp ở tần số trung tâm triệt tiêu nhau. Đường đáp ứng có một chỗ lõm sâu.",
   "f₀ = 1/(2πRC) cho mạng RC thông dải đối xứng hoặc Twin-T cân bằng theo R, C chuẩn",
   "Tìm đỉnh của mạng thông dải đối xứng có R = 10 kΩ và C = 100 nF, nguồn lý tưởng và không tải.|RC = 10⁴ × 10⁻⁷ = 0,001 s nên f₀ ≈ 159 Hz.|Với biên độ vào 3 V, tại đỉnh chỉ còn 3/3 = 1 V.|Nếu mục tiêu là loại vùng 159 Hz, dùng mạng triệt dải được chỉnh cho tần số đó.",
   "Quy tắc một phần ba chỉ đúng cho mạng RC đối xứng đang xét. Với Twin-T cân bằng, hai điện trở nối tiếp là R, hai tụ nối tiếp là C, các nhánh xuống đất dùng 2C và R/2.",
   [
    "Muốn làm suy yếu riêng tiếng ù quanh 50 Hz mà vẫn giữ tần số thấp hơn và cao hơn, chọn loại nào?",
    "Triệt dải quanh 50 Hz",
    "Thông dải quanh 50 Hz",
    "Thông cao cắt ở 50 Hz",
    "Thông thấp cắt ở 50 Hz",
    "Cần một vùng lõm ngay tại 50 Hz.|Mạch triệt dải giữ hai phía của vùng lõm tốt hơn so với ngay tại tâm."
   ],
   [
    "Mạch RC thông dải đối xứng có R1 = R2 = 10 kΩ, C1 = C2 = 10 nF. Nguồn sin lý tưởng có biên độ 6 V. Nếu không tải, tần số và biên độ tại đỉnh là bao nhiêu?",
    "1,59 kHz và 2 V",
    "1,59 kHz và 6 V",
    "159 Hz và 2 V",
    "1,59 kHz và 4,24 V",
    "RC = 10⁴ × 10⁻⁸ = 10⁻⁴ s nên f₀ ≈ 1 592 Hz.|Mạng thông dải đối xứng có độ lợi đỉnh 1/3.|Biên độ đỉnh bằng 6/3 = 2 V."
   ]
  ],
  [
   "Bậc lọc và độ dốc",
   "Buổi 14 · tr. 3–9, 14–17 | Floyd §15–2, §15–3, §15–4",
   "Một mạch lọc đã chặn được tần số cao. Ghép thêm một tầng thì khả năng chặn thay đổi ra sao?",
   "Mạch tích cực dùng OpAmp để khuếch đại và giảm ảnh hưởng của tải. Mạch bậc nhất trong bài đặt một khâu RC ở đầu vào không đảo. Khâu RC chọn tần số, còn cặp điện trở hồi tiếp đặt độ lợi dải thông.|Một decade là khoảng tần số tăng gấp 10. Xa tần số cắt về phía dải chắn, mỗi cực của mạch thông thấp góp khoảng −20 dB/dec. Với thông cao, đi từ tần số thấp lên gần dải thông thì hệ số dốc có dấu dương. Bậc các tầng nối tiếp cộng lại.|Với cùng bậc, Butterworth ưu tiên dải thông phẳng. Chebyshev loại I có gợn dải thông nhưng chuyển tiếp nhanh hơn. Bessel có pha gần tuyến tính, giúp giữ dạng xung. Nên chọn theo điều đề yêu cầu.",
   "Độ lớn độ dốc tiệm cận ≈ 20n dB/dec  ·  Độ lợi dải thông tầng không đảo = 1 + R1/R2",
   "Nối tiếp hai tầng thông thấp bậc hai và bậc một. Giả sử các OpAmp làm việc lý tưởng.|Tổng bậc n = 2 + 1 = 3. Xa trên tần số cắt, độ dốc xấp xỉ −60 dB/dec.|Từ 10 kHz tới 100 kHz là một decade. Nếu cả hai điểm đã ở vùng dốc tiệm cận, độ lợi giảm khoảng 60 dB.|Tỉ số biên độ là 10⁻³, tức biên độ giảm khoảng 1 000 lần.",
   "Độ dốc tiệm cận chỉ cho ước lượng xa mép dải. Đừng dùng nó để suy ra mức suy hao chính xác ngay tại fc.",
   [
    "Đề ưu tiên độ lợi phẳng tối đa trong dải thông. Chọn đáp ứng nào?",
    "Butterworth",
    "Chebyshev loại I có gợn",
    "Bessel",
    "Triệt dải Twin-T",
    "Butterworth được thiết kế để biên độ phẳng tối đa trong dải thông.|Bessel ưu tiên pha, còn Chebyshev loại I chấp nhận gợn để chuyển tiếp nhanh."
   ],
   [
    "Ghép hai tầng thông cao bậc hai và một tầng thông cao bậc nhất. Ở sâu trong dải chắn, giảm tần số từ 100 Hz xuống 10 Hz làm độ lợi thay đổi khoảng bao nhiêu?",
    "Giảm 100 dB",
    "Tăng 100 dB",
    "Giảm 60 dB",
    "Giảm 20 dB",
    "Tổng bậc là 2 + 2 + 1 = 5.|Độ lớn độ dốc tiệm cận bằng 5 × 20 = 100 dB/dec.|Tần số giảm một decade, đi sâu hơn vào dải chắn của mạch thông cao nên độ lợi giảm 100 dB."
   ]
  ],
  [
   "Thiết kế Sallen–Key",
   "Buổi 14 · tr. 5–7, 9–17 | Floyd §15–2, §15–3, §15–4",
   "Chọn R và C xong mà đề vẫn yêu cầu chọn điện trở hồi tiếp. Hai nhóm điện trở làm nhiệm vụ gì?",
   "Ở Sallen–Key thông thấp, hai điện trở nằm dọc đường tín hiệu, một tụ nối từ nút giữa hai điện trở về đầu ra và một tụ nối từ đầu vào không đảo xuống đất. Đổi vai trò R và C trong mạng chọn tần số sẽ thành thông cao.|Với hai điện trở chọn tần số bằng R và hai tụ bằng C, tần số riêng là 1/(2πRC). Cặp hồi tiếp có R1 từ đầu ra về chân đảo và R2 từ chân đảo xuống đất. Tỉ số R1/R2 điều chỉnh hệ số hãm DF, từ đó định hình đáp ứng.|Để một tầng bậc hai có đáp ứng Butterworth, chọn DF ≈ 1,414, tức R1/R2 ≈ 0,586. Khi thiết kế bậc cao, tra đúng dòng tổng bậc ở bảng trang 7 để lấy tỉ số riêng cho từng tầng.",
   "f₀ = 1/[2π√(RA × RB × CA × CB)]  ·  DF = 2 − R1/R2 khi RA = RB, CA = CB",
   "Trang 11 cho RA = RB = 1 kΩ và CA = CB = 0,022 µF. Ta cần một tầng Butterworth bậc hai.|Với đáp ứng này, fc = f₀ = 1/(2π × 1 000 × 22 × 10⁻⁹) ≈ 7,23 kHz.|Từ DF, lấy R1/R2 ≈ 2 − 1,414 = 0,586.|Với R2 = 1 kΩ, chọn R1 ≈ 586 Ω. Độ lợi dải thông tương ứng là 1,586.",
   "Hai tầng giống hệt nhau cùng giảm 3 dB tại một tần số thì ghép lại giảm 6 dB. Muốn đáp ứng Butterworth bậc bốn, cần chọn hai hệ số hãm khác nhau.",
   [
    "Một tầng Sallen–Key bậc hai dùng các cặp R, C bằng nhau và R2 = 10 kΩ. Để có Butterworth, chọn R1 gần mức nào?",
    "5,86 kΩ",
    "14,14 kΩ",
    "15,86 kΩ",
    "10 kΩ",
    "Từ DF = 2 − R1/R2 và DF ≈ 1,414, suy ra R1/R2 ≈ 0,586.|R1 ≈ 0,586 × 10 = 5,86 kΩ."
   ],
   [
    "Thiết kế Butterworth bậc bốn, fc = 2,68 kHz, hai tầng Sallen–Key cùng R = 1,8 kΩ, R2 = R4 = 1,8 kΩ. Bảng cho R1/R2 = 0,152 và R3/R4 = 1,235. Bộ C, R1, R3 nào đúng?",
    "33 nF, 274 Ω, 2,22 kΩ",
    "33 nF, 1,055 kΩ, 1,055 kΩ",
    "3,3 nF, 274 Ω, 2,22 kΩ",
    "33 nF, 2,22 kΩ, 274 Ω",
    "Các tầng có cùng tần số riêng. C = 1/(2π × 2 680 × 1 800) ≈ 33 nF.|R1 ≈ 0,152 × 1 800 = 273,6 Ω.|R3 ≈ 1,235 × 1 800 = 2 223 Ω, tức 2,22 kΩ."
   ]
  ],
  [
   "Băng thông và độ chọn lọc Q",
   "Buổi 14 · tr. 18–19 | Floyd §15–1, §15–5",
   "Hai bộ lọc cùng giữ được âm 1 kHz. Bộ nào loại bỏ các âm lân cận tốt hơn?",
   "Để tạo dải thông rộng, có thể ghép một tầng thông cao với một tầng thông thấp. Tầng thông cao đặt mép dưới và tầng thông thấp đặt mép trên. Hai mép nên cách đủ xa để ít ảnh hưởng lẫn nhau.|Trên đường đáp ứng tổng, tìm hai tần số fL và fH có độ lợi thấp hơn đỉnh khoảng 3 dB. Băng thông BW là khoảng cách giữa hai tần số. Với dạng đáp ứng thông dải đối xứng theo thang logarit, tần số giữa f₀ là trung bình nhân của chúng.|Hệ số Q so sánh tần số giữa với độ rộng dải. Cùng f₀, bộ lọc có Q càng cao càng chọn lọc. Khi tính, đổi mọi tần số về cùng đơn vị.",
   "BW = fH − fL  ·  f₀ = √(fL × fH)  ·  Q = f₀/BW",
   "Giả sử đồ thị có hai mép −3 dB ở 500 Hz và 2 000 Hz.|Băng thông BW = 2 000 − 500 = 1 500 Hz.|Tần số giữa f₀ = √(500 × 2 000) = 1 000 Hz.|Độ chọn lọc Q = 1 000/1 500 ≈ 0,667. Nếu vẫn giữ f₀ nhưng giảm BW còn 500 Hz, Q tăng lên 2.",
   "Trung bình cộng cho 1 250 Hz trong ví dụ trên. Trên thang logarit, mỗi mép phải cách tâm cùng một tỉ số.",
   [
    "Một bộ lọc thông dải có f₀ = 15 kHz, BW = 1 kHz. Hệ số Q là bao nhiêu?",
    "15",
    "14",
    "16",
    "0,067",
    "Chia tần số giữa cho độ rộng cùng đơn vị.|Q = 15/1 = 15. Đây là tỉ số không có đơn vị."
   ],
   [
    "Đồ thị thông dải có hai mép 800 Hz và 1 250 Hz. Giữ nguyên tần số giữa và tăng gấp đôi Q. Băng thông mới là bao nhiêu?",
    "225 Hz",
    "450 Hz",
    "900 Hz",
    "500 Hz",
    "Ban đầu f₀ = √(800 × 1 250) = 1 000 Hz và BW = 450 Hz.|Vì BW = f₀/Q, tăng Q gấp hai khi f₀ cố định làm BW giảm một nửa.|BW mới bằng 450/2 = 225 Hz."
   ]
  ],
  [
   "Bộ lọc đa hồi tiếp",
   "Buổi 14 · tr. 20–22 | Floyd §15–5, §15–6",
   "Chỉ nhìn hai đường hồi tiếp, có thể biết linh kiện nào quyết định độ rộng dải thông không?",
   "Ở mạch thông dải trang 20, R1 đi từ đầu vào đến nút chung, R3 nối nút này xuống đất và C2 nối nó đến chân đảo. Từ đầu ra, C1 trở về nút chung, R2 trở về chân đảo. Chân không đảo nối đất. Hai đường hồi tiếp này cùng định hình đáp ứng.|Khi C1 = C2 = C, thay R1 và R3 bằng giá trị song song Rp trong công thức tần số giữa. Độ lớn độ lợi tại tâm là A₀ = R2/(2R1). Chia f₀ cho Q sẽ thấy BW chỉ phụ thuộc R2 và C trong mô hình lý tưởng này.|Để nhận ra bản triệt thông trang 22, nhìn vào chân không đảo. R3 và R4 chia tín hiệu vào đưa tới chân này. Các thành phần tín hiệu có thể triệt nhau ở tâm, tạo vùng lõm thay cho đỉnh.",
   "Rp = R1 × R3/(R1 + R3)  ·  f₀ = 1/[2πC√(Rp × R2)]  ·  Q = πf₀CR2  ·  BW = 1/(πCR2)",
   "Bài trang 21 cho R1 = 68 kΩ, R2 = 180 kΩ, R3 = 2,7 kΩ và C = 0,01 µF = 10 nF.|Rp = 68 × 2,7/(68 + 2,7) ≈ 2,597 kΩ.|Thế R theo Ω, C theo F, được f₀ ≈ 736 Hz và A₀ = 180/(2 × 68) ≈ 1,32.|Q ≈ π × 736 × 10⁻⁸ × 180 000 ≈ 4,16. Suy ra BW ≈ 736/4,16 ≈ 177 Hz.",
   "Các công thức này dành cho đúng sơ đồ thông dải với hai tụ bằng nhau. Mạch triệt thông ở trang sau có cách nối R3 khác.",
   [
    "Mạch thông dải đa hồi tiếp có hai tụ bằng nhau, R1 = 20 kΩ và R2 = 80 kΩ. Độ lớn độ lợi tại tâm là bao nhiêu?",
    "2",
    "4",
    "0,5",
    "8",
    "Dùng A₀ = R2/(2R1).|Thay số được 80/(2 × 20) = 2."
   ],
   [
    "Giữ nguyên R1, R3 và hai tụ bằng nhau trong mạch thông dải đa hồi tiếp. Tăng R2 lên 4 lần. Tần số tâm và băng thông thay đổi thế nào?",
    "f₀ còn một nửa, BW còn một phần tư",
    "f₀ còn một phần tư, BW còn một nửa",
    "f₀ gấp đôi, BW gấp bốn",
    "f₀ không đổi, BW còn một phần tư",
    "Rp không đổi nên f₀ tỉ lệ nghịch với √R2. Tăng R2 gấp 4 làm f₀ giảm 2 lần.|BW = 1/(πCR2) nên BW giảm 4 lần.|Kiểm tra lại bằng Q = f₀/BW, ta được Q tăng gấp đôi."
   ]
  ]
 ]
];