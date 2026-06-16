// HTML 문서가 준비되면 → function 안의 JavaScript 코드를 실행한다
// 본 코드는 defer이 있으므로 없어도 됨
document.addEventListener("DOMContentLoaded", function () {
  var body = document.body; // body 태그 가져오기
  var themeButton = document.getElementById("themeToggle"); // 다크 모드 버튼
  var dark = false; // 다크 모드 상태 저장

  // 저장된 테마 확인
  var savedTheme = localStorage.getItem("theme");

  if (savedTheme == "dark") {
    body.classList.add("dark-mode");
    dark = true;

    if (themeButton != null) {
      themeButton.innerHTML = "라이트 모드";
    }
  }

  // 아 줄도 안전한 실행을 위해 작성
  if (themeButton != null) {
    // 버튼이 있으면
    themeButton.onclick = function () {
      // 버튼 클릭 시 실행

      if (dark == false) {
        // 다크 모드가 아니면
        body.classList.add("dark-mode"); // 다크 모드 클래스 추가
        themeButton.innerHTML = "라이트 모드"; // 버튼 글자 변경
        dark = true; // 다크 모드 상태로 변경

        localStorage.setItem("theme", "dark");
      } else {
        // 다크 모드이면
        body.classList.remove("dark-mode"); // 다크 모드 클래스 제거
        themeButton.innerHTML = "다크 모드"; // 버튼 글자 변경
        dark = false; // 라이트 모드 상태로 변경

        localStorage.setItem("theme", "light");
      }
    };
  }

  // 모든 .card 요소에 클릭 이벤트를 등록하여, 클릭한 카드에 active-card 클래스를 추가
  var cards = document.getElementsByClassName("card"); // 카드 요소 가져오기

  for (var i = 0; i < cards.length; i++) {
    // 카드 개수만큼 반복
    cards[i].onclick = function () {
      // 카드 클릭 시 실행
      this.classList.add("active-card"); // 선택 효과 추가
    };
  }
  /* Javascript 코드 수정 들어간 부분 */
  // form이 제출될 때 이름·이메일·메시지 입력 여부를 검사하고, 비어 있으면 오류 메시지를,
  // 모두 입력되면 성공 메시지를 출력한 뒤 실제 전송은 막는 코드
  var form = document.querySelector("form"); // form 태그 가져오기

  if (form != null) {
    // form이 있으면
    form.onsubmit = function () {
      // 폼 제출 시 실행

      var name = document.getElementById("contact-name").value; // 이름 값
      var email = document.getElementById("contact-email").value; // 이메일 값
      var reason = document.getElementById("contact-reason").value; // 연락 이유 값
      var message = document.getElementById("contact-message").value; // 메시지 값
      var result = document.getElementById("result"); // 결과 출력 위치

      if (result == null) {
        // 결과 출력 위치가 없으면
        result = document.createElement("p"); // p 태그 생성
        result.id = "result"; // id 지정
        result.className = "form-result"; // CSS 적용용 클래스 추가
        form.appendChild(result); // form 안에 추가
      }

      if (name == "") {
        // 이름이 비어 있으면
        result.innerHTML = "이름을 입력해주세요."; // 오류 메시지
        result.classList.remove("success"); // 성공 클래스 제거
        result.classList.add("error"); // 오류 클래스 추가
        return false; // 제출 중지
      }

      if (email == "") {
        // 이메일이 비어 있으면
        result.innerHTML = "이메일을 입력해주세요."; // 오류 메시지
        result.classList.remove("success"); // 성공 클래스 제거
        result.classList.add("error"); // 오류 클래스 추가
        return false; // 제출 중지
      }

      if (reason == "") {
        // 연락 이유가 비어 있으면
        result.innerHTML = "연락 이유를 선택해주세요."; // 오류 메시지
        result.classList.remove("success"); // 성공 클래스 제거
        result.classList.add("error"); // 오류 클래스 추가
        return false; // 제출 중지
      }

      if (message == "") {
        // 메시지가 비어 있으면
        result.innerHTML = "문의 내용을 작성해주세요."; // 오류 메시지
        result.classList.remove("success"); // 성공 클래스 제거
        result.classList.add("error"); // 오류 클래스 추가
        return false; // 제출 중지
      }

      // 제대로 입력하였으면
      result.innerHTML = name + "님, 문의 내용이 이지현에게 전송되었습니다."; // 성공 메시지
      result.classList.remove("error"); // 오류 클래스 제거
      result.classList.add("success"); // 성공 클래스 추가

      form.reset(); // 입력값 초기화
      return false; // 실제 전송 막기
    };
  }

  // toTop 버튼이 있으면 스크롤이 250px 이상 내려갔을 때 버튼을 보이게 하고,
  // 버튼을 클릭하면 화면을 맨 위로 이동
  var topButton = document.getElementById("toTop"); // 맨 위 버튼 가져오기

  if (topButton != null) {
    // 버튼이 있으면
    window.onscroll = function () {
      // 스크롤할 때 실행

      if (window.scrollY > 250) {
        // 250px 이상 내려가면
        topButton.classList.add("show"); // 버튼 보이기
      } else {
        // 위쪽이면
        topButton.classList.remove("show"); // 버튼 숨기기
      }
    };

    topButton.onclick = function () {
      // 버튼 클릭 시 실행
      window.scrollTo(0, 0); // 맨 위로 이동
    };
  }
});

/* Javascript 코드 추가된 부분 */
// 기술 스택 영역에서 BACKEND, FRONTEND 버튼을 클릭했을 때
// 해당 버튼 바로 아래에 있는 콘텐츠를 찾아와
// 햄버거 메뉴처럼 펼쳐지거나 다시 접히도록(active 클래스 토글) 만드는 코드
const buttons = document.querySelectorAll(".skill-btn1, .skill-btn2");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const content =
      button.nextElementSibling; /* 바로 다음 요소, 그 안에 형제 내용 (ex. btn1 안에 content li 내용) */
    content.classList.toggle("open");
  });
});
