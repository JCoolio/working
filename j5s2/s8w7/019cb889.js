(()=>{var i=navigator.userAgent.includes("Edg/");if(!i){let o=null,t=null;function n(){chrome.storage.local.get("tooltipOnboardings",i=>{i.tooltipOnboardings?.pinSidePanel||chrome.action.getUserSettings().then(i=>{i.isOnToolbar?(o&&(o.remove(),o=null),e()):((async()=>{var i,t;o||(i=await getTranslation("pin-extension-tooltip"),t=await getTranslation("click")||"Click",(o=document.createElement("div")).className="pin-tooltip-container",t=`
      <div class="pin-tooltip">
        <div class="tooltip-pointer"></div>
        <button class="pin-tooltip-close">
          <img src="/i8m7/close-icon.svg" alt="Close" draggable="false">
        </button>
        <div class="pin-tooltip-content">
          <div class="pin-tooltip-icon">
            <div class="pin-tooltip-video">
              <video src="/i8m7/pin-ext-demo.mp4" autoplay muted loop playsinline></video>
            </div>
          </div>
          <div class="pin-tooltip-text">
            <h3>${t} " <img src="/i8m7/pin-ic.svg" alt="Pin Icon" draggable="false"> " </h3>
            <p data-i18n="pin-extension-tooltip">${i}</p>
          </div>
        </div>
       
      </div>
    `,o.innerHTML=t,document.body.appendChild(o),o.querySelector(".pin-tooltip-close").addEventListener("click",()=>{o.remove(),o=null,e(),chrome.storage.local.get(["tooltipOnboardings"],i=>{i=i.tooltipOnboardings||{};i.pinSidePanel=!0,chrome.storage.local.set({tooltipOnboardings:i})})}))})(),e(),t=setInterval(()=>{chrome.action.getUserSettings().then(i=>{i.isOnToolbar&&o&&(o.remove(),o=null,e())}).catch(i=>{e()})},1e3))}).catch(i=>{})})}function e(){t&&(clearInterval(t),t=null)}document.addEventListener("DOMContentLoaded",()=>{var i;(i=document.createElement("style")).textContent=`
      .pin-tooltip-video video{
              border-radius: 5px;
            width: 70px;
        }
      .pin-tooltip-container {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 10000;
        display: flex;
        justify-content: center;
        padding: 15px;
        padding-top: 10px;
      }
      
      .pin-tooltip {
        background-color: #202124;
        color: white;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        max-width: 320px;
        width: 100%;
        position: relative;
        display: flex;
        flex-direction: column;
        overflow: visible;
      }
      
      .tooltip-pointer {
        position: absolute;
        top: -7px;
        right: 3%;
        transform: translateX(-50%);
        width: 0;
        height: 0;
        border-left: 7px solid transparent;
        border-right: 7px solid transparent;
        border-bottom: 9px solid #202124;
      }
      
      .pin-tooltip-close {
        position: absolute;
        top: 8px;
        right: 8px;
        background: none;
        border: none;
        cursor: pointer;
        padding: 5px;
        z-index: 1;
        filter: invert(1);
      }
      
      .pin-tooltip-content {
        display: flex;
        padding: 15px;
        align-items: center;
      }
      
      .pin-tooltip-icon {
        margin-right: 15px;
        background: white;
        min-width: 48px;
        height: 48px;
        border-radius: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      
      .pin-tooltip-icon img {
        width: 24px;
        height: 24px;
      }
      
      .pin-tooltip-text {
        flex: 1;
      }
      
      .pin-tooltip-text h3 {
        margin: 0 0 4px 0;
        font-size: 16px;
        font-weight: 500;
        color: white;
        display: flex;
        align-items: center;
      }
      
      .pin-tooltip-text h3 img {
        width: 18px;
        height: 18px;
        margin: 0 2px;
      }
      
      .pin-tooltip-text p {
        margin: 0;
        font-size: 14px;
        color: rgba(255, 255, 255, 0.8);
        line-height: 1.4;
      }
    `,document.head.appendChild(i),n(),chrome.runtime.onMessage.addListener((i,t,sendResponse)=>{"sidepanel_triggered"===i.action&&setTimeout(n,300)})}),window.addEventListener("beforeunload",()=>{e()})}})();