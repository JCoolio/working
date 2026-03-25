let n4y7=(()=>{if(window!==window.top)return{};let s={shadowRoot:null,container:null,isEnabled:!1,screenshotShortcut:null,isDragging:!1,dragStartY:0,containerStartY:50,h5v8:!1,q7w3:!1,dragTooltipContainer:null};async function r(){try{if((await chrome.storage.local.get(["activated"])).activated){var t=await chrome.storage.local.get(["quickTab","quickTabDisabledDomains"]),e=window.location.hostname,i=t.quickTabDisabledDomains||[];s.q7w3=i.includes(e),s.isEnabled=!0===t.quickTab&&!s.h5v8&&!s.q7w3;try{chrome.runtime.sendMessage({action:"getScreenshotShortcut"},t=>{"Extension context invalidated."===chrome.runtime.lastError?.message?(d(),window.q9h4.show()):(t&&t.shortcut&&(s.screenshotShortcut=t.shortcut),(async()=>{if(s.container){var t=s.container.shadowRoot.querySelector(".screenshot-tooltip");if(t)if(s.screenshotShortcut){var i=(t=>t.split("+").map(t=>t.trim()))(s.screenshotShortcut);let e=await e6q1.s4w9("take-screenshot");t.innerHTML=i.map(t=>`<span>${e} ${t=t,{Ctrl:"⌃",Command:"⌘",Shift:"⇧",Alt:"⌥"}[t]||t}</span>`).join("")}else t.innerHTML=`<span>${await e6q1.s4w9("take-screenshot")}</span>`}})())})}catch(t){"Extension context invalidated."===t.message&&(d(),window.q9h4.show())}}else s.isEnabled=!1}catch(t){s.isEnabled=!1,"Extension context invalidated."===t.message&&(d(),window.q9h4.show())}}function l(){let n=s.container.shadowRoot.querySelector(".elements-container");if(n){let i=!1,o=(n.addEventListener("mousedown",function(t){var e;s.isDragging=!0,i=!1,s.dragStartY=t.clientY,n.style.top.includes("%")&&(e=n.getBoundingClientRect(),n.style.transform="none",n.style.top=e.top+"px"),s.containerStartY=parseInt(n.style.top),t.preventDefault()}),document.addEventListener("mousemove",function(t){s.isDragging&&(t=t.clientY-s.dragStartY,5<Math.abs(t)&&(i=!0),t=s.containerStartY+t,t=Math.max(45,Math.min(t,window.innerHeight-50)),n.style.top=t+"px")}),document.addEventListener("mouseup",function(){var t;s.isDragging&&(s.isDragging=!1,i)&&(t=s.container.shadowRoot.querySelector(".elements-container"),t=parseInt(t.style.top),chrome.storage.local.set({quickTabPosition:t}))}),n.style.top||(n.style.top="50%",n.style.transform="translateY(-50%)"),n.querySelector(".screenshot-button"));if(o){let e=o.onclick;o.onclick=t=>{i?i=!1:e&&e.call(o,t)}}}}function c(){var t;s.container&&(t=s.container.shadowRoot.querySelector(".elements-container"))&&t.classList.remove("visible")}function p(){if(s.container){let t=s.container.shadowRoot.querySelector(".elements-container");t&&(t.style.display="flex",requestAnimationFrame(()=>{t.classList.add("visible")}),(e=t.style.top).includes("px"))&&(e=parseInt(e),e=(e=e)<45||e>window.innerHeight-50?{top:"50%",transform:"translateY(-50%)"}:{top:e+"px",transform:"none"},t.style.top=e.top,t.style.transform=e.transform)}var e}function d(){s.container&&s.container.remove(),Object.assign(s,{shadowRoot:null,container:null})}return chrome.storage.onChanged.addListener((t,e)=>{"local"===e&&(t.activated&&(t.activated.newValue?r().then(()=>{s.isEnabled&&p()}):(s.isEnabled=!1,c())),t.quickTab&&(s.isEnabled=!0===t.quickTab.newValue&&!s.h5v8&&!s.q7w3,(s.isEnabled?p:c)()),t.quickTabDisabled&&(s.isEnabled=!t.quickTabDisabled.newValue&&!s.q7w3,(s.isEnabled?p:c)()),t.quickTabDisabledDomains)&&(e=window.location.hostname,t=t.quickTabDisabledDomains.newValue||[],s.q7w3=t.includes(e),s.isEnabled=s.isEnabled&&!s.q7w3,s.q7w3?c():s.h5v8||p())}),(async()=>{await r();var t,e,i,o,n,a=await chrome.storage.local.get(["quickTabPosition"]);d(),(t=document.createElement("div")).id="sm-quick-tab",e=t.attachShadow({mode:"open"}),(i=document.createElement("div")).className="elements-container",(n=document.createElement("div")).className="screenshot-button",n.innerHTML=`
            <div class="close-badge">
                <img src="${chrome.runtime.getURL("i8m7/text-select-close.svg")}" class="close-icon" alt="Close" />
            </div>
            <div class="screenshot-tooltip"></div>
            <img src="${chrome.runtime.getURL("i8m7/quick-tab-sc.svg")}" class="sc-icon" alt="Screenshot" />
        `,n.onclick=async t=>{if(t.target.closest(".close-badge"))t.stopPropagation(),window.r2x9&&window.r2x9.show({feature:"quickTab",title:await e6q1.s4w9("disable-quick-tab-feature"),labels:{current:await e6q1.s4w9("disable-for-current-visit"),global:await e6q1.s4w9("disable-globally")},storage:{key:"quickTab",module:window.n4y7,onSessionDisable:()=>{s.h5v8=!0,s.isEnabled=!1,c()},onDomainDisable:t=>{s.q7w3=!0,s.isEnabled=!1,c()}}});else{t.stopPropagation();try{chrome.runtime.sendMessage({action:"sidepanel_trigger_screenshot"},t=>{"Extension context invalidated."===chrome.runtime.lastError?.message&&(d(),window.q9h4.show())})}catch(t){"Extension context invalidated."===t.message&&(d(),window.q9h4.show())}}},(o=document.createElement("style")).textContent=`
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@500&display=swap');

            .elements-container {
                position: fixed;
                right: 0;
                top: 50%;
                transform: translateY(-50%);
                display: flex;
                flex-direction: column;
                gap: 8px;
                z-index: 2147484647;
                user-select: none;
                opacity: 0;
                visibility: hidden;
                transition: opacity 0.15s ease, visibility 0.15s ease;
                pointer-events: none;
            }

            .elements-container.visible {
                opacity: 1;
                visibility: visible;
            }

            .screenshot-button {
                right: 5px;
                position: relative;
                margin-left: auto;
                background: white;
                border-radius: 50%;
                width: 36px;
                height: 36px;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                border: 1px solid rgba(0, 0, 0, 0.1);
                box-shadow: 0px 4px 6px -2px rgba(0, 0, 0, 0.05), 
                           0px 10px 15px -3px rgba(0, 0, 0, 0.05);
                transition: transform 0.2s ease;
                z-index: 999999;
                pointer-events: auto;
            }
            
            .screenshot-button .close-badge {
                position: absolute;
                top: -8px;
                left: -8px;
                width: 20px;
                height: 20px;
                cursor: pointer;
                opacity: 0;
                visibility: hidden;
                transition: all 0.2s ease;
                z-index: 2;
                background: black;
                border-radius: 50%;
                box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.1);
                display: flex;
                align-items: center;
                justify-content: center;
                pointer-events: auto;
            }

            .screenshot-button .close-badge .close-icon {
                width: 12px;
                height: 12px;
                padding: 4px;
            }

            .screenshot-button:hover .close-badge {
                opacity: 1;
                visibility: visible;
            }

            .screenshot-button .close-badge:hover {
                transform: scale(1.1);
                background: #1F2937;
            }

            .screenshot-tooltip {
                position: absolute;
                top: -36px;
                right: -5px;
                transform: translateX(-50%);
                background: #1F2937;
                color: white;
                padding: 6px 8px;
                border-radius: 6px;
                font-family: 'Inter', sans-serif;
                font-size: 12px;
                font-weight: 500;
                white-space: nowrap;
                opacity: 0;
                visibility: hidden;
                transition: all 0.2s ease;
                display: flex;
                align-items: center;
                gap: 4px;
            }

            .screenshot-tooltip::after {
                content: '';
                position: absolute;
                bottom: -4px;
                right: 14px;
                border-left: 4px solid transparent;
                border-right: 4px solid transparent;
                border-top: 4px solid #1F2937;
            }

            .screenshot-tooltip span {
                display: inline-block;
                min-width: 14px;
                text-align: center;
            }

            .screenshot-button:hover .screenshot-tooltip {
                opacity: 1;
                visibility: visible;
                transform: translateY(-4px);
            }

            .sc-icon {
                width: 20px;
                height: 20px;
            }

            .drag-tooltip-container {
                position: fixed;
                right: 48px;
                top: 50%;
                transform: translateY(calc(-50% - 100px));
                z-index: 2147484646; /* One less than elements-container */
                width: 320px;
            }
            
            .drag-tooltip {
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
                bottom: -7px;
                right: 3%;
                width: 0;
                height: 0;
                border-left: 7px solid transparent;
                border-right: 7px solid transparent;
                border-top: 9px solid #202124;
            }
            
            .drag-tooltip-close {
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
            
            .drag-tooltip-content {
                display: flex;
                padding: 15px;
                align-items: center;
            }
            
            .drag-tooltip-icon {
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
            
            .drag-tooltip-video video {
                width: 70px;
                border-radius: 5px;
            }
            
            .drag-tooltip-text {
                flex: 1;
            }
            
            .drag-tooltip-text h3 {
                margin: 0 0 4px 0;
                font-size: 16px !important;
                font-weight: 500;
                color: white;
                display: flex;
                align-items: center;
                line-height: 1.4;
            }

            .drag-tooltip-text p {
                margin: 0;
                font-size: 14px;
                color: rgba(255, 255, 255, 0.8);
                line-height: 1.4;}
            
            .drag-tooltip-text p, .drag-tooltip-text h3 {
                font-family: 'Inter', sans-serif;
            }
        `,i.appendChild(n),e.appendChild(o),e.appendChild(i),s.shadowRoot=e,s.container=t,document.documentElement.appendChild(t),l(),void 0!==a.quickTabPosition&&((n=s.container.shadowRoot.querySelector(".elements-container")).style.transform="none",n.style.top=a.quickTabPosition+"px"),(s.isEnabled?p:c)()})(),{cleanup:d,h6j9:()=>s}})();window.n4y7=n4y7;