var k1w3={getTemplate:function(){return`
            <div class="SMloadingOverlay-ijby88">
               <div id="loadingContainer" class="popup-container">
               <div class="main-container">
                   <div id="dragBar" class="popup-header">

                    <div id="leftArrow" class="left-arrow-container">


                    <img  class="leftArrow-icon supporting-sources-back" src="${chrome.runtime.getURL("i8m7/arrow-left-2.svg")}" alt="Left Arrow">
                    </div>
                    <span class="close-explenation">

                           <div src="${chrome.runtime.getURL("i8m7/close-icon.svg")}" id="closeIcon" class="close-icon"></div>
                       </span>
                       <div class="Logo">
                           <img src="${chrome.runtime.getURL("i8m7/logo_landing.svg")}" draggable="false" class="ct-popup-logo-icon">
                           <p id="sources">Supporting sources </p>
                           <p id="steps">Solution steps</p>
                       </div>
                       <div class="ct-popup-language-selector">
                           <div class="ct-popup-custom-dropdownNone" id="customDropdownNone">

                                <div class="tooltip-trigger">
                                    <div id="screenshotIcon" class="screenshot-icon"></div>
                                    <div data-i18n="snapshot" class="ct-tooltip bottom">Snapshot</div>
                                </div>

                           </div>
                       </div>



                   </div>
                   <div class="popup-body">
                        <div class="loading-ctn-new active" id="loadingStatus">
                            <div class="loading-ctn-inner">
                                <div id="lottie-container" class="do-icon"></div>
                                <div class="loading-steps" id="loadingSteps">

                                </div>
                            </div>
                        </div>
                       <div class="loading-ctn" id="loadingStatus">
                           <div class="skeleton">
                               <div class="skeleton-title-container">
                                   <div class="skeleton-box skeleton-title">
                                   </div>
                                   <div class="refresh-container">


                                       <img class="refresh-icon" src="${chrome.runtime.getURL("i8m7/refresh.svg")}" alt="" srcset="">
                                   </div>
                               </div>
                               <div class="skeleton-box skeleton-answer skeleton-line"></div>

                               <div class="line"></div>
                               <div class="loading-footer">
                                   <div class="loading-like">
                                       <div class="like-icon-container">
                                       <img id="likeIcon" class="like-icon" src="${chrome.runtime.getURL("i8m7/like.svg")}" alt="" srcset="">
                                       </div>
                                       <div class="dislike-icon-container">
                                       <img id="dislikeIcon" class="dislike-icon" src="${chrome.runtime.getURL("i8m7/dislike.svg")}" alt="" srcset="">
                                       </div>
                                   </div>
                                   <div class="shareContainer">
                                       <div class="copy-icon-container">
                                       <img class="copy-icon" src="${chrome.runtime.getURL("i8m7/copy.svg")}" alt="" srcset="">
                                       </div>
                                       <!--
                                       <div class="share-icon-container">
                                        <img id="shareIcon" class="share-icon" src="${chrome.runtime.getURL("i8m7/sahre.svg")}" alt="" srcset="">
                                       </div>
                                       -->
                                   </div>
                               </div>
                           </div>
                            <div class="stack-group-container">
                                <div class="stack-group">
                                        <div class="skeleton-box stack-skeleton"></div>
                                        <div class="skeleton-box stack-skeleton"></div>
                                 </div>
                                 <div class="stack-group-inner-one">

                                </div>
                                <div class="stack-group-inner-two">

                                 </div>
                            </div>
                           <div class="Explanation-1">
                             <div class="loading-sources-section">
                            <div class="sources-section">
                               <div class="skeleton-box stack-skeleton"></div>
                            </div>
                            <div class="chat-section">
                                <img class="chat-icon" src="${chrome.runtime.getURL("i8m7/message-circleAI-toolbar.svg")}" alt="Continue in chat">
                                <img class="chat-icon-camo-mode" src="${chrome.runtime.getURL("i8m7/message-circleAI-toolbar-camo-mode.svg")}" alt="Continue in chat">
                                    <span data-i18n="continue-in-chat">Continue in Chat</span>
                            </div>
                        </div>
                           </div>

                       </div>

                       <div class="QuestionResponseMc">
                           <div class="QuestionResponseMcHeader">

                               <div class="QuestionResponseMcTitle">
                                   <span class="question-type"></span>&nbsp;-&nbsp;<span class="question-subject"></span>
                               </div>
                              <div class="refresh-container">


                                       <img id="refreshContainer" class="refresh-icon" src="${chrome.runtime.getURL("i8m7/refresh.svg")}" alt="" srcset="">
                                   </div>
                           </div>
                           <div class="QuestionResponseContainer allow-select">

                               <div class="option-letter">A</div>
                               <div class="QuestionResponse mc-center-resp "></div>
                           </div>

                           <div class="loading-footer">
                             <div class="line"></div>
                                  <div class="loading-like">
                                   <div class="emoji-container">


                                      <div class="like-icon-container">
                                       <img id="likeIconQuestion" class="like-icon emoji happy" src="${chrome.runtime.getURL("i8m7/like.svg")}" alt="" srcset="">
                                     </div>
                                       <div class="loading-wheel"></div>

                                   </div>
                                   <div class="emoji-container">



                                      <div class="dislike-icon-container">

                                       <img id="dislikeIconQuestion" class="dislike-icon emoji unhappy" src="${chrome.runtime.getURL("i8m7/dislike.svg")}" alt="" srcset="">
                                    </div>
                                       <div class="loading-wheel"></div>

                                   </div>
                               </div>
                               <div  class="shareContainer">
                                     <div class="copy-icon-container">
                                       <img id="copyIcon" class="copy-icon" src="${chrome.runtime.getURL("i8m7/copy.svg")}" alt="" srcset="">
                                       </div>
                                       <!--
                                    <div class="share-icon-container" id="shareContainer">
                                        <img id="" class="share-icon" src="${chrome.runtime.getURL("i8m7/sahre.svg")}" alt="" srcset="">
                                    </div>
                                    -->

                               </div>
                           </div>
                       </div>
                       <p class="api-answer"></p>
                       <p class="api_data"></p>
                       <p class="sources-data"></p>
                       <div class="QuestionResponseOe">
                           <div class="QuestionResponseMcHeader">

                               <div class="QuestionResponseMcTitle">
                                   <span class="question-type"></span>&nbsp;-&nbsp;<span class="question-subject"></span>
                               </div>
                              <div class="refresh-container">


                                       <img id="refreshContainer" class="refresh-icon" src="${chrome.runtime.getURL("i8m7/refresh.svg")}" alt="" srcset="">
                                   </div>
                           </div>

                           <div class="QuestionResponseOe-inner">
                           <div class="QuestionResponse allow-select"></div>
                           </div>

                           <div class="loading-footer">
                            <div class="line"></div>
                               <div class="loading-like">
                                   <div class="emoji-container">

                                       <div class="like-icon-container">
                                       <img id="likeIconQuestion" class="like-icon emoji happy" src="${chrome.runtime.getURL("i8m7/like.svg")}" alt="" srcset="">
                                       <div class="loading-wheel"></div>
                                     </div>
                                   </div>
                                   <div class="emoji-container">

                                     <div class="dislike-icon-container">

                                       <img id="dislikeIconQuestion" class="dislike-icon emoji unhappy" src="${chrome.runtime.getURL("i8m7/dislike.svg")}" alt="" srcset="">
                                       <div class="loading-wheel"></div>
                                    </div>
                                   </div>
                               </div>

                              <div class="shareContainer">
                                     <div class="copy-icon-container">
                                       <img id="copyIcon" class="copy-icon" src="${chrome.runtime.getURL("i8m7/copy.svg")}" alt="" srcset="">
                                       </div>
                                       <!--
                                 <div class="share-icon-container" id="shareContainer">
                                    <img id="" class="share-icon" src="${chrome.runtime.getURL("i8m7/sahre.svg")}" alt="" srcset="">
                                 </div>
                                    -->

                               </div>

                           </div>
                       </div>
                       <div class="UpgradeText">
                           <div class="section-title">
                               <div class="Title">Expert Answer</div>
                               <div class="Sparkle">
                                   <img src="${chrome.runtime.getURL("i8m7/sparkle.svg")}" class="expand-more-icon">
                               </div>
                               <div class="QuestionTypeBadge" style="background: rgb(153, 140, 235);">
                                   <div class="QuestionTypeText">Multiple choice</div>
                               </div>
                           </div>
                           <span>Do you want to keep on guessing the answers to to your assignments?<br><br></span>
                           <span>Upgrade to SolveMyBook Pro now to keep solving </span>
                           <span class="underline">unlimited questions</span>
                           <span>.<br><br>Use code 20OFF for a discount!</span>
                       </div>
                       <div id="supporting" class="supporting-2 supporting-sources-click">
                           <div class="globe-ai-container">
                               <img id="globeAiIcon" class="globe-ai-icon" src="${chrome.runtime.getURL("i8m7/globe_ai-hover.svg")}" alt="" srcset="">
                               <span>View supporting sources</span>ddddd
                           </div>
                           <div>
                               <img src="${chrome.runtime.getURL("i8m7/right-arrow-2.svg")}" alt="">
                           </div>
                       </div>



                       <div id="copyMassage" class="copyMassage">
                           <p>Copied</p>
                           <img class="tick-icon" src="${chrome.runtime.getURL("i8m7/Tick.svg")}" alt="" srcset="">
                       </div>
                       <div id="supportingSources" class="supporting-sources">
                       </div>
                       <div id="solveSteps" class="solve-steps">
                       </div>
                       <div class="Explanation">
                           <div class="explanation-container">
                               <div class="ExplanationText">

                                   <div class="explanation-header get-explanation">
                                       <div class="get-explanation">Solution steps</div>
                                       <div class="ExplanationExpandMore">
                                           <img src="${chrome.runtime.getURL("i8m7/expand-more-grey.svg")}" class="expand-more-icon">
                                       </div>
                                   </div>

                                   <div class="explanation-inner">
                                       <div class="explanation-loader">
                                           <span class="bar"></span>
                                           <span class="bar"></span>
                                           <span class="bar small-bar"></span>
                                       </div>
                                       <p class="explanation-text allow-select"></p>
                                   </div>
                               </div>
                           </div>
                       </div>

                       <div class="solve-steps-preview-large solve-steps-click active">
                        <div class="solve-steps-preview-large-inner-one"></div>
                        <div class="solve-steps-preview-large-inner-two"></div>
                        <div class="solve-step-card">
                        <div class="solve-overlay"></div>
                            <div class="solve-step-header">
                                <div class="step-number-container">
                                    <div class="step-number">1</div>
                                </div>
                                <div>
                                <div class="step-title">Factor out the greatest common factor (GCF)</div>
                                 <div class="step-subtitle">
                                Now evaluate g(x) at x = 2 and
                            </div>
                                </div>
                               <div class="help-icon-container">
                                 <img class="help-icon" src="${chrome.runtime.getURL("i8m7/solve-steps-help.svg")}" alt="Help">
                                <img class="help-icon-camo-mode" src="${chrome.runtime.getURL("i8m7/help-icon-camo-mode.svg")}" alt="Help">
                               </div>
                            </div>

                        </div>
                    </div>

                       <div class="supporting-sources-preview-large supporting-sources-click">
                       <div class="supporting-sources-preview-large-inner-one"> </div>
                       <div class="supporting-sources-preview-large-inner-two"> </div>
                            <div class="source-preview-card">

                                <div class="source-content">
                                    The three economic questions every two days
                                </div>
                                <div class="source-footer">
                                    <img class="source-favicon" src="https://www.google.com/s2/favicons?domain=www.brainly.com" alt="Brainly favicon">
                                    <span class="source-title">brainly.com</span>
                                    <span class="source-similarity">90% Similar</span>
                                </div>
                            </div>
                        </div>

                        <div class="supporting-sources-none-large">
                            <div class="supporting-sources-none-large-inner">
                                <img id="globeNoSources" src="${chrome.runtime.getURL("i8m7/globe-no-sources.svg")}" alt="No sources icon">
                                <span data-i18n="no-web-sources">No Web Sources</span>
                            </div>
                        </div>

                       <div class="footer-with-steps">
                        <div class="footer-with-steps-inner">
                            <div class="sources-section supporting-sources-click">
                                <div class="sources-icons">
                                    <img src="https://www.google.com/s2/favicons?domain=study.com" alt="study.com favicon">
                                    <img src="https://www.google.com/s2/favicons?domain=www.khanacademy.org" alt="www.khanacademy.org favicon">
                                    <img src="https://www.google.com/s2/favicons?domain=www.chegg.com" alt="www.chegg.com favicon">
                                </div>
                                <span>10 Sources</span>
                            </div>
                            <div class="chat-section continue-in-chat">
                                <img class="chat-icon" src="${chrome.runtime.getURL("i8m7/message-circleAI-toolbar.svg")}" alt="Continue in chat">
                                <img class="chat-icon-camo-mode" src="${chrome.runtime.getURL("i8m7/message-circleAI-toolbar-camo-mode.svg")}" alt="Continue in chat">
                                    <span data-i18n="continue-in-chat">Continue in Chat</span>
                            </div>
                        </div>
                    </div>

                    <div class="footer-with-no-steps">
                        <div class="footer-with-steps-inner">
                            <div class="actions-row">
                                <div class="action-button continue-in-chat-direct">
                                    <span data-i18n="give-similar-problems">Give similar problems</span>
                                </div>
                                <div class="action-button continue-in-chat-direct">
                                    <span data-i18n="clarify">Clarify</span>
                                </div>

                            </div>
                            <div class="actions-row">
                                <div class="action-button continue-in-chat-direct">
                                    <span data-i18n="give-explanations">Give explanations</span>
                                </div>
                                <div class="action-button chat-section continue-in-chat">
                                    <img class="chat-icon" src="${chrome.runtime.getURL("i8m7/message-circleAI-toolbar.svg")}" alt="Continue in chat">
                                    <img class="chat-icon-camo-mode" src="${chrome.runtime.getURL("i8m7/message-circleAI-toolbar-camo-mode.svg")}" alt="Continue in chat">

                                    <span data-i18n="continue-in-chat">Continue in Chat</span>
                                </div>
                            </div>
                        </div>
                    </div>

                       <div class="footer-ctn">
                           <div class="copy-to-clipboard-ctn">
                               <div class="copy-text-ct">
                                   <div class="copy copy-ct" id="">
                                       <img src="${chrome.runtime.getURL("i8m7/copy-solid.svg")}" class="copy-icon" />
                                       <img src="${chrome.runtime.getURL("i8m7/check-solid.svg")}" class="check-icon" />
                                   </div>
                               </div>
                           </div>
                           <div class="rate-experience-ctn">
                               <div class="rate-experience">
                                   <div class="thumb-up emoji happy" id="emoji-good">
                                       <img src="${chrome.runtime.getURL("i8m7/thumbs-up-solid.svg")}" class="thumb-icon" id="emoji-good" />
                                   </div>
                                   <div class="thumb-down emoji unhappy" id="emoji-bad">
                                       <img src="${chrome.runtime.getURL("i8m7/thumbs-down-solid.svg")}" class="thumb-icon" id="emoji-bad" />
                                   </div>
                               </div>
                           </div>
                       </div>

                       <div class="contextError">
                           <div class="error-img">
                               <img src="${chrome.runtime.getURL("i8m7/context.svg")}" draggable="false" class="ct-popup-logo-icon context-error-img">
                           </div>
                           <div class="ErrorText" data-i18n="more-context-required">
                               More context required
                           </div>
                           <div class="ErrorSubtext" data-i18n="more-context-required-subtext">
                               A bit more info is needed for SolveMyBook to tackle this problem.
                           </div>

                           <div class="HelpFooter">
                               <div id="refreshContainer" class="ijby88-Description">

                               <span data-i18n="ask-again">Ask Again</span>
                               <img id="refreshIcon2" class="refresh-icon" src="${chrome.runtime.getURL("i8m7/refresh.svg")}" alt="" srcset="">
                               </div>
                           </div>
                       </div>

                       <div class="timeoutErrorAiFix">
                           <div class="error-img">
                               <img src="${chrome.runtime.getURL("i8m7/speed.svg")}" draggable="false" class="ct-popup-logo-icon timeout-error-img">
                           </div>
                           <div class="ErrorText" data-i18n="request-took-too-long">
                               Request Took Too Long
                           </div>
                           <div class="ErrorSubtext" data-i18n="request-took-too-long-subtext">
                               The request took longer than expected.
                           </div>

                       </div>

                       <div class="selectionSizeError">
                           <div class="error-img">
                               <img src="${chrome.runtime.getURL("i8m7/screenshotE.png")}" draggable="false"
                                   class="ct-popup-logo-icon selectionSize-error-img">
                           </div>
                           <div class="ErrorText" data-i18n="screenshot-error">
                               Screenshot Error
                           </div>
                           <div class="ErrorSubtext" data-i18n="screenshot-error-subtext">
                               The selected area is too small.
                               <br>
                               Please try again.
                           </div>
                       </div>

                       <div class="snapshotError">
                           <div class="error-img">
                               <img src="${chrome.runtime.getURL("i8m7/screenshotE.png")}" draggable="false"
                                   class="ct-popup-logo-icon snapshot-error-img">
                           </div>
                           <div class="ErrorText" data-i18n="screenshot-error">
                               Screenshot Error
                           </div>
                           <div class="ErrorSubtext" data-i18n="screenshot-error-no-text-subtext">
                               No text found in the selected area.
                               <br>
                               Please try again.
                           </div>
                       </div>

                       <div class="rateError">
                            <span id="rate-countdown">

                                <div class="countdown-container">
                                    <div class="time-section">
                                        <span id="rate-countdown-min">3</span>
                                        <span class="time-label" data-i18n="minute">Minute</span>
                                    </div>
                                    <div class="time-divider"></div>
                                    <div class="time-section">
                                        <span id="rate-countdown-sec">50</span>
                                        <span class="time-label" data-i18n="second">Second(s)</span>
                                    </div>
                                </div>
                            </span>
                           <div class="ErrorText" data-i18n="rate-limit-error">
                               Rate Limit
                           </div>
                           <div class="ErrorSubtext" data-i18n="rate-limit-error-subtext">
                               You're going through a lot of questions.
                               <br>
                               Please slow down and wait a few seconds.
                               <br>
                               <br>

                           </div>
                       </div>

                       <div class="unsupportedQError">
                           <div class="error-img">
                               <img src="${chrome.runtime.getURL("i8m7/unexpected.svg")}" draggable="false"
                                   class="ct-popup-logo-icon unexpected-error-img">
                           </div>
                           <div class="ErrorText" data-i18n="unexpected-error">
                               Unexpected Error
                           </div>
                           <div class="ErrorSubtext errorTextHover">
                               <span data-i18n="view-error-details">View error details</span>
                               <div class="toolbx">
                                   <p>Detailed error description goes here. Description goes here. </p>
                               </div>
                           </div>
                       </div>

                       <div class="screenshotPermission">
                           <div class="error-img">
                               <img src="${chrome.runtime.getURL("i8m7/unexpected.svg")}" draggable="false"
                                   class="ct-popup-logo-icon unexpected-error-img">
                           </div>
                           <div class="ErrorText" data-i18n="screenshot-error">
                               Screenshot Error
                           </div>
                           <a href="https://help.solvemybook.com/article/118-cannot-screenshot-question" target="_blank">
                               <div class="ErrorSubtext errorTextHover">
                                   See how to fix this issue
                               </div>
                           </a>
                       </div>

                       <div class="miscError">

                           <div class="error-img">
                               <img src="${chrome.runtime.getURL("i8m7/unsupported.svg")}" draggable="false"
                                   class="ct-popup-logo-icon unsupportedQ-error-img">
                           </div>
                           <div class="ErrorTitle" data-i18n="unsupported-question-type">
                               Unsupported Question Type
                           </div>
                           <div class="ErrorSubtext" data-i18n="unsupported-question-type-subtext">
                               Please use Screenshot mode

                               for more accurate answers.
                           </div>
                           <div class="ErrorTitle">

                               <div class="toolbx">
                                   <p></p>
                               </div>
                           </div>
                       </div>

                       <div class="standardError">

                           <div id="screenshot-help-footer">
                               <p class="help-footer-text" data-i18n="help-footer-text">We're here to resolve any issues or doubts.</p>
                               <a href="https://help.solvemybook.com/" target="_blank">
                                   <div class="ijby88-Button">
                                       <div class="ButtonText" data-i18n="help-center">Help Center</div>
                                   </div>
                               </a>
                           </div>
                       </div>

                       <div class="contextErrorAiFix">

                           <div id="screenshot-help-footer">

                               <a>
                                   <div class="ijby88-Button" id="errorContinueAiChatBtn">
                                       <div class="ButtonText" data-i18n="continue-in-ai-chat">Continue in AI Chat</div>
                                   </div>
                               </a>

                           </div>
                       </div>

                       <div class="timeoutError">

                           <div id="screenshot-help-footer">
                               <a>
                                   <div class="ijby88-Button" id="refreshContainer">
                                       <div class="ButtonText" data-i18n="ask-question-again">Ask Question Again</div>
                                   </div>
                               </a>

                           </div>
                       </div>

                       <div class="UpgradeFooter">
                           <img id="lock-icon-1" class="lock-icon" src="${chrome.runtime.getURL("i8m7/Ai.svg")}" alt="" srcset="">

                           <div class="up-text" data-i18n="upgrade-to-pro-to-use-this-feature">
                               Upgrade to SolveMyBook Pro to use this feature.
                           </div>
                           <div class="circle-img-container">
                               <div class="circle-container">
                                   <img class="circle-image" src="${chrome.runtime.getURL("i8m7/ct-user-1.png")}" alt="" srcset="">
                                   <img class="circle-image" src="${chrome.runtime.getURL("i8m7/ct-user-2.png")}" alt="" srcset="">
                                   <img class="circle-image" src="${chrome.runtime.getURL("i8m7/ct-user-3.png")}" alt="" srcset="">
                                   <img class="circle-image" src="${chrome.runtime.getURL("i8m7/ct-user-4.png")}" alt="" srcset="">
                               </div>
                               <div class="circle-text">
                                   <div data-i18n="trusted-by-over">Trusted by over</div>
                                   <div>
                                       <div class="text-big"> 10k+ </div>
                                       <span data-i18n="students">students</span>
                                   </div>
                               </div>
                           </div>
                           <a href="https://www.solvemybook.com/dashboard?action=upgrade" target="_blank">
                               <div class="ijby88-Button">
                                   <div class="ButtonText" data-i18n="upgrade-to-pro">Upgrade to Pro</div>
                               </div>
                           </a>
                       </div>
                       <div class="LoginFooter">

                           <img id="lock-icon-2" class="lock-icon" src="${chrome.runtime.getURL("i8m7/Ai.svg")}" alt="" srcset="">

                           <div class="up-text" data-i18n="login-to-college-tools-to-use-this-feature">Login to SolveMyBook to use this feature.</div>
                           <div class="circle-img-container">
                               <div class="circle-container">
                                   <img class="circle-image" src="${chrome.runtime.getURL("i8m7/ct-user-1.png")}" alt="" srcset="">
                                   <img class="circle-image" src="${chrome.runtime.getURL("i8m7/ct-user-2.png")}" alt="" srcset="">
                                   <img class="circle-image" src="${chrome.runtime.getURL("i8m7/ct-user-3.png")}" alt="" srcset="">
                                   <img class="circle-image" src="${chrome.runtime.getURL("i8m7/ct-user-4.png")}" alt="" srcset="">
                               </div>
                               <div class="circle-text">
                                   <div data-i18n="trusted-by-over">Trusted by over</div>
                                   <div>
                                       <div class="text-big"> 10k+ </div>
                                       <span data-i18n="students">students</span>
                                   </div>
                               </div>
                           </div>
                           <a href="https://www.solvemybook.com/?action=login" target="_blank">
                               <div class="ijby88-Button">
                                   <div class="ButtonText" data-i18n="login-now">Login Now</div>
                               </div>
                           </a>
                       </div>
                       <div class="unPaidError">

                           <img id="unpause-icon-1" class="unpause-icon" src="${chrome.runtime.getURL("i8m7/unpause.svg")}" alt="" srcset="">

                           <div class="up-text" data-i18n="resume-your-plan-to-access-this-feature">Resume your plan <br> to access this feature </div>
                           <div class="circle-img-container">
                               <div class="circle-container">
                                   <img class="circle-image" src="${chrome.runtime.getURL("i8m7/ct-user-1.png")}" alt="" srcset="">
                                   <img class="circle-image" src="${chrome.runtime.getURL("i8m7/ct-user-2.png")}" alt="" srcset="">
                                   <img class="circle-image" src="${chrome.runtime.getURL("i8m7/ct-user-3.png")}" alt="" srcset="">
                                   <img class="circle-image" src="${chrome.runtime.getURL("i8m7/ct-user-4.png")}" alt="" srcset="">
                               </div>
                               <div class="circle-text">
                                   <div data-i18n="trusted-by-over">Trusted by over</div>
                                   <div>
                                       <div class="text-big"> 10k+ </div>
                                       <span data-i18n="students">students</span>
                                   </div>
                               </div>
                           </div>
                           <a href="https://www.solvemybook.com/dashboard" target="_blank">
                               <div class="ijby88-Button">
                                   <div class="ButtonText" data-i18n="resume-plan-now">Resume Plan Now</div>
                               </div>
                           </a>
                       </div>
                       <div class="unPauseError">

                           <img id="unpause-icon-2" class="unpause-icon" src="${chrome.runtime.getURL("i8m7/payment.svg")}" alt="" srcset="">

                           <div class="up-text" data-i18n="update-your-payment-details-to-use-this-feature">Update your payment details <br> to use this feature </div>
                           <div class="circle-img-container">
                               <div class="circle-container">
                                   <img class="circle-image" src="${chrome.runtime.getURL("i8m7/ct-user-1.png")}" alt="" srcset="">
                                   <img class="circle-image" src="${chrome.runtime.getURL("i8m7/ct-user-2.png")}" alt="" srcset="">
                                   <img class="circle-image" src="${chrome.runtime.getURL("i8m7/ct-user-3.png")}" alt="" srcset="">
                                   <img class="circle-image" src="${chrome.runtime.getURL("i8m7/ct-user-4.png")}" alt="" srcset="">
                               </div>
                               <div class="circle-text">
                                   <div data-i18n="trusted-by-over">Trusted by over</div>
                                   <div>
                                       <div class="text-big"> 10k+ </div>
                                       <span data-i18n="students">students</span>
                                   </div>
                               </div>
                           </div>
                           <a href="https://www.solvemybook.com/dashboard" target="_blank">
                               <div class="ijby88-Button">
                                   <div class="ButtonText" data-i18n="update-payment-details">Update Payment Details</div>
                               </div>
                           </a>
                       </div>
                       <div class="LimitFooter">
                           <img id="limit-chrome-img" class="limit-chrome-img" src="${chrome.runtime.getURL("i8m7/showLimitChrome.png")}"
                               alt="Limit Chrome" srcset="">

                           <div class="limit-text">
                               <span data-i18n="you-have-hit-the-free-trial-limit">You have hit the free trial limit! To continue, please upgrade by pressing the "Continue" button below.</span>
                           </div>
                           <div class="LimitFooter-btn-ctn">
                               <div class="ijby88-Button continue-btn" id="continue-skip-trial-btn">

                                   <div class="ButtonText" data-i18n="continue">Continue</div>
                               </div>
                           </div>
                           <p class="terms-text">
                               <span data-i18n="by-pressing-continue-you-agree-to-our">By pressing continue, you agree to our</span> 
                               <a href="https://www.solvemybook.com/terms" target="_blank" data-i18n="terms-and-service">Terms and Service</a>
                               <span data-i18n="and-to-be-charged-a-monthly-subscription">and to be charged a monthly subscription.</span>
                           </p>
                       </div>

                   </div>
               </div>
               </div>
              </div>
        `},getStyles:function(){return`
            @font-face {
                font-family: KaTeX_AMS;
                font-style: normal;
                font-weight: 400;
                src: url(f2n6/KaTeX_AMS-Regular.woff2) format("woff2"), url(f2n6/KaTeX_AMS-Regular.woff) format("woff"), url(f2n6/KaTeX_AMS-Regular.ttf) format("truetype")
            }

            @font-face {
                font-family: KaTeX_Caligraphic;
                font-style: normal;
                font-weight: 700;
                src: url(f2n6/KaTeX_Caligraphic-Bold.woff2) format("woff2"), url(f2n6/KaTeX_Caligraphic-Bold.woff) format("woff"), url(f2n6/KaTeX_Caligraphic-Bold.ttf) format("truetype")
            }

            @font-face {
                font-family: KaTeX_Caligraphic;
                font-style: normal;
                font-weight: 400;
                src: url(f2n6/KaTeX_Caligraphic-Regular.woff2) format("woff2"), url(f2n6/KaTeX_Caligraphic-Regular.woff) format("woff"), url(f2n6/KaTeX_Caligraphic-Regular.ttf) format("truetype")
            }

            @font-face {
                font-family: KaTeX_Fraktur;
                font-style: normal;
                font-weight: 700;
                src: url(f2n6/KaTeX_Fraktur-Bold.woff2) format("woff2"), url(f2n6/KaTeX_Fraktur-Bold.woff) format("woff"), url(f2n6/KaTeX_Fraktur-Bold.ttf) format("truetype")
            }

            @font-face {
                font-family: KaTeX_Fraktur;
                font-style: normal;
                font-weight: 400;
                src: url(f2n6/KaTeX_Fraktur-Regular.woff2) format("woff2"), url(f2n6/KaTeX_Fraktur-Regular.woff) format("woff"), url(f2n6/KaTeX_Fraktur-Regular.ttf) format("truetype")
            }

            @font-face {
                font-family: KaTeX_Main;
                font-style: normal;
                font-weight: 700;
                src: url(f2n6/KaTeX_Main-Bold.woff2) format("woff2"), url(f2n6/KaTeX_Main-Bold.woff) format("woff"), url(f2n6/KaTeX_Main-Bold.ttf) format("truetype")
            }

            @font-face {
                font-family: KaTeX_Main;
                font-style: italic;
                font-weight: 700;
                src: url(f2n6/KaTeX_Main-BoldItalic.woff2) format("woff2"), url(f2n6/KaTeX_Main-BoldItalic.woff) format("woff"), url(f2n6/KaTeX_Main-BoldItalic.ttf) format("truetype")
            }

            @font-face {
                font-family: KaTeX_Main;
                font-style: italic;
                font-weight: 400;
                src: url(f2n6/KaTeX_Main-Italic.woff2) format("woff2"), url(f2n6/KaTeX_Main-Italic.woff) format("woff"), url(f2n6/KaTeX_Main-Italic.ttf) format("truetype")
            }

            @font-face {
                font-family: KaTeX_Main;
                font-style: normal;
                font-weight: 400;
                src: url(f2n6/KaTeX_Main-Regular.woff2) format("woff2"), url(f2n6/KaTeX_Main-Regular.woff) format("woff"), url(f2n6/KaTeX_Main-Regular.ttf) format("truetype")
            }

            @font-face {
                font-family: KaTeX_Math;
                font-style: italic;
                font-weight: 700;
                src: url(f2n6/KaTeX_Math-BoldItalic.woff2) format("woff2"), url(f2n6/KaTeX_Math-BoldItalic.woff) format("woff"), url(f2n6/KaTeX_Math-BoldItalic.ttf) format("truetype")
            }

            @font-face {
                font-family: KaTeX_Math;
                font-style: italic;
                font-weight: 400;
                src: url(f2n6/KaTeX_Math-Italic.woff2) format("woff2"), url(f2n6/KaTeX_Math-Italic.woff) format("woff"), url(f2n6/KaTeX_Math-Italic.ttf) format("truetype")
            }

            @font-face {
                font-family: "KaTeX_SansSerif";
                font-style: normal;
                font-weight: 700;
                src: url(f2n6/KaTeX_SansSerif-Bold.woff2) format("woff2"), url(f2n6/KaTeX_SansSerif-Bold.woff) format("woff"), url(f2n6/KaTeX_SansSerif-Bold.ttf) format("truetype")
            }

            @font-face {
                font-family: "KaTeX_SansSerif";
                font-style: italic;
                font-weight: 400;
                src: url(f2n6/KaTeX_SansSerif-Italic.woff2) format("woff2"), url(f2n6/KaTeX_SansSerif-Italic.woff) format("woff"), url(f2n6/KaTeX_SansSerif-Italic.ttf) format("truetype")
            }

            @font-face {
                font-family: "KaTeX_SansSerif";
                font-style: normal;
                font-weight: 400;
                src: url(f2n6/KaTeX_SansSerif-Regular.woff2) format("woff2"), url(f2n6/KaTeX_SansSerif-Regular.woff) format("woff"), url(f2n6/KaTeX_SansSerif-Regular.ttf) format("truetype")
            }

            @font-face {
                font-family: KaTeX_Script;
                font-style: normal;
                font-weight: 400;
                src: url(f2n6/KaTeX_Script-Regular.woff2) format("woff2"), url(f2n6/KaTeX_Script-Regular.woff) format("woff"), url(f2n6/KaTeX_Script-Regular.ttf) format("truetype")
            }

            @font-face {
                font-family: KaTeX_Size1;
                font-style: normal;
                font-weight: 400;
                src: url(f2n6/KaTeX_Size1-Regular.woff2) format("woff2"), url(f2n6/KaTeX_Size1-Regular.woff) format("woff"), url(f2n6/KaTeX_Size1-Regular.ttf) format("truetype")
            }

            @font-face {
                font-family: KaTeX_Size2;
                font-style: normal;
                font-weight: 400;
                src: url(f2n6/KaTeX_Size2-Regular.woff2) format("woff2"), url(f2n6/KaTeX_Size2-Regular.woff) format("woff"), url(f2n6/KaTeX_Size2-Regular.ttf) format("truetype")
            }

            @font-face {
                font-family: KaTeX_Size3;
                font-style: normal;
                font-weight: 400;
                src: url(f2n6/KaTeX_Size3-Regular.woff2) format("woff2"), url(f2n6/KaTeX_Size3-Regular.woff) format("woff"), url(f2n6/KaTeX_Size3-Regular.ttf) format("truetype")
            }

            @font-face {
                font-family: KaTeX_Size4;
                font-style: normal;
                font-weight: 400;
                src: url(f2n6/KaTeX_Size4-Regular.woff2) format("woff2"), url(f2n6/KaTeX_Size4-Regular.woff) format("woff"), url(f2n6/KaTeX_Size4-Regular.ttf) format("truetype")
            }

            @font-face {
                font-family: KaTeX_Typewriter;
                font-style: normal;
                font-weight: 400;
                src: url(f2n6/KaTeX_Typewriter-Regular.woff2) format("woff2"), url(f2n6/KaTeX_Typewriter-Regular.woff) format("woff"), url(f2n6/KaTeX_Typewriter-Regular.ttf) format("truetype")
            }

            .katex {
                font: normal 1.21em KaTeX_Main, Times New Roman, serif;
                line-height: 1.2;
                text-indent: 0;
                text-rendering: auto
            }

            .katex * {
                -ms-high-contrast-adjust: none !important;
                border-color: currentColor
            }

            .katex .katex-version:after {
                content: "0.16.11"
            }

            .katex .katex-mathml {
                clip: rect(1px, 1px, 1px, 1px);
                border: 0;
                height: 1px;
                overflow: hidden;
                padding: 0;
                position: absolute;
                width: 1px
            }

            .katex .katex-html>.newline {
                display: block
            }

            .katex .base {
                position: relative;
                white-space: nowrap;
                width: -webkit-min-content;
                width: -moz-min-content;
                width: min-content
            }

            .katex .base,
            .katex .strut {
                display: inline-block
            }

            .katex .textbf {
                font-weight: 700
            }

            .katex .textit {
                font-style: italic
            }

            .katex .textrm {
                font-family: KaTeX_Main
            }

            .katex .textsf {
                font-family: KaTeX_SansSerif
            }

            .katex .texttt {
                font-family: KaTeX_Typewriter
            }

            .katex .mathnormal {
                font-family: KaTeX_Math;
                font-style: italic
            }

            .katex .mathit {
                font-family: KaTeX_Main;
                font-style: italic
            }

            .katex .mathrm {
                font-style: normal
            }

            .katex .mathbf {
                font-family: KaTeX_Main;
                font-weight: 700
            }

            .katex .boldsymbol {
                font-family: KaTeX_Math;
                font-style: italic;
                font-weight: 700
            }

            .katex .amsrm,
            .katex .mathbb,
            .katex .textbb {
                font-family: KaTeX_AMS
            }

            .katex .mathcal {
                font-family: KaTeX_Caligraphic
            }

            .katex .mathfrak,
            .katex .textfrak {
                font-family: KaTeX_Fraktur
            }

            .katex .mathboldfrak,
            .katex .textboldfrak {
                font-family: KaTeX_Fraktur;
                font-weight: 700
            }

            .katex .mathtt {
                font-family: KaTeX_Typewriter
            }

            .katex .mathscr,
            .katex .textscr {
                font-family: KaTeX_Script
            }

            .katex .mathsf,
            .katex .textsf {
                font-family: KaTeX_SansSerif
            }

            .katex .mathboldsf,
            .katex .textboldsf {
                font-family: KaTeX_SansSerif;
                font-weight: 700
            }

            .katex .mathitsf,
            .katex .textitsf {
                font-family: KaTeX_SansSerif;
                font-style: italic
            }

            .katex .mainrm {
                font-family: KaTeX_Main;
                font-style: normal
            }

            .katex .vlist-t {
                border-collapse: collapse;
                display: inline-table;
                table-layout: fixed
            }

            .katex .vlist-r {
                display: table-row
            }

            .katex .vlist {
                display: table-cell;
                position: relative;
                vertical-align: bottom
            }

            .katex .vlist>span {
                display: block;
                height: 0;
                position: relative
            }

            .katex .vlist>span>span {
                display: inline-block
            }

            .katex .vlist>span>.pstrut {
                overflow: hidden;
                width: 0
            }

            .katex .vlist-t2 {
                margin-right: -2px
            }

            .katex .vlist-s {
                display: table-cell;
                font-size: 1px;
                min-width: 2px;
                vertical-align: bottom;
                width: 2px
            }

            .katex .vbox {
                align-items: baseline;
                display: inline-flex;
                flex-direction: column
            }

            .katex .hbox {
                width: 100%
            }

            .katex .hbox,
            .katex .thinbox {
                display: inline-flex;
                flex-direction: row
            }

            .katex .thinbox {
                max-width: 0;
                width: 0
            }

            .katex .msupsub {
                text-align: left
            }

            .katex .mfrac>span>span {
                text-align: center
            }

            .katex .mfrac .frac-line {
                border-bottom-style: solid;
                display: inline-block;
                width: 100%
            }

            .katex .hdashline,
            .katex .hline,
            .katex .mfrac .frac-line,
            .katex .overline .overline-line,
            .katex .rule,
            .katex .underline .underline-line {
                min-height: 1px
            }

            .katex .mspace {
                display: inline-block
            }

            .katex .clap,
            .katex .llap,
            .katex .rlap {
                position: relative;
                width: 0
            }

            .katex .clap>.inner,
            .katex .llap>.inner,
            .katex .rlap>.inner {
                position: absolute
            }

            .katex .clap>.fix,
            .katex .llap>.fix,
            .katex .rlap>.fix {
                display: inline-block
            }

            .katex .llap>.inner {
                right: 0
            }

            .katex .clap>.inner,
            .katex .rlap>.inner {
                left: 0
            }

            .katex .clap>.inner>span {
                margin-left: -50%;
                margin-right: 50%
            }

            .katex .rule {
                border: 0 solid;
                display: inline-block;
                position: relative
            }

            .katex .hline,
            .katex .overline .overline-line,
            .katex .underline .underline-line {
                border-bottom-style: solid;
                display: inline-block;
                width: 100%
            }

            .katex .hdashline {
                border-bottom-style: dashed;
                display: inline-block;
                width: 100%
            }

            .katex .sqrt>.root {
                margin-left: .2777777778em;
                margin-right: -.5555555556em
            }

            .katex .fontsize-ensurer.reset-size1.size1,
            .katex .sizing.reset-size1.size1 {
                font-size: 1em
            }

            .katex .fontsize-ensurer.reset-size1.size2,
            .katex .sizing.reset-size1.size2 {
                font-size: 1.2em
            }

            .katex .fontsize-ensurer.reset-size1.size3,
            .katex .sizing.reset-size1.size3 {
                font-size: 1.4em
            }

            .katex .fontsize-ensurer.reset-size1.size4,
            .katex .sizing.reset-size1.size4 {
                font-size: 1.6em
            }

            .katex .fontsize-ensurer.reset-size1.size5,
            .katex .sizing.reset-size1.size5 {
                font-size: 1.8em
            }

            .katex .fontsize-ensurer.reset-size1.size6,
            .katex .sizing.reset-size1.size6 {
                font-size: 2em
            }

            .katex .fontsize-ensurer.reset-size1.size7,
            .katex .sizing.reset-size1.size7 {
                font-size: 2.4em
            }

            .katex .fontsize-ensurer.reset-size1.size8,
            .katex .sizing.reset-size1.size8 {
                font-size: 2.88em
            }

            .katex .fontsize-ensurer.reset-size1.size9,
            .katex .sizing.reset-size1.size9 {
                font-size: 3.456em
            }

            .katex .fontsize-ensurer.reset-size1.size10,
            .katex .sizing.reset-size1.size10 {
                font-size: 4.148em
            }

            .katex .fontsize-ensurer.reset-size1.size11,
            .katex .sizing.reset-size1.size11 {
                font-size: 4.976em
            }

            .katex .fontsize-ensurer.reset-size2.size1,
            .katex .sizing.reset-size2.size1 {
                font-size: .8333333333em
            }

            .katex .fontsize-ensurer.reset-size2.size2,
            .katex .sizing.reset-size2.size2 {
                font-size: 1em
            }

            .katex .fontsize-ensurer.reset-size2.size3,
            .katex .sizing.reset-size2.size3 {
                font-size: 1.1666666667em
            }

            .katex .fontsize-ensurer.reset-size2.size4,
            .katex .sizing.reset-size2.size4 {
                font-size: 1.3333333333em
            }

            .katex .fontsize-ensurer.reset-size2.size5,
            .katex .sizing.reset-size2.size5 {
                font-size: 1.5em
            }

            .katex .fontsize-ensurer.reset-size2.size6,
            .katex .sizing.reset-size2.size6 {
                font-size: 1.6666666667em
            }

            .katex .fontsize-ensurer.reset-size2.size7,
            .katex .sizing.reset-size2.size7 {
                font-size: 2em
            }

            .katex .fontsize-ensurer.reset-size2.size8,
            .katex .sizing.reset-size2.size8 {
                font-size: 2.4em
            }

            .katex .fontsize-ensurer.reset-size2.size9,
            .katex .sizing.reset-size2.size9 {
                font-size: 2.88em
            }

            .katex .fontsize-ensurer.reset-size2.size10,
            .katex .sizing.reset-size2.size10 {
                font-size: 3.4566666667em
            }

            .katex .fontsize-ensurer.reset-size2.size11,
            .katex .sizing.reset-size2.size11 {
                font-size: 4.1466666667em
            }

            .katex .fontsize-ensurer.reset-size3.size1,
            .katex .sizing.reset-size3.size1 {
                font-size: .7142857143em
            }

            .katex .fontsize-ensurer.reset-size3.size2,
            .katex .sizing.reset-size3.size2 {
                font-size: .8571428571em
            }

            .katex .fontsize-ensurer.reset-size3.size3,
            .katex .sizing.reset-size3.size3 {
                font-size: 1em
            }

            .katex .fontsize-ensurer.reset-size3.size4,
            .katex .sizing.reset-size3.size4 {
                font-size: 1.1428571429em
            }

            .katex .fontsize-ensurer.reset-size3.size5,
            .katex .sizing.reset-size3.size5 {
                font-size: 1.2857142857em
            }

            .katex .fontsize-ensurer.reset-size3.size6,
            .katex .sizing.reset-size3.size6 {
                font-size: 1.4285714286em
            }

            .katex .fontsize-ensurer.reset-size3.size7,
            .katex .sizing.reset-size3.size7 {
                font-size: 1.7142857143em
            }

            .katex .fontsize-ensurer.reset-size3.size8,
            .katex .sizing.reset-size3.size8 {
                font-size: 2.0571428571em
            }

            .katex .fontsize-ensurer.reset-size3.size9,
            .katex .sizing.reset-size3.size9 {
                font-size: 2.4685714286em
            }

            .katex .fontsize-ensurer.reset-size3.size10,
            .katex .sizing.reset-size3.size10 {
                font-size: 2.9628571429em
            }

            .katex .fontsize-ensurer.reset-size3.size11,
            .katex .sizing.reset-size3.size11 {
                font-size: 3.5542857143em
            }

            .katex .fontsize-ensurer.reset-size4.size1,
            .katex .sizing.reset-size4.size1 {
                font-size: .625em
            }

            .katex .fontsize-ensurer.reset-size4.size2,
            .katex .sizing.reset-size4.size2 {
                font-size: .75em
            }

            .katex .fontsize-ensurer.reset-size4.size3,
            .katex .sizing.reset-size4.size3 {
                font-size: .875em
            }

            .katex .fontsize-ensurer.reset-size4.size4,
            .katex .sizing.reset-size4.size4 {
                font-size: 1em
            }

            .katex .fontsize-ensurer.reset-size4.size5,
            .katex .sizing.reset-size4.size5 {
                font-size: 1.125em
            }

            .katex .fontsize-ensurer.reset-size4.size6,
            .katex .sizing.reset-size4.size6 {
                font-size: 1.25em
            }

            .katex .fontsize-ensurer.reset-size4.size7,
            .katex .sizing.reset-size4.size7 {
                font-size: 1.5em
            }

            .katex .fontsize-ensurer.reset-size4.size8,
            .katex .sizing.reset-size4.size8 {
                font-size: 1.8em
            }

            .katex .fontsize-ensurer.reset-size4.size9,
            .katex .sizing.reset-size4.size9 {
                font-size: 2.16em
            }

            .katex .fontsize-ensurer.reset-size4.size10,
            .katex .sizing.reset-size4.size10 {
                font-size: 2.5925em
            }

            .katex .fontsize-ensurer.reset-size4.size11,
            .katex .sizing.reset-size4.size11 {
                font-size: 3.11em
            }

            .katex .fontsize-ensurer.reset-size5.size1,
            .katex .sizing.reset-size5.size1 {
                font-size: .5555555556em
            }

            .katex .fontsize-ensurer.reset-size5.size2,
            .katex .sizing.reset-size5.size2 {
                font-size: .6666666667em
            }

            .katex .fontsize-ensurer.reset-size5.size3,
            .katex .sizing.reset-size5.size3 {
                font-size: .7777777778em
            }

            .katex .fontsize-ensurer.reset-size5.size4,
            .katex .sizing.reset-size5.size4 {
                font-size: .8888888889em
            }

            .katex .fontsize-ensurer.reset-size5.size5,
            .katex .sizing.reset-size5.size5 {
                font-size: 1em
            }

            .katex .fontsize-ensurer.reset-size5.size6,
            .katex .sizing.reset-size5.size6 {
                font-size: 1.1111111111em
            }

            .katex .fontsize-ensurer.reset-size5.size7,
            .katex .sizing.reset-size5.size7 {
                font-size: 1.3333333333em
            }

            .katex .fontsize-ensurer.reset-size5.size8,
            .katex .sizing.reset-size5.size8 {
                font-size: 1.6em
            }

            .katex .fontsize-ensurer.reset-size5.size9,
            .katex .sizing.reset-size5.size9 {
                font-size: 1.92em
            }

            .katex .fontsize-ensurer.reset-size5.size10,
            .katex .sizing.reset-size5.size10 {
                font-size: 2.3044444444em
            }

            .katex .fontsize-ensurer.reset-size5.size11,
            .katex .sizing.reset-size5.size11 {
                font-size: 2.7644444444em
            }

            .katex .fontsize-ensurer.reset-size6.size1,
            .katex .sizing.reset-size6.size1 {
                font-size: .5em
            }

            .katex .fontsize-ensurer.reset-size6.size2,
            .katex .sizing.reset-size6.size2 {
                font-size: .6em
            }

            .katex .fontsize-ensurer.reset-size6.size3,
            .katex .sizing.reset-size6.size3 {
                font-size: .7em
            }

            .katex .fontsize-ensurer.reset-size6.size4,
            .katex .sizing.reset-size6.size4 {
                font-size: .8em
            }

            .katex .fontsize-ensurer.reset-size6.size5,
            .katex .sizing.reset-size6.size5 {
                font-size: .9em
            }

            .katex .fontsize-ensurer.reset-size6.size6,
            .katex .sizing.reset-size6.size6 {
                font-size: 1em
            }

            .katex .fontsize-ensurer.reset-size6.size7,
            .katex .sizing.reset-size6.size7 {
                font-size: 1.2em
            }

            .katex .fontsize-ensurer.reset-size6.size8,
            .katex .sizing.reset-size6.size8 {
                font-size: 1.44em
            }

            .katex .fontsize-ensurer.reset-size6.size9,
            .katex .sizing.reset-size6.size9 {
                font-size: 1.728em
            }

            .katex .fontsize-ensurer.reset-size6.size10,
            .katex .sizing.reset-size6.size10 {
                font-size: 2.074em
            }

            .katex .fontsize-ensurer.reset-size6.size11,
            .katex .sizing.reset-size6.size11 {
                font-size: 2.488em
            }

            .katex .fontsize-ensurer.reset-size7.size1,
            .katex .sizing.reset-size7.size1 {
                font-size: .4166666667em
            }

            .katex .fontsize-ensurer.reset-size7.size2,
            .katex .sizing.reset-size7.size2 {
                font-size: .5em
            }

            .katex .fontsize-ensurer.reset-size7.size3,
            .katex .sizing.reset-size7.size3 {
                font-size: .5833333333em
            }

            .katex .fontsize-ensurer.reset-size7.size4,
            .katex .sizing.reset-size7.size4 {
                font-size: .6666666667em
            }

            .katex .fontsize-ensurer.reset-size7.size5,
            .katex .sizing.reset-size7.size5 {
                font-size: .75em
            }

            .katex .fontsize-ensurer.reset-size7.size6,
            .katex .sizing.reset-size7.size6 {
                font-size: .8333333333em
            }

            .katex .fontsize-ensurer.reset-size7.size7,
            .katex .sizing.reset-size7.size7 {
                font-size: 1em
            }

            .katex .fontsize-ensurer.reset-size7.size8,
            .katex .sizing.reset-size7.size8 {
                font-size: 1.2em
            }

            .katex .fontsize-ensurer.reset-size7.size9,
            .katex .sizing.reset-size7.size9 {
                font-size: 1.44em
            }

            .katex .fontsize-ensurer.reset-size7.size10,
            .katex .sizing.reset-size7.size10 {
                font-size: 1.7283333333em
            }

            .katex .fontsize-ensurer.reset-size7.size11,
            .katex .sizing.reset-size7.size11 {
                font-size: 2.0733333333em
            }

            .katex .fontsize-ensurer.reset-size8.size1,
            .katex .sizing.reset-size8.size1 {
                font-size: .3472222222em
            }

            .katex .fontsize-ensurer.reset-size8.size2,
            .katex .sizing.reset-size8.size2 {
                font-size: .4166666667em
            }

            .katex .fontsize-ensurer.reset-size8.size3,
            .katex .sizing.reset-size8.size3 {
                font-size: .4861111111em
            }

            .katex .fontsize-ensurer.reset-size8.size4,
            .katex .sizing.reset-size8.size4 {
                font-size: .5555555556em
            }

            .katex .fontsize-ensurer.reset-size8.size5,
            .katex .sizing.reset-size8.size5 {
                font-size: .625em
            }

            .katex .fontsize-ensurer.reset-size8.size6,
            .katex .sizing.reset-size8.size6 {
                font-size: .6944444444em
            }

            .katex .fontsize-ensurer.reset-size8.size7,
            .katex .sizing.reset-size8.size7 {
                font-size: .8333333333em
            }

            .katex .fontsize-ensurer.reset-size8.size8,
            .katex .sizing.reset-size8.size8 {
                font-size: 1em
            }

            .katex .fontsize-ensurer.reset-size8.size9,
            .katex .sizing.reset-size8.size9 {
                font-size: 1.2em
            }

            .katex .fontsize-ensurer.reset-size8.size10,
            .katex .sizing.reset-size8.size10 {
                font-size: 1.4402777778em
            }

            .katex .fontsize-ensurer.reset-size8.size11,
            .katex .sizing.reset-size8.size11 {
                font-size: 1.7277777778em
            }

            .katex .fontsize-ensurer.reset-size9.size1,
            .katex .sizing.reset-size9.size1 {
                font-size: .2893518519em
            }

            .katex .fontsize-ensurer.reset-size9.size2,
            .katex .sizing.reset-size9.size2 {
                font-size: .3472222222em
            }

            .katex .fontsize-ensurer.reset-size9.size3,
            .katex .sizing.reset-size9.size3 {
                font-size: .4050925926em
            }

            .katex .fontsize-ensurer.reset-size9.size4,
            .katex .sizing.reset-size9.size4 {
                font-size: .462962963em
            }

            .katex .fontsize-ensurer.reset-size9.size5,
            .katex .sizing.reset-size9.size5 {
                font-size: .5208333333em
            }

            .katex .fontsize-ensurer.reset-size9.size6,
            .katex .sizing.reset-size9.size6 {
                font-size: .5787037037em
            }

            .katex .fontsize-ensurer.reset-size9.size7,
            .katex .sizing.reset-size9.size7 {
                font-size: .6944444444em
            }

            .katex .fontsize-ensurer.reset-size9.size8,
            .katex .sizing.reset-size9.size8 {
                font-size: .8333333333em
            }

            .katex .fontsize-ensurer.reset-size9.size9,
            .katex .sizing.reset-size9.size9 {
                font-size: 1em
            }

            .katex .fontsize-ensurer.reset-size9.size10,
            .katex .sizing.reset-size9.size10 {
                font-size: 1.2002314815em
            }

            .katex .fontsize-ensurer.reset-size9.size11,
            .katex .sizing.reset-size9.size11 {
                font-size: 1.4398148148em
            }

            .katex .fontsize-ensurer.reset-size10.size1,
            .katex .sizing.reset-size10.size1 {
                font-size: .2410800386em
            }

            .katex .fontsize-ensurer.reset-size10.size2,
            .katex .sizing.reset-size10.size2 {
                font-size: .2892960463em
            }

            .katex .fontsize-ensurer.reset-size10.size3,
            .katex .sizing.reset-size10.size3 {
                font-size: .337512054em
            }

            .katex .fontsize-ensurer.reset-size10.size4,
            .katex .sizing.reset-size10.size4 {
                font-size: .3857280617em
            }

            .katex .fontsize-ensurer.reset-size10.size5,
            .katex .sizing.reset-size10.size5 {
                font-size: .4339440694em
            }

            .katex .fontsize-ensurer.reset-size10.size6,
            .katex .sizing.reset-size10.size6 {
                font-size: .4821600771em
            }

            .katex .fontsize-ensurer.reset-size10.size7,
            .katex .sizing.reset-size10.size7 {
                font-size: .5785920926em
            }

            .katex .fontsize-ensurer.reset-size10.size8,
            .katex .sizing.reset-size10.size8 {
                font-size: .6943105111em
            }

            .katex .fontsize-ensurer.reset-size10.size9,
            .katex .sizing.reset-size10.size9 {
                font-size: .8331726133em
            }

            .katex .fontsize-ensurer.reset-size10.size10,
            .katex .sizing.reset-size10.size10 {
                font-size: 1em
            }

            .katex .fontsize-ensurer.reset-size10.size11,
            .katex .sizing.reset-size10.size11 {
                font-size: 1.1996142719em
            }

            .katex .fontsize-ensurer.reset-size11.size1,
            .katex .sizing.reset-size11.size1 {
                font-size: .2009646302em
            }

            .katex .fontsize-ensurer.reset-size11.size2,
            .katex .sizing.reset-size11.size2 {
                font-size: .2411575563em
            }

            .katex .fontsize-ensurer.reset-size11.size3,
            .katex .sizing.reset-size11.size3 {
                font-size: .2813504823em
            }

            .katex .fontsize-ensurer.reset-size11.size4,
            .katex .sizing.reset-size11.size4 {
                font-size: .3215434084em
            }

            .katex .fontsize-ensurer.reset-size11.size5,
            .katex .sizing.reset-size11.size5 {
                font-size: .3617363344em
            }

            .katex .fontsize-ensurer.reset-size11.size6,
            .katex .sizing.reset-size11.size6 {
                font-size: .4019292605em
            }

            .katex .fontsize-ensurer.reset-size11.size7,
            .katex .sizing.reset-size11.size7 {
                font-size: .4823151125em
            }

            .katex .fontsize-ensurer.reset-size11.size8,
            .katex .sizing.reset-size11.size8 {
                font-size: .578778135em
            }

            .katex .fontsize-ensurer.reset-size11.size9,
            .katex .sizing.reset-size11.size9 {
                font-size: .6945337621em
            }

            .katex .fontsize-ensurer.reset-size11.size10,
            .katex .sizing.reset-size11.size10 {
                font-size: .8336012862em
            }

            .katex .fontsize-ensurer.reset-size11.size11,
            .katex .sizing.reset-size11.size11 {
                font-size: 1em
            }

            .katex .delimsizing.size1 {
                font-family: KaTeX_Size1
            }

            .katex .delimsizing.size2 {
                font-family: KaTeX_Size2
            }

            .katex .delimsizing.size3 {
                font-family: KaTeX_Size3
            }

            .katex .delimsizing.size4 {
                font-family: KaTeX_Size4
            }

            .katex .delimsizing.mult .delim-size1>span {
                font-family: KaTeX_Size1
            }

            .katex .delimsizing.mult .delim-size4>span {
                font-family: KaTeX_Size4
            }

            .katex .nulldelimiter {
                display: inline-block;
                width: .12em
            }

            .katex .delimcenter,
            .katex .op-symbol {
                position: relative
            }

            .katex .op-symbol.small-op {
                font-family: KaTeX_Size1
            }

            .katex .op-symbol.large-op {
                font-family: KaTeX_Size2
            }

            .katex .accent>.vlist-t,
            .katex .op-limits>.vlist-t {
                text-align: center
            }

            .katex .accent .accent-body {
                position: relative
            }

            .katex .accent .accent-body:not(.accent-full) {
                width: 0
            }

            .katex .overlay {
                display: block
            }

            .katex .mtable .vertical-separator {
                display: inline-block;
                min-width: 1px
            }

            .katex .mtable .arraycolsep {
                display: inline-block
            }

            .katex .mtable .col-align-c>.vlist-t {
                text-align: center
            }

            .katex .mtable .col-align-l>.vlist-t {
                text-align: left
            }

            .katex .mtable .col-align-r>.vlist-t {
                text-align: right
            }

            .katex .svg-align {
                text-align: left
            }

            .katex svg {
                fill: currentColor;
                stroke: currentColor;
                fill-rule: nonzero;
                fill-opacity: 1;
                stroke-width: 1;
                stroke-linecap: butt;
                stroke-linejoin: miter;
                stroke-miterlimit: 4;
                stroke-dasharray: none;
                stroke-dashoffset: 0;
                stroke-opacity: 1;
                display: block;
                height: inherit;
                position: absolute;
                width: 100%
            }

            .katex svg path {
                stroke: none
            }

            .katex img {
                border-style: none;
                max-height: none;
                max-width: none;
                min-height: 0;
                min-width: 0
            }

            .katex .stretchy {
                display: block;
                overflow: hidden;
                position: relative;
                width: 100%
            }

            .katex .stretchy:after,
            .katex .stretchy:before {
                content: ""
            }

            .katex .hide-tail {
                overflow: hidden;
                position: relative;
                width: 100%
            }

            .katex .halfarrow-left {
                left: 0;
                overflow: hidden;
                position: absolute;
                width: 50.2%
            }

            .katex .halfarrow-right {
                overflow: hidden;
                position: absolute;
                right: 0;
                width: 50.2%
            }

            .katex .brace-left {
                left: 0;
                overflow: hidden;
                position: absolute;
                width: 25.1%
            }

            .katex .brace-center {
                left: 25%;
                overflow: hidden;
                position: absolute;
                width: 50%
            }

            .katex .brace-right {
                overflow: hidden;
                position: absolute;
                right: 0;
                width: 25.1%
            }

            .katex .x-arrow-pad {
                padding: 0 .5em
            }

            .katex .cd-arrow-pad {
                padding: 0 .55556em 0 .27778em
            }

            .katex .mover,
            .katex .munder,
            .katex .x-arrow {
                text-align: center
            }

            .katex .boxpad {
                padding: 0 .3em
            }

            .katex .fbox,
            .katex .fcolorbox {
                border: .04em solid;
                box-sizing: border-box
            }

            .katex .cancel-pad {
                padding: 0 .2em
            }

            .katex .cancel-lap {
                margin-left: -.2em;
                margin-right: -.2em
            }

            .katex .sout {
                border-bottom-style: solid;
                border-bottom-width: .08em
            }

            .katex .angl {
                border-right: .049em solid;
                border-top: .049em solid;
                box-sizing: border-box;
                margin-right: .03889em
            }

            .katex .anglpad {
                padding: 0 .03889em
            }

            .katex .eqn-num:before {
                content: "(" counter(katexEqnNo) ")";
                counter-increment: katexEqnNo
            }

            .katex .mml-eqn-num:before {
                content: "(" counter(mmlEqnNo) ")";
                counter-increment: mmlEqnNo
            }

            .katex .mtr-glue {
                width: 50%
            }

            .katex .cd-vert-arrow {
                display: inline-block;
                position: relative
            }

            .katex .cd-label-left {
                display: inline-block;
                position: absolute;
                right: calc(50% + .3em);
                text-align: left
            }

            .katex .cd-label-right {
                display: inline-block;
                left: calc(50% + .3em);
                position: absolute;
                text-align: right
            }

            .katex-display {
                display: block;
                margin: 1em 0;
                text-align: center
            }

            .katex-display>.katex {
                display: block;
                text-align: left;
                white-space: nowrap
            }

            .katex-display>.katex>.katex-html {
                display: block;
                position: relative
            }

            .katex-display>.katex>.katex-html>.tag {
                position: absolute;
                right: 0
            }

            .katex-display.leqno>.katex>.katex-html>.tag {
                left: 0;
                right: auto
            }

            .katex-display.fleqn>.katex {
                padding-left: 2em;
                text-align: left
            }

            body {
                counter-reset: katexEqnNo mmlEqnNo
            }

            /* General styles */

            /* General styles */
            body {
                font-family: 'Inter', sans-serif;
            }

            #SMloadingOverlay {
                display: none;
                font-family: 'Poppins', sans-serif;

                -webkit-user-select: none;
                -moz-user-select: none;
                -ms-user-select: none;
                user-select: none;
            }

            #SMloadingOverlay .allow-select {
                -webkit-user-select: text;
                -moz-user-select: text;
                -ms-user-select: text;
                user-select: text;
            }

            #SMloadingOverlay.active {
                display: block;
            }

            #SMloadingOverlay div {
                width: auto;
                background-color: transparent;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 #loadingContainer {
                position: fixed;
                z-index: 2147483647;
            }

            /* ***** Common Css **** */
            #SMloadingOverlay .popup-container {
                animation: ct-grow 0.15s forwards;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 * {
                margin: 0;
                padding: 0;
                text-decoration: none;
                list-style: none;
                box-sizing: border-box;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector {
                display: flex;
                align-items: center;
                /* margin-left: 20px;
                margin-top: 10px; */
                width: 24px;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector select {
                appearance: none;
                background: transparent;
                border: none;
                color: #fff;
                font-family: 'Poppins' !important;
                cursor: pointer;
                outline: none;
                /* padding-left: 5px;
                margin-right: 5px; */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector .globe-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector .expand-more-icon {
                width: 20px;
                /* Adjust size as needed */
                height: 20px;
                transition: all 300ms ease;

            }

            /* You can use JavaScript to set the background image for each option to have flags next to the language name */
            #SMloadingOverlay .SMloadingOverlay-ijby88 #languageDropdown option {
                background-repeat: no-repeat;
                background-position: left center;
                padding-left: 30px;
                /* Space for the flag */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-header {
                display: flex;
                align-items: center;
                background-color: #383E59;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body>div {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body>div.active {
                display: block;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body>.footer-ctn.active {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .explanation-container {
                background-color: #29314F;
                width: 268px;
                left: 0px;
                right: 0px;
                top: 0px;
                position: relative;
                border-radius: 12px;
                border: 1.5px solid #29314F;
                padding: 10px;
                box-sizing: border-box;
                transition: 200ms ease all;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .explanation-container:hover {
                border: 1.5px solid #6272AB;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .explanation-container {
                background-color: #ffff;
                border: 1.5px solid #C3C9D1;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector .globe-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector .expand-more-icon {
                width: 20px;
                height: 20px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector {
                display: flex;
                align-items: center;
                position: relative;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-dropdown {
                display: flex;
                align-items: center;
                cursor: pointer;
                width: auto;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-dropdown-list {
                color: white;
                background-color: #373d5a;
                box-shadow: 0px 4px 10px rgba(20.113124437630177, 19.65625025331974, 42.5000012665987, 0.87);
                border-radius: 8px;
                width: 136px;
                max-height: 183px;
                position: absolute;
                right: 2px;
                /* Align to the right side */
                z-index: 4;
                font-family: 'Poppins' !important;
                font-size: 14px;
                padding: 7px 0;
                display: none;
                border: 0.5px solid #54526e;
                overflow-x: hidden;
                overflow-y: auto;
                -ms-overflow-style: none;
                /* Internet Explorer and Edge */
                scrollbar-width: none;
                /* Firefox */
                top: 100%;
                left: 6px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .ct-popup-custom-dropdown-list {
                background-color: #efeff3;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-dropdown-list::-webkit-scrollbar {
                display: none;
                /* WebKit */
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-option {
                display: flex;
                align-items: center;
                padding: 7px 15px 7px 34px;
                cursor: pointer;
                text-decoration: none;
                color: inherit;
                /* You might want to define a base color */
                width: 100%;
                font-family: 'Poppins' !important;
                box-sizing: border-box;
                background-repeat: no-repeat;
                background-size: 20px;
                background-position: 5px center;
                background-position: 16px;
                padding-left: 43px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-option:hover {
                background-color: #411818;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .ct-popup-custom-option:hover {
                background-color: #ffff;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-dropdown.open .ct-popup-custom-dropdown-list {
                display: block;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-dropdown.open .expand-more-icon {
                transform: rotate(180deg);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector svg {
                width: 80%;
                /* or any percentage or fixed value you prefer */
                height: auto;
                /* keeps the aspect ratio intact */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-option img,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-option svg {
                width: 18px;
                height: 18px;
                margin-right: 10px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-option.selected {
                background-color: #411818;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .ct-popup-custom-option.selected {
                background-color: #ffff;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .rate-experience {
                width: 70px;
                height: 30px;
                /* Adjusted proportionally */
                position: relative;
                border: 2px solid #373d5a;
                /* Light grey */
                background-color: #1e2b52;
                /* Very light grey to blend better */
                overflow: hidden;
                display: flex;
                justify-content: space-between;
                border-radius: 15px;
                /* Adjusted proportionally */
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .thumb-up,
            .thumb-down {
                width: 50%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .rate-experience:before {
                content: '';
                position: absolute;
                width: 2.5px;
                height: 130%;
                background: #373d5a;
                /* Light grey */
                left: 50%;
                transform: rotate(10deg);
                /* Inclined to the right */
                z-index: 3;
                /* Above the thumbs */
                margin-top: -2px;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .thumb-icon {
                width: 14px;
                /* Adjusted size proportionally */
                height: 14px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .copy-icon {
                width: 14px;
                /* Adjusted size proportionally */
                height: 14px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .check-icon {
                width: 14px;
                /* Adjusted size proportionally */
                height: 14px;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .copy-text-ct {
                width: 38px;
                height: 30px;
                /* Adjusted proportionally */
                position: relative;
                border: 2px solid #373d5a;
                /* Light grey */
                background-color: #1e2b52;
                /* Very light grey to blend better */
                overflow: hidden;
                display: flex;
                justify-content: center;
                border-radius: 15px;
                /* Adjusted proportionally */
                cursor: pointer;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .copy {
                width: 50%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
            }

            @keyframes spin {
                0% {
                    transform: rotate(0deg);
                }

                100% {
                    transform: rotate(360deg);
                }
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-wheel {
                border: 2px solid rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                border-top: 2px solid #aeadc5;
                width: 15px;
                height: 15px;
                animation: spin 0.5s linear infinite;
                display: none;
                margin-top: 2px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .disabled {
                pointer-events: none;
                cursor: not-allowed;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .question-type-badge {
                background: #ead887;
                color: #fff;
                border-radius: 12px;
                padding: 3px 8px;
                font-size: 11px;
                font-family: 'Poppins', sans-serif !important;
                margin-left: 6px;
                vertical-align: middle;
                display: inline-block;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector {
                display: flex;
                align-items: center;
                /* margin-left: 20px; */
                /* Adjust spacing next to the logo */
                /* margin-bottom: -9px;
                margin-left: 189px; */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-dropdownNone {
                display: flex;
                flex-direction: row;
                gap: 9px;
                justify-content: flex-end;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector select {
                appearance: none;
                background: transparent;
                border: none;
                color: #fff;
                font-family: 'Poppins', sans-serif !important;
                cursor: pointer;
                outline: none;
                padding-left: 5px;
                margin-right: 5px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector .globe-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector .expand-more-icon {
                width: 24px;
                /* Adjust size as needed */
                height: 24px;
                transition: all 300ms ease;

            }

            /* You can use JavaScript to set the background image for each option to have flags next to the language name */
            #SMloadingOverlay .SMloadingOverlay-ijby88 #languageDropdown option {
                background-repeat: no-repeat;
                background-position: left center;
                padding-left: 30px;
                /* Space for the flag */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-header {
                display: flex;
                align-items: center;
                background-color: transparent;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector .screenshot-icon{
                cursor: pointer;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector .screenshot-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector .globe-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector .expand-more-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector .ai-chat-icon {
                width: 24px;
                height: 24px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .screenshot-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .ai-chat-icon {
                background-size: contain;
                background-repeat: no-repeat;
                transition: background-image 200ms ease;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .leftArrow-icon:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .screenshot-icon:hover {
                background-color: #E2E8F0;
                transition: background-color 0.2s ease;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88:not(.camo-mode) .screenshot-icon:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88:not(.camo-mode) .ai-chat-icon:hover {
                cursor: pointer;
            }

            /* #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .screenshot-icon:hover,
                #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .ai-chat-icon:hover {
                cursor: pointer;
                } */

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-header .close-explenation .close-icon {
                background-size: contain;
                background-repeat: no-repeat;
                transition: background-image 200ms ease;
            }



            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-like .emoji-container {
                position: relative;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-like .emoji {
                width: 16px;
                /* Adjust as needed */
                height: 16px;
                /* Adjust as needed */
                background-size: contain;
                background-repeat: no-repeat;
                transition: background-image 200ms ease;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-like .emoji-container.loading .emoji {
                visibility: hidden;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-like .emoji-container.loading .loading-wheel {
                display: block;
            }



            #SMloadingOverlay .SMloadingOverlay-ijby88 .shareContainer {
                display: flex;
                align-items: center;
                cursor: pointer;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .shareContainer {
                display: flex;
                align-items: center;
                cursor: pointer;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .shareContainer.loading {
                cursor: not-allowed;
                opacity: 0.7;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .shareContainer .share-icon {
                
                background-size: contain;
                background-repeat: no-repeat;
                transition: background-image 200ms ease;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .shareContainer .share-icon.loading {
                    width: 14px;
                    height: 14px;
                    border: 2px dashed #9BABCB;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    background-image: none !important;
                    margin-right: 4px;
                } 

            @keyframes spin {
                0% {
                    transform: rotate(0deg);
                }

                100% {
                    transform: rotate(360deg);
                }
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .shareContainer.loading:hover span {
                color: #9BABCB !important;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-ctn .shareContainer:hover span {
                /* Change text color on hover if desired */
                color: #9BABCB;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .shareContainer span {
                /* Add any specific styles for the text if needed */
                transition: color 200ms ease;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .shareContainer:hover span {
                /* Change text color on hover if desired */
                color: #ffffff;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .leftArrow-icon {
                max-width: 24px;
                width: 100%;
                height: 24px;
                border: 1px solid #E2E8F0;
                background-color: #F1F5F9;
                border-radius: 6px;
                background-size: 16px;
                background-position: center;
                box-shadow: 4px 8px 12px 0px #41181833;
                padding: 4px;
                cursor: pointer;

            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector {
                display: flex;
                align-items: center;
                position: relative;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-dropdown {
                display: flex;
                align-items: center;
                cursor: pointer;
                width: auto;
            }



            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-option {
                display: flex;
                align-items: center;
                padding: 7px 15px 7px 34px;
                cursor: pointer;
                text-decoration: none;
                color: inherit;
                /* You might want to define a base color */
                width: 100%;
                font-family: 'Poppins', sans-serif !important;
                box-sizing: border-box;
                background-repeat: no-repeat;
                background-size: 20px;
                background-position: 5px center;
                background-position: 16px;
                padding-left: 43px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-option:hover {
                background-color: #411818;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-dropdown.open .ct-popup-custom-dropdown-list {
                display: block;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-dropdown.open .expand-more-icon {
                transform: rotate(180deg);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-language-selector svg {
                width: 80%;
                /* or any percentage or fixed value you prefer */
                height: auto;
                /* keeps the aspect ratio intact */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-option img,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-option svg {
                width: 18px;
                height: 18px;
                margin-right: 10px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-popup-custom-option.selected {
                background-color: #411818;
            }

            #smbLogo {
                border: #d5d5d5 solid 1.1px;
                max-width: 100%;
                height: 40px;
                width: auto;
                border-radius: 0.5rem;
                padding: 5px;
                margin-left: 10px;
                cursor: pointer;
                background: white;
                transition: opacity 300ms ease;
                opacity: 1;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-header .close-explenation {
                /* font-size: 20px; */
                position: relative;
                font-family: 'Poppins', sans-serif !important;
                cursor: pointer;
                width: 24px;
                height: 24px;
                z-index: 1;
                /* left: 272px;
                top: -16px; */
                /* max-width: 1px; */
                display: flex;
                /* box-shadow: 4px 8px 12px 0px #41181833; */

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .settings-header .close-explenation span {
                color: #727290;
                font-size: 26px;
                font-family: 'Poppins', sans-serif !important;
                transition: all 300ms ease;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .settings-header .close-explenation span:hover {
                color: white;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .emoji {
                font-size: 27px;
                font-family: 'Poppins', sans-serif !important;
                cursor: pointer;
                transition: transform 300ms ease;
                position: relative;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionInputExpandMore {
                cursor: pointer;
                transition: all 300ms ease;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionInputExpandMore.open .expand-more-icon {
                transform: rotate(180deg);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .expand-more-icon {
                transition: all 300ms ease;
            }



            #SMloadingOverlay .SMloadingOverlay-ijby88 .get-explanation {
                cursor: pointer;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ExplanationExpandMore {
                cursor: pointer;
                transition: all 300ms ease;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ExplanationExpandMore.open .expand-more-icon {
                transform: rotate(180deg);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionInputText.limited {
                white-space: nowrap;
                /* Ensures the text stays in one line */
                overflow: hidden;
                /* Hides the overflow */
                text-overflow: ellipsis;
                /* Adds an ellipsis to the overflow */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text,
            .explanation-loader,
            .explanation-inner {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text.visible,
            .explanation-loader.visible,
            .explanation-inner.visible {
                display: inline-block;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container {
                border-radius: 28px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-header {
                z-index: 3;
                display: block;
                border-top-left-radius: 28px;
                border-top-right-radius: 28px;
                width: 300px;
                height: 51px;
                /* left: 0px;
                top: 0px;
                position: absolute; */
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 0 16px;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .QuestionResponseMc {
                background: transparent;
                background-color: rgba(255, 255, 255, 0.7);
                backdrop-filter: blur(10px);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode.supercharge-mode .popup-body .QuestionResponseMc {
                padding: 6px;
                background: #FFFFFFB2;
                border: 1px solid  #E2E8F0;
                border-radius: 20px;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .QuestionResponseOe .QuestionResponseOe-inner,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .QuestionResponseContainer {
                background: #FFFFFFB2;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .QuestionResponseOe .QuestionResponseOe-inner {
                border: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-header {
                border: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body {
                height: auto;
                width: 300px;
                overflow: scroll;
                /* background: #19223F; */
                background: linear-gradient(360deg, #000000 0%, #2F1214 100%);

                /* position: absolute; */
                border-radius: 28px;
                padding: 16px;
                overflow-x: hidden;
                overflow-y: auto;
                -ms-overflow-style: none;
                /* Internet Explorer and Edge */
                scrollbar-width: none;
                overflow: hidden;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body {
                background: #FFFFFFB2;
                border: 1px solid  #E2E8F0;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body::-webkit-scrollbar-track {
                background: transparent;
                /* or 'none' */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body::-webkit-scrollbar-thumb {
                background: rgba(174, 174, 197, 0.2);
                /* Thumb color with opacity 0.2 */
                border-radius: 10px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body::-webkit-scrollbar {
                width: 8px;
                /* Scrollbar width */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe {
                /* overflow-y: auto; */
                -ms-overflow-style: none;
                /* Internet Explorer and Edge */
                scrollbar-width: none;
                /* Firefox */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe::-webkit-scrollbar-track {
                background: transparent;
                /* or 'none' */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe::-webkit-scrollbar-thumb {
                background: rgba(174, 174, 197, 0.2);
                /* Thumb color with opacity 0.2 */
                border-radius: 10px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe::-webkit-scrollbar {
                width: 6px;
                /* Scrollbar width */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .footer-ctn {
                display: flex;
                align-items: center;
                /* This ensures vertical alignment if needed */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .footer-ctn {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .section-title {
                visibility: visible;
                margin-top: 56px;
                display: none;
                width: 260px;
                height: 24px;
                left: 10px;
                margin-top: 56px;
                position: relative
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .section-title {
                visibility: hidden;
                margin-top: 20px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .copy-to-clipboard-ctn {
                margin-top: 35px;
                padding-bottom: 11px;
                margin-left: 5px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .rate-experience-ctn {
                position: relative;
                margin-top: 35px;
                left: 160px;
                padding-bottom: 11px;
                width: 73px;
                /* Remove left property if you want it to align naturally next to the clipboard icon */
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-loader {
                width: 243px;
                height: 69px;
                margin: 14px 0px -5px 2px;
                position: relative;
                overflow: hidden;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .bar {
                display: block;
                width: 100%;
                height: 20%;
                background: linear-gradient(to right, #383E59 0%, #5C638C 50%, #383E59 100%);
                background-size: 200% auto;
                animation: shift 1.5s linear infinite;
                border-radius: 2px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .bar {
                background: linear-gradient(to right, #F2F2F2 0%, #D9D9D9 50%, #F2F2F2 100%);
                background-size: 200% auto;
                animation: shift 1.5s linear infinite;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .small-bar {
                width: 40%;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .bar:not(:last-child) {
                margin-bottom: 5px;
            }

            @keyframes shift {
                0% {
                    background-position: 100% 0;
                }

                100% {
                    background-position: -100% 0;
                }
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-spinner {
                border: 6px solid rgba(255, 255, 255, 0.3);
                border-top-color: #fff;
                border-radius: 50%;
                width: 40px;
                height: 40px;
                animation: college-tools-loader-spin 0.5s linear infinite;
                margin: 90px auto 20px auto
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .loading-spinner {
                border-color: rgb(0, 0, 0) rgba(0, 0, 0, 0.3) rgba(0, 0, 0, 0.3);
                border-top-color: black;
            }

            @keyframes college-tools-loader-spin {
                0% {
                    transform: rotate(0deg);
                }

                100% {
                    transform: rotate(360deg);
                }
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .mc-center-resp {
                display: flex;
                align-items: center;
                /* Vertical alignment */
                height: auto;
                /* or any desired height */
                overflow: hidden;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseMc .QuestionResponse.mc-center-resp {
                color: white !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.supercharge-mode .popup-body .QuestionResponseMc .QuestionResponse.mc-center-resp {
                color: #0F172A !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .QuestionResponseMc .QuestionResponse.mc-center-resp {
                color: #0F172A !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseMc .QuestionResponse {
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: 3;
                overflow: hidden;
            }

            /* #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe .QuestionResponseOe-inner{} */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe .QuestionResponse {
                max-height: 161px;
                overflow-y: auto;
                word-wrap: break-word;
                overflow-y: scroll !important;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 #dragBar {
                cursor: grab;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 #dragBar:active {
                cursor: grabbing;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .toolbx {
                position: absolute;
                top: 28px;
                /* left: 15%; */
                max-width: 242px;
                width: 100%;
                background:  #411818;

                border: 1px solid #FFFFFF1A;
                box-shadow: 0px 27px 61.5px 0px rgba(8, 15, 38, 0.54);
                padding: 8px;
                border-radius: 8px;
                transition: .4s linear;
                -webkit-transition: .4s linear;
                opacity: 0;
                visibility: hidden;
                z-index: 5;
                right: 0;
                left: 0;
                margin: 0 auto;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .toolbx:after {
                content: '';
                position: absolute;
                top: -9px;
                left: 50%;
                transform: translateX(-50%);
                width: 0;
                height: 0;
                border-bottom: 10px solid #411818;
                border-left: 10px solid transparent;
                border-right: 10px solid transparent;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ErrorSubtext:hover .toolbx {
                opacity: 1;
                visibility: visible;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .toolbx p {
                color: #FFF;
                margin: 0;
                /* Body/11, regular */
                font-family: Inter;
                font-size: 14px;
                font-style: normal;
                font-weight: 500;
                line-height: 100%;
                /* 16.5px */
                text-align: left;
            }

            #CTgetAnswerContainer {
                position: fixed;
                bottom: 40px;
                right: 20px;
                z-index: 9999999999;
                display: flex;
                align-items: center;
                padding-left: 40px;
                margin-left: -40px;
            }

            #CTgetAnswerContainer #CTfloatingButton {
                background-color: #1E2B52;
                border: 2px solid #2B3A6F;
                color: white;
                padding: 10px 15px;
                text-align: center;
                text-decoration: none;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 35px;
                cursor: pointer;
                box-shadow: 2px 2px 5px rgba(25, 34, 63, 0.5);
                font-family: 'Poppins', sans-serif;
                overflow: hidden;
                font-weight: 600;
            }

            #CTgetAnswerContainer #CTfloatingButton img {
                width: 20px;
                margin-right: 8px;
            }

            #CTgetAnswerContainer #gearIcon {
                visibility: hidden;
                background-color: #1E2B52;
                padding: 4px;
                margin-right: 8px;
                border-radius: 50%;
                cursor: pointer;
                color: white;
                height: 24px;
                width: 24px;
                transition: right 200ms, opacity 200ms, visibility 200ms;
                line-height: 0px;
                font-size: 22px;
            }

            #CTgetAnswerContainer #gearIcon img {
                max-width: 100%;
                max-height: 100%;
            }

            @keyframes fadeIn {
                from {
                    opacity: 0;
                }

                to {
                    opacity: 1;
                }
            }

            #CTgetAnswerContainer #CTdisableGetAnswerPopup {
                display: none;
                position: fixed;
                bottom: 60px;
                right: 180px;
                background-color: #FFFFFF;
                border: 1px solid #D1D4DA;
                border-radius: 8px;
                padding: 20px;
                z-index: 1001;
                box-shadow: 0 4px 6px rgba(32, 33, 36, 0.28);
                font-family: 'Poppins', sans-serif;
                width: 280px;
                box-sizing: border-box;
            }

            #CTgetAnswerContainer #CTdisableGetAnswerPopup p {
                color: #202124;
                font-size: 14px;
                margin: 0 0 20px 0;
                line-height: 1.5;
            }

            #CTgetAnswerContainer #CTdisableGetAnswerPopup button {
                display: block;
                width: 100%;
                padding: 10px 20px;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-size: 14px;
                font-family: 'Poppins', sans-serif;
            }

            #CTgetAnswerContainer #CTdisableGetAnswerPopup button#tempHide {
                background-color: #F1F3F4;
                color: #3C4043;
                margin-bottom: 0;
                transition: 300ms ease all;
            }

            #CTgetAnswerContainer #CTdisableGetAnswerPopup button#tempHide:hover {
                background-color: #2462f7;
                color: white;
            }

            #CTgetAnswerContainer #CTdisableGetAnswerPopup {
                transition: opacity 0.5s, visibility 0.5s;
                opacity: 1;
                visibility: visible;
            }

            #CTgetAnswerContainer #CTdisableGetAnswerPopup.hidden {
                opacity: 0;
                visibility: hidden;
            }

            #CTgetAnswerContainer #CTupgradeGetAnswerPopup {
                display: none;
                position: fixed;
                bottom: 60px;
                right: 180px;
                background-color: #FFFFFF;
                border: 1px solid #D1D4DA;
                border-radius: 8px;
                padding: 20px;
                z-index: 1001;
                box-shadow: 0 4px 6px rgba(32, 33, 36, 0.28);
                font-family: 'Poppins', sans-serif;
                width: 285px;
                box-sizing: border-box;
                color: black;
            }

            #CTgetAnswerContainer #CTupgradeGetAnswerPopup p {
                color: #202124;
                font-size: 14px;
                margin: 0 0 20px 0;
                line-height: 1.5;
            }


            #CTgetAnswerContainer #CTupgradeGetAnswerPopup button {
                display: block;
                width: 100%;
                padding: 10px 20px;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-size: 14px;
                font-family: 'Poppins', sans-serif;
                margin-top: 18px;
            }

            #CTgetAnswerContainer #CTupgradeGetAnswerPopup a {
                text-decoration: none;
            }

            #CTgetAnswerContainer #CTupgradeGetAnswerPopup button#subBtn {
                background-color: #F1F3F4;
                color: #3C4043;
                margin-bottom: 0;
                transition: 300ms ease all;
            }

            #CTgetAnswerContainer #CTupgradeGetAnswerPopup button#subBtn:hover {
                background-color: #2462f7;
                color: white;
            }


            #CTgetAnswerContainer #CTupgradeGetAnswerPopup {
                transition: opacity 0.5s, visibility 0.5s;
                opacity: 1;
                visibility: visible;
            }

            #CTgetAnswerContainer #CTupgradeGetAnswerPopup.hidden {
                opacity: 0;
                visibility: hidden;
            }


            #CTupgradeGetAnswerPopup ul {
                display: inline-block;
                margin-block-start: 0;
                margin-block-end: 0;
                margin-inline-start: 0px;
                margin-inline-end: 0px;
                padding-inline-start: 0px;
                font-size: 16px;
            }


            #CT-screenshot-tab-ctn {
                position: fixed;
                left: calc(50vw - 132px);
                /* Adjust for two tabs */
                bottom: 80px;
                border-radius: 18px;
                font-family: Helvetica, Arial, sans-serif;
                font-weight: 600;
                overflow: hidden;
                z-index: 99999999;
                display: flex;
                animation: grow 0.5s forwards;
            }

            #CT-screenshot-tab-ctn #selected-indicator {
                position: absolute;
                width: 50%;
                height: 100%;
                background: rgb(37, 99, 255);
                border-radius: 15px;
                transition: left 0.3s ease;
                z-index: -1;
            }

            #CT-screenshot-tab-ctn.camo #selected-indicator {
                background: #ACACAC;
            }

            #CT-screenshot-tab-ctn .tab {
                display: inline-flex;
                flex: 1;
                border: none;
                background: none;
                color: rgb(255, 255, 255);
                font-size: 16px;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                height: 100%;
                transition: color 0.3s ease;
                outline: none;
                margin-left: 22px;
                margin-right: 22px;
            }

            #CT-screenshot-tab-ctn .tab.selected {
                color: rgb(255, 255, 255);
            }


            #CT-screenshot-tab-ctn #visionApi,
            #generalApi {
                /* Other styles */
                outline: none;
                /* Removes the outline */
            }

            #CT-screenshot-tab-ctn .pill-icon {
                width: 21px;
                margin-right: 6px;
            }

            #CT-screenshot-tab-ctn.camo #screenshot-disclaimer {
                background: #ACACAC;
                color: black;
            }

            #screenshot-disclaimer {
                position: fixed;
                padding: 10px;
                color: white;
                text-align: center;
                font-size: 14px;
                font-family: Helvetica, Arial, sans-serif;
                font-weight: normal;
                z-index: 99999999;
                /* Ensure it's above other elements */
                bottom: 20px;
                width: auto;
                border-radius: 50px;
                background: rgb(37, 99, 255);
                left: calc(-235px + 50vw);
                line-height: 18px;
                animation: ct-bounceInUp 0.3s ease-out;
                display: flex;
            }

            #screenshot-disclaimer .link {
                text-decoration: underline;
                color: white;
                cursor: pointer;
            }

            @keyframes ct-grow {
                from {
                    transform: scale(0);
                    opacity: 0;
                }

                to {
                    transform: scale(1);
                    opacity: 1;
                }
            }

            @keyframes ct-shrink {
                from {
                    transform: scale(1);
                    opacity: 1;
                }

                to {
                    transform: scale(0);
                    opacity: 0;
                }
            }

            @keyframes ct-bounceInUp {
                0% {
                    transform: translateY(100%);
                    opacity: 0;
                }

                60% {
                    transform: translateY(-10%);
                    opacity: 1;
                }

                80% {
                    transform: translateY(5%);
                }

                100% {
                    transform: translateY(0);
                }
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container {
                left: 21px;
                top: 21px;
                position: absolute;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-container * {
                color: #0F172A !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-header .close-explenation div {
                width: 24px;
                height: 24px;
                /* position: absolute; */
                background-color: #F1F5F9;
                font-size: 22px;
                font-family: Inter;
                font-weight: 400;
                word-wrap: break-word;
                border: 1px solid #E2E8F0;
                border-radius: 6px;
                padding: 4px;
                box-shadow: 4px 8px 12px 0px #41181833;
                position: relative;


            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .left-arrow-container {
                position: relative;
                width: 24px;
                height: 24px;


            }

            @keyframes fadeIn {
                from {
                    opacity: 0;
                    transform: translateY(-5px);
                }

                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .like-icon-container,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .dislike-icon-container,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .copy-icon-container,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .share-icon-container,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .help-icon-container,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .left-arrow-container,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .refresh-container{
                position: relative;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-close-icon:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-close-icon-2:after {
                content: "Disable";
                top: 26px;
                left: -24px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .like-icon-container:after{
                content: "Rate good";
                top: 30px;
                left: -13px;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .dislike-icon-container:after{
                content: "Rate bad";
                top: 30px;
                left: -13px;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .copy-icon-container:after{
                content: "Copy";
                top: 30px;
                left: -13px;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .share-icon-container:after{
                content: "Share";
                top: 30px;
                left: -13px;
            }



            #SMloadingOverlay .SMloadingOverlay-ijby88  .help-icon-container:after{
                content: "Get further explanation";
                left: -127px;
                /* left: -117px; */
                top: 30px;

            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .left-arrow-container:after {
                content: "Back";
                top: 30px;
                left: -13px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .refresh-container:after {
                content: "Try again";
                top: 30px;
                left: -32px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-header .close-explenation div:after {
                content: "Close";
                top: 30px;
                left: -13px;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-close-icon:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-close-icon-2:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .like-icon-container:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .dislike-icon-container:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .copy-icon-container:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .share-icon-container:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .help-icon-container:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .left-arrow-container:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .refresh-container:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-header .close-explenation div:after {
                position: absolute;
                font-size: 12px;
                font-family: Inter;
                font-weight: 400;
                word-wrap: break-word;
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0px 1px 1px 0px #000000CC, 0px 4px 8px 0px #00000040;
                border: 1px solid #FFFFFF1A;
                padding: 8px;
                border-radius: 6px;
                background:  #411818;
                z-index: 15;
                opacity: 0;
                visibility: hidden;
                opacity: 0;
                white-space: nowrap;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode  .supercharge-close-icon:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode  .supercharge-close-icon-2:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-container .like-icon-container:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-container .dislike-icon-container:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-container .copy-icon-container:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-container .share-icon-container:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .help-icon-container:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .left-arrow-container:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .refresh-container:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-header .close-explenation div:after {
                background:  #FFFFFF;
            border: 1px solid  #E2E8F0;
            box-shadow: 0px 2px 4px -2px #1018280F,0px 4px 8px -2px #1018281A;
            color: #1E293B;
                z-index: 25;



            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-close-icon:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-close-icon-2:before{
                opacity: 0;
                visibility: hidden;
                content: "";
                position: absolute;
                top: 11px;
                left: 50%;
                transform: translateX(-50%);
                border-width: 8px;
                border-style: solid;
                border-color: transparent transparent #411818 transparent;
                z-index: 20;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .share-icon-container:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .copy-icon-container:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .dislike-icon-container:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .like-icon-container:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .help-icon-container:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .left-arrow-container:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .refresh-container:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-header .close-explenation div:before {
                opacity: 0;
                visibility: hidden;
                content: "";
                position: absolute;
                top: 16px;
                left: 50%;
                transform: translateX(-50%);
                border-width: 8px;
                border-style: solid;
                border-color: transparent transparent #411818 transparent;
                z-index: 20;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supercharge-close-icon:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supercharge-close-icon-2:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-container .share-icon-container:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-container .copy-icon-container:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-container .dislike-icon-container:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-container .like-icon-container:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .help-icon-container:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .left-arrow-container:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .refresh-container:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-header .close-explenation div:before{
                border-color: transparent transparent #E2E8F0 transparent;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-close-icon:hover:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-close-icon-2:hover:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-close-icon:hover:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-close-icon-2:hover:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .share-icon-container:hover:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .share-icon-container:hover:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .copy-icon-container:hover:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .copy-icon-container:hover:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .dislike-icon-container:hover:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .dislike-icon-container:hover:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .like-icon-container:hover:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .like-icon-container:hover:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .help-icon-container:hover:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .help-icon-container:hover:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .left-arrow-container:hover:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .left-arrow-container:hover:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .refresh-container:hover:before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .refresh-container:hover:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-header .close-explenation div:hover:after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-header .close-explenation div:hover:before {
                opacity: 1;
                visibility: visible;
                transition: opacity 0.2s 0.6s, visibility 0s 0.6s;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .leftArrow-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .screenshot-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-header .close-explenation div {
                background-color: #fff;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .leftArrow-icon:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .screenshot-icon:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-header .close-explenation div:hover {
                background-color: #f1f5f9;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-header .close-explenation div:hover {
                background-color: #E2E8F0;
                transition: background-color 0.2s ease;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-header .Logo {
                max-width: 150px;
                width: 100%;
                height: 24px;
                /* left: 11px;
                top: 11px;
                position: absolute */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-header .Logo img {
                max-width: 150px;
                width: 100%;
                height: 24px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .loading-ctn p {
                margin-bottom: 28px;
                text-align: center;
                color: #AEAEC3;
                font-size: 13px;
                font-family: Poppins;
                font-weight: 400;
                line-height: 17px;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .section-title {
                position: relative;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .section-title .Title {
                left: 30px;
                top: 2px;
                position: absolute;
                color: white;
                font-size: 16px;
                font-family: Poppins;
                font-weight: 300;
                word-wrap: break-word;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .section-title .Sparkle {
                width: 16.38px;
                height: 16.38px;
                left: 0px;
                top: 1px;
                position: absolute;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .section-title .QuestionTypeBadge {
                width: auto;
                height: 22px;
                padding-left: 8px;
                padding-right: 8px;
                padding-top: 2.50px;
                padding-bottom: 2.50px;
                right: -9px;
                top: 2px;
                position: absolute;
                background: #968EE5;
                border-radius: 23px;
                justify-content: center;
                align-items: center;
                gap: 10px;
                display: inline-flex;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .section-title .QuestionTypeBadge .QuestionTypeText {
                color: white;
                font-size: 11px;
                font-family: Poppins;
                font-weight: 400;
                word-wrap: break-word;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseOe {
                padding-bottom: 7px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseOe,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseMc {
                display: none;
                width: 268px;
                position: relative;
                border-radius: 20px;
                background: linear-gradient(180deg, #40292B 0%, #322324 100%);
                outline: 1px solid rgba(255, 255, 255, 0.2);
                outline-offset: 0px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseMc .option-letter {
                min-width: 44px;
                min-height: 44px;
                max-width: 44px;
                max-height: 44px;
                color: white;
                font-size: 28px;
                font-family: Inter;
                font-weight: 600;
                word-wrap: break-word;
                background: #FF6971;
                border: 1px solid #FF6971;
                border-radius: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                text-transform: uppercase;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.supercharge-mode .popup-body .QuestionResponseMc .option-letter {
                background: #FDE047;
                border: 1px solid #FDE047;
                color: #713F12;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseMc .QuestionResponse {
                width: 203px;
                color: #ffffff;
                font-size: 14px;
                font-family: Inter;
                font-weight: 400;
                line-height: 17px;
                word-wrap: break-word;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .api-answer {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .api_data {
                display: none;
            }

            /* New styles for QuestionResponseOe */
            /* #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseOe {
                display: none;
                width: auto;
                height: auto;
                position: relative;
                max-width: 268px;
                border-radius: 12px;
                background: #29314F;
                padding: 8px;

            } */

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseOe {
                overflow-x: hidden;
                overflow-y: hidden;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseOe.active .QuestionResponse.allow-select {

                font-family: 'Inter';
                font-style: normal;
                font-weight: 400;
                font-size: 14px;
                line-height: 17px;
                color: #FFFFFF;
                padding: 6px 14px;
                min-height: 36px;
                display: flex;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.supercharge-mode .popup-body .QuestionResponseOe.active .QuestionResponse.allow-select {
                color: #0F172A;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseOe.active .QuestionResponse {
                color: #AEAEC3;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .QuestionResponseOe .QuestionResponse {
                color: rgb(0, 0, 0);
            }

            /* New styles for QuestionResponseUnintegrated */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseUnintegrated {
                display: none;
                left: 11px;
                margin-top: 15px;
                position: relative;
                max-width: 264px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseUnintegrated .QuestionResponse {
                width: 257px;
                top: 0px;
                position: relative;
                color: #AEAEC3;
                font-size: 13px;
                font-family: Poppins;
                font-weight: 400;
                line-height: 17px;
                word-wrap: break-word;
            }

            /* New styles for UpgradeText */
            /* #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .unPaidError, */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .UpgradeText {
                display: none;
                filter: blur(14px);
                width: 100%;
                max-width: 276px;
                height: 117.86px;
                left: 0;
                margin-top: 24px;
                margin-bottom: 58.18px;
                position: relative;
                color: #AEAEC3;
                font-size: 13px;
                font-family: Poppins;
                font-weight: 400;
                line-height: 17px;
                word-wrap: break-word;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .UpgradeText .section-title {
                display: block;
                visibility: visible;
                margin-bottom: 16px;
                left: -5px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .UpgradeText span {
                color: #AEAEC3;
                font-size: 13px;
                font-family: Poppins;
                font-weight: 400;
                line-height: 17px;
                word-wrap: break-word;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .UpgradeText span.underline {
                text-decoration: underline;
            }

            /* New styles for Explanation and Explanation-vision */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .Explanation,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .Explanation-vision {
                display: none;
                width: 268px;
                left: 0px;
                margin-top: 16px;
                position: relative;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .ExplanationText {
                position: relative;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .get-explanation,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .get-explanation-vision {
                z-index: 2;
                position: relative;
                color: #fff !important;
                font-size: 10px;
                font-family: 'Inter';
                font-weight: 600;
                word-wrap: break-word;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .loading-ctn .get-explanation {
                color: #9BABCB !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .get-explanation,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .get-explanation-vision {
                color: #69748A !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .get-explanation-vision {
                cursor: not-allowed;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .explanation-text {
                color: #AEAEC3;
                font-size: 12px;
                font-family: 'Inter';
                margin-top: 9px;


                max-height: 149px;
                overflow-y: auto;
                word-wrap: break-word;

                max-width: 248px;
                min-width: 248px;
                width: auto;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .explanation-text p {
                color: #AEAEC3;
                font-size: 12px;
                font-family: 'Inter';

                max-height: 100%;
                overflow-y: auto;
                word-wrap: break-word;

            }

            /* Styles for footer-ctn */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .footer-ctn {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .copy-icon {
                display: inline;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .check-icon {
                display: none;
            }

            /* Styles for error messages */

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .timeoutErrorAiFix {
                height: 137px;
                margin-bottom: 26px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .contextError,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .selectionSizeError,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .snapshotError,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .rateError,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .unsupportedQError,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .miscError,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .visionError,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .timeoutErrorAiFix,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .screenshotPermission {
                display: none;
                border-radius: 20px;
                background: #FFFFFF1A;
                padding: 16px;
                margin-top: 6px;
                border: 1px solid #FFFFFF1A;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .contextError {
                margin-bottom: 32px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .rateError {
                height: 186px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .ErrorText {
                height: 17px;
                left: 0px;
                margin-top: 12px;
                position: relative;
                text-align: center;
                color: white;
                font-size: 16px;
                font-family: Inter;
                font-weight: 600;
                line-height: 17px;
                word-wrap: break-word;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .ErrorSubtext {

                margin-top: 8px;
                position: relative;
                text-align: center;
                color: white;
                font-size: 12px;
                font-family: Inter;
                font-weight: 500;
                line-height: 17px;
                word-wrap: break-word;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .visionError .ErrorSubtext {
                height: 80px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .help-footer-text,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .ErrorSubtext {
                color: #475569;
            }

            /* Styles for rateError and unsupportedQError */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .rateError,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .unsupportedQError {
                display: none;
            }

            /* Styles for miscError */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .miscError {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .miscError .ErrorTitle {
                /* width: 266px; */
                /* left: 7px; */
                margin-top: 12px;
                position: relative;
                text-align: center;
                color: white;
                font-size: 16px;
                font-family: Inter;
                font-weight: 600;
                line-height: 17px;
                word-wrap: break-word;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .miscError .ErrorSubtext {
                /* width: 241px; */
                /* left: 18px; */
                margin-top: 8px;

                position: relative;
                text-align: center;
                color: white;
                font-size: 12px;
                font-family: Inter;
                font-weight: 500;
                line-height: 17px;
                word-wrap: break-word;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .miscError .ErrorSubtext:last-child {
                /* width: 266px; */
                height: 17px;
                /* left: 7px; */
                margin-top: -20px;
                font-weight: 400;
                text-decoration: underline;
                cursor: pointer;
            }

            /* Styles for standardError */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .standardError {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .timeoutError {
                padding-top: 35px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .standardError .ProblemIcon {
                width: 65.60px;
                height: 65.60px;
                left: 106px;
                margin-top: 26px;
                position: relative;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .standardError .HelpFooter {
                width: 278px;
                height: 57px;
                left: 1px;
                margin-top: 33px;
                position: relative;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .ijby88-Button {
                width: 100%;
                height: 49px;
                padding: 0;
                background: #FFFFFF;
                border-radius: 12px;
                justify-content: center;
                align-items: center;
                gap: 10px;
                display: inline-flex;
                cursor: pointer;
                transition: 200ms ease all;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .ijby88-Button:hover {
                background: #F1F5F9;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .ijby88-Button .ButtonText {
                color: #1E293B !important;
                font-size: 14px;
                font-family: Inter;
                font-weight: 600;
                word-wrap: break-word;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .ijby88-Button:disabled,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .ijby88-Button.disabled {
                background: #9CA3AF;
                cursor: not-allowed;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .ijby88-Button {
                background:  #050A16;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .ijby88-Button:hover {
                background:  #0F172A;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .ijby88-Button .ButtonText {
                color:  #FFFFFF !important;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .ijby88-Button:disabled,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .ijby88-Button.disabled {
                background:  #94A3B8;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .ijby88-Description {
                max-width: 104px;
                width: 100%;
                height: 31px;
                color: white;
                font-size: 12px;
                font-family: Inter;
                font-weight: 500;
                line-height: 17px;
                word-wrap: break-word;
                display: flex;
                align-items: center;
                justify-content: center;
                border: 1px solid #FFFFFF1A;
                border-radius: 100vw;
                margin: 0 auto;
                margin-top: 20px;
                gap: 12px;
                cursor: pointer;
                animation: background 0.3s ease;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .ijby88-Description:hover {
                background: #FFFFFF1A;
                border: 1px solid #FFFFFF1A;

            }
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .ijby88-Description{
                background: #fff;
                border: 1px solid #E2E8F0;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .ijby88-Description:hover{
                background:  #f1f5f9;
                border: 1px solid  #E2E8F0;
            }
            /* Styles for UpgradeFooter */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .UpgradeFooter {
                display: none;
                width: 276px;
                height: 76px;
                left: 0px;
                margin-top: -28px;
                position: relative;
                margin: -33px -3px -3px -3px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .unPaidError {
                display: none;
                width: 276px;
                height: 76px;
                left: 0px;
                margin-top: -28px;
                position: relative;
                margin: -33px -3px -3px -3px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .unPauseError {
                display: none;
                width: 276px;
                height: 76px;
                left: 0px;
                margin-top: -28px;
                position: relative;
                margin: -33px -3px -3px -3px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .UpgradeFooter .ijby88-Button {
                width: 276px;
                height: 52px;
                padding: 6.50px 74px;
                left: 0px;
                top: 21px;
                position: absolute;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .LoginFooter .ButtonText,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .unPauseError .ButtonText,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .unPaidError .ButtonText,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .UpgradeFooter .ButtonText {
                font-size: 14px;
                font-weight: 600;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .UpgradeFooter .ijby88-Description {
                font-size: 10px;
                font-weight: 400;
            }

            /* Styles for LoginFooter */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .LoginFooter {
                display: none;
                width: 276px;
                height: 76px;
                left: 0px;
                margin-top: -28px;
                position: relative;
                margin: -33px -3px -3px -3px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .unPauseError .ijby88-Button,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .unPaidError .ijby88-Button,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .LoginFooter .ijby88-Button {
                width: 276px;
                height: 52px;
                padding: 6.50px 10px;
                left: 0px;
                top: 21px;
                position: absolute;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .LoginFooter .ijby88-Description {
                font-weight: 300;
            }

            /* Styles for LimitFooter */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .LimitFooter {
                width: 276px;
                height: 52px;
                left: 0px;
                margin: 207px -3px -3px -3px;
                position: relative;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .LimitFooter .limit-chrome-img {
                max-width: 236px;
                width: 100%;
                height: auto;
                margin: 0 auto;
                position: absolute;
                /* top: 0; */
                top: -196px;
                left: 0;
                right: 0;
                bottom: 0;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .limit-text {
                color: #F1F5F9;
                text-align: center;
                font-family: Inter;
                font-size: 12px;
                font-style: normal;
                font-weight: 500;
                line-height: 120%;
                position: absolute;
                top: -118px;
                left: 0;
                right: 0;
                bottom: 0;
                margin: 0 auto;
                max-width: 246px;
                width: 100%;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .limit-text .highlight {
                font-weight: 500;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .terms-text {
                max-width: 276px;
                width: 100%;
                margin: 0 auto;
                font-family: 'Inter';
                font-style: normal;
                font-weight: 400;
                font-size: 10px;
                line-height: 150%;

                text-align: center;
                position: relative;
                z-index: 2;
                color: #CBD5E1;
                padding-top: 12px;


            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .terms-text a {
                text-decoration: underline;
                font-family: 'Inter';
                font-style: normal;
                font-weight: 400;
                font-size: 10px;
                line-height: 150%;

                text-align: center;

                color: #CBD5E1;
                cursor: pointer;
                z-index: 2;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .continue-btn {
                border: 1px solid #FFFFFF1A;
                background: #FFFFFF1A;
                border-radius: 12px;
                z-index: 2;
                position: absolute;
                top: -50px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .continue-btn {
                border: 1px solid #E2E8F0;
                background: transparent;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .LimitFooter .continue-btn:hover {
                background: rgba(255, 255, 255, 0.2);
                border: 1px solid rgba(255, 255, 255, 0.1);
                cursor: pointer;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .LimitFooter .continue-btn:hover {
                background: #F1F5F9;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .LimitFooter-btn-ctn .ijby88-Button.continue-btn .ButtonText {
                font-family: Inter;
                font-size: 14px;
                font-weight: 400;
                line-height: 21.78px;
                text-align: center;
                color: #FFFFFF !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .LimitFooter-btn-ctn .ijby88-Button.continue-btn .ButtonText {
                color: #000 !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .showLimitStars {
                position: absolute;
                left: 29px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .showLimitlighting1 {
                width: 71px;
                height: 137px;
                top: -138px;
                left: 200px;

                position: absolute;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .showLimitlighting2 {
                width: 33px;
                height: 64px;
                top: -160px;
                left: 4px;
                position: absolute;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .limit-text {
                color: black !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .terms-text,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .terms-text a {
                color: #475569 !important;
            }

            /* #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .continue-btn {
                border: 1px solid #C3C9D1;
                background: #E5EDF8CC;

            } */

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .continue-btn .ButtonText {
                color: black !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-ctn {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
            }

            /* Skeleton container */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-ctn .skeleton {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-ctn .refresh-container {
                margin-bottom: 10px;
                position: relative;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-ctn.active .skeleton {
                display: block;
                width: 100%;
                max-width: 300px;
                padding: 6px;
                padding-top: 13px;
                background: linear-gradient(180deg, #40292B 0%, #322324 100%);

                outline: 1px solid rgba(255, 255, 255, 0.2);
                outline-offset: 0px;
                border-radius: 20px;
                /* margin-top: 56px; */
                position: relative;
                padding-bottom: 7px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .skeleton-box {
                border-radius: 2px;
                margin-bottom: 6px;

                background: linear-gradient(to right, #FFFFFF1A, #FFFFFF33, #FFFFFF1A);
                background-size: 200% auto;
                animation: shift 1.5s linear infinite;
                height: 50px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .skeleton-box.skeleton-title {
                height: 15px;
                width: 62px;
                margin-bottom: 0px;
                border-radius: 16px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .skeleton-box.stack-skeleton {
                height: 15px;
                border-radius: 16px;
                width: 100%;
                margin-bottom: 10px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .skeleton-box.skeleton-answer {
                border-radius: 12px;
                height: 61px;
                width: 252px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .skeleton-box.skeleton-answer {
                height: 68px;
                width: 268px;
                margin-bottom: 0px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .loading-ctn.active .skeleton {
                padding: 9.5px 7px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .skeleton-line {
                height: 15px;
                width: 100%;
            }

            /* Skeleton animation effect */
            @keyframes skeleton-animation {
                0% {
                    background-color: #2a2a2a;
                }

                50% {
                    background-color: #333333;
                }

                100% {
                    background-color: #2a2a2a;
                }
            }

            /* Loading text */
            #loadingText {
                margin-top: 12px;
                color: #aaa;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .skeleton-title-container {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 0 10px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseMc .line {
                top: 0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe .line {
                top: 0px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe .line,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseMc .line,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .skeleton .line {
                position: absolute;
                width: calc(100% - 22px);
                opacity: 0.1;
                background: #FFF;
                height: 1px;
                left: 0;
                right: 0;
                margin: 0 auto;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .QuestionResponseOe.active .line

            /* , */
            /* #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe .line  */
                {
                display: none;
            }

            /* #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe.active .line {
                position: absolute;
                width: 100%;
                opacity: 0.1;
                background: #FFF;
                height: 1px;
                left: 0;
                right: 0;
                display: block;
                margin-top: 12px;
            } */

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe .loading-footer {
                display: flex;
                justify-content: space-between;
                align-items: center;
                position: relative;
                padding-top: 4px !important;
                padding: 0 10px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .skeleton .line {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .refresh-container {
                display: flex;
                align-items: center;
                gap: 4px;
                margin-bottom: 12px;
                cursor: pointer;
                color: #9BABCB;

                /* Extension/Semibold/10pt */
                font-family: Inter;
                font-size: 10px;
                font-style: normal;
                font-weight: 600;
                line-height: normal;

                transition: color 200ms ease;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-ctn .refresh-container {
                cursor: not-allowed;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .loading-ctn .explanation-container {
                padding: 9px 10px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-ctn .refresh-container:hover .refresh-icon {
                transform: rotate(0deg);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-ctn .refresh-container:hover {
                color: #9BABCB;
            }



            #SMloadingOverlay .SMloadingOverlay-ijby88 .refresh-container:hover {
                color: #ffffff;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .refresh-container:hover .refresh-icon {
                transform: rotate(360deg);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-footer {
                display: flex;
                justify-content: space-between;
                align-items: center;
                position: relative;
                padding-top: 2px !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-ctn .loading-footer {
                padding-top: 4px !important;
                padding: 0 10px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-like {
                display: flex;
                align-items: center;
                gap: 4px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .shareContainer {
                display: flex;
                align-items: center;
                cursor: pointer;
                color: #9BABCB !important;
                text-align: right;
                /* Extension/Semibold/10pt */
                font-family: Inter;
                font-size: 10px;
                font-style: normal;
                font-weight: 600;
                line-height: normal;
                transition: 200ms ease all;
                position: relative;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .loading-ctn .shareContainer {
                cursor: not-allowed;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .shareContainer:hover {
                color: #fff !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .skeleton .shareContainer:hover {
                color: #9BABCB !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-footer img {
                cursor: pointer;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-ctn .loading-footer img {
                cursor: not-allowed;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting {
                padding: 12px;
                border-radius: 12px;
                background: #29314F;
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin: 4px auto 0 auto;
                cursor: pointer;
                border: 1.5px solid #29314F;
                color: #9BABCB;
                max-width: 268px;
                width: 100%;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-ctn .supporting {
                cursor: not-allowed;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-2.active {
                padding: 12px;
                border-radius: 12px;
                background: #29314F;
                display: flex !important;
                align-items: center;
                justify-content: space-between;
                margin: 4px auto 0 auto;
                cursor: pointer;
                border: 1.5px solid #29314F;
                color: #ffffff;
                max-width: 268px;
                width: 100%;
                transition: 200ms ease all;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-2:hover {
                border: 1.5px solid #6272AB;
                color: #fff;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-ctn .Explanation-1 {
                cursor: not-allowed;
                margin-top: 16px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .loading-ctn .Explanation-1 {
                background: rgba(255, 255, 255, 0.7);
                backdrop-filter: blur(10px);
                border-radius: 12px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-ctn .explanation-container:hover {
                border: 1.5px solid #29314F;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-ctn .Explanation-1 * {
                cursor: not-allowed;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-ctn .Explanation-1 .loading-sources-section {
                display: flex;
                align-items: center;
                flex-direction: row;
                gap: 8px;
                justify-content: space-between;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .globe-ai-container {

                font-family: Inter;
                font-size: 10px;
                font-style: normal;
                font-weight: 600;
                line-height: normal;

                display: flex;
                align-items: center;
                gap: 12px;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .expend-loader {
                border-radius: 12px;
                background: #29314F;
                border: 1px solid #29314F;
                ;
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 12px;
                margin-top: 16px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .expend-loader .skeleton-line {
                width: 170px;
                height: 13px;
                border-radius: 2px;
                margin: 0;
                background: linear-gradient(to right, #383E59 0%, #5C638C 50%, #383E59 100%);
                background-size: 200% auto;
                animation: shift 1.5s linear infinite;

            }

            /* General loading container */
            /* General loading container camo */
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supporting {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .loading-footer {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .skeleton-title-container {
                display: none;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .skeleton {

                background: white;
                padding-bottom: 0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .skeleton-box {

                background: linear-gradient(to right, #CBD5E126, #CBD5E173, #CBD5E126);
                background-size: 200% auto;
                animation: shift 1.5s linear infinite;
            }

            @keyframes skeleton-animation-camo {
                0% {
                    background-color: #d3cfcf;
                }

                50% {
                    background-color: #cac8c8;
                }

                100% {
                    background-color: #d7d5d5;
                }
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .expend-loader {
                border: 1.5px solid #C3C9D1;
                background: white;
            }


            /* MCQ CSS */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe .QuestionResponseMcHeader,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseMcHeader {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 9px 16px 2px 16px;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseMcHeader .QuestionResponseMcTitle {
                color: #CBD5E1;

                font-family: Inter;
                font-size: 12px;
                font-style: normal;
                font-weight: 400;
                line-height: normal;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseMcHeader .refresh-container {
                margin: 0;
                position: relative;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseOe .QuestionResponseOe-inner {
                margin-bottom: 6px !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode.supercharge-mode .popup-body .QuestionResponseOe .QuestionResponseOe-inner {
                margin-bottom: 0px !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseOe .QuestionResponseOe-inner,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseContainer {
                display: flex;
                align-items: center;
                width: 252px;
                border-radius: 16px;
                border: 1px solid #C44C53;
                background: #C44C53;
                margin: 0 auto;
                padding: 6px;
                gap: 10px;
                line-height: 1.5;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.supercharge-mode .popup-body .QuestionResponseOe .QuestionResponseOe-inner,
            #SMloadingOverlay .SMloadingOverlay-ijby88.supercharge-mode .QuestionResponseContainer {
                border: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.supercharge-mode .popup-body .QuestionResponseOe .QuestionResponseOe-inner {
                padding: 0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseMc .loading-footer {
                padding: 2px 16px;
                /* border-top: 1px solid #3e4661; */
                margin-top: 6px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting.text-white {
                color: #fff;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-header {
                display: flex;
                align-items: center;
                justify-content: space-between;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .expand-more-icon {
                width: 18px;
                height: 18px;
            }

            /* MCQ CSS camo */
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .QuestionResponseMcHeader {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .QuestionResponseContainer {
                width: 268px;
                border: 1px solid  #E2E8F0
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .QuestionResponseMc .option-letter {
                color: #353C4A;
                background: #FFFFFF;
                border: 1px solid  #E2E8F0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supporting-2.active {
                display: none !important;
            }

            .SMloadingOverlay-ijby888.camo-mode .popup-body .explanation-text {
                color: #353C4A !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .unpause-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .lock-icon {
                position: absolute;
                top: -172px;
                left: 0;
                right: 0;
                bottom: 0;
                margin: 0 auto;
                width: 51px;
                height: 51px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .up-text {
                color: #F1F5F9;
                text-align: center;
                font-family: Inter;
                font-size: 12px;
                font-style: normal;
                font-weight: 500;
                line-height: 150%;
                position: absolute;
                top: -112px;
                left: 0;
                right: 0;
                bottom: 0;
                margin: 0 auto;
                max-width: 166px;
                width: 100%;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .up-text {
                color:  #475569;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .circle-img-container {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 192px;
                height: 32px;
                flex-shrink: 0;
                top: -48px;
                left: 0;
                right: 0;
                bottom: 0;
                position: absolute;
                margin: 0 auto;
                gap: 24px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .circle-container {
                display: flex;

                justify-content: center;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .circle-container img {
                width: 32px;
                height: 32px;
                border-radius: 50%;
                border: 1px solid #ffffff;
                margin-right: -10px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .circle-text {
                display: flex;
                flex-direction: column;
                color: #C3C9D1;
                font-family: Inter;
                font-size: 11px;
                font-style: normal;
                font-weight: 400;
                line-height: 112%;
                white-space: nowrap;
                gap: 4px;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .circle-text {
                color:  #475569;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .circle-text .text-big {
                color: #FFF;
                font-family: Inter;
                font-size: 14px;
                font-style: normal;
                font-weight: 700;
                line-height: 112%;
                /* 15.68px */
                display: inline;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .circle-text .text-big {
                color:  #1E293B;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .unPauseError,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .unPaidError,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .UpgradeFooter,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .LoginFooter {
                margin-top: 0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .UpgradeText {
                filter: blur(100px);
                margin-top: 24px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .circle-container img {
                border: 2px solid #ffff;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .error-img {
                /* margin: 64px auto 0 auto; */
                display: flex;
                justify-content: center;
                align-items: center;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .error-img img {
                max-width: 56px;
                width: 100%;
                height: 51px;
                margin-top: 4.5px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .miscError.active .error-img img {
                margin-top: 0px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .standardError {
                margin-top: 0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .help-footer-text {
                color: #FFF;
                text-align: center;

                /* Body/11, regular */
                font-family: Inter;
                font-size: 12px;
                font-style: normal;
                font-weight: 500;
                line-height: 150%;
                /* 16.5px */
                padding-bottom: 12px;
                padding-top: 32px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .help-footer-ask-again {
                color: #FFF;
                text-align: center;

                /* Body/11, regular */
                font-family: Inter;
                font-size: 11px;
                font-style: normal;
                font-weight: 400;
                line-height: 150%;
                /* 16.5px */
                padding-bottom: 14px;
                padding-top: 12px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .help-footer-ask-again:hover {
                text-decoration: underline;
                cursor: pointer;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .contextError,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .selectionSizeError,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .snapshotError,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .rateError,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .unsupportedQError,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .miscError,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .visionError {
                background: #fefeff;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .ErrorSubtext.errorTextHover {
                color: #EA2933;
                cursor: pointer;
                /* Extension/Semibold/10pt */
                font-family: Inter;
                font-size: 12px;
                font-style: normal;
                font-weight: 500;
                line-height: normal;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .ErrorSubtext.errorTextHover:hover {
                text-decoration: underline;
            }

            #SMloadingOverlay .hidden {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources{
                padding: 16px;
                position: absolute;
                top: 51px;
                left: 0;
                right: 0;
                z-index: 9;
                height: 100% ;

                background: #411818;
                max-height: 100%;
                border-radius: 28px;
                background: linear-gradient(360deg, #000000 0%, #2F1214 100%);
                padding-right: 5px;
                padding-top: 0;
                padding-bottom: 0;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .i3p9{
                height: 100%;
                overflow-y: auto;
                padding-right: 5px;
                scroll-behavior: smooth;
                padding-top: 16px;
                padding-bottom: 16px;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps {
                padding: 16px;
                position: absolute;
                top: 51px;
                left: 0;
                right: 0;
                z-index: 9;
                height: calc(100% - 51px);

                background: #411818;
                max-height: 100%;
                border-radius: 28px;
                background: linear-gradient(360deg, #000000 0%, #2F1214 100%);
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solveStepsInner {
                padding-right: 10px;
                width: calc(100% - 32px);
                margin: 16px auto;
                margin-right: 10px;
                position: absolute;
                top: 0px;
                left: 0;
                right: 0;
                z-index: 9;
                height: 100%;
                overflow-y: auto;
                /* background: #411818; */
                max-height: 100%;
                /* border-radius: 28px; */
                /* background: linear-gradient(360deg, #000000 0%, #2F1214 100%); */
                margin-top: 0;
                padding-top: 16px;
                margin-bottom: 0;
                padding-bottom: 16px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supporting-sources,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-steps {
                background: #FFFFFF;
                border: 1px solid  #E2E8F0;
            }

            /* Hide scrollbar for Chrome, Safari and Opera */
            /* #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources::-webkit-scrollbar, */
            /* #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps::-webkit-scrollbar {
                display: none;
            } */

            #SMloadingOverlay .SMloadingOverlay-ijby88 #leftArrow {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 #sources,
            #SMloadingOverlay .SMloadingOverlay-ijby88 #steps {
                display: none;
                color: #FFF;
                font-family: Inter;
                font-size: 16px;
                font-style: normal;
                font-weight: 600;
                line-height: 135%;
                /* 21.6px */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .sources-card {
                max-width: 268px;
                width: 100%;
                height: auto;
                border-radius: 20px;
                background: #FFFFFF1A;
                border: 1px solid #FFFFFF1A;
                padding: 16px;
                margin: 0 auto 8px auto;
                transition: background 0.2s ease;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .sources-card:hover {
                background: #FFFFFF40;

                border: 1px solid #FFFFFF1A
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .sources-card {
                background: #FFFFFFB2;
                border: 1px solid  #E2E8F0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .sources-card:hover {
                background:  #F1F5F9;

                border: 1px solid  #E2E8F0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .sources-para {
                color: #9BABCB;

                /* Body/14, regular */
                font-family: Inter;
                font-size: 12px;
                font-style: normal;
                font-weight: 500;
                line-height: 145%;
                /* 20.3px */
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: 4;
                overflow: hidden;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .sources-para {
                color: #3341557f !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .sources-title {
                color: #FFF;
                margin-bottom: 5px;
                /* Body/14, regular */
                font-family: Inter;
                font-size: 12px;
                font-style: normal;
                font-weight: 500;
                line-height: 145%;
                /* 20.3px */
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: 2;
                overflow: hidden;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .sources-footer {
                display: flex;
                justify-content: space-between;
                align-items: center;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .s-footer-brand {
                display: flex;
                align-items: center;
                gap: 6px;
                padding-top: 10px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .s-footer-brand img {
                border-radius: 2px;
                width: 18px;
                height: 18px;
                flex-shrink: 0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .s-footer-brand p {
                color: #EA2933;
                font-family: Inter;
                font-size: 12px;
                font-style: normal;
                font-weight: 600;
                line-height: normal;
                text-overflow: ellipsis;
                white-space: nowrap;
                overflow: hidden;
                max-width: 19ch;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .s-similar {
                color: #22C55E;
                text-align: right;
                font-family: Inter;
                font-size: 10px;
                font-style: normal;
                font-weight: 600;
                line-height: normal;
                padding-top: 10px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .leftArrow-icon {
                position: relative;
                z-index: 9;
                cursor: pointer;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .toolbx {
                border: 1.5px solid #C3C9D1;
                background: #EFF2F5;
                box-shadow: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .toolbx p {
                color: #353C4A;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .copyMassage {
                display: none !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .copyMassage p {
                color: rgb(155, 171, 203);
                font-family: Inter;
                font-size: 10px;
                font-style: normal;
                font-weight: 600;
                line-height: normal;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .copyMassage.active {
                display: flex !important;
                width: 65px;
                height: 27px;
                justify-content: center;
                align-items: center;
                background-color: #394267;
                border: 1.5px solid #394267;
                border-radius: 30px;
                color: #9BABCB;
                font-family: Inter;
                font-size: 10px;
                font-style: normal;
                font-weight: 600;
                line-height: normal;
                gap: 4px;
                margin: 0 auto;
                position: absolute;
                left: 0;
                right: 0;
                bottom: 8px;
                z-index: 2;
                animation: jumpFromBottom 0.2s ease-out;
            }

            @keyframes jumpFromBottom {
                0% {
                    transform: translateY(100%);
                    opacity: 0;
                }

                50% {
                    transform: translateY(-10px);
                }

                100% {
                    transform: translateY(0);
                    opacity: 1;
                }
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .copyMassage.active {
                border: 1.5px solid #C3C9D1;
                background-color: #EFF2F5;
                color: #69748A;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .loading-ctn.active .skeleton {
                /* border: 1.5px solid #C3C9D1; */
                background: white;
                padding: 0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .skeleton-loader {
                display: flex;
                flex-direction: column;
                gap: 8px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .skeleton-card {
                max-width: 268px;
                width: 100%;
                height: 172px;
                background: linear-gradient(90deg, #3D476D 0%, #3D476D 44%, rgba(61, 71, 109, 0.5) 100%);
                border-radius: 12px;
                position: relative;
                overflow: hidden;
                margin: 0 auto;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .skeleton-card::before {
                content: '';
                position: absolute;
                top: 0;
                left: -150%;
                width: 150%;
                height: 100%;
                background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.2) 50%, transparent 100%);
                animation: shimmer 1.5s infinite linear;
            }

            @keyframes shimmer {
                0% {
                    left: -150%;
                }

                100% {
                    left: 150%;
                }
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .copyable {
                cursor: pointer;
            }

            /* #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe .QuestionResponseMcHeader {
                padding: 6px 4px 16px 4px;
            } */

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .explanation-container {
                border: 1px solid rgb(226, 232, 240);
                background: transparent;
                background-color: transparent;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .explanation-container:hover {
                border: 1.5px solid #353C4A;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .Explanation {
                background: transparent;
                background-color: rgba(255, 255, 255, 0.7);
                backdrop-filter: blur(10px);
                border-radius: 12px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .QuestionResponseOe {
                border: 1px solid rgb(226, 232, 240);

                background: transparent;
                background-color: rgba(255, 255, 255, 0.7);
                backdrop-filter: blur(10px);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-body .QuestionResponseOe .QuestionResponse {
                color: #353C4A !important;
                border: none;
                padding: 4px 8px;
                background: transparent;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources::-webkit-scrollbar,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps::-webkit-scrollbar {
                height: 10px;
                width: 4px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources::-webkit-scrollbar-track,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps::-webkit-scrollbar-track {
                border-radius: 5px;
                background-color: #411818;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources::-webkit-scrollbar-track:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps::-webkit-scrollbar-track:hover {
                background-color: #411818;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources::-webkit-scrollbar-track:active,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps::-webkit-scrollbar-track:active {
                background-color: #411818;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources::-webkit-scrollbar-thumb,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps::-webkit-scrollbar-thumb {
                border-radius: 49px;
                background-color: #3b4b7a;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources::-webkit-scrollbar-thumb:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps::-webkit-scrollbar-thumb:hover {
                background-color: #3b4b7a;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources::-webkit-scrollbar-thumb:active,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps::-webkit-scrollbar-thumb:active {
                background-color: #3b4b7a;
            }



            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-inner,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text {
                overflow-y: auto;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-inner::-webkit-scrollbar,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text::-webkit-scrollbar {
                height: 10px;
                width: 4px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-inner::-webkit-scrollbar-track,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text::-webkit-scrollbar-track {
                border-radius: 5px;
                background-color: transparent;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-inner::-webkit-scrollbar-track:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text::-webkit-scrollbar-track:hover {
                background-color: transparent;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-inner::-webkit-scrollbar-track:active,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text::-webkit-scrollbar-track:active {
                background-color: transparent;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-inner::-webkit-scrollbar-thumb,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text::-webkit-scrollbar-thumb {
                border-radius: 49px;
                background-color: rgba(255, 255, 255, 0.1);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-inner::-webkit-scrollbar-thumb:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text::-webkit-scrollbar-thumb:hover {
                background-color: rgba(255, 255, 255, 0.1);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-inner::-webkit-scrollbar-thumb:active,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text::-webkit-scrollbar-thumb:active {
                background-color: rgba(255, 255, 255, 0.1);
            }





            /*
            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseOe .QuestionResponse::-webkit-scrollbar,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe::-webkit-scrollbar {
                height: 10px !important;
                width: 4px !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseOe .QuestionResponse::-webkit-scrollbar-track,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe::-webkit-scrollbar-track {
                border-radius: 5px;
                background-color: transparent !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseOe .QuestionResponse::-webkit-scrollbar-track:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe::-webkit-scrollbar-track:hover {
                background-color: transparent !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseOe .QuestionResponse::-webkit-scrollbar-track:active,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe::-webkit-scrollbar-track:active {
                background-color: transparent !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseOe .QuestionResponse::-webkit-scrollbar-thumb,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe::-webkit-scrollbar-thumb {
                border-radius: 49px;
                background-color: rgba(255, 255, 255, 0.1) !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseOe .QuestionResponse::-webkit-scrollbar-thumb:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe::-webkit-scrollbar-thumb:hover {
                background-color: rgba(255, 255, 255, 0.1) !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-body .QuestionResponseOe .QuestionResponse::-webkit-scrollbar-thumb:active,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe::-webkit-scrollbar-thumb:active {
                background-color: rgba(255, 255, 255, 0.1) !important;
            } */




            #SMloadingOverlay .markdown-content {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
                line-height: 1.6;
                color: #333;
            }

            #SMloadingOverlay.markdown-content p {
                margin-bottom: 1em;
            }

            #SMloadingOverlay .markdown-content h1,
            #SMloadingOverlay .markdown-content h2,
            #SMloadingOverlay .markdown-content h3,
            #SMloadingOverlay .markdown-content h4,
            #SMloadingOverlay .markdown-content h5,
            #SMloadingOverlay .markdown-content h6 {
                margin-top: 1.5em;
                margin-bottom: 0.5em;
                font-weight: 600;
            }

            #SMloadingOverlay .markdown-content h1 {
                font-size: 2em;
            }

            #SMloadingOverlay .markdown-content h2 {
                font-size: 1.5em;
            }

            #SMloadingOverlay .markdown-content h3 {
                font-size: 1.3em;
            }

            #SMloadingOverlay .markdown-content h4 {
                font-size: 1.2em;
            }

            #SMloadingOverlay .markdown-content h5 {
                font-size: 1.1em;
            }

            #SMloadingOverlay .markdown-content h6 {
                font-size: 1em;
            }

            #SMloadingOverlay .markdown-content strong {
                font-weight: 800;
            }

            #SMloadingOverlay .markdown-content ul,
            #SMloadingOverlay .markdown-content ol {
                margin-bottom: 1em;
                padding-left: 2em;
            }

            #SMloadingOverlay .markdown-content li {
                margin-bottom: 0.5em;
            }

            #SMloadingOverlay .markdown-content a {
                color: #0366d6;
                text-decoration: none;
            }

            #SMloadingOverlay .markdown-content a:hover {
                text-decoration: underline;
            }

            #SMloadingOverlay .markdown-content code {
                background-color: #f6f8fa;
                padding: 0.2em 0.4em;
                border-radius: 3px;
                font-family: SFMono-Regular, Consolas, 'Liberation Mono', Menlo, monospace;
                font-size: 85%;
            }

            #SMloadingOverlay .markdown-content pre {
                background-color: #f6f8fa;
                padding: 1em;
                border-radius: 3px;
                overflow-x: auto;
            }

            #SMloadingOverlay .markdown-content blockquote {
                border-left: 4px solid #dfe2e5;
                padding-left: 1em;
                color: #6a737d;
                margin-bottom: 1em;
            }

            #SMloadingOverlay .markdown-content ol {
                counter-reset: item;
                list-style-type: none;
                padding-left: 0;
            }

            #SMloadingOverlay .markdown-content ol>li {
                display: table;
                counter-increment: item;
                margin-bottom: 0.6em;

                color: rgb(174, 174, 195);
                font-size: 12px;
                font-family: Inter;
            }

            #SMloadingOverlay .markdown-content ol>li>p {
                max-height: none !important;
            }

            #SMloadingOverlay .markdown-content ol>li:before {
                content: counters(item, ".") ". ";
                display: table-cell;
                padding-right: 0.6em;
            }

            /* Supercharged mode */
            #SMloadingOverlay .SMloadingOverlay-ijby88.supercharge-mode .supercharge-mode-main {
                background-color: #FDE047;
                border-radius: 16px;
                width: 252px;
                margin: 0 auto;
                padding: 0;
                box-shadow: 0px 12px 28px 0px #FDE04729;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.supercharge-mode .QuestionResponseContainer {
                width: 100%;
                background: #FEFCE8;
                border: 1px solid #FEFCE8;
                /* border-color: #FDE047; */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.supercharge-mode .popup-body .QuestionResponseOe .supercharge-mode-inner {
                    width: 100%;
                background: #FEFCE8;
                border: none;
                border-radius: 16px;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88.supercharge-mode .popup-body .QuestionResponseOe .QuestionResponse {
                width: 98%;
                    margin: 10px 0;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88.supercharge-mode.camo-mode .popup-body .QuestionResponseOe .QuestionResponse {
                width: 100%;
                    margin:0;
            }



            #SMloadingOverlay .SMloadingOverlay-ijby88.supercharge-mode .QuestionResponseOe.active .supercharge-mode-main {
                display: flex;
                flex-direction: column;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-mode-div {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 4px;
                padding: 0 12px !important;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supercharge-mode-div {
                padding-top: 2px !important;
                padding-bottom: 2px !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-left {
                display: flex;
                align-items: center;
                justify-content: start;
                gap: 4px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-text {
                font-family: 'Inter';
                font-size: 10px;
                font-weight: 500;
                line-height: 17.82px;
                letter-spacing: 0.005em;
                text-align: left;
                color: #CA8A04;
                padding: 2px 0 !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .popup-container .supercharge-text {
                color: #69748A !important;
            }

            /*  Supercharged mode*/

            /* Supercharged mode  camo-mode*/
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode.supercharge-mode .supercharge-mode-main {
                padding: 0px;
                /* width: 268px; */
                box-shadow: none;
                background: #FFFFFFB2;
                border: 1px solid  #E2E8F0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode.supercharge-mode .QuestionResponseContainer {
                width: calc(100% + 2px);
                background: #ffffff;
                border: 1px solid #E2E8F0;
                border-radius: 16px;
                border-bottom: none;
                margin-left: -1px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode.supercharge-mode .popup-body .QuestionResponseOe .supercharge-mode-inner{
                width: calc(100% + 2px);
                background: #ffffff;
                border: 1px solid #E2E8F0;
                border-radius: 16px;
                border-bottom: none;
                margin-left: -1px;
                padding-right: 6px;
            }

            /* #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode.supercharge-mode .popup-body .QuestionResponseOe .QuestionResponse {
                width: calc(100% + 2px);
                background: #ffffff;
                border: 1px solid  #E2E8F0;
                border-radius: 16px;
                border-bottom: none;
                margin-left: -1px;
            } */

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode.supercharge-mode .popup-body .QuestionResponseOe {
                background: #FFFFFFB2;
                width: 100%;
                padding: 6px;
                border: 1px solid  #E2E8F0;
                border-radius: 20px;

            }

            /* Supercharged mode camo-mode*/

            /* New loading animation*/

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-ctn-new {
                width: 263.5px;
                height: 320px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 12px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-ctn-inner {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                height: 350px;
                width: 100%;
                /* Add this */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .step-item {
                display: flex;
                align-items: center;
                gap: 6px;
                opacity: 0;
                animation: fadeIn 0s ease-in forwards;
                padding: 8px 0;
                width: 100%;
                /* Add this */
                justify-content: center;
                /* Add this */
                margin: 0 auto;
                /* Add this to center the container */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-steps {
                height: 150px;
                width: 100%;
                margin-top: 15px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .step-item span {
                color: white;
                font-size: 13px;
                animation: slideInFromLeft 0.5s ease-in forwards;
            }

            @keyframes slideInFromLeft {
                0% {
                    clip-path: inset(0 100% 0 0);
                    opacity: 0;
                }

                100% {
                    clip-path: inset(0 0 0 0);
                    opacity: 1;
                }
            }

            @keyframes stroke {
                100% {
                    stroke-dashoffset: 0
                }
            }

            @keyframes scale {

                0%,
                100% {
                    transform: none
                }

                50% {
                    transform: scale3d(1.1, 1.1, 1)
                }
            }

            @keyframes fill {
                100% {
                    box-shadow: inset 0px 0px 0px 30px #5B638C
                }
            }

            .lottie-container {
                margin-bottom: 20px;
                display: flex;
                justify-content: center;
                width: 150px;
                height: 150px;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .loader-container {
                display: flex;
                justify-content: center;
                align-items: center;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loader {
                width: 22px !important;
                height: 22px;
                border: 2px solid #5B638C;
                border-top: 2px solid #ffffff;
                border-radius: 50%;
                position: relative;
                opacity: 0;
                animation: spin 0.7s linear infinite, fadeIn 0.5s ease-out forwards;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .step-item .loader {
                width: 18px !important;
                height: 18px;
                border: 1px solid #5B638C;
                border-top: 1px solid #ffffff;
                border-radius: 50%;
                position: relative;
                opacity: 0;
                animation: spin 0.7s linear infinite, fadeIn 0.5s ease-out forwards;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .step-item .loader{
            border: 1px solid #bdbfc3;
                border-top: 1px solid #ffffff;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .checkmark-container {
                display: none;
                width: 18px;
                height: 18px;
                border: 2px solid #e21a23;
                background: #e21a23;
                border-radius: 50%;
                position: relative;
                animation: scaleIn 0.3s ease-out;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .checkmark-container{
            border: 2px solid #E2E8F0;
                background: #ffffff;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .checkmark {
                width: 7px;
                height: 4px;
                border-left: 1.5px solid #ffffff;
                border-bottom: 1.5px solid #ffffff;
                transform: rotate(-45deg);
                position: absolute;
                    left: 4px;
                top: 5px;
                opacity: 0;
                animation: fadeIn 0.3s ease-out 0.2s forwards;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .checkmark{
            border-left: 1.5px solid #0F172A;
                border-bottom: 1.5px solid #0F172A;
            }

            @keyframes spin {
                0% {
                    transform: rotate(0deg);
                }

                100% {
                    transform: rotate(360deg);
                }
            }

            @keyframes fadeIn {
                from {
                    opacity: 0;
                }

                to {
                    opacity: 1;
                }
            }

            @keyframes scaleIn {
                from {
                    transform: scale(0.9);
                    opacity: 0;
                }

                to {
                    transform: scale(1);
                    opacity: 1;
                }
            }

            .do-icon {
                width: 100px;
                height: 146px;
                margin: auto;
                margin-top: -42px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .hide {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .show {
                display: block;
            }

            /* Base tooltip styles */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-tooltip {
                position: absolute;
                background:  #411818;
                color: #FFFFFF;
                padding: 8px;
                border-radius: 8px;
                font-size: 14px;
                font-family: 'Inter';
                white-space: nowrap;
                z-index: 1000;
                opacity: 0;
                visibility: hidden;
                border: 1px solid #FFFFFF1A;
                transition: opacity 0.2s 0.5s, visibility 0s 0.5s;
                box-shadow: 0px 1px 1px 0px #000000CC, 0px 4px 8px 0px #00000040;


            }

            /* Position the tooltip above the element */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-tooltip.top {
                bottom: calc(100% + 8px);
                left: 50%;
                transform: translateX(-50%);
            }

            /* Add a small arrow */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-tooltip.top:after {
                content: '';
                position: absolute;
                top: 100%;
                left: 50%;
                transform: translateX(-50%);
                border-width: 5px;
                border-style: solid;
                border-color: #383E59 transparent transparent transparent;
            }

            /* Show tooltip on hover */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .tooltip-trigger:hover .ct-tooltip {
                opacity: 1;
                visibility: visible;
                /* Keep delay only for showing, remove it for hiding */
                transition: opacity 0.2s 0.6s, visibility 0s 0.6s;
            }

            /* Camo mode styles */
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .ct-tooltip {
                background: #ffffff;
                color: #1E293B;
                box-shadow: 0px 2px 4px -2px #1018280F, 0px 4px 8px -2px #1018281A;

                border: 1px solid #E2E8F0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .ct-tooltip.top:after {
                border-color: #efeff3 transparent transparent transparent;
            }

            /* Update the hover state to maintain delay */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .tooltip-trigger:not(:hover) .ct-tooltip {
                opacity: 0;
                visibility: hidden;
                /* Remove delay when hiding */
                transition: opacity 0.2s, visibility 0s 0.2s;
            }

            /* Update the tooltip position class from 'top' to 'bottom' */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-tooltip.bottom {
                top: calc(100% + 8px);
                /* Changed from bottom to top */
                left: 50%;
                transform: translateX(-50%);
                left: calc(100% + -32px);
            }

            /* Update the arrow to point upward instead of downward */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-tooltip.bottom:after {
                content: '';
                position: absolute;
                bottom: 100%;
                /* Changed from top to bottom */
                left: 76%;
                transform: translateX(-50%);
                border-width: 5px;
                border-style: solid;
                border-color: transparent transparent #411818 transparent;
                /* Reversed colors */
            }

            /* Update camo mode arrow color */
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .ct-tooltip.bottom:after {
                border-color: transparent transparent #efeff3 transparent;
                /* Reversed colors */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-tooltip.tooltip-chat {
                transform: translateX(0);
                /* Remove default center alignment */
                left: -5px;
                /* Adjust this value to shift the body right */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ct-tooltip.tooltip-chat:after {
                transform: translateX(0);
                /* Remove default center alignment */
            }


            /* Main styles */
            :host {
                all: initial;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .ai-chat-icon {
                background-image: url('${chrome.runtime.getURL("/i8m7/dragbar-chat.svg")}');
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88:not(.camo-mode) .ai-chat-icon:hover {
                background-image: url('${chrome.runtime.getURL("/i8m7/dragbar-chat-hover.svg")}');
                cursor: pointer;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .ai-chat-icon {
                background-image: url('${chrome.runtime.getURL("/i8m7/dragbar-chat-camo.svg")}');
                cursor: pointer;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .ai-chat-icon:hover {
                background-image: url('${chrome.runtime.getURL("/i8m7/dragbar-chat-hover-camo.svg")}');
                cursor: pointer;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .screenshot-icon {
                max-width: 24px;
                width: 100%;
                height: 24px;
                border: 1px solid #E2E8F0;
                background-color: #F1F5F9;
                border-radius: 6px;
                background-image: url('${chrome.runtime.getURL("/i8m7/dragbar-screenshot.svg")}');
                background-size: 16px;
                background-position: center;
                box-shadow: 4px 8px 12px 0px #41181833;
                padding: 4px;


            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-header .close-explenation .close-icon {
                background-image: url('${chrome.runtime.getURL("/i8m7/close-icon.svg")}');
                background-size: 16px;
                background-position: center;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .refresh-container .refresh-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .shareContainer .share-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-like .dislike-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .shareContainer .copy-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-like .like-icon {

                max-width: 22px;
                width: 100%;
                height: 22px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 5px;
                padding: 4px;
                background-color: transparent;
                cursor: pointer;
                position: relative;
                animation: 200ms ease all !important;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .refresh-container .refresh-icon:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .refresh-container .refresh-icon.selected,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .shareContainer .share-icon:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .shareContainer .share-icon.selected,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .copy-icon:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .copy-icon.selected,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-like .dislike-icon:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-like .dislike-icon.selected,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-like .like-icon:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-like .like-icon.selected {
                background: rgba(0, 0, 0, 0.2);
                cursor: pointer;
                animation: like-animation 0.5s ease-in-out;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-close-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-close-icon-2 {

                cursor: pointer;

                width: 16px;
                height: 16px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 5px;
                padding: 4px;
                animation: background-color 0.2s ease-in-out forwards;
                position: relative;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-close-icon:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-close-icon-2:hover {
                background-color: #FACC15;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supercharge-close-icon:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supercharge-close-icon-2:hover {
                background-color: #F1F5F9;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-icon-2 {
                width: 17px;
                aspect-ratio: auto 17 / 17;
                height: 17px;
                background-size: contain;
                background-repeat: no-repeat;
                background-image: url('${chrome.runtime.getURL("/i8m7/thunderbolt.svg")}');
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supercharge-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supercharge-icon-2 {
                background-image: url('${chrome.runtime.getURL("/i8m7/thunderbolt-camo.svg")}');
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text .step-card {
                padding: 16px 0;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                margin-bottom: 12px;
                counter-increment: step-counter;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .explanation-text .step-card {
                border-bottom: 1px solid rgba(0, 0, 0, 0.1);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text .step-card:last-child {
                border-bottom: none;
                margin-bottom: 0;
                padding-bottom: 0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text .step-card .step-title {
                font-weight: 600;
                font-size: 1.1em;
                color: #ffffff;
                margin-bottom: 12px;
                display: flex;
                align-items: center;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .explanation-text .step-card .step-title {
                color: #29314F;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text .step-card .step-title::before {
                content: counter(step-counter);
                display: inline-flex;
                align-items: center;
                justify-content: center;
                min-width: 24px;
                height: 24px;
                background: #6272AB;
                border-radius: 12px;
                margin-right: 12px;
                font-size: 0.9em;
                color: #ffffff;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .explanation-text .step-card .step-title::before {
                background: #29314F;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text .step-card .step-explanation {
                color: rgba(255, 255, 255, 0.9);
                line-height: 1.5;
                margin-bottom: 12px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .explanation-text .step-card .step-explanation {
                color: rgba(41, 49, 79, 0.9);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text .step-card .step-output {
                background-color: rgba(255, 255, 255, 0.1);
                padding: 12px;
                border-radius: 6px;
                font-family: monospace;
                color: #e6e6e6;
                white-space: pre-wrap;
                overflow: scroll;
                scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text .step-card .step-output::-webkit-scrollbar {
                width: 8px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text .step-card .step-output::-webkit-scrollbar-track {
                background: transparent;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text .step-card .step-output::-webkit-scrollbar-thumb {
                background-color: rgba(255, 255, 255, 0.3);
                border-radius: 10px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text .step-card .step-output::-webkit-scrollbar-thumb:hover {
                background-color: rgba(255, 255, 255, 0.5);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .explanation-text .step-card .step-output {
                background-color: rgba(41, 49, 79, 0.05);
                color: #29314F;
                scrollbar-color: rgba(41, 49, 79, 0.3) transparent;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .explanation-text .step-card .step-output::-webkit-scrollbar-thumb {
                background-color: rgba(41, 49, 79, 0.3);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .explanation-text .step-card .step-output::-webkit-scrollbar-thumb:hover {
                background-color: rgba(41, 49, 79, 0.5);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text {
                counter-reset: step-counter;
                display: none;
            }

            .katex .newline {
                padding: 6px;
            }

            .katex-error {
                color: #e6e6e6 !important;
            }

            /* Solution card styling */

            #SMloadingOverlay .SMloadingOverlay-ijby88 .explanation-text .step-card .step-title.solution-title::before {
                content: "✓";
                background: #4CAF50;
                font-weight: bold;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .explanation-text .step-card .step-title.solution-title::before {
                background: #4CAF50;
                color: white;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .footer-with-steps {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .footer-with-steps.active .footer-with-steps-inner {
                display: flex;
                flex-direction: row;
                align-items: center;
                gap: 8px;
                padding-top: 16px;
                justify-content: space-between;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .sources-section,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .chat-section {
                position: relative;
                display: flex;
                align-items: center;
                gap: 4px;
                cursor: pointer;
                padding: 8px 10px;
                border-radius: 100px;
                outline: 1px solid #483939;
                outline-offset: 0px;
                overflow: hidden;
                z-index: 1; /* Add this */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .sources-section::before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .chat-section::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: linear-gradient(180deg, #553032 0%, #342323 100%);
                z-index: -1;
                transition: opacity 0.2s ease;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .sources-section:hover::before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .chat-section:hover::before {
                opacity: 0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .sources-section::after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .chat-section::after {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: linear-gradient(180deg, #7A4548 0%, #644444 100%);
                z-index: -1;
                opacity: 0;
                transition: opacity 0.2s ease;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .sources-section:hover::after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .chat-section:hover::after {
                opacity: 1;
            }

            /* Add this to ensure content stays above the background */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .sources-section > *,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .chat-section > * {
                position: relative;
                z-index: 2;
            }

            /* Override pseudo-elements for camo mode */
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .sources-section::before,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .sources-section::after,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .chat-section::before,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .chat-section::after {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .footer-with-no-steps .action-button,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .sources-section,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .chat-section {
                background: #FFFFFFB2;
                outline: 1px solid  #E2E8F0;
                outline-offset: 0px;
                transition: background-color 0.2s ease;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .check-mark,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .check-mark-camo-mode,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .help-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .help-icon-camo-mode,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .chat-section .chat-icon-camo-mode,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .chat-section .chat-icon {
                display: block;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .check-mark,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .check-mark-camo-mode,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .help-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .help-icon-camo-mode,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .chat-section .chat-icon,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .chat-section .chat-icon-camo-mode {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .footer-with-no-steps .action-button:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .sources-section:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .chat-section:hover {
                background: #F1F5F9;


            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .sources-icons {
                display: flex;
                align-items: center;
                margin-left: 12px;
                /* Offset for overlapping */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .sources-icons img {
                width: 18px;
                height: 18px;
                border-radius: 50%;
                margin-left: -12px;
                /* Creates overlap effect */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .chat-section img {
                width: 16px;
                height: 16px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-sources-section .sources-section {
                padding: 0;
                border: none;
                height: 34px;
                border-radius: 16px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-sources-section .sources-section .skeleton-box.stack-skeleton {
                width: 111px;
                height: 34px;
                margin: 0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .loading-sources-section span,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .footer-with-steps span {
                font-family: 'Inter', sans-serif;
                font-size: 12px;
                color: #ffff;
                font-weight: 400;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .footer-with-no-steps {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .footer-with-no-steps.active .footer-with-steps-inner {
                display: flex;
                flex-direction: column;
                gap: 8px;
                padding-top: 16px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .footer-with-no-steps .actions-row {
                display: flex;
                gap: 8px;
                width: 100%;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .footer-with-no-steps .action-button {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                cursor: pointer;
                padding: 8px 16px;
                border-radius: 100px;
                background-color: #55303200;
                transition: background-color 0.2s ease;
                outline: 1px solid #483939;
                outline-offset: 0px;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .footer-with-no-steps .action-button:hover {
                background-color: #FFFFFF1A;
            }
            /* #SMloadingOverlay .SMloadingOverlay-ijby88 .footer-with-no-steps .action-button:hover {
                background-color: #374151;
            } */

            #SMloadingOverlay .SMloadingOverlay-ijby88 .footer-with-no-steps .action-button span {
                font-family: 'Inter', sans-serif;
                font-size: 11px;
                color: #ffffff;
                font-weight: 400;
                white-space: nowrap;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-preview-large {
                display: none;
                padding-top: 16px;
                position: relative;
                margin-bottom: 20px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-preview-large.active {
                display: block;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .source-preview-card {
                background: linear-gradient(180deg, #553032 0%, #342323 100%);
                border: 1px solid #FFFFFF1A;
                border-radius: 20px;
                padding: 16px;
                margin-bottom: -8px;
                position: relative;
                transition: transform 0.2s ease;
                z-index: 3;
                cursor: pointer;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .source-footer {
                display: flex;
                align-items: center;
                gap: 8px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .source-favicon {
                filter: grayscale(100%);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .s-footer-brand img {
                filter: grayscale(100%);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .source-favicon {
                width: 18px;
                height: 18px;
                border-radius: 2px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .source-title {
                font-family: 'Inter', sans-serif;
                font-size: 12px;
                font-weight: 600;
                color: #EA2933;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .source-similarity {
                margin-left: auto;
                font-family: 'Inter', sans-serif;
                font-size: 10px;
                color: #22C55E;
                font-weight: 600;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .source-content {
                font-family: 'Inter', sans-serif;
                font-size: 12px;
                line-height: 1.5;
                margin-bottom: 10px;
                color: #ffffff;
                display: -webkit-box;
                -webkit-line-clamp: 1;
                -webkit-box-orient: vertical;
                overflow: hidden;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large {
                display: none;
                padding-top: 16px;
                position: relative;
            }
                

            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large .solve-steps-preview-large-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large .solve-steps-preview-large-inner-two {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large.active .solve-steps-preview-large-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large.active .solve-steps-preview-large-inner-two {
                display: block;
                animation: background 0.2s ease;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-click .supporting-sources-preview-large-inner-one {
                bottom: -8px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-click .supporting-sources-preview-large-inner-two {
                bottom: -16px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-click .supporting-sources-preview-large-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large .solve-steps-preview-large-inner-one {
                background: linear-gradient(180deg, #553032 0%, #342323 100%);
                width: 258px;
                height: 74px;
                border-radius: 20px;
                border: 1px solid #FFFFFF1A;
                position: absolute;
                margin: 0 auto;
                left: 0;
                right: 0;
                margin-top: 1px;
                z-index: 1;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large .solve-steps-preview-large-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large .solve-steps-preview-large-inner-two {
                height: 84px !important;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-click .supporting-sources-preview-large-inner-two,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large .solve-steps-preview-large-inner-two {
                background: linear-gradient(180deg, #553032 0%, #342323 100%);

                width: 248px;
                height: 74px;
                border-radius: 20px;
                border: 1px solid #FFFFFF1A;
                position: absolute;
                margin: 0 auto;
                left: 0;
                right: 0;
                margin-top: 7px;
                /* z-index: 2; */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .source-preview-card,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supporting-sources-click .supporting-sources-preview-large-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supporting-sources-click .supporting-sources-preview-large-inner-two,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-steps-preview-large .solve-steps-preview-large-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-steps-preview-large .solve-steps-preview-large-inner-two {
                background:  #FFFFFF;
                border: 1px solid  #E2E8F0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large.active {
                display: block;
            }



            /* Solve step card hovers */


            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-step-card {
                background: #FFFFFF1A;
                border: 1px solid #FFFFFF1A;
                border-radius: 20px;
                padding: 8px;
                position: relative;
                transition: 0.2s ease all;
                z-index: 3;
                cursor: pointer;
                margin: 0 auto 8px auto;
                padding-bottom: 0;
                position: relative;
                overflow: hidden;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large .solve-step-card {
                background: linear-gradient(180deg, #553032 0%, #342323 100%);
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large .solve-step-card{
                min-height: 80px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large .solve-step-card:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .source-preview-card:hover {
                background: linear-gradient(180deg, #7A4548 0%, #644444 100%);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-step-card,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .source-preview-card {
                background: #FFFFFF;
                border: 1px solid  #E2E8F0;
            }





            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-step-card {
                position: relative;
                border: 1px solid #FFFFFF1A;
                border-radius: 20px;
                padding: 8px;
                transition: 0.2s ease all;
                z-index: 3;
                cursor: pointer;
                margin: 0 auto 8px auto;
                padding-bottom: 0;
                overflow: hidden;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-step-card,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .source-preview-card {
                background: #FFFFFF;
                border: 1px solid  #E2E8F0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large .solve-step-card::before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .source-preview-card::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: linear-gradient(180deg, #553032 0%, #342323 100%);
                z-index: -1;
                transition: opacity 0.2s ease;
                border-radius: 20px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large .solve-step-card::after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .source-preview-card::after {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: linear-gradient(180deg, #7A4548 0%, #644444 100%);
                z-index: -1;
                opacity: 0;
                transition: opacity 0.2s ease;
                border-radius: 20px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large .solve-step-card:hover::before,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .source-preview-card:hover::before {
                opacity: 0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large .solve-step-card:hover::after,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .source-preview-card:hover::after {
                opacity: 1;
            }

            /* Ensure content stays above the background */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-step-card > *,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .source-preview-card > * {
                position: relative;
                z-index: 2;
            }

            /*SUb cards */

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-click .supporting-sources-preview-large-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large .solve-steps-preview-large-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-click .supporting-sources-preview-large-inner-two,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large .solve-steps-preview-large-inner-two {
                background: #342323 !important;
                transition: 0.2s ease all;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supporting-sources-click .supporting-sources-preview-large-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-steps-preview-large .solve-steps-preview-large-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supporting-sources-click .supporting-sources-preview-large-inner-two,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-steps-preview-large .solve-steps-preview-large-inner-two {
                background: #FFFFFF !important;
                transition: 0.2s ease all;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-click.active:hover .supporting-sources-preview-large-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-click.active:hover .supporting-sources-preview-large-inner-two,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large.active:hover .solve-steps-preview-large-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large.active:hover .solve-steps-preview-large-inner-two {
                background: #644444 !important;
                transform: translateY(2px);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supporting-sources-click.active:hover .supporting-sources-preview-large-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supporting-sources-click.active:hover .supporting-sources-preview-large-inner-two,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-steps-preview-large.active:hover .solve-steps-preview-large-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-steps-preview-large.active:hover .solve-steps-preview-large-inner-two {
                background: #F1F5F9 !important;
            }




        /* new hover effects */
        #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-click.active:hover .supporting-sources-preview-large-inner-one,
        #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-click.active:hover .supporting-sources-preview-large-inner-two,
        #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large.active:hover .solve-steps-preview-large-inner-one,
        #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large.active:hover .solve-steps-preview-large-inner-two {
            background: #644444 !important;
            transform: translateY(2px);
        }

        /* Modified selectors to trigger the pseudo-element opacity changes when parent is hovered */
        /* For solve-step-card */
        #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large.active:hover .solve-step-card::before {
            opacity: 0;
        }

        #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large.active:hover .solve-step-card::after {
            opacity: 1;
        }

        /* For source-preview-card */
        #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-click.active:hover .source-preview-card::before {
            opacity: 0;
        }

        #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-click.active:hover .source-preview-card::after {
            opacity: 1;
        }
            





            /* Camo mode overrides */
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-step-card::before,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-step-card::after,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .source-preview-card::before,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .source-preview-card::after {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-step-card,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .source-preview-card {
                background: #FFFFFF;
                border: 1px solid #E2E8F0;
                transition: background-color 0.2s ease;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-steps-preview-large .solve-step-card:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .source-preview-card:hover {
                background: #F1F5F9;
            }



            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large .solve-step-card .step-title{
                line-height: 19px;
                display: -webkit-box;
                -webkit-line-clamp: 2;
                -webkit-box-orient: vertical;
                overflow: hidden;
            }





            /* CBD5E1 */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-overlay {
                position: absolute;
                bottom: -1px;
                left: 0;
                width: 100%;
                height: 20px;
                background: linear-gradient(rgba(45, 52, 71, 0) 0%, rgb(65 36 36 / 95%) 80%, rgb(58 30 30) 100%);
                z-index: 4;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-overlay {
                background: linear-gradient(0deg, #ffffffba 45%, rgb(255 255 255 / 18%) 98%);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .step-content-container {
                width: 100%;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-step-header {
                display: flex;
                align-items: flex-start;
                gap: 10px;
                position: relative;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps.active .solve-step-header {
                padding-bottom: 16px;
                padding-right: 15px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps.active .solve-step-header:after {
                content: '';
                position: absolute;
                bottom: 0;
                left: 12px;
                width: 4px;
                height: 16px;

                z-index: 32;
                background: #261E1F;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-steps.active .solve-step-header:after {
                background: #ffffff;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-click.active:hover .supporting-sources-preview-large-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-click.active:hover .supporting-sources-preview-large-inner-two,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large.active:hover .solve-steps-preview-large-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large.active:hover .solve-steps-preview-large-inner-two,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-click.active:hover .source-preview-card,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps-preview-large.active:hover .solve-step-card {
                background: linear-gradient(180deg, #7A4548 0%, #644444 100%);

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supporting-sources-click.active:hover .supporting-sources-preview-large-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supporting-sources-click.active:hover .supporting-sources-preview-large-inner-two,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supporting-sources-click.active:hover .source-preview-card,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-steps-preview-large.active:hover .solve-steps-preview-large-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-steps-preview-large.active:hover .solve-steps-preview-large-inner-two,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-steps-preview-large.active:hover .solve-step-card {
                background:  #F1F5F9;


            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .step-number-container {
                position: relative;
                padding-bottom: 16px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .step-number {
                width: 28px;
                height: 28px;
                background: #94A3B8;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-family: 'Inter', sans-serif;
                font-size: 12px;
                font-weight: 500;
                color: #F1F5F9;
                position: relative;
                z-index: 1;
                border: 1px solid #FFFFFF1A;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .step-number {
                background: transparent;
                border: 1px solid  #E2E8F0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-step-card.solution-card .step-number {
                background: #4ADE80;
                color: #553032;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-step-card.solution-card .step-number {
                background: #E2E8F0;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .step-number::after {
                content: '';
                position: absolute;
                top: 130%;
                left: 50%;
                transform: translateX(-50%);
                width: 3px;
                height: 100vh;
                background: #94A3B8;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .step-number::after {
                background:  #E2E8F0;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-step-card.solution-card .step-number::after {
                background: #4ADE80;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solve-step-card.solution-card .step-number::after {
                background: #E2E8F0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .step-title {
                font-family: 'Inter', sans-serif;
                font-size: 14px;
                font-weight: 500;
                color: #ffffff;
                flex-grow: 1;
                padding-top: 4px;
                line-height: 21px;
                display: flex;
                align-items: center;
                gap: 4px;
                position: relative;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-step-card  .help-icon-container{
                    right: -6px;
                top: -2px;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-steps.active .solve-step-card  .help-icon-container{
                    right: -18px;
                top: -6px;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-step-card.solution-card  .help-icon-container{
                right: -20px;
                top: -6px;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solve-step-card.solution-card  .step-title{
                justify-content: space-between;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88  .help-icon-container {
                position: absolute;
                right: -20px;
                top: 0;
                border-radius: 50%;
                margin-top: -2px;
                transition: 0.2s ease all;
                padding: 4px;
                width: 22px;
                height: 22px;
                display: flex;
                align-items: center;
                justify-content: center;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .help-icon-camo-mode {
                display: none;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .help-icon-container:hover {
                background: #00000033;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .help-icon-container:hover {
                background: #f1f5f9;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .step-subtitle {
                font-family: 'Inter', sans-serif;
                font-size: 12px;
                line-height: 1.5;
                color: rgba(255, 255, 255, 0.6);
                display: -webkit-box;
                -webkit-line-clamp: 1;
                -webkit-box-orient: vertical;
                overflow: hidden;
                font-weight: 500;
                padding-top: 10px;
                /* margin-left: 40px; */
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .step-subtitle-full {
                font-family: 'Inter', sans-serif;
                font-size: 12px;
                font-weight: 400;
                line-height: 19px;
                color: #CBD5E1;
                overflow: hidden;
                padding-top: 10px;
                padding-bottom: 10px;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .step-output {
                background: #FFFFFF1A;
                border-radius: 8px;
                color: #CBD5E1;
                font-size: 13px;
                font-weight: 400;
                line-height: 20px;
                margin-top: 6px;
                padding: 8px 10px;
                overflow-x: scroll;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .step-output::-webkit-scrollbar-track {
                background: transparent;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .step-output::-webkit-scrollbar-thumb {
                background: rgba(174, 174, 197, 0.2);
                border-radius: 10px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .step-output::-webkit-scrollbar {
                width: 5px;
                height: 5px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .step-output {
                background: #F1F5F9;
                color: #553032;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .follow-up-bubble {
                display: inline-flex;
                align-items: center;
                justify-content: left;
                gap: 8px;
                cursor: pointer;
                padding: 9px 12px;
                border-radius: 100px;
                background-color: transparent;
                transition: background-color 0.2s ease;
                border: 1px solid #FFFFFF1A;
                font-family: 'Inter', sans-serif;
                font-size: 12px;
                font-weight: 400;
                color: #ffffff;
                width: fit-content; /* This makes the bubble only as wide as its content */
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .follow-up-bubble:hover{
                border: 1px solid #FFFFFF1A;
                background: #FFFFFF1A;

            }
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .follow-up-bubble {
                border: 1px solid  #E2E8F0;
                color: #0F172A;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .follow-up-bubble:hover {
                background: #F1F5F9;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .follow-up-bubbles-container {
                gap: 8px;
                display: flex;
                flex-direction: column;
                align-items: flex-start; /* This aligns bubbles to the start (left) of the container */
                }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-none-large {
                background:rgb(51, 17, 17);
                border: 1px solid #FFFFFF05;
                border-radius: 20px;
                padding: 16px;
                margin-top: 8px;
                position: relative;
                transition: transform 0.2s ease;
                z-index: 3;
                cursor: not-allowed;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supporting-sources-none-large{
            border: 1px solid #E2E8F0;
            background: #FFFFFF;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .supporting-sources-none-large span{
            color: #94A3B8 !important;

            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-none-large-inner {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                flex-direction: column;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-none-large.active {
                display: flex;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-none-large img {
                width: 20px;
                height: 20px;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .supporting-sources-none-large span {
                color: #FFFFFF;
                font-size: 14px;
                font-family: Inter;
                font-weight: 400;
                line-height: 28px;
            }



            #SMloadingOverlay .SMloadingOverlay-ijby88 .main-container {
                background: linear-gradient(#EA2933 0px, #B11C24 130px);
                background-repeat: no-repeat;
                background-color: #B11C24;
                border-radius: 28px !important;


            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .main-container {
                background: linear-gradient(
                    to bottom,
                    rgba(255, 255, 255, 0.9) 0px,
                    rgba(255, 255, 255, 0.9) 50px,
                    rgba(255, 255, 255, 0.5) 50px
                    ) !important;
                border-radius: 28px !important;
                border: 1px solid  #E2E8F0;
                box-shadow: 0px 0px 4px 0px #00000029;



            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .stack-group-container {
                position: relative;
                z-index: 10;
                margin: 14px 0 22px 0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .stack-group {
                border: 1px solid #FFFFFF1A;
                border-radius: 20px;
                padding: 16px;
                background: linear-gradient(180deg, #553032 0%, #342323 100%);
                position: relative;
                z-index: 10;
                width: 268px;
                height: 75px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .stack-group-inner-one {
                position: absolute;
                top: 6px;
                left: 0;
                right: 0;
                margin: 0 auto;
                width: 258px;
                height: 74px;
                background: linear-gradient(180deg, #553032 0%, #342323 100%);
                border-radius: 20px;
                z-index: 2;
                /* transform: scale(0.98) translateY(6px); */
                border: 1px solid rgba(255, 255, 255, 0.1);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .stack-group-inner-two {
                position: absolute;
                top: 11px;
                left: 0;
                right: 0;
                margin: 0 auto;
                width: 248px;
                height: 74px;
                background: linear-gradient(180deg, #553032 0%, #342323 100%);
                border-radius: 20px;
                z-index: 1;
                /* transform: scale(0.98) translateY(12px); */
                border: 1px solid rgba(255, 255, 255, 0.1);
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .stack-group-inner-two,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .stack-group-inner-one,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .stack-group {
                background:  #FFFFFF;
                border: 1px solid  #E2E8F0;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .countdown-container {
                display: flex;
                align-items: center;
                justify-content: center;
                background: #FFFFFF1A;
                border: 1px solid #FFFFFF1A;
                border-radius: 50px;
                padding: 8px 24px;
                color: white;
                gap: 16px;
                max-width: 211px;
                width: 100%;
                height: 58px;
                margin: 0 auto;
                margin-top: 10px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .countdown-container {
                background: #fefeff;
                border: 1px solid  #E2E8F0;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .time-section {
                display: flex;
                flex-direction: column;
                align-items: center;
                min-width: 40px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .time-section span:first-child {
                font-size: 16px;
                font-weight: 600;
                font-family: Inter;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .time-label {
                font-size: 12px;
                /* opacity: 0.8; */
                font-family: Inter;
                font-weight: 500;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .time-divider {

                width: 1px;
                height: 21px;
                background: #FFFFFF;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .time-divider {
                background: #0F172A;
            }


            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe .QuestionResponse::-webkit-scrollbar {
                height: 6px;
                width: 6px;
                margin-right: 10px;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe .QuestionResponse::-webkit-scrollbar-track {
                border-radius: 6px;
                background-color: #ffffff00;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe .QuestionResponse::-webkit-scrollbar-track:hover {
                background-color: #ffffff00;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe .QuestionResponse::-webkit-scrollbar-track:active {
                background-color: #ffffff00;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe .QuestionResponse::-webkit-scrollbar-thumb {
                border-radius: 5px;
                background-color: #182E6C;

            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe .QuestionResponse::-webkit-scrollbar-thumb:hover {
                background-color: #182E6C;
            }

            #SMloadingOverlay .SMloadingOverlay-ijby88 .QuestionResponseOe .QuestionResponse::-webkit-scrollbar-thumb:active {
                background-color: #182E6C;
            }

            /* #SMloadingOverlay .SMloadingOverlay-ijby88 .i3p9 */
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solveStepsInner::-webkit-scrollbar,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .i3p9::-webkit-scrollbar {
                height: 6px;
                width: 6px;
                margin-right: 10px;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solveStepsInner::-webkit-scrollbar-track,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .i3p9::-webkit-scrollbar-track
            {
                border-radius: 6px;
                background-color: #ffffff00;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solveStepsInner::-webkit-scrollbar-track:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .i3p9::-webkit-scrollbar-track:hover
            {
                background-color: #ffffff00;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solveStepsInner::-webkit-scrollbar-track:active,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .i3p9::-webkit-scrollbar-track:active
            {
                background-color: #ffffff00;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solveStepsInner::-webkit-scrollbar-thumb,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .i3p9::-webkit-scrollbar-thumb
            {
                border-radius: 5px;
                background-color: #FFFFFF4D;

            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solveStepsInner::-webkit-scrollbar-thumb:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .i3p9::-webkit-scrollbar-thumb:hover
            {
                background-color: #FFFFFF4D;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88 .solveStepsInner::-webkit-scrollbar-thumb:active,
            #SMloadingOverlay .SMloadingOverlay-ijby88 .i3p9::-webkit-scrollbar-thumb:active
            {
                background-color: #FFFFFF4D;
            }


            /* camo mode */
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solveStepsInner::-webkit-scrollbar-thumb,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode  .QuestionResponseOe .QuestionResponse::-webkit-scrollbar-thumb,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .i3p9::-webkit-scrollbar-thumb
            {
                border-radius: 5px;
                background-color: #E2E8F0;

            }
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solveStepsInner::-webkit-scrollbar-thumb:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode  .QuestionResponseOe .QuestionResponse::-webkit-scrollbar-thumb:hover,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .i3p9::-webkit-scrollbar-thumb:hover
            {
                background-color: #E2E8F0;
            }
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .solveStepsInner::-webkit-scrollbar-thumb:active,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode  .QuestionResponseOe .QuestionResponse::-webkit-scrollbar-thumb:active,
            #SMloadingOverlay .SMloadingOverlay-ijby88.camo-mode .i3p9::-webkit-scrollbar-thumb:active
            {
                background-color: #E2E8F0;
            }
        `},addLocalizedStyles:async function(e){var o=await`
        #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .like-icon-container:after{
            content: "${await e6q1.s4w9("rate-good")}" !important;
        }
        #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .dislike-icon-container:after{
            content: "${await e6q1.s4w9("rate-bad")}" !important;
        }
        #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .copy-icon-container:after{
            content: "${await e6q1.s4w9("copy")}" !important;
        }
        #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-container .share-icon-container:after{
            content: "${await e6q1.s4w9("share")}" !important;
        }
        #SMloadingOverlay .SMloadingOverlay-ijby88  .help-icon-container:after{
            content: "${await e6q1.s4w9("get-further-explanation")}" !important;
        }
        #SMloadingOverlay .SMloadingOverlay-ijby88 .left-arrow-container:after {
            content: "${await e6q1.s4w9("back")}" !important;
        }

        #SMloadingOverlay .SMloadingOverlay-ijby88 .refresh-container:after {
            content: "${await e6q1.s4w9("try-again")}" !important;
        }

        #SMloadingOverlay .SMloadingOverlay-ijby88 .popup-header .close-explenation div:after {
            content: "${await e6q1.s4w9("close")}" !important;
        }
        #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-close-icon:after,
        #SMloadingOverlay .SMloadingOverlay-ijby88 .supercharge-close-icon-2:after {
            content: "${await e6q1.s4w9("disable")}" !important;
        }
        `,i=new CSSStyleSheet;void 0!==e.adoptedStyleSheets?(i.replaceSync(o),e.adoptedStyleSheets=[...e.adoptedStyleSheets,i]):((i=document.createElement("style")).textContent=o,e.appendChild(i))}};