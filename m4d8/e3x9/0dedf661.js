let q9h4=(()=>{if(window!==window.top)return{};let i={container:null,isShown:!1};function r(){i.container&&(i.container.remove(),i.container=null,i.isShown=!1)}return{show:function(){if(!i.container&&!i.isShown){var t=document.createElement("div"),o=(t.id="sm-update-notification",t.attachShadow({mode:"open"}));let e=document.createElement("div");e.className="notification",e.innerHTML=`
            <div class="notification-inner">
                <button class="close-button">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M15 5L5 15M5 5L15 15" stroke="#94A3B8" stroke-width="1.67" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
                <svg class="exclamation-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#eb2525" stroke-width="2"/>
                    <path d="M12 7V13" stroke="#eb2525" stroke-width="2" stroke-linecap="round"/>
                    <circle cx="12" cy="16" r="1" fill="#eb2525"/>
                </svg>
                <div class="content">
                    <div class="title">SolveMyBook was updated</div>
                    <div class="message">Please <strong>refresh</strong> the browser tab for SolveMyBook to work properly.</div>
                </div>
                <button class="refresh-button">Refresh Page</button>
            </div>
        `,e.querySelector(".refresh-button").onclick=()=>{window.location.reload()};e.querySelector(".close-button").onclick=()=>{r()};var n=document.createElement("style");n.textContent=`
            .notification {
                position: fixed;
                right: 20px;
                bottom: 20px;
                z-index: 2147484647;
                transform: translateY(150%);
                transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                max-width: 320px;
                width: calc(100% - 40px);
            }

            .notification.show {
                transform: translateY(0);
            }

            .notification-inner {
                position: relative;
                background: white;
                padding: 24px;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 16px;
                box-shadow: 0 4px 6px rgba(32, 33, 36, 0.28);
                text-align: center;
                border: 1px solid #E2E8F0;
                border-radius: 16px;
            }

            .close-button {
                position: absolute;
                top: 12px;
                right: 12px;
                padding: 6px;
                background: transparent;
                border: none;
                cursor: pointer;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: background-color 0.2s ease;
            }

            .close-button:hover {
                background-color: #F1F5F9;
            }

            .exclamation-icon {
                margin-bottom: 4px;
            }

            .content {
                display: flex;
                flex-direction: column;
                gap: 8px;
            }

            .title {
                color: #111827;
                font-size: 18px;
                font-weight: 600;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
            }

            .message {
                color: #6B7280;
                font-size: 14px;
                line-height: 1.4;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
            }

            .refresh-button {
                background-color: #F1F5F9;
                color: #475569;
                border: none;
                padding: 12px 24px;
                border-radius: 100px;
                font-size: 15px;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.2s ease;
                width: 100%;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
            }

            .refresh-button:hover {
                background-color: #e21a23;
                color: white;
            }
        `,o.appendChild(n),o.appendChild(e),document.documentElement.appendChild(t),i.container=t,requestAnimationFrame(()=>{e.classList.add("show")}),i.isShown=!0}},cleanup:r}})();window.q9h4=q9h4;