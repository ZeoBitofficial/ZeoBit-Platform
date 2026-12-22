
/* ZeoBit - Application Core
   Initial development mode
*/

document.addEventListener("DOMContentLoaded", () => {
  console.log("ZeoBit application initialized.");

  const notice = document.createElement("div");

  notice.textContent =
    "ZeoBit Development Mode — Demo environment. No real funds are being processed.";

  notice.style.cssText = `
    background: #172554;
    color: #93c5fd;
    padding: 14px;
    text-align: center;
    font-size: 13px;
    border-bottom: 1px solid #2563eb;
  `;

  document.body.prepend(notice);
});
