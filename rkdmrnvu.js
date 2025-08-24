// rkdmrnvu_custom.js
document.addEventListener("DOMContentLoaded", function () {
  const bgContainer = document.querySelector(".bg1");
  if (!bgContainer) return;

  // 배경 + 로고 구조
  bgContainer.innerHTML = `
    <div class="custom-banner">
      <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgm0SWTX3nSwvSE_VX8u4hXKrN7CXTSyjfrtnDs-MnyELrk1Q7LOMfLreUqBoqNj5JRTgR5zphln6NI6m5vG8sLBvprf__JEGLK3fUta5KUAtU5pH-BIIlR0a3Ht_pEFR-TnsEXAwISGITzl2VLszb_vdC1xZ3QpOyttkIVZNcTGhyphenhyphenINTe07z9cQnZ516RU/s1536/fd03f15a-0db7-4b4c-b442-8e170dcf366f.png" class="background" alt="배경이미지" />
      <div class="custom-logo">
        <img src="https://www.blogger.com/u/9/blog/page/edit/2681234043544097974/5147219392240623570?hl=ko#" alt="리니지 1.63 센스서버 로고" />
      </div>
    </div>
  `;

  // 스타일 삽입
  const style = document.createElement("style");
  style.innerHTML = `
    .custom-banner {
      position: relative;
      width: 100%;
      max-width: 1180px;  /* Roa 사이즈 */
      margin: 0 auto;
    }
    .custom-banner .background {
      width: 100%;
      display: block;
    }
    .custom-logo {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 10;
      text-align: center;
    }
    .custom-logo img {
      max-width: 80%;
      height: auto;
    }
  `;
  document.head.appendChild(style);
});
