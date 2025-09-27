//đặt tên biến cho id form
const form = document.getElementById("form__dialog");
const hoten = document.getElementById("hoten");
const email = document.getElementById("email");
const sdt = document.getElementById("sdt");
const add__btn = document.getElementById("add__btn");
//đặt biên cho form__add bằng id
const form__add = document.getElementById("form__add");
//tạo mảng users để lưu người dùng
 let users = JSON.parse(localStorage.getItem("users")) || [];
//bắt sự kiên click về button add__btn bằng id cho form hiện ra
add__btn.addEventListener("click", () => {
    form.showModal();
});
//bắt sự kiện click cho button close__btn,btn__cancel,btn__save bằng id 
form.addEventListener("click", (e) => {
    if (e.target.classList.contains("close__btn")) {
        form.close();
    }
    if (e.target.classList.contains("btn__cancel")) {
        form.close();
    }
    if (e.target.classList.contains("btn__save")) {
        form.close();
    }
});
//xử lý sự kiên submit cho form
form__add.addEventListener("submit", (e) => {
    e.preventDefault();
    // lấy giá trị input của hoten, email, sdt
    const hotenValue = hoten.value;
    const emailValue = email.value;
    const sdtValue = sdt.value;
    // tạo  một oject chứa người dùng với let data
    const data = {
        hoten: hotenValue,
        email: emailValue,
        sdt: sdtValue,
    };
    // lưu vào localStorage
    users.push(data);
    localStorage.setItem("users", JSON.stringify(users));
    //đóng diaglog
    form.close();
    //reset form__content
    form__add.reset();
}); 
