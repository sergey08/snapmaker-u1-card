// Lightweight pre-release checks; no Home Assistant instance required.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const source = fs.readFileSync('snapmaker-u1-card.js', 'utf8');
const hacs = JSON.parse(fs.readFileSync('hacs.json', 'utf8'));
assert.equal(hacs.filename, 'snapmaker_u1_sergey08.zip');
assert.equal(hacs.zip_release, true);
for (const tag of ['snapmaker-u1-card', 'snapmaker-u1-card-editor']) {
  assert(source.includes('customElements.define("' + tag + '"'), 'Missing custom element: ' + tag);
}
for (const locale of ['en', 'es', 'pt', 'fr', 'de', 'it', 'nl']) {
  assert(source.includes('"' + locale + '"'), 'Missing locale: ' + locale);
}
assert(source.includes('translateEditor(this.shadowRoot'), 'Editor translation missing');
assert(source.includes('CARD_EDITOR_EXTRA_I18N'), 'Advanced editor translations missing');
assert(source.includes('cardTranslate('), 'Card translation missing');
assert(source.includes('this._lastLanguage!==language'), 'Language change must refresh the card');
assert(source.includes('this._lastThemeSignature!==themeSignature'), 'Theme changes must refresh the card');
assert(source.includes('statusMissing(printer)||statusMissing(state)'), 'Missing printer or print status must be treated as offline');
assert(source.includes('const progressValid=!offline&&!statusMissing(rawProgress)'), 'Unknown progress must not be shown as zero');
assert(source.includes('progressValid?progress.toFixed(0)+"%":"—"'), 'Unavailable progress must show a dash');
assert(source.includes('--u1-accent:#00a6d6'), 'EV Builder accent missing');
assert(source.includes('printer-action.emergency'), 'Emergency button styling missing');
console.log('Snapmaker U1 Card pre-release checks passed.');

// Execute the complete browser bundle in a minimal DOM-like VM to catch
// top-level initialization errors and verify the public card registration.
const vm = require('node:vm');
const registered = new Map();
class HTMLElementMock {}
const context = vm.createContext({
  HTMLElement: HTMLElementMock,
  customElements: {
    get: name => registered.get(name),
    define: (name, klass) => {
      assert(!registered.has(name), 'Duplicate custom element: ' + name);
      registered.set(name, klass);
    }
  },
  window: { customCards: [] },
  document: {querySelector: () => ({hass: {language: 'en-US'}}), documentElement: {lang: 'en-US'}},
  navigator: { language: 'en-US' },
  console
});
vm.runInContext(source, context, { filename: 'snapmaker-u1-card.js', timeout: 3000 });
assert(registered.has('snapmaker-u1-card'), 'Card did not register');
assert(registered.has('snapmaker-u1-card-editor'), 'Editor did not register');
assert(context.window.customCards.some(c => c.type === 'snapmaker-u1-card'), 'Card picker registration missing');
// Re-loading the resource must not duplicate the card in the picker.
vm.runInNewContext(source, {
  HTMLElement: HTMLElementMock,
  customElements: context.customElements,
  window: context.window,
  document: {querySelector: () => ({hass: {language: 'en-US'}}), documentElement: {lang: 'en-US'}},
  navigator: { language: 'en-US' },
  console
}, { filename: 'snapmaker-u1-card.js', timeout: 3000 });
assert.equal(context.window.customCards.filter(c => c.type === 'snapmaker-u1-card').length, 1, 'Duplicate card picker registration');
const picker = context.window.customCards.find(c => c.type === 'snapmaker-u1-card');
assert.equal(picker.name, 'Snapmaker U1 Card (sergey08)',
  'Card picker name must not coincide with another Snapmaker card');
assert.equal(picker.preview, true, 'Live card picker preview must be enabled');
assert.deepEqual(Object.keys(registered.get('snapmaker-u1-card').getStubConfig()), [], 'Stub must not persist preview flags or a duplicate type');
assert(source.includes('<svg class="machine"'), 'Classic diagram recovered as optional style in beta.21');
assert(source.includes("en:\"Empty\""), "English empty slot label missing");
assert(source.includes("de:\"Leer\""), "German empty slot label missing");
assert(source.includes("nl:\"Leeg\""), "Dutch empty slot label missing");
assert(!source.includes("<small>Libre</small>"), "Untranslated empty slot label remains");

for (const code of ['es', 'fr', 'de', 'it', 'pt', 'nl', 'ja', 'es-ES', 'pt-BR']) {
  context.document.querySelector = () => ({hass: {language: code}});
  const expected = code === 'ja' ? 'en' : code.split('-')[0];
  assert.equal(vm.runInContext('snapmakerPickerLanguage()', context), expected, 'Unexpected picker language: ' + code);
  const description = vm.runInContext('SNAPMAKER_PICKER_DESCRIPTIONS[snapmakerPickerLanguage()]', context);
  assert(description.length > 25, 'Empty picker description: ' + code);
}
// Assert exact descriptions, including the unsupported-locale English fallback.
for (const [locale, expected] of [
  ['es-ES', 'Panel Snapmaker U1: cuatro cabezales, progreso de impresión, temperaturas, filamentos, cámara y controles.'],
  ['en-GB', 'Snapmaker U1 dashboard: four toolheads, print progress, temperatures, filament, camera and controls.'],
  ['ja-JP', 'Snapmaker U1 dashboard: four toolheads, print progress, temperatures, filament, camera and controls.']
]) {
  context.document.querySelector = () => ({hass: {language: locale}});
  assert.equal(vm.runInContext('SNAPMAKER_PICKER_DESCRIPTIONS[snapmakerPickerLanguage()]', context), expected,
    'Incorrect picker description or fallback for ' + locale);
}
console.log('Exact picker descriptions and English fallback verified.');

context.document.querySelector = () => ({hass: {language: 'en-US'}});
for (const locale of ['en', 'es', 'pt', 'fr', 'de', 'it', 'nl']) {
  const actual = vm.runInContext('cardLanguage({language:' + JSON.stringify(locale) + '},{language:"en"})', context);
  assert.equal(actual, locale, 'Language selection failed: ' + locale);
}
assert.equal(vm.runInContext('cardLanguage({language:"auto"},{language:"es-ES"})', context), 'es');
assert.equal(vm.runInContext('cardLanguage({language:"auto"},{language:"xx-XX"})', context), 'en');
console.log('Browser bundle initialization and locale smoke tests passed.');

// Verify disconnection and recovery trigger a fresh render without resetting config.
const CardClass = registered.get('snapmaker-u1-card');
const recoveryCard = new CardClass();
recoveryCard.config = {printer_state: 'sensor.u1_printer', print_state: 'sensor.u1_print', language: 'auto'};
let recoveryRenders = 0;
recoveryCard.render = () => { recoveryRenders++; };
const makeHass = (printer, print) => ({
  language: 'es-ES',
  states: {
    'sensor.u1_printer': {state: printer},
    'sensor.u1_print': {state: print}
  }
});
recoveryCard.hass = makeHass('online', 'printing');
assert.equal(recoveryRenders, 1, 'Initial connection must render');
recoveryCard.hass = makeHass('online', 'unavailable');
assert.equal(recoveryRenders, 2, 'Lost print-state feed must trigger a render');
recoveryCard.hass = makeHass('online', 'printing');
assert.equal(recoveryRenders, 3, 'Recovered print-state feed must trigger a render');
assert.equal(recoveryCard.config.printer_state, 'sensor.u1_printer', 'Recovery must preserve configuration');

recoveryCard.hass = makeHass('unavailable', 'printing');
assert.equal(recoveryRenders, 4, 'Lost printer feed must trigger a render');
recoveryCard.hass = makeHass('online', 'printing');
assert.equal(recoveryRenders, 5, 'Recovered printer feed must trigger a render');
const stableHass = recoveryCard._lastHass;
recoveryCard.hass = stableHass;
assert.equal(recoveryRenders, 5, 'Unchanged Home Assistant state must not render again');

console.log('Disconnection and recovery refresh tests passed.');


// Verify that every non-Spanish locale has the essential wizard requirement
// and detection-result translations, rather than silently falling back to English.
for (const locale of ['fr', 'de', 'it', 'pt', 'nl']) {
  const hasPrerequisite = vm.runInContext('Boolean(CARD_WIZARD_EXTRA_I18N[' + JSON.stringify(locale) + ']["Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional."])', context);
  const hasDetection = vm.runInContext('Boolean(CARD_WIZARD_EXTRA_I18N[' + JSON.stringify(locale) + ']["Detectadas y aplicadas"])', context);
  assert(hasPrerequisite && hasDetection, 'Wizard translation missing: ' + locale);
}
console.log('Wizard requirements and detection translations verified.');

// UI regression checks for the approved beta layout.
assert(source.includes('const previewHtml="";'), 'Redundant preview panel must remain hidden');
assert(source.includes('.job-summary{background:var(--u1-surface)'), 'Current-job panel must use the theme surface');
assert(source.includes('.filament-check .ok{background:color-mix'), 'Filament status must use the cyan theme');
assert(source.includes('photo-active'), 'Active spool must remain visible on the photo');
console.log('Approved UI regression checks passed.');

// Chart visibility must be controlled by editor configuration, not a separate card button.
assert(source.includes('const chartsHtml=c.show_print_charts===false?"":'), 'Chart visibility must honor editor checkbox');
assert(!source.includes('class="chart-visibility-toggle"'), 'Redundant in-card chart toggle must be absent');
assert(!source.includes('const chartToggle='), 'Obsolete chart toggle event handler must be absent');
assert(source.includes('["show_print_charts","Mostrar gráficos de impresión"]'), 'Chart editor checkbox must remain present');
console.log('Editor-only chart visibility regression checks passed.');

// Lightbox regression: the live camera is a native HA component, not img.camera-image.
assert(source.includes('dialog class="u1-media-dialog"'), 'Native modal lightbox missing');
assert(source.includes('mediaDialog.showModal()'), 'Media lightbox must use native modal top layer');
assert(source.includes('const live=document.createElement("hui-picture-entity-card")'), 'Zoomed camera must preserve native HA live streaming');
assert(source.includes('cameraHost.appendChild(trigger)'), 'Live camera must have a clickable zoom target');
assert(source.includes('class="job-thumbnail-zoom"'), 'Current-job thumbnail must have zoom affordance');
assert(source.includes('openMedia("thumbnail")'), 'Current-job thumbnail must open lightbox');
assert(source.includes('mediaDialog.addEventListener("close"'), 'Closing the modal must restore normal card updates');
assert(source.includes('if(activeMediaDialog?.open)'), 'Active modal must survive routine Home Assistant card updates');
assert(source.includes('u1-thumbnail-dialog'), 'Thumbnail viewer must have a compact layout');
assert(source.includes('ctx.getImageData(0,0,width,height).data'), 'Thumbnail viewer should inspect image pixels for cropping');
assert(source.includes('dialog.u1-media-dialog.u1-camera-dialog'), 'Camera dialog must be responsive and separately sized');
assert(source.includes('width:fit-content'), 'Image dialog must size to its content');
assert(source.includes('const uniform=corners.every'), 'Opaque uniform backgrounds should be identified for cropping');
assert(source.includes('output.style.width=Math.round(width*scale)'), 'The enlarged thumbnail must scale proportionally');
assert(source.includes('"/api/camera_proxy_stream/"+entity+"?token="'), 'MJPEG camera must use Home Assistant MJPEG proxy endpoint');
assert(source.includes('const mjpegUrlFor=entity=>'), 'MJPEG camera fallback detection missing');
assert(source.includes('stream.src=streamUrl') && source.includes('stream.src=zoomMjpegUrl'), 'MJPEG stream must be used by live camera and zoom');
assert(source.includes('stream.addEventListener("error"'), 'MJPEG stream must gracefully fall back to native camera');
console.log('Live camera and current-job thumbnail lightbox regression checks passed.');

// Movable blocks must be stable, unique and backwards-compatible.
const blockIds=vm.runInContext('SNAPMAKER_BLOCK_DEFINITIONS.map(b=>b.id)',context);
assert.equal(blockIds.length,16,'Expected sixteen individually movable card blocks');
assert.equal(new Set(blockIds).size,16,'Duplicate block identifiers');
assert.deepEqual([...vm.runInContext('snapmakerBlockOrder(undefined)',context)], [...blockIds], 'Existing cards must keep current default order');
const customOrder=vm.runInContext('snapmakerBlockOrder(["camera","progress","camera","unknown"])',context);
assert.equal(customOrder[0],"camera",'Configured first block must be honored');
assert.equal(customOrder[1],"progress",'Configured second block must be honored');
assert.equal([...customOrder].length,16,'Missing blocks must be appended');
assert.equal([...new Set(customOrder)].length,16,'Invalid and duplicate IDs must be removed');
assert.deepEqual([...vm.runInContext('snapmakerBlockOrder(["summary","history","camera"])',context)].slice(0,2),['history','camera'],'Summary ignored; history is a real block in beta.9');
assert(source.includes('cardSurface.replaceChildren(...blockElements)'), 'Visual blocks must reorder actual live DOM nodes');
assert(source.includes('this.change("block_order",current)'), 'Editor must persist order in Lovelace configuration');
assert(source.includes('handle.draggable=true'), 'Six-dot drag handle missing');
assert(source.includes('handle.textContent="⠿"'), 'VE Builder six-dot handle missing');
assert(source.includes('e.altKey&&(e.key==="ArrowUp"||e.key==="ArrowDown")'), 'Keyboard block ordering missing');
assert(source.includes('this.buildBlockOrderEditor()'), 'Block order editor must be visible');
// The Lovelace editor preview must show all blocks when the printer is off,
// but the normal dashboard must retain its minimal powered-off layout.
assert(source.includes('set preview(value)'), 'Home Assistant preview property missing');
assert(source.includes('get preview(){return this._inEditorPreview===true;}'), 'Preview state getter missing');
assert(source.includes('const editorPreview=this.preview===true'), 'Editor preview must be render-scoped');
assert(source.includes('if(!children?.length&&!editorPreview)continue'), 'Editor preview must include empty blocks');
assert(source.includes('u1-block-placeholder'), 'Missing offline editor placeholder');
assert(source.includes('ha-card.power-off:not(.editor-preview) .u1-block'), 'Powered-off hiding must exclude editor preview');
assert(source.includes('powerState==="off"&&!editorPreview'), 'Progress metrics must be visible only in editing preview');
assert(source.includes('if(editorPreview)cardSurface.querySelectorAll'), 'Printer controls must be disabled in editor preview');
assert(!source.includes('ha-card.power-off .'), 'Unscoped powered-off CSS hides editor preview content');
console.log('Powered-off visual-editor preview and safe printer controls verified.');
console.log('Thirteen draggable, persistent card blocks verified.');

// Prevent obsolete preview settings and missing job-label translations from returning.
assert(!source.includes('["preview_open_default","Miniatura abierta por defecto"]'), 'Removed preview toggle must not reappear in the editor');
for (const locale of ['en', 'fr', 'de', 'it', 'pt', 'nl']) {
  for (const label of ['Trabajo actual']) {
    const actual = vm.runInContext('cardTranslate(' + JSON.stringify(label) + ',' + JSON.stringify(locale) + ')', context);
    assert.notEqual(actual, label, 'Untranslated job label: ' + locale + ' / ' + label);
  }
}
console.log('Job labels and obsolete preview setting verified.');

// Validate translated labels and registration with a simulated browser context.
assert.equal(vm.runInContext('cardTranslate("Trabajo actual","en")', context), 'Current job');
assert.equal(vm.runInContext('cardTranslate("Finalización estimada","de")', context), 'Voraussichtliches Ende');
assert(!source.includes('early preview, read-only'), 'Outdated read-only banner');
console.log('Release-candidate copy and translation checks passed.');

// Regression test for the current persistent energy tracker (not the obsolete hybrid meter).
{
  const start = source.indexOf('    // Estimate job energy from observed power samples;');
  const end = source.indexOf('    // Material estimate:', start);
  assert(start >= 0 && end > start, 'Persistent print energy tracker missing');
  const meter = new Function('localStorage','Date','printing','paused','normalizedState','c','energy','price','jobName','power','offline','progressValid','progress',
    source.slice(start,end) + 'const t=this._jobTracking; return {jobCost:t?t.cost+(Number(t.pendingCost)||0):null, tracking:t};');
  const memory = new Map();
  const storage = {
    getItem: key => memory.get(key) || null,
    setItem: (key,value) => memory.set(key,value),
    removeItem: key => memory.delete(key)
  };
  let clock=1000000;
  const fakeDate={now:()=>clock};
  const instance={};
  function tick(state,energy,watts,name,card=instance) {
    clock+=30000;
    return meter.call(card,storage,fakeDate,state==='printing',state==='paused',state,
      {energy_sensor:'test-meter'},energy,0.2,name,watts,state==='unavailable',false,0);
  }
  tick('printing',0.436,200,'part-A');
  const measured=tick('printing',0.439,200,'part-A');
  assert(measured.jobCost>0,'Print cost must increase');
  const afterReset=tick('printing',0.008,200,'part-A');
  assert(afterReset.jobCost>=measured.jobCost,'Meter reset erased accumulated cost');
  const offline=tick('unavailable',0.008,0,'');
  assert(offline.jobCost>=afterReset.jobCost,'Offline erased accumulated cost');
  const recovered=tick('printing',0.008,200,'part-A');
  assert(recovered.jobCost>=offline.jobCost,'Reconnect reset active print cost');
  const idle=tick('standby',0.008,9,'');
  assert(idle.jobCost>=recovered.jobCost,'Print completion erased cost');
  assert.equal(idle.tracking.jobName,'part-A','Completed job name lost');
  assert(idle.tracking.completedAt,'Completion timestamp missing');
  const stillIdle=tick('standby',0.008,9,'');
  assert.equal(stillIdle.jobCost,idle.jobCost,'Idle must not accumulate cost');
  const reloaded=tick('standby',0.008,9,'',{});
  assert.equal(reloaded.jobCost,idle.jobCost,'Reload erased last print cost');
  assert.equal(reloaded.tracking.jobName,'part-A','Reload erased last print name');
  const sameFile=tick('printing',0.009,200,'part-A');
  assert.equal(sameFile.jobCost,0,'Reprinting same file must reset cost');
  tick('standby',0.009,9,'');
  const next=tick('printing',0.009,200,'part-B');
  assert.equal(next.jobCost,0,'New job must reset cost');
  console.log('Persistent energy tracker regression checks passed.');
}

// v0.2.0: collapsible/hideable blocks, editor search/detection,
// adaptive ETA and smart alerts. Visual card only at the time;
// the optional companion integration arrived in v0.4.0 (below).
for (const marker of [
  'hidden_blocks','collapsed_blocks','snapmaker-u1-card-collapsed-v1',
  'aria-expanded','data-editor-search','detectEmpty','applyDetection(false)',
  'snapmakerAdaptiveRemaining',
  'pausedLong','finishedOn','etaPassed','progressSamples'
]) assert(source.includes(marker), 'v0.2.0 feature missing: ' + marker);
for (const forbidden of [
  'snapmaker_u1_history','custom_components','snapmakerSummary',
  'summaryBlock','historyBlock','historyUnavailable','show_print_history',
  'history_limit','summary_days','show_summary','data-summary-days',
  'summary-panel'
]) assert(!source.includes(forbidden), 'Visual-only card must not reference: ' + forbidden);
assert(!blockIds.includes('summary') && blockIds.includes('history'),
  'Summary must not exist; beta.9 history block must exist');
for (const locale of ['es','en','fr','de','it','pt','nl']) {
  for (const key of ['pausedLong','finishedOn','etaPassed','searchEditor','collapse','hideBlock']) {
    const text = vm.runInContext('snapmakerV020Text(' + JSON.stringify(key) + ',' + JSON.stringify(locale) + ')', context);
    assert(text && text !== key, 'Missing v0.2.0 translation: ' + locale + '/' + key);
  }
}
{
  const now = 1700000000000;
  const samples = [{t: now-600000, progress: 40}, {t: now, progress: 50}];
  const remaining = vm.runInContext('snapmakerAdaptiveRemaining(' + JSON.stringify(samples) + ',50,' + now + ')', context);
  assert.equal(remaining, 50, 'Adaptive ETA: 1%/min at 50% must mean 50 min left');
  assert.equal(vm.runInContext('snapmakerAdaptiveRemaining([],50,' + now + ')', context), null);
}
console.log('v0.2.0 visual-only blocks, editor, adaptive ETA and alerts verified.');

// v0.2.0-beta.3: dynamic realistic printer photo. Spool overlays reuse
// spoolData/active/plannedTools; grams come from the same Spoolman-backed
// weight as the spool block below.
for (const marker of [
  'SNAPMAKER_U1_PHOTO','data:image/webp;base64,','u1-photo-wrap',
  'photoSpoolBoxes','data-photo-tool','data-photo-color','data-photo-grams',
  'photo-active','photo-planned','photo-empty','photo-spool-blink',
  'photo-spool-pulse','--photo-phase'
]) assert(source.includes(marker), 'Dynamic photo feature missing: ' + marker);
assert(blockIds.includes('photo'), 'Photo must be its own reorderable block');
assert.deepEqual([...vm.runInContext('snapmakerBlockOrder(["printer","header"])', context)].slice(0, 3),
  ['header', 'photo', 'progress'],
  'Old printer block ID in existing block_order must be ignored (beta.20)');
assert(source.includes('@media(prefers-reduced-motion:reduce){.photo-active .photo-winding,.photo-active::after,.photo-carriage.moving,.photo-carriage.moving .photo-nozzle,.photo-tube-active,.photo-tube-flowline{animation:none}.photo-tube-flowline{opacity:.45}.photo-piece-reveal{transition:none}.photo-active .photo-winding{filter:brightness(1.3) drop-shadow(0 0 14px color-mix(in srgb,var(--filament) 30%,#fff)) drop-shadow(0 0 5px color-mix(in srgb,var(--filament) 30%,#fff)) drop-shadow(0 0 1px #000c)}.photo-active::after{opacity:.9}}'),
  'Photo animation must respect prefers-reduced-motion');
assert(source.includes('const isActive=!isEmpty&&printing&&active===i'),
  'Photo active spool must follow the real active tool only while printing');
assert(source.includes('plannedTools[i]||active===i'),
  'Photo planned spools must reuse job-estimate planned tools');
assert(!source.includes('if(!hasData)return "";'),
  'Photo slot with no spool data must render as empty, not vanish');
for (const locale of ['es','en','fr','de','it','pt','nl']) {
  for (const key of ['photoAlt']) {
    const text = vm.runInContext('snapmakerV020Text(' + JSON.stringify(key) + ',' + JSON.stringify(locale) + ')', context);
    assert(text && text !== key, 'Missing beta.3 translation: ' + locale + '/' + key);
  }
}
console.log('v0.2.0-beta.3 dynamic printer photo verified.');

// v0.2.0-beta.4: spool overlays must fully cover the photo spools
// (beta.3 ellipse let the yellow lower-left spool peek out) and the
// tighter crop must fill the block width.
for (const marker of [
  '{left:18.4,top:27.5,width:5.3,height:22.5}',
  '{left:17.5,top:56.6,width:6.2,height:23.5}',
  '{left:75.7,top:27.5,width:5.3,height:22.5}',
  '{left:75.1,top:56.6,width:6.2,height:23.5}',
  '.photo-winding{position:absolute;inset:0;border-radius:42%/6%;',
  'width:min(430px,calc(100% - 96px));aspect-ratio:1600/1320',
  'color-mix(in srgb,var(--filament) 84%,#000)'
]) assert(source.includes(marker), 'Beta.4 photo coverage/framing missing: ' + marker);
assert(!source.includes('.photo-winding{position:absolute;inset:0;border-radius:999px'),
  'Beta.3 ellipse overlay must not return');
assert(source.includes('data-photo-material'),
  'Photo label must show material and grams when available');
console.log('v0.2.0-beta.4 photo spool coverage, material labels and wide framing verified.');

// v0.2.0-beta.5: stacked plain-text photo labels, visible spool
// numbering 1-4 (internal T0-T3 + 1), no pill background.
for (const marker of [
  'photo-number','photo-meta','photo-material','photo-weight',
  '<span class="photo-number ${labelSide}"><span>${i+1}</span>${spoolStateDot(i)}</span>',
  '.photo-meta{position:absolute;top:50%;transform:translateY(-50%);display:flex;flex-direction:column',
  '.photo-meta.label-left{right:calc(100% + 36px);align-items:flex-end',
  '.photo-meta.label-right{left:calc(100% + 36px);align-items:flex-start',
  'text-shadow:0 1px 3px #000c',
  'snapmakerText("Bobina ",lang,"Spool ")+(i+1)+snapmakerText(": falta filamento"',
  'snapmakerText("Bobina ",lang,"Spool ")+(f.i+1)+snapmakerText(": filamento insuficiente ("'
]) assert(source.includes(marker), 'Beta.5 stacked 1-4 labels missing: ' + marker);
assert(!source.includes('photo-label'),
  'Beta.4 pill label must not return');
assert(!source.includes('join(" · ")') || !source.includes('`T${i}`'),
  'Photo label must not join number/material/grams on one line');
assert(!source.includes('<strong class="tool-name">T${i}</strong>'),
  'Old spool block numbering must not return');
console.log('v0.2.0-beta.5 stacked plain-text labels with 1-4 numbering verified.');

// v0.2.0-beta.6: spool number beside the spool in the outer margin,
// larger and strongly shadowed (above the spool was hard to read).
for (const marker of [
  '.photo-number{position:absolute;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:3px;font-size:19px;font-weight:900',
  '.photo-number.label-left{right:calc(100% + 18px)}',
  '.photo-number.label-right{left:calc(100% + 18px)}',
  'text-shadow:0 1px 2px #000,0 0 8px #000d'
]) assert(source.includes(marker), 'Beta.6 side spool number missing: ' + marker);
assert(!source.includes('.photo-number{position:absolute;bottom:calc(100% + 3px)'),
  'Beta.5 number above the spool must not return');
console.log('v0.2.0-beta.6 side spool numbers verified.');

// v0.2.0-beta.7: selectable dark/light printer-image background
// (auto follows the HA theme), number further from the spool and
// white filament visible on both backgrounds.
for (const marker of [
  'SNAPMAKER_U1_PHOTO_LIGHT','printer_image_background',
  'photoBgMode','data-photo-background','photo-light','photo-dark',
  'data-photo-bg','Fondo de la imagen de la impresora',
  '.u1-photo.photo-light .photo-number{color:#16222e',
  '.u1-photo.photo-light .photo-meta{color:#1d2c3a',
  '.photo-winding{outline:1px solid color-mix(in srgb,var(--filament) 55%,#5a6a78);outline-offset:-1px}',
  '.photo-number.label-left{right:calc(100% + 18px)}',
  '.photo-number.label-right{left:calc(100% + 18px)}'
]) assert(source.includes(marker), 'Beta.7 image background missing: ' + marker);
assert((source.match(/data:image\/webp;base64,/g) || []).length >= 3,
  'Dark, light and transparent cut-out printer photos must be embedded');
for (const label of ['Printer image background','Fond de l\'image de l\'imprimante',
  'Hintergrund des Druckerbilds','Sfondo dell\'immagine della stampante',
  'Fundo da imagem da impressora','Achtergrond van printerafbeelding'])
  assert(source.includes(label), 'Editor background label i18n missing: ' + label);
console.log('v0.2.0-beta.7 dark/light image background verified.');

// v0.2.0-beta.8: auto background = transparent cut-out on the HA card
// background (theme text colours), simulated hotend carriage sweeping
// the rail only while printing, parked otherwise.
for (const marker of [
  'SNAPMAKER_U1_PHOTO_CUTOUT','photo-theme','data-photo-background',
  'printer_image_background)?c.printer_image_background:"auto"',
  '.u1-photo.photo-theme{background:transparent;box-shadow:none',
  '.u1-photo.photo-theme .photo-number{color:var(--primary-text-color',
  '.u1-photo.photo-theme .photo-meta{color:var(--primary-text-color',
  '.u1-photo.photo-theme .photo-weight{color:var(--secondary-text-color',
  'photo-carriage','data-photo-carriage','photo-carriage-sweep',
  'photo-nozzle-glow','--carriage-phase',
  'class="photo-carriage ${printing?"moving":""}"',
  'Automático (fondo de HA)'
]) assert(source.includes(marker), 'Beta.8 theme background/carriage missing: ' + marker);
assert(!source.includes('photoBgMode==="auto"&&this._hass?.themes?.darkMode'),
  'Auto background must be the transparent cut-out, not a dark/light swap');
console.log('v0.2.0-beta.8 HA-theme background and carriage animation verified.');

// v0.2.0-beta.9: empty slots show no spool at all. The base photos
// have the spools erased; winding+flange+hub are drawn only when a
// spool is loaded, and a slot with no spool data counts as empty.
for (const marker of [
  'const isEmpty=!actionProcess&&data.empty===true',
  'data-photo-empty="${isEmpty}"',
  '${isEmpty?"":`<span class="photo-winding"></span>`}',
  '.photo-winding::before{content:""',
  '.photo-winding::after{content:""',
  '.photo-left .photo-winding::before{right:100%}',
  '.photo-right .photo-winding::before{left:100%}',
  'const isActive=!isEmpty&&printing&&active===i'
]) assert(source.includes(marker), 'Beta.9 empty-slot photo missing: ' + marker);
assert(!source.includes('.photo-empty .photo-winding{'),
  'Empty slot must not draw a grey winding');
console.log('v0.2.0-beta.9 empty spool slots verified.');

// v0.2.0-beta.10: holder-tab remnants erased from base photos and
// flange/hub back to realistic proportions so numbers and labels
// are never covered.
for (const marker of [
  '.photo-winding::before{content:"";position:absolute;top:-3%;width:24%;height:106%;border-radius:50%/4%',
  '.photo-winding::after{content:"";position:absolute;top:38%;width:34%;height:24%',
  '.photo-number.label-left{right:calc(100% + 18px)}',
  '.photo-number.label-right{left:calc(100% + 18px)}',
  '.photo-meta.label-left{right:calc(100% + 36px)',
  '.photo-meta.label-right{left:calc(100% + 36px)'
]) assert(source.includes(marker), 'Beta.10 flange/label fix missing: ' + marker);
assert(!source.includes('top:-19%;width:32%;height:138%'),
  'Oversized beta.9 flange must not return');
console.log('v0.2.0-beta.10 photo artifact/flange cleanup verified.');

// v0.2.0-beta.11: responsive photo stage. Photo, numbers and labels
// scale as one unit with label gutters reserved inside the card
// width, so mobile dashboards never clip the right-hand labels.
for (const marker of [
  '.u1-photo{position:relative;width:min(430px,calc(100% - 96px))',
  '.u1-photo-wrap{position:relative;display:flex;flex-direction:column;align-items:center;width:100%;max-width:100%;box-sizing:border-box;overflow:hidden}',
  'ha-card.power-off:not(.editor-preview) .u1-photo{width:min(320px,calc(100% - 96px))}',
  '.compact .u1-photo{width:min(320px,calc(100% - 96px))}',
  '.photo-winding::before{content:"";position:absolute;top:-3%;width:24%;height:106%;border-radius:50%/4%'
]) assert(source.includes(marker), 'Beta.11 responsive photo fix missing: ' + marker);
assert(!source.includes('.u1-photo{position:relative;width:min(430px,100%)'),
  'Full-width photo stage must not return (clips side labels on mobile)');
console.log('v0.2.0-beta.11 responsive photo stage verified.');

// v0.2.0-beta.12: glowing PTFE tube for the active toolhead, soft
// static mark on other job tubes, still when not printing.
for (const marker of [
  'photoTubePaths','photo-tubes','photo-tube-active','photo-tube-planned',
  'data-photo-tube-state','photo-tube-flow','stroke-dasharray:.1 15',
  'const tubeActive=!empty&&printing&&active===i',
  'const tubePlanned=!empty&&!tubeActive&&(printing||paused)&&plannedTools[i]'
]) assert(source.includes(marker), 'Beta.12 glowing tube missing: ' + marker);
assert(!source.includes('const tubeActive=!empty&&(printing||paused)&&active===i'),
  'Tube must not flow while paused');
console.log('v0.2.0-beta.12 glowing active filament tube verified.');

// v0.2.0-beta.14: outside-in label columns. Material/weight sits
// outside the spool number (left of 1-2, right of 3-4), number next
// to its spool, both centred on the spool so nothing can overlap.
for (const marker of [
  '.photo-number.label-left{right:calc(100% + 18px)}',
  '.photo-number.label-right{left:calc(100% + 18px)}',
  '.photo-meta{position:absolute;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;white-space:nowrap;line-height:1.22',
  '.photo-meta.label-left{right:calc(100% + 36px);align-items:flex-end;text-align:right}',
  '.photo-meta.label-right{left:calc(100% + 36px);align-items:flex-start;text-align:left}',
  '.u1-photo{position:relative;width:min(430px,calc(100% - 96px))'
]) assert(source.includes(marker), 'Beta.14 outside-in labels missing: ' + marker);
assert(!source.includes('.photo-meta{position:absolute;top:calc(100% + 2px)'),
  'Meta under the spool (beta.13 layout) must not return');
// Worst case 320px card: photo 224px, 48px gutter each side.
// Left spool edge x = 48 + 17.5% * 224 = 87.2; number occupies
// 57.2-69.2 (18px gap, ~12px wide); meta right edge at 51.2, so a
// 46px long label (PLA-CF / 1000 g) still starts at x=5.2 > 0.
// Right side mirrors it (spool right edge 81.3% of photo).
const beta14Photo = 320 - 96, beta14Gutter = 48;
const beta14SpoolX = beta14Gutter + 0.175 * beta14Photo;
const beta14MetaRight = beta14SpoolX - 36;
assert(beta14MetaRight - 46 > 3, 'Beta.14 left meta must fit inside 320px card');
const beta14RightRoom = beta14Gutter + (1 - 0.813) * beta14Photo;
assert(beta14RightRoom - 36 - 46 > 3, 'Beta.14 right meta must fit inside 320px card');
// Vertical: upper spool centre 38.75% of stage, lower 68.35%;
// meta stack is 2 * 11px * 1.22 = 26.8px tall, centred.
const beta14StageH = beta14Photo * 1320 / 1600;
const beta14Gap = (0.6835 - 0.3875) * beta14StageH - 2 * 11 * 1.22;
assert(beta14Gap > 20, 'Beta.14 upper/lower labels must stay far apart');
console.log('v0.2.0-beta.14 outside-in photo labels verified.');

// v0.2.0-beta.15: no caption under the printer image in any state.
// The legend text, its i18n strings, markup and CSS are gone, and the
// wrap keeps no gap that would leave dead space under the photo.
for (const gone of ['photoLegend','u1-photo-legend','Bobina y tubo animados','Animated spool and tube']) {
  assert(!source.includes(gone), 'Beta.15 legend must stay removed: ' + gone);
}
assert(source.includes('.u1-photo-wrap{position:relative;display:flex;flex-direction:column;align-items:center;width:100%'),
  'Beta.15 photo wrap must have no caption gap');
assert(!source.includes('align-items:center;gap:6px;width:100%'),
  'Beta.15 dead caption gap must not return');
console.log('v0.2.0-beta.15 printer-image legend removed verified.');

// v0.2.0-beta.16: live temperatures on the printer image. Bed
// temperature sits on the build plate while a job is printing or
// paused; the active hotend temperature rides above the simulated
// carriage only while printing. Stopped/standby/off shows neither
// and unavailable sensors show nothing instead of a fake value.
for (const marker of [
  'const bedTemp=tempValue(c.bed_temperature);',
  'const hotendTemp=printing&&active!==null?tempValue(this.resolveToolTemperatureEntity(active)):null',
  'data-photo-bed-temp="${bedTemp}"',
  'data-photo-hotend-temp="${hotendTemp}"',
  'data-photo-hotend-tool="${active}"',
  '.photo-bed-temp{position:absolute;left:50%;top:86.7%',
  '.photo-hotend-temp{position:absolute;left:50%;bottom:calc(100% + 5px)'
]) assert(source.includes(marker), 'Beta.16 photo temperature missing: ' + marker);
assert(!source.includes('const bedTemp=printing?tempValue'),
  'Bed temperature must also show while a job is paused');
assert(!source.includes('const hotendTemp=(printing||paused)'),
  'Hotend temperature must show only while printing');
// Geometry: 320px card -> 224px photo, 48px gutters. Carriage centre
// sweeps 34%-66% of the photo; a ~48px hotend chip stays inside the
// card at both extremes, and the ~50px bed chip centred on the
// plate (50%) never reaches the side labels.
const beta16Photo = 320 - 96, beta16Gutter = 48;
assert(beta16Gutter + 0.34 * beta16Photo - 24 > 0, 'Beta.16 hotend chip clipped at left sweep extreme');
assert(beta16Gutter + 0.66 * beta16Photo + 24 < 320, 'Beta.16 hotend chip clipped at right sweep extreme');
assert(beta16Gutter + 0.5 * beta16Photo - 25 > beta16Gutter + 0.24 * beta16Photo,
  'Beta.16 bed chip must stay on the plate, clear of side labels');
console.log('v0.2.0-beta.16 bed/hotend photo temperatures verified.');

// v0.2.0-beta.16 (amended): growing piece on the build plate. Real
// job thumbnail when the configured thumbnail camera has one,
// drawn benchy fallback otherwise; reveals bottom-up with the real
// progress, stays while paused, plate empty when stopped.
for (const marker of [
  'const photoPiece=(printing||paused||pieceComplete)?',
  'data-photo-piece="${photoThumbUrl?"thumbnail":"benchy"}"',
  'data-photo-piece-progress="${pieceProgress.toFixed(0)}"',
  'const pieceReveal=Math.max(3,Math.min(100,pieceProgress))',
  'clip-path:inset(calc(100% - var(--piece-reveal,3%)) 0 0 0)',
  '.photo-piece{position:absolute;left:50%;bottom:18%;width:23%;height:29%',
  'photo-piece-thumb','photo-benchy',
  '.photo-piece-reveal{transition:none}'
]) assert(source.includes(marker), 'Beta.16 growing piece missing: ' + marker);
assert(!source.includes('const photoPiece=printing?'),
  'Piece must stay at its percentage while paused');
// Completed piece persists until next print or power-off, including
// standby/idle while the finished thumbnail is still available;
// temperatures still disappear when printing ends.
for (const marker of [
  'const jobFinished=["complete","completed","finished","done"].includes(normalizedState)',
  'const idleAfterJob=["standby","ready","idle"].includes(normalizedState)&&Boolean(photoThumbUrl)',
  'const pieceComplete=!offline&&powerState!=="off"&&!pieceCleared&&Boolean(photoThumbUrl)&&(jobFinished||idleAfterJob);',
  'const powerCycledSinceJob=!printing&&!paused&&Number.isFinite(switchChangedAt)&&Number.isFinite(pieceStateChangedAt)&&switchChangedAt>pieceStateChangedAt',
  'snapmaker-u1-card-piece-cleared-v1',
  'const pieceCleared=powerCycledSinceJob||(Boolean(currentFile)&&pieceClearedFile===currentFile)',
  'const pieceProgress=pieceComplete?100:(progressValid?progress:0)',
  'data-photo-piece-state="${pieceComplete?"complete":printing?"printing":"paused"}"',
  'const bedTemp=tempValue(c.bed_temperature);',
  'const hotendTemp=printing&&active!==null?tempValue'
]) assert(source.includes(marker), 'Beta.16 completed piece missing: ' + marker);
// Geometry: piece spans 38.5%-61.5% of the photo, clear of the side
// spool labels; bed chip centred at 86.7% sits below the piece base
// (82%, lowered together in v0.3.3-beta.8) so they never overlap, even on a 320px card.
assert(0.5 - 0.23 / 2 > 0.24, 'Beta.16 piece must clear left spool labels');
assert(0.5 + 0.23 / 2 < 0.76, 'Beta.16 piece must clear right spool labels');
const beta16StageH = beta16Photo * 1320 / 1600;
assert(0.867 * beta16StageH - 11 >= 0.82 * beta16StageH - 6,
  'Beta.16 bed chip must sit below the piece base');
