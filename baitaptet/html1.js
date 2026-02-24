// 120. Viết một chương trình kiểm tra nếu mảng có chứa phần tử rỗng.
// 121. Sử dụng Array.filter() để lọc ra các phần tử nhỏ hơn 10 trong mảng.
// 122. Viết một chương trình yêu cầu người dùng nhập vào một số và kiểm tra nếu số đó là số chính phương.
// 123. Viết chương trình tìm giá trị tuyệt đối của một số nhập vào từ người dùng.
// 124. Viết một chương trình sử dụng while loop để in các số trong mảng lớn hơn 50.
// 125. Viết một chương trình đếm số lần xuất hiện của một phần tử trong mảng.
// 126. Viết chương trình chuyển đổi chuỗi thành mảng bằng cách sử dụng split().
// 127. Viết một chương trình kiểm tra chuỗi có phải là số nguyên dương không.
// 128. Viết một hàm kiểm tra mảng có phải là mảng số nguyên tố không.
// 129. Sử dụng Math.random() để tạo một mảng gồm 5 phần tử ngẫu nhiên.
// 130. Viết một chương trình yêu cầu người dùng nhập vào một số và kiểm tra nếu nó là số chính phương.
// 131. Viết một chương trình đảo ngược mảng sử dụng phương thức reverse().
// 132. Viết chương trình tính tổng tất cả các số trong mảng đã nhập.
// 133. Viết một chương trình yêu cầu người dùng nhập tên và kiểm tra nếu tên có chứa chữ cái "a" không.
// 134. Viết một chương trình yêu cầu người dùng nhập vào số ngày trong tuần và in ra tên ngày tương ứng.
// 135. Viết một chương trình kiểm tra mảng có phần tử là chuỗi hay không.
// 136. Viết một chương trình tính tích của tất cả các phần tử trong mảng.
// 137. Viết một chương trình tính trung bình cộng của các phần tử trong mảng.
// 138. Viết một chương trình yêu cầu người dùng nhập vào một chuỗi và kiểm tra nếu chuỗi đó có chữ số không.
// 139. Viết một chương trình kiểm tra một số có phải là số nguyên tố không.
// 140. Viết một chương trình tạo một mảng mới chứa các số lớn hơn 50 trong mảng gốc.

