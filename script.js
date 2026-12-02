// const contactForm = document.getElementById('contact-form');

// contactForm.addEventListener('submit', (e) => {
  // ページが勝手にリロードされるのを防ぐ
  // e.preventDefault();

  // 入力された値を取り出す
//   const name = document.getElementById('name').value;
//   const contact = document.getElementById('contact').value;

//   // メッセージを表示
//   alert(`${name} さん、お問い合わせありがとうございます！\n${contact} 宛てに折り返しご連絡いたします。`);

//   // 入力欄を空っぽにリセット
//   contactForm.reset();
// });
// 場所ボタンをすべて取得する
const venueButtons = document.querySelectorAll('.venue-btn');
const mapInfo = document.getElementById('map-info');
const mapPlaceName = document.getElementById('map-place-name');
const mapLink = document.getElementById('map-link');

// 現在開いている施設名を記憶しておく変数（最初は空っぽ）
let currentPlace = '';

venueButtons.forEach(button => {
  button.addEventListener('click', () => {
    const place = button.getAttribute('data-place');

    // もし「すでに表示されていて」かつ「同じボタンがもう一度押された」場合は閉じる
    if (!mapInfo.classList.contains('hidden') && currentPlace === place) {
      mapInfo.classList.add('hidden');
      currentPlace = ''; // 記憶をリセット
    } else {
      // 別のボタンが押された、または閉じていた場合は新しく表示する
      mapPlaceName.textContent = `📍 ${place}`;
      mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
      mapInfo.classList.remove('hidden');
      currentPlace = place; // 今開いた場所を記憶
    }
  });
});