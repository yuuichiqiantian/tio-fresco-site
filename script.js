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

let currentPlace = '';

// クリック・タップ共通の処理関数
function handleVenueClick(button) {
  const place = button.getAttribute('data-place');

  // すでに開いていて、同じボタンを押したなら閉じる
  if (!mapInfo.classList.contains('hidden') && currentPlace === place) {
    mapInfo.classList.add('hidden');
    currentPlace = '';
  } else {
    // 別の場所、または閉じていたなら開く
    mapPlaceName.textContent = `📍 ${place}`;
    mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
    mapInfo.classList.remove('hidden');
    currentPlace = place;
  }
}

// パソコンのクリックとスマホのタップ両方に反応させる
venueButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault(); // 画面の変なスクロールや誤作動を防ぐ
    handleVenueClick(button);
  });
});