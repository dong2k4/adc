// cart.js - Xử lý giỏ hàng
function handleCart() {
    const cartButtons = document.querySelectorAll(".btn-add-to-cart");
    cartButtons.forEach(button => {
        button.addEventListener("click", function() {
            alert("Sản phẩm đã được thêm vào giỏ hàng!");
        });
    });
}