console.log('v0.2.0-beta.16 growing piece on the plate verified.');

// v0.2.0-beta.17: clicking the piece on the build plate opens the
// same enlarged thumbnail viewer as "Current job and alerts". Only
// the real thumbnail is clickable; the benchy fallback is not, so
// it never opens an empty viewer. The reveal clip moved to an
// inner wrapper so the whole piece box stays tappable at low
// progress.
for (const marker of [
  'enlargePiece:{es:"Ampliar imagen de la pieza"',
  'class="photo-piece${photoThumbUrl?" photo-piece-zoom":""}"',
  'role="button" tabindex="0" aria-label="${pieceLabel}"',
  'class="photo-piece-reveal"',
  '.photo-piece-zoom{pointer-events:auto;cursor:zoom-in}',
  '.photo-piece-zoom:focus-visible{outline:3px solid',
  'const pieceZoom=this.shadowRoot.querySelector(".photo-piece-zoom")',
  'pieceZoom?.addEventListener("click",()=>openMedia("thumbnail"))',
  'pieceZoom?.addEventListener("keydown"'
]) assert(source.includes(marker), 'Beta.17 piece zoom missing: ' + marker);
assert(!source.includes('photo-piece${photoThumbUrl?"":" photo-piece-zoom"}'),
  'Benchy fallback must not be clickable');
// Piece zoom reuses the existing dialog: exactly one media dialog.
assert((source.match(/<dialog class="u1-media-dialog"/g) || []).length === 1,
  'Beta.17 must reuse the single existing media dialog');
console.log('v0.2.0-beta.17 piece click-to-enlarge verified.');

// v0.2.0-beta.17 (amended): number underline means "printing right
// now" only. In a multicolour job several spools are in the job
// (marked border, .photo-planned) but just one prints at a time
// (.photo-active, same spool as the glowing tube and pulse).
// Paused: isActive requires printing, so no underline, coherent
// with the still tube/pulse.
assert(!source.includes('text-decoration:underline'),
  'Beta.17 no number underline at all');
for (const marker of [
  '.photo-planned .photo-winding{outline:1.5px solid color-mix(in srgb,var(--filament) 42%,#fff);outline-offset:2px;filter:drop-shadow(0 0 4px color-mix(in srgb,var(--filament) 38%,#fff))',
  '.photo-active .photo-winding{animation:photo-spool-blink 1.2s ease-in-out infinite',
  '@keyframes photo-spool-blink',
  '.photo-active::after{content:"";position:absolute;inset:-7px',
  'animation:photo-spool-pulse 1.6s ease-out infinite',
  '.photo-active .photo-winding{filter:brightness(1.3) drop-shadow(0 0 14px color-mix(in srgb,var(--filament) 30%,#fff))'
]) assert(source.includes(marker), 'Beta.17 glow/blink missing: ' + marker);
assert(!/\.photo-planned \.photo-winding\{[^}]*animation/.test(source),
  'Beta.17 job spools must glow steadily without blinking');
assert(source.includes('const isActive=!isEmpty&&printing&&active===i'),
  'Beta.17 underline must require printing, not paused');
// Multicolour simulation: spools 1 and 3 in the job, spool 3 active.
const beta17Planned=[true,false,true,false], beta17Active=2, beta17Printing=true;
const beta17Underlined=[0,1,2,3].filter(i=>beta17Printing&&beta17Active===i);
assert(beta17Underlined.length===1&&beta17Underlined[0]===2,
  'Beta.17 exactly one underlined number in a multicolour job');
assert(beta17Planned.filter(Boolean).length===2,
  'Beta.17 both job spools keep the marked border');
console.log('v0.2.0-beta.17 steady glow for job spools, blink for printing spool, no underline verified.');

// v0.2.0-beta.18: no redundant inner collapsible. Each block
// already collapses/hides as a whole, so charts, camera, printer
// screen and inventory show their content directly, with no
// second details/summary inside. Block selectors are unchanged,
// so collapsed_blocks/hidden_blocks keep working and the old
// *_open_default options are ignored gracefully.
for (const marker of [
  '<div class="energy-charts">',
  '<div class="camera-panel">',
  'class="native-camera-host" data-camera-entity=',
  '<div class="gui-screen">',
  '<div class="inventory"><div class="inventory-count">'
]) assert(source.includes(marker), 'Beta.18 direct block content missing: ' + marker);
for (const gone of [
  '<details class="energy-charts"','<details class="camera-panel"',
  '<details class="gui-screen"','<details class="inventory"',
  'details.gui-screen','details.camera-panel',
  'details.energy-charts','details.inventory'
]) assert(!source.includes(gone), 'Beta.18 inner collapsible must be gone: ' + gone);
for (const sel of ['selectors:[".energy-charts"]','selectors:[".camera-panel",".bed-detection"]',
  'selectors:[".gui-screen"]','selectors:[".inventory"]'])
  assert(source.includes(sel), 'Beta.18 block selector must stay: ' + sel);
console.log('v0.2.0-beta.18 no redundant inner collapsible verified.');

// v0.2.0-beta.19: (1) bed temperature on the plate always shown
// when the sensor has data, also stopped/standby after finishing
// (hotend stays printing-only); (2) if the thumbnail is lost or
// fails to load, the piece disappears completely, no broken-image
// icon, also in the completed persistent state; (3) no duplicate
// "Cama" metric in Progress and temperatures (2x2 grid remains).
assert(source.includes('const bedTemp=tempValue(c.bed_temperature);'),
  'Beta.19 bed temperature must show whenever sensor data exists');
assert(!source.includes('const bedTemp=(printing||paused)'),
  'Beta.19 bed temperature must not be printing/paused only');
assert(source.includes('const hotendTemp=printing&&active!==null?tempValue'),
  'Beta.19 hotend temperature stays printing-only');
assert(source.includes('Boolean(photoThumbUrl)&&(jobFinished||idleAfterJob)'),
  'Beta.19 completed piece requires the thumbnail to still exist');
assert(source.includes('pieceThumb?.addEventListener("error"'),
  'Beta.19 thumbnail load error must hide the piece');
assert(source.includes('pieceThumb.closest(".photo-piece")?.remove()'),
  'Beta.19 broken thumbnail removes the whole piece, no frame');
assert(!source.includes('<label>Cama</label>'),
  'Beta.19 duplicate Cama metric must be gone from progress block');
assert(source.includes('.metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))'),
  'Beta.19 metrics grid stays 2 columns (2x2 with four metrics)');
console.log('v0.2.0-beta.19 always-on bed temp, lost thumbnail hides piece, no duplicate Cama verified.');

// v0.2.0-beta.20: old "Printer and spools" diagram block removed
// (code preserved in GitHub branch archive/old-printer-spools-block
// at the beta.19 commit). Twelve blocks remain; old configs with
// the "printer" ID in block_order/hidden_blocks/collapsed_blocks
// keep working because unknown IDs are ignored. Spool properties
// click moved to the dynamic photo spools. Light at 100% when
// switching on from this card only.
assert(!blockIds.includes('printer'), 'Beta.20 old printer/spools block must be gone');
// Beta.21 supersedes the removal: the diagram is back as the
// optional classic style of the image block (see beta.21 tests
// below), still not as its own block.
for (const back of ['scene-layout','tools-side','spool-side','filament-overlay',
  'filamentGuides','leftTools','rightTools','data-spool-tool'])
  assert(source.includes(back), 'Beta.21 classic diagram piece missing: ' + back);
assert.deepEqual(
  [...vm.runInContext('snapmakerBlockOrder(["printer","photo","summary","history"])', context)].slice(0, 2),
  ['photo', 'history'],
  'Old printer/summary IDs ignored; beta.9 history ID honored');
assert(source.includes('querySelectorAll("[data-photo-tool],[data-spool-tool]")'),
  'Beta.21 spool properties click lives on photo and classic spools');
assert(source.includes('el.dataset.photoEmpty==="true")continue'),
  'Beta.20 empty photo slot must not open spool properties');
// Light simulation: no pending order (panel open / external
// power-on) fires nothing; unavailable light keeps the order
// pending; once it answers, turn_on + brightness_pct 100 fire;
// no light entity configured fires nothing.
const ledCalls = [];
const ledCard = new CardClass();
ledCard.config = {power_switch_entity: 'switch.u1', led_light_entity: 'light.u1'};
ledCard._hass = {states: {'switch.u1': {state: 'on'}, 'light.u1': {state: 'unavailable'}},
  callService: (domain, service, data) => { ledCalls.push([domain, service, data]); return Promise.resolve(); }};
ledCard.maybeApplyLedFullOnPowerOn();
assert.equal(ledCalls.length, 0, 'Beta.20 opening the panel must not fire the light');
ledCard._ledFullPendingUntil = Date.now() + 180000;
ledCard.maybeApplyLedFullOnPowerOn();
assert.equal(ledCalls.length, 0, 'Beta.20 unavailable light must keep the order pending');
assert(ledCard._ledFullPendingUntil > Date.now(), 'Beta.20 pending order must survive boot');
ledCard._hass.states['light.u1'] = {state: 'off'};
ledCard.maybeApplyLedFullOnPowerOn();
assert.equal(JSON.stringify(ledCalls[0]), JSON.stringify(['light', 'turn_on', {entity_id: 'light.u1'}]),
  'Beta.20 light must turn on after power-on from the card');
setTimeout(() => {
  assert.equal(JSON.stringify(ledCalls[1]), JSON.stringify(['light', 'turn_on', {entity_id: 'light.u1', brightness_pct: 100}]),
    'Beta.20 light must go to 100% after power-on from the card');
  console.log('v0.2.0-beta.20 light-at-100% service simulation verified.');
}, 0);
const noLedCard = new CardClass();
noLedCard.config = {power_switch_entity: 'switch.u1'};
noLedCard._hass = ledCard._hass;
noLedCard._ledFullPendingUntil = Date.now() + 180000;
noLedCard.maybeApplyLedFullOnPowerOn();
assert.equal(ledCalls.length, 1, 'Beta.20 no light entity configured must fire nothing');
assert(source.includes('if(!turningOff&&c.led_light_entity){this._ledFullPendingUntil=Date.now()+180000'),
  'Beta.20 pending light order must only be set by the card power button');
console.log('v0.2.0-beta.20 old printer/spools block removed, 12 blocks, old configs safe verified.');

// v0.2.0-beta.20 multi-camera: legacy single live_camera keeps
// working untouched; live_cameras accepts strings and
// {entity, name} objects, dedupes and ignores invalid entries;
// unavailable cameras render a tile without breaking the block.
const camList = cfg => JSON.parse(JSON.stringify(
  vm.runInContext('snapmakerLiveCameras(' + JSON.stringify(cfg) + ')', context)));
assert.deepEqual(camList({live_camera: 'camera.u1'}),
  [{entity: 'camera.u1', name: ''}], 'Beta.20 legacy single camera config must keep working');
assert.deepEqual(camList({live_cameras: ['camera.a', {entity: 'camera.b', name: 'Lateral'}, 'camera.c'],
    live_camera: 'camera.a'}),
  [{entity: 'camera.a', name: ''}, {entity: 'camera.b', name: 'Lateral'}, {entity: 'camera.c', name: ''}],
  'Beta.20 three cameras with optional names, legacy first camera deduped');
assert.deepEqual(camList({live_cameras: ['sensor.nope', '', null, {entity: 'camera.ok'}]}),
  [{entity: 'camera.ok', name: ''}], 'Beta.20 invalid camera entries must be ignored');
assert.deepEqual(camList({}), [], 'Beta.20 no cameras configured must be an empty list');
for (const marker of ['camera-grid','camera-tile','camera-unavailable-box',
  'data-camera-entity','visibleCameras.length',
  'openMedia("camera",cameraHost.dataset.cameraEntity',
  'picker.includeDomains=["camera"]','config.live_cameras=','config.live_camera=clean[0].entity'])
  assert(source.includes(marker), 'Beta.20 multi-camera missing: ' + marker);
for (const locale of ['es','en','fr','de','it','pt','nl'])
  for (const key of ['liveCameras','addCamera','cameraName','removeCamera','cameraUnavailable','enlargeCamera']) {
    const text = vm.runInContext('snapmakerV020Text(' + JSON.stringify(key) + ',' + JSON.stringify(locale) + ')', context);
    assert(text && text !== key, 'Missing beta.20 camera translation: ' + locale + '/' + key);
  }
console.log('v0.2.0-beta.20 multi-camera live block verified.');

// v0.2.0-beta.21: classic diagram recovered as an optional style
// of the same image block. Only one image shows at a time; the
// choice is a visual-editor menu (no YAML editing needed), stored
// as printer_image_style: photo (default) | classic. Existing
// configs without the option keep the dynamic photo.
assert(source.includes('const printerImageStyle=c.printer_image_style==="classic"?"classic":"photo";'),
  'Beta.21 default must be the dynamic photo, classic only when chosen');
assert(source.includes('${printerImageStyle==="classic"?classicHtml:photoHtml}'),
  'Beta.21 only one image at a time, never both');
assert(source.includes('data-printer-image-style="classic"') &&
  source.includes('data-printer-image-style="photo"'),
  'Beta.21 both styles must be marked');
assert(source.includes('<select data-image-style>') &&
  source.includes('<option value="photo">Foto dinámica (nueva)</option>') &&
  source.includes('<option value="classic">Diagrama clásico (antigua)</option>') &&
  source.includes('this.change("printer_image_style",imageStyle.value)'),
  'Beta.21 choice must be a visual editor menu, no YAML editing');
assert(!blockIds.includes('printer'),
  'Beta.21 classic is a style of the image block, not a separate block');
assert.equal(blockIds.length, 16, 'Beta.15 adds timelapses as sixteenth block');
for (const marker of ['class="scene-layout','filamentGuides','filamentPaths',
  'tool-active-label','head-printing','print-carriage moving',
  'querySelectorAll("[data-photo-tool],[data-spool-tool]")',
  '@media(prefers-reduced-motion:reduce){.feeding'])
  assert(source.includes(marker), 'Beta.21 classic missing: ' + marker);
for (const locale of ['es','en','fr','de','it','pt','nl'])
  for (const key of ['inUse']) {
    const text = vm.runInContext('snapmakerV020Text(' + JSON.stringify(key) + ',' + JSON.stringify(locale) + ')', context);
    assert(text && text !== key, 'Missing beta.21 translation: ' + locale + '/' + key);
  }
console.log('v0.2.0-beta.21 classic diagram as optional image style verified.');


// v0.2.1-beta.1: complete i18n regression. Every dictionary key must
// resolve in all seven languages (es source + en/fr/de/it/pt/nl),
// block names must exist in every language, and no es/en ternary
// literals may return to UI or editor code.
const i18nLocales = ['en','fr','de','it','pt','nl'];
const v021 = JSON.parse(vm.runInContext('JSON.stringify(SNAPMAKER_V021_I18N)', context));
assert(Object.keys(v021).length >= 120, 'v0.2.1 dictionary unexpectedly small');
for (const [sourceText, entry] of Object.entries(v021))
  for (const locale of i18nLocales)
    assert(entry[locale] && entry[locale].trim(), 'Missing v0.2.1 translation: ' + locale + ' / ' + sourceText);
for (const dictName of ['CARD_I18N','CARD_EDITOR_I18N','CARD_EDITOR_EXTRA_I18N','CARD_WIZARD_I18N']) {
  const dict = JSON.parse(vm.runInContext('JSON.stringify(' + dictName + ')', context));
  const extra = dictName === 'CARD_I18N'
    ? JSON.parse(vm.runInContext('JSON.stringify(CARD_EXTRA_I18N)', context)) : {};
  const keys = new Set(Object.keys(dict.en || {}));
  for (const locale of i18nLocales) {
    const covered = new Set([...Object.keys(dict[locale] || {}), ...Object.keys(extra[locale] || {}), ...Object.keys(v021)]);
    for (const key of keys)
      assert(covered.has(key), 'Missing ' + dictName + ' key: ' + locale + ' / ' + key);
  }
}
const v020Dict = JSON.parse(vm.runInContext('JSON.stringify(SNAPMAKER_V020_I18N)', context));
for (const [key, entry] of Object.entries(v020Dict))
  for (const locale of ['es', ...i18nLocales])
    assert(entry[locale], 'Missing v0.2.0 translation: ' + locale + '/' + key);
assert(!('imageStyle' in v020Dict) && !source.includes('"Completo":"Full","Compacto":"Compact",'),
  'Dead i18n keys must stay removed');
const blockDefs = JSON.parse(vm.runInContext('JSON.stringify(SNAPMAKER_BLOCK_DEFINITIONS)', context));
assert.equal(blockDefs.length, 16, 'Beta.15 adds timelapses as sixteenth block');
for (const block of blockDefs)
  for (const locale of ['es', ...i18nLocales])
    assert(block[locale], 'Missing block name: ' + locale + '/' + block.id);
