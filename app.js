// Cổng học tập KHTN - Trường THCS Nguyễn Trãi
// Danh mục bài học tham chiếu SGK Kết nối tri thức với cuộc sống (GDPT 2018).
// Giáo viên có thể chỉnh sửa/ bổ sung danh mục tại biến CURRICULUM bên dưới.

const CURRICULUM = {
  "6": [
    ["Mở đầu","Bài 1. Giới thiệu về Khoa học tự nhiên","Bài 2. An toàn trong phòng thực hành","Bài 3. Sử dụng kính lúp","Bài 4. Sử dụng kính hiển vi quang học","Bài 5. Đo chiều dài","Bài 6. Đo khối lượng","Bài 7. Đo thời gian","Bài 8. Đo nhiệt độ"],
    ["Chương II. Chất quanh ta","Bài 9. Sự đa dạng của chất","Bài 10. Các thể của chất và sự chuyển thể","Bài 11. Oxygen. Không khí"],
    ["Chương III. Một số vật liệu, nguyên liệu, nhiên liệu, lương thực – thực phẩm thông dụng","Bài 12. Một số vật liệu","Bài 13. Một số nguyên liệu","Bài 14. Một số nhiên liệu","Bài 15. Một số lương thực, thực phẩm"],
    ["Chương IV. Chất tinh khiết – Hỗn hợp. Phương pháp tách các chất","Bài 16. Hỗn hợp các chất","Bài 17. Tách chất ra khỏi hỗn hợp"],
    ["Chương V. Tế bào","Bài 18. Tế bào – Đơn vị cơ bản của sự sống","Bài 19. Cấu tạo và chức năng các thành phần của tế bào","Bài 20. Sự lớn lên và sinh sản của tế bào","Bài 21. Thực hành: Quan sát và phân biệt một số loại tế bào"],
    ["Chương VI. Từ tế bào đến cơ thể","Bài 22. Cơ thể sinh vật","Bài 23. Tổ chức cơ thể đa bào","Bài 24. Thực hành: Quan sát và mô tả cơ thể đơn bào, cơ thể đa bào"],
    ["Chương VII. Đa dạng thế giới sống","Bài 25. Hệ thống phân loại sinh vật","Bài 26. Khóa lưỡng phân","Bài 27. Vi khuẩn","Bài 28. Virus","Bài 29. Nguyên sinh vật","Bài 30. Thực hành: Nhận biết một số nguyên sinh vật","Bài 31. Thực hành: Quan sát nguyên sinh vật","Bài 32. Nấm","Bài 33. Thực hành: Quan sát các loại nấm","Bài 34. Thực vật","Bài 35. Thực hành: Quan sát và phân biệt một số nhóm thực vật","Bài 36. Động vật","Bài 37. Thực hành: Quan sát và nhận biết một số nhóm động vật","Bài 38. Đa dạng sinh học","Bài 39. Tìm hiểu sinh vật ngoài thiên nhiên"],
    ["Chương VIII. Lực trong đời sống","Bài 40. Lực là gì?","Bài 41. Biểu diễn lực","Bài 42. Biến dạng của lò xo","Bài 43. Trọng lượng, lực hấp dẫn","Bài 44. Lực ma sát"],
    ["Chương IX. Năng lượng","Bài 45. Lực cản của nước","Bài 46. Năng lượng và sự truyền năng lượng","Bài 47. Một số dạng năng lượng","Bài 48. Sự chuyển hóa năng lượng","Bài 49. Năng lượng hao phí","Bài 50. Năng lượng tái tạo","Bài 51. Tiết kiệm năng lượng"],
    ["Chương X. Trái Đất và bầu trời","Bài 52. Chuyển động nhìn thấy của Mặt Trời. Thiên thể","Bài 53. Mặt Trăng","Bài 54. Hệ Mặt Trời","Bài 55. Ngân Hà"]
  ],
  "7": [
    ["Mở đầu","Bài 1. Phương pháp và kĩ năng học tập môn Khoa học tự nhiên"],
    ["Chương I. Nguyên tử. Sơ lược về bảng tuần hoàn các nguyên tố hóa học","Bài 2. Nguyên tử","Bài 3. Nguyên tố hóa học","Bài 4. Sơ lược về bảng tuần hoàn các nguyên tố hóa học"],
    ["Chương II. Phân tử. Liên kết hóa học","Bài 5. Phân tử – Đơn chất – Hợp chất","Bài 6. Giới thiệu về liên kết hóa học","Bài 7. Hóa trị và công thức hóa học"],
    ["Chương III. Tốc độ","Bài 8. Tốc độ chuyển động","Bài 9. Đo tốc độ","Bài 10. Đồ thị quãng đường – thời gian","Bài 11. Thảo luận về ảnh hưởng của tốc độ trong an toàn giao thông"],
    ["Chương IV. Âm thanh","Bài 12. Sóng âm","Bài 13. Độ to và độ cao của âm","Bài 14. Phản xạ âm, chống ô nhiễm tiếng ồn"],
    ["Chương V. Ánh sáng","Bài 15. Năng lượng ánh sáng. Tia sáng, vùng tối","Bài 16. Sự phản xạ ánh sáng","Bài 17. Ảnh của vật qua gương phẳng"],
    ["Chương VI. Từ","Bài 18. Nam châm","Bài 19. Từ trường","Bài 20. Chế tạo nam châm điện đơn giản"],
    ["Chương VII. Trao đổi chất và chuyển hóa năng lượng ở sinh vật","Bài 21. Khái quát về trao đổi chất và chuyển hóa năng lượng","Bài 22. Quang hợp ở thực vật","Bài 23. Một số yếu tố ảnh hưởng đến quang hợp","Bài 24. Thực hành: Chứng minh quang hợp ở cây xanh","Bài 25. Hô hấp tế bào","Bài 26. Một số yếu tố ảnh hưởng đến hô hấp tế bào","Bài 27. Thực hành: Hô hấp ở thực vật","Bài 28. Trao đổi khí ở sinh vật","Bài 29. Vai trò của nước và chất dinh dưỡng đối với sinh vật","Bài 30. Trao đổi nước và chất dinh dưỡng ở thực vật","Bài 31. Trao đổi nước và chất dinh dưỡng ở động vật","Bài 32. Thực hành: Chứng minh thân vận chuyển nước và lá thoát hơi nước"],
    ["Chương VIII. Cảm ứng ở sinh vật","Bài 33. Cảm ứng ở sinh vật và tập tính ở động vật","Bài 34. Vận dụng hiện tượng cảm ứng ở sinh vật vào thực tiễn","Bài 35. Thực hành: Cảm ứng ở sinh vật"],
    ["Chương IX. Sinh trưởng và phát triển ở sinh vật","Bài 36. Khái quát về sinh trưởng và phát triển ở sinh vật","Bài 37. Ứng dụng sinh trưởng và phát triển ở sinh vật vào thực tiễn","Bài 38. Thực hành: Quan sát, mô tả sự sinh trưởng và phát triển ở một số sinh vật"],
    ["Chương X. Sinh sản ở sinh vật","Bài 39. Sinh sản vô tính ở sinh vật","Bài 40. Sinh sản hữu tính ở sinh vật","Bài 41. Một số yếu tố ảnh hưởng và điều hòa, điều khiển sinh sản ở sinh vật","Bài 42. Cơ thể sinh vật là một thể thống nhất"]
  ],
  "8": [
    ["Mở đầu","Bài 1. Sử dụng một số hóa chất, thiết bị cơ bản trong phòng thí nghiệm"],
    ["Chương I. Phản ứng hóa học","Bài 2. Phản ứng hóa học","Bài 3. Mol và tỉ khối chất khí","Bài 4. Dung dịch và nồng độ","Bài 5. Định luật bảo toàn khối lượng và phương trình hóa học","Bài 6. Tính theo phương trình hóa học","Bài 7. Tốc độ phản ứng và chất xúc tác"],
    ["Chương II. Một số hợp chất thông dụng","Bài 8. Acid","Bài 9. Base. Thang pH","Bài 10. Oxide","Bài 11. Muối","Bài 12. Phân bón hóa học"],
    ["Chương III. Khối lượng riêng và áp suất","Bài 13. Khối lượng riêng","Bài 14. Thực hành xác định khối lượng riêng","Bài 15. Áp suất trên một bề mặt","Bài 16. Áp suất chất lỏng. Áp suất khí quyển","Bài 17. Lực đẩy Archimedes"],
    ["Chương IV. Tác dụng làm quay của lực","Bài 18. Tác dụng làm quay của lực. Moment lực","Bài 19. Đòn bẩy và ứng dụng"],
    ["Chương V. Điện","Bài 20. Hiện tượng nhiễm điện do cọ xát","Bài 21. Dòng điện, nguồn điện","Bài 22. Mạch điện đơn giản","Bài 23. Tác dụng của dòng điện","Bài 24. Cường độ dòng điện và hiệu điện thế","Bài 25. Thực hành đo cường độ dòng điện và hiệu điện thế"],
    ["Chương VI. Nhiệt","Bài 26. Năng lượng nhiệt và nội năng","Bài 27. Thực hành đo năng lượng nhiệt bằng joulemeter","Bài 28. Sự truyền nhiệt","Bài 29. Sự nở vì nhiệt"],
    ["Chương VII. Sinh học cơ thể người","Bài 30. Khái quát về cơ thể người","Bài 31. Hệ vận động ở người","Bài 32. Dinh dưỡng và tiêu hóa ở người","Bài 33. Máu và hệ tuần hoàn của cơ thể người","Bài 34. Hệ hô hấp ở người","Bài 35. Hệ bài tiết ở người","Bài 36. Điều hòa môi trường trong của cơ thể người","Bài 37. Hệ thần kinh và các giác quan ở người","Bài 38. Hệ nội tiết ở người","Bài 39. Da và điều hòa thân nhiệt ở người","Bài 40. Sinh sản ở người"],
    ["Chương VIII. Sinh vật và môi trường","Bài 41. Môi trường và các nhân tố sinh thái","Bài 42. Quần thể sinh vật","Bài 43. Quần xã sinh vật","Bài 44. Hệ sinh thái","Bài 45. Sinh quyển","Bài 46. Cân bằng tự nhiên","Bài 47. Bảo vệ môi trường"]
  ],
  "9": [
    ["Mở đầu","Bài 1. Nhận biết một số dụng cụ, hóa chất. Thuyết trình một vấn đề khoa học"],
    ["Chương I. Năng lượng cơ học","Bài 2. Động năng. Thế năng","Bài 3. Cơ năng","Bài 4. Công và công suất"],
    ["Chương II. Ánh sáng","Bài 5. Khúc xạ ánh sáng","Bài 6. Phản xạ toàn phần","Bài 7. Lăng kính","Bài 8. Thấu kính","Bài 9. Thực hành đo tiêu cự của thấu kính hội tụ","Bài 10. Kính lúp. Bài tập thấu kính"],
    ["Chương III. Điện","Bài 11. Điện trở. Định luật Ohm","Bài 12. Đoạn mạch nối tiếp, song song","Bài 13. Năng lượng của dòng điện và công suất điện"],
    ["Chương IV. Điện từ","Bài 14. Cảm ứng điện từ. Nguyên tắc tạo ra dòng điện xoay chiều","Bài 15. Tác dụng của dòng điện xoay chiều"],
    ["Chương V. Năng lượng với cuộc sống","Bài 16. Vòng năng lượng trên Trái Đất. Năng lượng hóa thạch","Bài 17. Một số dạng năng lượng tái tạo"],
    ["Chương VI. Kim loại. Sự khác nhau cơ bản giữa phi kim và kim loại","Bài 18. Tính chất chung của kim loại","Bài 19. Dãy hoạt động hóa học","Bài 20. Tách kim loại và việc sử dụng hợp kim","Bài 21. Sự khác nhau cơ bản giữa phi kim và kim loại"],
    ["Chương VII. Giới thiệu về chất hữu cơ. Hydrocarbon và nguồn nhiên liệu","Bài 22. Giới thiệu về hợp chất hữu cơ","Bài 23. Alkane","Bài 24. Alkene","Bài 25. Nguồn nhiên liệu"],
    ["Chương VIII. Ethylic alcohol và acetic acid","Bài 26. Ethylic alcohol","Bài 27. Acetic acid"],
    ["Chương IX. Lipid. Carbohydrate. Protein. Polymer","Bài 28. Lipid","Bài 29. Carbohydrate. Glucose và saccharose","Bài 30. Tinh bột và cellulose","Bài 31. Protein","Bài 32. Polymer"],
    ["Chương X. Khai thác tài nguyên từ vỏ Trái Đất","Bài 33. Sơ lược về hóa học vỏ Trái Đất và khai thác tài nguyên từ vỏ Trái Đất","Bài 34. Khai thác đá vôi. Công nghiệp silicate","Bài 35. Khai thác nhiên liệu hóa thạch. Nguồn carbon. Chu trình carbon và sự ấm lên toàn cầu"],
    ["Chương XI. Di truyền học Mendel. Cơ sở phân tử của hiện tượng di truyền","Bài 36. Khái quát về di truyền học","Bài 37. Các quy luật di truyền của Mendel","Bài 38. Nucleic acid và gene","Bài 39. Tái bản DNA và phiên mã tạo RNA","Bài 40. Dịch mã và mối quan hệ từ gene đến tính trạng","Bài 41. Đột biến gene"],
    ["Chương XII. Di truyền nhiễm sắc thể","Bài 42. Nhiễm sắc thể và bộ nhiễm sắc thể","Bài 43. Nguyên phân và giảm phân","Bài 44. Nhiễm sắc thể giới tính và cơ chế xác định giới tính","Bài 45. Di truyền liên kết","Bài 46. Đột biến nhiễm sắc thể"],
    ["Chương XIII. Di truyền học với con người và đời sống","Bài 47. Di truyền học với con người","Bài 48. Ứng dụng công nghệ di truyền vào đời sống"],
    ["Chương XIV. Tiến hóa","Bài 49. Khái niệm tiến hóa và các hình thức chọn lọc","Bài 50. Cơ chế tiến hóa","Bài 51. Sự phát sinh và phát triển sự sống trên Trái Đất"]
  ]
};

