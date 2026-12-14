import{C as e,_ as t,d as n,g as r,h as i,m as a,p as o,v as s,x as c}from"./index-B6PT8RPW.js";var l=class e{constructor(t,n,r,i,a=`div`){this.parent=t,this.object=n,this.property=r,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(a),this.domElement.classList.add(`lil-controller`),this.domElement.classList.add(i),this.$name=document.createElement(`div`),this.$name.classList.add(`lil-name`),e.nextNameID=e.nextNameID||0,this.$name.id=`lil-gui-name-${++e.nextNameID}`,this.$widget=document.createElement(`div`),this.$widget.classList.add(`lil-widget`),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener(`keydown`,e=>e.stopPropagation()),this.domElement.addEventListener(`keyup`,e=>e.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(r)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled||(this._disabled=e,this.domElement.classList.toggle(`lil-disabled`,e),this.$disable.toggleAttribute(`disabled`,e)),this}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?`none`:``,this}hide(){return this.show(!1)}options(e){let t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);let e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}},u=class extends l{constructor(e,t,n){super(e,t,n,`lil-boolean`,`label`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`checkbox`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener(`change`,()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}};function d(e){let t,n;return(t=e.match(/(#|0x)?([a-f0-9]{6})/i))?n=t[2]:(t=e.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?n=parseInt(t[1]).toString(16).padStart(2,0)+parseInt(t[2]).toString(16).padStart(2,0)+parseInt(t[3]).toString(16).padStart(2,0):(t=e.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(n=t[1]+t[1]+t[2]+t[2]+t[3]+t[3]),n?`#`+n:!1}var f={isPrimitive:!0,match:e=>typeof e==`string`,fromHexString:d,toHexString:d},p={isPrimitive:!0,match:e=>typeof e==`number`,fromHexString:e=>parseInt(e.substring(1),16),toHexString:e=>`#`+e.toString(16).padStart(6,0)},m=[f,p,{isPrimitive:!1,match:e=>Array.isArray(e)||ArrayBuffer.isView(e),fromHexString(e,t,n=1){let r=p.fromHexString(e);t[0]=(r>>16&255)/255*n,t[1]=(r>>8&255)/255*n,t[2]=(r&255)/255*n},toHexString([e,t,n],r=1){r=255/r;let i=e*r<<16^t*r<<8^n*r;return p.toHexString(i)}},{isPrimitive:!1,match:e=>Object(e)===e,fromHexString(e,t,n=1){let r=p.fromHexString(e);t.r=(r>>16&255)/255*n,t.g=(r>>8&255)/255*n,t.b=(r&255)/255*n},toHexString({r:e,g:t,b:n},r=1){r=255/r;let i=e*r<<16^t*r<<8^n*r;return p.toHexString(i)}}];function h(e){return m.find(t=>t.match(e))}var g=class extends l{constructor(e,t,n,r){super(e,t,n,`lil-color`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`color`),this.$input.setAttribute(`tabindex`,-1),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$text=document.createElement(`input`),this.$text.setAttribute(`type`,`text`),this.$text.setAttribute(`spellcheck`,`false`),this.$text.setAttribute(`aria-labelledby`,this.$name.id),this.$display=document.createElement(`div`),this.$display.classList.add(`lil-display`),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=h(this.initialValue),this._rgbScale=r,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener(`input`,()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener(`blur`,()=>{this._callOnFinishChange()}),this.$text.addEventListener(`input`,()=>{let e=d(this.$text.value);e&&this._setValueFromHexString(e)}),this.$text.addEventListener(`focus`,()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener(`blur`,()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){let t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}},_=class extends l{constructor(e,t,n){super(e,t,n,`lil-function`),this.$button=document.createElement(`button`),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener(`click`,e=>{e.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener(`touchstart`,()=>{},{passive:!0}),this.$disable=this.$button}},v=class extends l{constructor(e,t,n,r,i,a){super(e,t,n,`lil-number`),this._initInput(),this.min(r),this.max(i);let o=a!==void 0;this.step(o?a:this._getImplicitStep(),o),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){let e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+`%`}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`text`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),window.matchMedia(`(pointer: coarse)`).matches&&(this.$input.setAttribute(`type`,`number`),this.$input.setAttribute(`step`,`any`)),this.$widget.appendChild(this.$input),this.$disable=this.$input;let e=()=>{let e=parseFloat(this.$input.value);isNaN(e)||(this._stepExplicit&&(e=this._snap(e)),this.setValue(this._clamp(e)))},t=e=>{let t=parseFloat(this.$input.value);isNaN(t)||(this._snapClampSetValue(t+e),this.$input.value=this.getValue())},n=e=>{e.key===`Enter`&&this.$input.blur(),e.code===`ArrowUp`&&(e.preventDefault(),t(this._step*this._arrowKeyMultiplier(e))),e.code===`ArrowDown`&&(e.preventDefault(),t(this._step*this._arrowKeyMultiplier(e)*-1))},r=e=>{this._inputFocused&&(e.preventDefault(),t(this._step*this._normalizeMouseWheel(e)))},i=!1,a,o,s,c,l,u=e=>{a=e.clientX,o=s=e.clientY,i=!0,c=this.getValue(),l=0,window.addEventListener(`mousemove`,d),window.addEventListener(`mouseup`,f)},d=e=>{if(i){let t=e.clientX-a,n=e.clientY-o;Math.abs(n)>5?(e.preventDefault(),this.$input.blur(),i=!1,this._setDraggingStyle(!0,`vertical`)):Math.abs(t)>5&&f()}if(!i){let t=e.clientY-s;l-=t*this._step*this._arrowKeyMultiplier(e),c+l>this._max?l=this._max-c:c+l<this._min&&(l=this._min-c),this._snapClampSetValue(c+l)}s=e.clientY},f=()=>{this._setDraggingStyle(!1,`vertical`),this._callOnFinishChange(),window.removeEventListener(`mousemove`,d),window.removeEventListener(`mouseup`,f)};this.$input.addEventListener(`input`,e),this.$input.addEventListener(`keydown`,n),this.$input.addEventListener(`wheel`,r,{passive:!1}),this.$input.addEventListener(`mousedown`,u),this.$input.addEventListener(`focus`,()=>{this._inputFocused=!0}),this.$input.addEventListener(`blur`,()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()})}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement(`div`),this.$slider.classList.add(`lil-slider`),this.$fill=document.createElement(`div`),this.$fill.classList.add(`lil-fill`),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add(`lil-has-slider`);let e=(e,t,n,r,i)=>(e-t)/(n-t)*(i-r)+r,t=t=>{let n=this.$slider.getBoundingClientRect(),r=e(t,n.left,n.right,this._min,this._max);this._snapClampSetValue(r)},n=e=>{this._setDraggingStyle(!0),t(e.clientX),window.addEventListener(`mousemove`,r),window.addEventListener(`mouseup`,i)},r=e=>{t(e.clientX)},i=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener(`mousemove`,r),window.removeEventListener(`mouseup`,i)},a=!1,o,s,c=e=>{e.preventDefault(),this._setDraggingStyle(!0),t(e.touches[0].clientX),a=!1},l=e=>{e.touches.length>1||(this._hasScrollBar?(o=e.touches[0].clientX,s=e.touches[0].clientY,a=!0):c(e),window.addEventListener(`touchmove`,u,{passive:!1}),window.addEventListener(`touchend`,d))},u=e=>{if(a){let t=e.touches[0].clientX-o,n=e.touches[0].clientY-s;Math.abs(t)>Math.abs(n)?c(e):(window.removeEventListener(`touchmove`,u),window.removeEventListener(`touchend`,d))}else e.preventDefault(),t(e.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener(`touchmove`,u),window.removeEventListener(`touchend`,d)},f=this._callOnFinishChange.bind(this),p;this.$slider.addEventListener(`mousedown`,n),this.$slider.addEventListener(`touchstart`,l,{passive:!1}),this.$slider.addEventListener(`wheel`,e=>{if(Math.abs(e.deltaX)<Math.abs(e.deltaY)&&this._hasScrollBar)return;e.preventDefault();let t=this._normalizeMouseWheel(e)*this._step;this._snapClampSetValue(this.getValue()+t),this.$input.value=this.getValue(),clearTimeout(p),p=setTimeout(f,400)},{passive:!1})}_setDraggingStyle(e,t=`horizontal`){this.$slider&&this.$slider.classList.toggle(`lil-active`,e),document.body.classList.toggle(`lil-dragging`,e),document.body.classList.toggle(`lil-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15))}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){let e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}},y=class extends l{constructor(e,t,n,r){super(e,t,n,`lil-option`),this.$select=document.createElement(`select`),this.$select.setAttribute(`aria-labelledby`,this.$name.id),this.$display=document.createElement(`div`),this.$display.classList.add(`lil-display`),this.$select.addEventListener(`change`,()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener(`focus`,()=>{this.$display.classList.add(`lil-focus`)}),this.$select.addEventListener(`blur`,()=>{this.$display.classList.remove(`lil-focus`)}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(r)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(e=>{let t=document.createElement(`option`);t.textContent=e,this.$select.appendChild(t)}),this.updateDisplay(),this}updateDisplay(){let e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}},b=class extends l{constructor(e,t,n){super(e,t,n,`lil-string`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`text`),this.$input.setAttribute(`spellcheck`,`false`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$input.addEventListener(`input`,()=>{this.setValue(this.$input.value)}),this.$input.addEventListener(`keydown`,e=>{e.code===`Enter`&&this.$input.blur()}),this.$input.addEventListener(`blur`,()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}},ee=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.lil-root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.lil-root > .lil-children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.lil-allow-touch-styles, .lil-gui.lil-allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.lil-force-touch-styles, .lil-gui.lil-force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.lil-auto-place, .lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-controller.lil-disabled {
  opacity: 0.5;
}
.lil-controller.lil-disabled, .lil-controller.lil-disabled * {
  pointer-events: none !important;
}
.lil-controller > .lil-name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-controller .lil-widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-controller.lil-string input {
  color: var(--string-color);
}
.lil-controller.lil-boolean {
  cursor: pointer;
}
.lil-controller.lil-color .lil-display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-controller.lil-color .lil-display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-controller.lil-color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-controller.lil-color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-controller.lil-option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-controller.lil-option .lil-display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-display.lil-focus {
    background: var(--focus-color);
  }
}
.lil-controller.lil-option .lil-display.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-option .lil-display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-controller.lil-option .lil-widget,
.lil-controller.lil-option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-widget:hover .lil-display {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number input {
  color: var(--number-color);
}
.lil-controller.lil-number.lil-has-slider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-controller.lil-number .lil-slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-controller.lil-number .lil-slider:hover {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number .lil-slider.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-number .lil-slider.lil-active .lil-fill {
  opacity: 0.95;
}
.lil-controller.lil-number .lil-fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-dragging * {
  cursor: ew-resize !important;
}
.lil-dragging.lil-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .lil-title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .lil-title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .lil-title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-dragging) .lil-gui .lil-title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .lil-title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.lil-root > .lil-title:focus {
  text-decoration: none !important;
}
.lil-gui.lil-closed > .lil-title:before {
  content: "▸";
}
.lil-gui.lil-closed > .lil-children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.lil-closed:not(.lil-transition) > .lil-children {
  display: none;
}
.lil-gui.lil-transition > .lil-children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .lil-children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.lil-root > .lil-children > .lil-gui > .lil-title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.lil-root > .lil-children > .lil-gui.lil-closed > .lil-title {
  border-bottom-color: transparent;
}
.lil-gui + .lil-controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .lil-title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .lil-children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .lil-controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .lil-controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .lil-controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .lil-controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .lil-controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff2;charset=utf-8;base64,d09GMgABAAAAAALkAAsAAAAABtQAAAKVAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACDMgqBBIEbATYCJAMUCwwABCAFhAoHgQQbHAbIDiUFEYVARAAAYQTVWNmz9MxhEgodq49wYRUFKE8GWNiUBxI2LBRaVnc51U83Gmhs0Q7JXWMiz5eteLwrKwuxHO8VFxUX9UpZBs6pa5ABRwHA+t3UxUnH20EvVknRerzQgX6xC/GH6ZUvTcAjAv122dF28OTqCXrPuyaDER30YBA1xnkVutDDo4oCi71Ca7rrV9xS8dZHbPHefsuwIyCpmT7j+MnjAH5X3984UZoFFuJ0yiZ4XEJFxjagEBeqs+e1iyK8Xf/nOuwF+vVK0ur765+vf7txotUi0m3N0m/84RGSrBCNrh8Ee5GjODjF4gnWP+dJrH/Lk9k4oT6d+gr6g/wssA2j64JJGP6cmx554vUZnpZfn6ZfX2bMwPPrlANsB86/DiHjhl0OP+c87+gaJo/gY084s3HoYL/ZkWHTRfBXvvoHnnkHvngKun4KBE/ede7tvq3/vQOxDXB1/fdNz6XbPdcr0Vhpojj9dG+owuSKFsslCi1tgEjirjXdwMiov2EioadxmqTHUCIwo8NgQaeIasAi0fTYSPTbSmwbMOFduyh9wvBrESGY0MtgRjtgQR8Q1bRPohn2UoCRZf9wyYANMXFeJTysqAe0I4mrherOekFdKMrYvJjLvOIUM9SuwYB5DVZUwwVjJJOaUnZCmcEkIZZrKqNvRGRMvmFZsmhP4VMKCSXBhSqUBxgMS7h0cZvEd71AWkEhGWaeMFcNnpqyJkyXgYL7PQ1MoSq0wDAkRtJIijkZSmqYTiSImfLiSWXIZwhRh3Rug2X0kk1Dgj+Iu43u5p98ghopcpSo0Uyc8SnjlYX59WUeaMoDqmVD2TOWD9a4pCRAzf2ECgwGcrHjPOWY9bNxq/OL3I/QjwEAAAA=") format("woff2");
}`;function te(e){let t=document.createElement(`style`);t.innerHTML=e;let n=document.querySelector(`head link[rel=stylesheet], head style`);n?document.head.insertBefore(t,n):document.head.appendChild(t)}var x=!1,ne=class e{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:r,title:i=`Controls`,closeFolders:a=!1,injectStyles:o=!0,touchStyles:s=!0}={}){this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement(`div`),this.domElement.classList.add(`lil-gui`),this.$title=document.createElement(`button`),this.$title.classList.add(`lil-title`),this.$title.setAttribute(`aria-expanded`,!0),this.$title.addEventListener(`click`,()=>this.openAnimated(this._closed)),this.$title.addEventListener(`touchstart`,()=>{},{passive:!0}),this.$children=document.createElement(`div`),this.$children.classList.add(`lil-children`),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(i),this.parent?(this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement)):(this.domElement.classList.add(`lil-root`),s&&this.domElement.classList.add(`lil-allow-touch-styles`),!x&&o&&(te(ee),x=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add(`lil-auto-place`,`autoPlace`),document.body.appendChild(this.domElement)),r&&this.domElement.style.setProperty(`--width`,r+`px`),this._closeFolders=a)}add(e,t,n,r,i){if(Object(n)===n)return new y(this,e,t,n);let a=e[t];switch(typeof a){case`number`:return new v(this,e,t,n,r,i);case`boolean`:return new u(this,e,t);case`string`:return new b(this,e,t);case`function`:return new _(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,a)}addColor(e,t,n=1){return new g(this,e,t,n)}addFolder(t){let n=new e({parent:this,title:t});return this.root._closeFolders&&n.close(),n}load(e,t=!0){return e.controllers&&this.controllers.forEach(t=>{t instanceof _||t._name in e.controllers&&t.load(e.controllers[t._name])}),t&&e.folders&&this.folders.forEach(t=>{t._title in e.folders&&t.load(e.folders[t._title])}),this}save(e=!0){let t={controllers:{},folders:{}};return this.controllers.forEach(e=>{if(!(e instanceof _)){if(e._name in t.controllers)throw Error(`Cannot save GUI with duplicate property "${e._name}"`);t.controllers[e._name]=e.save()}}),e&&this.folders.forEach(e=>{if(e._title in t.folders)throw Error(`Cannot save GUI with duplicate folder "${e._title}"`);t.folders[e._title]=e.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute(`aria-expanded`,!this._closed),this.domElement.classList.toggle(`lil-closed`,this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?`none`:``,this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute(`aria-expanded`,!this._closed),requestAnimationFrame(()=>{let t=this.$children.clientHeight;this.$children.style.height=t+`px`,this.domElement.classList.add(`lil-transition`);let n=e=>{e.target===this.$children&&(this.$children.style.height=``,this.domElement.classList.remove(`lil-transition`),this.$children.removeEventListener(`transitionend`,n))};this.$children.addEventListener(`transitionend`,n);let r=e?this.$children.scrollHeight:0;this.domElement.classList.toggle(`lil-closed`,!e),requestAnimationFrame(()=>{this.$children.style.height=r+`px`})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(e=>e.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}},S=[{key:`eclipse`,label:`eclipse`,color:`#7fc8b8`,weight:1.25},{key:`flare`,label:`flare`,color:`#ffffff`,weight:1.25},{key:`wave`,label:`wave`,color:`#e9c07a`,weight:1.25},{key:`theme`,label:`theme`,color:`#f3e9d9`,weight:1},{key:`rays`,label:`rays`,color:`#f0935a`,weight:1},{key:`glow`,label:`glow`,color:`#e0645c`,weight:1},{key:`stars`,label:`stars`,color:`#8eaad8`,weight:1},{key:`energy`,label:`energy`,color:`#9b9085`,dash:!0,weight:.9},{key:`knob`,label:`knob`,color:`#c9c3ba`,dash:!0,weight:.9}],C={leavesKnob:.237,passesTrack:.42,fullScreen:.964};function re(e,t,n,r=!1){if(!(n>0))return;let i=Math.max(1,Math.ceil(n/o)),l=n/i,u=a.knobOmega,d=a.knobZeta;for(let n=0;n<i;n++)c(e,t,l,r),e.kv+=(-2*d*u*e.kv-u*u*(e.k-s(e.p,e.v)))*l,e.k+=e.kv*l;Math.abs(e.p-t)<.001&&Math.abs(e.v)<.005&&(e.p=t,e.v=0)}function w(n,a=240,o=2.6){let s=1/a,c=+!!n,l={p:+!n,v:0,k:0,kv:0};l.k=t(l.p);let u=l.k,d=r(),f={p:l.p,reducedMotion:!1},p=[],m=new Set,h=(e,t)=>{m.has(e)||(m.add(e),p.push({label:e,t}))},g=0,_=0;for(let t=0;t<=o*a;t++){let r=t*s,{k:a}=l;f.p=l.p,i(f,d),Math.abs(a-u)>.01&&h(`knob`,r),Math.abs(d.eclipse-.5)<.004&&h(`totality`,r),d.flare>g&&(g=d.flare,_=r),(n?a>=.5:a<=.5)&&h(`centre`,r),(n?d.wave>=C.leavesKnob:d.wave<=C.leavesKnob)&&h(n?`front out`:`dusk at knob`,r),(n?d.wave>=C.fullScreen:d.wave<=1e-4)&&h(n?`screen lit`:`light gone`,r),(n?a>=.99:a<=.01)&&h(`lands`,r),re(l,c,s),l.p=e(l.p)}return g>.5&&p.push({label:`diamond`,t:_}),p.sort((e,t)=>e.t-t.t)}function ie(e){return e.map(e=>`${e.label} <b>${e.t.toFixed(2)}</b>`).join(` · `)}var T=488,E=314,D=34,O=32,k=306,A=150,j=356,M=236,N=42,P=3,F=400,I=7,L=`ui-monospace, 'SF Mono', Menlo, monospace`,R=`-apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif`,z=`#8b8278`,B=`#e6ddcf`,V=e=>D+e*k,H=e=>182-Math.max(-.04,Math.min(1.04,e))*A;function U(e,t,n=1){e.strokeStyle=t.color,e.lineWidth=1.3*(t.weight??1)*n,e.setLineDash(t.dash?[3.5,3]:[]),e.globalAlpha=t.key===`energy`?.75:1}var ae=class{el;holding=!1;onScrub=()=>void 0;onRelease=()=>void 0;canvas;g;layer;lg;dpr=0;paramsKey=``;hist=new Float32Array(F*I);head=0;count=0;lastT=-1/0;lastMotionT=-1/0;dragging=!1;predicted={light:[],dark:[]};tmp=r();offs=[];constructor(e){this.el=document.createElement(`div`),this.el.className=`eclipse-debug-plot`,this.el.setAttribute(`aria-hidden`,`true`),this.canvas=document.createElement(`canvas`),this.canvas.style.width=`${T}px`,this.canvas.style.height=`${E}px`,this.el.appendChild(this.canvas),e.appendChild(this.el);let t=this.canvas.getContext(`2d`);this.layer=document.createElement(`canvas`);let n=this.layer.getContext(`2d`);if(!t||!n)throw Error(`2D canvas unavailable`);this.g=t,this.lg=n;let r=e=>{let t=this.canvas.getBoundingClientRect();return Math.min(1,Math.max(0,(e.clientX-t.left-D)/k))},i=e=>{let t=this.canvas.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top;return n>=26&&n<=348&&r>=22&&r<=196},a=e=>{e.button===0&&i(e)&&(e.preventDefault(),e.stopPropagation(),this.dragging=!0,this.canvas.setPointerCapture(e.pointerId),this.onScrub(r(e)))},o=e=>{this.dragging&&(e.preventDefault(),this.onScrub(r(e)))},s=e=>{this.dragging&&(this.dragging=!1,this.canvas.hasPointerCapture(e.pointerId)&&this.canvas.releasePointerCapture(e.pointerId))},c=e=>{e.preventDefault(),this.onRelease()};this.canvas.addEventListener(`pointerdown`,a),this.canvas.addEventListener(`pointermove`,o),this.canvas.addEventListener(`pointerup`,s),this.canvas.addEventListener(`pointercancel`,s),this.canvas.addEventListener(`dblclick`,c),this.offs.push(()=>{this.canvas.removeEventListener(`pointerdown`,a),this.canvas.removeEventListener(`pointermove`,o),this.canvas.removeEventListener(`pointerup`,s),this.canvas.removeEventListener(`pointercancel`,s),this.canvas.removeEventListener(`dblclick`,c)})}key(){let e=``;for(let t of Object.values(n))e+=`${t},`;for(let t of Object.values(a))e+=`${t},`;return e}ensureSize(){let e=Math.min(3,Math.max(1,window.devicePixelRatio||1));if(e===this.dpr)return!1;this.dpr=e;for(let t of[this.canvas,this.layer])t.width=Math.round(T*e),t.height=Math.round(E*e);return!0}drawLayer(){let e=this.lg;e.setTransform(this.dpr,0,0,this.dpr,0,0),e.clearRect(0,0,T,E),e.textBaseline=`alphabetic`,e.font=`600 9px ${R}`,e.fillStyle=z,e.letterSpacing=`1.6px`,e.fillText(`CHANNELS  ·  P`,12,18),e.letterSpacing=`0px`,e.fillStyle=`rgba(255,244,228,0.025)`,e.fillRect(D,O,k,A),e.fillStyle=`rgba(233,192,122,0.07)`,e.fillRect(V(n.holdFrom),O,(n.holdTo-n.holdFrom)*k,A),e.fillStyle=`rgba(127,200,184,0.09)`,e.fillRect(V(n.totalityStart),O,(n.totalityEnd-n.totalityStart)*k,A),e.lineWidth=1,e.setLineDash([]);for(let t of[0,.25,.5,.75,1])e.strokeStyle=t===0||t===1||t===.5?`rgba(255,244,228,0.10)`:`rgba(255,244,228,0.05)`,e.beginPath(),e.moveTo(D,Math.round(H(t))+.5),e.lineTo(340,Math.round(H(t))+.5),e.stroke(),e.beginPath(),e.moveTo(Math.round(V(t))+.5,O),e.lineTo(Math.round(V(t))+.5,182),e.stroke();e.font=`9px ${L}`,e.fillStyle=z,e.textAlign=`right`;for(let[t,n]of[[1,`1`],[.5,`.5`],[0,`0`]])e.fillText(n,29,H(t)+3);e.textAlign=`center`;for(let[t,n]of[[0,`0`],[.25,`.25`],[.5,`.5`],[.75,`.75`],[1,`1`]])e.fillText(n,V(t),194);e.textAlign=`left`,e.fillText(`dark`,D,206),e.textAlign=`right`,e.fillText(`light`,340,206),e.textAlign=`center`,e.fillStyle=`rgba(233,192,122,0.85)`,e.fillText(`hold`,V((n.holdFrom+n.holdTo)/2),206),e.setLineDash([2,3]),e.strokeStyle=`rgba(201,195,186,0.45)`,e.beginPath(),e.moveTo(Math.round(V(n.knobCentre))+.5,O),e.lineTo(Math.round(V(n.knobCentre))+.5,182),e.stroke(),e.setLineDash([]),e.fillStyle=`#ffffff`;let r=V(n.flareP);e.beginPath(),e.moveTo(r-3.5,25),e.lineTo(r+3.5,25),e.lineTo(r,30),e.closePath(),e.fill();let a={p:0,reducedMotion:!1},o=[],s=[];for(let e=0;e<=300;e++)a.p=e/300,o.push({...i(a,this.tmp)}),s.push(t(e/300));e.lineJoin=`round`,e.lineCap=`round`;for(let t of[...S].reverse()){U(e,t),e.beginPath();for(let n=0;n<=300;n++){let r=t.key===`knob`?s[n]:o[n][t.key],i=V(n/300),a=H(r);n===0?e.moveTo(i,a):e.lineTo(i,a)}e.stroke()}e.globalAlpha=1,e.setLineDash([]),e.font=`10px ${L}`,e.textAlign=`left`,S.forEach((t,n)=>{let r=38+n*15.5;U(e,t,1.3),e.beginPath(),e.moveTo(j,r-3.5),e.lineTo(370,r-3.5),e.stroke(),e.globalAlpha=1,e.setLineDash([]),e.fillStyle=`#a39a8f`,e.fillText(t.label,376,r)}),e.font=`9.5px ${L}`,e.fillStyle=`#6f675e`,e.textAlign=`left`,e.fillText("drag the plot to scrub · double-click releases · ` hides the debug UI",12,305),this.predicted={light:w(!0),dark:w(!1)}}update(e){let t=this.ensureSize(),n=this.key();(t||n!==this.paramsKey)&&(this.paramsKey=n,this.drawLayer());let{state:r,ch:i}=e;if(e.time>this.lastT+1e-6){e.time<this.lastT-1&&(this.count=0),this.lastT=e.time;let t=this.head*I;this.hist[t]=e.time,this.hist[t+1]=r.p,this.hist[t+2]=r.knob,this.hist[t+3]=i.wave,this.hist[t+4]=i.eclipse,this.hist[t+5]=i.flare,this.hist[t+6]=i.theme,this.head=(this.head+1)%F,this.count=Math.min(F,this.count+1),(Math.abs(r.pVel)>.001||Math.abs(r.knobVel)>.001)&&(this.lastMotionT=e.time)}let a=this.g;a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,this.canvas.width,this.canvas.height),a.drawImage(this.layer,0,0),a.setTransform(this.dpr,0,0,this.dpr,0,0),a.font=`10px ${L}`,a.textAlign=`right`,a.fillStyle=B;let o=`p ${r.p.toFixed(4)}   t ${e.time.toFixed(2)}s`;if(a.fillText(o,476,18),this.holding){let e=476-a.measureText(o).width-44;a.fillStyle=`rgba(233,192,122,0.22)`,a.beginPath(),typeof a.roundRect==`function`?a.roundRect(e,8,36,14,3):a.rect(e,8,36,14),a.fill(),a.fillStyle=`#f3d6a0`,a.font=`600 8.5px ${R}`,a.textAlign=`center`,a.fillText(`HOLD`,e+18,18)}let s=V(r.p);a.strokeStyle=`rgba(255,255,255,0.75)`,a.lineWidth=1,a.setLineDash([]),a.beginPath(),a.moveTo(Math.round(s)+.5,30),a.lineTo(Math.round(s)+.5,184),a.stroke();for(let e of S){let t=e.key===`knob`?r.knob:i[e.key];a.beginPath(),a.arc(s,H(t),e.key===`knob`?2.6:2.4,0,Math.PI*2),a.fillStyle=e.color,a.strokeStyle=`rgba(10,9,12,0.9)`,a.lineWidth=1.2,a.stroke(),a.fill()}a.font=`10px ${L}`,a.textAlign=`right`,a.fillStyle=B,S.forEach((e,t)=>{let n=e.key===`knob`?r.knob:i[e.key];a.fillText(n.toFixed(3),476,38+t*15.5)});let c=this.count>8&&e.time-this.lastMotionT<P;a.font=`600 9px ${R}`,a.fillStyle=z,a.textAlign=`left`,a.letterSpacing=`1.6px`,a.fillText(c?`LIVE  ·  LAST 3 S`:`PREDICTED BEATS  ·  S AFTER THE CLICK, FROM REST`,12,227),a.letterSpacing=`0px`,c?this.drawHistory(e.time):this.drawPredicted()}drawHistory(e){let t=this.g,n=e-P;t.fillStyle=`rgba(255,244,228,0.025)`,t.fillRect(D,M,k,N);let r=[{i:6,color:`#f3e9d9`,w:1},{i:3,color:`#e9c07a`,w:1.2},{i:4,color:`#7fc8b8`,w:1.2},{i:5,color:`#ffffff`,w:1.1},{i:2,color:`#c9c3ba`,dash:!0,w:1},{i:1,color:`rgba(255,255,255,0.55)`,w:.9}];t.save(),t.beginPath(),t.rect(D,235,k,44),t.clip();for(let e of r){t.strokeStyle=e.color,t.lineWidth=e.w??1,t.setLineDash(e.dash?[3,3]:[]),t.beginPath();let r=!1;for(let i=0;i<this.count;i++){let a=(this.head-this.count+i+F)%F*I,o=this.hist[a];if(o<n)continue;let s=D+(o-n)/P*k,c=278-Math.max(0,Math.min(1,this.hist[a+e.i]))*N;r?t.lineTo(s,c):(t.moveTo(s,c),r=!0)}t.stroke()}t.restore(),t.setLineDash([]),t.font=`9px ${L}`,t.fillStyle=z,t.textAlign=`right`,t.fillText(`now`,340,289),t.textAlign=`left`,t.fillText(`−3 s`,D,289),t.font=`9.5px ${L}`,[[`p`,`rgba(255,255,255,0.6)`],[`wave`,`#e9c07a`],[`knob`,`#c9c3ba`,!0],[`flare`,`#ffffff`],[`eclipse`,`#7fc8b8`],[`theme`,`#f3e9d9`]].forEach(([e,n,r],i)=>{let a=j+i%2*64,o=245+Math.floor(i/2)*14;t.strokeStyle=n,t.lineWidth=1.4,t.setLineDash(r?[3,2.5]:[]),t.beginPath(),t.moveTo(a,o-3.5),t.lineTo(a+11,o-3.5),t.stroke(),t.setLineDash([]),t.fillStyle=`#a39a8f`,t.textAlign=`left`,t.fillText(e,a+15,o)})}drawPredicted(){let e=this.g,t=[[`totality`,`totality`,`totality`],[`diamond`,`diamond`,`diamond`],[`knob centre`,`centre`,`centre`],[`front @ knob`,`front out`,`dusk at knob`],[`screen`,`screen lit`,`light gone`],[`knob lands`,`lands`,`lands`]],n=410/t.length;e.font=`9px ${R}`,e.fillStyle=z,e.textAlign=`right`,t.forEach(([t],r)=>e.fillText(t,66+(r+1)*n-4,242));let r=(r,i,a,o)=>{e.font=`9.5px ${L}`,e.textAlign=`left`,e.fillStyle=`#e9c07a`,e.fillText(r,12,a),e.textAlign=`right`,e.fillStyle=B,t.forEach((t,r)=>{let s=i.find(e=>e.label===t[o]);e.fillText(s?s.t.toFixed(2):`—`,66+(r+1)*n-4,a)})};e.strokeStyle=`rgba(255,244,228,0.08)`,e.lineWidth=1,e.beginPath(),e.moveTo(12,247.5),e.lineTo(476,247.5),e.stroke(),r(`→ light`,this.predicted.light,261,1),r(`→ dark`,this.predicted.dark,276,2)}setVisible(e){this.el.hidden=!e}dispose(){for(let e of this.offs)e();this.el.remove()}},oe=class{ctx;dir=0;reversal=!1;beats=[];t0=0;k0=0;seen=new Set;flareMax=0;flareT=0;flareDone=!1;offs=[];constructor(e){this.ctx=e,this.offs.push(e.events.on(`toggle`,e=>this.start(e.target)),e.events.on(`settle`,()=>this.mark(`settle`,e.time())))}start(e){let t=this.ctx.state;this.dir=e===1?1:-1,this.reversal=Math.abs(t.p-(e===1?0:1))>.01,this.t0=this.ctx.time(),this.k0=t.knob,this.beats=[],this.seen.clear(),this.flareMax=0,this.flareDone=!1}mark(e,t){this.dir===0||this.seen.has(e)||(this.seen.add(e),this.beats.push({label:e,t:Math.max(0,t-this.t0)}),this.beats.sort((e,t)=>e.t-t.t))}update(e){if(this.dir===0)return;let{state:t,ch:n,time:r}=e,i=this.dir>0;Math.abs(t.knob-this.k0)>.01&&this.mark(`knob`,r),Math.abs(n.eclipse-.5)<.004&&this.mark(`totality`,r),this.flareDone||(n.flare>this.flareMax?(this.flareMax=n.flare,this.flareT=r):this.flareMax>.5&&n.flare<this.flareMax*.8&&(this.flareDone=!0,this.mark(`diamond`,this.flareT))),(i?t.knob>=.5:t.knob<=.5)&&this.mark(`centre`,r),(i?n.wave>=C.leavesKnob:n.wave<=C.leavesKnob)&&this.mark(i?`front out`:`dusk at knob`,r),(i?n.wave>=C.fullScreen:n.wave<=1e-4)&&this.mark(i?`screen lit`:`light gone`,r),(i?t.knob>=.99:t.knob<=.01)&&this.mark(`lands`,r)}dispose(){for(let e of this.offs)e()}};function se(e){let t=window.__app?.app,n={scale:1,active:!1,dispose:()=>void 0};if(e.capture||!t||typeof t.frame!=`function`)return n;let r=Object.prototype.hasOwnProperty.call(t,`frame`),i=t.frame,a=i.bind(t);return t.frame=(e,t)=>a(e*(Number.isFinite(n.scale)?Math.max(0,n.scale):1),t),n.active=!0,n.dispose=()=>{r?t.frame=i:delete t.frame,n.active=!1},n}var W=`
.eclipse-debug {
  position: fixed;
  top: 12px;
  right: 12px;
  z-index: 2147483000;
  max-height: calc(100vh - 24px);
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: thin;
  border-radius: 10px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.06);
  -webkit-backdrop-filter: blur(14px) saturate(1.1);
  backdrop-filter: blur(14px) saturate(1.1);
}
.eclipse-debug[hidden], .eclipse-debug-plot[hidden] { display: none !important; }
.eclipse-debug .lil-gui {
  --background-color: rgba(14, 12, 15, 0.84);
  --text-color: #e6ddcf;
  --title-background-color: rgba(26, 23, 21, 0.92);
  --title-text-color: #efe6d8;
  --widget-color: rgba(255, 244, 228, 0.075);
  --hover-color: rgba(255, 244, 228, 0.12);
  --focus-color: rgba(255, 244, 228, 0.17);
  --number-color: #e9c07a;
  --string-color: #b7d3a6;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Helvetica, Arial, sans-serif;
  --font-family-mono: ui-monospace, 'SF Mono', Menlo, monospace;
  --widget-height: 19px;
  --name-width: 42%;
  --slider-input-width: 30%;
  --widget-border-radius: 3px;
  --scrollbar-width: 4px;
}
.eclipse-debug .lil-gui.lil-root { width: 300px; border-radius: 10px; overflow: hidden; }
.eclipse-debug .lil-gui.lil-root > .lil-title { letter-spacing: 0.14em; text-transform: uppercase; font-weight: 600; font-size: 10.5px; }
.eclipse-debug .lil-gui .lil-gui > .lil-title { letter-spacing: 0.06em; }
.eclipse-debug .lil-gui .lil-controller.lil-disabled { opacity: 0.72; }
.eclipse-debug .ed-row {
  display: flex;
  gap: 4px;
  padding: 3px var(--padding, 4px) 3px var(--padding, 4px);
}
.eclipse-debug .ed-row button {
  flex: 1 1 0;
  min-width: 0;
  height: 21px;
  border: 0;
  border-radius: 3px;
  background: rgba(255, 244, 228, 0.08);
  color: #efe6d8;
  font: 500 10.5px/21px var(--font-family);
  letter-spacing: 0.02em;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.eclipse-debug .ed-row button:hover { background: rgba(255, 244, 228, 0.14); }
.eclipse-debug .ed-row button:active { background: rgba(233, 192, 122, 0.28); }
.eclipse-debug .ed-row button.ed-on { background: rgba(233, 192, 122, 0.26); color: #fff3df; }
.eclipse-debug .ed-readouts {
  padding: 4px 8px 8px 8px;
  font: 10.5px/1.45 var(--font-family-mono);
  color: #d9d0c2;
  font-variant-numeric: tabular-nums;
}
.eclipse-debug .ed-section {
  margin: 6px 0 2px;
  font: 600 9px/1.2 var(--font-family);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #8b8278;
}
.eclipse-debug .ed-grid { display: grid; grid-template-columns: 64px 1fr 58px; align-items: center; column-gap: 6px; }
.eclipse-debug .ed-k { color: #a39a8f; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.eclipse-debug .ed-v { text-align: right; color: #efe6d8; white-space: nowrap; }
.eclipse-debug .ed-bar { position: relative; height: 4px; border-radius: 2px; background: rgba(255, 244, 228, 0.07); overflow: hidden; }
.eclipse-debug .ed-bar > i { position: absolute; left: 0; top: 0; bottom: 0; width: 0; border-radius: 2px; background: #cfc6b8; }
.eclipse-debug .ed-bar.ed-signed > i { left: 50%; }
.eclipse-debug .ed-beats { margin-top: 3px; color: #cfc6b8; white-space: normal; word-break: normal; }
.eclipse-debug .ed-beats b { color: #e9c07a; font-weight: 500; }
.eclipse-debug .ed-note { padding: 2px 8px 6px; font: 10px/1.4 var(--font-family); color: #8b8278; }
.eclipse-debug-toast {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 2147483001;
  padding: 8px 12px;
  border-radius: 8px;
  background: rgba(20, 18, 17, 0.92);
  color: #efe6d8;
  font: 500 11px/1.3 -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif;
  letter-spacing: 0.02em;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.07);
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.18s ease, transform 0.18s ease;
  pointer-events: none;
}
.eclipse-debug-toast.ed-show { opacity: 1; transform: none; }
.eclipse-debug-plot {
  position: fixed;
  left: 12px;
  bottom: 12px;
  z-index: 2147483000;
  border-radius: 10px;
  background: rgba(13, 11, 14, 0.8);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.06);
  -webkit-backdrop-filter: blur(14px) saturate(1.1);
  backdrop-filter: blur(14px) saturate(1.1);
  touch-action: none;
  user-select: none;
}
.eclipse-debug-plot canvas { display: block; cursor: ew-resize; }
`,G=0,K=null;function ce(){G++,K||(K=document.createElement(`style`),K.dataset.eclipse=`debug`,K.textContent=W,document.head.appendChild(K));let e=!1;return()=>{e||(e=!0,G--,G<=0&&K&&(K.remove(),K=null,G=0))}}var le=`eclipse-debug-remember`,q=`eclipse-debug-tweaks`,ue=e=>typeof e==`object`&&!!e&&e.isColor===!0&&typeof e.getHexString==`function`,de=e=>typeof e==`object`&&!!e&&typeof e.x==`number`&&typeof e.y==`number`,fe={choreo:`Choreography`},pe=e=>fe[e]??e.charAt(0).toUpperCase()+e.slice(1),me=[{folder:`choreo/pace`,target:a,key:`paceGlide`,min:.3,max:4,step:.01,label:`glide (p/s)`},{folder:`choreo/pace`,target:a,key:`paceHold`,min:.05,max:1.5,step:.005,label:`hold (p/s)`},{folder:`choreo/pace`,target:a,key:`paceOut`,min:.3,max:4,step:.01,label:`light (p/s)`},{folder:`choreo/pace`,target:n,key:`holdFrom`,min:.2,max:.6,step:.001,label:`hold from (p)`},{folder:`choreo/pace`,target:n,key:`holdTo`,min:.3,max:.7,step:.001,label:`hold to (p)`},{folder:`choreo/pace`,target:a,key:`holdEaseIn`,min:.005,max:.3,step:.001,label:`ease into hold`},{folder:`choreo/pace`,target:a,key:`holdEaseOut`,min:.005,max:.3,step:.001,label:`ease out of hold`},{folder:`choreo/pace`,target:a,key:`accel`,min:2,max:60,step:.5,label:`servo rate`},{folder:`choreo/pace`,target:a,key:`maxAccel`,min:2,max:80,step:.5,label:`max accel`},{folder:`choreo/pace`,target:a,key:`paceLead`,min:0,max:.2,step:.005,label:`pace look-ahead s`},{folder:`choreo/pace`,target:a,key:`landOmega`,min:1,max:20,step:.1,label:`landing ω`},{folder:`choreo/timing`,target:a,key:`knobOmega`,min:6,max:40,step:.5,label:`knob ω`},{folder:`choreo/timing`,target:a,key:`knobZeta`,min:.2,max:1.2,step:.01,label:`knob ζ`},{folder:`choreo/timing`,target:a,key:`knobLead`,min:0,max:.2,step:.005,label:`knob lead s`},{folder:`choreo/timing`,target:a,key:`reducedOmega`,min:4,max:30,step:.5,label:`reduced ω`},{folder:`choreo/timing`,target:a,key:`omega`,min:1,max:8,step:.05,label:`fallback p spring ω`},{folder:`choreo/timing`,target:a,key:`demoHold`,min:.5,max:6,step:.1,label:`demo hold s`},{folder:`choreo/knob`,target:n,key:`knobStart`,min:0,max:.3,step:.001},{folder:`choreo/knob`,target:n,key:`knobEnd`,min:.7,max:1,step:.001},{folder:`choreo/knob`,target:n,key:`knobCentre`,min:.2,max:.8,step:.001},{folder:`choreo/knob`,target:n,key:`knobHold`,min:0,max:.9,step:.01},{folder:`choreo/knob`,target:n,key:`knobEdge`,min:0,max:2,step:.01},{folder:`choreo/eclipse`,target:n,key:`umbraStart`,min:0,max:.4,step:.001},{folder:`choreo/eclipse`,target:n,key:`ringSet`,min:.2,max:.6,step:.001,label:`ring set (hairline)`},{folder:`choreo/eclipse`,target:n,key:`totalityStart`,min:.2,max:.6,step:.001},{folder:`choreo/eclipse`,target:n,key:`totalityEnd`,min:.3,max:.7,step:.001},{folder:`choreo/eclipse`,target:n,key:`sunFull`,min:.5,max:1,step:.001},{folder:`choreo/flare`,target:n,key:`flareP`,min:.3,max:.7,step:.001},{folder:`choreo/flare`,target:n,key:`flareRise`,min:.002,max:.15,step:5e-4},{folder:`choreo/flare`,target:n,key:`flareFall`,min:.005,max:.2,step:.001},{folder:`choreo/flare`,target:n,key:`flareBeads`,min:.001,max:.15,step:.001,label:`beads span`},{folder:`choreo/flare`,target:n,key:`flareBeadsLevel`,min:0,max:.9,step:.01,label:`beads level`},{folder:`choreo/flare`,target:n,key:`flareReduced`,min:0,max:1,step:.01},{folder:`choreo/light`,target:n,key:`waveStart`,min:.3,max:.8,step:.001},{folder:`choreo/light`,target:n,key:`waveEnd`,min:.7,max:1,step:.001},{folder:`choreo/light`,target:n,key:`waveEaseIn`,min:.01,max:.6,step:.005},{folder:`choreo/light`,target:n,key:`waveBurst`,min:0,max:1,step:.01},{folder:`choreo/light`,target:n,key:`waveTail`,min:.2,max:1,step:.01},{folder:`choreo/pace`,target:a,key:`landEngage`,min:.5,max:1.5,step:.01,label:`landing engage`},{folder:`choreo/light`,target:n,key:`themeFrom`,min:0,max:.8,step:.005},{folder:`choreo/light`,target:n,key:`themeTo`,min:.1,max:1,step:.005},{folder:`choreo/sun · stars`,target:n,key:`raysStart`,min:.3,max:.95,step:.001},{folder:`choreo/sun · stars`,target:n,key:`raysEnd`,min:.4,max:1,step:.001},{folder:`choreo/sun · stars`,target:n,key:`glowFrom`,min:0,max:.6,step:.001},{folder:`choreo/sun · stars`,target:n,key:`glowTo`,min:.1,max:.8,step:.001},{folder:`choreo/sun · stars`,target:n,key:`glowCoolFrom`,min:0,max:1,step:.005},{folder:`choreo/sun · stars`,target:n,key:`glowCoolPow`,min:.5,max:8,step:.05},{folder:`choreo/sun · stars`,target:n,key:`starsFrom`,min:0,max:1,step:.005},{folder:`choreo/sun · stars`,target:n,key:`starsTo`,min:0,max:1,step:.005},{folder:`choreo/sun · stars`,target:n,key:`energyPow`,min:.2,max:2,step:.01}];async function he(e){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(e),!0}catch{}try{let t=document.createElement(`textarea`);t.value=e,t.setAttribute(`readonly`,``),t.style.cssText=`position:fixed;left:-9999px;top:0;opacity:0`,document.body.appendChild(t),t.select();let n=document.execCommand(`copy`);return t.remove(),n}catch{return!1}}function ge(e){try{return sessionStorage.getItem(e)}catch{return null}}function J(e,t){try{t===null?sessionStorage.removeItem(e):sessionStorage.setItem(e,t)}catch{}}var _e=class{el;cells=new Map;beatsEl;infoEl;lastBeats=``;lastInfo=``;constructor(){this.el=document.createElement(`div`),this.el.className=`ed-readouts`,this.infoEl=document.createElement(`div`),this.infoEl.className=`ed-k`,this.el.appendChild(this.infoEl),this.section(`state`);let e=this.grid();this.row(e,`target`,`target`),this.row(e,`p`,`p`,`#ffffff`),this.row(e,`pVel`,`p vel`,`#ffffff`,!0),this.row(e,`knob`,`knob`,`#c9c3ba`),this.row(e,`knobVel`,`knob vel`,`#c9c3ba`,!0),this.row(e,`press`,`press`),this.row(e,`hover`,`hover`),this.row(e,`focus`,`focus`),this.row(e,`pointerActive`,`pointer`),this.row(e,`flags`,`flags`),this.section(`channels`);let t=this.grid();for(let e of S)e.key!==`knob`&&this.row(t,e.key,e.label,e.color);this.section(`beats · s after click`),this.beatsEl=document.createElement(`div`),this.beatsEl.className=`ed-beats`,this.el.appendChild(this.beatsEl)}section(e){let t=document.createElement(`div`);t.className=`ed-section`,t.textContent=e,this.el.appendChild(t)}grid(){let e=document.createElement(`div`);return e.className=`ed-grid`,this.el.appendChild(e),e}row(e,t,n,r,i=!1){let a=document.createElement(`div`);a.className=`ed-k`,a.textContent=n;let o=document.createElement(`div`),s;t!==`target`&&t!==`flags`&&(o.className=i?`ed-bar ed-signed`:`ed-bar`,s=document.createElement(`i`),r&&(s.style.background=r),o.appendChild(s));let c=document.createElement(`div`);c.className=`ed-v`,e.append(a,o,c),this.cells.set(t,{val:c,bar:s,last:``,lastW:``,signed:i})}set(e,t,n=0){let r=this.cells.get(e);if(!r||(t!==r.last&&(r.val.textContent=t,r.last=t),!r.bar))return;let i=Math.max(-1,Math.min(1,n)),a;r.signed?(a=`${(Math.abs(i)*50).toFixed(1)}%|${i<0?`l`:`r`}`,a!==r.lastW&&(r.bar.style.width=`${(Math.abs(i)*50).toFixed(1)}%`,r.bar.style.left=i<0?`${(50-Math.abs(i)*50).toFixed(1)}%`:`50%`,r.lastW=a)):(a=`${(Math.max(0,i)*100).toFixed(1)}%`,a!==r.lastW&&(r.bar.style.width=a,r.lastW=a))}setBeats(e){e!==this.lastBeats&&(this.lastBeats=e,this.beatsEl.innerHTML=e)}setInfo(e){e!==this.lastInfo&&(this.lastInfo=e,this.infoEl.textContent=e)}};function ve(e){let t=ce(),r=[],i=document.body,o=document.createElement(`div`);o.className=`eclipse-debug`,i.appendChild(o);let s=new ne({container:o,title:`Eclipse · debug`,width:300}),c=document.createElement(`div`);c.className=`eclipse-debug-toast`,i.appendChild(c);let l=0,u=e=>{c.textContent=e,c.classList.add(`ed-show`),window.clearTimeout(l),l=window.setTimeout(()=>c.classList.remove(`ed-show`),1800)},d=new ae(i),f=new oe(e),p=se(e),m={p:e.state.p,hold:!1,timeScale:1,loop:!1},h=null,g=0,_=-1,v=s.addFolder(`Timeline`),y=t=>{m.p=Math.min(1,Math.max(0,t)),m.hold=!0,h=null,e.api.scrub({p:m.p}),te.updateDisplay(),ee.updateDisplay()},b=()=>{m.hold=!1,e.api.scrub(null),te.updateDisplay()},ee=v.add(m,`p`,0,1,.001).name(`scrub p`).decimals(3).onChange(e=>y(e)),te=v.add(m,`hold`).name(`hold pose`).onChange(e=>e?y(m.p):b()),x=(e,t)=>{let n=document.createElement(`div`);n.className=`ed-row`;let r=t.map(([e,t,r])=>{let i=document.createElement(`button`);return i.type=`button`,i.textContent=e,r&&(i.title=r),i.addEventListener(`click`,e=>{e.preventDefault(),t()}),n.appendChild(i),i});return e.$children.appendChild(n),r},C=t=>{b(),e.api.setTarget(t,{source:`debug`})},re=t=>{b(),e.api.setTarget(t===1?0:1,{instant:!0,source:`debug`}),h=t,g=0};x(v,[[`◀ dark`,()=>C(0),`Animate to dark`],[`toggle`,()=>(b(),e.api.toggle(`debug`)),`Toggle (same as D)`],[`light ▶`,()=>C(1),`Animate to light`],[`release`,()=>b(),`Release the scrub hold`]]);let[,,T]=x(v,[[`replay → light`,()=>re(1),`Jump to dark, then play dark → light`],[`replay → dark`,()=>re(0),`Jump to light, then play light → dark`],[`loop`,()=>E(!m.loop),`Keep toggling (demo loop)`]]),E=t=>{m.loop=t,T.classList.toggle(`ed-on`,t),t&&Math.abs(e.state.p-e.state.target)<.002&&(_=e.time()+a.demoHold)};if(r.push(e.events.on(`settle`,()=>{m.loop&&(_=e.time()+a.demoHold)})),p.active){let e=v.add(m,`timeScale`,0,2,.01).name(`time scale`).decimals(2).onChange(e=>p.scale=e),t=t=>{m.timeScale=t,p.scale=t,e.updateDisplay()};x(v,[[`pause`,()=>t(0),`Freeze scene time`],[`×0.1`,()=>t(.1)],[`×0.25`,()=>t(.25)],[`×0.5`,()=>t(.5)],[`×1`,()=>t(1)]])}else{let e=document.createElement(`div`);e.className=`ed-note`,e.textContent=`capture mode: time is stepped by the shot tool (time scale off)`,v.$children.appendChild(e)}let D=new _e;v.$children.appendChild(D.el),d.onScrub=e=>y(e),d.onRelease=()=>b();let O=new Map,k=null,A=e=>{let t=O.get(e);if(t)return t;let n=s,r=``;for(let t of e.split(`/`).filter(Boolean)){r=r?`${r}/${t}`:t;let e=O.get(r);e||(e=n.addFolder(pe(t)),e.close(),n===s&&k&&s.$children.insertBefore(e.domElement,k),O.set(r,e)),n=e}return n},j=new Map,M=new Set,N=!1,P=e=>{if(j.has(e))return;let t=e.target,n=t[e.key],r=e.label??e.key,i=A(e.folder||`misc`),a=[];try{if(e.options)a.push(i.add(t,e.key,e.options));else if(ue(n))a.push(i.addColor({get hex(){return`#${n.getHexString()}`},set hex(e){n.set(e)}},`hex`));else if(e.color&&(typeof n==`number`||typeof n==`string`))a.push(i.addColor(t,e.key));else if(typeof n==`number`){let n=i.add(t,e.key);e.min!==void 0&&n.min(e.min),e.max!==void 0&&n.max(e.max),e.step!==void 0&&n.step(e.step),a.push(n)}else if(typeof n==`boolean`||typeof n==`string`)a.push(i.add(t,e.key));else if(de(n))for(let t of[`x`,`y`,`z`,`w`]){if(typeof n[t]!=`number`)continue;let o=i.add(n,t).name(`${r}.${t}`);e.min!==void 0&&o.min(e.min),e.max!==void 0&&o.max(e.max),e.step!==void 0&&o.step(e.step),a.push(o)}else{console.warn(`[eclipse:debug] tweak ${e.folder}/${r}: unsupported value`,n);return}}catch(t){console.warn(`[eclipse:debug] tweak ${e.folder}/${r} failed`,t);return}for(let n of a)a.length===1&&n.name(r),n.onChange(()=>{e.onChange?.(t[e.key]),N=!0}),e.readonly&&n.disable(),(e.readonly||e.listen)&&M.add(n);j.set(e,a)},F=e=>{let t=j.get(e);if(t){for(let e of t)M.delete(e),e.destroy();j.delete(e)}},I=()=>{for(let e of j.values())for(let t of e)t.updateDisplay()};A(`choreo`);for(let t of e.tweaks.list)P(t);r.push(e.tweaks.onAdd(e=>P(e))),r.push(e.tweaks.onRemove(e=>F(e)));let L=me.map(t=>e.tweaks.add({...t}));r.push(()=>L.forEach(e=>e()));let R=s.addFolder(`Layers`);R.close(),k=R.domElement;let z=e=>e.name.startsWith(`underlay:`),B=(e,t)=>{let n=[];return e.traverse(r=>{r!==e&&r.renderOrder===t&&n.push(r)}),n},V=[{label:`silk (bgScreen)`,objects:()=>[e.scenes.bgScreen]},{label:`bgWorld`,objects:()=>[e.scenes.bgWorld]},{label:`backdrop · all`,objects:()=>e.scenes.backdrop.children.filter(e=>!z(e))},{label:`· 5 silk shadow`,objects:()=>B(e.roots.backdrop,5)},{label:`· 10 track floor`,objects:()=>B(e.roots.backdrop,10)},{label:`· 20 lightplay`,objects:()=>B(e.roots.backdrop,20)},{label:`· 30 rim + icons`,objects:()=>B(e.roots.backdrop,30)},{label:`· 40 celestial`,objects:()=>B(e.roots.backdrop,40)},{label:`glass (knob)`,objects:()=>e.scenes.glass.children.filter(e=>!z(e))},{label:`overlay`,objects:()=>[e.scenes.overlay]}],H={};for(let e of V)H[e.label]=!0,R.add(H,e.label);let U=new Map,W={},G=new Map,K=new Map,fe=0,ve=()=>{let t=e.composer.passes;t.length!==fe&&(fe=t.length,t.forEach((e,t)=>{if(t===0||[...G.values()].includes(e))return;let n=`post · ${e.name||e.constructor.name||`pass ${t}`}`,r=n;for(let e=2;G.has(r);e++)r=`${n} ${e}`;G.set(r,e),W[r]=!0,R.add(W,r)}))};ve();let ye=()=>{let e=new Set;for(let t of V)if(!H[t.label])for(let n of t.objects())e.add(n);for(let[t,n]of U)e.has(t)||(t.visible=n,U.delete(t));for(let t of e)U.has(t)||U.set(t,t.visible),t.visible=!1;for(let[e,t]of G)W[e]?K.has(t)&&(t.enabled=K.get(t)??!0,K.delete(t)):(K.has(t)||K.set(t,t.enabled),t.enabled=!1)},Y=s.addFolder(`Settings`);Y.close();let X={remember:ge(le)===`1`,plot:!0};x(Y,[[`copy settings`,()=>void be(),`Copy every tweak value as JSON`],[`paste…`,()=>Se(),`Apply a JSON snapshot`],[`reset all`,()=>Ce(),`Reset every tweak to its initial value`]]),x(Y,[[`copy choreo (TS)`,()=>void xe(),`Copy TIMING + CURVES as TypeScript for src/core/choreo.ts`]]),Y.add(X,`remember`).name(`remember (tab)`).onChange(t=>{J(le,t?`1`:null),J(q,t?JSON.stringify(e.tweaks.snapshot()):null)}),Y.add(X,`plot`).name(`curve plot`).onChange(e=>d.setVisible(e));async function be(){let t=e.tweaks.snapshot(),n=Object.values(t).reduce((e,t)=>e+Object.keys(t).length,0),r=JSON.stringify(t,null,2);console.info(`[eclipse:debug] settings (${n})\n${r}`);let i=await he(r);u(i?`Copied ${n} settings as JSON`:`Clipboard blocked — JSON logged to the console`)}async function xe(){let e=e=>Object.entries(e).map(([e,t])=>`  ${e}: ${Number(t.toFixed(4))},`).join(`
`),t=`export const TIMING = {\n${e(a)}\n};\n\nexport const CURVES = {\n${e(n)}\n};\n`;console.info(`[eclipse:debug] choreography\n${t}`);let r=await he(t);u(r?`Copied TIMING + CURVES as TypeScript`:`Clipboard blocked — logged to the console`)}function Se(){let t=window.prompt(`Paste settings JSON (from "copy settings")`);if(t)try{let n=e.tweaks.apply(JSON.parse(t));I(),N=!0,u(`Applied ${n} settings`)}catch(e){u(`Could not parse that JSON`),console.warn(`[eclipse:debug] paste failed`,e)}}function Ce(){for(let e of O.values())e.reset(!1);N=!0,u(`Reset to initial values`)}if(X.remember){let t=ge(q);if(t)try{let n=JSON.parse(t);e.tweaks.apply(n),I(),r.push(e.tweaks.onAdd(t=>{let r=n[t.folder]?.[e.tweaks.id(t).slice(t.folder.length+1)];if(r!==void 0&&e.tweaks.set(t,r))for(let e of j.get(t)??[])e.updateDisplay()}))}catch{J(q,null)}}let we=e=>{if(e.key!=="`"&&e.code!==`Backquote`||e.metaKey||e.ctrlKey||e.altKey)return;let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&(o.hidden=!o.hidden,d.setVisible(!o.hidden&&X.plot))};window.addEventListener(`keydown`,we),r.push(()=>window.removeEventListener(`keydown`,we));let Z=(window.__app?.errors??[]).length;r.push(e.events.on(`error`,()=>Z++));let Q=0,$=0,Te=null,Ee=``;return{name:`debug`,phase:`output`,update(t){$++;let r=t.state,i=t.ch;if(h!==null&&++g>=2&&(e.api.setTarget(h,{source:`debug`}),h=null),m.loop&&_>=0&&t.time>=_&&Math.abs(r.p-r.target)<.002&&(_=-1,e.api.toggle(`debug`)),f.update(t),ve(),(U.size>0||K.size>0||Object.values(H).includes(!1)||Object.values(W).includes(!1))&&ye(),!m.hold&&Math.abs(m.p-r.p)>1e-5&&(m.p=r.p,ee.updateDisplay()),d.holding=m.hold,$%30==1){let e=document.querySelector(`.eq-hud`),t=e&&e.offsetParent!==null?e.getBoundingClientRect().height:0,n=t>0?`${Math.round(t+26)}px`:``;d.el.style.bottom!==n&&(d.el.style.bottom=n)}if(!o.hidden&&X.plot&&d.update(t),!o.hidden&&(t.capture||$%2==0)){let o=p.active&&p.scale>0?t.dt/p.scale:t.dt;o>0&&(Q=Q?Q*.92+1/o*.08:1/o);let s=e.quality;D.setInfo(`${t.capture?`capture`:p.active&&p.scale===0?`paused`:`${Math.round(Q)} fps${p.active&&p.scale!==1?` · ×${p.scale}`:``}`} · ${s.tier} · dpr ${s.dpr.toFixed(2)} · bg ${s.bgScale.toFixed(2)}${Z?` · ⚠ ${Z} error${Z>1?`s`:``}`:``}`),D.set(`target`,r.target===1?`light`:`dark`),D.set(`p`,r.p.toFixed(4),r.p),D.set(`pVel`,r.pVel.toFixed(3),r.pVel/3),D.set(`knob`,r.knob.toFixed(4),r.knob),D.set(`knobVel`,r.knobVel.toFixed(3),r.knobVel/6),D.set(`press`,r.press.toFixed(3),r.press),D.set(`hover`,r.hover.toFixed(3),r.hover),D.set(`focus`,r.focus.toFixed(3),r.focus),D.set(`pointerActive`,`${r.pointer.x.toFixed(2)},${r.pointer.y.toFixed(2)}`,r.pointerActive);let c=[r.dragging&&`drag`,r.reducedMotion&&`reduced`,r.muted&&`muted`,m.hold&&`hold`].filter(Boolean);D.set(`flags`,c.length?c.join(` · `):`—`);for(let e of S)e.key!==`knob`&&D.set(e.key,i[e.key].toFixed(3),i[e.key]);if(f.dir!==0&&f.beats.length>0)D.setBeats(`${f.dir>0?`→ light`:`→ dark`}${f.reversal?` (reversal)`:``}: ${ie(f.beats)}`);else{let e=`${Object.values(n).join(`,`)}|${Object.values(a).join(`,`)}`;(Te===null||e!==Ee)&&(Ee=e,Te=`predicted → light: ${ie(w(!0).filter(e=>e.label!==`knob`))}<br>predicted → dark: ${ie(w(!1).filter(e=>e.label!==`knob`))}`),D.setBeats(Te)}}if(M.size>0&&(t.capture||$%3==0))for(let e of M)e.updateDisplay();N&&(N=!1,X.remember&&J(q,JSON.stringify(e.tweaks.snapshot())))},dispose(){for(let e of r)e();for(let[e,t]of U)e.visible=t;U.clear();for(let[e,t]of K)e.enabled=t;K.clear(),m.hold&&e.api.scrub(null),p.dispose(),f.dispose(),d.dispose(),s.destroy(),o.remove(),window.clearTimeout(l),c.remove(),t()}}}export{ve as createDebugPanel};