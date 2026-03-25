window.n5k8=new class{constructor(){this.state={shadowRoot:null,container:null,modal:null,isVisible:!1}}async createModal(){var o,t,e,i;this.state.container||((o=document.createElement("div")).id="sm-extension-moved-warning",i=o.attachShadow({mode:"open"}),(t=document.createElement("div")).className="extension-moved-modal",t.innerHTML=`
                <div class="overlay"></div>
                <div class="modal-content">
                    <button class="close-btn" title="Dismiss for 5 minutes">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                    <div class="content-wrapper">
                        <div class="header">
                            <div class="branding">
                                <img class="logo" alt="Logo">
                            </div>
                        </div>
                        <div class="title-section">
                            <div class="error-indicator">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                    <path d="M12 9V13M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                                <span>Error</span>
                            </div>
                            <h2 class="modal-title">Extension Folder Moved or Deleted</h2>
                        </div>

                        <div class="error-message">
                            The SolveMyBook extension folder has been moved, renamed, or deleted from its original location.
                            <br>
                            This extension will no longer work until you re-download and re-install it.
                        </div>

                        <div class="instructions-section">
                            <div class="instruction-item error">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                    <path d="M12 9V13M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                                <span>All extension features are now disabled</span>
                            </div>

                            <div class="instruction-item warning">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                    <path d="M12 9V13M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                                <span>Chrome extensions cannot recover from this state</span>
                            </div>
                        </div>

                        <div class="action-section">
                            <button class="action-btn primary-btn" data-action="download">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                    <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15M7 10L12 15M12 15L17 10M12 15V3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                                <span>Download Extension Again</span>
                            </button>
                            <button class="action-btn secondary-btn" data-action="reload">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                    <path d="M4 4V9H4.58152M19.9381 11C19.446 7.05369 16.0796 4 12 4C8.64262 4 5.76829 6.06817 4.58152 9M4.58152 9H9M20 20V15H19.4185M19.4185 15C18.2317 17.9318 15.3574 20 12 20C7.92038 20 4.55399 16.9463 4.06189 13M19.4185 15H15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                                <span>Reload Page to Retry</span>
                            </button>
                        </div>

                        <div class="help-section">
                            <h3>Why did this happen?</h3>
                            <ul>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                                    </svg>
                                    The extension folder was moved to a different location
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                                    </svg>
                                    The folder was renamed or deleted
                                </li>
                                <li>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                                    </svg>
                                    Common if the extension was in your Downloads folder
                                </li>
                            </ul>
                            <div class="tip">
                                <strong>💡 Tip:</strong> Store the extension folder in a permanent location (e.g., Documents or Applications) before loading it in Chrome.
                            </div>
                        </div>

                        <div class="uninstall-section">
                            <p class="uninstall-text">If you deleted it intentionally, make sure to also remove it from your browser at:</p>
                            <button class="chrome-url-btn" data-action="chrome-extensions">
                                <span>chrome://extensions</span>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                    <path d="M10 6H6C4.89543 6 4 6.89543 4 8V18C4 19.1046 4.89543 20 6 20H16C17.1046 20 18 19.1046 18 18V14M14 4H20M20 4V10M20 4L10 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            `,(e=document.createElement("style")).textContent=`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translate(-50%, calc(-50% - 10px));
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
                    backdrop-filter: blur(3px);
                    animation: fadeIn 0.3s ease-out;
                    z-index: 2147483647;
                }

                .modal-content {
                    position: fixed !important;
                    top: 50% !important;
                    left: 50% !important;
                    transform: translate(-50%, -50%) !important;
                    background: white;
                    border-radius: 16px;
                    padding: 0;
                    width: 90vw;
                    max-width: 600px;
                    max-height: 90vh;
                    overflow-y: auto;
                    box-sizing: border-box;
                    z-index: 2147483647;
                    opacity: 0;
                    animation: slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    box-shadow: 0px 10px 25px -5px rgba(0, 0, 0, 0.15);
                    border: 1px solid #E5E7EB;
                }

                /* Custom scrollbar styling */
                .modal-content::-webkit-scrollbar {
                    width: 10px;
                }

                .modal-content::-webkit-scrollbar-track {
                    background: transparent;
                }

                .modal-content::-webkit-scrollbar-thumb {
                    background: #E5E7EB;
                    border-radius: 5px;
                    transition: background 0.2s ease;
                }

                .modal-content::-webkit-scrollbar-thumb:hover {
                    background: #D1D5DB;
                }

                /* Firefox scrollbar */
                .modal-content {
                    scrollbar-width: thin;
                    scrollbar-color: #E5E7EB transparent;
                }

                .close-btn {
                    position: absolute;
                    top: 14px;
                    right: 14px;
                    width: 24px;
                    height: 24px;
                    padding: 5px;
                    background: #F3F4F6;
                    border: none;
                    border-radius: 6px;
                    color: #6B7280;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 10;
                }

                .close-btn:hover {
                    background: #E5E7EB;
                    color: #374151;
                }

                .close-btn svg {
                    stroke: currentColor;
                }

                .content-wrapper {
                    padding: 40px 40px 40px;
                }

                .header {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding-bottom: 20px;
                    border-bottom: 1px solid #F3F4F6;
                }

                .branding {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 8px;
                    flex: 1;
                }

                .logo {
                    width: auto;
                    height: 25px;
                    object-fit: contain;
                }

                .title-section {
                    padding: 24px 0 20px;
                    text-align: center;
                }

                .error-indicator {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    padding: 6px 12px;
                    background: #FEF2F2;
                    border: 1px solid #FEE2E2;
                    border-radius: 6px;
                    font-family: 'Inter', sans-serif;
                    font-size: 13px;
                    font-weight: 600;
                    color: #DC2626;
                    margin-bottom: 16px;
                }

                .error-indicator svg {
                    stroke: currentColor;
                    flex-shrink: 0;
                }

                .modal-title {
                    font-family: 'Inter', sans-serif;
                    font-size: 22px;
                    font-weight: 700;
                    color: #111827;
                    margin: 0;
                    line-height: 1.3;
                    text-align: center;
                }

                .error-message {
                    font-family: 'Inter', sans-serif;
                    font-size: 15px;
                    font-weight: 500;
                    color: #6B7280;
                    text-align: center;
                    margin-bottom: 24px;
                    line-height: 1.6;
                }

                .instructions-section {
                    background: #F9FAFB;
                    border-radius: 12px;
                    padding: 20px;
                    margin-bottom: 24px;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    border: 1px solid #E5E7EB;
                }

                .instruction-item {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-family: 'Inter', sans-serif;
                    font-size: 14px;
                    font-weight: 500;
                }

                .instruction-item.error {
                    color: #DC2626;
                }

                .instruction-item.error svg {
                    stroke: #DC2626;
                    flex-shrink: 0;
                }

                .instruction-item.warning {
                    color: #F59E0B;
                }

                .instruction-item.warning svg {
                    stroke: #F59E0B;
                    flex-shrink: 0;
                }

                .action-section {
                    margin-bottom: 24px;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }

                .action-btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    font-family: 'Inter', sans-serif;
                    font-size: 14px;
                    font-weight: 600;
                    padding: 12px 24px;
                    border: none;
                    border-radius: 10px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    width: 100%;
                }

                .primary-btn {
                    background: #E60011;
                    color: white;
                }

                .primary-btn:hover {
                    background: #CC000F;
                    transform: translateY(-1px);
                    box-shadow: 0 4px 12px rgba(230, 0, 17, 0.3);
                }

                .secondary-btn {
                    background: #F3F4F6;
                    color: #374151;
                    border: 1px solid #E5E7EB;
                }

                .secondary-btn:hover {
                    background: #E5E7EB;
                    border-color: #D1D5DB;
                    transform: translateY(-1px);
                }

                .help-section {
                    font-family: 'Inter', sans-serif;
                    background: #F9FAFB;
                    border-radius: 12px;
                    padding: 20px;
                    border: 1px solid #E5E7EB;
                }

                .help-section h3 {
                    font-size: 15px;
                    font-weight: 600;
                    color: #111827;
                    margin: 0 0 16px 0;
                }

                .help-section ul {
                    list-style: none;
                    padding: 0;
                    margin: 0 0 16px 0;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }

                .help-section li {
                    display: flex;
                    align-items: flex-start;
                    gap: 10px;
                    font-size: 14px;
                    color: #6B7280;
                    line-height: 1.5;
                }

                .help-section li svg {
                    margin-top: 2px;
                    stroke: #9CA3AF;
                    flex-shrink: 0;
                }

                .tip {
                    background: white;
                    border: 1px solid #E5E7EB;
                    border-radius: 8px;
                    padding: 12px;
                    font-size: 13px;
                    color: #6B7280;
                    line-height: 1.5;
                }

                .tip strong {
                    color: #111827;
                }

                .uninstall-section {
                    margin-top: 24px;
                    padding-top: 24px;
                    border-top: 1px solid #E5E7EB;
                }

                .uninstall-text {
                    font-family: 'Inter', sans-serif;
                    font-size: 13px;
                    color: #6B7280;
                    margin: 0 0 10px 0;
                    text-align: center;
                }

                .chrome-url-btn {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    width: 100%;
                    padding: 10px 16px;
                    background: #F9FAFB;
                    border: 1px solid #E5E7EB;
                    border-radius: 8px;
                    font-family: 'Monaco', 'Courier New', monospace;
                    font-size: 13px;
                    color: #2563EB;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .chrome-url-btn:hover {
                    background: #EFF6FF;
                    border-color: #DBEAFE;
                    transform: translateY(-1px);
                    box-shadow: 0 2px 8px rgba(37, 99, 235, 0.1);
                }

                .chrome-url-btn svg {
                    stroke: currentColor;
                    flex-shrink: 0;
                }

                @media (max-width: 640px) {
                    .content-wrapper {
                        padding: 32px 24px 24px;
                    }

                    .modal-title {
                        font-size: 20px;
                    }

                    .error-message {
                        font-size: 14px;
                    }

                    .instructions-section {
                        padding: 16px;
                    }

                    .instruction-item {
                        font-size: 13px;
                    }

                    .help-section {
                        padding: 16px;
                    }

                    .help-section h3 {
                        font-size: 14px;
                    }

                    .help-section li {
                        font-size: 13px;
                    }

                    .action-btn {
                        padding: 12px 20px;
                        font-size: 13px;
                    }
                }
            `,i.appendChild(e),i.appendChild(t),this.state.shadowRoot=i,this.state.container=o,this.state.modal=t,document.documentElement.appendChild(o),(e=t.querySelector(".logo"))&&(i=String.fromCharCode(105,109,97,103,101,115),e.src="https://www.solvemybook.com/static/"+i+"/external/logo_landing_btn.svg"),this.setupEventListeners())}setupEventListeners(){var o,t,e,i,n;this.state.modal&&(o=this.state.modal.querySelector(".overlay"),t=this.state.modal.querySelector(".close-btn"),e=this.state.modal.querySelector('[data-action="download"]'),i=this.state.modal.querySelector('[data-action="reload"]'),n=this.state.modal.querySelector('[data-action="chrome-extensions"]'),o&&o.addEventListener("click",()=>{this.dismissFor5Minutes()}),t&&t.addEventListener("click",()=>{this.dismissFor5Minutes()}),e&&e.addEventListener("click",()=>{window.open("https://www.solvemybook.com/dashboard?action=install-extension","_blank")}),i&&i.addEventListener("click",()=>{window.location.reload()}),n)&&n.addEventListener("click",()=>{chrome.runtime.sendMessage({action:"openChromeExtensions"},()=>{chrome.runtime.lastError})})}async dismissFor5Minutes(){var o=Date.now()+3e5;try{await chrome.storage.local.set({sm_extension_moved_warning_dismissed:o})}catch(o){}this.hide()}async shouldShowWarning(){try{var o=(await chrome.storage.local.get("sm_extension_moved_warning_dismissed")).sm_extension_moved_warning_dismissed;if(o){if(Date.now()<o)return!1;await chrome.storage.local.remove("sm_extension_moved_warning_dismissed")}}catch(o){}return!0}async show(){await this.shouldShowWarning()&&(this.state.container||await this.createModal(),this.state.modal)&&(this.state.modal.style.display="block",this.state.isVisible=!0)}hide(){this.state.modal&&(this.state.modal.style.display="none",this.state.isVisible=!1)}cleanup(){this.state.container&&this.state.container.remove(),Object.assign(this.state,{shadowRoot:null,container:null,modal:null,isVisible:!1})}};