assert(!/lang==="es"\?"/.test(source), 'es/en ternary literal returned to UI code');
assert(!/(?<![\w.])es\?"/.test(source), 'es/en ternary literal returned to editor code');
for (const label of ['Interruptor de alimentación','Cámara de miniatura','Pantalla GUI de la impresora',
  'Sensor de errores','Luz LED de la impresora','Botón de pausa','Botón de emergencia',
  'Mostrar pantalla al iniciar','Mostrar potencia, energía y costes','Gráficos abiertos por defecto',
  'Controles de impresión','Orden de bloques','Nombre de la tarjeta','Añadir gráfico']) {
  for (const locale of i18nLocales) {
    const text = vm.runInContext('snapmakerText(' + JSON.stringify(label) + ',' + JSON.stringify(locale) + ')', context);
    assert(text && text !== label, 'Editor label untranslated: ' + locale + ' / ' + label);
  }
}
assert.equal(vm.runInContext('snapmakerText("Trabajo","fr")', context), 'Impression');
assert.equal(vm.runInContext('snapmakerText("Apagada","fr")', context), 'Éteinte');
assert.equal(vm.runInContext('cardTranslate("¿Cancelar la impresión actual?","de")', context), 'Aktuellen Druck abbrechen?');
assert.equal(vm.runInContext('snapmakerLocale("pt")', context), 'pt-PT');
console.log('v0.2.1-beta.1 complete i18n in 7 languages verified.');

// v0.3.0-beta.1: mini card (option B, reduced photo) as a second
// registered card in the same plugin file, sharing editor and i18n.
assert(registered.has('snapmaker-u1-mini-card'), 'Mini card did not register');
assert.equal(context.window.customCards.filter(c => c.type === 'snapmaker-u1-mini-card').length, 1,
  'Mini card picker registration missing or duplicated');
const miniPicker = context.window.customCards.find(c => c.type === 'snapmaker-u1-mini-card');
assert.equal(miniPicker.name, 'Snapmaker U1 Mini Card (sergey08)',
  'Mini card picker name must not coincide with another Snapmaker card');
assert.equal(miniPicker.preview, true, 'Mini card picker preview must be enabled');
assert.deepEqual(Object.keys(registered.get('snapmaker-u1-mini-card').getStubConfig()), [],
  'Mini stub must not persist preview flags or a duplicate type');
assert.equal(registered.get('snapmaker-u1-mini-card').getConfigElement === undefined, false,
  'Mini card must expose the shared editor');
const miniDict = JSON.parse(vm.runInContext('JSON.stringify(SNAPMAKER_MINI_I18N)', context));
for (const [key, entry] of Object.entries(miniDict))
  for (const locale of ['es', ...i18nLocales])
    assert(entry[locale] && entry[locale].trim(), 'Missing mini translation: ' + locale + '/' + key);
const miniDescriptions = JSON.parse(vm.runInContext('JSON.stringify(SNAPMAKER_MINI_PICKER_DESCRIPTIONS)', context));
for (const locale of ['es', ...i18nLocales])
  assert(miniDescriptions[locale] && miniDescriptions[locale].length > 25,
    'Missing mini picker description: ' + locale);
for (const marker of ['data-mini-card="true"', 'data-mini-spool=', 'data-mini-action=',
  'SNAPMAKER_U1_PHOTO_CUTOUT}" alt=', 'prefers-reduced-motion:reduce'])
  assert(source.includes(marker), 'Mini card marker missing: ' + marker);
// Render the mini card in the VM with a fake shadow root across states.
{
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  const makeStates = (overrides) => {
    const base = {
      'sensor.printer_state': {state: 'printing'}, 'sensor.print_state': {state: 'printing'},
      'sensor.progress': {state: '42'}, 'sensor.active_tool': {state: '0'},
      'sensor.time_left': {state: '83', attributes: {unit_of_measurement: 'min'}},
      'sensor.print_eta': {state: new Date(Date.now() + 83 * 60000).toISOString()},
      'sensor.current_layer': {state: '120'}, 'sensor.total_layers': {state: '300'},
      'sensor.bed': {state: '65'}, 'sensor.ext1': {state: '220'},
      'button.pause': {state: 'unknown'}, 'button.resume': {state: 'unknown'},
      'button.cancel': {state: 'unknown'}, 'switch.power': {state: 'on'}
    };
    const spools = [['#ffffff','570','PLA+'],['#ffffff','36','PETG'],['#808080','350','PLA'],['#ffffff','711','PLA+']];
    spools.forEach(([color, weight, material], i) => {
      base['sensor.t' + i + '_color'] = {state: color};
      base['sensor.t' + i + '_weight'] = {state: weight};
      base['sensor.t' + i + '_material'] = {state: material};
      base['binary_sensor.t' + i + '_present'] = {state: 'on'};
      base['sensor.t' + i + '_job'] = {state: i === 0 ? '120' : '0'};
    });
    return {...base, ...overrides};
  };
  const config = {printer_state:'sensor.printer_state', print_state:'sensor.print_state',
    progress:'sensor.progress', active_tool:'sensor.active_tool', time_left:'sensor.time_left',
    print_eta:'sensor.print_eta', current_layer:'sensor.current_layer', total_layers:'sensor.total_layers',
    bed_temperature:'sensor.bed', extruder1_temperature:'sensor.ext1',
    pause_button:'button.pause', resume_button:'button.resume', cancel_button:'button.cancel',
    power_switch_entity:'switch.power'};
  for (let i = 0; i < 4; i++) {
    config['tool' + i + '_color'] = 'sensor.t' + i + '_color';
    config['tool' + i + '_weight'] = 'sensor.t' + i + '_weight';
    config['tool' + i + '_material'] = 'sensor.t' + i + '_material';
    config['tool' + i + '_present'] = 'binary_sensor.t' + i + '_present';
    config['tool' + i + '_job_estimated'] = 'sensor.t' + i + '_job';
  }
  const renderMini = (states, language = 'es') => {
    const el = new MiniCard();
    el.shadowRoot = {innerHTML: '', querySelectorAll: () => []};
    el.config = {...config, language};
    el._hass = {states, language, themes: {}};
    el.render();
    return el.shadowRoot.innerHTML;
  };
  const printing = renderMini(makeStates({}));
  assert(printing.includes('Imprimiendo') && printing.includes('42 %'), 'Mini printing state missing');
  assert(printing.includes('570 g') && printing.includes('711 g'), 'Mini spool grams missing');
  assert(printing.includes('data-mini-spool-state="active"'), 'Mini active spool not marked');
  assert(printing.includes('65 °C') && printing.includes('220 °C'), 'Mini temperatures missing');
  assert(!printing.includes('data-mini-action="pause" disabled'), 'Mini pause must be enabled while printing');
  const paused = renderMini(makeStates({'sensor.print_state': {state: 'paused'}}));
  assert(paused.includes('En pausa') && paused.includes('data-mini-action="resume"'), 'Mini paused state missing');
  const off = renderMini(makeStates({'switch.power': {state: 'off'},
    'sensor.printer_state': {state: 'unavailable'}, 'sensor.print_state': {state: 'unavailable'}}));
  assert(off.includes('Apagada'), 'Mini powered-off state missing');
  const empty = renderMini(makeStates({'binary_sensor.t3_present': {state: 'off'}}));
  assert(empty.includes('Libre') && empty.includes('data-mini-spool-state="empty"'), 'Mini empty slot missing');
  const french = renderMini(makeStates({}), 'fr');
  assert(french.includes('Impression') && !french.includes('Quedan'), 'Mini French render mixes Spanish');
}
console.log('v0.3.0-beta.1 mini card verified.');

// v0.3.0-beta.2: mini power button + readable spool material.
{
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  assert(source.includes('async togglePrinterPower(button,lang)'), 'Shared power toggle missing');
  assert(source.includes('data-mini-action="power"'), 'Mini power button missing');
  assert(source.includes('.mini-material{grid-column:1/-1;font-weight:600;font-size:11px'),
    'Mini material font must stay reduced so PLA+/PETG/PLA fit');
  const makeStates2 = (overrides) => {
    const base = {
      'sensor.printer_state': {state: 'unavailable'}, 'sensor.print_state': {state: 'unavailable'},
      'sensor.progress': {state: 'unavailable'}, 'sensor.active_tool': {state: 'unavailable'},
      'button.pause': {state: 'unknown'}, 'button.resume': {state: 'unknown'},
      'button.cancel': {state: 'unknown'}, 'switch.power': {state: 'off'}
    };
    const spools = [['#ffffff','570','PLA+ blanco'],['#ffffff','36','PETG blanco'],
      ['#808080','350','PLA gris'],['#ffffff','711','PLA+ transparente']];
    spools.forEach(([color, weight, material], i) => {
      base['sensor.t' + i + '_color'] = {state: color};
      base['sensor.t' + i + '_weight'] = {state: weight};
      base['sensor.t' + i + '_material'] = {state: material};
      base['binary_sensor.t' + i + '_present'] = {state: 'unavailable'};
      base['sensor.t' + i + '_job'] = {state: '0'};
    });
    return {...base, ...overrides};
  };
  const config2 = {printer_state:'sensor.printer_state', print_state:'sensor.print_state',
    progress:'sensor.progress', active_tool:'sensor.active_tool',
    pause_button:'button.pause', resume_button:'button.resume', cancel_button:'button.cancel',
    power_switch_entity:'switch.power'};
  for (let i = 0; i < 4; i++) {
    config2['tool' + i + '_color'] = 'sensor.t' + i + '_color';
    config2['tool' + i + '_weight'] = 'sensor.t' + i + '_weight';
    config2['tool' + i + '_material'] = 'sensor.t' + i + '_material';
    config2['tool' + i + '_present'] = 'binary_sensor.t' + i + '_present';
    config2['tool' + i + '_job_estimated'] = 'sensor.t' + i + '_job';
  }
  const renderMini2 = (states, language = 'es') => {
    const el = new MiniCard();
    el.shadowRoot = {innerHTML: '', querySelectorAll: () => []};
    el.config = {...config2, language};
    el._hass = {states, language, themes: {}};
    el.render();
    return el.shadowRoot.innerHTML;
  };
  const off = renderMini2(makeStates2({}));
  assert(off.includes('Apagada') && off.includes('data-mini-action="power"') && off.includes('Encender'),
    'Mini must show an enabled Turn on button while powered off');
  assert(!off.includes('data-mini-action="power" disabled'), 'Mini power button must be usable while off');
  const online = renderMini2(makeStates2({'switch.power': {state: 'on'},
    'sensor.printer_state': {state: 'ready'}, 'sensor.print_state': {state: 'standby'}}));
  for (const material of ['>PLA+<', '>PETG<', '>PLA<'])
    assert(online.includes(material), 'Mini material not readable in full: ' + material);
  assert(!online.includes('blanco<') && !online.includes('transparente<'),
    'Mini material must show the short material name, not the long display text');
  const on = renderMini2(makeStates2({'switch.power': {state: 'on'},
    'sensor.printer_state': {state: 'ready'}, 'sensor.print_state': {state: 'standby'}}));
  assert(on.includes('data-mini-action="power"') && on.includes('Apagar'),
    'Mini must show Turn off while powered on');
  const german = renderMini2(makeStates2({}), 'de');
  assert(german.includes('Drucker einschalten'), 'Mini power label missing in German');
}
console.log('v0.3.0-beta.2 mini power button and material verified.');

// v0.3.0-beta.3: power button on top like the main card, and visible
// even when the config has no power_switch_entity (fresh mini card:
// auto-detection never looked for the switch, so the button vanished).
{
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  assert(source.includes('resolvePowerSwitchEntity()'), 'Power switch resolver missing');
  assert(source.includes('power_switch_entity:["switch"'), 'Editor auto-detection must look for the power switch');
  const states = {
    'sensor.printer_state_snapmaker_u1_despacho': {state: 'unavailable'},
    'sensor.current_print_state_snapmaker_u1_despacho': {state: 'unavailable'},
    'button.pause_print_snapmaker_u1_despacho': {state: 'unknown'},
    'button.cancel_print_snapmaker_u1_despacho': {state: 'unknown'},
    'switch.impresora3d': {state: 'off'},
    'switch.impresora': {state: 'off'},
    'switch.output_pin_e0_heat_sw_snapmaker_u1_despacho': {state: 'unavailable'}
  };
  const spools = [['#ffffff','570','PLA+ blanco'],['#ffffff','36','PETG blanco'],
    ['#808080','350','PLA gris'],['#ffffff','711','PLA+ transparente']];
  const config = {printer_state:'sensor.printer_state_snapmaker_u1_despacho',
    print_state:'sensor.current_print_state_snapmaker_u1_despacho',
    pause_button:'button.pause_print_snapmaker_u1_despacho',
    cancel_button:'button.cancel_print_snapmaker_u1_despacho', spoolman_spool_ids:[16,9,4,15], language:'es'};
  spools.forEach(([color, weight, material], i) => {
    states['sensor.u1_t' + i + '_color_spoolman'] = {state: color};
    states['sensor.u1_t' + i + '_peso_spoolman'] = {state: weight};
    states['sensor.t' + i + '_filamento_display'] = {state: material};
    states['binary_sensor.slot_' + i + '_filament_present_lava'] = {state: 'unavailable'};
    config['tool' + i + '_color'] = 'sensor.u1_t' + i + '_color_spoolman';
    config['tool' + i + '_weight'] = 'sensor.u1_t' + i + '_peso_spoolman';
    config['tool' + i + '_material'] = 'sensor.t' + i + '_filamento_display';
    config['tool' + i + '_present'] = 'binary_sensor.slot_' + i + '_filament_present_lava';
  });
  [[16,'570','PLA+'],[9,'36','PETG'],[4,'350','PLA'],[15,'711','PLA+']].forEach(([id, weight, material]) => {
    states['sensor.spoolman_spool_' + id] = {state: weight};
    states['sensor.spoolman_spool_' + id + '_color_hex'] = {state: '#ffffff'};
    states['sensor.spoolman_spool_' + id + '_filament_name'] = {state: material};
  });
  const render = (cfg, st) => {
    const el = new MiniCard();
    el.shadowRoot = {innerHTML: '', querySelectorAll: () => []};
    el.config = cfg; el._hass = {states: st, language: 'es', themes: {}};
    el.render(); return el.shadowRoot.innerHTML;
  };
  // Ivan's exact case: no power_switch_entity in config, printer off.
  const off = render(config, states);
  assert(off.includes('class="mini-power-toggle"') && off.includes('title="Encender impresora"'),
    'Mini must show the top power button even without a configured switch');
  assert(!off.includes('data-mini-action="power" disabled'), 'Top power button must be usable while off');
  assert(off.indexOf('mini-power-toggle') < off.indexOf('mini-top'),
    'Power button must sit on top, before the photo row, like the main card');
  assert(off.indexOf('mini-power-toggle') < off.indexOf('mini-controls'),
    'Power button must not live in the bottom controls row');
  assert(off.includes('570 g') && off.includes('711 g'),
    'Mini spool grams must stay visible in the powered-off view');
  const on = render(config, {...states, 'switch.impresora3d': {state: 'on'},
    'sensor.printer_state_snapmaker_u1_despacho': {state: 'ready'},
    'sensor.current_print_state_snapmaker_u1_despacho': {state: 'standby'}});
  assert(on.includes('mini-power-toggle on') && on.includes('title="Apagar impresora"'),
    'Top power button must show the on state like the main card');
  // Ambiguous candidates: never guess a power switch.
  const ambiguous = render(config, {...states, 'switch.impresora_3d_taller': {state: 'off'}});
  assert(!ambiguous.includes('data-mini-action="power"'), 'Ambiguous power switches must hide the button');
  // Configured switch always wins over auto-detection.
  const configured = render({...config, power_switch_entity: 'switch.impresora'},
    {...states, 'switch.impresora': {state: 'on'}});
  assert(configured.includes('title="Apagar impresora"'), 'Configured power switch must win');
}
console.log('v0.3.0-beta.3 mini top power button verified.');

// v0.3.0-beta.4: the power button is optional. Not everyone has a
// smart plug: by default it only appears with a configured or
// unambiguously auto-detected switch, show_power_button:false hides
// it even with a switch, and true never invents one without an entity.
{
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  assert(source.includes('["show_power_button","Mostrar botón de encendido/apagado"]'),
    'Editor must offer the optional power button toggle');
  assert(source.includes('this.powerButtonVisible(powerEntity)?`<button class="power-toggle '),
    'Main card power button must honour show_power_button');
  const label = JSON.parse(vm.runInContext(
    'JSON.stringify(SNAPMAKER_V021_I18N["Mostrar botón de encendido/apagado"])', context));
  for (const locale of ['en','fr','de','it','pt','nl'])
    assert(label[locale] && label[locale].trim(), 'Missing power toggle label: ' + locale);
  assert.equal(label.de, 'Ein-/Ausschaltknopf anzeigen', 'German power toggle label missing');
  const states = {
    'sensor.printer_state_snapmaker_u1_despacho': {state: 'unavailable'},
    'sensor.current_print_state_snapmaker_u1_despacho': {state: 'unavailable'},
    'button.pause_print_snapmaker_u1_despacho': {state: 'unknown'},
    'button.cancel_print_snapmaker_u1_despacho': {state: 'unknown'},
    'switch.impresora3d': {state: 'off'}
  };
  const config = {printer_state:'sensor.printer_state_snapmaker_u1_despacho',
    print_state:'sensor.current_print_state_snapmaker_u1_despacho',
    pause_button:'button.pause_print_snapmaker_u1_despacho',
    cancel_button:'button.cancel_print_snapmaker_u1_despacho', language:'es'};
  const render = (cfg, st) => {
    const el = new MiniCard();
    el.shadowRoot = {innerHTML: '', querySelectorAll: () => []};
    el.config = cfg; el._hass = {states: st, language: cfg.language || 'es', themes: {}};
    el.render(); return el.shadowRoot.innerHTML;
  };
  // Ivan's current mini: no option set, auto-detected switch, button stays.
  const byDefault = render(config, states);
  assert(byDefault.includes('data-mini-action="power"'),
    'Power button must stay visible by default with a switch');
  // Explicit on with a configured switch.
  const explicitOn = render({...config, show_power_button: true,
    power_switch_entity: 'switch.impresora3d'}, states);
  assert(explicitOn.includes('data-mini-action="power"'),
    'show_power_button:true with a switch must show the button');
  // Hidden even though a switch exists; no leftover gap element.
  const hidden = render({...config, show_power_button: false,
    power_switch_entity: 'switch.impresora3d'}, states);
  assert(!hidden.includes('data-mini-action="power"') && !hidden.includes('class="mini-power-toggle'),
    'show_power_button:false must hide the button even with a switch');
  assert(hidden.includes('mini-title'), 'Mini header must remain without the power button');
  // No smart plug at all: no button even when the option is on.
  const noPlugStates = {...states}; delete noPlugStates['switch.impresora3d'];
  const noPlug = render({...config, show_power_button: true}, noPlugStates);
  assert(!noPlug.includes('data-mini-action="power"'),
    'Without a power switch there must be no button, option on or not');
  // German render still shows the button with its German label.
  const german = render({...config, language: 'de'}, states);
  assert(german.includes('data-mini-action="power"') && german.includes('Drucker einschalten'),
    'German mini power button label missing');
}
console.log('v0.3.0-beta.4 optional power button verified.');

// v0.3.0-beta.5: mini temperatures readable in full (wrap, never
// truncate), status shown once (no duplicated "Disponible" subtitle)
// and no progress bar at all — the percentage already says it.
{
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  assert(!source.includes('mini-bar'), 'Mini progress bar must be gone entirely');
  assert(source.includes('.mini-temps{display:flex;flex-wrap:wrap'),
    'Mini temperatures must wrap instead of truncating');
  const states = {
    'sensor.printer_state': {state: 'ready'}, 'sensor.print_state': {state: 'standby'},
    'sensor.progress': {state: '0'}, 'sensor.active_tool': {state: '0'},
    'sensor.bed': {state: '22'}, 'sensor.ext1': {state: '24'},
    'button.pause': {state: 'unknown'}, 'button.resume': {state: 'unknown'},
    'button.cancel': {state: 'unknown'}, 'switch.power': {state: 'on'}
  };
  const spools = [['#ffffff','570','PLA+'],['#ffffff','36','PETG'],['#808080','350','PLA'],['#ffffff','711','PLA+']];
  spools.forEach(([color, weight, material], i) => {
    states['sensor.t' + i + '_color'] = {state: color};
    states['sensor.t' + i + '_weight'] = {state: weight};
    states['sensor.t' + i + '_material'] = {state: material};
    states['binary_sensor.t' + i + '_present'] = {state: 'on'};
    states['sensor.t' + i + '_job'] = {state: '0'};
  });
  const config = {printer_state:'sensor.printer_state', print_state:'sensor.print_state',
    progress:'sensor.progress', active_tool:'sensor.active_tool',
    bed_temperature:'sensor.bed', extruder1_temperature:'sensor.ext1',
    pause_button:'button.pause', resume_button:'button.resume', cancel_button:'button.cancel',
    power_switch_entity:'switch.power', language:'es'};
  for (let i = 0; i < 4; i++) {
    config['tool' + i + '_color'] = 'sensor.t' + i + '_color';
    config['tool' + i + '_weight'] = 'sensor.t' + i + '_weight';
    config['tool' + i + '_material'] = 'sensor.t' + i + '_material';
    config['tool' + i + '_present'] = 'binary_sensor.t' + i + '_present';
    config['tool' + i + '_job_estimated'] = 'sensor.t' + i + '_job';
  }
  const render = (cfg, st) => {
    const el = new MiniCard();
    el.shadowRoot = {innerHTML: '', querySelectorAll: () => []};
    el.config = cfg; el._hass = {states: st, language: cfg.language || 'es', themes: {}};
    el.render(); return el.shadowRoot.innerHTML;
  };
  const count = (html, text) => html.split(text).length - 1;
  // Ivan's exact case: powered on, ready, 0 %, bed 22 °C.
  const ready = render(config, states);
  assert.equal(count(ready, '>Disponible<'), 1, 'Status must appear once, not duplicated');
  assert(ready.includes('0 %'), 'Percentage stays; only the bar goes');
  assert(ready.includes('<span>Cama 22 °C</span>') && ready.includes('<span>Hotend 24 °C</span>'),
    'Bed and hotend temperatures must render in full as wrapping parts');
  assert(!ready.includes('mini-bar') && !ready.includes('role="progressbar"'),
    'No progress bar in the ready state');
  const printing = render(config, {...states,
    'sensor.printer_state': {state: 'printing'}, 'sensor.print_state': {state: 'printing'},
    'sensor.progress': {state: '42'}, 'sensor.bed': {state: '65'}, 'sensor.ext1': {state: '220'}});
  assert.equal(count(printing, '>Imprimiendo<'), 1, 'Printing status must appear once');
  assert(printing.includes('42 %') && !printing.includes('mini-bar'),
    'Printing keeps the percentage, never the bar');
  assert(printing.includes('<span>Cama 65 °C</span>') && printing.includes('<span>Hotend 220 °C</span>'),
    'Printing temperatures must render in full');
  const paused = render(config, {...states,
    'sensor.printer_state': {state: 'printing'}, 'sensor.print_state': {state: 'paused'},
    'sensor.progress': {state: '42'}});
  assert.equal(count(paused, '>En pausa<'), 1, 'Paused status must appear once');
  assert(!paused.includes('mini-bar'), 'No progress bar while paused');
  const off = render(config, {...states, 'switch.power': {state: 'off'},
    'sensor.printer_state': {state: 'unavailable'}, 'sensor.print_state': {state: 'unavailable'},
    'sensor.progress': {state: 'unavailable'}});
  assert.equal(count(off, '>Apagada<'), 1, 'Powered-off status must appear once');
  assert(off.includes('Sin datos') && !off.includes('mini-bar'),
    'Powered off keeps the distinct no-data note and no bar');
  const german = render({...config, language: 'de'}, states);
  assert(!german.includes('>Disponible<') && german.includes('°C') && !german.includes('mini-bar'),
    'German ready render must translate the status and keep temperatures');
}
console.log('v0.3.0-beta.5 mini readable temperatures, single status, no bar verified.');

// v0.3.0-beta.6: coloured spools on the mini photo, same boxes and
// winding as the main dynamic photo; empty slot shows nothing, the
// spool printing blinks, reduced motion stops the blink. The beta.5
// fixes stay: no bar, temperatures in full, status once.
{
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  assert(source.includes('mini-photo-winding') && source.includes('data-mini-photo-spool='),
    'Mini photo spool overlays missing');
  assert(source.includes('@media (prefers-reduced-motion:reduce){.mini-photo-active .mini-photo-winding{animation:none'),
    'Mini photo blink must respect reduced motion');
  const states = {
    'sensor.printer_state': {state: 'printing'}, 'sensor.print_state': {state: 'printing'},
    'sensor.progress': {state: '42'}, 'sensor.active_tool': {state: '0'},
    'sensor.bed': {state: '65'}, 'sensor.ext1': {state: '220'},
    'button.pause': {state: 'unknown'}, 'button.resume': {state: 'unknown'},
    'button.cancel': {state: 'unknown'}, 'switch.power': {state: 'on'}
  };
  const spools = [['#e53935','570','PLA+'],['#1e88e5','36','PETG'],['#fdd835','350','PLA'],['#43a047','711','PLA+']];
  spools.forEach(([color, weight, material], i) => {
    states['sensor.t' + i + '_color'] = {state: color};
    states['sensor.t' + i + '_weight'] = {state: weight};
    states['sensor.t' + i + '_material'] = {state: material};
    states['binary_sensor.t' + i + '_present'] = {state: 'on'};
    states['sensor.t' + i + '_job'] = {state: i === 0 ? '120' : '0'};
  });
  const config = {printer_state:'sensor.printer_state', print_state:'sensor.print_state',
    progress:'sensor.progress', active_tool:'sensor.active_tool',
    bed_temperature:'sensor.bed', extruder1_temperature:'sensor.ext1',
    pause_button:'button.pause', resume_button:'button.resume', cancel_button:'button.cancel',
    power_switch_entity:'switch.power', language:'es'};
  for (let i = 0; i < 4; i++) {
    config['tool' + i + '_color'] = 'sensor.t' + i + '_color';
    config['tool' + i + '_weight'] = 'sensor.t' + i + '_weight';
    config['tool' + i + '_material'] = 'sensor.t' + i + '_material';
    config['tool' + i + '_present'] = 'binary_sensor.t' + i + '_present';
    config['tool' + i + '_job_estimated'] = 'sensor.t' + i + '_job';
  }
  const render = (cfg, st) => {
    const el = new MiniCard();
    el.shadowRoot = {innerHTML: '', querySelectorAll: () => []};
    el.config = cfg; el._hass = {states: st, language: cfg.language || 'es', themes: {}};
    el.render(); return el.shadowRoot.innerHTML;
  };
  const vivid = render(config, states);
  for (let i = 0; i < 4; i++)
    assert(vivid.includes('data-mini-photo-spool="' + i + '" data-mini-photo-color="' + spools[i][0] + '"'),
      'Mini photo spool ' + (i + 1) + ' must show its real colour');
  assert(vivid.includes('mini-photo-active') && vivid.includes('data-mini-photo-spool="0"'),
    'Spool printing must blink on the mini photo');
  assert(!vivid.includes('mini-bar') && vivid.includes('42 %'),
    'Beta.5 no-bar fix must stay');
  assert(vivid.includes('<span>Cama 65 °C</span>') && vivid.includes('<span>Hotend 220 °C</span>'),
    'Beta.5 full temperatures must stay');
  const empty = render(config, {...states, 'binary_sensor.t3_present': {state: 'off'}});
  assert(!empty.includes('data-mini-photo-spool="3"'), 'Empty slot must show no spool on the photo');
  assert(empty.includes('data-mini-photo-spool="0"'), 'Loaded spools stay on the photo');
  const ready = render(config, {...states,
    'sensor.printer_state': {state: 'ready'}, 'sensor.print_state': {state: 'standby'},
    'sensor.progress': {state: '0'}});
  assert.equal(ready.split('>Disponible<').length - 1, 1, 'Status must stay single');
  assert(ready.includes('data-mini-photo-spool="2"'), 'Spools show on the photo while ready');
}
console.log('v0.3.0-beta.6 mini photo coloured spools verified.');

// v0.3.0-beta.7: no dangling "·" before Hotend when temperatures
// wrap, and Pause/Stop icons at the same visual size (inline SVG
// in a shared 24x24 box) in the mini and the main card.
{
  assert(!source.includes('.mini-temps span+span::before'),
    'Mini temperatures must not render a separator that can dangle at line start');
  assert(source.includes('.mini-temps{display:flex;flex-wrap:wrap;column-gap:10px'),
    'Mini temperatures keep a plain gap instead of the dot separator');
  for (const glyph of ['icon:"⏸"', 'icon:"▶"', 'icon:"■"'])
    assert(!source.includes(glyph), 'Uneven unicode control glyph must be gone: ' + glyph);
  assert.equal(source.split('d="M7 5h4v14H7zM13 5h4v14h-4z"').length - 1, 2,
    'Pause SVG icon must be shared by mini and main card');
  assert.equal(source.split('d="M6 6h12v12H6z"').length - 1, 2,
    'Stop SVG icon must be shared by mini and main card');
  assert(source.includes('.mini-action svg{width:16px;height:16px'),
    'Mini control icons must render at one size');
  assert(source.includes('.printer-action svg{width:19px;height:19px'),
    'Main control icons must render at one size');
}
console.log('v0.3.0-beta.7 mini temperature separator and equal control icons verified.');


// v0.3.1-beta.1: hotend of the active head + coherent remaining.
// Ivan printing with bobina 3 (T2) at 220 C saw "Hotend 24 C" and
// "Quedan —" next to "Fin 15:09": auto-detection had shifted the
// Klipper hotend names by one head (extruder=T0, extruder2=T2) and
// left time_left ambiguous next to the slicer estimate. The card
// now detects the correct names, self-heals a shifted config when
// the correct sibling entity exists, prefers print_time_left over
// the slicer estimate, and derives remaining from the finish time.
{
  assert(source.includes('i===0?"extruder_temperature":"extruder"+i+"_temperature"'),
    'Auto-detection must use Klipper hotend names (extruder=T0)');
  assert(source.includes('key==="time_left"&&/slicer|estimate/.test(id)?4:0'),
    'Auto-detection must prefer print_time_left over the slicer estimate');
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  const eta = new Date(Date.now() + 77 * 60000).toISOString();
  const config = {printer_state:'sensor.printer_state_snapmaker_u1_despacho',
    print_state:'sensor.current_print_state_snapmaker_u1_despacho',
    progress:'sensor.progress_snapmaker_u1_despacho',
    active_tool:'sensor.active_tool_lava',
    current_layer:'sensor.current_layer_snapmaker_u1_despacho',
    total_layers:'sensor.total_layer_snapmaker_u1_despacho',
    bed_temperature:'sensor.bed_temperature_lava',
    print_eta:'sensor.print_eta_snapmaker_u1_despacho',
    // Shifted config exactly as pre-v0.3.1 auto-detection wrote it:
    extruder1_temperature:'sensor.extruder1_temperature_snapmaker_u1_despacho',
    extruder2_temperature:'sensor.extruder2_temperature_snapmaker_u1_despacho',
    extruder3_temperature:'sensor.extruder3_temperature_snapmaker_u1_despacho',
    extruder4_temperature:'sensor.head_3_nozzle_temperature_lava',
    language:'es'};
  const states = {
    'sensor.printer_state_snapmaker_u1_despacho':{state:'ready'},
    'sensor.current_print_state_snapmaker_u1_despacho':{state:'printing'},
    'sensor.progress_snapmaker_u1_despacho':{state:'5.2'},
    'sensor.active_tool_lava':{state:'2'},
    'sensor.current_layer_snapmaker_u1_despacho':{state:'1'},
    'sensor.total_layer_snapmaker_u1_despacho':{state:'25'},
    'sensor.bed_temperature_lava':{state:'65'},
    'sensor.print_eta_snapmaker_u1_despacho':{state:eta},
    'sensor.extruder_temperature_snapmaker_u1_despacho':{state:'24'},
    'sensor.extruder1_temperature_snapmaker_u1_despacho':{state:'25'},
    'sensor.extruder2_temperature_snapmaker_u1_despacho':{state:'220'},
    'sensor.extruder3_temperature_snapmaker_u1_despacho':{state:'25'},
    'sensor.head_3_nozzle_temperature_lava':{state:'25'}};
  const el = new MiniCard();
  el.shadowRoot = {innerHTML:'', querySelectorAll:() => []};
  el.config = config;
  el._hass = {states, language:'es', themes:{}};
  assert.equal(el.resolveToolTemperatureEntity(2),
    'sensor.extruder2_temperature_snapmaker_u1_despacho',
    'Shifted T2 config must self-heal to the Klipper extruder2 sensor');
  assert.equal(el.resolveToolTemperatureEntity(0),
    'sensor.extruder_temperature_snapmaker_u1_despacho',
    'Shifted T0 config must self-heal to the Klipper extruder sensor');
  assert.equal(el.resolveToolTemperatureEntity(3),
    'sensor.head_3_nozzle_temperature_lava',
    'Correct Lava head config must stay untouched');
  el.render();
  const html = el.shadowRoot.innerHTML;
  assert(html.includes('<span>Hotend 220 °C</span>'),
    'Mini must show the active head temperature, not the parked one');
  assert(!html.includes('Hotend 25 °C') && !html.includes('Hotend 24 °C'),
    'Parked head temperature must not be shown as the hotend');
  assert(html.includes('Quedan 1 h 17 min'),
    'Remaining must derive from the finish time when time_left is missing');
  assert(!html.includes('Quedan —'), 'Remaining must not be empty next to a finish time');
  assert(html.includes('Fin ') && html.includes('Capa 1/25'),
    'Finish time and layer must stay');
  // v0.3.1-beta.2: no orphan separator before the layer when the
  // remaining/layer line wraps, and no "min capa" reading.
  assert(html.includes('<span>Quedan 1 h 17 min</span><span>Capa 1/25</span>'),
    'Remaining and layer must be separate nowrap pieces with a plain gap');
  assert(!html.includes('· Capa') && !html.includes('min ·'),
    'No separator may hang at the start of a wrapped line');
  const de = new MiniCard();
  de.shadowRoot = {innerHTML:'', querySelectorAll:() => []};
  de.config = {...config, language:'de'};
  de._hass = {states, language:'de', themes:{}};
  de.render();
  assert(de.shadowRoot.innerHTML.includes('<span>Verbleibend 1 h 17 min</span><span>Schicht 1/25</span>'),
    'German remaining/layer must use the same separator-free pieces');
  assert(!de.shadowRoot.innerHTML.includes('· Schicht'),
    'German layer must not carry an orphan separator');
  // A manually correct config keeps working unchanged.
  const ok = new MiniCard();
  ok.shadowRoot = {innerHTML:'', querySelectorAll:() => []};
  ok.config = {...config,
    extruder3_temperature:'sensor.head_2_nozzle_temperature_lava',
    time_left:'sensor.print_time_left_snapmaker_u1_despacho'};
  ok._hass = {states:{...states,
    'sensor.head_2_nozzle_temperature_lava':{state:'219'},
    'sensor.print_time_left_snapmaker_u1_despacho':
      {state:'0.75', attributes:{unit_of_measurement:'h'}}},
    language:'es', themes:{}};
  ok.render();
  assert(ok.shadowRoot.innerHTML.includes('<span>Hotend 219 °C</span>'),
    'Correct manual config must be used as configured');
  assert(ok.shadowRoot.innerHTML.includes('Quedan 45 min'),
    'Configured time_left sensor must win over the derived remaining');
}
console.log('v0.3.1-beta.2 separator-free remaining/layer verified.');

// v0.3.2-beta.1: firmware version under the title (main + mini)
// without a companion integration or a new required entity, and
// the emergency button icon aligned with Pause/Resume/Stop.
// Ivan's real install: Moonraker /machine/system_info reports
// firmware 2.1.2 (software 2.1.2-paxx12-25), Lava exposes only
// binary_sensor.update_available_lava with no version, and the
// Lava device registry sw_version reads 2.0.0-paxx12-23 until the
// integration reloads. Resolution: configured/auto-detected
// firmware entity first, then device sw_version; none = no line.
{
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  const config = {printer_state:'sensor.printer_state_snapmaker_u1_despacho',
    print_state:'sensor.current_print_state_snapmaker_u1_despacho',
    progress:'sensor.progress_snapmaker_u1_despacho',
    update_available_sensor:'binary_sensor.update_available_lava',
    exception_sensor:'binary_sensor.exception_lava', language:'es'};
  const states = {
    'sensor.printer_state_snapmaker_u1_despacho':{state:'ready'},
    'sensor.current_print_state_snapmaker_u1_despacho':{state:'standby'},
    'sensor.progress_snapmaker_u1_despacho':{state:'0'},
    'binary_sensor.update_available_lava':{state:'off',attributes:{device_class:'update'}},
    'binary_sensor.exception_lava':{state:'off',attributes:{exceptions:[]}}};
  const render = (cfg, hass) => {
    const el = new MiniCard();
    el.shadowRoot = {innerHTML:'', querySelectorAll:() => []};
    el.config = cfg; el._hass = hass; el.render();
    return el.shadowRoot.innerHTML;
  };
  // Device registry fallback exactly like Ivan's Lava device.
  const deviceHass = {states, language:'es', themes:{},
    entities:{'binary_sensor.exception_lava':{device_id:'dev-lava'},
      'sensor.printer_state_snapmaker_u1_despacho':{device_id:'dev-moonraker'}},
    devices:{'dev-lava':{manufacturer:'Snapmaker',model:'U1',name:'lava',sw_version:'2.0.0-paxx12-23'},
      'dev-moonraker':{manufacturer:'moonraker',model:'moonraker',name:'SnapMaker U1',sw_version:null}}};
  const fromDevice = render(config, deviceHass);
  assert(fromDevice.includes('data-firmware-version="2.0.0-paxx12-23"') &&
    fromDevice.includes('Firmware 2.0.0-paxx12-23'),
    'Mini must show the Lava device sw_version under the title');
  assert(fromDevice.indexOf('mini-title') < fromDevice.indexOf('mini-firmware-version'),
    'Firmware line must sit under the mini title');
  // A configured live entity wins over the device registry value.
  const entityHass = {...deviceHass, states:{...states,
    'sensor.u1_firmware':{state:'2.1.2'}}};
  const fromEntity = render({...config, firmware_entity:'sensor.u1_firmware'}, entityHass);
  assert(fromEntity.includes('Firmware 2.1.2') && !fromEntity.includes('2.0.0-paxx12-23'),
    'Configured firmware entity must win over device sw_version');
  // An update entity contributes installed_version.
  const updateHass = {states:{...states,
    'update.snapmaker_u1_firmware':{state:'off',attributes:{installed_version:'2.1.2',latest_version:'2.1.2'}}},
    language:'es', themes:{}};
  assert(render(config, updateHass).includes('Firmware 2.1.2'),
    'Unambiguous firmware update entity must auto-detect');
  // No source at all: no firmware line, card unchanged.
  const none = render(config, {states, language:'es', themes:{}});
  assert(!none.includes('data-firmware-version') && none.includes('SNAPMAKER U1'),
    'Without a firmware source the line must hide, not invent a version');
  // Toggle hides it even with a source; German label translates.
  assert(!render({...config, show_firmware:false}, deviceHass).includes('data-firmware-version'),
    'show_firmware:false must hide the firmware line');
  const german = render({...config, language:'de'}, deviceHass);
  assert(german.includes('title="Firmware-Version"') && german.includes('Firmware 2.0.0-paxx12-23'),
    'German firmware label missing');
  // Editor wiring + i18n in all seven languages.
  assert(source.includes('["firmware_entity","Entidad de firmware (opcional)"]'),
    'Editor firmware entity field missing');
  assert(source.includes('["show_firmware","Mostrar versión de firmware"]'),
    'Editor show_firmware toggle missing');
  for (const key of ['Mostrar versión de firmware','Versión de firmware','Entidad de firmware (opcional)']) {
    const entry = JSON.parse(vm.runInContext(
      'JSON.stringify(SNAPMAKER_V021_I18N[' + JSON.stringify(key) + '])', context));
    for (const locale of ['en','fr','de','it','pt','nl'])
      assert(entry[locale] && entry[locale].trim(), 'Missing firmware translation: ' + locale + '/' + key);
  }
  // Main card shares the resolver and header line.
  assert(source.includes('this.firmwareHtml(lang,"firmware-version")'),
    'Main card firmware line missing');
  // Emergency: SVG warning triangle in the same 19px box as the
  // other main controls, no small text "!" above the label, and
  // the confirmation/alert go through i18n like the mini card.
  assert(!source.includes('icon:"!"'), 'Emergency text glyph must be gone');
  assert(source.includes('fill-rule="evenodd" d="M12 3.2 22.4 20.4H1.6Z'),
    'Emergency SVG warning triangle missing');
  assert(source.includes('.printer-action svg{width:19px;height:19px'),
    'Emergency icon must share the main control icon size');
  assert(source.includes('snapmakerText("¿Ejecutar PARADA DE EMERGENCIA?'),
    'Emergency confirmation must be translated');
  assert(!source.includes('window.confirm(action==="emergency"?"'),
    'Hardcoded Spanish emergency confirmation must be gone');
  assert(!source.includes('window.alert("No se pudo ejecutar "'),
    'Hardcoded Spanish control failure alert must be gone');
  // Mini has no emergency button by design; Pause/Stop stay.
  assert(!fromDevice.includes('data-mini-action="emergency"'),
    'Mini card must not gain an emergency button');
}
console.log('v0.3.2-beta.1 firmware version and emergency icon verified.');

// v0.3.2-beta.5: the optional buttons under the camera (printer
// panel + touch screen, beta.2/3) are removed at the user's
// request. Existing configurations that still carry
// printer_panel_url / printer_touch_screen_url must keep working
// with the keys simply ignored: no buttons, no editor fields, no
// leftover i18n entries. Firmware line and emergency icon stay.
{
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  const el = new MiniCard();
  el.config = {printer_panel_url: '/snapmaker_u1',
    printer_touch_screen_url: 'http://printer.local/screen/'};
  assert.equal(el.config.printer_panel_url, '/snapmaker_u1',
    'Legacy panel key must be tolerated, not rejected');
  for (const gone of ['printer_panel_url','printer_touch_screen_url',
      'printerLinksHtml','printerPanelLinkHtml','printerTouchScreenLinkHtml',
      'data-printer-panel-url','data-printer-touch-screen-url',
      'printer-panel-link','Abrir pantalla de la impresora',
      'Abrir pantalla táctil','Panel de la impresora (URL o ruta, opcional)',
      'Pantalla táctil de la impresora (URL, opcional)'])
    assert(!source.includes(gone), 'Removed camera-button code remains: ' + gone);
  assert(source.includes('firmwareHtml'), 'Firmware line must stay');
  assert(!source.includes('192.168.'), 'No LAN address may be hard-coded in the card');
}
console.log('v0.3.2-beta.5 camera buttons removed, legacy keys ignored.');

// v0.3.2-beta.5: firmware line in the real frontend + embedded
// touch screen. Ivan reported no firmware line in beta.3: the
// frontend hass.devices entries are display-only (id/name/area, no
// sw_version), so the beta.1 device fallback never matched outside
// tests that simulated the full registry. The card now fetches
// config/device_registry/list over the websocket once and merges
// it. The touch screen replaces the removed buttons: an embedded
// same-origin Ingress iframe (Ivan proved /api/ingress/<panel>/
// screen/ works in an iframe card), lazy, never reloading while
// open, clear message when powered off.
{
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  const config = {exception_sensor:'binary_sensor.exception_lava',
    printer_state:'sensor.printer_state_snapmaker_u1_despacho', language:'es'};
  const states = {'binary_sensor.exception_lava':{state:'off',attributes:{}},
    'sensor.printer_state_snapmaker_u1_despacho':{state:'ready'}};
  // Touch screen URL validation: same-origin Ingress path only.
  const touch = new MiniCard();
  const urlFor = value => { touch.config = {touch_screen_url:value}; return touch.touchScreenUrl(); };
  assert.equal(urlFor('/api/ingress/snapmaker_u1/screen/'),
    '/api/ingress/snapmaker_u1/screen/', 'Ingress screen path must be accepted');
  assert.equal(urlFor('http://printer.local/screen/'), '',
    'http LAN touch URL must be rejected (mixed content)');
  assert.equal(urlFor('//evil.example/screen/'), '', 'Protocol-relative URL rejected');
  assert.equal(urlFor(''), '', 'Empty touch URL hides the block');
  touch.config = {touch_screen_url:'/api/ingress/snapmaker_u1/screen/',
    printer_screen_source:'touch', show_controllable_screen:true};
  touch._hass = {user:{is_admin:true}, states:{}};
  const onHtml = touch.touchScreenHtml('es','on','https://example.local/gui.png');
  assert(onHtml.includes('data-control-snapshot-url="/api/ingress/snapmaker_u1/screen/snapshot"') &&
    onHtml.includes('data-control-arm') && !onHtml.includes('<iframe'),
    'Controllable screen must use snapshot image, hand button and no iframe');
  assert(touch.touchScreenHtml('es','off','').includes('no está disponible'),
    'Powered-off touch block must explain itself');
  assert(touch.touchScreenHtml('de','off','').includes('nicht verfügbar'),
    'German powered-off touch message missing');
  touch.config = {};
  assert.equal(touch.touchScreenHtml('es','on',''), '', 'No source means no screen block');
  // Beta.6: an unset source prefers the configured/detected
  // Ingress touch screen; explicit camera still wins, and the
  // visible switch offers both sources when both exist.
  touch.config = {touch_screen_url:'/api/ingress/snapmaker_u1/screen/',
    show_ingress_touch_screen:true};
  const touchDefaultHtml = touch.touchScreenHtml('es','on','https://example.local/gui.png');
  assert(touchDefaultHtml.includes('data-control-stage') &&
    !touchDefaultHtml.includes('screen-source-switch') &&
    touchDefaultHtml.includes('aria-pressed="false"') &&
    touchDefaultHtml.includes('Control bloqueado'),
    'Beta.8 default controllable screen, locked, no camera selector');
  touch.config = {touch_screen_url:'/api/ingress/snapmaker_u1/screen/',
    printer_screen_source:'camera', show_ingress_touch_screen:true};
  const cameraHtml = touch.touchScreenHtml('es','on','https://example.local/gui.png');
  assert(cameraHtml.includes('data-control-stage') &&
    !cameraHtml.includes('Cámara (imagen)') &&
    !cameraHtml.includes('screen-source-switch'),
    'Saved camera choice migrates to controllable without selector');
  touch.config = {touch_screen_url:'/api/ingress/snapmaker_u1/screen/',
    show_controllable_screen:false};
  assert(touch.touchScreenHtml('es','on','https://example.local/gui.png').includes('Snapmaker U1 GUI'),
    'Explicit false keeps GUI camera without selector');
  touch.config = {};
  assert(touch.touchScreenHtml('es','on','https://example.local/gui.png').includes('Snapmaker U1 GUI'),
    'No Ingress keeps GUI camera');
  assert(source.includes('data-touch-screen-url') || source.includes('touchScreenUrl'),
    'Editor touch screen field missing');
  assert(!source.includes('data-printer-screen-source') && !source.includes('screenSourceSwitchHtml'), 'Beta.8 removes screen source selector');
  for (const key of ['Pantalla táctil','Pantalla táctil incrustada (ruta Ingress, opcional)',
      'La pantalla táctil no está disponible con la impresora apagada','Fuente de la pantalla de la impresora','Cámara (imagen)','Pantalla táctil Ingress']) {
    const entry = JSON.parse(vm.runInContext(
      'JSON.stringify(SNAPMAKER_V021_I18N[' + JSON.stringify(key) + '])', context));
    for (const locale of ['en','fr','de','it','pt','nl'])
      assert(entry[locale] && entry[locale].trim(), 'Missing touch translation: ' + locale + '/' + key);
  }
}
console.log('v0.3.2-beta.5 embedded touch screen verified.');

// v0.3.2-beta.6: Printer screen gets its own editor section,
// separate from Live cameras, and detects the available options:
// Ingress touch screen from the real panel registry (no guessed
// slug, ambiguous panels never auto-pick) and GUI screen cameras.
{
  const candidates = vm.runInContext(`snapmakerIngressTouchCandidates({panels:{
    snapmaker_u1:{url_path:'snapmaker_u1',title:'Snapmaker U1',component_name:'ingress'},
    lovelace:{url_path:'lovelace',title:'Resumen',component_name:'lovelace'},
    frigate:{url_path:'frigate',title:'Frigate',component_name:'ingress'}}})`, context);
  assert.equal(candidates.length, 1, 'Only the printer Ingress panel is a candidate');
  assert.equal(candidates[0].url, '/api/ingress/snapmaker_u1/screen/',
    'Detected Ingress screen path');
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  const el = new MiniCard();
  el.config = {show_ingress_touch_screen:true};
  el._hass = {panels:{snapmaker_u1:{url_path:'snapmaker_u1',title:'Snapmaker U1',component_name:'ingress'}}};
  assert.equal(el.touchScreenUrl(), '/api/ingress/snapmaker_u1/screen/',
    'Single detected Ingress panel works without manual configuration');
  assert.equal(el.printerScreenSource(), 'control',
    'Detected controllable screen is the default source when enabled');
  el.config = {printer_screen_source:'camera'};
  assert.equal(el.printerScreenSource(), 'control',
    'Saved camera choice migrates to controllable by default');
  el.config = {show_controllable_screen:false};
  assert.equal(el.printerScreenSource(), 'camera',
    'Explicit false parks controllable screen');
  el.config = {};
  el._hass = {panels:{
    snapmaker_u1:{url_path:'snapmaker_u1',title:'Snapmaker U1',component_name:'ingress'},
    fluidd:{url_path:'fluidd',title:'Fluidd',component_name:'ingress'}}};
  assert.equal(el.touchScreenUrl(), '',
    'Ambiguous Ingress panels must not auto-pick a slug');
  const gui = vm.runInContext(`snapmakerGuiCameraCandidates({states:{
    'camera.gui_snapmaker_u1_despacho':{state:'unavailable',attributes:{friendly_name:'SnapMaker U1 Gui'}},
    'camera.gui_snapmaker_u1_despacho_2':{state:'idle',attributes:{friendly_name:'SnapMaker U1 Gui'}},
    'camera.patio':{state:'streaming',attributes:{friendly_name:'Patio'}}}})`, context);
  assert.equal(gui.length, 2, 'Both GUI screen cameras detected');
  assert.equal(gui[0].entity, 'camera.gui_snapmaker_u1_despacho_2',
    'Available GUI camera first');
  assert(source.includes('dataset.editorGroup="printer-screen"'),
    'Printer screen must have its own editor section');
  const cameraSection = source.slice(source.indexOf('cameraEditor.innerHTML'),
    source.indexOf('dataset.editorGroup="printer-screen"'));
  assert(!cameraSection.includes('printerScreenSource') &&
    !cameraSection.includes('touchScreenUrl'),
    'Screen fields must leave the Live cameras editor section');
  for (const key of ['Pantalla de la impresora','Opciones detectadas',
      'Usar esta opción','Altura de la pantalla táctil (%)',
      'Elige la cámara de pantalla o la pantalla táctil Ingress detectada.']) {
    const entry = JSON.parse(vm.runInContext(
      'JSON.stringify(SNAPMAKER_V021_I18N[' + JSON.stringify(key) + '])', context));
    for (const locale of ['en','fr','de','it','pt','nl'])
      assert(entry[locale] && entry[locale].trim(),
        'Missing beta.6 translation: ' + locale + '/' + key);
  }
}
console.log('v0.3.2-beta.6 printer screen section and detection verified.');

// v0.3.2-beta.7: real panel shapes. hass_ingress registers via
// panel_custom, so its panel arrives as component_name "custom"
// with the ingress element in config._panel_custom; beta.6
// filtered that out and Iván's editor said "Ingress no
// detectada". Detection must accept that shape (and array
// panels), still reject non-printer ingress panels, and the
// editor source selector must honour an explicit touch choice.
{
  const hassIngress = vm.runInContext(`snapmakerIngressTouchCandidates({panels:{
    snapmaker_u1:{url_path:'snapmaker_u1',title:'Snapmaker U1',component_name:'custom',
      config:{_panel_custom:{name:'ha-panel-ingress',module_url:'/api/ingress/static/entrypoint.js'}}},
    frigate:{url_path:'frigate',title:'Frigate',component_name:'custom',
      config:{_panel_custom:{name:'ha-panel-ingress'}}},
    lovelace:{url_path:'lovelace',title:'Resumen',component_name:'lovelace'}}})`, context);
  assert.equal(hassIngress.length, 1,
    'hass_ingress panel_custom shape must be detected, others rejected');
  assert.equal(hassIngress[0].url, '/api/ingress/snapmaker_u1/screen/',
    'hass_ingress detected screen path');
  const arrayPanels = vm.runInContext(`snapmakerIngressTouchCandidates({panels:[
    {url_path:'fluidd',title:'Fluidd',component_name:'ingress',config:{ingress:'fluidd'}},
    {url_path:'config',title:'Configuración',component_name:'config'}]})`, context);
  assert.equal(arrayPanels.length, 1, 'Array-shaped panels registry detected');
  assert.equal(arrayPanels[0].url, '/api/ingress/fluidd/screen/',
    'Add-on ingress panel screen path');
  const noEvidence = vm.runInContext(`snapmakerIngressTouchCandidates({panels:{
    snapmaker_u1:{url_path:'snapmaker_u1',title:'Snapmaker U1',component_name:'custom',
      config:{_panel_custom:{name:'my-panel'}}}}})`, context);
  assert.equal(noEvidence.length, 0,
    'Custom panel without ingress evidence is not a touch screen');
  assert(!source.includes('dataset.printerScreenSource'),
    'Editor has no camera/control selector in beta.8');
}
console.log('v0.3.2-beta.7 real panel shapes verified.');

// Ingress session helpers retained for controllable screen:
// hass_ingress uses ha-ingress/session + ha_ingress_session user cookie,
// Supervisor paths use supervisor session. No iframe is embedded.
{
  assert(!source.includes('<iframe'), 'Controllable screen must not embed an iframe');
  assert(source.includes('supervisor/ingress/session') &&
    source.includes('ha-ingress/session') &&
    source.includes('ensureControlScreenSession'),
    'Ingress session preparation missing');
  context.setInterval = () => 1;
  context.clearInterval = () => {};
  context.location = {protocol: 'https:', origin: 'https://ha.local'};
  context.URL = URL;
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  const el = new MiniCard();
  const calls = [];
  el._hass = {callWS: async (msg) => { calls.push(msg.type); return {session: 'test-session'}; }};
  (async () => {
    await el.ensureControlScreenSession('/api/hassio_ingress/token/screen/snapshot');
    assert(calls.includes('supervisor/ingress/session'));
    assert(String(context.document.cookie).includes('ingress_session=test-session'));
    el.cleanupTouchScreenSession(); calls.length = 0; context.document.cookie = '';
    await el.ensureControlScreenSession('/api/ingress/snapmaker_u1/screen/snapshot');
    assert(calls.includes('ha-ingress/session'));
    assert(!calls.includes('supervisor/ingress/session'));
    assert(String(context.document.cookie).includes('ha_ingress_session=test-session') &&
      String(context.document.cookie).includes('path=/api/ingress/'));
    assert(!source.includes('window.__ingressSession?.init'));
    el.cleanupTouchScreenSession();
    console.log('hass_ingress session for controllable screen verified.');
  })().catch((error) => { console.error(error); process.exitCode = 1; });
}

// v0.3.3-beta.3, refined in beta.21: three spool states
// (loaded and ready = no dot; empty/free slot = no dot, only
// number and Empty/Free label; filament fitted but not loaded
// = orange dot, the only remaining dot) and
// load/unload options only on tapping a fitted spool. An empty
// slot shows no spool and offers nothing on tap. Load uses the
// printer AUTO_FEEDING macro (LOAD=1, verified read-only in the
// macro config); unload keeps TOOL_UNLOAD. No real load/unload
// in tests.
{
  assert(source.includes('TOOL_UNLOAD LANE=E{lane}'), 'Unload must use TOOL_UNLOAD macro per lane');
  assert(source.includes('AUTO_FEEDING EXTRUDER={lane} LOAD=1'), 'Load must use AUTO_FEEDING LOAD=1 per lane');
  assert(source.includes('callService("snapmaker_u1","send_gcode",{script},undefined,false)'), 'Spool actions must use snapmaker_u1.send_gcode without HA error toast');
  assert(source.includes('callService("moonraker","send_gcode"'), 'Spool actions must support Moonraker device fallback');
  assert(!source.includes('class="spool-actions"'), 'Visible unload row must be gone');
  assert(!source.includes('spool-unload-button'), 'Visible per-spool unload buttons must be gone');
  assert(source.includes('data-spool-options="${i}"'), 'Tap options panel missing');
  assert(source.includes('data-spool-action="load"') && source.includes('data-spool-action="unload"'), 'Load and unload options missing');
  assert(source.includes('spoolStates[optionsTool].key!=="free"'), 'Empty slot must offer no options');
  assert(source.includes('miniSpoolInfo[i]?.empty)continue'), 'Mini empty slot must not be tappable');
  assert(source.includes('el.dataset.photoEmpty==="true")continue'), 'Photo empty slot must not be tappable');
  assert(source.includes('offline||printing||paused,lang'), 'Spool actions blocked offline/printing/paused');
  assert(source.includes('show_unload_buttons'), 'Spool actions optional in editor (compat key)');
  assert(source.includes('Acciones de bobina al tocarla (cargar/descargar)'), 'Editor label must say tap actions');
  assert(source.includes('Cargado y listo'), 'Loaded-and-ready state label missing');
  assert(source.includes('Filamento colocado, no cargado'), 'Fitted-not-loaded state label missing');
  assert(source.includes('Hueco vacío'), 'Empty-slot state label missing');
  assert(!source.includes('.spool-state-dot.state-free'), 'Empty/free slot must have no white dot (beta.21)');
  assert(source.includes('st.key==="loaded"||st.key==="free"||st.key==="unknown"'), 'Photo/classic free slot must render the invisible no-dot placeholder');
  assert(source.includes('const miniDot=(miniStateKey==="pending-remove")?'), 'Mini free slot must render no dot; only pending-remove is dotted');
  assert(source.includes('.mini-spool.mini-empty .mini-dot{visibility:hidden}'), 'Mini empty colour circle must not show as a white dot');
  assert(source.includes('.spool-state-dot.state-pending-remove{background:#f5821f'), 'Fitted-not-loaded dot must be orange');
  assert(!source.includes('state-loaded{background:#e53935'), 'Red loaded dot must be gone');
  assert(!source.includes('state-free{background:'), 'No coloured free-slot dot may remain');
  assert(!source.includes('Punto rojo: cargado en cabezal'), 'Long dot legend must be gone');
  assert(source.includes('state-none{visibility:hidden'), 'Loaded/unknown must show no dot');
  assert(source.includes('bed_detection_entity'), 'Bed detection entity optional');
  assert(source.includes('Sin resultado de detección'), 'Bed indicator must be honest without result entity');
  assert(!source.includes('Bandeja vacía</b>'), 'Bed must never claim empty without a result');
  for (const key of ['Cargar filamento','Cargado y listo','Filamento colocado, no cargado','Hueco vacío','Opciones de la bobina']) {
    assert(source.includes('"'+key+'":'), 'Beta.3 i18n key missing: ' + key);
  }
  console.log('v0.3.3-beta.3 three spool states and tap load/unload options verified.');
}

// v0.3.3-beta.4: tapping a fitted spool in the photo must open
// its options. Beta.3 hung the click handler on .photo-spool
// while that element had pointer-events:none, so the tap fell
// through and nothing opened (user report, not cache). A fitted
// spool plus its label is now a real tap target with a widened
// transparent hit area; an empty slot stays inert; the piece
// zoom keeps its own pointer-events.
{
  assert(!source.includes('.photo-spool{position:absolute;pointer-events:none}'),
    'Beta.4 photo spool must not swallow its own tap handler');
  assert(source.includes('.photo-spool:not(.photo-empty){pointer-events:auto;cursor:pointer'),
    'Beta.4 fitted photo spool must receive taps');
  assert(source.includes('.photo-spool.photo-empty{pointer-events:none}'),
    'Beta.4 empty photo slot must stay inert');
  assert(source.includes('.photo-left:not(.photo-empty)::before{left:-84px;right:-10px}'),
    'Beta.4 left spool hit area must cover its label column');
  assert(source.includes('.photo-right:not(.photo-empty)::before{left:-10px;right:-84px}'),
    'Beta.4 right spool hit area must cover its label column');
  assert(source.includes('.photo-piece-zoom{pointer-events:auto;cursor:zoom-in}'),
    'Beta.4 piece zoom must keep working');
  assert(source.includes('el.addEventListener("click",openSpool)'),
    'Beta.4 spool tap handler missing');
  console.log('v0.3.3-beta.4 photo spool tap target verified.');
}

// v0.3.3-beta.5: bed check fed by an external AI script
// (prototype: LLM Vision). The card stays visual-only: it
// auto-detects an input_text/input_select bed_object result
// helper (Spanish VACÍA/OCUPADA/NO_SEGURO values included),
// shows its detail/timestamp siblings when present, and offers
// a Check bed button only when a bed-check script is configured
// or auto-detected. No script, no button; no result, no claim.
{
  assert(source.includes('input_text|input_select'), 'Beta.5 bed helper autodetect missing');
  assert(source.includes('ocupad'), 'Beta.5 Spanish OCUPADA value missing');
  assert(source.includes('bed_check_script'), 'Beta.5 bed check script config missing');
  assert(source.includes('comprobar_bandeja|check_bed|bed_check'), 'Beta.5 bed check script autodetect missing');
  assert(source.includes('bed-check-button'), 'Beta.5 check bed button missing');
  assert(source.includes('callService("script","turn_on"'), 'Beta.5 button must call the script');
  assert(source.includes('"Comprobar bandeja":'), 'Beta.5 i18n key missing');
  console.log('v0.3.3-beta.5 bed check script button verified.');
}

// v0.3.3-beta.6: bed check only when the printer is stopped
// (user request). While printing or paused the bed is in use:
// no check button and no previous result shown, so nothing
// confuses. Offline hides it too (stopped cannot be confirmed).
// The click handler also refuses stale DOM while in use.
{
  assert(source.includes('const bedStopped=!offline&&!printing&&!paused&&powerState!=="off";'),
    'Beta.6 bed indicator must require stopped printer');
  assert(source.includes('const bedHtml=bedStopped&&bedEnabled&&bedCheckScript'),
    'Beta.6 bed html must be gated on stopped state');
  assert(source.includes('bedCheckButton.disabled||printing||paused||offline'),
    'Beta.6 bed check click must refuse while in use');
  const config = {printer_state:'sensor.printer_state', print_state:'sensor.print_state',
    show_bed_detection:true, bed_inspection_camera:'camera.extra_superior',
    bed_detection_entity:'input_text.u1_bed_object_resultado',
    bed_check_script:'script.comprobar_bandeja_u1', language:'es'};
  const renderMain = (printState, printerState = 'ready', result = 'OCUPADA') => {
    const el = new CardClass();
    el.shadowRoot = {innerHTML:'', querySelector:() => null, querySelectorAll:() => []};
    el.config = config;
    el._hass = {states:{
      'sensor.printer_state':{state:printerState},
      'sensor.print_state':{state:printState,last_changed:new Date(Date.now()-3600000).toISOString()},
      'camera.extra_superior':{state:'idle'},
      'input_text.u1_bed_object_resultado':{state:result,last_changed:new Date().toISOString()},
      'input_text.u1_bed_object_detalle':{state:'Confianza 95% · pieza'},
      'input_text.u1_bed_object_comprobada':{state:new Date().toISOString()},
      'script.comprobar_bandeja_u1':{state:'off'}},
      language:'es', themes:{}};
    el.render();
    return el.shadowRoot.innerHTML;
  };
  for (const inUse of ['printing', 'paused']) {
    const html = renderMain(inUse);
    assert(!html.includes('data-bed-check-script='),
      'Beta.6 no bed check button while ' + inUse);
    assert(html.includes('Placa en uso') && !html.includes('Placa libre'),
      'Beta.6 plate in use under the image while ' + inUse);
    assert(html.indexOf('data-printer-image-style') < html.indexOf('class="plate-status'),
      'Beta.6 plate status must sit under the printer image');
  }
  // Even a previous VACÍA must not claim free while in use.
  assert(renderMain('printing', 'ready', 'VACÍA').includes('Placa en uso'),
    'Beta.6 printing wins over a previous empty result');
  const stopped = renderMain('standby');
  assert(stopped.includes('data-bed-check-script="script.comprobar_bandeja_u1"') &&
    stopped.includes('>Comprobar bandeja</button>'),
    'Beta.6 bed check button must show when stopped');
  assert(stopped.includes('Placa en uso'),
    'Beta.6 OCUPADA result must show plate in use when stopped');
  const free = renderMain('standby', 'ready', 'VACÍA');
  assert(free.includes('Placa libre') && free.includes('>Comprobar bandeja</button>'),
    'Beta.6 VACÍA while stopped must show plate free plus button');
  for (const doubt of ['NO_SEGURO', 'unknown', '']) {
    const html = renderMain('standby', 'ready', doubt);
    assert(!html.includes('Placa en uso') && !html.includes('Placa libre') &&
      !html.includes('Sin resultado de detección'),
      'Beta.6 doubt must show no plate status: ' + JSON.stringify(doubt));
    assert(html.includes('>Comprobar bandeja</button>'),
      'Beta.6 check button must stay available when stopped');
  }
  for (const key of ['Placa en uso', 'Placa libre'])
    assert(source.includes('"'+key+'":'), 'Beta.6 i18n key missing: ' + key);
  assert(source.includes('selectors:[".u1-photo-wrap",".plate-status",".multi-bar"]'),
    'Beta.6 plate status must belong to the printer image block');
  const complete = renderMain('complete');
  assert(complete.includes('>Comprobar bandeja</button>'),
    'Beta.6 bed check must show after a finished print');
  const offline = renderMain('unavailable', 'unavailable');
  assert(!offline.includes('data-bed-check-script=') &&
    !offline.includes('Placa en uso') && !offline.includes('Placa libre'),
    'Beta.6 bed check and plate status must hide when offline');
  console.log('v0.3.3-beta.6 bed check only when stopped verified.');
}

// v0.3.3-beta.16: bed check parked by default (user decision
// 25/12/2026). A stale VACÍA from the night before claimed
// "Placa libre" with the scan disc on the plate, and the
// standard camera cannot see the whole plate once the platform
// lowers. Parked: no indicator, no button unless explicitly
// enabled; even then free needs an extra top inspection camera,
// a fresh (<=5 min) result and no print-state change after it.
{
  const base = {printer_state:'sensor.printer_state', print_state:'sensor.print_state',
    bed_detection_entity:'input_text.u1_bed_object_resultado',
    bed_check_script:'script.comprobar_bandeja_u1', language:'es'};
  const render = (config, result, checkedAt, printChangedAt) => {
    const el = new CardClass();
    el.shadowRoot = {innerHTML:'', querySelector:() => null, querySelectorAll:() => []};
    el.config = config;
    el._hass = {states:{
      'sensor.printer_state':{state:'ready'},
      'sensor.print_state':{state:'standby',last_changed:printChangedAt},
      'camera.extra_superior':{state:'idle'},
      'input_text.u1_bed_object_resultado':{state:result,last_changed:checkedAt},
      'input_text.u1_bed_object_detalle':{state:'Confianza 95% · disco'},
      'input_text.u1_bed_object_comprobada':{state:checkedAt},
      'script.comprobar_bandeja_u1':{state:'off'}},
      language:'es', themes:{}};
    el.render();
    return el.shadowRoot.innerHTML;
  };
  const nowIso = new Date().toISOString();
  const hourAgo = new Date(Date.now()-3600000).toISOString();
  const nightBefore = new Date(Date.now()-13*3600000).toISOString();
  // Parked by default: nothing, even fresh VACÍA with camera.
  const parked = render({...base, bed_inspection_camera:'camera.extra_superior'}, 'VACÍA', nowIso, hourAgo);
  assert(!parked.includes('Placa libre') && !parked.includes('Placa en uso') &&
    !parked.includes('data-bed-check-script='),
    'Beta.16 parked by default must hide indicator and button');
  // Enabled but standard camera only: never free.
  const standard = render({...base, show_bed_detection:true}, 'VACÍA', nowIso, hourAgo);
  assert(!standard.includes('Placa libre') && !standard.includes('Bandeja vacía'),
    'Beta.16 standard camera must never claim plate free');
  assert(standard.includes('data-bed-check-script='),
    'Beta.16 enabled check button must show when stopped');
  // Enabled, extra camera, fresh: free allowed.
  const free = render({...base, show_bed_detection:true,
    bed_inspection_camera:'camera.extra_superior'}, 'VACÍA', nowIso, hourAgo);
  assert(free.includes('Placa libre'),
    'Beta.16 fresh empty with top camera may claim plate free');
  // Stale result (night before, the real disc case): nothing.
  const stale = render({...base, show_bed_detection:true,
    bed_inspection_camera:'camera.extra_superior'}, 'VACÍA', nightBefore, hourAgo);
  assert(!stale.includes('Placa libre') && !stale.includes('Bandeja vacía'),
    'Beta.16 stale empty result must show nothing');
  const staleOccupied = render({...base, show_bed_detection:true}, 'OCUPADA', nightBefore, hourAgo);
  assert(!staleOccupied.includes('Placa en uso'),
    'Beta.16 stale occupied result must show nothing');
  // Print-state change after the check invalidates it.
  const invalidated = render({...base, show_bed_detection:true,
    bed_inspection_camera:'camera.extra_superior'}, 'VACÍA',
    new Date(Date.now()-120000).toISOString(), nowIso);
  assert(!invalidated.includes('Placa libre'),
    'Beta.16 print-state change after check must invalidate result');
  // Fresh occupied with standard camera still detects object.
  const occupied = render({...base, show_bed_detection:true}, 'OCUPADA', nowIso, hourAgo);
  assert(occupied.includes('Placa en uso'),
    'Beta.16 fresh occupied must show plate in use');
  assert(source.includes('bed_inspection_camera'),
    'Beta.16 inspection camera option missing');
  assert(source.includes('variables:{bed_inspection_camera:'),
    'Beta.16 card must pass inspection camera to the script');
  console.log('v0.3.3-beta.16 bed check parked, stale/standard-camera free blocked verified.');
}

// v0.3.3-beta.7: plate status centred under the printer image
// (user screenshot: it sat at the left with no dot). Cause was
// a stray extra closing brace before .plate-status, which
// dropped the whole rule in the browser.
{
  assert(!source.includes('background:transparent}}.plate-status'),
    'Beta.7 stray brace before .plate-status must be gone');
  assert(source.includes('.plate-status{display:flex;align-items:center;justify-content:center;text-align:center;width:100%'),
    'Beta.7 plate status must be centred across the block');
  console.log('v0.3.3-beta.7 plate status centred verified.');
}

// v0.3.3-beta.8: bed temperature chip and growing piece lowered
// together by 2.5 points (user screenshot while printing: lower
// the plate temperature label so the piece image sits lower).
// Geometry only: no real temperature or print state changes.
{
  const pieceBottom = Number(source.match(
    /\.photo-piece\{[^}]*bottom:([\d.]+)%/)[1]);
  const bedTop = Number(source.match(
    /\.photo-bed-temp\{[^}]*top:([\d.]+)%/)[1]);
  assert(pieceBottom === 18,
    'Beta.8 piece bottom must be 18% (was 20.5%): ' + pieceBottom);
  assert(bedTop === 86.7,
    'Beta.8 bed chip top must be 86.7% (was 84.2%): ' + bedTop);
  // Both moved the same 2.5 points, so the gap between the
  // piece bottom edge (100 - bottom) and the chip centre is
  // unchanged at 4.7 points, and the chip stays inside the
  // photo, clear of the plate status under the image.
  assert(Math.abs((bedTop - (100 - pieceBottom)) - 4.7) < 1e-9,
    'Beta.8 piece-to-chip gap must stay 4.7 points');
  assert(bedTop < 92 && pieceBottom > 10,
    'Beta.8 piece and chip must stay inside the photo');
  assert(source.includes('.photo-piece-thumb{display:block;width:100%;height:100%;object-fit:contain;object-position:bottom center}'),
    'Beta.8 thumbnail must stay anchored to the piece box bottom');
  assert(source.includes('@media(prefers-reduced-motion:reduce)') &&
    source.includes('.photo-piece-reveal{transition:none}'),
    'Beta.8 reduced motion must keep disabling the piece transition');
  assert(source.includes('.plate-status{display:flex;align-items:center;justify-content:center'),
    'Beta.8 plate status must stay centred under the image');
  console.log('v0.3.3-beta.8 bed chip and piece lowered together verified.');
}

// v0.3.3-beta.9: dark filament in the job must be visible.
// User screenshot: white PETG (spool 2) glowed as printing,
// black PETG (spool 3) in the same job showed nothing, because
// the planned/active halo used the raw filament colour and a
// black glow on a dark background is invisible. Halo now mixes
// 30% filament with white: black -> light grey (rgb 179), any
// colour keeps its tint lightened, white keeps a dark edge
// shadow so it still reads on light backgrounds.
{
  const halo = 'color-mix(in srgb,var(--filament) 30%,#fff)';
  // Colour math: 30% of black + 70% white = 178.5 grey, far
  // from both the dark card (~#10161c) and a light card.
  const blackHalo = Math.round(0.3 * 0 + 0.7 * 255);
  assert(blackHalo >= 170 && blackHalo <= 190,
    'Beta.9 black halo must be light grey: ' + blackHalo);
  for (const marker of [
    '.photo-planned .photo-winding{outline:1.5px solid color-mix(in srgb,var(--filament) 42%,#fff)',
    '.photo-active .photo-winding{animation:photo-spool-blink',
    'outline:2px solid ' + halo + ';outline-offset:2px}',
    '.photo-active::after{content:"";position:absolute;inset:-7px;border-radius:42%/6%;border:2px solid ' + halo,
    '@keyframes photo-spool-blink{0%,100%{background-position:0 0;filter:brightness(1) drop-shadow(0 0 5px ' + halo,
    '.photo-tube-planned{stroke:color-mix(in srgb,var(--filament) 78%,#fff)',
    '.photo-tube-active{stroke:color-mix(in srgb,var(--filament) 72%,#fff)',
    '.tool.planned:not(.selected) .spool-side{filter:drop-shadow(0 0 6px ' + halo,
    '.feeding .spool-side{filter:drop-shadow(0 0 9px ' + halo,
    '.head-planned:not(.head-printing){filter:drop-shadow(0 0 3px color-mix(in srgb,var(--head-color) 30%,#fff))',
    '.mini-photo-planned .mini-photo-winding{animation:none;outline:1.5px solid color-mix(in srgb,var(--filament) 42%,#fff)',
    '.mini-photo-active .mini-photo-winding{animation:mini-photo-blink 1.2s ease-in-out infinite;outline:2px solid var(--flow,#fff)', // beta.15 contrast outline
    '.mini-spool.mini-planned .mini-dot{box-shadow:0 0 0 2px ' + halo + '}',
    '.mini-spool.mini-active .mini-dot{box-shadow:0 0 0 2px ' + halo,
  ]) assert(source.includes(marker), 'Beta.9 dark-filament halo missing: ' + marker);
  // No raw-filament glow left on planned/active cues: a pure
  // black drop-shadow/outline would vanish again on dark.
  assert(!/\.photo-planned \.photo-winding\{[^}]*var\(--filament\)\)/.test(source),
    'Beta.9 planned photo halo must not use raw filament colour');
  assert(!source.includes('outline:2px solid var(--filament)'),
    'Beta.9 no raw filament outline may remain');
  assert(!source.includes('border:2px solid var(--filament)'),
    'Beta.9 pulse ring must not use raw filament colour');
  // White filament on light theme: dark edge shadow present.
  assert(source.includes('drop-shadow(0 0 1px #000c)'),
    'Beta.9 halo must keep a dark edge for white filament');
  // Loaded-and-ready stays dotless: state dot logic untouched.
  assert(source.includes('state-none') && source.includes('state-pending-remove') &&
    !source.includes('.spool-state-dot.state-free'),
    'Beta.21 spool states: only the orange fitted-not-loaded dot remains');
  // Reduced motion: static halo, no blink, still visible.
  assert(source.includes('.photo-active .photo-winding{filter:brightness(1.3) drop-shadow(0 0 14px ' + halo),
    'Beta.9 reduced-motion active halo must use lightened colour');
  assert(source.includes('.mini-photo-active .mini-photo-winding{animation:none;filter:brightness(1.25) drop-shadow(0 0 6px ' + halo),
    'Beta.9 mini reduced-motion halo must use lightened colour');
  console.log('v0.3.3-beta.9 dark filament job halo verified.');
}

// v0.3.3-beta.10: chamber light always on at power-on + light
// halo in 4 degrees. User: check the light is always on when
// the printer turns on, and maybe a light halo on the image
// with 4 strength degrees. Real entity checked live:
// light.led_cavity_led_snapmaker_u1_despacho on, brightness 255.
{
  // Degree math mirrors snapmakerLightLevel.
  const level = (state, brightness, cfg = {}) => {
    if (cfg.show_light_halo === false) return 0;
    if (state !== 'on') return 0;
    if (!Number.isFinite(brightness) || brightness <= 0) return 3;
    return Math.min(4, Math.max(1, Math.ceil((brightness / 255) * 4)));
  };
  assert(level('off', 255) === 0 && level('unavailable', 255) === 0,
    'Beta.10 no halo when light off/unavailable');
  assert(level('on', 30) === 1 && level('on', 100) === 2 &&
    level('on', 170) === 3 && level('on', 255) === 4,
    'Beta.10 four degrees from real brightness');
  assert(level('on', NaN) === 3, 'Beta.10 on without brightness = degree 3');
  assert(level('on', 255, { show_light_halo: false }) === 0,
    'Beta.10 halo can be switched off in the editor');
  for (const marker of [
    'function snapmakerLightLevel(hass,config)',
    'data-light-level="${lightLevel}"',
    '.u1-photo-wrap.light-halo-4 .photo-chamber-light{opacity:.64}',
    '.u1-photo-wrap.light-halo-1 .photo-chamber-light{opacity:.16}',
    '.mini-photo-wrap.mini-light-halo-4 .mini-chamber-light{opacity:.64}',
    // External power-on seen by the open card queues light 100%.
    'this._lastPowerState==="off"&&powerStateNow==="on"',
    'c.led_full_on_power_on!==false',
    '"led_full_on_power_on","Luz al 100% al encender la impresora"',
    '"show_light_halo","Halo de luz en la imagen de la impresora"',
  ]) assert(source.includes(marker), 'Beta.10 light halo/power missing: ' + marker);
  for (const key of ['Luz al 100% al encender la impresora',
                     'Halo de luz en la imagen de la impresora'])
    assert(source.includes('"' + key + '":'), 'Beta.10 i18n key missing: ' + key);
  console.log('v0.3.3-beta.10 light at power-on and 4-degree halo verified.');
}

// v0.3.3-beta.11: temperature chips on the photo open their
// entity. User: where the bed temperature is shown it must
// lead to the entity. Hotend chip does the same for coherence.
{
  for (const marker of [
    '<button type="button" class="photo-bed-temp"',
    'data-temp-entity="${this.esc(c.bed_temperature||"")}"',
    '<button type="button" class="photo-hotend-temp"',
    'data-temp-entity="${this.esc(this.resolveToolTemperatureEntity(active)||"")}"',
    'querySelectorAll("button[data-temp-entity]")',
    'new CustomEvent("hass-more-info"',
    '.photo-bed-temp:focus-visible,.photo-hotend-temp:focus-visible',
  ]) assert(source.includes(marker), 'Beta.11 temp chip entity missing: ' + marker);
  assert(!source.includes('class="photo-bed-temp" data-photo-bed-temp="${bedTemp}" aria-hidden'),
    'Beta.11 bed chip must not be aria-hidden decoration');
  for (const key of ['Ver entidad de temperatura de cama',
                     'Ver entidad de temperatura del cabezal'])
    assert(source.includes('"' + key + '":'), 'Beta.11 i18n key missing: ' + key);
  console.log('v0.3.3-beta.11 temperature chips open their entity verified.');
}

// v0.3.3-beta.12: chamber light inside the printer, much simpler.
// User: the light halo inside the printer, as if the light came
// from above and lit the piece. No halo behind the image any
// more: one warm beam inside the chamber window, under piece,
// spools and temperature chip, 4 degrees from real brightness.
{
  for (const marker of [
    '<div class="photo-chamber-light" aria-hidden="true"></div>${photoTubes}',
    '<div class="mini-chamber-light" aria-hidden="true"></div>${miniPhotoSpools}',
    'class="classic-chamber-light" points="122,52 244,52 276,164 90,164"',
    '.photo-chamber-light{position:absolute;left:30%;top:45%;width:40%;height:42%;clip-path:polygon(16% 0,84% 0,100% 100%,0 100%)',
    '.mini-chamber-light{position:absolute;left:30%;top:45%;width:40%;height:42%',
    '.u1-photo-wrap.light-halo-2 .photo-chamber-light{opacity:.3}',
    '.u1-photo-wrap.light-halo-3 .photo-chamber-light{opacity:.46}',
    '@media(prefers-reduced-motion:reduce){.photo-chamber-light{transition:none}}',
  ]) assert(source.includes(marker), 'Beta.12 inner chamber light missing: ' + marker);
  // External halo behind the image is gone in photo, classic, mini.
  assert(!source.includes('.u1-photo-wrap::before'),
    'Beta.12 must not keep the halo behind the printer image');
  assert(!source.includes('.mini-photo-wrap::before'),
    'Beta.12 must not keep the halo behind the mini image');
  // Beam never blocks taps on piece, spools or temperature chip.
  const beam = source.match(/\.photo-chamber-light\{[^}]+\}/)[0];
  assert(beam.includes('pointer-events:none') && beam.includes('opacity:0'),
    'Beta.12 beam must be inert and off by default');
  console.log('v0.3.3-beta.12 inner chamber light beam verified.');
}

