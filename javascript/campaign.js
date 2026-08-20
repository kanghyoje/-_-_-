const moreButton = document.querySelector('#other-campaign-more');
const poemButton = document.querySelector('#replay-poem')
const poem = document.querySelector('#poem');
const otherBox = document.querySelector('#other-campaign-box');
//필요한 요소들을 먼저 변수에 할당

moreButton.addEventListener('click', function (event) {
  if (document.querySelector('#link-box-parent')) return;
  // 만약 버튼을 눌렀을때 해당 id를 가진 요소가 있다면 함수 종료 (ai 도움)

  poem.style.display = 'none';
  // 화면에서 안보이도록 스타일을 설정


  const parentDiv = document.createElement('div');
  parentDiv.id = 'link-box-parent';
  // 부모가 될 요소 지정 후 id 부여


  const infoDivBox1 = document.createElement('div');
  infoDivBox1.className = 'otherCam-info-box';

  const infoDivBox2 = document.createElement('div');
  infoDivBox2.className = 'otherCam-info-box';
  // 요소들을 담기 위한 div 생성 후 class 부여


  const otherCamInfoBox1 = document.createElement('div');
  otherCamInfoBox1.className = 'other-campaign-info-box';

  const otherCamInfoBox2 = document.createElement('div');
  otherCamInfoBox2.className = 'other-campaign-info-box';
  // infoDivBox을 담기 위한 div 생성 후 class 부여


  const camSite1 = document.createElement('p');
  camSite1.innerText = '잔반 관리 플랫폼 \n THE ZERO';
  camSite1.className = 'other-campaign-title';

  const camSite2 = document.createElement('p');
  camSite2.innerText = '학교 급식 \n 통합 플랫폼';
  camSite2.className = 'other-campaign-title';
  // p 생성 후 글자 삽입, class 부여


  const camSiteLink1 = document.createElement('a');
  camSiteLink1.href = 'https://thezerohada.com/';
  camSiteLink1.target = '_blank'
  camSiteLink1.innerText = '바로가기';
  camSiteLink1.className = 'other-campaign-link';

  const camSiteLink2 = document.createElement('a');
  camSiteLink2.href = 'https://www.sfic.go.kr/';
  camSiteLink2.target = '_blank'
  camSiteLink2.innerText = '바로가기';
  camSiteLink2.className = 'other-campaign-link';

  // a 생성 후 링크를 단 뒤, 안에 글자 삽입

  const camSiteImg1 = document.createElement('img');
  camSiteImg1.src = '../image/THEZERO-logo.png';
  camSiteImg1.alt = 'THEZERO-logo';
  camSiteImg1.className = 'other-campaign-logo';

  const camSiteImg2 = document.createElement('img');
  camSiteImg2.src = '../image/school-food-platform-logo.png';
  camSiteImg2.alt = 'school-food-platform-logo';
  camSiteImg2.className = 'other-campaign-logo';
  // img 생성 후 경로와 alt, class 설정


  infoDivBox1.appendChild(camSite1);
  infoDivBox1.appendChild(camSiteLink1);
  otherCamInfoBox1.appendChild(infoDivBox1);
  otherCamInfoBox1.appendChild(camSiteImg1);
  parentDiv.appendChild(otherCamInfoBox1)

  infoDivBox2.appendChild(camSite2);
  infoDivBox2.appendChild(camSiteLink2);
  otherCamInfoBox2.appendChild(infoDivBox2);
  otherCamInfoBox2.appendChild(camSiteImg2);
  parentDiv.appendChild(otherCamInfoBox2)
  // 작은 div에 요소들을 넣은 뒤 큰 div에 추가


  otherBox.appendChild(parentDiv);
});

poemButton.addEventListener('click', function () {
  const parentDiv = document.querySelector('#link-box-parent');
  // 위 함수에서 만든 지역변수지만 id가 있기에 다시 불러오기 가능 (ai 도움)

  if (parentDiv) {
    parentDiv.remove()

  } // 만약 해당 div가 존재할 시 보이지 않도록 조정 (ai 도움)

  poem.style.display = 'block';
  // 시를 다시 볼 수 있도록 display를 바꿈
});