const $ = (id) => document.getElementById(id);
const gradeSelect = $("grade");
const lessonSelect = $("lesson");
const form = $("studentForm");

function populateLessons(grade) {
  lessonSelect.innerHTML = "";
  if (!grade || !CURRICULUM[grade]) {
    lessonSelect.disabled = true;
    lessonSelect.add(new Option("Vui lòng chọn khối trước", ""));
    return;
  }
  lessonSelect.disabled = false;
  lessonSelect.add(new Option("Chọn bài học", ""));
  CURRICULUM[grade].forEach(group => {
    const optgroup = document.createElement("optgroup");
    optgroup.label = group[0];
    group.slice(1).forEach(title => optgroup.appendChild(new Option(title, title)));
    lessonSelect.appendChild(optgroup);
  });
}
gradeSelect.addEventListener("change", () => populateLessons(gradeSelect.value));

function validClass(value, grade) {
  const match = value.trim().match(/^([6-9])\s*\/\s*(\d{1,2})$/);
  return !!match && match[1] === grade && Number(match[2]) >= 1 && Number(match[2]) <= 20;
}
function chapterFor(grade, lesson) {
  const group = CURRICULUM[grade].find(g => g.slice(1).includes(lesson));
  return group ? group[0] : "";
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("studentName").value.trim().replace(/\s+/g, " ");
  const cls = $("studentClass").value.trim();
  const grade = gradeSelect.value;
  const lesson = lessonSelect.value;
  const error = $("formError");
  error.textContent = "";
  if (name.length < 3) { error.textContent = "Em vui lòng nhập đầy đủ họ và tên."; $("studentName").focus(); return; }
  if (!grade) { error.textContent = "Em hãy chọn khối lớp."; gradeSelect.focus(); return; }
  if (!validClass(cls, grade)) { error.textContent = `Lớp cần đúng định dạng ${grade}/x, ví dụ ${grade}/5.`; $("studentClass").focus(); return; }
  if (!lesson) { error.textContent = "Em hãy chọn bài học muốn truy cập."; lessonSelect.focus(); return; }

  $("welcomeTitle").textContent = `Chào mừng ${name}!`;
  $("welcomeMeta").textContent = `Học sinh lớp ${cls} · Trường THCS Nguyễn Trãi`;
  $("selectedLessonTitle").textContent = lesson;
  $("selectedLessonChapter").textContent = chapterFor(grade, lesson);
  $("selectedGrade").textContent = grade;
  $("welcomePanel").classList.remove("hidden");
  $("welcomePanel").scrollIntoView({behavior:"smooth", block:"start"});
  // Lưu thông tin trên chính thiết bị này; không gửi lên máy chủ.
  try { localStorage.setItem("nt-khtn-student", JSON.stringify({name, cls, grade, lesson})); } catch(e) {}
});
$("changeStudent").addEventListener("click", () => {
  $("welcomePanel").classList.add("hidden");
  $("studentName").focus();
  window.scrollTo({top:$("studentForm").getBoundingClientRect().top + window.scrollY - 100, behavior:"smooth"});
});
$("year").textContent = new Date().getFullYear();
populateLessons("");