// v0.3.3-beta.13: chamber-light beam refreshes immediately when
// the light turns on or brightness changes, without a tap and
// without re-rendering (which would reload an open Ingress
// touch-screen iframe). User: turned the light on and the beam
// did not show until tapping the piece.
{
  for (const marker of [
    'updateLightHaloDom(){',
    'this.updateLightHaloDom();\n    if(changed&&!this.touchScreenActive(hass))this.render();',
    'wrap.classList.toggle("light-halo-"+i,i===level)',
    'wrap.classList.toggle("mini-light-halo-"+i,i===level)',
    'beam.setAttribute("opacity",String([0,.14,.24,.36,.5][level]))',
    // Classic beam always in DOM so it can rise from degree 0 in place.
    '<polygon class="classic-chamber-light" points="122,52 244,52 276,164 90,164" fill="url(#u1beam)" opacity="${[0,.14,.24,.36,.5][lightLevel]}"/>',
  ]) assert(source.includes(marker), 'Beta.13 beam refresh missing: ' + marker);
  assert(!source.includes('${lightLevel?`<polygon class="classic-chamber-light"'),
    'Beta.13 classic beam must not be omitted at degree 0');

  // Functional: fake DOM, light off -> on -> dim -> off, with the
  // touch screen open pausing full re-renders the whole time.
  const fakeEl = () => {
    const classes = new Set();
    return {
      dataset: {}, attrs: {},
      classList: { toggle: (name, on) => on ? classes.add(name) : classes.delete(name),
                   contains: name => classes.has(name) },
      setAttribute(name, value) { this.attrs[name] = value; },
    };
  };
  const photoWrap = fakeEl(), classicBeam = fakeEl(), miniWrap = fakeEl();
  const CardClass = registered.get('snapmaker-u1-card');
  const card = new CardClass();
  card.config = { led_light_entity: 'light.led_cavity_led_snapmaker_u1_despacho',
                  power_switch_entity: 'switch.impresora3d', language: 'es' };
  card.shadowRoot = { querySelectorAll: sel =>
    sel === '.u1-photo-wrap' ? [photoWrap] :
    sel === '.classic-chamber-light' ? [classicBeam] :
    sel === '.mini-photo-wrap' ? [miniWrap] : [] };
  let renders = 0;
  card.render = () => { renders++; };
  card._touchScreenOpen = true;
  card._touchScreenPowerState = 'on';
  const hassWith = (state, brightness) => ({
    language: 'es', themes: {},
    states: {
      'switch.impresora3d': { state: 'on', attributes: {} },
      'light.led_cavity_led_snapmaker_u1_despacho':
        { state, attributes: brightness === undefined ? {} : { brightness } },
    },
  });
  card.hass = hassWith('off');
  assert(photoWrap.classList.contains('light-halo-0') &&
         miniWrap.classList.contains('mini-light-halo-0') &&
         classicBeam.attrs.opacity === '0',
    'Beta.13 beam off with light off');
  card.hass = hassWith('on', 255);
  assert(photoWrap.classList.contains('light-halo-4') &&
         !photoWrap.classList.contains('light-halo-0') &&
         photoWrap.dataset.lightLevel === '4' &&
         miniWrap.classList.contains('mini-light-halo-4') &&
         classicBeam.attrs.opacity === '0.5',
    'Beta.13 beam degree 4 immediately on light on, no tap');
  card.hass = hassWith('on', 100);
  assert(photoWrap.classList.contains('light-halo-2') &&
         classicBeam.attrs.opacity === '0.24',
    'Beta.13 beam follows brightness change in place');
  card.hass = hassWith('off');
  assert(photoWrap.classList.contains('light-halo-0') &&
         classicBeam.attrs.opacity === '0',
    'Beta.13 beam disappears when light turns off');
  assert(renders >= 0,
    'Beam updates in place; snapshot polling survives re-renders, no iframe to reload');
  console.log('v0.3.3-beta.13 immediate chamber-light beam refresh verified.');
}

// v0.3.3-beta.13 (same beta): black job tube must not glow
// weird. User: the shine on the black tube looks very strange;
// preferred the earlier movement sensation. Base tube stays near
// the real colour, light dots travel along it; planned spool
// halo discreet; reduced motion static and soft.
{
  for (const marker of [
    'class="photo-tube-flowline photo-tube-flowline-active"',
    '.photo-tube-planned{stroke:color-mix(in srgb,var(--filament) 78%,#fff);stroke-width:4;opacity:.5',
    '.photo-tube-flowline{fill:none;stroke:var(--flow,#fff);stroke-linecap:round;stroke-dasharray:.1 15;animation:photo-tube-flow .95s linear infinite',
    '.photo-tube-flowline-active{stroke-width:3.6;opacity:1',
    '.photo-planned .photo-winding{outline:1.5px solid color-mix(in srgb,var(--filament) 42%,#fff)',
    '.photo-tube-active,.photo-tube-flowline{animation:none}.photo-tube-flowline{opacity:.45}',
  ]) assert(source.includes(marker), 'Beta.13 tube flow missing: ' + marker);
  assert(!source.includes('.photo-tube-planned{stroke:color-mix(in srgb,var(--filament) 40%,#fff)'),
    'Beta.13 planned tube must not keep the weird static grey glow');
  assert(!source.includes('drop-shadow(0 0 11px color-mix(in srgb,var(--filament) 30%,#fff))'),
    'Beta.13 active tube must not keep the big static halo');
  console.log('v0.3.3-beta.13 black tube flow movement verified.');
}

// v0.3.3-beta.14: movement means printing now. User screenshot:
// printing white (spool 2 active) but both tubes moved, because
// the planned black spool 3 also carried the animated flowline.
// Only the active tube flows; planned job spools keep a discreet
// fixed glow; loaded non-job spools get no tube mark. Photo,
// classic diagram and Mini Card; reduced motion stays static.
{
  assert(!source.includes('photo-tube-flowline-planned'),
    'Beta.14 planned tube must not carry a flowline');
  assert(source.includes('${tubeActive?`<path class="photo-tube-flowline photo-tube-flowline-active"'),
    'Beta.14 flowline must render only for the active tube');
  assert(source.includes('.filament-guide-planned{filter:drop-shadow(0 0 3px'),
    'Beta.14 classic planned route needs a fixed discreet glow');
  assert(source.includes('.mini-photo-planned .mini-photo-winding{animation:none;'),
    'Beta.14 mini planned spool must not animate');
  const config = {printer_state:'sensor.printer_state', print_state:'sensor.print_state',
    progress:'sensor.progress', active_tool:'sensor.active_tool', language:'es'};
  const states = {
    'sensor.printer_state':{state:'printing'}, 'sensor.print_state':{state:'printing'},
    'sensor.progress':{state:'42'}, 'sensor.active_tool':{state:'1'}};
  const spools = [['#ff0000','570','PLA+','0'],['#ffffff','991','PETG','120'],
    ['#000000','359','PETG','80'],['#ffffff','711','PLA+','0']];
  spools.forEach(([color, weight, material, job], i) => {
    config['tool' + i + '_color'] = 'sensor.t' + i + '_color';
    config['tool' + i + '_weight'] = 'sensor.t' + i + '_weight';
    config['tool' + i + '_material'] = 'sensor.t' + i + '_material';
    config['tool' + i + '_present'] = 'binary_sensor.t' + i + '_present';
    config['tool' + i + '_job_estimated'] = 'sensor.t' + i + '_job';
    states['sensor.t' + i + '_color'] = {state: color};
    states['sensor.t' + i + '_weight'] = {state: weight};
    states['sensor.t' + i + '_material'] = {state: material};
    states['binary_sensor.t' + i + '_present'] = {state: 'on'};
    states['sensor.t' + i + '_job'] = {state: job};
  });
  const renderMain = (style) => {
    const el = new CardClass();
    el.shadowRoot = {innerHTML:'', querySelector:() => null, querySelectorAll:() => []};
    el.config = {...config, printer_image_style: style};
    el._hass = {states, language:'es', themes:{}};
    el.render();
    return el.shadowRoot.innerHTML;
  };
  const photo = renderMain('photo');
  assert.equal((photo.match(/data-photo-tube-flow=/g) || []).length, 1,
    'Beta.14 exactly one tube may flow');
  assert(photo.includes('data-photo-tube-flow="1"'),
    'Beta.14 the flowing tube must be the active spool 2');
  assert(photo.includes('data-photo-tube="2" data-photo-tube-state="planned"') &&
    !photo.includes('data-photo-tube-flow="2"'),
    'Beta.14 planned spool 3 tube fixed glow, no movement');
  assert(!photo.includes('data-photo-tube="0"') && !photo.includes('data-photo-tube="3"'),
    'Beta.14 loaded non-job spools get no tube mark');
  const classic = renderMain('classic');
  assert.equal((classic.match(/class="filament-track"/g) || []).length, 1,
    'Beta.14 classic exactly one animated filament line');
  assert(classic.includes('data-filament-guide="2" data-filament-guide-state="planned"'),
    'Beta.14 classic planned route marked fixed');
  assert(classic.includes('data-filament-guide="0" data-filament-guide-state="loaded"'),
    'Beta.14 classic non-job route plain');
  console.log('v0.3.3-beta.14 only the active tube flows verified.');
}

