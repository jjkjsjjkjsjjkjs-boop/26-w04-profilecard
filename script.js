document.addEventListener('DOMContentLoaded', () => {
  const likeBtn = document.getElementById('likeBtn');
  const likeCountSpan = document.getElementById('likeCount');
  const likeTextSpan = document.getElementById('likeText');
  const heartIcon = likeBtn.querySelector('i');

  let count = 0;
  let isLiked = false;

  // 응원하기 버튼 클릭 이벤트 Listener handler
  likeBtn.addEventListener('click', () => {
    if (!isLiked) {
      count++;
      isLiked = true;
      likeBtn.classList.add('liked');
      heartIcon.classList.remove('fa-regular');
      heartIcon.classList.add('fa-solid');
      likeTextSpan.textContent = '응원 완료!';
    } else {
      count--;
      isLiked = false;
      likeBtn.classList.remove('liked');
      heartIcon.classList.remove('fa-solid');
      heartIcon.classList.add('fa-regular');
      likeTextSpan.textContent = '응원하기';
    }

    likeCountSpan.textContent = count;
  });
});