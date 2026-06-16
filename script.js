const form = document.getElementById('checkout-form');
const applyCoupon = document.getElementById('apply-coupon');
const couponFeedback = document.getElementById('coupon-feedback');
const discountAmount = document.getElementById('discount-amount');
const totalAmount = document.getElementById('total-amount');
const toast = document.getElementById('toast');

const baseSubtotal = 104.98;
const shippingCost = 5.0;
const validCoupon = 'SAVE10';
let currentDiscount = 0;

function formatMoney(value) {
  return `$${value.toFixed(2)}`;
}

function updateTotals() {
  discountAmount.textContent = formatMoney(currentDiscount);
  const total = baseSubtotal + shippingCost - currentDiscount;
  totalAmount.textContent = formatMoney(total);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove('hidden');
  toast.classList.add('show');
  window.setTimeout(() => {
    toast.classList.remove('show');
    toast.classList.add('hidden');
  }, 2500);
}

applyCoupon.addEventListener('click', () => {
  const couponInput = form.querySelector('input[name="coupon"]');
  const code = couponInput.value.trim().toUpperCase();

  if (!code) {
    couponFeedback.textContent = 'Enter a coupon code to apply a discount.';
    couponFeedback.style.color = '#b91c1c';
    return;
  }

  if (code === validCoupon) {
    currentDiscount = 10.5;
    couponFeedback.textContent = 'Coupon applied! You saved 10%.';
    couponFeedback.style.color = '#059669';
    updateTotals();
    showToast('Coupon applied successfully');
  } else {
    currentDiscount = 0;
    couponFeedback.textContent = 'Invalid coupon code. Try SAVE10.';
    couponFeedback.style.color = '#b91c1c';
    updateTotals();
  }
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const orderDetails = {
    name: form.fullName.value,
    email: form.email.value,
    total: totalAmount.textContent,
  };

  showToast(`Thank you, ${orderDetails.name}! Your order of ${orderDetails.total} is confirmed.`);
  console.log('Order submitted', orderDetails);
  form.reset();
  currentDiscount = 0;
  updateTotals();
  couponFeedback.textContent = 'Use code SAVE10 for 10% off.';
  couponFeedback.style.color = '#6b7280';
});

updateTotals();
