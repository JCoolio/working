function attachFollowUpListeners(){document.querySelectorAll(".follow-up-btn").forEach(t=>{var e=t.cloneNode(!0);t.parentNode.replaceChild(e,t),e.addEventListener("click",function(){"function"==typeof clearReplyContainer&&(clearReplyContainer(),clearScrollToBottomPosition()),textarea.value=this.textContent,handleSubmit()})})}function clearChatMessages(){for(;chatBody.firstChild;)chatBody.removeChild(chatBody.firstChild)}function switchToEmptyState(){clearChatMessages(),chatBody.style.display="none",emptyChat.style.display="flex",questionInfo.style.display="none",hasError=!1,updateSendButtonState(),"function"==typeof clearReplyContainer&&(clearReplyContainer(),clearScrollToBottomPosition())}function switchToChatState(){chatBody.style.display="flex",emptyChat.style.display="none",questionInfo.style.display="flex",hasError=!1,updateSendButtonState(),"function"==typeof clearReplyContainer&&(clearReplyContainer(),clearScrollToBottomPosition()),chatBody.querySelector(".chat-messages")||(chatBody.innerHTML=`
      <div class="empty-state-message">
          <div class="message-icon">
              <img draggable="false" src="/i8m7/chat-message-circleAI.svg" alt="">
          </div>
          <p>Ask follow-up questions to better understand the answer, or start a new chat for an unrelated conversation.</p>
      </div>
      <div class="suggested-follow-ups">
          <button class="follow-up-btn">How does this work?</button>
          <button class="follow-up-btn">What can you do?</button>
          <button class="follow-up-btn">Tell me a joke</button>
          <button class="follow-up-btn">What's the weather like?</button>
      </div>
  `,attachFollowUpListeners())}function switchToEmptyChatState(){chatBody.style.display="flex",emptyChat.style.display="none",questionInfo.style.display="flex",hasError=!1,updateSendButtonState();chatBody.innerHTML=`
<div class="empty-state-message">
   <div class="message-icon">
       <img draggable="false" src="/i8m7/chat-message-circleAI.svg" alt="">
   </div>
   <p>Ask follow-up questions to better understand the answer, or start a new chat for an unrelated conversation.</p>
</div>
<div class="suggested-follow-ups">
   
</div>
`,attachFollowUpListeners()}function clearEmptyState(){var t=document.querySelector(".empty-state-message"),e=document.querySelector(".suggested-follow-ups"),t=(t&&t.remove(),e&&e.remove(),document.querySelector(".chat-messages"));t||((t=document.createElement("div")).className="chat-messages",document.querySelector(".chat-body").appendChild(t))}function resetUIState(){hasError=!1;var t=document.querySelector("textarea");t&&(t.disabled=!1),updateSendButtonToSend(),updateSendButtonState(),"function"==typeof clearReplyContainer&&(clearReplyContainer(),clearScrollToBottomPosition())}let questionInfo=document.querySelector(".question-info");document.addEventListener("DOMContentLoaded",function(){});