/* Localized settings shared by menu and pause. No developer access or purchase bypasses. */
(() => {
  'use strict';
  const keys=['settings','back','sound','music','vibration','effects','system','less','all','language','about','reset','resetTitle','resetBody','cancel','confirm','storage','corrupt','retry','privacy','policy','support','version','settingsError'];
  const words={
    en:['Settings','Back','Sound effects','Music','Vibration','Effects','System','Reduced','Full','Language','About','Reset progress','Reset progress?','Levels, coins and equipment will be reset. Purchased content and settings will be kept.','Cancel','Reset','Progress could not be saved. Keep this page open and retry.','Saved data could not be read. It has not been overwritten. Reset only if you want to start again.','Retry saving','Privacy','The game works offline. Progress stays on this device. No advertising or analytics. The app store processes purchases and may require internet.','Support','Version','Settings could not be read. Default settings are in use.'],
    ru:['Настройки','Назад','Звуковые эффекты','Музыка','Вибрация','Эффекты','Система','Меньше','Все','Язык','О приложении','Сбросить прогресс','Сбросить прогресс?','Уровни, монеты и снаряжение будут сброшены. Купленное содержимое и настройки сохранятся.','Отмена','Сбросить','Не удалось сохранить прогресс. Не закрывайте игру и повторите попытку.','Не удалось прочитать сохранение. Оно не перезаписано. Сбросьте прогресс, только если хотите начать заново.','Повторить сохранение','Конфиденциальность','Игра работает офлайн. Прогресс хранится на этом устройстве. Нет рекламы и аналитики. Покупки обрабатывает магазин приложений; для них может потребоваться интернет.','Поддержка','Версия','Не удалось прочитать настройки. Используются настройки по умолчанию.'],
    hi:['सेटिंग्स','वापस','ध्वनि प्रभाव','संगीत','कंपन','प्रभाव','सिस्टम','कम','सभी','भाषा','गेम के बारे में','प्रगति रीसेट करें','प्रगति रीसेट करें?','लेवल, सिक्के और उपकरण रीसेट होंगे। खरीदी गई सामग्री और सेटिंग्स बनी रहेंगी।','रद्द करें','रीसेट करें','प्रगति सहेजी नहीं जा सकी। गेम खुला रखें और फिर कोशिश करें।','सहेजा गया डेटा पढ़ा नहीं जा सका। इसे बदला नहीं गया है। दोबारा शुरू करना हो तभी प्रगति रीसेट करें।','फिर से सहेजें','गोपनीयता','गेम ऑफ़लाइन चलता है। प्रगति इसी डिवाइस पर रहती है। कोई विज्ञापन या विश्लेषिकी नहीं है। खरीदारी ऐप स्टोर संभालता है और इंटरनेट की ज़रूरत हो सकती है।','सहायता','संस्करण','सेटिंग्स पढ़ी नहीं जा सकीं। डिफ़ॉल्ट सेटिंग्स लागू हैं।'],
    es:['Ajustes','Volver','Efectos de sonido','Música','Vibración','Efectos','Sistema','Reducidos','Todos','Idioma','Acerca del juego','Restablecer progreso','¿Restablecer progreso?','Se restablecerán niveles, monedas y equipo. Se conservarán las compras y los ajustes.','Cancelar','Restablecer','No se pudo guardar. Mantén el juego abierto e inténtalo de nuevo.','No se pudieron leer los datos. No se han sobrescrito. Restablece solo si deseas empezar de nuevo.','Reintentar','Privacidad','El juego funciona sin conexión. El progreso se guarda en este dispositivo. Sin publicidad ni análisis. La tienda procesa las compras y puede necesitar internet.','Soporte','Versión','No se pudieron leer los ajustes. Se usan los valores predeterminados.'],
    pt:['Configurações','Voltar','Efeitos sonoros','Música','Vibração','Efeitos','Sistema','Reduzidos','Todos','Idioma','Sobre o jogo','Redefinir progresso','Redefinir progresso?','Níveis, moedas e equipamento serão redefinidos. Compras e configurações serão mantidas.','Cancelar','Redefinir','Não foi possível salvar. Mantenha o jogo aberto e tente novamente.','Não foi possível ler os dados. Eles não foram substituídos. Redefina apenas se quiser recomeçar.','Tentar novamente','Privacidade','O jogo funciona offline. O progresso fica neste dispositivo. Sem anúncios ou análise. A loja processa compras e pode precisar de internet.','Suporte','Versão','Não foi possível ler as configurações. Os valores padrão estão em uso.'],
    de:['Einstellungen','Zurück','Soundeffekte','Musik','Vibration','Effekte','System','Reduziert','Alle','Sprache','Über das Spiel','Fortschritt zurücksetzen','Fortschritt zurücksetzen?','Level, Münzen und Ausrüstung werden zurückgesetzt. Käufe und Einstellungen bleiben erhalten.','Abbrechen','Zurücksetzen','Speichern fehlgeschlagen. Lass das Spiel geöffnet und versuche es erneut.','Der Spielstand konnte nicht gelesen werden. Er wurde nicht überschrieben. Setze ihn nur zurück, wenn du neu beginnen möchtest.','Erneut speichern','Datenschutz','Das Spiel funktioniert offline. Fortschritt bleibt auf diesem Gerät. Keine Werbung oder Analyse. Käufe werden vom App-Store verarbeitet und können Internet benötigen.','Support','Version','Einstellungen konnten nicht gelesen werden. Standardwerte werden verwendet.'],
    fr:['Réglages','Retour','Effets sonores','Musique','Vibrations','Effets','Système','Réduits','Tous','Langue','À propos','Réinitialiser la progression','Réinitialiser la progression ?','Niveaux, pièces et équipement seront réinitialisés. Les achats et réglages seront conservés.','Annuler','Réinitialiser','Échec de sauvegarde. Gardez le jeu ouvert et réessayez.','Les données sont illisibles. Elles n’ont pas été remplacées. Réinitialisez uniquement pour recommencer.','Réessayer','Confidentialité','Le jeu fonctionne hors ligne. La progression reste sur cet appareil. Sans publicité ni analyse. Les achats sont traités par la boutique et peuvent nécessiter internet.','Assistance','Version','Les réglages sont illisibles. Les valeurs par défaut sont utilisées.'],
    it:['Impostazioni','Indietro','Effetti sonori','Musica','Vibrazione','Effetti','Sistema','Ridotti','Tutti','Lingua','Informazioni','Azzera progressi','Azzerare i progressi?','Livelli, monete ed equipaggiamento verranno azzerati. Acquisti e impostazioni resteranno.','Annulla','Azzera','Salvataggio non riuscito. Tieni aperto il gioco e riprova.','Impossibile leggere i dati. Non sono stati sovrascritti. Azzera solo se vuoi ricominciare.','Riprova','Privacy','Il gioco funziona offline. I progressi restano sul dispositivo. Nessuna pubblicità o analisi. Gli acquisti sono gestiti dallo store e possono richiedere internet.','Assistenza','Versione','Impossibile leggere le impostazioni. Si usano i valori predefiniti.'],
    zh:['设置','返回','音效','音乐','振动','效果','跟随系统','减少','全部','语言','关于游戏','重置进度','重置进度？','关卡、金币和装备将被重置。已购内容和设置将保留。','取消','重置','无法保存进度。请保持游戏打开并重试。','无法读取存档，未覆盖原数据。只有想重新开始时才重置。','重试保存','隐私','游戏可离线运行。进度保存在本设备上。无广告或分析。购买由应用商店处理，可能需要网络。','支持','版本','无法读取设置，正在使用默认设置。'],
    ja:['設定','戻る','効果音','音楽','振動','エフェクト','システム','控えめ','すべて','言語','ゲームについて','進行状況をリセット','進行状況をリセットしますか？','レベル、コイン、装備をリセットします。購入済みコンテンツと設定は残ります。','キャンセル','リセット','保存できませんでした。ゲームを開いたまま再試行してください。','セーブデータを読み込めません。上書きしていません。最初から始める場合のみリセットしてください。','保存を再試行','プライバシー','ゲームはオフラインで動作します。進行状況はこの端末に保存されます。広告や解析はありません。購入はストアが処理し、通信が必要な場合があります。','サポート','バージョン','設定を読み込めません。初期設定を使用しています。'],
    ko:['설정','뒤로','효과음','음악','진동','효과','시스템','줄이기','모두','언어','게임 정보','진행 상황 초기화','진행 상황을 초기화할까요?','레벨, 동전, 장비가 초기화됩니다. 구매한 콘텐츠와 설정은 유지됩니다.','취소','초기화','저장할 수 없습니다. 게임을 열어 두고 다시 시도하세요.','저장 데이터를 읽을 수 없습니다. 덮어쓰지 않았습니다. 처음부터 시작하려면 초기화하세요.','저장 다시 시도','개인정보','게임은 오프라인으로 작동합니다. 진행 상황은 이 기기에 저장됩니다. 광고와 분석이 없습니다. 구매는 앱 스토어에서 처리하며 인터넷이 필요할 수 있습니다.','지원','버전','설정을 읽을 수 없어 기본 설정을 사용합니다.']
  };
  GFG.text=key=>(words[LANG]||words.en)[keys.indexOf(key)]||key;
  const t=GFG.text;
  const panel=document.createElement('div');panel.id='gfg-settings';panel.className='ov rui-surface';panel.style.zIndex='50';panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');document.body.append(panel);
  let previousFocus=null, tab='settings';
  function button(text,action){const b=document.createElement('button');b.textContent=text;b.dataset.gfgAction=action;return b;}
  function render(){
    panel.replaceChildren();const box=document.createElement('div');box.className='box';panel.append(box);
    const h=document.createElement('h2');h.id='gfg-heading';h.tabIndex=-1;h.textContent=t(tab==='reset'?'resetTitle':tab==='about'?'about':'settings');box.append(h);panel.setAttribute('aria-labelledby',h.id);
    if(tab==='settings') {
      for(const key of ['sound','music','vibration']){
        const row=document.createElement('label');row.className='gfg-row';const s=document.createElement('span');s.textContent=t(key);
        const input=document.createElement('input');input.type='checkbox';input.checked=GFG.settings[key];input.dataset.setting=key;row.append(s,input);box.append(row);
      }
      const row=document.createElement('label');row.className='gfg-row';row.append(document.createTextNode(t('effects')));
      const select=document.createElement('select');select.dataset.setting='effects';
      for(const [value,label] of [['system','system'],['less','less'],['all','all']]){const o=document.createElement('option');o.value=value;o.textContent=t(label);select.append(o);}select.value=GFG.settings.effects;row.append(select);box.append(row);
      for(const [text,action] of [[t('language')+' · '+langName(),'language'],[t('about'),'about'],[t('reset'),'reset']])box.append(button(text,action));
    } else {
      const p=document.createElement('p');p.textContent=t(tab==='reset'?'resetBody':'policy');box.append(p);
      if(tab==='reset'){box.append(button(t('confirm'),'confirm'),button(t('cancel'),'cancel'));}
      else {const name=document.createElement('p');name.textContent=GFG.name;box.append(name);const v=document.createElement('p');v.textContent=t('version')+' '+GFG.version+' · '+GFG.build;const contact=document.createElement('p');contact.textContent=t('support')+': gfgupkeep@gmail.com';box.append(v,contact);}
    }
    box.append(button(t('back'),'back'));h.focus();
  }
  GFG.openSettings=()=>{previousFocus=document.activeElement;if(st==='play')setPause(true);tab='settings';render();panel.style.display='flex';panel.querySelector('h2').focus();};
  const close=()=>{panel.style.display='none';if(previousFocus?.isConnected)previousFocus.focus();};
  panel.onchange=e=>{
    const key=e.target.dataset.setting;if(!key)return;
    GFG.settings[key]=key==='effects'?e.target.value:e.target.checked;
    GFG.persistSettings();mute=!GFG.settings.sound;mb.textContent=mute?'🔇':'🔊';
    mb.setAttribute('aria-label',tr(mute?'Звук выключен':'Звук включён'));mb.setAttribute('aria-pressed',String(!mute));
    document.documentElement.dataset.effects=GFG.reduced()?'less':'all';
    if(typeof GFG.refreshAudio==='function')GFG.refreshAudio();
  };
  panel.onclick=e=>{
    const action=e.target.closest('[data-gfg-action]')?.dataset.gfgAction;if(!action)return;
    if(action==='back'){if(tab!=='settings'){tab='settings';render();}else close();}
    else if(action==='cancel'){tab='settings';render();}
    else if(action==='language'){langPick();langEl.style.zIndex='60';}
    else if(action==='confirm'){
      const fresh=JSON.parse(JSON.stringify(GFG.freshMeta));fresh.prem={...meta.prem};fresh.trDay={...meta.trDay};fresh.daily=todayS();fresh.qDay=todayS();
      const payload=JSON.stringify({coins:0,inv:{},meta:fresh});
      if(!GFG.write('pob21',payload))return;
      // pagehide saves the in-memory state too: update it before reloading.
      meta=fresh;coins=0;inv={};GFG.blockedSave=false;GFG.pendingError='';location.reload();
    } else {tab=action;render();}
  };
  panel.addEventListener('keydown',e=>{
    if(e.key==='Escape'){e.preventDefault();close();}
    if(e.key==='Tab'){
      const all=[...panel.querySelectorAll('button,input,select')].filter(el=>!el.disabled);const first=all[0],last=all.at(-1);
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    }
  });
  const oldLanguageClick=langEl.onclick;
  langEl.onclick=e=>{oldLanguageClick(e);if(panel.style.display==='flex')render();GFG.renderWarning();};
  const warning=document.createElement('div');warning.id='gfg-storage-warning';warning.setAttribute('role','alert');warning.setAttribute('aria-live','assertive');document.body.append(warning);
  GFG.renderWarning=()=>{
    warning.replaceChildren();warning.hidden=!GFG.pendingError;if(warning.hidden)return;
    const p=document.createElement('p');p.textContent=t(GFG.pendingError==='corrupt'?'corrupt':GFG.pendingError==='settings'?'settingsError':'storage');warning.append(p);
    warning.append(button(t(GFG.blockedSave?'settings':'retry'),GFG.blockedSave?'settings':'retry'));
  };
  warning.onclick=e=>{
    if(!e.target.closest('button'))return;
    if(GFG.blockedSave){GFG.openSettings();return;}
    if(save()&&GFG.persistSettings()){GFG.pendingError='';GFG.renderWarning();}
  };
  GFG.renderWarning();
  document.documentElement.dataset.effects=GFG.reduced()?'less':'all';
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',()=>document.documentElement.dataset.effects=GFG.reduced()?'less':'all');
})();
