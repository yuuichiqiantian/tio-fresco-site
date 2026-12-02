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
// 画面全体の読み込みが完全に終わってから実行する（スマホでの空振り防止）
document.addEventListener('DOMContentLoaded', () => {
  const venueButtons = document.querySelectorAll('.venue-btn');
  const mapInfo = document.getElementById('map-info');
  const mapPlaceName = document.getElementById('map-place-name');
  const mapLink = document.getElementById('map-link');

  let currentPlace = '';

  function handleVenueClick(button) {
    const place = button.getAttribute('data-place');

    if (!mapInfo.classList.contains('hidden') && currentPlace === place) {
      mapInfo.classList.add('hidden');
      currentPlace = '';
    } else {
      mapPlaceName.textContent = `📍 ${place}`;
      mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
      mapInfo.classList.remove('hidden');
      currentPlace = place;
    }
  }

  venueButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      handleVenueClick(button);
    });
  });
});