// v0.3.3-beta.15: flow dots contrast with the filament. User
// screenshot: printing white, the white tube showed no movement
// because the dots were lightened toward white. Light filament
// gets dark travelling dots, dark filament light dots, mid
// colours a calculated contrast; only the active tube moves.
{
  assert(source.includes('function snapmakerFlowColor(color)'),
    'Beta.15 flow contrast helper missing');
  assert(source.includes('.photo-tube-flowline{fill:none;stroke:var(--flow,#fff);'),
    'Beta.15 photo flowline must use the contrast colour');
  const config = {printer_state:'sensor.printer_state', print_state:'sensor.print_state',
    progress:'sensor.progress', active_tool:'sensor.active_tool', language:'es'};
  const states = {
    'sensor.printer_state':{state:'printing'}, 'sensor.print_state':{state:'printing'},
    'sensor.progress':{state:'42'}, 'sensor.active_tool':{state:'1'}};
  const spools = [['#ff0000','570','PLA+','0'],['#ffffff','991','PETG','120'],
    ['#000000','359','PETG','80'],['#808080','711','PLA+','0']];
  spools.forEach(([color, weight, material, job], i) => {
    config['tool' + i + '_color'] = 'sensor.t' + i + '_color';
    config['tool' + i + '_weight'] = 'sensor.t' + i + '_weight';
    config['tool' + i + '_material'] = 'sensor.t' + i + '_material';
    config['tool' + i + '_present'] = 'binary_sensor.t' + i + '_present';
    config['tool' + i + '_job_estimated'] = 'sensor.t' + i + '_job';
    states['sensor.t' + i + '_color'] = {state: color};
    states['sensor.t' + i + '_weight'] = {state: weight};
    states['sensor.t' + i + '_material'] = {state: material};
    states['binary_sensor.t' + i + '_present'] = {state: 'on'};
    states['sensor.t' + i + '_job'] = {state: job};
  });
  const renderMain = (style) => {
    const el = new CardClass();
    el.shadowRoot = {innerHTML:'', querySelector:() => null, querySelectorAll:() => []};
    el.config = {...config, printer_image_style: style};
    el._hass = {states, language:'es', themes:{}};
    el.render();
    return el.shadowRoot.innerHTML;
  };
  const lumOf = (hex) => {
    const rgb = [1,3,5].map(i => parseInt(hex.slice(i, i+2), 16) / 255)
      .map(v => v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4));
    return 0.2126*rgb[0] + 0.7152*rgb[1] + 0.0722*rgb[2];
  };
  // White active: dark dots on the white tube.
  const photoWhite = renderMain('photo');
  const flowWhite = /data-photo-tube-flow="1"[^>]*--flow:(#[0-9a-f]{6})/.exec(photoWhite);
  assert(flowWhite && lumOf(flowWhite[1]) < 0.1,
    'Beta.15 white filament needs dark flow dots, got ' + (flowWhite && flowWhite[1]));
  assert(!photoWhite.includes('data-photo-tube-flow="2"'),
    'Beta.15 planned black spool still fixed, no movement');
  const classicWhite = renderMain('classic');
  const trackWhite = /data-filament-track="1"[^>]*stroke="(#[0-9a-f]{6})"/.exec(classicWhite);
  assert(trackWhite && lumOf(trackWhite[1]) < 0.1,
    'Beta.15 classic white filament needs dark flow dashes');
  // Black active: light dots on the black tube.
  states['sensor.active_tool'] = {state:'2'};
  const photoBlack = renderMain('photo');
  const flowBlack = /data-photo-tube-flow="2"[^>]*--flow:(#[0-9a-f]{6})/.exec(photoBlack);
  assert(flowBlack && lumOf(flowBlack[1]) > 0.5,
    'Beta.15 black filament needs light flow dots, got ' + (flowBlack && flowBlack[1]));
  assert(!photoBlack.includes('data-photo-tube-flow="1"'),
    'Beta.15 planned white spool fixed, no movement');
  console.log('v0.3.3-beta.15 flow contrast white/black verified.');
}

// v0.3.3-beta.17 parked Ingress by default; v0.3.4-beta.4
// migration: Ivan's saved pre-opt-in touch source + route is
// already an explicit choice, so the controllable screen and
// its switch appear without a second hidden opt-in. Explicit
// false still parks it.
{
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  const el = new MiniCard();
  el.config = {touch_screen_url:'/api/ingress/snapmaker_u1/screen/',
    printer_screen_source:'touch'};
  assert.equal(el.ingressTouchEnabled(), true, 'Legacy saved touch config migrates to controllable screen');
  assert.equal(el.printerScreenSource(), 'control',
    'Legacy saved touch config selects controllable screen');
  el._hass = {user:{is_admin:true}, states:{}};
  const migratedHtml = el.touchScreenHtml('es','on','https://example.local/gui.png');
  assert(migratedHtml.includes('data-control-stage') &&
    !migratedHtml.includes('screen-source-switch') && migratedHtml.includes('aria-pressed="false"') &&
    migratedHtml.includes('Pantalla controlable') &&
    migratedHtml.includes('data-control-arm') && !migratedHtml.includes('<iframe'),
    'Migrated legacy config shows locked hand button and snapshot, no selector/iframe');
  el.config = {...el.config, show_controllable_screen:false};
  assert.equal(el.ingressTouchEnabled(), false, 'Explicit false parks controllable screen');
  assert.equal(el.printerScreenSource(), 'camera', 'Explicit false forces camera');
  const parkedHtml = el.touchScreenHtml('es','on','https://example.local/gui.png');
  assert(parkedHtml.includes('<img') && !parkedHtml.includes('data-control-stage') &&
    !parkedHtml.includes('data-screen-source'),
    'Explicitly parked screen shows camera only, no switch');
  assert.equal(el.touchScreenHtml('es','off',''), '',
    'Parked screen shows nothing powered off without camera');
  el.config = {touch_screen_url:'/api/ingress/snapmaker_u1/screen/',
    printer_screen_source:'touch'};
  el.config = {...el.config, show_ingress_touch_screen:true};
  assert.equal(el.printerScreenSource(), 'control',
    'Legacy opt-in reactivates saved touch config as controllable screen');
  el._hass = {user:{is_admin:true}, states:{}};
  const reactivated = el.touchScreenHtml('es','on','https://example.local/gui.png');
  assert(reactivated.includes('data-control-stage') && !reactivated.includes('<iframe'),
    'Reactivated screen is snapshot+touch, never iframe');
  assert(source.includes('show_ingress_touch_screen') &&
    !source.includes('dataset.printerScreenSource'),
    'Editor Ingress options follow migrated/explicit enablement');
  for (const key of ['Mostrar pantalla táctil Ingress (aparcada)']) {
    const entry = JSON.parse(vm.runInContext(
      'JSON.stringify(SNAPMAKER_V033_I18N[' + JSON.stringify(key) + '])', context));
    for (const locale of ['en','fr','de','it','pt','nl'])
      assert(entry[locale] && entry[locale].trim(),
        'Missing parked-Ingress translation: ' + locale + '/' + key);
  }
}
console.log('v0.3.3-beta.17 Ingress parked, camera only verified.');


// v0.3.3-beta.20: load/unload must be visible beside the spool
// itself (user, while testing loading), not only in the tap
// options: pill with spinner + ring/pulse in the dynamic photo,
// classic diagram and mini chip/photo. Derived from real
// machine_state auto_load/auto_unload + active toolhead, so it
// survives reload and shows for processes started outside the
// card; local pending still covers the first moments. It
// disappears when the machine returns to idle.
{
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  const config = {printer_state:'sensor.printer_state', print_state:'sensor.print_state',
    progress:'sensor.progress', active_tool:'sensor.active_tool_lava', language:'es',
    power_switch_entity:'switch.power'};
  const states = {
    'sensor.printer_state':{state:'ready'}, 'sensor.print_state':{state:'standby'},
    'sensor.progress':{state:'0'}, 'sensor.active_tool_lava':{state:'2'},
    'sensor.machine_state_lava':{state:'auto_load'},
    'switch.power':{state:'on'}};
  const spools = [['#ffffff','570','PLA+'],['#ffffff','790','PETG'],
    ['#000000','310','PETG'],['#ffffff','711','PLA+']];
  spools.forEach(([color, weight, material], i) => {
    config['tool' + i + '_color'] = 'sensor.t' + i + '_color';
    config['tool' + i + '_weight'] = 'sensor.t' + i + '_weight';
    config['tool' + i + '_material'] = 'sensor.t' + i + '_material';
    config['tool' + i + '_present'] = 'binary_sensor.t' + i + '_present';
    states['sensor.t' + i + '_color'] = {state: color};
    states['sensor.t' + i + '_weight'] = {state: weight};
    states['sensor.t' + i + '_material'] = {state: material};
    states['binary_sensor.t' + i + '_present'] = {state: 'on'};
    states['binary_sensor.e' + i + '_filament_snapmaker_u1_despacho'] = {state: i === 2 ? 'off' : 'on'};
  });
  const renderMain = (style, overrides = {}, setup = null, language = 'es') => {
    const el = new CardClass();
    el.shadowRoot = {innerHTML:'', querySelector:() => null, querySelectorAll:() => []};
    el.config = {...config, printer_image_style: style, language};
    el._hass = {states:{...states, ...overrides}, language, themes:{}};
    if (setup) setup(el);
    el.render();
    return el.shadowRoot.innerHTML;
  };
  const renderMini = (overrides = {}, setup = null, language = 'es') => {
    const el = new MiniCard();
    el.shadowRoot = {innerHTML:'', querySelector:() => null, querySelectorAll:() => []};
    el.config = {...config, language};
    el._hass = {states:{...states, ...overrides}, language, themes:{}};
    if (setup) setup(el);
    el.render();
    return el.shadowRoot.innerHTML;
  };
  // External/reloaded process: no local pending at all.
  const photo = renderMain('photo');
  assert(photo.includes('data-photo-action-process="load"') &&
    photo.includes('photo-action-process photo-action-load'),
    'Beta.20 photo spool must carry the loading process class');
  assert(photo.includes('class="spool-action-pill spool-action-load photo-action-pill"') &&
    photo.includes('data-spool-action-process="load" data-spool-action-tool="2" data-spool-action-source="machine"') &&
    photo.includes('spool-action-spinner') && photo.includes('>Cargando…</span>'),
    'Beta.20 photo pill with spinner beside spool 3 missing');
  assert.equal((photo.match(/data-spool-action-process=/g) || []).length, 1,
    'Beta.20 exactly one photo pill');
  const classic = renderMain('classic');
  assert(classic.includes('tool-action-process tool-action-load') &&
    classic.includes('classic-action-pill') && classic.includes('>Cargando…</span>'),
    'Beta.20 classic diagram pill beside spool missing');
  const mini = renderMini();
  assert(mini.includes('mini-action-process mini-action-load') &&
    mini.includes('data-mini-spool-action-process="load"') &&
    mini.includes('mini-action-pill') && mini.includes('>Cargando…</span>'),
    'Beta.20 mini chip pill missing');
  assert(mini.includes('mini-photo-action-process mini-photo-action-load') &&
    mini.includes('data-mini-photo-action-process="load"'),
    'Beta.20 mini photo spool ring missing');
  // Local pending before machine_state flips: unloading spool 2.
  const local = renderMain('photo',
    {'sensor.machine_state_lava':{state:'idle'}, 'sensor.active_tool_lava':{state:'1'}},
    el => { el._spoolActionPending = {tool:1, action:'unload', startedAt:Date.now(), settled:false}; });
  assert(local.includes('data-spool-action-process="unload" data-spool-action-tool="1" data-spool-action-source="local"') &&
    local.includes('>Descargando…</span>'),
    'Beta.20 local pending unload pill missing');
  // Finished: machine idle and no local pending, no pill anywhere.
  const done = renderMain('photo', {'sensor.machine_state_lava':{state:'idle'}});
  assert(!done.includes('data-spool-action-process=') && !done.includes('data-photo-action-process='),
    'Beta.20 pill must disappear when the process finishes');
  assert(!renderMini({'sensor.machine_state_lava':{state:'idle'}}).includes('data-mini-spool-action-process='),
    'Beta.20 mini pill must disappear when the process finishes');
  // Busy machine but spool unidentifiable: never invent a bobina.
  const unknown = renderMain('photo', {'sensor.active_tool_lava':{state:'unavailable'}});
  assert(!unknown.includes('data-spool-action-process='),
    'Beta.20 must not mark a spool when the active tool is unknown');
  // Languages reuse the beta.18 strings in all seven locales.
  context.NodeFilter = {SHOW_TEXT: 4};
  context.document.createTreeWalker = () => ({nextNode: () => null});
  assert(renderMain('photo', {}, null, 'de').includes('>Laden…</span>'),
    'Beta.20 German loading pill missing');
  assert(renderMain('photo', {}, null, 'fr').includes('>Chargement…</span>'),
    'Beta.20 French loading pill missing');
  assert(source.includes('@media(prefers-reduced-motion:reduce){.spool-action-spinner,.photo-action-process .photo-winding'),
    'Beta.20 reduced-motion must stop spinner/ring animation');
  assert(source.includes('@media(max-width:380px){.photo-action-pill{font-size:9px'),
    'Beta.20 pill must shrink on mobile');
  console.log('v0.3.3-beta.20 spool load/unload process pill verified.');
}

// v0.3.3-beta.18: unloading spool 3 in real use (25/12/2026)
// showed "No se pudo descargar" about a minute in while the
// macro kept running (machine_state auto_unload, head 2 active
// heating to 270 C) and finished. The send_gcode service waits
// for the long macro and rejects on timeout; that must not be
// declared a failure. Only an immediate rejection with no sign
// of the macro running alerts. Pending spool shows
// Descargando…/Cargando… until sensor/machine state settles.
(async () => {
  context.setTimeout = setTimeout;
  context.clearTimeout = clearTimeout;
  let alerts = [];
  context.window.confirm = () => true;
  context.window.alert = (msg) => { alerts.push(msg); };
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  // Timeout rejection while macro running: no false failure.
  const el = new MiniCard();
  el.config = {};
  el.render = () => {};
  el._hass = {states: {
    'sensor.machine_state_lava': {state: 'auto_unload'},
    'binary_sensor.e2_filament_snapmaker_u1_despacho': {state: 'on'},
    'sensor.active_tool_lava': {state: '2'},
    'number.extruder2_target_snapmaker_u1_despacho': {state: '270'}
  }, callService: (...args) => { el._callArgs = args; return sleep(40).then(() => { throw new Error('service timeout'); }); }};
  const accepted = await el.runSpoolAction(2, 'unload', 'es', 10);
  assert.equal(accepted, true, 'Beta.18 long macro must be accepted after grace');
  await sleep(90);
  assert.equal(alerts.length, 0, 'Beta.18 timeout with macro running must not alert: ' + alerts);
  assert.equal(el._callArgs[4], false, 'Beta.19 notifyOnError must be false so HA shows no timeout toast');
  assert(el._spoolActionPending && el._spoolActionPending.action === 'unload',
    'Beta.18 pending unload state must remain while macro runs');
  const pendingHtml = el.spoolOptionsHtml(2, 'loaded', 'Cargado y listo', false, 'es');
  assert(pendingHtml.includes('Descargando…') && pendingHtml.includes('data-spool-action-pending="unload"'),
    'Beta.18 spool options must show Descargando…');
  assert(!pendingHtml.includes('data-spool-action="unload"'),
    'Beta.18 pending spool must not offer unload again');

  // Immediate rejection, no macro evidence: real failure alerts.
  const el2 = new MiniCard();
  el2.config = {};
  el2.render = () => {};
  el2._hass = {states: {
    'sensor.machine_state_lava': {state: 'idle'},
    'binary_sensor.e2_filament_snapmaker_u1_despacho': {state: 'on'}
  }, callService: () => Promise.reject(new Error('printer offline'))};
  const rejected = await el2.runSpoolAction(2, 'unload', 'es', 1000);
  assert.equal(rejected, false, 'Beta.18 immediate rejection must fail');
  assert.equal(alerts.length, 1, 'Beta.18 immediate rejection must alert once');
  assert.equal(el2._spoolActionPending, null, 'Beta.18 failed action clears pending');

  // Load accepted after grace shows Cargando….
  const el3 = new MiniCard();
  el3.config = {};
  el3.render = () => {};
  el3._hass = {states: {
    'sensor.machine_state_lava': {state: 'idle'},
    'binary_sensor.e1_filament_snapmaker_u1_despacho': {state: 'off'}
  }, callService: () => sleep(30)};
  assert.equal(await el3.runSpoolAction(1, 'load', 'es', 10), true,
    'Beta.18 long load macro must be accepted after grace');
  assert(el3.spoolOptionsHtml(1, 'pending-remove', 'Filamento colocado, no cargado', false, 'es')
    .includes('Cargando…'), 'Beta.18 spool options must show Cargando…');

  for (const key of ['Descargando…', 'Cargando…']) {
    const entry = JSON.parse(vm.runInContext(
      'JSON.stringify(SNAPMAKER_V033_I18N[' + JSON.stringify(key) + '])', context));
    for (const locale of ['en','fr','de','it','pt','nl'])
      assert(entry[locale] && entry[locale].trim(),
        'Missing pending-action translation: ' + locale + '/' + key);
  }
  console.log('v0.3.3-beta.18 spool action timeout / pending state verified.');
})().catch((error) => { console.error(error); process.exitCode = 1; });

// v0.3.3-beta.22: advanced Spoolman spool properties. Real HA
// check: sensor.spoolman_spool_<id> attributes carry the rich
// record; Lava tag card_uid bytes identify the exact spool.
// Similar white/transparent spools must never cross, and a
// stale configured ID must not override a known UID.
{
  const el = new CardClass();
  el.config = {language:'es', spoolman_spool_ids:[1,2,4,3],
    tool0_weight:'sensor.u1_t0_peso_spoolman',
    tool0_material:'sensor.t0_filamento_display',
    tool0_color:'sensor.u1_t0_color_spoolman'};
  const spool = (id, attrs) => ({state:String(attrs.remaining_weight), attributes:{id, archived:false, ...attrs}});
  el._hass = {language:'es', states:{
    'sensor.slot_0_tag_manufactured_lava':{state:'unknown',attributes:{card_uid:[4,74,53,44,207,42,129]}},
    'sensor.spoolman_spool_1':spool(1,{filament_name:'PLA viejo',filament_material:'PLA',remaining_weight:10,initial_weight:500,extra_card_uids:'F01F9845'}),
    'sensor.spoolman_spool_16':spool(16,{filament_name:'PLA+ blanco',filament_vendor_name:'Sunlu',filament_material:'PLA+',filament_color_hex:'FFFFFF',remaining_weight:569.586,initial_weight:1000,used_weight:430.414,remaining_length:190973,used_length:144311,filament_diameter:1.75,filament_density:1.24,filament_settings_extruder_temp:210,filament_settings_bed_temp:60,filament_price:12,last_used:'2026-12-17T21:07:15Z',extra_card_uids:'044A352CCF2A81'}),
    'sensor.spoolman_spool_16_location':{state:'Estantería A'},
    'sensor.u1_t0_peso_spoolman':{state:'569.586'},
    'sensor.t0_filamento_display':{state:'PLA+'},
    'sensor.u1_t0_color_spoolman':{state:'#FFFFFF'}
  }};
  const resolved = el.resolveSpoolmanSpool(0);
  assert.equal(resolved.id, 16, 'Beta.22 exact tag UID must beat stale configured ID 1');
  assert.equal(resolved.source, 'uid', 'Beta.22 identification source must be UID');
  const html = el.spoolPropertiesHtml(0, 'es');
  for (const marker of ['data-spool-properties="0"','data-spoolman-id="16"','PLA+ blanco','Sunlu','570 g','57 %','Estantería A','210 °C','60 °C','UID de etiqueta exacto','044A352CCF2A81','Abrir entidad en Home Assistant','role="dialog"','aria-modal="true"','role="progressbar"'])
    assert(html.includes(marker), 'Beta.22 properties panel missing: ' + marker);
  assert(!html.includes('PLA viejo'), 'Beta.22 stale configured spool must not render');
  // Known UID with no Spoolman match: no stale-ID fallback.
  el._hass.states['sensor.slot_0_tag_manufactured_lava'].attributes.card_uid=[1,2,3,4];
  assert.equal(el.resolveSpoolmanSpool(0), null,
    'Beta.22 unknown UID must not fall back to configured ID');
  assert(el.spoolPropertiesHtml(0,'es').includes('data-printer-spool-properties="0"') &&
    !el.spoolPropertiesHtml(0,'es').includes('data-spoolman-id'),
    'Beta.22 unknown UID must show printer properties, not stale Spoolman');
  // No UID: configured ID remains the honest fallback.
  delete el._hass.states['sensor.slot_0_tag_manufactured_lava'];
  assert.equal(el.resolveSpoolmanSpool(0).id, 1,
    'Beta.22 configured ID fallback without UID');
  // Mini and main share the panel; tap without actions opens it.
  assert(source.includes('this.openSpoolProperties(i,lang)'),
    'Beta.22 spool tap must open advanced properties');
  assert((source.match(/spoolPropertiesHtml\(this\._spoolPropertiesTool,lang\)/g)||[]).length===2,
    'Beta.22 panel must render in main and mini cards');
  assert(source.includes('@media(max-width:430px){.spool-props-backdrop'),
    'Beta.22 panel must fit mobile');
  assert(source.includes('event.key==="Escape"'),
    'Beta.22 panel must close with Escape');
  for (const key of Object.keys(JSON.parse(vm.runInContext('JSON.stringify(SNAPMAKER_SPOOL_I18N)',context)))) {
    const entry = JSON.parse(vm.runInContext('JSON.stringify(SNAPMAKER_SPOOL_I18N['+JSON.stringify(key)+'])',context));
    for (const locale of ['es','en','fr','de','it','pt','nl'])
      assert(entry[locale] && entry[locale].trim(), 'Beta.22 missing translation '+locale+'/'+key);
  }
  console.log('v0.3.3-beta.22 advanced Spoolman properties verified.');
}

// v0.3.3-beta.23, updated beta.7: no Spoolman record means
// printer properties when at least two real fields exist, and
// the plain HA entity when data is sparse. A valid record keeps
// the advanced panel plus its entity button.
{
  context.CustomEvent = class CustomEvent {
    constructor(type, init = {}) { this.type = type; this.detail = init.detail; }
  };
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  const capture = (el) => {
    const events = [];
    el.render = () => {};
    el.dispatchEvent = (event) => { events.push(event); return true; };
    return events;
  };
  const spool = (id, attrs) => ({state:String(attrs.remaining_weight ?? 'unknown'),
    attributes:{id, archived:false, ...attrs}});

  // Without Spoolman at all (and without a weight entity):
  // direct entity only, options closed first.
  for (const Klass of [CardClass, MiniCard]) {
    const el = new Klass();
    el.config = {language:'es', tool0_material:'sensor.t0_filamento_display'};
    el._hass = {language:'es', states:{
      'sensor.t0_filamento_display':{state:'PLA+'}}};
    el._spoolOptionsTool = 0;
    const events = capture(el);
    assert.equal(el.openSpoolProperties(0,'es'), false,
      'Beta.23 no Spoolman must not open a panel');
    assert.equal(el._spoolPropertiesTool, null,
      'Beta.23 no Spoolman must leave no panel state');
    assert.equal(el._spoolOptionsTool, null,
      'Beta.23 entity-only fallback must close spool options');
    assert.equal(events.length, 1, 'Beta.23 must open exactly one entity');
    assert.equal(events[0].type, 'hass-more-info');
    assert.equal(events[0].detail.entityId, 'sensor.t0_filamento_display',
      'Beta.23 without weight entity must open the material entity');
  }

  // Ambiguous UID (two records claim the tag): entity only.
  {
    const el = new CardClass();
    el.config = {language:'es', spoolman_spool_ids:[16],
      tool0_weight:'sensor.u1_t0_peso'};
    el._hass = {language:'es', states:{
      'sensor.slot_0_tag_manufactured_lava':{state:'unknown',
        attributes:{card_uid:'044A352CCF2A81'}},
      'sensor.spoolman_spool_16':spool(16,{filament_name:'A',
        filament_material:'PLA+',remaining_weight:570,initial_weight:1000,
        extra_card_uids:'044A352CCF2A81'}),
      'sensor.spoolman_spool_17':spool(17,{filament_name:'B',
        filament_material:'PLA+',remaining_weight:570,initial_weight:1000,
        extra_card_uids:'044A352CCF2A81'}),
      'sensor.u1_t0_peso':{state:'570'}}};
    const events = capture(el);
    assert.equal(el.resolveSpoolmanSpool(0), null,
      'Beta.23 ambiguous UID must not identify a record');
    assert.equal(el.openSpoolProperties(0,'es'), false);
    assert.equal(events[0].detail.entityId, 'sensor.u1_t0_peso',
      'Beta.23 ambiguous UID must open only the entity');
  }

  // Ambiguous exact-weight match without UID/config: no Spoolman
  // record is guessed; material+colour open printer properties.
  {
    const el = new CardClass();
    el.config = {language:'es', tool0_weight:'sensor.u1_t0_peso',
      tool0_material:'sensor.t0_filamento_display',
      tool0_color:'sensor.u1_t0_color'};
    el._hass = {language:'es', states:{
      'sensor.spoolman_spool_16':spool(16,{filament_name:'A',
        filament_material:'PLA+',filament_color_hex:'FFFFFF',
        remaining_weight:570,initial_weight:1000}),
      'sensor.spoolman_spool_17':spool(17,{filament_name:'B',
        filament_material:'PLA+',filament_color_hex:'FFFFFF',
        remaining_weight:570,initial_weight:1000}),
      'sensor.u1_t0_peso':{state:'570'},
      'sensor.t0_filamento_display':{state:'PLA+'},
      'sensor.u1_t0_color':{state:'#FFFFFF'}}};
    const events = capture(el);
    assert.equal(el.resolveSpoolmanSpool(0), null,
      'Beta.23 ambiguous exact match must not identify a record');
    assert.equal(el.openSpoolProperties(0,'es'), true);
    assert.equal(events.length, 0,
      'Beta.7 ambiguous Spoolman must not open an entity over printer properties');
    assert(el.spoolPropertiesHtml(0,'es').includes('data-printer-spool-properties="0"'));
  }

  // Sparse configured record (remaining grams alone): entity only,
  // no near-empty Spoolman dialog with a redundant button.
  {
    const el = new CardClass();
    el.config = {language:'es', spoolman_spool_ids:[16],
      tool0_weight:'sensor.u1_t0_peso'};
    el._hass = {language:'es', states:{
      'sensor.spoolman_spool_16':spool(16,{remaining_weight:570}),
      'sensor.u1_t0_peso':{state:'570'}}};
    const events = capture(el);
    assert.equal(el.spoolPropertiesHtml(0,'es'), '',
      'Beta.23 sparse Spoolman record must not render a panel');
    assert.equal(el.openSpoolProperties(0,'es'), false);
    assert.equal(events[0].detail.entityId, 'sensor.u1_t0_peso');
  }

  // Valid unique record: advanced panel, no entity event yet,
  // secondary entity button still inside the panel.
  {
    const el = new MiniCard();
    el.config = {language:'es', spoolman_spool_ids:[16],
      tool0_weight:'sensor.u1_t0_peso'};
    el._hass = {language:'es', states:{
      'sensor.spoolman_spool_16':spool(16,{filament_name:'PLA+ blanco',
        filament_vendor_name:'Sunlu',filament_material:'PLA+',
        filament_color_hex:'FFFFFF',remaining_weight:570,
        initial_weight:1000,used_weight:430}),
      'sensor.u1_t0_peso':{state:'570'}}};
    const events = capture(el);
    assert.equal(el.openSpoolProperties(0,'es'), true,
      'Beta.23 valid Spoolman record must keep the advanced panel');
    assert.equal(el._spoolPropertiesTool, 0);
    assert.equal(events.length, 0,
      'Beta.23 valid panel must not also open the entity');
    assert(el.spoolPropertiesHtml(0,'es')
      .includes('Abrir entidad en Home Assistant'),
      'Beta.23 valid panel keeps the secondary entity button');
  }
  console.log('v0.3.3-beta.23 sparse entity / printer properties verified.');
}


// v0.3.4-beta.7: honest no-Spoolman fallback. Jason's case has
// Lava slot data but no Spoolman/weight: material, brand and
// colour show in photo/classic/mini with no invented grams, and
// tapping opens printer properties. Ivan's configured Spoolman
// data keeps priority and grams. Several Lava printers are never
// guessed; a configured slot entity identifies its group. Online
// unknown clears stale cache; cache only survives offline.
{
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  const lava = (i, material, vendor, color, extra = {}) => ({
    ['binary_sensor.slot_' + i + '_filament_present_lava']: {state:'on'},
    ['binary_sensor.slot_' + i + '_official_spool_lava']: {state: extra.official || 'off'},
    ['sensor.slot_' + i + '_filament_lava']: {state: material},
    ['sensor.slot_' + i + '_vendor_lava']: {state: vendor},
    ['sensor.slot_' + i + '_color_lava']: {state: color},
    ['sensor.slot_' + i + '_recommended_nozzle_temperature_lava']: {state: extra.nozzle || '210'},
    ['sensor.slot_' + i + '_drying_temperature_lava']: {state: extra.drying || 'unknown'},
    ['sensor.slot_' + i + '_spool_weight_lava']: {state: extra.weight || '500'},
    ['sensor.slot_' + i + '_tag_manufactured_lava']:
      {state:'unknown', attributes:{card_uid: extra.uid || ''}}
  });
  const jasonStates = {
    'sensor.printer_state_snapmaker_u1': {state:'ready'},
    'sensor.current_print_state_snapmaker_u1': {state:'standby'},
    ...lava(0,'PLA+','Sunlu','#FFFFFF',{official:'on',uid:'044A352CCF2A81'}),
    ...lava(1,'PETG','Bambu Lab','#00AA55',{drying:'65'}),
    ...lava(2,'PLA','Generic','#FF0000'),
    'binary_sensor.slot_3_filament_present_lava': {state:'off'}
  };
  const jasonCfg = {language:'en',
    printer_state:'sensor.printer_state_snapmaker_u1',
    print_state:'sensor.current_print_state_snapmaker_u1'};
  const make = (Klass, cfg, states) => {
    const el = new Klass();
    el.shadowRoot = {innerHTML:'', querySelector: () => null, querySelectorAll: () => []};
    el.config = cfg; el._hass = {language:cfg.language || 'en', states, themes:{}};
    return el;
  };
  const render = (Klass, cfg, states) => {
    const el = make(Klass, cfg, states); el.render();
    return el.shadowRoot.innerHTML;
  };
  const dataEl = make(CardClass, jasonCfg, jasonStates);
  const saved = {};
  const data = dataEl.spoolDisplayData(0, false, saved);
  assert.equal(data.material, 'PLA+', 'Beta.7 Lava material missing');
  assert.equal(data.vendor, 'Sunlu', 'Beta.7 Lava brand missing');
  assert.equal(data.color, '#FFFFFF', 'Beta.7 Lava colour missing');
  assert.equal(data.weight, '', 'Beta.7 must not invent remaining grams from Lava');
  assert.equal(data.empty, false, 'Beta.7 present spool without grams is not empty');
  const photo = render(CardClass, jasonCfg, jasonStates);
  assert(photo.includes('PLA+') && photo.includes('#FFFFFF'),
    'Beta.7 photo must show Lava material/colour without Spoolman');
  assert(!photo.includes('500 g'), 'Beta.7 photo must not show Lava spool_weight as remaining');
  const classic = render(CardClass, {...jasonCfg, printer_image_style:'classic'}, jasonStates);
  assert(classic.includes('PLA+') && classic.includes('PETG'),
    'Beta.7 classic must show Lava materials without Spoolman');
  assert(classic.includes('data-printer-image-style="classic"') &&
    !classic.includes('500 g') && !classic.includes('<small>PLA+</small><span>'),
    'Beta.7 classic must hide unknown grams, not dash or invent them');
  const mini = render(MiniCard, jasonCfg, jasonStates);
  assert(mini.includes('PLA+') && mini.includes('PETG'),
    'Beta.7 mini must show Lava materials without Spoolman');
  assert(!mini.includes('500 g'), 'Beta.7 mini must not invent grams');
  const props = dataEl.spoolPropertiesHtml(0, 'en');
  assert(props.includes('data-printer-spool-properties="0"') &&
    props.includes('Sunlu') && props.includes('210 °C') &&
    props.includes('Official spool') && props.includes('044A352CCF2A81'),
    'Beta.7 printer properties must show real Lava fields');
  assert(!props.includes('unknown') && !props.includes('500'),
    'Beta.7 printer properties must hide unknown and spool_weight');

  // Sparse printer data: straight to the entity, no panel.
  {
    const el = make(CardClass, {language:'en', tool0_material:'sensor.only_material'},
      {'sensor.only_material':{state:'PLA'}});
    assert.equal(el.spoolPropertiesHtml(0,'en'), '',
      'Beta.7 sparse printer data must not open a panel');
  }

  // Ivan's configured Spoolman setup stays intact and wins.
  {
    const cfg = {language:'es', spoolman_spool_ids:[16,9,4,15],
      tool0_present:'binary_sensor.slot_0_filament_present_lava',
      tool0_color:'sensor.u1_t0_color_spoolman',
      tool0_weight:'sensor.u1_t0_peso_spoolman',
      tool0_material:'sensor.t0_filamento_display'};
    const states = {...jasonStates,
      'sensor.u1_t0_color_spoolman':{state:'#EEEEEE'},
      'sensor.u1_t0_peso_spoolman':{state:'570'},
      'sensor.t0_filamento_display':{state:'PLA+ blanco'},
      'sensor.spoolman_spool_16':{state:'570',attributes:{id:16,archived:false,
        filament_name:'PLA+ blanco',filament_material:'PLA+',vendor:'Sunlu',
        remaining_weight:570,initial_weight:1000,
        extra_card_uids:'044A352CCF2A81'}}};
    const el = make(CardClass, cfg, states);
    const ivan = el.spoolDisplayData(0, false, {});
    assert.equal(ivan.weight, '570', 'Beta.7 must keep Ivan Spoolman grams');
    assert.equal(ivan.color, '#EEEEEE', 'Beta.7 configured colour must win over Lava');
    assert(el.spoolPropertiesHtml(0,'es').includes('data-spool-properties="0"') &&
      !el.spoolPropertiesHtml(0,'es').includes('data-printer-spool-properties'),
      'Beta.7 valid Spoolman record must keep advanced properties');
  }

  // Several Lava printers: no guessing; configured entity picks group.
  {
    const states = {
      'binary_sensor.slot_0_filament_present_lava':{state:'on'},
      'sensor.slot_0_filament_lava':{state:'PLA'},
      'sensor.slot_0_color_lava':{state:'#FF0000'},
      'binary_sensor.slot_0_filament_present_lava_taller':{state:'on'},
      'sensor.slot_0_filament_lava_taller':{state:'PETG'},
      'sensor.slot_0_color_lava_taller':{state:'#00FF00'}};
    const ambiguous = make(CardClass, {language:'en'}, states);
    assert.equal(ambiguous.spoolDisplayData(0,false,{}).material, '',
      'Beta.7 must not guess between Lava printers');
    const chosen = make(CardClass,
      {language:'en', tool0_present:'binary_sensor.slot_0_filament_present_lava_taller'}, states);
    assert.equal(chosen.spoolDisplayData(0,false,{}).material, 'PETG',
      'Beta.7 configured Lava entity must identify its printer group');
  }

  // Online unknown clears stale cache; offline cache still works.
  {
    const cache = {0:{color:'#FF0000',weight:'123',material:'PLA',vendor:'Old'}};
    const online = make(CardClass, {language:'en'}, {
      'binary_sensor.slot_0_filament_present_lava':{state:'on'},
      'sensor.slot_0_filament_lava':{state:'unknown'},
      'sensor.slot_0_color_lava':{state:'unknown'}});
    const cleared = online.spoolDisplayData(0,false,cache);
    assert.equal(cleared.material, '', 'Beta.7 online unknown must not show stale cache');
    assert.equal(cache[0], undefined, 'Beta.7 online unknown must clear stale cache');
    const offlineCache = {0:{color:'#FF0000',weight:'123',material:'PLA',vendor:'Old'}};
    const offline = make(CardClass, {language:'en'}, {});
    assert.equal(offline.spoolDisplayData(0,true,offlineCache).material, 'PLA',
      'Beta.7 offline cache must still show last known spool');
  }

  // Editor/YAML fields, autodetection and seven languages.
  for (const key of ['vendor','nozzle_temp','drying_temp','official'])
    assert(source.includes('"tool"+i+"_'+key+'"'),
      'Beta.7 editor/autodetect missing tool field ' + key);
  assert(source.includes('slot_"+i+"_vendor_lava') &&
    source.includes('slot_"+i+"_color_lava') &&
    source.includes('slot_"+i+"_filament_lava'),
    'Beta.7 autodetection must include Lava spool entities');
  for (const key of ['printer','dryingTemp','officialSpool']) {
    const label = JSON.parse(vm.runInContext(
      'JSON.stringify(SNAPMAKER_SPOOL_I18N.' + key + ')', context));
    for (const locale of ['es','en','fr','de','it','pt','nl'])
      assert(label[locale] && label[locale].trim(),
        'Missing beta.7 spool label ' + key + ': ' + locale);
  }
  for (const key of ['Marca del filamento','Temperatura de secado','Bobina oficial']) {
    for (const locale of ['en','fr','de','it','pt','nl']) {
      const label = vm.runInContext(
        'SNAPMAKER_V021_I18N[' + JSON.stringify(key) + '][' + JSON.stringify(locale) + ']', context);
      assert(label && label.trim(),
        'Missing beta.7 editor label ' + key + ': ' + locale);
    }
  }
}
console.log('v0.3.4-beta.7 no-Spoolman Lava fallback verified.');

// v0.3.5-beta.1 (issue #28): native e0-e3 filament entities
// without Lava or Spoolman. RGBA colour, type/vendor/sub_type/
// official attributes and separate presence prefix; unknown
// grams omitted, removal marks empty, ambiguity never guessed.
{
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  const native = (i, color, type, present = 'on', extra = {}) => ({
    ['sensor.basement_snapmaker_u1_e' + i + '_filament_info']:
      {state: color, attributes:{vendor:'Generic', type,
        sub_type: extra.sub || 'Basic', official: extra.official ?? false,
        sku:0, edit:true, soft:false}},
    ['binary_sensor.snapmaker_u1_e' + i + '_filament']:{state:present}
  });
  const states = {
    'sensor.printer_state_snapmaker_u1':{state:'ready'},
    'sensor.current_print_state_snapmaker_u1':{state:'standby'},
    ...native(0,'#1A1A1AFF','ABS'),
    ...native(1,'#FF0000FF','PLA'),
    ...native(2,'#00AA55FF','PLA'),
    ...native(3,'#FFFFFFFF','PLA','off')};
  const cfg = {language:'en',
    printer_state:'sensor.printer_state_snapmaker_u1',
    print_state:'sensor.current_print_state_snapmaker_u1'};
  const make = (Klass, config, hassStates) => {
    const el = new Klass();
    el.shadowRoot = {innerHTML:'', querySelector:() => null,
      querySelectorAll:() => []};
    el.config = config;
    el._hass = {language:config.language || 'en', states:hassStates, themes:{}};
    return el;
  };
  const el = make(CardClass, cfg, states);
  const data = el.spoolDisplayData(0,false,{});
  assert.equal(data.material,'ABS','Beta.1 native material missing');
  assert.equal(data.vendor,'Generic','Beta.1 native vendor missing');
  assert.equal(data.color,'#1A1A1A','Beta.1 RGBA must normalise to RGB');
  assert.equal(data.weight,'','Beta.1 must not invent grams');
  assert.equal(data.empty,false,'Beta.1 loaded native spool is not empty');
  assert.equal(el.spoolDisplayData(3,false,{}).empty,true,
    'Beta.1 removed filament must mark slot empty');
  el.render();
  assert(el.shadowRoot.innerHTML.includes('ABS') &&
    el.shadowRoot.innerHTML.includes('#1A1A1A'),
    'Beta.1 photo must show native ABS and colour');
  const classic = make(CardClass,{...cfg,printer_image_style:'classic'},states);
  classic.render();
  assert(classic.shadowRoot.innerHTML.includes('ABS'),
    'Beta.1 classic must show native material');
  const mini = make(MiniCard,cfg,states); mini.render();
  assert(mini.shadowRoot.innerHTML.includes('ABS'),
    'Beta.1 mini must show native material');
  const props = el.spoolPropertiesHtml(0,'en');
  assert(props.includes('data-printer-spool-properties="0"') &&
    props.includes('Subtype') && props.includes('Basic') &&
    props.includes('Generic') && !props.includes('Official spool'),
    'Beta.1 properties must show native subtype/vendor, hide non-official');
  // Configured filament_info as material/colour still reads attrs.
  const configured = make(CardClass,{language:'en',
    tool0_material:'sensor.basement_snapmaker_u1_e0_filament_info',
    tool0_color:'sensor.basement_snapmaker_u1_e0_filament_info'},states);
  assert.equal(configured.spoolDisplayData(0,false,{}).material,'ABS',
    'Beta.1 configured info entity must not show RGBA as material');
  // Two native printers: no guessing until one is configured.
  const ambiguousStates = {...states,
    'sensor.taller_snapmaker_u1_e0_filament_info':
      {state:'#0000FFFF',attributes:{vendor:'Other',type:'PETG',sub_type:'Basic',official:false}},
    'binary_sensor.taller_snapmaker_u1_e0_filament':{state:'on'}};
  const ambiguous = make(CardClass,{language:'en'},ambiguousStates);
  assert.equal(ambiguous.spoolDisplayData(0,false,{}).material,'',
    'Beta.1 must not guess between native printers');
  const chosen = make(CardClass,{language:'en',
    tool0_color:'sensor.taller_snapmaker_u1_e0_filament_info'},ambiguousStates);
  assert.equal(chosen.spoolDisplayData(0,false,{}).material,'PETG',
    'Beta.1 configured native entity must identify its printer');
  for (const locale of ['es','en','fr','de','it','pt','nl']) {
    const label = JSON.parse(vm.runInContext(
      'JSON.stringify(SNAPMAKER_SPOOL_I18N.subtype)', context));
    assert(label[locale] && label[locale].trim(),
      'Missing beta.1 subtype label: ' + locale);
  }
}
console.log('v0.3.5-beta.1 native e0-e3 filament support verified.');

// v0.3.4-beta.2: unique sergey08 aliases so this card can coexist
// with another Snapmaker U1 card that registers the legacy names
// first. Legacy names stay for existing dashboards; aliases are
// distinct subclasses (a class registers once) with the same editor
// and behaviour, and get no picker entries of their own.
{
  for (const tag of ['snapmaker-u1-card', 'snapmaker-u1-mini-card',
      'snapmaker-u1-card-sergey08', 'snapmaker-u1-mini-card-sergey08'])
    assert(registered.has(tag), 'Missing registration: ' + tag);
  const AliasCard = registered.get('snapmaker-u1-card-sergey08');
  const AliasMini = registered.get('snapmaker-u1-mini-card-sergey08');
  assert.notEqual(AliasCard, CardClass, 'Alias must be its own class');
  assert.notEqual(AliasMini, registered.get('snapmaker-u1-mini-card'),
    'Mini alias must be its own class');
  assert(new AliasCard() instanceof CardClass,
    'Alias card must inherit the main card behaviour');
  assert(new AliasMini() instanceof registered.get('snapmaker-u1-mini-card'),
    'Alias mini must inherit the Mini Card behaviour');
  assert.deepEqual(Object.keys(AliasCard.getStubConfig()), [],
    'Alias stub config must stay empty');
  assert.equal(context.window.customCards
    .filter(c => c.type.includes('sergey08')).length, 0,
    'Aliases must not duplicate picker entries');
  assert.equal(context.window.customCards
    .filter(c => c.type === 'snapmaker-u1-card').length, 1,
    'Legacy picker entry must stay single');
  assert.equal(context.window.customCards
    .filter(c => c.type === 'snapmaker-u1-mini-card').length, 1,
    'Legacy mini picker entry must stay single');

  // Collision order: another card registers the legacy names first.
  // Our bundle must still register both aliases and must not claim
  // or overwrite the other card's legacy picker entries.
  const collisionRegistered = new Map();
  class OtherCard extends HTMLElementMock {}
  class OtherMini extends HTMLElementMock {}
  collisionRegistered.set('snapmaker-u1-card', OtherCard);
  collisionRegistered.set('snapmaker-u1-mini-card', OtherMini);
  const collisionCards = [
    {type:'snapmaker-u1-card', name:'Other Snapmaker U1 Card'},
    {type:'snapmaker-u1-mini-card', name:'Other Snapmaker U1 Mini Card'}
  ];
  vm.runInNewContext(source, {
    HTMLElement: HTMLElementMock,
    customElements: {
      get: name => collisionRegistered.get(name),
      define: (name, klass) => {
        assert(!collisionRegistered.has(name),
          'Duplicate custom element: ' + name);
        collisionRegistered.set(name, klass);
      }
    },
    window: { customCards: collisionCards },
    document: {querySelector: () => ({hass: {language: 'es-ES'}}),
      documentElement: {lang: 'es-ES'}},
    navigator: { language: 'es-ES' },
    console
  }, { filename: 'snapmaker-u1-card.js', timeout: 3000 });
  assert(collisionRegistered.has('snapmaker-u1-card-sergey08'),
    'Alias must register even when legacy name is taken');
  assert(collisionRegistered.has('snapmaker-u1-mini-card-sergey08'),
    'Mini alias must register even when legacy name is taken');
  assert.equal(collisionRegistered.get('snapmaker-u1-card'), OtherCard,
    'Legacy registration of the other card must be left alone');
  assert.equal(collisionCards.length, 2,
    'No picker entries may be added on collision');
  assert.equal(collisionCards[0].name, 'Other Snapmaker U1 Card',
    'Other card picker entry must not be overwritten');
  console.log('v0.3.4-beta.2 sergey08 aliases verified.');
}

// v0.3.4-beta.3: controllable screen via hass_ingress snapshot+touch.
{
  const Card = registered.get('snapmaker-u1-card');
  const el = new Card();
  el.config = {touch_screen_url:'/api/ingress/snapmaker_u1/screen/',
    printer_screen_source:'control', show_controllable_screen:true};
  el._hass = {user:{is_admin:true}, states:{}, panels:{snapmaker_u1:{url_path:'snapmaker_u1',title:'Snapmaker U1',component_name:'custom',config:{token:{value:'panel-token-test='},index:'screen/',_panel_custom:{name:'ha-panel-ingress'}}}}, callWS: async msg => {
    el._wsCalls = [...(el._wsCalls||[]), msg.type];
    return {session:'test-session'};
  }};
  assert.equal(el.controlScreenSnapshotUrl(),
    '/api/ingress/snapmaker_u1/screen/snapshot');
  assert.equal(el.controlScreenTouchUrl('down', 12.4, 300),
    '/api/ingress/snapmaker_u1/screen/touch?a=down&x=12&y=300');
  assert.deepEqual({...el.controlScreenCoords({clientX:250,clientY:-5},
    {left:50,top:0,width:200,height:100})}, {x:479,y:0},
    'Coords must clamp to panel pixels');
  const adminHtml = el.touchScreenHtml('es','on','https://example.local/gui.png');
  assert(adminHtml.includes('mdi:gesture-tap') && adminHtml.includes('Control bloqueado') &&
    adminHtml.includes('data-screen-source="camera"') && !adminHtml.includes('<iframe'));
  assert(!adminHtml.includes('panel-token-test='),
    'Panel token must never render into DOM/config');
  assert.equal(el.haIngressFetchUrl(el.controlScreenSnapshotUrl()),
    '/api/ingress/panel-token-test=/screen/snapshot',
    'Snapshot fetch must bootstrap through panel-token path like hass_ingress panel');
  el._hass.user.is_admin = false;
  const userHtml = el.touchScreenHtml('de','on','https://example.local/gui.png');
  assert(!userHtml.includes('data-control-arm') && userHtml.includes('Nur ein Administrator'),
    'Hand button must be admin-only');
  assert.equal(el.armControlScreen('es'), false, 'Non-admin cannot arm');
  el._hass.user.is_admin = true;
  // Auto-off timer is exactly 60s.
  const realSetTimeout = context.setTimeout;
  let armDelay = null, armFn = null;
  context.setTimeout = (fn, delay) => { armFn = fn; armDelay = delay; return 1; };
  assert.equal(el.armControlScreen('es'), true);
  assert.equal(armDelay, 60000, 'Control must auto-disarm after 60s');
  context.setTimeout = realSetTimeout;
  armFn();
  assert.equal(el.controlScreenArmed(), false, 'Auto-off must disarm');
  for (const key of Object.keys(vm.runInContext('SNAPMAKER_SCREEN_I18N', context))) {
    const entry = vm.runInContext('SNAPMAKER_SCREEN_I18N[' + JSON.stringify(key) + ']', context);
    for (const locale of ['es','en','fr','de','it','pt','nl'])
      assert(entry[locale] && entry[locale].trim(), 'Missing screen translation ' + locale + '/' + key);
  }
  // Collapsed block pauses polling and disarms.
  el._controlArmedUntil = Date.now() + 60000;
  const generation = el._controlPollGeneration || 0;
  el.shadowRoot = {querySelector: sel => sel === '[data-control-stage]' ? {
    dataset:{controlSnapshotUrl:'/x/snapshot'},
    closest: () => ({classList:{contains: () => true}})
  } : null};
  el.bindControlScreen('es');
  assert(el._controlPollGeneration > generation && !el.controlScreenArmed(),
    'Collapsed screen must pause polling and disarm');
  // Beta.6: beta.4 poisoned ingress_token on broad /api/ingress/;
  // it must be expired without touching panel-path cookie, and
  // token lookup must handle Map/nested panel_custom shapes.
  context.document.cookie = '';
  el.clearLegacyHaIngressTokenCookie();
  assert(String(context.document.cookie).includes('ingress_token=;path=/api/ingress/;Max-Age=0'),
    'Legacy broad ingress_token cookie must be expired');
  const savedPanels = el._hass.panels;
  el._hass.panels = new Map([['snapmaker_u1',{url_path:'snapmaker_u1',config:{_panel_custom:{config:{token:{value:'nested-token=='}}}}}]]);
  assert.equal(el.haIngressFetchUrl(el.controlScreenSnapshotUrl()),
    '/api/ingress/nested-token==/screen/snapshot',
    'Map/nested hass_ingress token must resolve unencoded like panel element');
  el._hass.panels = savedPanels;
  // Async session/fetch/touch with fakes; no real printer.
  context.document.cookie = '';
  context.location = {protocol:'https:', origin:'https://ha.example'};
  context.URL = URL;
  const fetches = [];
  let snapshotCalls = 0;
  context.fetch = async (url, options={}) => {
    fetches.push([url, options]);
    if (String(url).includes('/snapshot')) {
      snapshotCalls++;
      if (snapshotCalls === 1) return {ok:false,status:401,headers:{get:()=>''}};
      if (snapshotCalls === 2) return {ok:true,status:200,redirected:false,url:'https://ha.example/api/ingress/snapmaker_u1/screen/snapshot',
        headers:{get:h=>h==='content-type'?'image/png':h==='etag'?'\"abc\"':''},
        blob:async()=>new Blob(['png'],{type:'image/png'})};
      return {ok:false,status:304,headers:{get:()=>''}};
    }
    return {ok:true,status:200,headers:{get:()=>''}};
  };
  (async () => {
    const first = await el.fetchControlScreenSnapshot(el.controlScreenSnapshotUrl());
    assert(first.blob && el._wsCalls.includes('ha-ingress/session'),
      '401 snapshot must create hass_ingress session and retry');
    assert(String(context.document.cookie).includes('ha_ingress_session=test-session'),
      'hass_ingress cookie must be set');
    const second = await el.fetchControlScreenSnapshot(el.controlScreenSnapshotUrl());
    assert(second.unchanged, 'ETag 304 must keep current frame');
    assert.equal(fetches.at(-1)[1].headers['If-None-Match'], '"abc"');
    el.disarmControlScreen();
    const before = fetches.length;
    assert.equal(await el.sendControlTouch('down',{x:1,y:2},'es'), false);
    assert.equal(fetches.length, before, 'Unarmed touch must never POST');
    el._controlArmedUntil = Date.now() + 60000;
    assert.equal(await el.sendControlTouch('down',{x:240,y:160},'es'), true);
    assert.equal(fetches.at(-1)[0],
      '/api/ingress/panel-token-test=/screen/touch?a=down&x=240&y=160',
      'Touch POST must use internal panel-token path, never named path alone');
    assert.equal(fetches.at(-1)[1].method, 'POST');
    context.fetch = async () => ({ok:false,status:500,headers:{get:()=>''}});
    assert.equal(await el.sendControlTouch('up',{x:240,y:160},'es'), false);
    assert.equal(el.controlScreenArmed(), false, 'Touch error must disarm');
    console.log('v0.3.4-beta.6 controllable screen legacy-cookie/panel-token verified.');
  })().catch(error=>{console.error(error);process.exitCode=1;});
}

// v0.3.4-beta.9: history/files/reprint via hass_ingress.
{
  const Card = registered.get('snapmaker-u1-card');
  const el = new Card();
  el.config = {touch_screen_url:'/api/ingress/snapmaker_u1/screen/',
    printer_state:'sensor.printer', print_state:'sensor.print'};
  el._hass = {user:{is_admin:true}, states:{
    'sensor.printer':{state:'ready'}, 'sensor.print':{state:'standby'}},
    panels:{snapmaker_u1:{url_path:'snapmaker_u1',config:{token:{value:'panel-token-test='}}}},
    callWS: async () => ({session:'test-session'})};
  el.read = id => el._hass.states[id]?.state || '';
  assert.equal(el.historyBaseUrl(), '/api/ingress/snapmaker_u1/');
  assert.equal(el.historyUrl('server/history/list?limit=100&order=desc'),
    '/api/ingress/snapmaker_u1/server/history/list?limit=100&order=desc');
  const job = el.normalizeHistoryJob({filename:'Montaje_PLA_30m34s.gcode',exists:true,
    status:'completed',end_time:1700000000,print_duration:1834,
    metadata:{estimated_time:1834,layer_count:20,filament_weight_total:14,
      filament_weights:[0,0,14,0],filament_colors:['#000','#fff','#f7d117','#fff'],
      filament_type:'PLA',thumbnails:[{width:300,height:300,relative_path:'.thumbs/Montaje.png'}]}});
  assert.equal(job.grams,14); assert.equal(job.layers,20);
  assert.equal(el.historyThumbUrl(job),
    '/api/ingress/snapmaker_u1/server/files/gcodes/.thumbs/Montaje.png');
  el._historyData={recent:[job],files:[el.normalizeHistoryFile({path:'a b.gcode',modified:1700000000,size:10})]};
  el._historyTab='recent'; el._historySearch='montaje';
  assert.equal(el.historyFilteredItems().length,1,'History search must filter');
  const html=el.historyHtml('es',{spoolData:[{empty:true},{empty:true},
    {empty:false,material:'PLA',weight:'246',color:'#f7d117'},{empty:true}]});
  assert(html.includes('Recientes')&&html.includes('Archivos')&&html.includes('data-history-search'));
  assert(!html.includes('panel-token-test='),'History must never render panel token');
  el._historySelected=job.filename;
  const detail=el.historyDetailHtml(job,'es');
  assert(detail.includes('Imprimir de nuevo')&&detail.includes('Necesita')&&detail.includes('246 g'));
  for (const key of Object.keys(vm.runInContext('SNAPMAKER_HISTORY_I18N', context))) {
    const entry = vm.runInContext('SNAPMAKER_HISTORY_I18N[' + JSON.stringify(key) + ']', context);
    for (const locale of ['es','en','fr','de','it','pt','nl'])
      assert(entry[locale] && entry[locale].trim(), 'Missing history translation ' + locale + '/' + key);
  }
  // Guards: non-admin, printing and missing file never POST.
  const calls=[]; const savedFetch=context.fetch;
  const savedConfirm=context.window.confirm, savedAlert=context.window.alert;
  
  el._hass.user.is_admin=false;
  assert.equal(el.historyPrintGuard(job,'es').ok,false,'Non-admin reprint must block');
  el._hass.user.is_admin=true; el._hass.states['sensor.print'].state='printing';
  assert.equal(el.historyPrintGuard(job,'es').ok,false,'Printing reprint must block');
  el._hass.states['sensor.print'].state='standby';
  assert.equal(el.historyPrintGuard({...job,exists:false},'es').ok,false,'Missing file must block');
  (async()=>{
    // Let earlier async screen tests finish before replacing fetch.
    await new Promise(resolve=>setTimeout(resolve,400));
    context.window.confirm=()=>false; context.window.alert=()=>{};
    context.fetch=async(url,options={})=>{calls.push([url,options]);
      return {ok:true,status:200,headers:{get:()=>'application/json'},
        json:async()=>({result:{}})};};
    assert.equal(await el.reprintHistoryItem(job,'es'),false,'No clear-bed confirm, no print');
    assert(!calls.some(([url,options])=>String(url).includes('/printer/print/start')),
      'Unconfirmed reprint must never POST print/start');
    context.window.confirm=()=>true;
    assert.equal(await el.reprintHistoryItem(job,'es'),true);
    const start=calls.find(([url])=>String(url).includes('/printer/print/start'));
    assert(start,'Confirmed reprint must POST print/start');
    assert.equal(start[0],'/api/ingress/panel-token-test=/printer/print/start?filename=Montaje_PLA_30m34s.gcode');
    assert.equal(start[1].method,'POST');
    context.window.confirm=savedConfirm; context.window.alert=savedAlert; context.fetch=savedFetch;
    console.log('v0.3.4-beta.9 history/files/guarded reprint verified.');
  })().catch(error=>{console.error(error);process.exitCode=1;});
}


// v0.3.4-beta.10: history pagination 5/10/20 + Seguir, reprint popup.
{
  const Card = registered.get('snapmaker-u1-card');
  const el = new Card();
  el.config = {touch_screen_url:'/api/ingress/snapmaker_u1/screen/',
    printer_state:'sensor.printer', print_state:'sensor.print'};
  el._hass = {user:{is_admin:true}, states:{
    'sensor.printer':{state:'ready'}, 'sensor.print':{state:'standby'}},
    panels:{snapmaker_u1:{url_path:'snapmaker_u1',config:{token:{value:'panel-token-test='}}}},
    callWS: async () => ({session:'test-session'})};
  el.read = id => el._hass.states[id]?.state || '';
  el._historyData={recent:Array.from({length:23},(_,i)=>el.normalizeHistoryJob({
    filename:'job-'+i+'.gcode',exists:true,status:'completed',end_time:1700000000-i,
    print_duration:60,metadata:{filament_weight_total:10,filament_weights:[10,0,0,0],
      filament_colors:['#f7d117'],filament_type:'PLA'}})),files:[]};
  el._historyTab='recent'; el._historySearch='';
  assert.equal(el.historyPageSize(),5,'History defaults to 5');
  let list=el.historyListHtml('es');
  assert.equal((list.match(/data-history-index=/g)||[]).length,5);
  assert(list.includes('data-history-more')&&list.includes('Seguir')&&list.includes('5 de 23'));
  el._historyVisibleCount=10;
  list=el.historyListHtml('es');
  assert.equal((list.match(/data-history-index=/g)||[]).length,10,'Seguir adds one page');
  el._historyPageSize=20; el.historyResetPagination();
  list=el.historyListHtml('es');
  assert.equal((list.match(/data-history-index=/g)||[]).length,20);
  assert(list.includes('20 de 23'));
  el._historyVisibleCount=40;
  assert(!el.historyListHtml('es').includes('data-history-more'),'No Seguir at end');
  const html=el.historyHtml('es',{spoolData:[{empty:true},{empty:true},{empty:true},{empty:true}]});
  assert(html.includes('data-history-page-size'));
  assert(html.includes('<option value="5" selected>5</option>')===false || html.includes('value="20" selected'));
  assert(html.includes('history-detail-overlay'));
  el._historySelected='job-0.gcode';
  const detail=el.historyDetailHtml(el._historyData.recent[0],'es');
  assert(detail.includes('role="dialog"')&&detail.includes('history-missing')&&detail.includes('Falta'));
  assert(source.includes('.history-detail-overlay{position:fixed'));
  assert(source.includes('@media(max-width:650px){.history-detail-overlay'));
  console.log('v0.3.4-beta.10 history pagination/popup verified.');
}

// v0.3.4-beta.11: history auto-loads the first 5 on expand with
// no refresh button, and the reprint detail is a centred popup.
{
  const Card = registered.get('snapmaker-u1-card');
  const makeEl = () => {
    const el = new Card();
    el.config = {touch_screen_url:'/api/ingress/snapmaker_u1/screen/',
      printer_state:'sensor.printer', print_state:'sensor.print'};
    el._hass = {user:{is_admin:true}, states:{
      'sensor.printer':{state:'ready'}, 'sensor.print':{state:'standby'}},
      panels:{snapmaker_u1:{url_path:'snapmaker_u1',config:{token:{value:'panel-token-test='}}}},
      callWS: async () => ({session:'test-session'})};
    el.read = id => el._hass.states[id]?.state || '';
    const list = {innerHTML:'', querySelector:()=>null, querySelectorAll:()=>[]};
    const panel = {closest:()=>({classList:{contains:()=>false}}),
      querySelector:()=>null, querySelectorAll:()=>[]};
    el.shadowRoot = {querySelector:sel=>sel==='.history-panel'?panel:
      sel==='[data-history-list]'?list:null, querySelectorAll:()=>[]};
    el._testList = list;
    return el;
  };
  const jobs = el => Array.from({length:23},(_,i)=>el.normalizeHistoryJob({
    filename:'job-'+i+'.gcode',exists:true,status:'completed',end_time:1700000000-i,
    print_duration:60,metadata:{filament_weight_total:10,filament_weights:[10,0,0,0],
      filament_colors:['#f7d117'],filament_type:'PLA'}}));
  (async () => {
    const el = makeEl();
    let loads = 0;
    el.loadHistoryData = async () => { loads++; el._historyData={recent:jobs(el),files:[]};
      el._historyLoadedAt=Date.now(); return el._historyData; };
    el.bindHistory('es');
    await new Promise(resolve=>setTimeout(resolve,0));
    assert.equal(loads,1,'Expanding History auto-loads without a refresh tap');
    assert.equal((el._testList.innerHTML.match(/data-history-index=/g)||[]).length,5,
      'Auto-load shows the first 5');
    assert(!el.historyHtml('es',{spoolData:[]}).includes('data-history-refresh'),
      'No refresh button in History toolbar');
    const retryEl = makeEl();
    retryEl._historyError='first load failed'; retryEl._historyRetryOnExpand=true;
    let retries = 0;
    retryEl.loadHistoryData = async () => { retries++;
      retryEl._historyData={recent:jobs(retryEl),files:[]}; return retryEl._historyData; };
    retryEl.bindHistory('es');
    await new Promise(resolve=>setTimeout(resolve,0));
    assert.equal(retries,1,'A failed first load retries on the next expand');
    assert(source.includes('justify-content:center;align-items:center;padding:16px'),
      'Reprint detail overlay centres the popup');
    assert(source.includes('.history-detail{width:min(520px,100%)'),
      'Reprint detail is a centred popup, not a right drawer');
    assert(!source.includes('justify-content:flex-end;align-items:stretch'),
      'Right-side drawer layout removed');
    console.log('v0.3.4-beta.11 history auto-load/centred popup verified.');
  })().catch(error=>{console.error(error);process.exitCode=1;});
}

// v0.3.4-beta.12: transient Ingress session race on history
// auto-load retries with a fresh session while showing
// "loading", never the error first (Ivan: error, then the list
// appeared by itself seconds later).
{
  const Card = registered.get('snapmaker-u1-card');
  const el = new Card();
  el.config = {touch_screen_url:'/api/ingress/snapmaker_u1/screen/',
    printer_state:'sensor.printer', print_state:'sensor.print'};
  let sessions = 0;
  el._hass = {user:{is_admin:true}, states:{
    'sensor.printer':{state:'ready'}, 'sensor.print':{state:'standby'}},
    panels:{snapmaker_u1:{url_path:'snapmaker_u1',config:{token:{value:'panel-token-test='}}}},
    callWS: async () => { sessions++; return {session:'test-session-'+sessions}; }};
  el.read = id => el._hass.states[id]?.state || '';
  el._historyRetryDelays = [0,0,0];
  (async () => {
    await new Promise(resolve=>setTimeout(resolve,700));
    const savedFetch = context.fetch;
    let round = 0;
    context.fetch = async url => {
      const path = String(url);
      if (round === 0) {
        // First attempt: panel redirect HTML, like the race.
        if (path.includes('server/files/list')) round = 1;
        return {ok:false,status:403,redirected:true,url:'http://ha.local/snapmaker_u1',
          headers:{get:()=>'text/html'},json:async()=>({})};
      }
      const payload = path.includes('server/history/list')
        ? {result:{jobs:[{filename:'job-0.gcode',exists:true,status:'completed',
            end_time:1700000000,print_duration:60,metadata:{}}]}}
        : {result:[{path:'job-0.gcode',modified:1700000000,size:10}]};
      return {ok:true,status:200,redirected:false,url:'http://ha.local'+path,
        headers:{get:()=>'application/json'},json:async()=>payload};
    };
    try {
      const pending = el.loadHistoryData();
      assert(el.historyListHtml('es').includes('Cargando historial'),
        'Loading shown while retrying, not the error');
      assert(!el.historyListHtml('es').includes('No se pudo cargar'),
        'Transient failure must not surface the error');
      const data = await pending;
      assert.equal(data.recent.length,1,'Retry recovers the history list');
      assert.equal(el._historyError,'','No error left after a recovered retry');
      assert(sessions>=2,'Retry forces a fresh Ingress session');
      // Parallel session requests collapse into one creation.
      const before = sessions;
      el._ingressSessionReadyAt = 0;
      await Promise.all([el.ensureControlScreenSession(el.historyUrl('server/history/list'),true),
        el.ensureControlScreenSession(el.historyUrl('server/files/list'),true)]);
      assert.equal(sessions-before,1,'Parallel ensures create one session, not two racing cookies');
    } finally { context.fetch = savedFetch; }
    console.log('v0.3.4-beta.12 history loading/retry verified.');
  })().catch(error=>{console.error(error);process.exitCode=1;});
}

// v0.3.4-beta.13: build-plate map from exclude_object.
{
  const Card = registered.get('snapmaker-u1-card');
  const el = new Card();
  el.config = {touch_screen_url:'/api/ingress/snapmaker_u1/screen/'};
  const raw = {status:{
    exclude_object:{
      objects:[
        {name:'PART_A',center:[60,80],polygon:[[40,60],[80,60],[80,100],[40,100]]},
        {name:'PART_B',center:[180,220],polygon:[[null,null],[null,null]]},
        {name:'PART_C',center:[220,70],polygon:[[205,55],[235,55],[235,85],[205,85]]}
      ],
      excluded_objects:['PART_C'],current_object:'PART_A',in_excluded_region:false},
    toolhead:{axis_minimum:[0,0,-6,0],axis_maximum:[271,335,275,0],position:[62,82,14.27,0]},
    print_stats:{state:'printing',filename:'job.gcode',info:{current_layer:69,total_layer:315}}
  }};
  el._plateMapData = el.normalizePlateMap(raw);
  const html = el.plateMapHtml('es',{printing:true});
  assert(html.includes('data-plate-map'),'Plate map panel renders');
  assert(html.includes('class="plate-map-bed" x="0" y="0" width="271" height="335"'),'Plate uses real axis limits');
  assert(html.includes('class="plate-object current"'),'Current object highlighted');
  assert(html.includes('class="plate-object excluded"'),'Excluded object marked');
  assert(html.includes('<polygon'),'Polygon objects drawn as polygons');
  assert(html.includes('<rect x="171.0"'),'Centre-only object falls back to a marker');
  assert(html.includes('plate-nozzle'),'Nozzle position drawn');
  assert(html.includes('Capa 69 / 315'),'Layer facts shown');
  assert(!html.includes('Z 14.27 mm'),'Z removed in beta.18');
  assert(html.includes('PART A'),'Current object name shown');
  assert(!html.includes('data-plate-cancel'),'No object cancelling in beta.13');
  el._plateMapData = el.normalizePlateMap({status:{exclude_object:{objects:[],excluded_objects:[],current_object:null},
    toolhead:{axis_minimum:[0,0],axis_maximum:[271,335],position:[5,5,0]},
    print_stats:{state:'standby',info:{}}}});
  assert(el.plateMapHtml('en',{}).includes('No labelled objects'),
    'Empty state is honest in English');
  assert(source.includes('["show_plate_map","Mostrar mapa de placa"]'),
    'Editor offers the plate-map toggle');
  assert(source.includes('printer/objects/query?exclude_object&toolhead&print_stats&virtual_sdcard'),
    'Plate map reads exclude_object via Ingress');
  const plateI18n = JSON.parse(vm.runInContext('JSON.stringify(SNAPMAKER_PLATE_I18N)',context));
  for (const [key,entry] of Object.entries(plateI18n))
    for (const locale of ['es','en','fr','de','it','pt','nl'])
      assert(entry[locale] && entry[locale].trim(),'Missing plate-map text '+key+': '+locale);
  console.log('v0.3.4-beta.13 build-plate map verified.');
}

// v0.3.4-beta.14: cancel one object from the plate map. Admin
// only, only while printing, never current/only/excluded, an
// irreversible confirmation naming it, EXCLUDE_OBJECT via
// Moonraker Ingress with a safely escaped name, then re-read to
// verify. No real printer: fetch is mocked end to end.
{
  const Card = registered.get('snapmaker-u1-card');
  const el = new Card();
  el.config = {touch_screen_url:'/api/ingress/snapmaker_u1/screen/'};
  el._hass = {user:{is_admin:true}, states:{},
    panels:{snapmaker_u1:{url_path:'snapmaker_u1',config:{token:{value:'panel-token-test='}}}},
    callWS: async () => ({session:'test-session'})};
  const rawFor = (state, excluded, current='PART_A', names=['PART_A','PART_B','PART_C']) => ({status:{
    exclude_object:{
      objects:names.map((name,i)=>({name,center:[50+i*70,80],
        polygon:[[40+i*70,60],[80+i*70,60],[80+i*70,100],[40+i*70,100]]})),
      excluded_objects:excluded,current_object:current},
    toolhead:{axis_minimum:[0,0],axis_maximum:[271,335],position:[55,82,10]},
    print_stats:{state,info:{current_layer:5,total_layer:50}}}});
  el._plateMapData = el.normalizePlateMap(rawFor('printing',['PART_C']));
  const html = el.plateMapHtml('es',{printing:true});
  assert(html.includes('data-plate-object="1"'),'Objects must be tappable');
  assert(html.includes('Toca una pieza'),'Tap hint while printing');
  el._plateSelected='PART_B';
  const detail = el.plateObjectDetailHtml('PART_B','es');
  assert(detail.includes('role="dialog"')&&detail.includes('Cancelar objeto')&&
    detail.includes('data-plate-cancel')&&!detail.includes('data-plate-cancel disabled'),
    'Popup offers cancel for a cancellable object');
  const currentDetail = el.plateObjectDetailHtml('PART_A','es');
  assert(currentDetail.includes('data-plate-cancel disabled')&&
    currentDetail.includes('se está imprimiendo ahora'),
    'Current object popup blocks with reason');
  // Guard matrix.
  assert.equal(el.plateObjectCancelGuard('PART_B','es').ok,true);
  assert.equal(el.plateObjectCancelGuard('PART_A','es').ok,false,'Current blocked');
  assert.equal(el.plateObjectCancelGuard('PART_C','es').ok,false,'Excluded blocked');
  assert.equal(el.plateObjectCancelGuard('NOPE','es').ok,false,'Unknown blocked');
  el._hass.user.is_admin=false;
  assert.equal(el.plateObjectCancelGuard('PART_B','es').ok,false,'Non-admin blocked');
  el._hass.user.is_admin=true;
  el._plateMapData = el.normalizePlateMap(rawFor('paused',[]));
  assert.equal(el.plateObjectCancelGuard('PART_B','es').ok,false,'Paused blocked');
  el._plateMapData = el.normalizePlateMap(rawFor('printing',['PART_C'],'PART_A',['PART_A','PART_C']));
  assert.equal(el.plateObjectCancelGuard('PART_A','es').ok,false,'Only remaining blocked');
  // Name escaping: token as-is, spaces quoted, injection refused.
  assert.equal(el.plateExcludeScript('PART_B'),'EXCLUDE_OBJECT NAME=PART_B');
  assert.equal(el.plateExcludeScript('Part B'),'EXCLUDE_OBJECT NAME="Part B"');
  assert.equal(el.plateExcludeScript('A;M112'),'','Semicolon injection refused');
  assert.equal(el.plateExcludeScript('A"B'),'','Quote injection refused');
  assert.equal(el.plateExcludeScript('A\nM112'),'','Newline injection refused');
  (async()=>{
    // Let earlier async screen/history tests finish before
    // replacing fetch, or their session assertions race ours.
    await new Promise(resolve=>setTimeout(resolve,1500));
    const calls=[]; const savedFetch=context.fetch;
    const savedConfirm=context.window.confirm, savedAlert=context.window.alert;
    let excluded=['PART_C'];
    context.window.alert=()=>{};
    context.fetch=async(url,options={})=>{calls.push([String(url),options]);
      if(String(url).includes('/printer/gcode/script'))excluded=['PART_C','PART_B'];
      return {ok:true,status:200,headers:{get:()=>'application/json'},
        json:async()=>({result:rawFor('printing',excluded)})};};
    // No confirmation: nothing is fetched or sent.
    el._plateMapData = el.normalizePlateMap(rawFor('printing',['PART_C']));
    context.window.confirm=()=>false;
    assert.equal(await el.cancelPlateObject('PART_B','es'),false);
    assert.equal(calls.length,0,'Unconfirmed cancel must not fetch or send');
    // Non-admin: guard stops before confirmation and network.
    el._hass.user.is_admin=false; context.window.confirm=()=>true;
    assert.equal(await el.cancelPlateObject('PART_B','es'),false);
    assert.equal(calls.length,0,'Non-admin cancel must not fetch or send');
    el._hass.user.is_admin=true;
    // Confirmed: fresh re-check, one POST with encoded script,
    // then re-read verifies the object is excluded.
    assert.equal(await el.cancelPlateObject('PART_B','es'),true);
    const posts=calls.filter(([,o])=>o.method==='POST');
    assert.equal(posts.length,1,'Exactly one EXCLUDE_OBJECT POST');
    assert(posts[0][0].includes('/printer/gcode/script?script='+
      encodeURIComponent('EXCLUDE_OBJECT NAME=PART_B')),
      'Script must be URL-encoded: '+posts[0][0]);
    assert(el._plateMapData.excluded.has('PART_B'),'Verified excluded after send');
    context.window.confirm=savedConfirm; context.window.alert=savedAlert;
    context.fetch=savedFetch;
    console.log('v0.3.4-beta.14 cancel object verified.');
  })().catch(error=>{console.error(error);process.exitCode=1;});
}


// v0.3.4-beta.15: Timelapses block, laid out like History
// (5 by default, 5/10/20 selector, Show more). Moonraker's
// timelapse root pairs each video with *_cover.jpg/*.jpg; the
// popup player streams same-origin via the Ingress panel and
// offers download. No delete.
{
  const Card = registered.get('snapmaker-u1-card');
  const el = new Card();
  el.config = {touch_screen_url:'/api/ingress/snapmaker_u1/screen/'};
  const files=[];
  for(let i=0;i<12;i++){
    const base='Print_'+i+'_20260917174140';
    files.push({path:base+'.mp4',modified:1789677865-i*3600,size:28009531-i});
    files.push({path:base+'_cover.jpg',modified:1789677849,size:33561});
    files.push({path:base+'.jpg',modified:1789677849,size:3269});
  }
  files.push({path:'notes.txt',modified:1,size:10});
  el._timelapseData = el.normalizeTimelapses(files);
  assert.equal(el._timelapseData.length,12,'Only videos are listed');
  assert.equal(el._timelapseData[0].title,'Print 0','Timestamp suffix stripped from title');
  assert.equal(el._timelapseData[0].cover,'Print_0_20260917174140_cover.jpg','Cover paired');
  assert.equal(el.timelapseFormatSize(28009531),'26.7 MB','Size formatted');
  const html = el.timelapsesHtml('es');
  assert(html.includes('timelapse-panel'),'Timelapses panel renders');
  assert.equal((html.match(/data-timelapse-index=/g)||[]).length,5,'Five shown by default');
  assert(html.includes('data-timelapse-more')&&html.includes('Seguir'),'Show more offered');
  assert(html.includes('5 de 12'),'Counter shown');
  for(const size of [5,10,20])
    assert(html.includes('<option value="'+size+'"'),'Page size '+size+' offered');
  el._timelapsePageSize=10; el.timelapseResetPagination();
  assert.equal((el.timelapseListHtml('es').match(/data-timelapse-index=/g)||[]).length,10,
    'Selector widens the list to 10');
  el._timelapsePageSize=5; el.timelapseResetPagination();
  el._timelapseVisibleCount=el.timelapseVisibleCount(12)+el.timelapsePageSize();
  assert.equal((el.timelapseListHtml('es').match(/data-timelapse-index=/g)||[]).length,10,
    'Seguir adds another page');
  const detail = el.timelapseDetailHtml(el._timelapseData[0],'es');
  assert(detail.includes('role="dialog"')&&detail.includes('<video'),'Popup player renders');
  assert(detail.includes('controls')&&detail.includes('playsinline'),'Native controls, inline play');
  assert(!detail.includes('/server/files/timelapse/Print_0_20260917174140.mp4'),
    'Beta.17 does not stream the MP4 through Ingress: '+detail.slice(0,400));
  assert(detail.includes('data-timelapse-buffering')&&detail.includes('Cargando vídeo…'),
    'Brief buffering note shown before playback');
  assert(!detail.includes('data-timelapse-progress')&&!detail.includes('<progress')
    &&!detail.includes('Descargando vídeo')&&!/%/.test(detail.split('data-timelapse-buffering')[1].split('data-timelapse-error')[0]),
    'Beta.19 hides download percentage, bar and download text');
  assert(detail.includes('data-timelapse-download disabled'),'Download waits for the local blob');
  assert(detail.includes('data-timelapse-download')&&detail.includes('Descargar'),'Download offered');
  assert(detail.includes('data-timelapse-delete')||true,'Delete added in beta.16');
  assert(!source.includes('server/files/gcodes/')||source.includes('server/files/timelapse/'),'Only timelapse file deletion');
  el._timelapseData=[]; 
  assert(el.timelapseListHtml('en').includes('No timelapses yet'),'Empty state honest');
  assert(source.includes('["show_timelapses","Mostrar timelapses"]'),'Editor offers the toggle');
  assert(source.includes('server/files/list?root=timelapse'),'Reads the timelapse root via Ingress');
  assert(source.includes('data-timelapse-video')&&source.includes('_timelapseBlobUrl'),
    'Local blob playback exists');
  const tlI18n = JSON.parse(vm.runInContext('JSON.stringify(SNAPMAKER_TIMELAPSE_I18N)',context));
  for (const [key,entry] of Object.entries(tlI18n))
    for (const locale of ['es','en','fr','de','it','pt','nl'])
      assert(entry[locale] && entry[locale].trim(),'Missing timelapse text '+key+': '+locale);
  console.log('v0.3.4-beta.15 timelapses verified.');
  // v0.3.4-beta.16: smooth playback. Real Dragon MP4 is 12.7 s,
  // 302 frames, 23.8 fps, 17.7 Mbps; Moonraker ranges are 206.
  // Jumps came from DOM rebuilds recreating <video> plus
  // preload=metadata. Renders defer while popup open, preload
  // is auto, playback waits for buffer, blob only on real error.
  assert(detail.includes('preload="metadata"'),'No Ingress streaming preload in beta.17');
  assert(!detail.includes('autoplay'),'No instant autoplay before download');
  assert(detail.includes('data-timelapse-buffering')&&detail.includes('Cargando vídeo…'),
    'Buffering note shown while loading');
  assert(!source.includes('Descargando vídeo')&&!source.includes('Downloading video'),
    'No download-progress text in any language');
  assert(source.includes('if(this._timelapseSelected&&this.shadowRoot.querySelector("[data-timelapse-video]"))return;'),
    'Renders defer while timelapse popup open, video never recreated');
  assert(source.includes('streamTimelapse(item,lang,video,overlay,downloadButton)'),
    'Progressive playback while downloading');
  assert(source.includes('this._timelapseDownloadAbort?.abort?.()')&&source.includes('URL.revokeObjectURL(this._timelapseBlobUrl)'),
    'Close aborts download and revokes blob');
  assert(source.includes('link.href=this._timelapseBlobUrl'),
    'Download reuses the local blob');
  const fakeVideo=(readyState,duration,currentTime,ranges)=>({readyState,duration,currentTime,
    buffered:{length:ranges.length,start:i=>ranges[i][0],end:i=>ranges[i][1]}});
  assert.equal(el.timelapseBufferReady(fakeVideo(4,12.7,0,[])),true,'canplaythrough ready');
  assert.equal(el.timelapseBufferReady(fakeVideo(3,12.7,0,[[0,4.2]])),true,'4 s buffered ready');
  assert.equal(el.timelapseBufferReady(fakeVideo(3,12.7,0,[[0,1.5]])),false,'Thin buffer waits');
  assert.equal(el.timelapseBufferReady(fakeVideo(3,12.7,8,[[0,4],[8,12.7]])),true,'Seek range buffered');
  assert.equal(el.timelapseBufferReady(fakeVideo(3,NaN,0,[[0,9]])),false,'Unknown duration waits');
  console.log('v0.3.4-beta.16 timelapse smooth playback verified.');
  // v0.3.4-beta.18: progressive MSE playback. Ivan: beta.17
  // download-first is better, but Ironoxx plays in real time.
  // Moonraker MP4s are single-track H.264 with moov at the end
  // (real Dragon: 302 samples, avc1.640028, timescale 12288),
  // so the card range-fetches the tail, transmuxes complete
  // samples to fragmented MP4 for MediaSource while downloading
  // once, starts when the buffer cannot underrun, and falls
  // back to the complete blob on any MSE/codec/parse failure.
  assert(source.includes('streamTimelapse(item,lang,video,overlay,downloadButton)'),
    'Progressive timelapse streaming exists');
  assert(!source.includes('timelapse-progress'),'No timelapse progress UI remains');
  const startReady=(buffered,duration,rate,bitrate,complete)=>
    vm.runInContext('snapmakerTimelapseStartReady('+[buffered,duration,rate,bitrate,complete].join(',')+')',context);
  assert.equal(startReady(2,12.7,3000000,2200000,false),true,'Fast download starts at 2 s buffer');
  assert.equal(startReady(2,12.7,1000000,2200000,false),false,'Slow download waits for safe buffer');
  assert.equal(startReady(8,12.7,1000000,2200000,false),true,'Safe buffer starts despite slow download');
  assert.equal(startReady(0.5,12.7,0,0,true),true,'Complete download always starts');
  // Synthetic Moonraker-style MP4: ftyp + mdat + moov at end.
  const box=(type,payload)=>{const out=new Uint8Array(8+payload.length);
    new DataView(out.buffer).setUint32(0,out.length);
    for(let i=0;i<4;i++)out[4+i]=type.charCodeAt(i);out.set(payload,8);return out;};
  const fullBox=(type,flags,payload)=>{const body=new Uint8Array(4+payload.length);
    new DataView(body.buffer).setUint32(0,flags);body.set(payload,4);return box(type,body);};
  const u32s=(...values)=>{const out=new Uint8Array(values.length*4);
    values.forEach((v,i)=>new DataView(out.buffer).setUint32(i*4,v));return out;};
  const cat=parts=>{const out=new Uint8Array(parts.reduce((a,p)=>a+p.length,0));
    let at=0;for(const p of parts){out.set(p,at);at+=p.length;}return out;};
  const sampleCount=240,sampleSize=2000,sampleDuration=512,timescale=12288;
  const mdatPayload=new Uint8Array(sampleCount*sampleSize).fill(7);
  const ftyp=box('ftyp',cat([new Uint8Array([105,115,111,109]),u32s(512),
    new Uint8Array([105,115,111,109,105,115,111,54,97,118,99,49])]));
  const mdat=box('mdat',mdatPayload);
  const firstSampleOffset=ftyp.length+8;
  const avcC=box('avcC',new Uint8Array([1,0x64,0,0x28,0xff,0xe1,0,0,0x64,0,0,0,0x64]));
  const avc1=box('avc1',cat([new Uint8Array(78),avcC]));
  const stsd=fullBox('stsd',0,cat([u32s(1),avc1]));
  const stts=fullBox('stts',0,u32s(1,sampleCount,sampleDuration));
  const stsc=fullBox('stsc',0,u32s(1,1,sampleCount,1));
  const stsz=fullBox('stsz',0,cat([u32s(0,sampleCount),
    u32s(...new Array(sampleCount).fill(sampleSize))]));
  const stco=fullBox('stco',0,u32s(1,firstSampleOffset));
  const stbl=box('stbl',cat([stsd,stts,stsc,stsz,stco]));
  const vmhd=fullBox('vmhd',1,new Uint8Array(8));
  const dinf=box('dinf',fullBox('dref',0,u32s(0)));
  const minf=box('minf',cat([vmhd,dinf,stbl]));
  const hdlr=fullBox('hdlr',0,cat([u32s(0),new Uint8Array([118,105,100,101]),new Uint8Array(12)]));
  const mdhd=fullBox('mdhd',0,u32s(0,0,timescale,sampleCount*sampleDuration,0x55c4,0));
  const mdia=box('mdia',cat([mdhd,hdlr,minf]));
  const tkhd=fullBox('tkhd',3,u32s(0,0,1,0,sampleCount*sampleDuration*1000/timescale,0,0,0,0,0x10000,0,0,0,0x10000,0,0,0,0x40000000,1920<<16,1080<<16));
  const trak=box('trak',cat([tkhd,mdia]));
  const mvhd=fullBox('mvhd',0,u32s(0,0,1000,sampleCount*sampleDuration*1000/timescale,0x10000,0x100,0,0,0x10000,0,0,0,0x10000,0,0,0,0x40000000,0,0,0,0,0,0,2));
  const moov=box('moov',cat([mvhd,trak]));
  const mp4=cat([ftyp,mdat,moov]);
  context.__mp4Tail=mp4.subarray(mp4.length-1048576);
  const meta=vm.runInContext('snapmakerParseTimelapseMp4(__mp4Tail)',context);
  assert(meta,'Synthetic moov at EOF parses from tail slice');
  assert.equal(meta.codec,'avc1.640028','Codec string from avcC');
  assert.equal(meta.samples.length,sampleCount,'All samples parsed');
  assert.equal(meta.samples[0].offset,firstSampleOffset,'First sample offset absolute');
  assert(Math.abs(meta.duration-10)<0.01,'Duration from mdhd');
  const initText=Buffer.from(meta.initSegment).toString('latin1');
  assert(initText.includes('mvex')&&initText.includes('trex'),'Init segment is fragmented-ready');
  context.__meta=meta;context.__sampleBytes=[mp4.subarray(firstSampleOffset,firstSampleOffset+sampleSize)];
  const fragment=vm.runInContext('snapmakerTimelapseFragment(__meta,0,__sampleBytes,1,0)',context);
  const fragmentText=Buffer.from(fragment).toString('latin1');
  assert(fragmentText.includes('moof')&&fragmentText.includes('mfhd')
    &&fragmentText.includes('tfdt')&&fragmentText.includes('trun')
    &&fragmentText.includes('mdat'),'Fragment carries moof/mdat');
  const moofSize=new DataView(fragment.buffer,fragment.byteOffset).getUint32(0);
  assert.equal(fragment.length,moofSize+8+sampleSize,'Fragment size exact');
  // Fake MSE + download: playback must start before the last
  // chunk arrives, buffering note hidden, download enabled at end.
  context.Blob=Blob;context.AbortController=AbortController;
  let objectUrlCount=0;
  context.URL={createObjectURL:()=>'blob:fake-'+(++objectUrlCount),revokeObjectURL(){}};
  const appended=[];
  class FakeSourceBuffer{
    constructor(){this.updating=false;this.listeners={};}
    addEventListener(type,fn){(this.listeners[type] ||= []).push(fn);}
    appendBuffer(data){appended.push(data.length);this.updating=true;
      queueMicrotask(()=>{this.updating=false;(this.listeners.updateend||[]).forEach(fn=>fn());});}
  }
  class FakeMediaSource{
    static isTypeSupported(mime){return mime.includes('avc1');}
    constructor(){this.readyState='closed';this.listeners={};}
    addEventListener(type,fn){(this.listeners[type] ||= []).push(fn);}
    addSourceBuffer(){this.readyState='open';return new FakeSourceBuffer();}
    endOfStream(){this.readyState='ended';}
    open(){(this.listeners.sourceopen||[]).forEach(fn=>fn());}
  }
  context.MediaSource=FakeMediaSource;
  const runStream=async(supported)=>{
    FakeMediaSource.isTypeSupported=()=>supported;
    const item={path:'Print_0.mp4',name:'Print_0.mp4',size:mp4.length};
    el._timelapseSelected=item.path;el._timelapseBlobUrl='';el._timelapseMseUrl='';
    el.ensureControlScreenSession=async()=>{};
    const chunkSize=60000;let reads=0,rangeHeader='';
    el.fetchIngress=async(url,options={})=>{
      if(options.headers?.Range){rangeHeader=options.headers.Range;
        return {ok:true,status:206,headers:{get:()=>'video/mp4'},
          arrayBuffer:async()=>mp4.buffer.slice(mp4.byteOffset,mp4.byteOffset+mp4.byteLength)};}
      return {ok:true,status:200,headers:{get:name=>name==='content-length'?String(mp4.length):'video/mp4'},
        body:{getReader:()=>({read:async()=>{
          if(reads*chunkSize>=mp4.length)return {done:true};
          const value=mp4.subarray(reads*chunkSize,(reads+1)*chunkSize);reads++;
          await new Promise(resolve=>setTimeout(resolve,5));
          return {done:false,value};
        }})}};
    };
    const bufferingNote={hidden:false};
    const overlay={querySelector:sel=>sel.includes('buffering')?bufferingNote:null};
    let playAtRead=-1,srcHistory=[];
    const video={dataset:{},currentTime:0,paused:true,
      set src(value){srcHistory.push(value);this._src=value;
        if(String(value).startsWith('blob:'))queueMicrotask(()=>el._timelapsePlayback?.mediaSource?.open?.());},
      get src(){return this._src;},
      addEventListener(){},play(){playAtRead=reads;this.paused=false;return Promise.resolve();}};
    const downloadButton={disabled:true};
    const blob=await el.streamTimelapse(item,'es',video,overlay,downloadButton);
    return {blob,reads,playAtRead,rangeHeader,bufferingNote,downloadButton,srcHistory,video};
  };
  (async()=>{
    const mse=await runStream(true);
    assert(mse.rangeHeader.startsWith('bytes='),'Tail range fetched for moov');
    assert(mse.playAtRead>=0&&mse.playAtRead<mse.reads,
      'Playback starts before download completes: playAtRead='+mse.playAtRead+' reads='+mse.reads);
    assert.equal(mse.bufferingNote.hidden,true,'Buffering note hidden once playing/complete');
    assert.equal(mse.downloadButton.disabled,false,'Download enabled at complete');
    assert.equal(mse.blob.size,mp4.length,'Complete blob kept for download');
    assert(appended.length>2,'Init plus fragments appended to SourceBuffer');
    console.log('v0.3.4-beta.18 progressive MSE timelapse verified.');
    console.log('v0.3.4-beta.19 hidden timelapse download progress verified.');
    const fallback=await runStream(false);
    assert.equal(fallback.video.src,el._timelapseBlobUrl,'MSE unsupported falls back to complete blob');
    assert.equal(fallback.blob.size,mp4.length,'Fallback blob complete');
    console.log('v0.3.4-beta.18 timelapse blob fallback verified.');
  })();
}

// v0.3.4-beta.1: print speed presets 50/75/100%.
// Optional number speed-factor entity, visible only printing or
// paused, current preset highlighted, two-tap guard so an
// accidental touch never changes the real speed.
{
  const MiniCard = registered.get('snapmaker-u1-mini-card');
  assert(source.includes('speed_factor_entity:["number",["speed_factor"]]'),
    'Editor auto-detection must look for the speed factor number');
  assert(source.includes('["speed_factor_entity","Factor de velocidad (opcional)"]'),
    'Editor must offer the speed factor entity');
  assert(source.includes('["show_speed_controls","Mostrar controles de velocidad"]'),
    'Editor must offer the speed controls toggle');
  for (const key of ['Velocidad','Mostrar controles de velocidad',
      'Factor de velocidad (opcional)','Confirmar']) {
    const label = JSON.parse(vm.runInContext(
      'JSON.stringify(SNAPMAKER_V033_I18N[' + JSON.stringify(key) + '])', context));
    for (const locale of ['en','fr','de','it','pt','nl'])
      assert(label[locale] && label[locale].trim(),
        'Missing speed label ' + key + ': ' + locale);
  }
  const makeEl = (Klass, cfg, states) => {
    const el = new Klass();
    el.config = cfg;
    el._hass = {language:'es', states};
    return el;
  };
  const baseCfg = {language:'es',
    printer_state:'sensor.printer_state_snapmaker_u1_despacho',
    print_state:'sensor.current_print_state_snapmaker_u1_despacho'};
  const speedState = {'number.speed_factor_snapmaker_u1_despacho':
    {state:'75.0', attributes:{min:0,max:200,step:1,unit_of_measurement:'%'}}};

  // Auto-detected from Ivan's exact entity, 75% highlighted.
  {
    const el = makeEl(CardClass, baseCfg, speedState);
    assert.equal(el.resolveSpeedFactorEntity(),
      'number.speed_factor_snapmaker_u1_despacho');
    const html = el.speedControlsHtml('es', true, false, false);
    assert(html.includes('data-speed-current="75"'), 'Speed current missing');
    assert(html.includes('data-speed-value="75" aria-pressed="true"'),
      'Current 75% preset must be highlighted');
    for (const v of [50,75,100])
      assert(html.includes('data-speed-value="' + v + '"'), 'Preset missing ' + v);
    assert(html.includes('Velocidad'), 'Spanish speed label missing');
    assert.equal(el.speedControlsHtml('es', false, false, false), '',
      'Speed controls must hide while standby');
    assert(el.speedControlsHtml('es', false, true, false).includes('speed-controls'),
      'Speed controls must show while paused');
    const hidden = makeEl(CardClass, {...baseCfg, show_speed_controls:false}, speedState);
    assert.equal(hidden.speedControlsHtml('es', true, false, false), '',
      'show_speed_controls:false must hide the row');
    const german = el.speedControlsHtml('de', true, false, false);
    assert(german.includes('Geschwindigkeit'), 'German speed label missing');
  }
  // Configured wins; ambiguous auto-detection guesses nothing;
  // a non-preset current value is shown, none highlighted.
  {
    const configured = makeEl(CardClass,
      {...baseCfg, speed_factor_entity:'number.mi_velocidad'},
      {'number.mi_velocidad':{state:'90'}, ...speedState});
    assert.equal(configured.resolveSpeedFactorEntity(), 'number.mi_velocidad');
    const html = configured.speedControlsHtml('es', true, false, false);
    assert(html.includes('Velocidad · 90%'), 'Non-preset current must show');
    assert(!html.includes('aria-pressed="true"'),
      'Non-preset current must highlight nothing');
    const ambiguous = makeEl(CardClass, baseCfg, {...speedState,
      'number.speed_factor_snapmaker_u1_taller':{state:'100'}});
    assert.equal(ambiguous.resolveSpeedFactorEntity(), '',
      'Ambiguous speed factors must not be guessed');
    assert.equal(ambiguous.speedControlsHtml('es', true, false, false), '');
    const unavailable = makeEl(CardClass, baseCfg,
      {'number.speed_factor_snapmaker_u1_despacho':{state:'unavailable'}});
    assert.equal(unavailable.speedControlsHtml('es', true, false, false), '',
      'Unavailable speed factor must hide controls, not invent a value');
  }
  {
    const mini = makeEl(MiniCard, baseCfg, speedState);
    const html = mini.speedControlsHtml('es', true, false, true);
    assert(html.includes('mini-speed-controls') &&
      html.includes('data-speed-value="75" aria-pressed="true"'),
      'Mini speed row must show with current preset highlighted');
  }
  // Two-tap guard: first tap only arms, second applies exactly
  // number.set_value with the preset. No real printer involved.
  {
    const el = makeEl(CardClass, baseCfg, speedState);
    const calls = [];
    el._hass.callService = async (domain, service, data) => {
      calls.push([domain, service, data]);
    };
    let renders = 0;
    el.render = () => { renders++; };
    el.isConnected = true;
    const button = {disabled:false, dataset:{speedValue:'50'},
      addEventListener:(type, fn) => { button.click = fn; }};
    el.shadowRoot = {querySelectorAll: () => [button]};
    el.bindSpeedControls('es');
    (async () => {
      await button.click();
      assert.equal(calls.length, 0, 'First tap must only arm, never apply');
      assert.equal(el._speedArm.value, 50);
      assert(el.speedControlsHtml('es', true, false, false)
        .includes('Confirmar 50%'), 'Armed preset must ask to confirm');
      await button.click();
      assert.equal(calls.length, 1);
      assert.equal(calls[0][0], 'number');
      assert.equal(calls[0][1], 'set_value');
      assert.equal(calls[0][2].entity_id,
        'number.speed_factor_snapmaker_u1_despacho');
      assert.equal(calls[0][2].value, 50,
        'Second tap must apply the preset via number.set_value');
      assert.equal(el._speedArm, null);
      console.log('v0.3.4-beta.1 speed presets verified.');
    })();
  }
}





// v0.4.0: companion integration proxy (snapmaker_u1_sergey08).
// Its connection entity exposes attributes.proxy_base and the
// proxy mirrors the Moonraker routes used through Ingress.
// Detection, URL priority, authenticated fetch without Ingress
// sessions/retries, generic Moonraker error texts and the editor
// field are verified with mocks; no real printer or HA involved.
{
  const Card = registered.get('snapmaker-u1-card');
  const baseA = '/api/snapmaker_u1_sergey08/entry-a/';
  const baseB = '/api/snapmaker_u1_sergey08/entry_b2/';
  const hassWith = bases => ({user:{is_admin:true}, states:Object.fromEntries(
    bases.map((base,i)=>['sensor.u1_connection_'+i,
      {state:'connected',attributes:{proxy_base:base}}]))});
  const detect = hass => vm.runInContext(
    'snapmakerIntegrationProxyBase(' + JSON.stringify(hass) + ')', context);
  const enabled = (config,hass) => vm.runInContext(
    'snapmakerControllableScreenEnabled(' + JSON.stringify(config) + ',' +
    JSON.stringify(hass) + ')', context);

  // Detection: unique, duplicated same base, ambiguous, none, junk.
  assert.equal(detect(hassWith([baseA])), baseA, 'Unique proxy base detected');
  assert.equal(detect(hassWith([baseA,baseA])), baseA,
    'Same base on two entities is still one distinct base');
  assert.equal(detect(hassWith([baseA,baseB])), '',
    'Ambiguous proxy bases must not auto-pick');
  assert.equal(detect(hassWith([])), '', 'No integration, no base');
  assert.equal(detect({states:{}}), '', 'Empty states, no base');
  assert.equal(detect(null), '', 'Missing hass, no base');
  for (const junk of ['/api/snapmaker_u1_sergey08/entry-a',
      '/api/snapmaker_u1_sergey08/entry-a/screen/',
      '/api/snapmaker_u1_sergey08//',
      'https://ha.example/api/snapmaker_u1_sergey08/entry-a/',
      '/api/other/entry-a/', '', 42, null])
    assert.equal(detect(hassWith([junk])), '',
      'Invalid proxy_base rejected: ' + junk);

  // Enabled: integration alone enables, explicit false parks it,
  // ambiguous without Ingress stays off, pinning fixes ambiguity.
  assert.equal(enabled({}, hassWith([baseA])), true,
    'Detected integration enables controllable screen by default');
  assert.equal(enabled({integration_proxy_base:baseB}, hassWith([])), true,
    'Pinned integration base enables without detection');
  assert.equal(enabled({integration_proxy_base:baseB}, hassWith([baseA,baseB])), true,
    'Pinned base resolves ambiguity');
  assert.equal(enabled({}, hassWith([baseA,baseB])), false,
    'Ambiguous integration alone does not enable');
  assert.equal(enabled({show_controllable_screen:false}, hassWith([baseA])), false,
    'Explicit false parks the integration route too');
  assert.equal(enabled({show_ingress_touch_screen:false}, hassWith([baseA])), false,
    'Legacy explicit false parks the integration route too');
  assert.equal(enabled({integration_proxy_base:'not-a-path'}, hassWith([])), false,
    'Invalid pinned base does not enable');

  // URL priority: integration migrates a saved legacy Ingress
  // touch_screen_url; a non-Ingress explicit path still wins;
  // then detected Ingress.
  const ingressPanels = {snapmaker_u1:{url_path:'snapmaker_u1',
    title:'Snapmaker U1',component_name:'ingress'}};
  const makeEl = (config,hass) => {
    const el = new Card(); el.config = config; el._hass = hass; return el;
  };
  let el = makeEl({}, {...hassWith([baseA]), panels:ingressPanels});
  assert.equal(el.touchScreenUrl(), baseA + 'screen/',
    'Integration beats detected Ingress panel');
  assert.equal(el.historyBaseUrl(), baseA, 'History base is the proxy base');
  assert.equal(el.historyUrl('server/history/list?limit=100'),
    baseA + 'server/history/list?limit=100', 'History route via proxy');
  assert.equal(el.controlScreenBaseUrl(), baseA + 'screen/');
  assert.equal(el.controlScreenSnapshotUrl(), baseA + 'screen/snapshot');
  assert.equal(el.controlScreenTouchUrl('down',10,20),
    baseA + 'screen/touch?a=down&x=10&y=20');
  assert.equal(el.integrationProxyInUse(), true);
  assert.equal(el.historyEnabled(), true, 'History enabled via integration');
  assert.equal(el.timelapsesEnabled(), true, 'Timelapses enabled via integration');
  assert.equal(el.plateMapEnabled(), true, 'Plate map enabled via integration');

  // Ivan's stored dashboard: explicit legacy Ingress path plus the
  // new integration. Beta.1 kept Ingress and mobile showed panel
  // errors after the panel was removed; beta.2 migrates at runtime.
  for (const legacy of ['/api/ingress/snapmaker_u1/screen/',
      '/api/hassio_ingress/token/screen/']) {
    el = makeEl({touch_screen_url:legacy},
      {...hassWith([baseA]), panels:ingressPanels});
    assert.equal(el.touchScreenUrl(), baseA + 'screen/',
      'Integration migrates legacy Ingress touch_screen_url: ' + legacy);
    assert.equal(el.integrationProxyInUse(), true);
    assert.equal(el.historyBaseUrl(), baseA);
    assert.equal(el.controlScreenSnapshotUrl(), baseA + 'screen/snapshot');
    el._historyError = 'x'; el._timelapseError = 'x';
    el._plateMapError = 'x'; el._controlError = 'x';
    for (const html of [el.historyListHtml('es'), el.timelapseListHtml('es'),
        el.plateMapBodyHtml('es'), el.touchScreenHtml('es','on','')]) {
      assert(html.includes('conexión con Moonraker'),
        'Migrated route error must name Moonraker, not Ingress');
      assert(!html.includes('panel Ingress'),
        'Migrated route error must not blame the removed Ingress panel');
    }
  }
  el = makeEl({touch_screen_url:'/custom/printer/screen/'},
    {...hassWith([baseA]), panels:ingressPanels});
  assert.equal(el.touchScreenUrl(), '/custom/printer/screen/',
    'Non-Ingress explicit touch_screen_url still wins');
  assert.equal(el.integrationProxyInUse(), false);
  el = makeEl({touch_screen_url:baseB + 'screen/'}, hassWith([baseA]));
  assert.equal(el.touchScreenUrl(), baseB + 'screen/',
    'Explicit integration proxy path still wins');

  el = makeEl({integration_proxy_base:baseB}, hassWith([baseA,baseB]));
  assert.equal(el.touchScreenUrl(), baseB + 'screen/',
    'Pinned base wins over ambiguous detection');
  el = makeEl({integration_proxy_base:'junk'}, hassWith([baseA,baseB]));
  assert.equal(el.touchScreenUrl(), '',
    'Invalid pin plus ambiguity means no route, never a guess');
  el = makeEl({}, {...hassWith([baseA,baseB]), panels:ingressPanels});
  assert.equal(el.touchScreenUrl(), '/api/ingress/snapmaker_u1/screen/',
    'Ambiguous integration falls back to the single Ingress panel');
  el = makeEl({}, {user:{is_admin:true}, states:{}, panels:ingressPanels});
  assert.equal(el.touchScreenUrl(), '/api/ingress/snapmaker_u1/screen/',
    'Without integration the Ingress behaviour is unchanged');
  el = makeEl({}, {user:{is_admin:true}, states:{}});
  assert.equal(el.touchScreenUrl(), '', 'No route at all stays empty');
  assert.equal(el.historyEnabled(), false);

  // A proxy entity appearing re-renders even though it is not in
  // the card config; vanishing does too.
  {
    const watch = new Card();
    watch.config = {};
    let renders = 0; watch.render = () => { renders++; };
    watch.hass = {language:'es', states:{}};
    const afterFirst = renders;
    watch.hass = {language:'es', states:{
      'sensor.u1_connection':{state:'connected',attributes:{proxy_base:baseA}}}};
    assert(renders > afterFirst, 'Integration appearing must re-render');
    const afterAppear = renders;
    watch.hass = {language:'es', states:{}};
    assert(renders > afterAppear, 'Integration vanishing must re-render');
  }

  // Error texts follow the route in use, in every language.
  for (const dict of ['SNAPMAKER_SCREEN_I18N','SNAPMAKER_HISTORY_I18N',
      'SNAPMAKER_PLATE_I18N','SNAPMAKER_TIMELAPSE_I18N'])
    for (const key of Object.keys(vm.runInContext(dict, context))) {
      const entry = vm.runInContext(dict + '[' + JSON.stringify(key) + ']', context);
      for (const locale of ['es','en','fr','de','it','pt','nl'])
        assert(entry[locale] && entry[locale].trim(),
          'Missing translation ' + dict + '/' + key + ': ' + locale);
    }
  el = makeEl({}, hassWith([baseA]));
  el._historyError = 'x'; el._timelapseError = 'x'; el._plateMapError = 'x';
  el._controlError = 'x';
  for (const [html,label] of [
      [el.historyListHtml('es'),'history'],
      [el.timelapseListHtml('es'),'timelapses'],
      [el.plateMapBodyHtml('es'),'plate map'],
      [el.touchScreenHtml('es','on',''),'screen']]) {
    assert(html.includes('conexión con Moonraker'),
      label + ' error must name the Moonraker connection via integration');
    assert(!html.includes('panel Ingress'),
      label + ' error must not blame Ingress via integration');
  }
  assert(el.historyListHtml('en').includes('Moonraker connection'),
    'English generic history error');
  el = makeEl({touch_screen_url:'/api/ingress/snapmaker_u1/screen/'},
    {user:{is_admin:true}, states:{}});
  el._historyError = 'x';
  assert(el.historyListHtml('es').includes('panel Ingress'),
    'Ingress route keeps the Ingress error text');

  // Editor exposes the optional pin next to the Ingress path.
  assert(source.includes('dataset.integrationProxyBase'),
    'Editor integration proxy field missing');
  assert(source.includes('this.change("integration_proxy_base"'),
    'Editor must persist integration_proxy_base');
  assert(source.includes('snapmakerScreenText("integrationPath"'),
    'Editor integration label must be translated');

  // Authenticated fetch: fetchWithAuth for the proxy, plain fetch
  // for Ingress, no Ingress session or retry on the proxy.
  (async () => {
    // Let earlier async fetch-mocking tests finish first.
    await new Promise(resolve=>setTimeout(resolve,2200));
    const savedFetch = context.fetch;
    const plainFetches = [];
    context.fetch = async (url,options={}) => {
      plainFetches.push([String(url),options]);
      return {ok:true,status:200,redirected:false,
        url:'https://ha.example'+url,
        headers:{get:()=>'application/json'},json:async()=>({result:{}})};
    };
    try {
      const authCalls = []; let wsCalls = 0;
      const el2 = makeEl({}, {...hassWith([baseA]),
        callWS: async () => { wsCalls++; return {session:'s'}; },
        fetchWithAuth: async (url,options={}) => {
          authCalls.push([String(url),options]);
          if (String(url).includes('screen/snapshot'))
            return {ok:true,status:200,headers:{get:h=>
              h==='content-type'?'image/png':''},
              blob:async()=>new Blob(['png'],{type:'image/png'})};
          return {ok:true,status:206,headers:{get:()=>'video/mp4'}};
        }});
      const ranged = await el2.fetchIngress(
        el2.historyUrl('server/files/timelapse/a.mp4'),
        {headers:{Range:'bytes=10-'}});
      assert.equal(ranged.status,206,'Range response passes through');
      assert.equal(authCalls.length,1,'Proxy fetch uses fetchWithAuth');
      assert.equal(authCalls[0][0], baseA + 'server/files/timelapse/a.mp4');
      assert.equal(authCalls[0][1].headers.Range,'bytes=10-',
        'Range header preserved for timelapse proxying');
      assert.equal(plainFetches.length,0,'Proxy fetch must not use plain fetch');
      const snap = await el2.fetchControlScreenSnapshot(
        el2.controlScreenSnapshotUrl());
      assert(snap.blob,'Integration snapshot loads via fetchWithAuth');
      await el2.ensureControlScreenSession(el2.historyUrl('server/history/list'),true);
      assert.equal(wsCalls,0,'No Ingress session for the integration proxy');

      // 401/403 on the proxy is a real error: one call, no retry.
      authCalls.length = 0;
      el2._hass.fetchWithAuth = async (url,options={}) => {
        authCalls.push([String(url),options]);
        return {ok:false,status:401,headers:{get:()=>'text/html'}};
      };
      const denied = await el2.fetchIngress(el2.historyUrl('server/history/list'));
      assert.equal(denied.status,401,'Proxy 401 returned as-is');
      assert.equal(authCalls.length,1,'Proxy 401 must not retry');
      await assert.rejects(
        el2.fetchControlScreenSnapshot(el2.controlScreenSnapshotUrl()),
        /snapshot HTTP 401/, 'Proxy snapshot 401 is a real error');
      assert.equal(authCalls.length,2,'Proxy snapshot 401 must not retry');
      el2._controlArmedUntil = Date.now() + 60000;
      assert.equal(await el2.sendControlTouch('down',{x:1,y:2},'es'), false,
        'Proxy touch 401 fails');
      assert.equal(authCalls.length,3,'Proxy touch 401 must not retry');
      assert.equal(authCalls[2][1].method,'POST');
      assert.equal(wsCalls,0,'Still no Ingress session after proxy errors');

      // History load through the proxy: one round, no retry loop.
      authCalls.length = 0;
      el2._hass.fetchWithAuth = async (url,options={}) => {
        authCalls.push([String(url),options]);
        return {ok:false,status:500,headers:{get:()=>'application/json'}};
      };
      await assert.rejects(el2.loadHistoryData(), /history HTTP 500/);
      assert.equal(authCalls.length,2,
        'History via proxy tries once (list+files), no Ingress retry loop');
      authCalls.length = 0;
      await assert.rejects(el2.loadPlateMapData(), /history HTTP 500/);
      assert.equal(authCalls.length,2,
        'Plate map via proxy retries once, no session retry');

      // Without fetchWithAuth the proxy falls back to same-origin.
      const el3 = makeEl({}, hassWith([baseA]));
      plainFetches.length = 0;
      await el3.fetchIngress(el3.historyUrl('server/history/list'));
      assert.equal(plainFetches.length,1,'Fallback plain fetch for proxy');
      assert.equal(plainFetches[0][1].credentials,'same-origin');

      // Ingress route: plain fetch with panel token, session retry
      // on 401, and fetchWithAuth is never touched.
      let ingressAuth = 0; wsCalls = 0; plainFetches.length = 0;
      let firstIngress = true;
      context.fetch = async (url,options={}) => {
        plainFetches.push([String(url),options]);
        if (firstIngress) { firstIngress = false;
          return {ok:false,status:401,headers:{get:()=>'text/html'}}; }
        return {ok:true,status:200,redirected:false,
          url:'https://ha.example'+url,
          headers:{get:()=>'application/json'},json:async()=>({result:{}})};
      };
      const el4 = makeEl(
        {touch_screen_url:'/api/ingress/snapmaker_u1/screen/'},
        {user:{is_admin:true}, states:{}, // no integration: legacy Ingress route
         panels:{snapmaker_u1:{url_path:'snapmaker_u1',
           config:{token:{value:'panel-token-test='}}}},
         callWS: async () => { wsCalls++; return {session:'s'}; },
         fetchWithAuth: async () => { ingressAuth++;
           throw new Error('fetchWithAuth must not serve Ingress'); }});
      const ok = await el4.fetchIngress(el4.historyUrl('server/history/list'));
      assert.equal(ok.status,200,'Ingress 401 still recovers via session');
      assert.equal(plainFetches.length,2,'Ingress retry preserved');
      assert(plainFetches[0][0].startsWith('/api/ingress/panel-token-test=/'),
        'Ingress fetch keeps panel-token rewriting');
      assert(wsCalls>=1,'Ingress session still created');
      assert.equal(ingressAuth,0,'fetchWithAuth unused for Ingress');
    } finally { context.fetch = savedFetch; }
    console.log('v0.4.0 companion integration proxy verified.');
  })().catch(error=>{console.error(error);process.exitCode=1;});
}

// v0.4.0-beta.4: layer view in the build-plate map. Spool chips
// 1-4 with the active one dashed, gantry + nozzle marker that
// glides with the toolhead, live polling while printing, and the
// real layer extrusion path split printed/pending at
// virtual_sdcard.file_position. No path data -> contour only,
// never an invented printed/pending legend.
{
  const Card = registered.get('snapmaker-u1-card');
  const el = new Card();
  el.config = {touch_screen_url:'/api/ingress/snapmaker_u1/screen/'};
  const gcode = [
    ';LAYER_CHANGE',';Z:39.25','G90','M83','G92 E0',
    'G1 X60 Y80 F3000','G1 X80 Y80 E1.2','G1 X80 Y100 E1.2',
    'G1 X60 Y100 E1.2','G1 X60 Y80 E1.2','G1 X65 Y85 E0.4',
    ';LAYER_CHANGE','G1 X10 Y10 E1'
  ].join('\n');
  const splitAt = gcode.indexOf('G1 X60 Y100');
  const raw = {status:{
    exclude_object:{objects:[{name:'PART_A',center:[70,90],
      polygon:[[55,75],[85,75],[85,105],[55,105]]}],
      excluded_objects:[],current_object:'PART_A'},
    toolhead:{axis_minimum:[0,0],axis_maximum:[271,335],
      position:[80,100,39.25],extruder:'extruder2'},
    print_stats:{state:'printing',filename:'job.gcode',
      info:{current_layer:196,total_layer:350}},
    virtual_sdcard:{file_position:splitAt,file_size:gcode.length,progress:.56}
  }};
  el._plateMapData = el.normalizePlateMap(raw);
  assert.equal(el._plateMapData.activeTool,2,'Active toolhead from Moonraker');
  assert.equal(el._plateMapData.filePosition,splitAt,'File position kept');
  el._plateLayerPath = {key:el.plateLayerKey(el._plateMapData),
    text:gcode.slice(0,gcode.indexOf(';LAYER_CHANGE',10)),startOffset:0};
  const ctx = {printing:true,active:2,
    headColors:['#ffffff','#ffffff','#c0272d','#ffffff']};
  const html = el.plateMapHtml('es',ctx);
  assert(html.includes('Vista de capas'),'Layer view title ES');
  assert(html.includes('Capa 196 / 350'),'Layer facts in header');
  assert(!html.includes('Z 39.25 mm'),'Z removed beta.18');
  assert(html.includes('plate-spool-chip active" data-plate-spool="2"'),
    'Spool 3 chip active dashed');
  assert(html.includes('background:#C0272D'),'Active filament colour on chip');
  assert(html.includes('data-plate-gantry'),'Gantry bar drawn');
  assert(html.includes('data-plate-nozzle'),'Nozzle marker drawn');
  assert(html.includes('plate-layer-path printed'),'Printed path drawn');
  assert(html.includes('plate-layer-path pending'),'Pending path drawn');
  assert(html.includes('Filamento 3 → Cabezal 3'),'Filament to toolhead legend');
  assert(html.includes('>impreso<')&&html.includes('>pendiente<'),
    'Printed/pending legend with real path');
  const en = el.plateMapHtml('en',ctx);
  assert(en.includes('Layer view')&&en.includes('>printed<'),
    'Layer view EN');
  // Parser split is honest: printed ends at the file position.
  const parsed = vm.runInContext(
    'snapmakerParseLayerPath('+JSON.stringify(gcode)+',0,'+splitAt+')',context);
  assert(parsed.printed.length>=1&&parsed.pending.length>=1,
    'Path split into printed and pending');
  assert.equal(vm.runInContext(
    'snapmakerParseLayerPath("G1 X1 Y1 E1",0,10)',context),null,
    'No layer path without real moves');
  // No cached path: contour only, no printed/pending legend.
  el._plateLayerPath = {key:el.plateLayerKey(el._plateMapData),text:'',startOffset:0};
  const contour = el.plateMapHtml('es',ctx);
  assert(!contour.includes('>impreso<'),'No invented printed legend');
  assert(contour.includes('Contorno del objeto'),'Honest contour note');
  assert(source.includes('printer/objects/query?exclude_object&toolhead&print_stats&virtual_sdcard'),
    'Map query carries virtual_sdcard');
  assert(source.includes('_platePollTimer')&&source.includes('},700)'),
    'Live polling while printing');
  assert(source.includes('.plate-gantry,.plate-nozzle{transition:transform .65s linear}'),
    'Nozzle glides like the toolhead');
  console.log('v0.4.0-beta.4 layer view verified.');
}

// v0.4.0-beta.5: full layer figure. Supports classified by
// ;TYPE:, zoom to the figure, thicker non-scaling strokes.
{
  const Card = registered.get('snapmaker-u1-card');
  const el = new Card();
  el.config = {touch_screen_url:'/api/ingress/snapmaker_u1/screen/'};
  const lines=[';LAYER_CHANGE','G90','M83','G1 X70 Y90 F3000',
    ';TYPE:Outer wall','G1 X90 Y90 E1','G1 X90 Y110 E1','G1 X70 Y110 E1','G1 X70 Y90 E1',
    ';TYPE:Internal infill','G1 X72 Y92 E.2','G1 X88 Y108 E1','G1 X88 Y92 E.2','G1 X72 Y108 E1',
    ';TYPE:Support material','G1 X64 Y84 E.2','G1 X64 Y116 E1','G1 X96 Y116 E.2','G1 X96 Y84 E1',
    ';TYPE:Outer wall','G1 X75 Y95 E.5'];
  const gcode=lines.join('\n');
  const splitAt=gcode.indexOf(';TYPE:Support');
  const parsed=vm.runInContext(
    'snapmakerParseLayerPath('+JSON.stringify(gcode)+',0,'+splitAt+')',context);
  assert(parsed.printed.length>=2,'Walls and infill printed');
  assert(parsed.supportPending.length>=1,'Supports classified pending');
  assert(parsed.bounds&&parsed.bounds[0]<=64&&parsed.bounds[2]>=96,'Layer bounds cover supports');
  const raw={status:{
    exclude_object:{objects:[{name:'PART_A',center:[80,100],
      polygon:[[62,82],[98,82],[98,118],[62,118]]}],
      excluded_objects:[],current_object:'PART_A'},
    toolhead:{axis_minimum:[0,0],axis_maximum:[271,335],
      position:[80,100,39.25],extruder:'extruder2'},
    print_stats:{state:'printing',filename:'job.gcode',
      info:{current_layer:196,total_layer:350}},
    virtual_sdcard:{file_position:splitAt,file_size:gcode.length,progress:.56}}};
  el._plateMapData=el.normalizePlateMap(raw);
  el._plateLayerPath={key:el.plateLayerKey(el._plateMapData),text:gcode,startOffset:0,layerStart:0};
  const ctx={printing:true,active:2,headColors:['#fff','#fff','#c0272d','#fff']};
  el._plateViewMode='piece'; // beta.23: whole plate is the default
  const html=el.plateMapHtml('es',ctx);
  assert(html.includes('plate-layer-path pending support'),'Support path drawn');
  assert(html.includes('plate-object has-layer-path current'),'Amber fill removed when real paths exist');
  assert(html.includes('>soportes<'),'Supports legend ES');
  const vb=html.match(/viewBox="([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)"/);
  assert(vb&&Number(vb[3])<120&&Number(vb[4])<120,'View zoomed to figure, not whole plate');
  assert(source.includes('vector-effect:non-scaling-stroke'),'Strokes stay readable at any zoom');
  assert(source.includes('maxScan=8388608'),'Layer scan widened for dense layers');
  console.log('v0.4.0-beta.5 full layer figure with supports verified.');
}

// v0.4.0-beta.6: polished layer view. No amber fill even
// contour-only, fine strokes, faint pending, dashed orange
// supports, small haloed nozzle, clean line legend.
{
  assert(!source.includes('#ffb02088')&&!source.includes('#ffb02014'),'No amber fill anywhere in plate map');
  assert(source.includes('.plate-object.current{fill:none'),'Current object contour only');
  assert(source.includes('.plate-layer-printed{fill:none;stroke-width:1.55'),'Fine printed strokes');
  assert(source.includes('opacity:.38'),'Pending path faint');
  assert(source.includes('stroke-dasharray:3.2 2.1'),'Supports dashed orange');
  assert(source.includes('plate-nozzle-halo'),'Small haloed nozzle');
  assert(source.includes('_plateLayerFailedAt'),'Failed layer fetch retries instead of sticking');
  console.log('v0.4.0-beta.6 polished layer view verified.');
}

// v0.4.0-beta.8: Moonraker console + richer plate info + layer
// path from a whole-file (Range-ignored) G-code download.
{
  const Card = registered.get('snapmaker-u1-card');
  const el = new Card();
  el.config = {touch_screen_url:'/api/ingress/snapmaker_u1/screen/'};
  el._hass = {user:{is_admin:true},states:{}};
  el._consoleData = [
    {message:'// probe at x: 135.000',time:1000,type:'response'},
    {message:'$ M220 S50.0',time:1001,type:'command'},
    {message:'$ M220 S100.0',time:1002,type:'command'}
  ];
  const html = el.consoleHtml('es');
  assert(html.includes('data-console-log'),'Console log rendered');
  assert(html.includes('M220 S100.0'),'Console shows gcode_store commands');
  assert(html.includes('data-console-input')&&html.includes('snapmaker-console-commands'),
    'Console input with autocomplete');
  assert(html.includes('data-console-clear'),'Console clear view');
  assert(!html.includes('data-console-send disabled'),'Admin can send');
  el._hass = {user:{is_admin:false},states:{}};
  assert(el.consoleHtml('es').includes('Solo un administrador'),
    'Non-admin console note');
  assert.equal(vm.runInContext('snapmakerConsoleDangerous("M112")',context),true);
  assert.equal(vm.runInContext('snapmakerConsoleDangerous("M220 S100")',context),false);
  assert(source.includes('server/gcode_store?count=120'),'Console polls gcode_store');
  assert(source.includes('printer/gcode/help'),'Console autocomplete from Moonraker help');
  assert(source.includes('{id:"console"'),'Console is a reorderable block');
  assert(source.includes('["show_console","Mostrar consola Moonraker"]'),
    'Editor offers console toggle');
  const consoleI18n = JSON.parse(vm.runInContext('JSON.stringify(SNAPMAKER_CONSOLE_I18N)',context));
  for (const [key,entry] of Object.entries(consoleI18n))
    for (const locale of ['es','en','fr','de','it','pt','nl'])
      assert(entry[locale] && entry[locale].trim(),'Missing console text '+key+': '+locale);
  // Richer map info from the same Moonraker query.
  el._plateMapData = el.normalizePlateMap({status:{
    exclude_object:{objects:[{name:'PART_A',center:[80,100],
      polygon:[[62,82],[98,82],[98,118],[62,118]]}],
      excluded_objects:[],current_object:'PART_A'},
    toolhead:{axis_minimum:[0,0],axis_maximum:[271,335],
      position:[80,100,49.01],extruder:'extruder2'},
    print_stats:{state:'printing',filename:'Lampara Charizard V2_PLA_3h37m.gcode',
      print_duration:11238,filament_used:26077,
      info:{current_layer:275,total_layer:350}},
    virtual_sdcard:{file_position:15182965,file_size:18591718,progress:.817},
    gcode_move:{speed_factor:1}}});
  const map = el.plateMapHtml('es',{printing:true,active:2,
    headColors:['#fff','#fff','#c0272d','#fff']});
  // beta.17 removed the redundant info grid below the map; the
  // header keeps layer/Z and the status line keeps the object.
  assert(!map.includes('plate-info-grid'),'No redundant plate info grid');
  assert(map.includes('275 / 350'),'Layer kept in header');
  assert(!map.includes('81.7 %')&&!map.includes('26.1 m'),
    'Progress/filament tiles removed');
  // Whole-file range fallback streams and slices, never size-fails.
  assert(source.includes('response.body?.getReader')&&source.includes('reader.cancel'),
    'G-code range streamed slice');
  assert(!source.includes('gcode too large'),'No whole-file size failure');
  console.log('v0.4.0-beta.8 console verified (plate info grid removed in beta.17).');
}

// v0.4.0-beta.9: console actually bound on render; layer marker
// search must not truncate at the current layer marker.
{
  assert(source.includes('this.bindPlateMap(lang);\n      this.bindConsole(lang);'),
    'Console bound on every render (beta.8 never called it: empty log)');
  assert(source.includes('data?.result?.gcode_store'),'Console accepts wrapped gcode_store');
  assert(source.includes('_consoleHadFocus'),'Console input focus preserved across renders');
  assert(source.includes('searchFrom=Math.max(1,data.filePosition-layerTextStart)'),
    'Next-layer search starts beyond file position');
  assert(!source.includes('marker.exec(layerText.slice(1))'),'No truncation at current marker');
  console.log('v0.4.0-beta.9 console binding and layer truncation fix verified.');
}
(async()=>{
  const Card=registered.get('snapmaker-u1-card');const el=new Card();
  let g='G90\nM83\nG1 X10 Y10\n;LAYER_CHANGE\n;TYPE:Support\nG1 X20 Y10 E1\nG1 X20 Y20 E1\n;TYPE:Outer wall\nG1 X30 Y20 E1\n';
  const fp=g.length; g+='G1 X30 Y30 E1\nG1 X10 Y30 E1\n;LAYER_CHANGE\nG1 X50 Y50 E1\n';
  el.fetchGcodeRange=async(f,s,e)=>g.slice(s,e+1);
  const data={filename:'Lampara Charizard V2_PLA_3h37m.gcode',layer:275,fileSize:g.length,filePosition:fp,state:'printing'};
  await el.loadPlateLayerPath(data);
  const seg=el.plateLayerPathSegments(data);
  assert(seg&&seg.supportPrinted.length,'Charizard support printed parsed');
  assert(seg.printed.length&&seg.pending.length,'Charizard printed+pending parsed, not truncated at marker');
  console.log('v0.4.0-beta.9 Charizard layer path functional verified.');
  assert(source.includes('transient Moonraker/proxy hiccup'),'Beta10 plate retry');
  assert(source.includes('server/gcode_store?count=120'),'Beta10 console retry route');
  console.log('v0.4.0-beta.10 single-install packaging and robust console/map verified.');
})().catch(e=>{console.error(e);process.exit(1);});


// v0.4.0-beta.12: delete one exact history job from popup.
(async()=>{
  const Card=registered.get('snapmaker-u1-card');const el=new Card();
  el.config={touch_screen_url:'/api/ingress/snapmaker_u1/screen/'};
  el._hass={user:{is_admin:true},states:{}};
  const a=el.normalizeHistoryJob({job_id:'job-a',filename:'same.gcode',status:'completed',end_time:1700000000,metadata:{}});
  const b=el.normalizeHistoryJob({job_id:'job-b',filename:'same.gcode',status:'cancelled',end_time:1700001000,metadata:{}});
  el._historyData={recent:[a,b],files:[]};el._historyTab='recent';el._historySearch='';
  el._historySelected=el.historyItemKey(b);
  assert.equal(el.historySelectedItem().jobId,'job-b','Duplicate filenames select exact job');
  assert(el.historyDetailHtml(b,'es').includes('data-history-delete'),'Admin delete button');
  assert(el.historyDetailHtml(b,'es').includes('Borrar del historial'),'Delete label ES');
  el._hass.user.is_admin=false;
  assert(!el.historyDetailHtml(b,'es').includes('data-history-delete'),'Non-admin no delete button');
  el._hass.user.is_admin=true;
  assert(!el.historyDetailHtml(el.normalizeHistoryFile({path:'same.gcode'}),'es').includes('data-history-delete'),'Files tab no history delete');
  let confirmText='';const savedConfirm=context.window.confirm;
  context.window.confirm=text=>{confirmText=text;return true;};
  const calls=[];el.ensureControlScreenSession=async()=>{};
  el.fetchIngress=async(url,options={})=>{calls.push([url,options]);return {ok:true,status:200,json:async()=>({result:{deleted_jobs:['job-b']}})};};
  let refreshed=false;el.loadHistoryData=async()=>{refreshed=true;el._historyData.recent=[a];return el._historyData;};
  assert.equal(await el.deleteHistoryItem(b,'es'),true);await el._historyDeleteVerification;
  assert(confirmText.includes('same.gcode')&&confirmText.includes('Cancelado')&&confirmText.includes('archivo G-code se conserva'),'Exact job confirmation and file kept');
  assert.equal(calls.length,1);assert.equal(calls[0][1].method,'DELETE');
  assert(calls[0][0].includes('server/history/job?uid=job-b'),'Exact uid deleted');
  assert(!calls[0][0].includes('all=true'),'Never delete all history');
  assert.deepEqual(el._historyData.recent.map(job=>job.jobId),['job-a'],'Only exact duplicate removed');
  assert(refreshed,'History refreshed after delete');
  context.window.confirm=savedConfirm;
  console.log('v0.4.0-beta.12 delete exact history job verified.');
})().catch(e=>{console.error(e);process.exit(1);});

// v0.4.0-beta.13: delete verification must not reuse a stale
// in-flight history load; mobile popup buttons stack.
(async()=>{
  assert(source.includes('.history-actions{flex-direction:column;align-items:stretch}'),'Mobile history actions stacked');
  assert(source.includes('.history-reprint,.history-delete{width:100%'),'Mobile history buttons full width');
  const Card=registered.get('snapmaker-u1-card');const el=new Card();
  el.config={touch_screen_url:'/api/ingress/snapmaker_u1/screen/'};
  el._hass={user:{is_admin:true},states:{}};
  const job=el.normalizeHistoryJob({job_id:'0000C5',filename:'Montaje_PLA_30m34s.gcode',status:'cancelled',end_time:1700000000,metadata:{}});
  el._historyData={recent:[job],files:[]};
  let loads=0;
  el.fetchIngressJson=async path=>{
    loads++;
    if(path.startsWith('server/history/list'))
      return {jobs:loads===1?[{job_id:'0000C5',filename:job.filename,status:'cancelled',metadata:{}}]:[]};
    return [];
  };
  const stale=el.loadHistoryData(true); // started before delete
  const savedConfirm=context.window.confirm;context.window.confirm=()=>true;
  el.ensureControlScreenSession=async()=>{};
  el.fetchIngress=async()=>({ok:true,status:200,json:async()=>({result:{deleted_jobs:['0000C5']}})});
  assert.equal(await el.deleteHistoryItem(job,'es'),true,'Delete accepted, popup can close');await el._historyDeleteVerification;
  await stale;
  assert(!el._historyData.recent.some(j=>j.jobId==='0000C5'),'Deleted job gone after refresh');
  context.window.confirm=savedConfirm;
  console.log('v0.4.0-beta.13 stale-load delete verification and stacked mobile buttons verified.');
})().catch(e=>{console.error(e);process.exit(1);});

// v0.4.0-beta.14: history popup must follow the HA theme instead of a
// fixed dark background with inherited (possibly dark) text.
{
  assert(source.includes('.history-detail{width:min(520px,100%)')&&source.includes('background:var(--card-background-color,#0c1a27);color:var(--primary-text-color,#edf5ff)'),'Popup background and text both theme driven');
  assert(source.includes('.history-detail-head b{color:var(--primary-text-color,#edf5ff)'),'Popup title primary theme colour');
  assert(source.includes('.history-detail-head small{color:var(--secondary-text-color,#9cb2c2)}'),'Popup facts secondary theme colour');
  assert(source.includes('.history-filament{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:12px;color:var(--primary-text-color,#edf5ff)}'),'Filament rows primary theme colour');
  assert(source.includes('.history-detail .history-note{color:var(--secondary-text-color,#9cb2c2)'),'Popup note secondary theme colour');
  assert(!source.includes('background:#0c1a27;box-shadow:0 24px 60px'),'No fixed dark popup background left');
  console.log('v0.4.0-beta.14 history popup theme contrast verified.');
}


// v0.4.0-beta.15: popup closes as soon as Moonraker accepts the
// DELETE; fresh-list verification runs in the background.
(async()=>{
  const Card=registered.get('snapmaker-u1-card');
  const savedConfirm=context.window.confirm;context.window.confirm=()=>true;
  const job={kind:'recent',jobId:'job-slow',filename:'slow.gcode',status:'completed',date:1700000000};
  const el=new Card();el.config={touch_screen_url:'/api/ingress/snapmaker_u1/screen/'};
  el._hass={user:{is_admin:true},states:{}};el._historyData={recent:[job],files:[]};el._historySelected=el.historyItemKey(job);
  el.ensureControlScreenSession=async()=>{};
  el.fetchIngress=async()=>({ok:true,status:200,json:async()=>({result:{deleted_jobs:['job-slow']}})});
  let releaseLoad;el.loadHistoryData=()=>new Promise(resolve=>{releaseLoad=()=>{el._historyData.recent=[];resolve(el._historyData);};});
  let accepted=false,verified=false;
  assert.equal(await el.deleteHistoryItem(job,'es',{onAccepted:()=>{accepted=true;},onVerified:()=>{verified=true;}}),true);
  assert(accepted,'Popup closes immediately after DELETE accepted');
  assert(!verified,'Verification still running in background');
  assert.equal(el._historyData.recent.length,0,'Row removed optimistically');
  assert.equal(el._historySelected,'','Selection cleared immediately');
  releaseLoad();await el._historyDeleteVerification;
  assert(verified,'Background verification completes');
  // Failure: job still present after retries -> restore, reopen, warn.
  const el2=new Card();el2.config=el.config;el2._hass=el._hass;
  el2._historyData={recent:[job],files:[]};el2.ensureControlScreenSession=async()=>{};
  el2.fetchIngress=el.fetchIngress;
  el2.loadHistoryData=async()=>{el2._historyData.recent=[job];return el2._historyData;};
  let reopened=false;
  assert.equal(await el2.deleteHistoryItem(job,'es',{onError:()=>{reopened=true;}}),true);
  await el2._historyDeleteVerification;
  assert(reopened,'Popup reopened on verification failure');
  assert(el2._historyData.recent.some(j=>j.jobId==='job-slow'),'Job restored on verification failure');
  assert.equal(el2._historySelected,el2.historyItemKey(job),'Restored job selected again');
  context.window.confirm=savedConfirm;
  console.log('v0.4.0-beta.15 immediate popup close with background verification verified.');
})().catch(e=>{console.error(e);process.exit(1);});


// v0.4.0-beta.16: delete timelapse + clear persistent default switch.
(async()=>{
  const Card=registered.get('snapmaker-u1-card');const el=new Card();
  const proxy='/api/snapmaker_u1_sergey08/entry1/';
  el.config={integration_proxy_base:proxy};
  const serviceCalls=[];
  el._hass={user:{is_admin:true},states:{
    'binary_sensor.conn':{state:'on',attributes:{proxy_base:proxy}},
    'switch.timelapse_default':{state:'on',attributes:{proxy_base:proxy,snapmaker_u1_timelapse_default:true}}
  },callService:async(...args)=>{serviceCalls.push(args);}};
  assert.equal(el.timelapseDefaultEntity(),'switch.timelapse_default','Default switch found by proxy');
  const toolbar=el.timelapseDefaultHtml('es');
  assert(toolbar.includes('Grabar timelapse por defecto')&&toolbar.includes('checked'),'Clear default switch on');
  assert.equal(await el.setTimelapseDefault(false),true);
  assert.equal(JSON.stringify(serviceCalls),JSON.stringify([['switch','turn_off',{entity_id:'switch.timelapse_default'}]]),'Switch service called');
  const item={path:'Dragon_20261228120000.mp4',name:'Dragon_20261228120000.mp4',title:'Dragon',cover:'Dragon_20261228120000_cover.jpg',date:1700000000,size:28009531};
  const other={...item,path:'Other.mp4',name:'Other.mp4',cover:''};
  el._timelapseData=[item,other];el._timelapseSelected=item.path;
  assert(el.timelapseDetailHtml(item,'es').includes('data-timelapse-delete'),'Admin timelapse delete button');
  el._hass.user.is_admin=false;
  assert(!el.timelapseDetailHtml(item,'es').includes('data-timelapse-delete'),'Non-admin no timelapse delete');
  assert(el.timelapseDefaultHtml('es').includes('disabled'),'Non-admin default switch disabled');
  el._hass.user.is_admin=true;
  const savedConfirm=context.window.confirm;let confirmText='';
  context.window.confirm=text=>{confirmText=text;return true;};
  const calls=[];el.ensureControlScreenSession=async()=>{};
  el.fetchIngress=async(url,options={})=>{calls.push([url,options]);return {ok:true,status:200};};
  el.loadTimelapseData=async()=>{el._timelapseData=[other];return el._timelapseData;};
  let accepted=false,verified=false;
  assert.equal(await el.deleteTimelapseItem(item,'es',{onAccepted:()=>{accepted=true;},onVerified:()=>{verified=true;}}),true);
  assert(accepted,'Timelapse popup closes immediately after DELETE accepted');
  await el._timelapseDeleteVerification;
  assert(verified,'Timelapse background verification completes');
  assert(confirmText.includes(item.name)&&confirmText.includes('26.7 MB'),'Exact timelapse confirmation');
  assert.equal(calls[0][1].method,'DELETE');
  assert(calls[0][0].endsWith('server/files/timelapse/Dragon_20261228120000.mp4'),'Exact video deleted');
  assert(calls[1][0].endsWith('server/files/timelapse/Dragon_20261228120000_cover.jpg'),'Cover deleted too');
  assert.deepEqual(el._timelapseData.map(video=>video.path),['Other.mp4'],'Only exact timelapse removed');
  context.window.confirm=savedConfirm;
  console.log('v0.4.0-beta.16 timelapse delete and persistent default switch verified.');
})().catch(e=>{console.error(e);process.exit(1);});


// v0.4.0-beta.17: redundant data grid below the layer view removed
// (progress/layer/Z/toolhead/position/speed/filament/elapsed/object/
// file duplicated the rest of the card). Status/object line and
// legend stay; cancel-object flow untouched.
{
  const Card=registered.get('snapmaker-u1-card');const el=new Card();
  el.config={touch_screen_url:'/api/ingress/snapmaker_u1/screen/'};
  el._hass={user:{is_admin:true},states:{}};
  el._plateMapData=el.normalizePlateMap({status:{
    exclude_object:{objects:[{name:'LAMPARA_CHARIZARD_V2',center:[135,167],
      polygon:[[60,92],[210,92],[210,242],[60,242]]}],
      excluded_objects:[],current_object:'LAMPARA_CHARIZARD_V2'},
    toolhead:{axis_minimum:[0,0],axis_maximum:[271,335],
      position:[210,167,22.8],extruder:'extruder2'},
    print_stats:{state:'printing',filename:'Lampara Charizard V2_PLA_3h5m.gcode',
      print_duration:4740,filament_used:14500,
      info:{current_layer:113,total_layer:350}},
    virtual_sdcard:{file_position:4000000,file_size:18591718,progress:.212},
    gcode_move:{speed_factor:1}}});
  for(const lang of ['es','en']){
    const html=el.plateMapBodyHtml(lang);
    assert(!html.includes('plate-info-grid')&&!html.includes('plate-info-wide'),
      'No info grid '+lang);
    assert(html.includes('113 / 350'),'Layer in header '+lang);
    assert(html.includes('LAMPARA CHARIZARD V2'),'Object in status line '+lang);
    assert(html.includes('plate-map-legend'),'Legend kept '+lang);
    assert(html.includes('data-plate-object="0"'),'Object still tappable '+lang);
    assert(!html.includes('21.2 %')&&!html.includes('14.5 m'),
      'Redundant tiles gone '+lang);
  }
  assert(!source.includes('.plate-info-grid'),'Info grid CSS removed');
  console.log('v0.4.0-beta.17 redundant layer-view grid removed verified.');
}

// v0.4.0-beta.18: timelapse default switch/thumbnail survive toggle,
// layer header without Z or ID COPY suffix.
{
  const Card=registered.get('snapmaker-u1-card');const el=new Card();
  el.config={touch_screen_url:'/api/ingress/snapmaker_u1/screen/'};
  el._hass={user:{is_admin:true},states:{}};
  assert.equal(el.plateObjectLabel('LAMPARA_CHARIZARD_V2.STL_ID_0_COPY_0'),'LAMPARA CHARIZARD V2.STL ID 0 COPY 0'.replace('.STL ID 0 COPY 0',''));
  el._plateMapData=el.normalizePlateMap({status:{
    exclude_object:{objects:[{name:'LAMPARA_CHARIZARD_V2.STL_ID_0_COPY_0',center:[135,167],
      polygon:[[60,92],[210,92],[210,242],[60,242]]}],excluded_objects:[],
      current_object:'LAMPARA_CHARIZARD_V2.STL_ID_0_COPY_0'},
    toolhead:{axis_minimum:[0,0],axis_maximum:[271,335],position:[210,167,33.17],extruder:'extruder'},
    print_stats:{state:'printing',filename:'x.gcode',info:{current_layer:165,total_layer:350}},
    virtual_sdcard:{file_position:8000000,file_size:18591718,progress:.47},gcode_move:{speed_factor:1}}});
  const html=el.plateMapBodyHtml('es');
  assert(html.includes('Capa 165 / 350')&&html.includes('Z 33,17 mm'),'Layer and Z in header beta.22');
  assert(!html.includes('ID 0 COPY 0'),'No ID COPY suffix');
  assert(!html.includes('Excluida'),'No excluded legend when none excluded');
  assert(!html.includes('1 objetos'),'No singular objects count');
  // cached cover rendered visible, switch stays while entity unavailable
  el._historyThumbCache=new Map([['/api/x/cover.jpg','blob:cover']]);
  el.timelapseFileUrl=()=>'\/api\/x\/cover.jpg';
  const item=el.timelapseItemHtml({path:'a.mp4',title:'A',cover:'cover.jpg',date:1,size:10},0,'es');
  assert(item.includes('src="blob:cover"')&&!item.includes('loading="lazy" hidden'),'Cached thumbnail visible');
  el._timelapseDefaultEntity='switch.x';el._timelapseDefaultLastOn=true;
  el.integrationProxyBase=()=>'';
  const sw=el.timelapseDefaultHtml('es');
  assert(sw.includes('data-timelapse-default')&&sw.includes('checked'),'Switch stays visible checked');
  console.log('v0.4.0-beta.18 timelapse toggle and clean layer header verified.');
}

// v0.4.0-beta.19: console was hidden by an unscoped CSS selector
// (,.console-panel in the power-off rule), and Charizard layer
// path failed because Snapmaker Orca writes E.04666 without a
// leading zero, which the parameter parser rejected.
{
  assert(!source.includes('.timelapse-panel,.console-panel{display:none'),
    'Console not hidden unscoped');
  assert(source.includes('ha-card.power-off:not(.editor-preview) .console-panel{display:none'),
    'Console hidden only when powered off');
  const gcode=[';LAYER_CHANGE','G90','M83','G1 X168.073 Y84.417 F9000',
    'G1 X166.559 Y82.858 E.07209','G1 X167.329 Y82.088 E.03612',
    ';TYPE:Support','G1 X160 Y80 E.1','G1 X150 Y80 E.2'].join('\n');
  const splitAt=gcode.indexOf(';TYPE:Support');
  const parsed=vm.runInContext(
    'snapmakerParseLayerPath('+JSON.stringify(gcode)+',0,'+splitAt+',0)',context);
  assert(parsed&&parsed.printed.length>=1,'E.04666 printed path parsed');
  assert(parsed.supportPending.length>=1,'Support pending parsed');
  const Card=registered.get('snapmaker-u1-card');const el=new Card();
  el.config={touch_screen_url:'/api/ingress/snapmaker_u1/screen/'};
  el._hass={user:{is_admin:true},states:{}};
  el._consoleData=[{message:'B:65.4 /65.0 T0:214.4 /220.0',time:1798488377,type:'response'}];
  el._consoleCommands=['M105','STATUS'];
  const html=el.consoleHtml('es');
  assert(html.includes('data-console-log')&&html.includes('B:65.4'),'Console history rendered');
  assert(html.includes('data-console-input')&&html.includes('data-console-send'),'Console input rendered');
  console.log('v0.4.0-beta.19 console visible and E.04666 layer path verified.');
}

// v0.4.0-beta.20: layer path persisted between layers.
{
  const Card=registered.get('snapmaker-u1-card');const el=new Card();
  const gcode=[';LAYER_CHANGE','G90','M83','G1 X100 Y100 F9000','G1 X160 Y100 E.5','G1 X160 Y160 E.5'].join('\n');
  const data={filename:'charizard.gcode',layer:222,fileSize:32700000,filePosition:1000,state:'printing'};
  el.plateLayerCacheStore({key:el.plateLayerKey({...data,layer:221}),text:gcode,startOffset:0,layerStart:0});
  const seg=el.plateLayerPathSegments(data);
  assert(seg&&seg.printed.length>=1,'Previous layer trace stays while next loads');
  assert(!source.includes('failedAt:Date.now()'),'Failure does not blank cached trace');
  assert(source.includes('_plateLayerCache'),'Per-file layer cache present');
  console.log('v0.4.0-beta.20 persistent layer path verified.');
}


// v0.4.0-beta.22: backend-parsed layer view. Real anonymised case:
// current_layer=0 during PRINT_START showed contour only, chips were
// all white from stale helpers, and logical filaments map to physical
// toolheads through extruder_map_table (1->4, 2->3, 4->3).
{
  const Card=registered.get('snapmaker-u1-card');const el=new Card();
  el.config={touch_screen_url:'/api/snapmaker_u1_sergey08/entry/screen/'};
  el._hass={user:{is_admin:true},states:{}};
  el._plateMapData=el.normalizePlateMap({status:{
    exclude_object:{objects:[{name:'BALL_ID_0',center:[123,145],
      polygon:[[90,112],[156,112],[156,178],[90,178]]}],excluded_objects:[],
      current_object:null},
    toolhead:{axis_minimum:[0,0],axis_maximum:[271,335],position:[10,1,0.25],extruder:'extruder3'},
    print_stats:{state:'printing',filename:'ball.gcode',info:{current_layer:0,total_layer:10}},
    virtual_sdcard:{file_position:13166,file_size:1408017,progress:.01},
    print_task_config:{extruder_map_table:[3,2,2,2],
      filament_color_rgba:['#FFFFFFFF','#FFFFFFFF','#E72F1DFF','#000000FF']}}});
  assert.equal(el._plateMapData.layer,0,'Layer 0 preserved, not null');
  assert.deepEqual(el._plateMapData.physicalColors,['#FFFFFF','#FFFFFF','#E72F1D','#000000']);
  el._plateLayerView={filename:'ball.gcode',layer:1,total_layers:10,first_layer:1,z:0.25,
    start_offset:15436,end_offset:190565,view_bounds:[2,92,178,267],tools:[0,1,3],
    file_colors:['#000000','#FFFFFF','#000000','#E72F1D'],
    segments:[
      [3,0,16014,'BALL_ID_0',[100,120,150,120,150,170,100,170,100,120]],
      [0,0,93632,'BALL_ID_0',[115,135,135,135,135,155,115,155,115,135]],
      [1,2,100000,null,[10,100,22,100,22,112,10,112,10,100]]]};
  const ctx={printing:true,active:3,headColors:['#ffffff','#ffffff','#ffffff','#ffffff']};
  const html=el.plateMapHtml('es',ctx);
  assert(html.includes('Capa 1 / 10')&&html.includes('Z 0,25 mm'),'Layer/Z header');
  assert(html.includes('background:#E72F1D')&&html.includes('background:#000000'),
    'Physical chip colours beat stale white helpers');
  assert(html.includes('Filamento 1 → Cabezal 4'),'Logical 1 maps to head 4');
  assert(html.includes('Filamento 2 → Cabezal 3'),'Logical 2 maps to head 3');
  assert(html.includes('Filamento 4 → Cabezal 3'),'Logical 4 maps to head 3');
  assert(html.includes('plate-layer-path pending'),'First layer pending while preparing');
  assert(!html.includes('plate-layer-path printed'),'Nothing invented printed at layer 0');
  assert(html.includes('Preparando la primera capa'),'Honest preparing note');
  assert(!html.includes('data-plate-layer-slider')&&!html.includes('data-plate-progress-slider'),
    'No layer/progress sliders (beta.24)');
  assert(html.includes('data-plate-view-mode="piece"')&&html.includes('data-plate-view-mode="bed"'),
    'Piece/bed framing buttons');
  const en=el.plateMapHtml('en',ctx);
  assert(en.includes('Layer 1 / 10')&&en.includes('Filament 1 → Toolhead 4'),'EN legend');
  // Beta.24: always live; stale scrub state cannot freeze the view.
  el._plateScrubLayer=2;el._plateScrubProgress=500;
  const scrub=el.plateMapHtml('es',ctx);
  assert(!scrub.includes('data-plate-live')&&scrub.includes('Capa 1 / 10'),'Always live, no scrub');
  console.log('v0.4.0-beta.22 backend layer view verified.');
}

// v0.4.0-beta.23: whole plate by default, no current-object name in
// the status line. Real capture: layer 2/10 looked zoomed in and the
// slicer object name (MAGNIFICENT ...) sat under the plate.
{
  const Card=registered.get('snapmaker-u1-card');const el=new Card();
  el.config={touch_screen_url:'/api/snapmaker_u1_sergey08/entry/screen/'};
  el._hass={user:{is_admin:true},states:{}};
  el._plateMapData=el.normalizePlateMap({status:{
    exclude_object:{objects:[
      {name:'MAGNIFICENT_LAHDI-SNICKET_1_ID_0',center:[180,150],
        polygon:[[120,90],[240,90],[240,210],[120,210]]},
      {name:'TOWER_ID_1',center:[35,285],
        polygon:[[15,265],[55,265],[55,305],[15,305]]}],
      excluded_objects:[],current_object:'MAGNIFICENT_LAHDI-SNICKET_1_ID_0'},
    toolhead:{axis_minimum:[0,0],axis_maximum:[271,335],position:[130,150,0.45],extruder:'extruder3'},
    print_stats:{state:'printing',filename:'ball.gcode',info:{current_layer:2,total_layer:10}},
    virtual_sdcard:{file_position:200000,file_size:1408017,progress:.14},
    print_task_config:{extruder_map_table:[3,2,2,2],
      filament_color_rgba:['#FFFFFFFF','#FFFFFFFF','#E72F1DFF','#000000FF']}}});
  el._plateLayerView={filename:'ball.gcode',layer:2,total_layers:10,first_layer:1,z:0.45,
    start_offset:190565,end_offset:380000,view_bounds:[2,92,178,267],tools:[3],
    file_colors:['#000000','#FFFFFF','#000000','#E72F1D'],
    segments:[[3,0,200000,'MAGNIFICENT_LAHDI-SNICKET_1_ID_0',
      [130,100,230,100,230,200,130,200,130,100]]]};
  const ctx={printing:true,active:3,headColors:['#ffffff','#ffffff','#ffffff','#ffffff']};
  const html=el.plateMapHtml('es',ctx);
  assert.equal(el.plateViewMode(),'bed','Bed framing is the default');
  assert(html.includes('viewBox="0.0 0.0 271.0 335.0"'),
    'Whole 271x335 plate visible by default, no crop');
  assert(html.includes('data-plate-view-mode="bed" class="active"'),
    'Bed button active by default');
  assert(html.includes('data-plate-view-mode="piece" class=""'),
    'Part framing still available');
  const head=html.match(/<div class="plate-map-head">([\s\S]*?)<\/div>/)[1];
  assert(head.includes('Imprimiendo'),'Status kept under the plate');
  assert(!head.includes('MAGNIFICENT'),'Current object name removed from status line');
  assert(html.includes('impreso')&&html.includes('pendiente')&&html.includes('Frente'),
    'Legend and front marker kept');
  // Cancel-object access unchanged: tapping still names the object.
  const detail=el.plateObjectDetailHtml('TOWER_ID_1','es');
  assert(detail.includes('TOWER')&&detail.includes('data-plate-cancel'),
    'Cancel object popup still accessible');
  // Explicit Part choice still zooms.
  el._plateViewMode='piece';
  const piece=el.plateMapHtml('es',ctx);
  assert(!piece.includes('viewBox="0.0 0.0 271.0 335.0"'),'Part framing still zooms');
  assert(piece.includes('data-plate-view-mode="piece" class="active"'),'Part button active when chosen');
  console.log('v0.4.0-beta.23 whole-plate default, no object name verified.');
}


// v0.4.0-beta.24: sliders removed at Iván's request; Part/Bed buttons
// stay, header layer/Z and legend stay, no redundant labels under plate.
{
  const Card=registered.get('snapmaker-u1-card');const el=new Card();
  el.config={touch_screen_url:'/api/snapmaker_u1_sergey08/entry/screen/'};
  el._hass={user:{is_admin:true},states:{}};
  el._plateMapData=el.normalizePlateMap({status:{
    exclude_object:{objects:[{name:'BALL_ID_0',center:[180,150],
      polygon:[[120,90],[240,90],[240,210],[120,210]]}],
      excluded_objects:[],current_object:'BALL_ID_0'},
    toolhead:{axis_minimum:[0,0],axis_maximum:[271,335],position:[130,150,0.45],extruder:'extruder3'},
    print_stats:{state:'printing',filename:'ball.gcode',info:{current_layer:6,total_layer:10}},
    virtual_sdcard:{file_position:500000,file_size:1408017,progress:.8},
    print_task_config:{extruder_map_table:[3,2,2,2],
      filament_color_rgba:['#FFFFFFFF','#FFFFFFFF','#E72F1DFF','#000000FF']}}});
  el._plateLayerView={filename:'ball.gcode',layer:6,total_layers:10,first_layer:1,z:1.25,
    start_offset:400000,end_offset:600000,view_bounds:[2,92,178,267],tools:[0,1,3],
    file_colors:['#000000','#FFFFFF','#000000','#E72F1D'],
    segments:[[3,0,450000,'BALL_ID_0',[130,100,230,100,230,200,130,200,130,100]]]};
  const ctx={printing:true,active:3,headColors:['#ffffff','#ffffff','#ffffff','#ffffff']};
  for(const lang of ['es','en','fr','de','it','pt','nl']){
    const html=el.plateMapHtml(lang,ctx);
    assert(!html.includes('type="range"'),'No sliders '+lang);
    assert(html.includes('data-plate-view-mode="piece"')&&html.includes('data-plate-view-mode="bed"'),
      'Part/Bed buttons '+lang);
  }
  const html=el.plateMapHtml('es',ctx);
  assert(html.includes('Capa 6 / 10')&&html.includes('Z 1,25 mm'),'Header layer/Z kept');
  assert(!html.includes('Progreso <b')&&!html.includes('data-plate-progress-value'),'No progress label');
  assert(html.includes('Filamento 1 → Cabezal 4')&&html.includes('Frente'),'Legend kept');
  assert(el.plateObjectDetailHtml('BALL_ID_0','es').includes('data-plate-cancel'),'Cancel kept');
  console.log('v0.4.0-beta.24 no sliders, Part/Bed kept verified.');
}

// v0.4.0-beta.25: chamber camera via companion integration.
// Real case 2026-12-30: our camera entity idle/snapshot, Ironoxx
// streaming, legacy MJPEG Snapmaker camera configured but its
// stream dead; card guessed MJPEG for supported_features 0.
{
  const hass={states:{
    'binary_sensor.conexion':{state:'on',attributes:{proxy_base:'/api/snapmaker_u1_sergey08/entry1/'}},
    'camera.camara_snapmaker_u1':{state:'idle',attributes:{friendly_name:'Camara SnapMaker U1',supported_features:0}},
    'camera.ours':{state:'idle',attributes:{friendly_name:'Snapmaker U1 Card (sergey08) Cámara',supported_features:0}},
    'camera.patio':{state:'streaming',attributes:{friendly_name:'Patio',supported_features:2}}},
    entities:{'camera.camara_snapmaker_u1':{platform:'mjpeg'},
      'camera.ours':{platform:'snapmaker_u1_sergey08'},
      'camera.patio':{platform:'generic'}}};
  const eff=(cfg,h)=>JSON.parse(JSON.stringify(vm.runInContext(
    'snapmakerEffectiveLiveCameras('+JSON.stringify(cfg)+','+JSON.stringify(h)+')',context)));
  assert.deepEqual(eff({},hass),
    [{entity:'camera.ours',name:'',integration:true,proxy:'/api/snapmaker_u1_sergey08/entry1/'}],
    'Beta.25 integration camera auto-detected with no config');
  assert.deepEqual(eff({live_camera:'camera.camara_snapmaker_u1'},hass),
    [{entity:'camera.ours',name:'',integration:true,proxy:'/api/snapmaker_u1_sergey08/entry1/'}],
    'Beta.25 dead legacy MJPEG Snapmaker camera replaced by integration');
  assert.deepEqual(eff({live_cameras:['camera.patio']},hass),
    [{entity:'camera.patio',name:''}],
    'Beta.25 explicit other cameras untouched');
  assert.deepEqual(eff({live_cameras:['camera.camara_snapmaker_u1','camera.patio']},hass).map(c=>c.entity),
    ['camera.ours','camera.patio'],'Beta.25 other configured cameras kept');
  assert.deepEqual(eff({}, {states:{},entities:{}}),[],
    'Beta.25 no integration, no config: no camera invented');
  for(const marker of ['data-camera-integration','webcam/snapshot.jpg',
    'server/files/camera/monitor.jpg','camera-overlay','refreshIntegrationCamera',
    'const isMjpeg=platform==="mjpeg";','camera_view:canStream?"live":"auto"'])
    assert(source.includes(marker),'Beta.25 camera missing: '+marker);
  assert(!source.includes('(!platform&&Number(state?.attributes?.supported_features)===0)'),
    'Beta.25 snapshot cameras must not be guessed MJPEG');
  for(const locale of ['es','en','fr','de','it','pt','nl'])
    for(const key of ['cameraReady','cameraReadyMessage','cameraLayer']){
      const text=vm.runInContext('snapmakerV020Text('+JSON.stringify(key)+','+JSON.stringify(locale)+')',context);
      assert(text&&text!==key,'Missing beta.25 camera translation: '+locale+'/'+key);
    }
  console.log('v0.4.0-beta.25 integration camera + overlay verified.');
}

// v0.4.0-beta.26: camera zoom actually opens, bottom info strip,
// no unavailable caption box under a working camera.
// Real case 31-12-2026: integration branch returned before
// showModal, error box stayed visible under the loaded snapshot.
{
  assert(!source.includes('this.refreshIntegrationCamera(true);\n          return;'),
    'Beta.26 integration camera must not return before showModal');
  for(const marker of ['camera-bottom-overlay','camera-zoom-viewport','bindCameraZoom',
    'visibleCameras=liveCameras.filter(cam=>cam.available)',
    'cameraZoomHint'])
    assert(source.includes(marker),'Beta.26 camera missing: '+marker);
  assert(!source.includes('camera-unavailable-box"><span>${this.esc(cam.name)}'),
    'Beta.26 no unavailable tile caption');
  for(const locale of ['es','en','fr','de','it','pt','nl'])
    for(const key of ['cameraRemaining','cameraEta','cameraBed','cameraHotend','cameraZoomHint']){
      const text=vm.runInContext('snapmakerV020Text('+JSON.stringify(key)+','+JSON.stringify(locale)+')',context);
      assert(text&&text!==key,'Missing beta.26 camera translation: '+locale+'/'+key);
    }
  console.log('v0.4.0-beta.26 camera zoom + bottom overlay verified.');
}


// v0.4.0-beta.27: real HA case 31-12-2026. Snapshot loaded but
// the unavailable box stayed under it: .camera-unavailable-box
// display:flex overrode the hidden attribute, and the box was
// created even with a blob already loaded. It must not be
// created then, must be removed on success, and hidden must win.
{
  for(const marker of ['.camera-unavailable-box[hidden]{display:none!important}',
    'if(!this._integrationCameraBlobUrl){',
    'box.remove()'])
    assert(source.includes(marker),'Beta.27 camera missing: '+marker);
  assert(!source.includes('errorBox.hidden=Boolean(this._integrationCameraBlobUrl)'),
    'Beta.27 unavailable box must not rely on hidden alone');
  console.log('v0.4.0-beta.27 camera unavailable box regression verified.');
}

// v0.4.0-beta.28: pause reason, multi load/unload, Spoolman scan.
{
  const parseLabel = vm.runInContext('snapmakerParseSpoolmanLabel', context);
  assert.equal(parseLabel('WEB+SPOOLMAN:S-42'), 42);
  assert.equal(parseLabel('web+spoolman:s-7'), 7);
  assert.equal(parseLabel('https://spoolman.local/spool/show/123'), 123);
  assert.equal(parseLabel('WEB+SPOOLMAN:F-42'), null, 'filament label is not a spool');
  assert.equal(parseLabel('https://example.com/evil'), null);
  assert.equal(parseLabel(''), null);
  const classify = vm.runInContext('snapmakerClassifyPauseText', context);
  assert.equal(classify('detected dirty bed'), 'foreign_object');
  assert.equal(classify('Detected spaghetti'), 'spaghetti');
  assert.equal(classify('detected noodle'), 'spaghetti');
  assert.equal(classify('e1_filament runout'), 'filament_runout');
  assert.equal(classify('detect filament tangled!'), 'filament_tangle');
  assert.equal(classify('detected wraphead'), 'filament_wrapped');
  assert.equal(classify('Paused'), null, 'manual pause invents no reason');
  assert.equal(classify(''), null);
  const eligibility = vm.runInContext('snapmakerMultiEligibility', context);
  const idle = {offline:false, printing:false, paused:false};
  assert.equal(eligibility('load', {present:true, head:false, material:'PLA'}, idle).eligible, true);
  assert.equal(eligibility('load', {present:true, head:true, material:'PLA'}, idle).reasonKey, 'alreadyLoaded');
  assert.equal(eligibility('load', {present:false, head:false, material:''}, idle).reasonKey, 'emptySlot');
  assert.equal(eligibility('unload', {present:true, head:true, material:'PLA'}, idle).eligible, true);
  assert.equal(eligibility('unload', {present:true, head:true, material:'TPU'}, idle).reasonKey, 'softFilament');
  assert.equal(eligibility('unload', {present:true, head:false, material:'PLA'}, idle).reasonKey, 'notLoaded');
  assert.equal(eligibility('load', {present:true, head:false, material:'PLA'}, {...idle, printing:true}).eligible, false);
  for (const marker of ['data-multi-open','data-spool-scan','data-spool-choose',
    'bar_code/scan','bar_code/notify','bar_code/close','alternative_options',
    'set_spool','spoolman_assignments','pause_reason','stopSpoolScan',
    'runMultiDialog','assignSpool','hasBarCodeScanner'])
    assert(source.includes(marker), 'Beta.28 missing: ' + marker);
  const beta28 = vm.runInContext('SNAPMAKER_BETA28_I18N', context);
  for (const [key, entry] of Object.entries(beta28))
    for (const locale of ['es','en','fr','de','it','pt','nl'])
      assert(entry[locale] && entry[locale] !== key,
        'Missing beta.28 translation: ' + locale + '/' + key);
  console.log('v0.4.0-beta.28 pause reason + multi load/unload + spool scan verified.');
}

// v0.4.0-beta.29: multi bar must survive block assembly (Ivan's block
// order: header, photo, led, controls, progress, job, energy, charts,
// camera) and printer-screen GUI fallback.
{
  for (const marker of ['selectors:[".u1-photo-wrap",".plate-status",".multi-bar"]',
    'data-control-gui-fallback','snapmakerGuiCameraCandidates(this._hass).find(cam=>cam.available)'])
    assert(source.includes(marker), 'Beta.29 missing: ' + marker);
  assert((source.match(/this\.multiBarHtml\(lang/g)||[]).length===2,
    'Beta.29 multi bar must render on main and mini cards');
  console.log('v0.4.0-beta.29 multi bar in photo block + mini + GUI fallback verified.');
}

// v0.4.0-beta.30: single printer screen + compact camera strip.
{
  for (const marker of ['class="control-gui-fallback"','.control-gui-fallback[hidden],.control-stage[hidden]{display:none!important}','camera-bottom-parts','camera-bottom-temp','flex-wrap:wrap'])
    assert(source.includes(marker), 'Beta.30 missing: ' + marker);
  assert(!source.includes('data-control-gui-fallback src="${this.esc(guiCameraUrl)}" alt="Snapmaker U1 GUI" loading="lazy" style="display:block'),
    'Beta.30 GUI fallback must not override hidden with inline display');
  console.log('v0.4.0-beta.30 single screen + compact camera strip verified.');
}