//menu 120 - 140
const menu = `
=========== MENU 120 - 140 ===========
120. Kiểm tra mảng có phần tử rỗng
121. Lọc phần tử nhỏ hơn 10
122. Kiểm tra số chính phương
123. Tìm giá trị tuyệt đối
124. In số lớn hơn 50
125. Đếm số lần xuất hiện
126. Chuyển đổi chuỗi thành mảng
127. Kiểm tra số nguyên dương
128. Kiểm tra mảng số nguyên tố
129. Tạo mảng ngẫu nhiên
130. Kiểm tra số chính phương
131. Đảo ngược mảng
132. Tính tổng mảng
133. Kiểm tra tên chứa chữ "a"
134. In tên ngày trong tuần
135. Kiểm tra mảng có phần tử là chuỗi
136. Tính tích mảng
137. Tính trung bình cộng
138. Kiểm tra chuỗi có chữ số
139. Kiểm tra số nguyên tố
140. Tạo mảng mới chứa số lớn hơn 50
=======================================
`;
let choice = +prompt(menu + "\nNhập lựa chọn của bạn:");
switch (choice) {
  case 120:
    const arr120 = prompt(
      "Nhập mảng (các phần tử cách nhau bằng dấu phẩy):",
    ).split(",");
    alert(
      checkEmptyElement(arr120)
        ? "Mảng có chứa phần tử rỗng."
        : "Mảng không chứa phần tử rỗng.",
    );
    break;
  case 121:
    const arr121 = prompt("Nhập mảng số (các phần tử cách nhau bằng dấu phẩy):")
      .split(",")
      .map(Number);
    alert("Các phần tử nhỏ hơn 10: " + filterLessThan10(arr121).join(", "));
    break;
  case 122:
    const num122 = +prompt("Nhập một số:");
    alert(
      isPerfectSquare(num122)
        ? num122 + " là số chính phương."
        : num122 + " không phải là số chính phương.",
    );
    break;
  case 123:
    const num123 = +prompt("Nhập một số:");
    alert("Giá trị tuyệt đối của " + num123 + " là " + Math.abs(num123));
    break;
  case 124:
    const arr124 = prompt("Nhập mảng số (các phần tử cách nhau bằng dấu phẩy):")
      .split(",")
      .map(Number);
    let result124 = "";
    let i = 0;
    while (i < arr124.length) {
      if (arr124[i] > 50) {
        result124 += arr124[i] + " ";
      }
      i++;
    }
    alert("Các số lớn hơn 50: " + result124.trim());
    break;
  case 125:
    const arr125 = prompt(
      "Nhập mảng (các phần tử cách nhau bằng dấu phẩy):",
    ).split(",");
    const element125 = prompt("Nhập phần tử cần đếm:");
    const count125 = arr125.filter((el) => el === element125).length;
    alert(
      "Phần tử '" + element125 + "' xuất hiện " + count125 + " lần trong mảng.",
    );
    break;
  case 126:
    const str126 = prompt("Nhập một chuỗi:");
    const arr126 = str126.split(",");
    alert("Mảng sau khi chuyển đổi: " + arr126.join(", "));
    break;
  case 127:
    const str127 = prompt("Nhập một chuỗi:");
    const num127 = Number(str127);
    alert(
      num127 > 0 && Number.isInteger(num127)
        ? str127 + " là số nguyên dương."
        : str127 + " không phải là số nguyên dương.",
    );
    break;
  case 128:
    const arr128 = prompt("Nhập mảng số (các phần tử cách nhau bằng dấu phẩy):")
      .split(",")
      .map(Number);
    const isPrime128 = arr128.every((num) => {
      if (num < 2) return false;
      for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
      }
      return true;
    });
    alert(
      isPrime128
        ? "Mảng là mảng số nguyên tố."
        : "Mảng không phải là mảng số nguyên tố.",
    );
    break;
  case 129:
    const randomArray129 = Array.from({ length: 5 }, () =>
      Math.floor(Math.random() * 100),
    );
    alert("Mảng ngẫu nhiên: " + randomArray129.join(", "));
    break;
  case 130:
    const num130 = +prompt("Nhập một số:");
    alert(
      isPerfectSquare(num130)
        ? num130 + " là số chính phương."
        : num130 + " không phải là số chính phương.",
    );
    break;
  case 131:
    const arr131 = prompt(
      "Nhập mảng (các phần tử cách nhau bằng dấu phẩy):",
    ).split(",");
    const reversedArr131 = arr131.reverse();
    alert("Mảng sau khi đảo ngược: " + reversedArr131.join(", "));
    break;
  case 132:
    const arr132 = prompt("Nhập mảng số (các phần tử cách nhau bằng dấu phẩy):")
      .split(",")
      .map(Number);
    const sum132 = arr132.reduce((acc, num) => acc + num, 0);
    alert("Tổng của các số trong mảng: " + sum132);
    break;
  case 133:
    const name133 = prompt("Nhập tên:");
    alert(
      name133.includes("a")
        ? "Tên có chứa chữ cái 'a'."
        : "Tên không chứa chữ cái 'a'.",
    );
    break;
  case 134:
    const dayNum134 = +prompt("Nhập số ngày trong tuần (1-7):");
    let dayName134;
    switch (dayNum134) {
      case 1:
        dayName134 = "Chủ nhật";
        break;
      case 2:
        dayName134 = "Thứ hai";
        break;
      case 3:
        dayName134 = "Thứ ba";
        break;
      case 4:
        dayName134 = "Thứ tư";
        break;
      case 5:
        dayName134 = "Thứ năm";
        break;
      case 6:
        dayName134 = "Thứ sáu";
        break;
      case 7:
        dayName134 = "Thứ bảy";
        break;
      default:
        dayName134 = "Lựa chọn không hợp lệ";
    }
    alert(dayName134);
    break;
  case 135:
    const arr135 = prompt(
      "Nhập mảng (các phần tử cách nhau bằng dấu phẩy):",
    ).split(",");
    const hasString135 = arr135.some((el) => typeof el === "string");
    alert(
      hasString135
        ? "Mảng có phần tử là chuỗi."
        : "Mảng không có phần tử là chuỗi.",
    );
    break;
  case 136:
    const arr136 = prompt("Nhập mảng số (các phần tử cách nhau bằng dấu phẩy):")
      .split(",")
      .map(Number);
    const product136 = arr136.reduce((acc, num) => acc * num, 1);
    alert("Tích của các số trong mảng: " + product136);
    break;
  case 137:
    const arr137 = prompt("Nhập mảng số (các phần tử cách nhau bằng dấu phẩy):")
      .split(",")
      .map(Number);
    const average137 =
      arr137.reduce((acc, num) => acc + num, 0) / arr137.length;
    alert("Trung bình cộng của các số trong mảng: " + average137);
    break;
  case 138:
    const str138 = prompt("Nhập một chuỗi:");
    const hasDigit138 = /\d/.test(str138);
    alert(hasDigit138 ? "Chuỗi có chứa chữ số." : "Chuỗi không chứa chữ số.");
    break;
  case 139:
    const num139 = +prompt("Nhập một số:");
    let isPrime139 = true;
    if (num139 < 2) {
      isPrime139 = false;
    }
    for (let i = 2; i <= Math.sqrt(num139); i++) {
      if (num139 % i === 0) {
        isPrime139 = false;
        break;
      }
    }
    alert(
      isPrime139
        ? num139 + " là số nguyên tố."
        : num139 + " không phải là số nguyên tố.",
    );
    break;
  case 140:
    const arr140 = prompt("Nhập mảng số (các phần tử cách nhau bằng dấu phẩy):")
      .split(",")
      .map(Number);
    const filteredArr140 = arr140.filter((num) => num > 50);
    alert("Mảng mới chứa các số lớn hơn 50: " + filteredArr140.join(", "));
    break;

  default:
    alert("Lựa chọn không hợp lệ. Vui lòng chọn từ 120 đến 140.");
    break;
}
