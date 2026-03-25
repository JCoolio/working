let r2x9=(()=>{let r={shadowRoot:null,container:null,modal:null,isVisible:!1,currentConfig:null};async function l(){var o=r.modal.querySelector('input[name="disable-option"]:checked').value,e=r.currentConfig;"global"===o?chrome.storage.local.set({[e.storage.key]:!1}):e.storage.module&&(e.storage.onSessionDisable?e.storage.onSessionDisable():e.storage.module.h6j9().isEnabled=!1),s()}function s(){r.modal&&(r.modal.style.display="none",r.isVisible=!1)}return{show:async function(o={feature:"textSelection",title:"Disable Text Selection Feature",labels:{current:"Disable for current visit",global:"Disable globally"},storage:{key:"textSelection",module:window.b8k1}}){r.modal||((e=document.createElement("div")).id="sm-disable-options",i=e.attachShadow({mode:"open"}),(t=document.createElement("div")).className="disable-modal",t.style.display="none",t.innerHTML=`
            <div class="overlay"></div>
            <div class="modal-content">
                <button class="close-icon" title="${await e6q1.s4w9("close")}">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
                <h2>${await e6q1.s4w9("disable-text-selection-feature")}</h2>
                <div class="options">
                    <label class="radio-option">
                        <input type="radio" name="disable-option" value="current" checked>
                        <span class="radio-label">${await e6q1.s4w9("disable-for-current-visit")}</span>
                    </label>
                    <label class="radio-option">
                        <input type="radio" name="disable-option" value="global">
                        <span class="radio-label">${await e6q1.s4w9("disable-globally")}</span>
                    </label>
                    <span class="hint">${await e6q1.s4w9("you-can-re-enable-in-settings-at-any-time")}</span>
                </div>
                
                <div class="actions">
                    <button class="cancel-btn">${await e6q1.s4w9("cancel")}</button>
                    <button class="confirm-btn">${await e6q1.s4w9("confirm")}</button>
                </div>
            </div>
        `,(a=document.createElement("style")).textContent=`
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }

            @keyframes slideUp {
                from { 
                    opacity: 0;
                    transform: translate(-50%, calc(-50% + 10px));
                }
                to { 
                    opacity: 1;
                    transform: translate(-50%, -50%);
                }
            }

            .overlay {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.4);
                backdrop-filter: blur(2px);
                animation: fadeIn 0.2s ease-out;
                z-index: 2147484637;
            }

            .modal-content {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: white;
                border-radius: 12px;
                padding: 24px;
                width: 360px;
                z-index: 2147484638;
                opacity: 0;
                animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                box-shadow: 0px 8px 16px -4px rgba(0, 0, 0, 0.1), 0px 4px 6px -2px rgba(0, 0, 0, 0.05);
            }

            .close-icon {
                position: absolute;
                top: 16px;
                right: 16px;
                width: 32px;
                height: 32px;
                padding: 4px;
                background: none;
                border: none;
                border-radius: 8px;
                color: #6B7280;
                cursor: pointer;
                transition: all 0.2s ease;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .close-icon:hover {
                background: #F3F4F6;
                color: #374151;
            }

            h2 {
                font-family: 'Inter', sans-serif;
                font-size: 16px;
                font-weight: 600;
                color: #1F2937;
                margin: 0 0 20px 0;
            }

            span {
                font-family: 'Inter', sans-serif;
            }

            .options {
                display: flex;
                flex-direction: column;
                gap: 16px;
                margin-bottom: 24px;
            }

            .radio-option {
                display: flex;
                align-items: center;
                gap: 8px;
                font-family: 'Inter', sans-serif;
                font-size: 14px;
                color: #374151;
                cursor: pointer;
            }

            .radio-label {
                font-weight: 500;
            }

            .hint {
                font-size: 13px;
                color: #6B7280;
                margin-left: 4px;
            }

            input[type="radio"] {
                appearance: none;
                width: 16px;
                height: 16px;
                border: 2px solid #D1D5DB;
                border-radius: 50%;
                margin: 0;
                position: relative;
                cursor: pointer;
            }

            input[type="radio"]:checked {
                border-color: #eb2525;
            }

            input[type="radio"]:checked::after {
                content: '';
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 8px;
                height: 8px;
                background: #eb2525;
                border-radius: 50%;
            }

            .actions {
                display: flex;
                justify-content: flex-end;
                gap: 12px;
            }

            button {
                font-family: 'Inter', sans-serif;
                font-size: 14px;
                font-weight: 500;
                padding: 8px 16px;
                border-radius: 6px;
                cursor: pointer;
                transition: all 0.2s ease;
            }

            .cancel-btn {
                background: white;
                border: 1px solid #D1D5DB;
                color: #374151;
            }

            .cancel-btn:hover {
                background: #F3F4F6;
            }

            .confirm-btn {
                background: #eb2525;
                border: none;
                color: white;
            }

            .confirm-btn:hover {
                opacity: 0.9;
            }
        `,i.appendChild(a),i.appendChild(t),r.shadowRoot=i,r.container=e,a=(r.modal=t).querySelector(".overlay"),i=t.querySelector(".cancel-btn"),n=t.querySelector(".confirm-btn"),t=t.querySelector(".close-icon"),a.addEventListener("click",s),i.addEventListener("click",s),n.addEventListener("click",l),t.addEventListener("click",s),await!document.documentElement.appendChild(e)),r.currentConfig=o;var e,n,t,a=r.modal.querySelector("h2"),i=r.modal.querySelectorAll(".radio-label");return a&&(a.textContent=o.title),i[0]&&(i[0].textContent=o.labels.current),i[1]&&(i[1].textContent=o.labels.global),r.modal.style.display="block",r.isVisible=!0,r.modal},hide:s,cleanup:function(){r.container&&r.container.remove(),Object.assign(r,{shadowRoot:null,container:null,modal:null,isVisible:!1,currentConfig:null})}}})();window.r2x9=r2x9;