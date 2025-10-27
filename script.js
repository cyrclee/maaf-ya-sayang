const maafkanBtn = document.getElementById('maafkanBtn');
const tidakBtn = document.getElementById('tidakBtn');
const popup = document.getElementById('popup');
const closePopup = document.getElementById('closePopup');

let tidakSize = 1;
let maafSize = 1;

tidakBtn.addEventListener('click', () => {
  tidakSize -= 0.1;
  maafSize += 0.2;

  tidakBtn.style.transform = `scale(${tidakSize})`;
  maafkanBtn.style.transform = `scale(${maafSize})`;

  // kalau tombol tidak terlalu kecil, ilangin
  if (tidakSize <= 0.3) {
    tidakBtn.style.display = 'none';
  }
});

maafkanBtn.addEventListener('click', () => {
  popup.style.display = 'flex';
});

closePopup.addEventListener('click', () => {
  popup.style.display = 'none';
});
