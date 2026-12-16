/* Snapmaker U1 Card — MIT License. */
const DEFAULTS = {};
const CARD_EXTRA_I18N={"en":{"Trabajo actual":"Current job","En este trabajo":"Used in this job"},"fr":{"Trabajo actual":"Impression en cours","En este trabajo":"Utilisé pour cette impression","Finalización estimada":"Fin estimée"},"de":{"Trabajo actual":"Aktueller Druck","En este trabajo":"Für diesen Druck","Finalización estimada":"Voraussichtliches Ende"},"it":{"Trabajo actual":"Stampa attuale","En este trabajo":"Usato in questa stampa","Finalización estimada":"Fine prevista"},"pt":{"Trabajo actual":"Impressão atual","En este trabajo":"Usado nesta impressão","Finalización estimada":"Conclusão prevista"},"nl":{"Trabajo actual":"Huidige print","En este trabajo":"Gebruikt voor deze print","Finalización estimada":"Verwacht einde"}};
const CARD_I18N={...{"fr":{"Apagada":"Hors ligne","Imprimiendo":"Impression","En pausa":"En pause","Disponible":"Disponible","En espera":"En attente","Capa":"Couche","Tiempo restante":"Temps restant","Cama":"Plateau","Interior":"Chambre","Pausar":"Pause","Reanudar":"Reprendre","Parar":"Arrêter","Emergencia":"Urgence","Vista previa de la pieza":"Aperçu de l'impression","Cámara de la impresora":"Caméra de l'imprimante","Inventario Spoolman":"Inventaire Spoolman","bobinas":"bobines","Potencia":"Puissance","Trabajo":"Travail","Coste":"Coût"},"de":{"Apagada":"Offline","Imprimiendo":"Druckt","En pausa":"Pausiert","Disponible":"Bereit","En espera":"Standby","Capa":"Schicht","Tiempo restante":"Restzeit","Cama":"Druckbett","Interior":"Bauraum","Pausar":"Pause","Reanudar":"Fortsetzen","Parar":"Stoppen","Emergencia":"Not-Aus","Vista previa de la pieza":"Druckvorschau","Cámara de la impresora":"Druckerkamera","Inventario Spoolman":"Spoolman-Bestand","bobinas":"Spulen","Potencia":"Leistung","Trabajo":"Auftrag","Coste":"Kosten"},"it":{"Apagada":"Offline","Imprimiendo":"In stampa","En pausa":"In pausa","Disponible":"Disponibile","En espera":"In attesa","Capa":"Strato","Tiempo restante":"Tempo rimanente","Cama":"Piano","Interior":"Camera","Pausar":"Pausa","Reanudar":"Riprendi","Parar":"Ferma","Emergencia":"Emergenza","Vista previa de la pieza":"Anteprima stampa","Cámara de la impresora":"Fotocamera stampante","Inventario Spoolman":"Inventario Spoolman","bobinas":"bobine","Potencia":"Potenza","Trabajo":"Lavoro","Coste":"Costo"},"pt":{"Apagada":"Desligada","Imprimiendo":"A imprimir","En pausa":"Em pausa","Disponible":"Disponível","En espera":"Em espera","Capa":"Camada","Tiempo restante":"Tempo restante","Cama":"Mesa","Interior":"Câmara","Pausar":"Pausar","Reanudar":"Retomar","Parar":"Parar","Emergencia":"Emergência","Vista previa de la pieza":"Pré-visualização","Cámara de la impresora":"Câmara da impressora","Inventario Spoolman":"Inventário Spoolman","bobinas":"bobinas","Potencia":"Potência","Trabajo":"Trabalho","Coste":"Custo"},"nl":{"Apagada":"Offline","Imprimiendo":"Bezig met printen","En pausa":"Gepauzeerd","Disponible":"Beschikbaar","En espera":"Stand-by","Capa":"Laag","Tiempo restante":"Resterende tijd","Cama":"Printbed","Interior":"Kamer","Pausar":"Pauzeren","Reanudar":"Hervatten","Parar":"Stoppen","Emergencia":"Noodstop","Vista previa de la pieza":"Afdrukvoorbeeld","Cámara de la impresora":"Printercamera","Inventario Spoolman":"Spoolman-voorraad","bobinas":"spoelen","Potencia":"Vermogen","Trabajo":"Taak","Coste":"Kosten"}},en:{"Apagada":"Offline","Imprimiendo":"Printing","En pausa":"Paused","Disponible":"Available","En espera":"Standby","Capa":"Layer","Tiempo restante":"Time left","Cama":"Bed","Interior":"Chamber","Pausar":"Pause","Reanudar":"Resume","Parar":"Stop","Emergencia":"Emergency","Vista previa de la pieza":"Print preview","Cámara de la impresora":"Printer camera","Inventario Spoolman":"Spoolman inventory","bobinas":"spools","Potencia":"Power","Trabajo":"Job","Coste":"Cost","Finalización estimada":"Estimated finish","Miniatura no disponible":"Thumbnail unavailable","La impresora comunica una incidencia":"The printer reports an issue","falta filamento":"filament missing","Filamento":"Filament","Completo":"Full","Compacto":"Compact","Desconocido":"Unknown","No se pudo ejecutar":"Could not execute","Revisa la conexión de la impresora.":"Check the printer connection.","¿Cancelar la impresión actual?":"Cancel the current print?","¿Ejecutar PARADA DE EMERGENCIA? Puede interrumpir inmediatamente el funcionamiento.":"Execute EMERGENCY STOP? This may immediately interrupt operation."}};
const CARD_WIZARD_EXTRA_I18N={"fr":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Pour profiter de toutes les fonctions, configurez Moonraker et Lava. Spoolman est facultatif.","Detectadas y aplicadas":"Détectées et attribuées","Revisión manual":"Vérification manuelle","Las coincidencias ambiguas no se asignan.":"Les correspondances ambiguës ne sont pas attribuées."},"de":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Für alle Funktionen werden Moonraker und Lava benötigt. Spoolman ist optional.","Detectadas y aplicadas":"Erkannt und zugeordnet","Revisión manual":"Manuelle Prüfung","Las coincidencias ambiguas no se asignan.":"Mehrdeutige Treffer werden nicht zugeordnet."},"it":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Per tutte le funzioni servono Moonraker e Lava. Spoolman è opzionale.","Detectadas y aplicadas":"Rilevate e assegnate","Revisión manual":"Verifica manuale","Las coincidencias ambiguas no se asignan.":"Le corrispondenze ambigue non vengono assegnate."},"pt":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Para todas as funcionalidades, configure Moonraker e Lava. Spoolman é opcional.","Detectadas y aplicadas":"Detetadas e atribuídas","Revisión manual":"Revisão manual","Las coincidencias ambiguas no se asignan.":"As correspondências ambíguas não são atribuídas."},"nl":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Voor alle functies zijn Moonraker en Lava nodig. Spoolman is optioneel.","Detectadas y aplicadas":"Gedetecteerd en toegewezen","Revisión manual":"Handmatige controle","Las coincidencias ambiguas no se asignan.":"Onduidelijke overeenkomsten worden niet toegewezen."}};
const CARD_WIZARD_I18N={"en":{"Configuración inicial":"Initial setup","1. Impresora":"1. Printer","2. Cabezales":"2. Toolheads","3. Funciones opcionales":"3. Optional features","Detectar entidades automáticamente":"Auto-detect entities","Anterior":"Back","Siguiente":"Next","Terminar":"Finish","Paso":"Step","de":"of","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Select the main entities to display your Snapmaker U1 status.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Assign the temperature sensors. You can configure additional sensors later.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"Camera, Spoolman and electricity can also be configured later in the advanced editor."},"pt":{"Configuración inicial":"Configuração inicial","1. Impresora":"1. Impressora","2. Cabezales":"2. Cabeças","3. Funciones opcionales":"3. Funções opcionais","Detectar entidades automáticamente":"Detetar entidades automaticamente","Anterior":"Anterior","Siguiente":"Seguinte","Terminar":"Concluir","Paso":"Passo","de":"de","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Selecione as entidades principais para mostrar o estado da Snapmaker U1.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Associe os sensores de temperatura. Pode configurar outros sensores mais tarde.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"A câmara, Spoolman e a eletricidade podem ser configurados depois no editor avançado."},"fr":{"Configuración inicial":"Configuration initiale","1. Impresora":"1. Imprimante","2. Cabezales":"2. Têtes d'impression","3. Funciones opcionales":"3. Fonctions facultatives","Detectar entidades automáticamente":"Détecter automatiquement les entités","Anterior":"Précédent","Siguiente":"Suivant","Terminar":"Terminer","Paso":"Étape","de":"sur","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Sélectionnez les entités principales pour afficher l'état de la Snapmaker U1.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Associez les capteurs de température. Vous pourrez compléter les autres capteurs plus tard.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"La caméra, Spoolman et l'électricité pourront être configurés dans l'éditeur avancé."},"de":{"Configuración inicial":"Ersteinrichtung","1. Impresora":"1. Drucker","2. Cabezales":"2. Druckköpfe","3. Funciones opcionales":"3. Optionale Funktionen","Detectar entidades automáticamente":"Entitäten automatisch erkennen","Anterior":"Zurück","Siguiente":"Weiter","Terminar":"Fertigstellen","Paso":"Schritt","de":"von","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Wähle die wichtigsten Entitäten für den Status deiner Snapmaker U1.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Ordne die Temperatursensoren zu. Weitere Sensoren kannst du später konfigurieren.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"Kamera, Spoolman und Strom lassen sich später im erweiterten Editor konfigurieren."},"it":{"Configuración inicial":"Configurazione iniziale","1. Impresora":"1. Stampante","2. Cabezales":"2. Testine","3. Funciones opcionales":"3. Funzioni opzionali","Detectar entidades automáticamente":"Rileva automaticamente le entità","Anterior":"Indietro","Siguiente":"Avanti","Terminar":"Fine","Paso":"Passo","de":"di","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Seleziona le entità principali per mostrare lo stato della Snapmaker U1.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Assegna i sensori di temperatura. Potrai configurare altri sensori in seguito.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"Fotocamera, Spoolman ed elettricità si possono configurare nell'editor avanzato."},"nl":{"Configuración inicial":"Eerste configuratie","1. Impresora":"1. Printer","2. Cabezales":"2. Printkoppen","3. Funciones opcionales":"3. Optionele functies","Detectar entidades automáticamente":"Entiteiten automatisch detecteren","Anterior":"Vorige","Siguiente":"Volgende","Terminar":"Voltooien","Paso":"Stap","de":"van","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Selecteer de belangrijkste entiteiten om de status van de Snapmaker U1 te tonen.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Koppel de temperatuursensoren. Andere sensoren kun je later instellen.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"Camera, Spoolman en elektriciteit kunnen later in de geavanceerde editor worden ingesteld."}};
const CARD_EDITOR_EXTRA_I18N={"en":{"Spoolman (opcional)":"Spoolman (optional)","Introduce el ID de cada bobina de Spoolman. Si no utilizas Spoolman, deja estos campos vacíos.":"Enter each Spoolman spool ID. Leave these fields empty if you do not use Spoolman.","Bobina T":"Spool T","Sin Spoolman":"No Spoolman","Mostrar inventario completo de Spoolman (opcional)":"Show full Spoolman inventory (optional)","Control de filamento":"Filament monitoring","Margen de seguridad (%)":"Safety margin (%)","0 % = comparación exacta; puedes añadir un margen si lo deseas.":"0% = exact comparison; you can add a safety margin.","Visualización y electricidad":"Display and electricity","Modo de tarjeta":"Card display mode","Completo":"Full","Compacto":"Compact","Origen del precio eléctrico":"Electricity price source","Sensor de Home Assistant":"Home Assistant sensor","Precio fijo":"Fixed price","Sensor de precio (€/kWh)":"Price sensor (€/kWh)","Precio fijo (€/kWh)":"Fixed price (€/kWh)","Miniatura abierta por defecto":"Thumbnail expanded by default","Cámara abierta por defecto":"Camera expanded by default"},"pt":{"Spoolman (opcional)":"Spoolman (opcional)","Control de filamento":"Monitorização do filamento","Margen de seguridad (%)":"Margem de segurança (%)","Modo de tarjeta":"Modo do cartão","Sensor de Home Assistant":"Sensor do Home Assistant","Precio fijo":"Preço fixo","Miniatura abierta por defecto":"Miniatura aberta por predefinição","Cámara abierta por defecto":"Câmara aberta por predefinição"},"fr":{"Spoolman (opcional)":"Spoolman (facultatif)","Control de filamento":"Surveillance du filament","Margen de seguridad (%)":"Marge de sécurité (%)","Modo de tarjeta":"Mode de la carte","Sensor de Home Assistant":"Capteur Home Assistant","Precio fijo":"Prix fixe","Miniatura abierta por defecto":"Miniature ouverte par défaut","Cámara abierta por defecto":"Caméra ouverte par défaut"},"de":{"Spoolman (opcional)":"Spoolman (optional)","Control de filamento":"Filamentüberwachung","Margen de seguridad (%)":"Sicherheitszuschlag (%)","Modo de tarjeta":"Kartenansicht","Sensor de Home Assistant":"Home Assistant-Sensor","Precio fijo":"Festpreis","Miniatura abierta por defecto":"Vorschaubild standardmäßig geöffnet","Cámara abierta por defecto":"Kamera standardmäßig geöffnet"},"it":{"Spoolman (opcional)":"Spoolman (opzionale)","Control de filamento":"Monitoraggio filamento","Margen de seguridad (%)":"Margine di sicurezza (%)","Modo de tarjeta":"Modalità scheda","Sensor de Home Assistant":"Sensore Home Assistant","Precio fijo":"Prezzo fisso","Miniatura abierta por defecto":"Anteprima aperta per impostazione predefinita","Cámara abierta por defecto":"Fotocamera aperta per impostazione predefinita"},"nl":{"Spoolman (opcional)":"Spoolman (optioneel)","Control de filamento":"Filamentbewaking","Margen de seguridad (%)":"Veiligheidsmarge (%)","Modo de tarjeta":"Kaartweergave","Sensor de Home Assistant":"Home Assistant-sensor","Precio fijo":"Vaste prijs","Miniatura abierta por defecto":"Miniatuur standaard geopend","Cámara abierta por defecto":"Camera standaard geopend"}};
const CARD_EDITOR_I18N={"en":{"Impresora y estado":"Printer and status","Estado de la impresora":"Printer status","Estado de impresión":"Print status","Herramienta activa":"Active toolhead","Progreso":"Progress","Capa actual":"Current layer","Capas totales":"Total layers","Tiempo restante":"Time remaining","Temperatura de cama":"Bed temperature","Temperatura interior":"Chamber temperature","Archivo de impresión":"Print filename","Hora de finalización":"Estimated finish","Cabezales y temperaturas":"Toolheads and temperatures","Control de filamento":"Filament monitoring","Visualización y electricidad":"Display and electricity","Modo de tarjeta":"Card display mode","Origen del precio eléctrico":"Electricity price source","Completo":"Full","Compacto":"Compact"},"fr":{"Impresora y estado":"Imprimante et état","Estado de la impresora":"État de l’imprimante","Estado de impresión":"État de l’impression","Herramienta activa":"Tête active","Progreso":"Progression","Capa actual":"Couche actuelle","Capas totales":"Nombre de couches","Tiempo restante":"Temps restant","Temperatura de cama":"Température du plateau","Temperatura interior":"Température de la chambre","Archivo de impresión":"Fichier d’impression","Hora de finalización":"Fin estimée","Cabezales y temperaturas":"Têtes et températures","Control de filamento":"Suivi du filament","Visualización y electricidad":"Affichage et électricité","Modo de tarjeta":"Mode d’affichage","Origen del precio eléctrico":"Source du prix électrique","Completo":"Complet","Compacto":"Compact"},"de":{"Impresora y estado":"Drucker und Status","Estado de la impresora":"Druckerstatus","Estado de impresión":"Druckstatus","Herramienta activa":"Aktiver Druckkopf","Progreso":"Fortschritt","Capa actual":"Aktuelle Schicht","Capas totales":"Schichten gesamt","Tiempo restante":"Restzeit","Temperatura de cama":"Druckbetttemperatur","Temperatura interior":"Bauraumtemperatur","Archivo de impresión":"Druckdatei","Hora de finalización":"Voraussichtliches Ende","Cabezales y temperaturas":"Druckköpfe und Temperaturen","Control de filamento":"Filamentüberwachung","Visualización y electricidad":"Anzeige und Strom","Modo de tarjeta":"Kartenansicht","Origen del precio eléctrico":"Strompreisquelle","Completo":"Vollständig","Compacto":"Kompakt"},"it":{"Impresora y estado":"Stampante e stato","Estado de la impresora":"Stato stampante","Estado de impresión":"Stato stampa","Herramienta activa":"Testina attiva","Progreso":"Avanzamento","Capa actual":"Strato attuale","Capas totales":"Strati totali","Tiempo restante":"Tempo rimanente","Temperatura de cama":"Temperatura piano","Temperatura interior":"Temperatura camera","Archivo de impresión":"File di stampa","Hora de finalización":"Fine prevista","Cabezales y temperaturas":"Testine e temperature","Control de filamento":"Monitoraggio filamento","Visualización y electricidad":"Visualizzazione ed elettricità","Modo de tarjeta":"Modalità scheda","Origen del precio eléctrico":"Fonte prezzo energia","Completo":"Completo","Compacto":"Compatto"},"pt":{"Impresora y estado":"Impressora e estado","Estado de la impresora":"Estado da impressora","Estado de impresión":"Estado da impressão","Herramienta activa":"Cabeça ativa","Progreso":"Progresso","Capa actual":"Camada atual","Capas totales":"Total de camadas","Tiempo restante":"Tempo restante","Temperatura de cama":"Temperatura da mesa","Temperatura interior":"Temperatura da câmara","Archivo de impresión":"Ficheiro de impressão","Hora de finalización":"Fim previsto","Cabezales y temperaturas":"Cabeças e temperaturas","Control de filamento":"Monitorização do filamento","Visualización y electricidad":"Visualização e eletricidade","Modo de tarjeta":"Modo do cartão","Origen del precio eléctrico":"Origem do preço da eletricidade","Completo":"Completo","Compacto":"Compacto"},"nl":{"Impresora y estado":"Printer en status","Estado de la impresora":"Printerstatus","Estado de impresión":"Afdrukstatus","Herramienta activa":"Actieve printkop","Progreso":"Voortgang","Capa actual":"Huidige laag","Capas totales":"Totaal lagen","Tiempo restante":"Resterende tijd","Temperatura de cama":"Bedtemperatuur","Temperatura interior":"Kamertemperatuur","Archivo de impresión":"Afdrukbestand","Hora de finalización":"Verwachte eindtijd","Cabezales y temperaturas":"Printkoppen en temperaturen","Control de filamento":"Filamentbewaking","Visualización y electricidad":"Weergave en elektriciteit","Modo de tarjeta":"Kaartweergave","Origen del precio eléctrico":"Bron elektriciteitsprijs","Completo":"Volledig","Compacto":"Compact"}};
function translateEditor(root,lang){if(lang==="es")return;const dictionary={...(CARD_EDITOR_I18N.en||{}),...(CARD_EDITOR_EXTRA_I18N.en||{}),...(CARD_EDITOR_I18N[lang]||{}),...(CARD_EDITOR_EXTRA_I18N[lang]||{})};const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;while((node=walker.nextNode())){if(node.parentElement?.closest("style,script"))continue;let text=node.nodeValue;for(const [source,target] of Object.entries(dictionary).sort((a,b)=>b[0].length-a[0].length))text=text.split(source).join(target);node.nodeValue=text;}for(const element of root.querySelectorAll("[placeholder],[title],[aria-label]")){for(const attr of ["placeholder","title","aria-label"]){const original=element.getAttribute(attr);if(!original)continue;let translated=original;for(const [source,target] of Object.entries(dictionary).sort((a,b)=>b[0].length-a[0].length))translated=translated.split(source).join(target);if(translated!==original)element.setAttribute(attr,translated);}}}
function cardLanguage(config,hass){const selected=config?.language||"auto";const supported=["es","en","fr","de","it","pt","nl"];if(selected!=="auto")return supported.includes(selected)?selected:"en";const detected=(hass?.language||navigator.language||"en").toLowerCase().split(/[-_]/)[0];return supported.includes(detected)?detected:"en";}
function cardTranslate(text,language){if(language==="es")return text;const map={...CARD_I18N.en,...(CARD_I18N[language]||{}),...(CARD_EXTRA_I18N[language]||{})};return String(text).replace(/Trabajo actual|En este trabajo|Apagada|Imprimiendo|En pausa|Disponible|En espera|Tiempo restante|Finalización estimada|Vista previa de la pieza|Cámara de la impresora|Inventario Spoolman|Miniatura no disponible|La impresora comunica una incidencia|Revisa la conexión de la impresora\.|¿Ejecutar PARADA DE EMERGENCIA\? Puede interrumpir inmediatamente el funcionamiento\.|¿Cancelar la impresión actual\?|No se pudo ejecutar|falta filamento|Emergencia|Reanudar|Pausar|Parar|Potencia|Trabajo|Coste|Interior|Capa|Cama|bobinas|Filamento|Desconocido/g,match=>map[match]||CARD_I18N.en[match]||match);}


// v0.2.0 strings in every supported language (es source + en/fr/de/it/pt/nl).
const SNAPMAKER_V020_I18N={
 pausedLong:{es:"Impresión en pausa desde hace más de 30 min",en:"Print paused for over 30 min",fr:"Impression en pause depuis plus de 30 min",de:"Druck seit über 30 Min. pausiert",it:"Stampa in pausa da oltre 30 min",pt:"Impressão em pausa há mais de 30 min",nl:"Print al meer dan 30 min gepauzeerd"},
 finishedOn:{es:"Terminada y encendida consumiendo",en:"Finished and still powered on consuming",fr:"Terminée et toujours allumée en consommation",de:"Fertig und verbraucht noch Strom",it:"Terminata e ancora accesa con consumo",pt:"Terminada e ligada a consumir",nl:"Klaar en staat nog aan te verbruiken"},
 etaPassed:{es:"Hora estimada superada; sigue imprimiendo",en:"Estimated finish passed; still printing",fr:"Fin estimée dépassée ; impression toujours en cours",de:"Geschätztes Ende überschritten; druckt noch",it:"Fine stimata superata; stampa ancora in corso",pt:"Hora estimada ultrapassada; ainda a imprimir",nl:"Geschatte eindtijd verstreken; print nog"},
 adaptiveEta:{es:"Fin adaptativo",en:"Adaptive finish",fr:"Fin adaptative",de:"Adaptives Ende",it:"Fine adattiva",pt:"Fim adaptativo",nl:"Adaptief einde"},
 collapse:{es:"Minimizar bloque",en:"Collapse block",fr:"Réduire le bloc",de:"Block einklappen",it:"Comprimi blocco",pt:"Minimizar bloco",nl:"Blok inklappen"},
 expand:{es:"Expandir bloque",en:"Expand block",fr:"Développer le bloc",de:"Block ausklappen",it:"Espandi blocco",pt:"Expandir bloco",nl:"Blok uitklappen"},
 hiddenBlock:{es:"Bloque oculto en la tarjeta",en:"Block hidden on the card",fr:"Bloc masqué sur la carte",de:"Block auf der Karte ausgeblendet",it:"Blocco nascosto nella scheda",pt:"Bloco oculto no cartão",nl:"Blok verborgen op de kaart"},
 searchEditor:{es:"Buscar en el editor…",en:"Search the editor…",fr:"Rechercher dans l'éditeur…",de:"Im Editor suchen…",it:"Cerca nell'editor…",pt:"Pesquisar no editor…",nl:"Zoeken in de editor…"},
 detected:{es:"Detectada",en:"Detected",fr:"Détectée",de:"Erkannt",it:"Rilevata",pt:"Detetada",nl:"Gedetecteerd"},
 apply:{es:"Aplicar",en:"Apply",fr:"Appliquer",de:"Übernehmen",it:"Applica",pt:"Aplicar",nl:"Toepassen"},
 detectEmpty:{es:"Detectar entidades en campos vacíos",en:"Detect entities for empty fields",fr:"Détecter les entités des champs vides",de:"Entitäten für leere Felder erkennen",it:"Rileva entità per i campi vuoti",pt:"Detetar entidades para campos vazios",nl:"Entiteiten detecteren voor lege velden"},
 hideBlock:{es:"Ocultar bloque",en:"Hide block",fr:"Masquer le bloc",de:"Block ausblenden",it:"Nascondi blocco",pt:"Ocultar bloco",nl:"Blok verbergen"},
 showBlock:{es:"Mostrar bloque",en:"Show block",fr:"Afficher le bloc",de:"Block anzeigen",it:"Mostra blocco",pt:"Mostrar bloco",nl:"Blok tonen"},
 inUse:{es:"En uso",en:"In use",fr:"En cours d'utilisation",de:"In Verwendung",it:"In uso",pt:"Em uso",nl:"In gebruik"},
 photoAlt:{es:"Snapmaker U1 con las bobinas cargadas",en:"Snapmaker U1 with loaded spools",fr:"Snapmaker U1 avec les bobines chargées",de:"Snapmaker U1 mit geladenen Spulen",it:"Snapmaker U1 con le bobine caricate",pt:"Snapmaker U1 com as bobinas carregadas",nl:"Snapmaker U1 met geladen spoelen"},
 photoLegend:{es:"Bobina animada: en uso · borde marcado: en este trabajo",en:"Animated spool: in use · marked outline: used in this job",fr:"Bobine animée : en cours · contour marqué : utilisée pour cette impression",de:"Animierte Spule: in Verwendung · markierte Kontur: für diesen Druck",it:"Bobina animata: in uso · bordo marcato: usata in questa stampa",pt:"Bobina animada: em uso · contorno marcado: usada neste trabalho",nl:"Geanimeerde spoel: in gebruik · gemarkeerde rand: gebruikt voor deze print"},
 collapsedDefault:{es:"Minimizado por defecto",en:"Collapsed by default",fr:"Réduit par défaut",de:"Standardmäßig eingeklappt",it:"Compresso per impostazione predefinita",pt:"Minimizado por omissão",nl:"Standaard ingeklapt"},
};
function snapmakerV020Text(key,lang){const e=SNAPMAKER_V020_I18N[key]||{};return e[lang]||e.en||e.es||key;}
/* Realistic U1 front (maintainer-chosen option 1), cropped and optimised
   to 640px WebP (~22 KB) and embedded so the HACS plugin stays one file.
   Spool overlays are positioned in % over this exact crop (1120x1600). */
const SNAPMAKER_U1_PHOTO="data:image/webp;base64,UklGRvJVAABXRUJQVlA4IOZVAACwAAKdASqAApIDPpVIn0wlpDQwIvFKkoASiWdu2Dma/YYbef08v/z8RWeZcLP/ll2PgXPo8qJRPFNzlwobI/toR/VX+sfd1u//ZPvsuNYz3ePow9Q/+Z82L15+lrzFeZ36hfQX/qvoseuD6FvnY+s5+7HpAarZ259LHmh/O8TfQD9I90eab2j5t/zn8vf1f8t7cv83/keRP73/R+gj7u/4XstQT3BfvH9o/7n+M9Bz9HzR/Sf8P7AP84/s/pL41v0L/tewN/M/8l6xH+b5rv0b/d+w1/Qf8b12PSPIl9Rtf686dR2gWWL0W/gdzbsTdhUzYt1ZrqhV5EjiZXtv/1giPCJ+vdo1py4nu0wEAPyCpip7AdjduSxrpOakdNMULgrfOPnFGnQA+HiL2QheFidtcCBDVE9Mobp6g410UeKFjdXVdOq8JTit+Q7u0exoyAolBJx0Bk3vuElHrPCeYbFKbh0nboydO1/rzp1aQcn7195WxYQjQjRX9vGJ5QxLn5mkMRVz5OowHV/bbwAz0nemi/7GPf06smV52OU5JNdSowDT7RUH2eVsy7eMEhF4us/+weQXwBrz8INZyq4iunxC+9NFMFJOc+k90uP53+XRuJo8x3ALPw+FaOAH1BmJe0BthN5YcWkdouL1A0qaDpVcRXT4hUvLJshCCLNXV/4tgCP/HCSgZ+wjUN0HMXpg7GgXk3EMS1yYAistZux5PazMLCm2ipfCzfvOXa9MZXiNtT3WwJvXjci3SPAPSWv954tO+P/ZW3rWUR/TQubFwWvyeEJVOPaSV0APBIx34SjdUr5RNE3auhE3y78SN+sM0JSh9ogI2xGEhAqAtjdMUn4FPeqPZf/tAvXSFpPKaq2mYz+o7EBq4MLmQRPuAKuz6TfVCVagSzM6TGsxUvM63OvOrCzePDoja3WM28tgwq79mBGNZHsaYv46PxFRqaHvXODHhAnTNDWv8N5gAyHCmybkwD/30Y1gO1GasOipAdYxw+8NMiTQb19BhnGnAnVb070IEdu6tCxurqvnYj+ez5jVikNPx/JuTIeTUJmRic0q7q+MFBIkxDEFxEATsuwkBZpOXASHRlRZRx4IT3cAV2VTA89mCIyJJz6YVlEVoWN1dMeKnA4YXYXe+6P0kWGbvCykFyaQzwSXdTrX4hJOtoy61oWN6DQAdsI0zcV/1ix7+UjDpdxIcwtwBTWx82chHCU3E8NX/ZVzqn1VTmVgjo4dktwI/Bw/1a1KizQSBcMy3mtFzPJvtelG28llvrCs3WBCwecJMlJXDykWH7A1gR4Bs6Tw6HZKETy3flyGg0oIWgh1OGqDW1tVJvwlf07ezjHLN+0Mi1D3DPmC61sRajFhuVNTDXbFx1Ycn5rXHT+yPW8QjhkjRVvBA2Wqt7MlBEAlacn1oygE1dIsoR52XwO5bN/8kwY7FbKYLmKMkU3ZG1S8oQz5lcoC4ZnZKiMuYw3NushzWykk4Rjc+13TfBh/JOvVdyTnfa1owbpMlkQJNsBzMwoSpeDtVZp6kI2JXUJOLqC5DMaCa9wx1pafGr/Eg0+EkyRjYQu1lOsMxqiwZbqVLxCfRcYxlCdbvZbxHJ+AB/5Kcuor9phkXmK1QcXnHgwsm96aVLfVwRYhVC+GNfvWpgf5Kf5CZNqPc48jcVmlvVOiEXVSx4B7WpAKHKW9GkfZVF0ncqGnc5zVqgdG3pWhm5t8nSDCBFQLFk2Ovo8SQ7LuAYSYIMRMc8sCMW9lOOtUlTiix6b6I8m06ZSpiEpZe8bafeBL18N3IWVf5znqH0jTZSoCGNxPHl08YNtRF12bKKzzMKut6E3FymiDTIrSZye5DcDY15xwGVw/Pcad5I2/AzJ1KwoMUqycVaDsPXHK3g9/3Ikhrs2PaEnhQH+92n453PL40SVgDh5ZzSTAsYfX63OuCAgWR6euM/CyciWkiG5d/eg2AFuwv1P6KPZROZ9SOUA+5TAiP9Sv64Xqeg0L7ZzjjEEVCFzorjM9+XKcatRDp7gHdCDiY+6wu+0RTLlmtou8e4U2hCpXBsZieBF9UOoGU4kjaNQL6sIUPMFBQa4kDZYdOEWMSSbCAZA3LZ/1SO1RTpmSB5NRIHYPH/lF9in2Ni3DO8Cq86ezym7Uywd1kYu+aNg41sZWyS+FSqCEE4rvkz8DCDmCQEioKmFljSqygBPkHC6NaVm/YJNrVlh6Ir+FKxVTH3w5kYu7S91SMg1hYVdSk7QE4RjgKtMEsSlx06ZbOgX0ZwvD3OLYztG0JtCuCjUc2bNHaHBrQs88b28MGJOzxMvDwldvIX6Szn+2Ee8CMFFaGyXW84/G+2fITgymzILzxgDMqvtEhgxuyRunIftNpVdz/BROU4ZA7JgmOyJjv91aWe7X+hSIH/6DHEo+3943qXyOctpzJhvlhMMR+WbfXS4L9Ylh4VR2o3qXwNdMreJ/v9Xhc225qJ6Njbmj+SE1UvH8Chj9xbrlCBSxeB+KETrexgk9H/3EdfrwlIrGq+Wrp025unrraTDJA7eqCvY2TET2GFSaLUVaatjwcOb6geNzj8/7+zDzfw5DmLBNyhcymhEqKhP1xt2CCgAYDpqtb2xLjzYH9d/Ja7k5w/VvLjKGwBAh5uhLDkMwbRsWbTl0Vz0BXIlEH7zR3+U3DzpkHnOM1XvsDAiyW7GHLu8XmDiJY3wEG3hmuxdN/TNG6XbW27qBfRbZ2S1gUxqXhFTSfqjjMNQVK4qy1a+T0bvoj4TFNSgITz04F3LQL2Y+4/HYfm0TaaiwITvuCZ+G6ZHLzZHIMGEArz0ESzQxqedixIoNs8E3p5BJKwkVmfT7l+xdDkN4Nh5dZdjRaHJQMl3F8fyacK/j5QtLEthTd1qeGma4vwR2Bd1zaYFXujs5Ud1f4olAo19yfhZb7m0bU/ZksVwCQ7fKsaCS9H3Uxl6y0cRaTDS3cOaci1QvakQpHtc9EjQr33pZmPsMxMeHlLb0fSzQldzN2TQQMS6/IyjSb2YhkN8TlRB13CSTxh0Wq3aT2OjxyjzXrLD063BxCgGK8rhT2UKiQeg8qNBgwDg/30SKqNdJ/VFSfXVoF0DFvJ1xMHMJkb60fEWXxkqfa9MUuMCRgH8BiY/ocKG25fM9gOvmtihGLJOF4dp4egh/HoGpibdw8QaJLnuUACL3hc73pF+IE4u5adN7mbTUGc1uNnJhruwNoc4/gfHwnJUfc8CmFDEWCyuyB5HTU2I/rwHodHQBTjRP6bHz/uqlpx7bTwRtTNldmV6d1PogRBMTxLU1O6UCjG9qYN0CSMvuMm0c85fyWXShhnCBvQZCe/Pq32mNNEWQM7RuMMgtYYGjSlB0PyCK0FfCqCs/3fz3wVW3AJ/4onNRQKaUIZ+t89bFqwcrw6GTHCGo82hiUvnwwSpXyacNm74JvZ+FKiGVOEWaokOH5HU9m8ckzb0J/1bjxstyQqLP/Sdy83Zt2EhfvTlEI1w5PDwuCio53CGO8FA5rYPK5ETDSg2zwRxsMZom8GW2SOLqN1f5F4DrjmGu/izP7UbD2qRyBZ2lWcbZaEAEjSgk6eNfHtahg0COfEJdeZ7unC+A8H0zLqRGeJqZ5M2TEHtvDpP/GhKU+GXesAknwMGIHY25DRp9yUlc/cvg90GkOawVUyOUnNrvG7BvIZa2b2W/wzynuaTqlp8UHfqarp+VkHaTqAJ09iF6CAPj0Lqv3i6hPEW8wgG5LMKvERQgdl9e1UclfFg+qZZO12QWodSjwYkeJxW41C8VpklAMMnlxJQDFUyjufVL5vjy+/IWyAKrJ4VFuYsJvST/zED5yDzpMwT4gB21H24SPahUUMOYlMDb18diMLHV+98RMRbvwh2Ffx+Eh/Xd57YoLipeAGj9gw2lbGsg4Y0lAXz2UHjRxull9521cbEOuUkbY1xYedx5JPsAYlu3y1ekWZHEso4qSZEuZVdCqfAM/GBaQbZWFxfLTeofhC/mIHvoAzaDWjK+XElA7JX8HSkyFOesbCdq3j7X8Htk+tE2his32Teggu+uPdPjZQoQ9sC/yXwEAEIdpW7/xK3wnOmdhMSXYD82wZ/MEgSnkYWTFt37BN877NqqGwnRiVpfyQEEX+E5PlgOAcMbJj8rodjLjjbnhusUWuSwjqBHtOuB8mxEFV8kz8kf2sQUv1rGphDczWK01w+iJ7kmyihSnJ9/asUmYkWKMLOkH1zUmkCPya6G5ThEuqmq0toZUf/mOn4kEkvxJ5BVb6HlY2CnKQNSd97VWAIYbrqlX+4KwrE7RdUMdMQcUDC5cWoVtxjIzLckUsFRL4koCE+frzudcky/1grnQoPHlZPwy1KPQZI0Lic4aJtr+zpaxUNtMpAI7Qxy4zEnw4C7vDX0jRlbMnMqITG2L3fX8TYFNpvWGDp1c1RtawjUlmmVlx/fZtMQxIlAUPQCjMRShA4acI5l/xNfPl0zMwmpN2wSjK5zczod/6TNpqE/4aNJeApE5TPBK5FS/ZAqBRigbknEP10Fgj5yobDpO/DVoNZjQhTRS733nM8R7Ue/TGM6HsZ9z4O3F4s89CMj6uWv1P/ZanN501PjHwTGaA2ZgOvqcUakkWtveFgvDYQGhVeUOR+k1on5f0ddifpmhGRPlCiunsKuLZxnIkM9nDH1X53Kld6ejWJB90q6edzB/Ru3bxFxlHTpASjwObQihAuEkGWD94xKTZYjY0qXxG2sEQL5vFg9sl9fnA9rYDR6h6W8t59k6OPIIZ7a/bsNYvVk6f+N97Tf33UwqoAJjffourXLMDcISXoikyGGzei1nIM4PC2rfS1fQZ2QpZ+zQ/5FoF/c05KvSI/9ffFYv9P2lVPidNptFMws5/KkeyO0jP7tSfIjfO/5/4Vx+HzqcSe7V7we3REx8VseIq3oyV4cHZIH5HxrJ5ttP09oYtSUaBKWTZId+NdAaMJX8OwV/8ITpp6JK+n1rHqwYb3ZAv5twpMxOWUHbyx0ztNyG1150z5D98Uso4n1LQJ53tOk9+I/L+8Ic5SGPmgJ4fmGrxE9iButBwE0PPZomKjolpIIP4+kJl/zmDwMxLLXEprVWedcmkKWH7bJX719E8U7XYG9DxdFS5giIrp6ZZLtybJ1L42co+HZ2UrdZnbAbxZj8Y2IYGxWi4ozkxjy0c6MRQz+hTOrQu+hEXMw65aYYazcRr98Q++5N4Um/VscAnJk9+gNnJZw+OBrSL7/I088OSNfrVZqGYgAkzOOwRRKdvAtZbpi6ZUqNQGmexav52D0pI8sTj4Nd6UCzs8mDtM5Qw/HtEjqXKDyBOZUVumnAr3GILcY74gGsB5l6fGM5taF9WEoIDxhjsUPKb3QA3OrC533iwqoE3g0JYY1Btngm93eTxlmYeIQnF2EFZoEQjuWx/Yxj890NwKxah7YbyPwuCNLs3gIM6fYD8EtGoNtAg3J7xuWRyZbJSGBk9N7ySTqN1dV1YZuOyAlDNBSoQmq/QAA/vgDxxEzOvIwupMQFfYA0tD3cxeDhWA5X+w9J0eLZ+YUNdICcSTdCZBzWwjUHKTUbYXndh2pIsWaOuh6EO98z6IplxvGAjc0V+LypSkorzhahqvO6+M25JFsd7mXrj5kz11K/ISeF2AQt5NlV7QAwdcrewH1BCWnvnErF8Lp105WZpde1y/11ZW/xd8G3BU/AZXAUJQJAlMjvgg0q6GSZnIut7wvujO7LQULJmSskLPEIEytEXWFxMf3cj8LW3kj49+v0UIxZI4vva7ORpt6yXrcw4dQS1LRTkvRgU0eZYmG5FEbi6inCBJiSlwPU4DcwtJW+RRwDE0z/m2qMrT10XYwO1V0rVwTZir/dYxyYYFx16pY1uQiqxPXDMcTStVVVkxwTEPOxZFBZhOa1gtIPovtxZC0MiIgs+iNQbZQRqwB8P5C3KYgyxD/S91Yc4wFkj1Zh0Y7ECtcx3fBfvpye4JxDW1D4CjmZNDEYoN4yOlq5+mD9mT8aTTGyMi2sHbAqY6QbJ+7r5rC6vnpYV/UaY0Pgy4J+PUVZ8vGIlZKqc/vAzglFXvOsJCx0vGXW1txcTFStWozcsAOhQA5XKAjxupr4VzSqEgktuxBnOVbh6D8TLXcPftefTAzh1CLNZczIPBl+2KBbmXbK5Z7Lr3sIK4cHwEdm5umAiXxDU76Xlmv6TaAnfNbNv2YAzN/Io+BRYTZabxVJ9xDur5diFYZ4bBQvN0pRzWjkwvw8wV6m/T9htFMBf5GlRamvmoEuLKTqeEKNxHl9nvrgx06t5L45vRHyG214PiJdUTI19PvxFtA41SZkS1N0AAFqQpe1FZxbfVZhTHjsa+w2wSAutGxMlIv7a2Ssr9fLFyx1F5kAbLW3iJKm/xX7gol4sChJo9t2OkRWY6rDLjp/OcEHJYIUb8KkOLQfrIqH/jZiXjAD9qAVRUeNoACiMex0uxoT9gRJQL0jgB3EprivRKcxmhDW8jhEVmbIUPWDUu8pWpU2XB40iHruK3T9nzgqOxBLfeb4neQ24E7EtPkKgbNl2+ED6vk7z9szG/53vlU/soOy6AAAbOQCbJM0vQ8WSMkyGg9Aj9LeHLjuuDt72yGlmYTjCx3PBKKm7g3FrHo1x+pWrrRahPz+rfOqfGPAo9Vh3bO8iTLlmkmpjLiQANSiRtVbL1ZXLnQVXQcNg8SSoBJrI1yXuqbXaimqMWe53LoeQE7apN4Jhym5jFmQpq6v75tmQucCV19RKVHEkajTRPUDdmoNKacGkMXcNLcrCt3CMEpvoPTAzHReWEArui3r3qCMEYWNnr3cbqeP6uUPHGlvdBochJzMaKAZP3hDfcmhKbpgo/S6HB8PKCTdkVQTdcMP9m00wEMR3WviTjyFG0xWA2igfQ3eUrR8Co0M6YCbx38LW+Vh2yMdjEoTAsPv6schAD5fWB/k7fNr+1UYBkBT8NMv9iVHeYToeCwsz6vH4QPxI1Si62X55zMbi13W5oGnbsmMPy8LuyRBn85dS3xfqP47O7ZuHGmLV7zSajaOCqzEcSKJGHu5fqP9JJkowD2aVa0PCEzV24HbvZvAq+jBh5EMG80Uoy5U+S7JhIecXDWj6ok9lCKz3pmB0aSe8ELNK5UfHSfBf52R3PvSA5/UsVeCKo/OgQdDuq3QEIJZXycCLiA/HNT25bp1xOAhMJ549T392asshkefQS6Y4WPROoZ5jX8Kuu1jTlK/dVrnYT/eErACscfkFQW6jWDA/ebR2FjLbHlI37C3y1J+ASwqGjo0c9ZvLa/Be3h8zxq73RtF7tLNrGwB60QZqk8cByz+zPbDgOTJcLx+TlurWilyLetIi2uI3gIjnUrvKMS4UwvC3G76+vp3G66xzuAFDGtR/dX1sz0s+Ke49RzwjvH5xIe6jhf2FQ3RsKWMyYD/wh0kFAmX5R8PPsb7ZAkxBzrn1OcEqd2c2nWZunZIyk5fuwvlcBtpELkpAlCG+WX8sXDjWFEoEnIyBDQwPsVDMfMQ4eZJZm08mCWUWM5fUTJE8PQq1L3NA0nFNOOWBZ8KtPUKNDd+AtVSPy9j369C8tTqbjxBN8+zhgiVORXbMBJvO79zBMJYtFMtylUCxDRQMlXvtfToW7Yc42CjVuxONFqo33uVapfbmdFThsoGMOeLLafz8NupZY2NzwohPrVnbolHJGFtar3oPDRNAmrVqCYBoXyXwffxH+cZmouGIdmx/f666gDRrCIwCXSA7AAAABSpWcq6bBCPQT9lX9EBhTUrlbYhE6gV7TwggHdYXPJuS7I0+mp1RUViXqN+GU2V0cOPD8Zk24f1Rd3rIH9QEHxwFQ65sa0KSX0vfbBr26bh6IqyHIr55puSL/PAW1VRGBmUA+3zlj9nQ53bWhgdes7vU+DF1Bm5JclpJUi3mIWSvmHXQHQvLnK4xxuhfH8HECYxr6dMBE55sQK+RcARWLubdYMJfrhPMFDYJOwV1igBKMmQAc8tt7KOip8p+hmGUy85BJg1NBMD3J+LtNiGkPN1wjOFLEKBI5yV6HZ6O4JevRRr5bPybRertqNWYnutiaqha0yk2X8NgeLxs4Lyvl/BiVfT49xdMeEPhyZV+Ql59DwxyvElUk47jfBEDAoUlFBE9eiYjJm3kNZORUONwCvc4Dy9QQTcTRfw5i2sRyYYHYgjpItW3ijfGvFwjAk5v9/yTZ3gdjj2BewzCze4E73oo+8+MrNxCQGTx4Zr+mkbgY4I3Xzu3kcAsDo9iwwdrme206OPMeRmWN7+MvvmZ28ADnQ65FoO9/T3zjqgiQzLJeGcEDo87ScXlrBpoF7bnR1IuNizG5isKTgFFh9mwmHXnWtCbXFAd0cR/5Swq9otdqPY/mVKHOC/2zqqWHGrC67skc1x7z5CPB23iBAnK/pNk2ZxgMarU2HMDqBMfjUu3s/1u2ajXf08LLao+wu+SCTCNzu3B+Hjam9bfVrlTHUvVEAWBi2KlH9ixqCVIBviGqwuhgbCaEfnUPK/aUdfk11ddZhDunxvW7mvbD6DSXX1wP+4lsK7rKkrEoumTv7DbxYAAIjgEfDRJz4iqasbB2Djn91wcH9p1Dly2PRUDSabmcpdLO14MFAgKIqQ6AYPUzTmsUkatjBcZM7W7J0hcPudRgITJQ4nNM6b7ELWnIqOqT1W8HIBUjasaPAcWq78XR0afUIcz4APTFR6UBL6zXlzjdfKKM1gO4ACryKWH9tAjpOhDS8gog4+20t0NAs45Xnhmb7eNdhViCXUCan7JYDV5Nbml2UTkpSpueKPG7gQdk63O8n1U+/5BqAl3y3jZ8xVKDNO3MRYsgXbCmA/ItPGpOD9RD0B4RN3gq0/pChm3l78rN3hglDRN9/vwAZURm2onYKirBHcKR5xO6thT7YMpUH00zO2cMiP5JKKv4CIwzkxEOcGbA2YWKQloOjFzr3zAJlINXx6yI+iOEAMdAqJRoye1Fs+ngSviKHUsZyKg0FiVxhQSZ45gvRKk+4pymdw3wbo8q0VVUwAAAAAtghrFeJUnW3qOUcEhjalZ9dzyeMH124YVZMFM8E89imBknbempG307MsOZd4gSF5Ou6op1GmF1TGYiWKVQiqU0UMMFE6mvfSLLjv1LyedzDWEfVcDWtS1qBgDuDO7L8QSmYiRigBcAUcADy/5mqOxGJ62n6BMTmq38JqKx4LWwLNmRuATJXg2OX21YVh6ziV7LDmPn7WYW5cTjyP4cf9yzXJVvfe/qLdd0XDHG1KNyS+JZ6Q6Q3kBrXICf3JLrKG/+gsyJ8KpCaC6/oHrBStksjS7KG20aJAdvfArLk+HZsCpkTUMMekVJIva/aoITjBKsjZLjBHR83a1GqgLEXNdQp2EV/sbaE3FIbtr9XBVN+aFlflPMZpLxIVJ4KZAxJ/XqV2mwojjLQO0EAeqXX7N5ltjjgqb96wO7UZxxqyUyTXTAnP5Cn4KecbxtdaxQKIE31iG1Uni4AdOivGbpc7vPT7HqfDjUTbPxN2irwlth6Hfu3BYKfkZu6vU5Z10mTkH9T4ED0lITPnslG+U2380q4m89cxGn1l6Tvk5WzkFrjM25Ra4MVK29TCZAA9NpJntWxRz5wZjlYCAgMXaao7f12Lz07AZV9fq+leg0cFkgwdzAKm0noConmb+VXsP714Tvq8pfoDzo8SGBKVtjj7R9T0BZiV6rhi19eD0YV24CdBydP1fu1lLK6+2PSntD1+SJjWQd08loiwsAJ1wmYHBfsFjUpQzpXu28zQvCCv0ulNYz3HUAdKTZgb9EEZz7mK98Uw+s/YeXcRcoZtVtBT1fq8RB59i/Wt4U5yWzxWwSgXQS0jqtXPX1bzkiHd/UPb4RQgKlR+3cn0+t739V4xCEgeMYs8ICiAo8bmK4uChpC1pzlfmrh6gqws6kTblIhifi3dC45sG+JMJXsCzbuWZfABqnZk68U2Pg8PYcmjIrlek5Y8U/gNmQzPi5kqu0Q3RwWuptlGR3eWFcgpiaYxGj3g8vRGwLlpPUT1MAGMV6v75kNgFiy7plOEomZHP0SpEqVMoLA4DNBt3u6WI4qoMLfIjZMQTHwLnvoVndxK/t+libX10gs9fFyjSphgZso9mNoB/qj1rtvrNUn5offlOryfs5BTEcyOXSmW65OAUi0F2JIdqxmFpXD6d6+nbACB3D6xwaPq2f/7ANnzPwr2jZydtP9pajD1SfQ4PvTTLj3dHVrOVJJzlvhuiV1rY5uhji+P7RkzUEssNVwQ7ZDXOg7zmCUqBGRXzCmVJLg52jjmQDM+Wg2FyXIGe7oTYxDQvIu5d0rYk90AXgCXPT9q6m8qpsCSZBzTqMunNSEHIbHP9G4OlcISXbt5T15AZcSINrsPnJHIjtV9XEbOOCLkkaREnrBbDY6YMLtqvWeAqSOpIlIEy2nVMrNhXoW9cTylhyFAhbBkAQ/92/hiC2O9C/Zjoqr4kPnf1sH4zy+0RvxwfBB349lvd70xfMn2sb2j9etgNvwAc5wCUIzMsKaLGDO3k44oivcQlFJHrDnfiD8nERH4VfBD9F7OXeHSjAfPkqSfAktSnme8+5EnJLJl9svwzqX+ZB8cfCl8QuwEDPBbzStjDslmbNaHAZ7J11CFy655jlQDQo9il6VGbki0+i8jvf9tplDBOSWT3y1Wd74EWnX9wu05oxKDN2iyqg368ETqMB2t51AOXuxMuPbJHiVFLb4oCS+/vz5weO16abGbY0CS+K31rxx8gNGZfYTlYsAbWtnEnipbfvj3dadsRvlmKhkFslsORnYtiOuT8adZ4PV60CWmeFQ+V0EiTrya1kXMH4WjPeViB4kTBpWYhhRLhtlwi48aAbQLYOtX4pk+xjpLHLLNYFECsVFVkWXkdEzO//xf0ckDfczPglYpb/u+avZAUHuoi63WO2jfb8cXHccC9lbbuLeXSyO3AkpMY5Wlkp+BAfC+otzl8IhfAq80KT/FTcREB8W0G0klQF9gNGg4xPodRgb4HM68Qx5S1pxyDX28DINKkI+Po5gRyJH83mZMCYKebbE8ci3/I48PkAVzIu4xGOwz7GjrrR0fHRxAimxdEXTxHE3oIxg7QzXiWARzexvRz9D37glVswCl0WOKg73uVcm+WF+IpkVLNw6qKw8XEWGepbXQL+LqIHOZFs3BcENdVGtLZcbC7+Tke6GE8BDz/8zle3ycUSlg9rwYDuKgSj/mHZqYSjnq/Sz+SzHGbAxjGoypMwIRSp32pF8TvwL/3X48RrbjZImlFMYRRs+B5XfpVNSiYADc2FWll56TqfomkwUxfdLjrf1gOGHHJjoRacSjfey4ZwVYxbbPshsmiwsVL23VXO5v+PIxXVPpJj3pMLldB0sUxwapI6X4HS/nDpFdckrE9k5dTq7klg2D0pR6qNL4ZcALveX6svlOZIsRHqT+cRTB2WFak6YHlBNcy2HlcMNYQ+NKe4de3fw5hCcemmiKQCg5kzX+s49eJtts6GZThrfXJWhphPEP+dmlz7P0JmkSFOWU021TsdhA1pG5PPIb/P3JJUaAXjWPIioquv+RwFCCx8pXOuI/3ztJFCsXjGLJlVN+enGdsSPA+wQ7TX0FJ/LEemPqnfnB68vneX2YDeWq0FjScxcUKa6BqxbJfWb6wCAFMb87rirIvgkHgCSQ8vuS03JAMEWQMheiF3jKBibjZ03esQK9UgneVziHAr1l+EHA0roh75PM+0RvLff+i8a5PNWFz/FhJPU9/XPmjUXtEf8iciUa9LHm7aKPc7O8d6ogsIrdRvcM6PK/B7KQIxokKJIjCnYJDqOFoD7StL2nG9EgpQaWrV7gP23sUKgWzCZaAOo0lTx+teKGfN9WbtEXtPYm8pqzGqhAx5ay0LvbrXnaX4F/Iipox7CJUTRyagrkzsfQLskF0J/yb/SXZAksZIJTqUqQO0RmR/2f/dVAuqE+PbymaJDXEy7Xr5pNlBtlZbsNPI8Ibg4wZSnMecMmUqhmxLw7A4LZQPASdcvxG7SA7+rDZoz+UH6tUC3T5NhtBT5q9SIdT17RGsP6v/C2ZfaI9zjjMeeJBE+rKpU1m8QAk32hJf/46fZ+VWKLCr6vN1z51kTDu0hnR+MWNoMPZh7bdLOzVF+W6KQFiqGPBq4j6pHuHsRDBQ2FBuQ8rYAr4z4xvbC9Ub5deNJKPkdsxjr27vbOVL09h2TzT0D/iDdV7Q1VC6EnfBzBwLHI1wKRBQKmNBkwm/31flw5AKA4UA2JSZEgbVJr5R+CtZb164JQ+HPwDF2V1bs5d8ZEdH3fA0fAy2gDBJjInwcgvsHryoo2xCJy8y5FT+ov1Cnql3ifjyY29tWE3JLXIjgaxdqzPSyRTKV7HlmLGP2SHoIgPyGdCad81uXxHI45zx9nHo4DzGiX9h4A9wMu72uD+L2nuR8dcxu9arUrE76EXtdVfuae7Pw7XABjwUrH8KkLOJ1AFO7W6NUv843p5q1avAMPbvmDhvd6WdcAunrq8Lr9jBz16VA/1cXfNZWzZX5Dhip3zFE2KZzIUW0olQRU7eJZO4JgB8EtGoWYza0CbVMGkHCk6JGKAyroUvJpLX2P0rFqJxILki7mR32/ITCBgOHN4TZYWwBb7LhpK1ecg6PsQ1fZuTdBmXFobQ5nNYpSlQVfo3O31kyMpE9liS7XxNXdsTAKhj7KD3kA/6MeBHnqQ1gCoWe5wF3HnHGKsSRSrMu4BwyOuOnTmck69EVOG+q7krbyhe2AWGZfATFRN3v8d7GzPiLpGgTum4F39XMexKT/kjucngB2t46FFYGwsRy0pzg4aqXHFRU6nMmrNFI9KQezD4j9eT1QiIFPKyK/n7ohHtRp6HWpqxghjWdkLXxmAhfRuQS+71V0MzK20uHbv2OfPjgazqlOeTpQbReyWVZWe2UMGCtEXX2OWDZOcPPWXn5qg0FBFYhb3dYAS99RGautOZba0vact+Vo/hiVzy/5bqZ8Owak3+YWssiTiYTv1J3WY2Ks0FywCWqyiDMF0zU2nPlhx80I8UUus6fICSTmmTPhv77G7KWaJBCMRFlsLL9nGKrF4IH4J4oE1hn0uWfY0Ucesuw2AKWzHvohHL+v7mkNVZija64qT4u8gzu5WR+02NDj8LE553M6POOFRba0Wc9Crf0qS7IPsjKPPf3a0sGxD727LhpTGsEGv60eRayfNzIe3Ku22ZSYLm3R5SN85YVwL0ZJjF/6SQFIQXcuTGNw77sbbnQKkRvqjeS2jqZrznnC46xEWWmIL7B21hR6eqCh5kSTVqLk7s1KTGCwpK+vHmvN2I8v62+WnKaq/S/6HkBDMqD7mwJdhh+O+8K347r6yJVfugzCKyDIzD/qmmTQ4iKRrjf/kc5O17rYbZYznFqVCVzHW2nE+sROat/ETPYUblCHhmohH1ONp3KRRz42ETajEE1UQHCe6UFf8WYcDdDTh/Qnb0oed01BGh9dIRnIrzKKG24MfwNF0mZH12J5dTxhA7jb8sOjXED6W/K+crCvAJIB/fqXlMREk7m6GRxlDtasdCzUabp7L683L4em8xO+bMuGs3OGJtB2mkXDJvfg/G9bwfjZPijc5vK4BURWkqcQ/wbDqX+/hgT1okG/wT0K++mgwm33Tn59TsgagV8uZ9EjwhpG4jqDj3u/0n8RuaUUv38e9tGlJAnMNCNV2EIdPZCTS71oiibo+Mg1d/MvZOMY2Pce8cIGYtPKze3HdnTf7YjA9E3iRw8C1fO0I9zPvfR9CE17XWmrBrGsB+Gl+DOrEjrxYngHRGp86UiCgELIEYxnUmiwg/W+W16chMPSCgwGKHfaZQa4oFzjWjy815JyVzZ9gyjdycFEKtWQveJl+0LISIUV9EQU3tYk2xePH9agrNiwJdo5oAkrTL4EPToO7U2s88WWO+PN+99Fy2HmZLHlFba+HrirED26+z3FyXDpBc8oCNWSvip0rTXt7TXXvth6kfzCoeMdyo0efrn/6tX4eG0Kna8I90AK0tMOitgajpArIHjACzAMGbtRpeX91xVevMdFXflKJAGVcXM0sIri/VBDzVSrsoqzuxeID21Gf7lPpB+LDK+eXVdhm85pHuIu4aHAKuyvM9rQJsGKEihwPSQtFDsg2VzOSiZwnsvNMaCfpnXoe8dFmxg+cUbi5V2C11Ka0Yg2IFlolWwJ/T8QHmKiRSPk//h0gUt+TmXSxnh+ZjYTXCrQoIaEiHnp3cWxcmbPCldpRQhEL64QbkAn3auYLyF22pCopAd6CDH7WptPq3UjT+PjDQqm9RusT/Wxfoh2B7pXx9eJJ937RHPuTd4SRb5WcJgXg8X7RjLb/2Y3/mYFcbLfbGH7ro0xEVotceLT5PrM8EJV09wZHCvUm0qULEu3e8wmeo0TpGzb4U7kbl50OhH8N1ppW4jN7Du1w6VYx0PxFJR/58Wi7dOiBtQHibsjjrMWH8JmBrGwKzLYXJ0rdt280nZAuAdT49NNSe/19XiEDqhtNc7bw3RMc8ERT9ISYAL8OWA/UCePtpCIX0H3tZgA9jTaH3bRkOyeFW4LD9A4T3gCj9thHmY6X1r+GCCM1gAm06cib2st8LytWVxKEzNqFJNh7Tzv2CkupdJS1GneSqedfShbjdGx9NJIcd7r0dPI/nizCl4Oq24NwA2/D3vOeS65f1LABCEvzZgr7/bqn0rChK8dWLfyc6NW6lJrO/6rr5Gt3wCCnN0uHJOzse1Hx895aNVoelT+0S4vnhZOWpXhNXhWdG3MRkCz6TW58fahWCsAV42IxTCiBEueWGNDujj9wOIhpfIACfSTWvQPBHeslXmFKxzN1P4VB1ogiaB0y9P0FUvYxShJGuW+991gF9RMEGz3XT01lJjNpO5eCVDlHm8zlUR+iSNF5HJZ9VI9agH83tmKVbG1pOoNUy0bupt7RLfcQAPjRhb8N3H3p4FJl4yB5JzXIq+kLzMMMPVZRd8FimFrA6Vxp5eq23avGBE5OqfAxhYOnZml8jtcC6KLxHvcNg3Hcr92rpX9cQMzI3x+g5n5KqJEq60l3ce5A6WN4T9N3yPbkj0qH9k/A1MRuMCrHng74hzAMUHQc7ZhZL2eiBbUN5w6eiPivJliomWxIOxswy3p50F2wa61ZkkDryMUDZUKYGkb/w8B+uWfId38vXcOYoYgXhjg16ljz6drvXpCCW89kfrQO4+60g9mR8z5iqC7b7vCQn2TFJVqnK+hP/U3q4I2fMiAqgA2Nuj4uprgZjkBcv1TSl5UxJ0eRZMSjsDYWcDHFUzgeyfmfrG37vtggvwWszjidRt5oQEY5lKxALhjLTU6001IvbpUn3lAWOvNQ9MWPfMKBN6TsOAfof3gbGh64YSGrUfD/Byx7URPpWKN5YiRu5YOi+s3+TwpXaTNy/6JQvLAwclbPtsqHjy4LMNrIe0GfFUyYRiwMGd+oU3iR/y/QC/qleJr5hTKmf36j9KX7GklMoYOKwtJIx3agnRvAlgnWOUgmOODFWa3oMrD6SwSejlGTBblbEqlol0lHPkI7QJKhlSB25dzDctDFvUiKj1NdfbFIh7xkb6IKOXVn+fgwTQudNbw7Xuiey4hbuiALsXxUmjGYc1/b7e51hdzgPbg2u9vcVITWSqE4fvbtUIcTSfae0hvFjpfvY5cPGXXZzSbQNhTpbrYSp68Xk3E3jO2g7RdDm7MNcASvxn1Q9a/L2CQVPhww8IHWxcMAYhFqNhUZLdaGLTo7vUz9Y63Ag4/sEi8xPpidgaCR2r+ec8mckqq4FN7goJqmk6I1u621xJ/IMuxpmGQxtA3wsUBLpcHt3bDa9qglrdf/izRW/UDguvVUq08DwHP30g8aD27ExuzyVUuVbyNQN6bKI5lwDAqNb/Me0cC/6+HUTs+rHfGRWNVJSyp6ijpaRv0jDIZ1n0IwEiySx/CTKU09LV2VYoh42NlTm5DASvsR/1SSMh6OvPiN53JWnqReX5kdbplscOsiV+puxl7Qr+yE5wQ6rdpI16v/Z0vGyEpGzynjC4820fxt0xibpr+/wI7jwvndunOsmDgVOxQ/TsVYBmdjzn7g0C/QrBOlanjgVZavyqmyFfLin1hi/1r6uzqQ8TR5tNAy1J1uKN5pBMGYCNOJKMZGuVgEQPGlt/2yAy8XdQziiqWo3JprNLBLmw9dixnmHDfBEe4KCx/jF9HNFCRZ0MdyNR3M1aeD2ShdxPssObG65OxWMroQWY9uF8QEk2l9XKDEZyP28vTgVozDSVRJsDf5ut9wWbLjgyRjECSFxe6KqHpzHEN2fz9owU/naZE8JBF/yt/3KvPKJCeW8eUhnx2x66uhwwUEBNS7sK7ks82H5qPeGttdQda677zjlQCkrec9fCX42h0yCVdB6XeQqaA6/z8yjlfJQmWiXXg5m6drDMyHY72iUYSOghN02iVu+i/GZ/t4hXVQyI5FxBB4lUK1vGYLDimV2abMBhRcoTKDY6o1gR7uGz4f8E95PrhqAgTUAoX1FuqsBBdaFlbpZelGwDMQ8EIcdi3cBEfUA4K1PdaDXpFMfcRkPeik74PRHH2Siri7ME0XCX2WzLSLlhqt5lPqqe2LMhdWBJCSEh7q1/b72gcD+MVOzrIR34gYxt/qGZshw+HT4HoxDdFnrri6cS1MeIGSjMT1x1nziEi6ZyFv/0yVH8ad2HuklFHh2ahoPKjfVFl0BeDAJkHK3hTWk6nl+YJeQy4sg81xceoh70tHeVXPdU6mNZ01BNlpAs7KTKg1oHSRbKr9LkQJkNZgPWSDguH0N4NU86mXyHMhIFN12JI3zH4XTXPY/FD3WRZFq1WN/n1CoUYXH0L3hc2NhC14TYAKRjrHc5PSfY5vT4wgMKfNAiDUdr0cW8pmiZZ78Ysb+zZN0vtsv58yMLGynOM4KNmHdQp37Z/aJRg0FOKV5LV5aDmAtYo/rCrodXvd+yi8DtKn2r0OkDtuuLBgmw5GvSD4vQdivgcXG/znTMuRTsl/DpLJTovKtnlEEBNheoBjWJ9ncF/dhBj1qplgNvuvT3fL+oafmquV7BqjIfrmxn0HUbi1s0oLd0ZerQV9otwifotlF1Y4ZbHAwq424rSr/ZdoOUmYKWFsYQZFHj/vcf2r5pDxEukww78KBuwJXEnByBMPcs8v9lU1VxYQobF84SkJ3zVuFT0vT3IiKTeRy+R7idWoodPUEKyOrg/ZBsuARrqrvIilPeT0DNX8DCJiUVaS/J42MNtAE73RjipAVGKRkRbvHix3A7VaZ56etC7hf4hmKmjD8vvao4s4k+8Wlh8mllGjMMbD42j06YqHZibmd3hv2yAK+ScLmNUVNaf06/IIsq3SnhwP6c9PgP9Cr70/uuHGDhomWRKiOKEZnkfUFl+JFlQVeYODktKs2XqTWdlaUkGXa6CR+Pm9Xk/FYKZtLsbb2A3QV8uXibE8A2h/fXqjNfSiPwxTFUfLlW/i5LxvH30gskQMlVZ2uQ6CZr2votxp+nh/XqArKvtjNjrM2QDa6LaptzaUFEdGfKKdgfSFhelc3oK5ajMaD5EqFOFuP8VIQKTUbQaDE1fXbYIPaM8n3YisAHvk8JH4vsMB/ob/wSfGdCzhSqAu4dmTQbSacZVSmwc5RwJUOADgkwrglLhBo+DiLCoY7A/ubYukkEecVJYrfug7yJjCipJkAz/CGggXia0I26bzWp5z3sz/Rm5B7D91PpBzfatx0GCEiTWzc986gslaBBX9vzk6SdP4UcOgwaGINUpLjranAV4VX35l9yj87FdsFd29rFgCPHk66BKOxwkAaQ2Kn5rx3q0QBdUoK1qoCmY2GUhrrUt+uRLaQy/H80iZIOTH4JxIQAz8JnhTxz2MP/jmz51oSY9UPVykZWzG30JakTVsUZK9r9G7IfX99GyEjGHQ3dh2khuTkSW+W8GhJXSy1nw284tZKsGkSsZzmJzvh/XHh0bRVXS9T2bqu0qtPDHDYWPWvcVs4P/4th5Yzfgttuv8Esv5UmDs48tA02d2wieMCgTSenwvkVtWdxTQR3nPzo58t1J0SMCvrMdaG3pFCBzWrDNsTNqFC7WnG0YQFA/9/Cpb5Cks5h+HIFegs1NLRj5kbkjaC/Qw+FnmSInEf/3GFjSN7M7+jBtxYIErTI5l0F4wEvReJZIiX7FA2nnVbd+YOV6/szaA5rmua20TfmKnEuhwpahdd2/UQ5jkFtBwhm+R/A5GHTzK7emPpGVvdFLdw+jS0VLkJedYFj4OlAytkuxSDyk6/QJjx1NaWvR7HwaYFNcEPWj57SIrtZhenE1jLge/X0ZBAzuzTh1TI7fA4d70zD7vyPyo7YVdreAwBqRbPXLD5KrhxUkGjpgQVBrWM0dWU+cRo5vInPzvdLkDpwQXwpwIAs3xMSUWC0KeXhmM8cfI3zwEfa/mZHRMyPpBpLeybdnlzysCg5+5RAzU/HtZ8Ya1jkpW1rDIcMHsffgb6v68xz6dAunF1UYvV9S3sxXsJVlWkoNx3QShWDmzNtlBz9xvtu3XHBL0f2Q8+M5nozCAHrH9yk4WavkvwCFWhX9O3VSkE/ZY5aJtFVwswO+9qILjODDNhBhFbIt8lEcOtZRo6UvWIgGnOvDo2RGztdYJUbxdHvaQM+hD6QeabWJ0UR8Mj/++qaJ0Ssb7OFJhLeF93XmRjO9R3oM3DOu6yzvCGmpAQHunqmXPYxLy6iDdDk+BlBTR7XWBp75bceJOCa+efoZe642/Jcr5Ckfwu2Nkyq1hUmek+/W5D0MSKgi1S594d+LeKvm0EAEyyPl9Hi9Ade+ogDc9ymHtuFMGysfq2qIIdJBdwTuDdFNAg3Uqqwz3wwBAnqonB7Oid7Dx4OIhjWqG/pgPbvxIH+psl6ypDxNRFDsnatjnoKmystQCfOjqqc6e2ZJPrHaYgwDpUpKkkR5bu6tc4bD6Js3IQ7a7LSmAhwCWSPJ0ZFSULMNdXD6k8wgpu9S17ugS+QkxVjV+vEPbLsWv7FaMo3bazthht0KNLVjewLTn2fet9G7E4bt/1pLnNrHHQgzmHuvXLfCLJ38iPcjkeLcqBIcyfhFfd7U/z6lTo+MDB0wCC5T/J7WACY0s6MUxrqGndgX72di/Frm7xV510yUikvKQq3ckpwl8TtQ2WcRHYFbZ1aRgEcMY+i07oytpdco7QhIkLtD6G2MT9z3sjxQFYlkTT2mzSiBcRZ2zh5xLZhfXj3nl3/1uLnX57oPo4Xh6z+a/9cfip9EG1X/D6aeF/NgInTiVx9QiP+R9h2ZtdDoOVWy+xXPSyA6BMa6lROQSPFpdw/tkoGwm3NW3WP4Hwm0IWpYgiFMU7QDp826xuQXqWXTFLF2bpioE4ZJ4bSro5VGVf1NU1oJoZEzgor48ldt9Y0rA3c2/jLhXsWfBFVFw6/w/zK0sKoGlqiV9vGGuMk3ry3DavCy481bslOJFEhJ2bah6TE+6I73kgVsje0XI77wbMYyWBcMg7v+EwEKDOvCN0oWVRW3vigc1XQXIx+H5v/bdEZ4P1alk51t6ULJGZvkVEExlIt/2hvd/AT/G/D8aD08kGm3UhxZr0K9qfyFxwobY2QSbqv8mEurdDOHZ9PMjio0N2/WptjGcA82QTLNLphT82z+6HnlA0vqMsq1BgPjTNKYuyh2RDpC9078nvGQ+ZPYk6WVtmvm1uBOh+Pa4c5wDM5X+8tz/gOLT05hau188KdFItR8X843ja7Ux18kI3cXIyGTTb+qFvOwWdIDg9gHlnk1k7CcThmVB7BBtV0m9eXXm48w9c+s6UrrLoJWBMNxp9fSbYeI1oMzZ4l0ARVYHnFCnZSK3y7s8x1h50pBVQyz8kax0hwqmi0+oizs9F2GMEb5qAUk3sCbOQZjpyU7F87c5qUZsSLeDFt6ZAVkqqetFmzu3EwIEAcgmr6iVKAeSyz+dPvV2UvlH/gzTiCyjbq9YVBaq46AltScHDInaknMwQqhoPpk1/Ux0IotBj3x0rD+X+nFPoRSh6YcwWACeD2rrh3DT2U6CWDRx5qrzzHtbnSRHuSr/+vaPzVAADrYxigqqPMiurW1gN82CoxJVDes5PX0CY6UIkjS3IGiNisQQH75si6sBeFEMUcnTNA/G2qxgWWarNxe7ugRllEyDbwCu63RTsCAeyfPcTTtD/VVxS49EV6ub6Pm7X9TaYfixiLHjAgaaHywtI/O5jtFqRezPwfkrzYzji85j54RYMq+R70H9WKtYMaz+QtKMv08v/aUhdrJymFufJF0nUse7IGzmq15EOO13oVqtEFSc+4RgYG//x/n96UWhsnT2kEWu5ztE7M2uWxXWxAgteZLLke3OYsPqad28LXLOzRV3x+WHIZ306ag3d+r1GD+n89TBx91TrmU/CsifTtJr0MWZEVCCMePN3Q6TIZhGDrilu8rTFGn/q7lFYJ2+kOSWEsgQIBdEWeJpNPd1kK9qcgQg0RRrpxJPdcbSz1Ah5nF2LB3Oz+xLpv/r+OlNq2xML1fSWO5Za+Ob88VVNevn+8dxvcqpuGRTAx+FjSLUZS4gm+TlnRh0vqlI5mCUADFRxY5ncZSe+LrmC7+M48xr7Ahp2+8bd196ILANfoPolheJsfYtSwi2NjeSfGPm4UhZvPfYG3mLukXJW7cz64r11dBjV2Vnk9udPHgx1THz1Qal1/Tyz0AGRpJzwa6C/ryFZU2g85ThfUlTNB2dSu48jpG2Rmn2wZ0LeyaXW0np4CDZzZTfFGcuk9VLi2mxGRmNlzZ1Qn06oiUe0O70H1TsF/0gGJiuvGZRGPlBzZ8Zv6e10LIvFMEPkvVUf2bNhHnqIPey4gTIa2Jvzf9/HiI54djGEAO5c8PHMwwHbcDRO0KuP/97oOqwm/a2g/RfxoF/+4P/rJB8tiJZ+Lf96+OZ6eDCckHHnKU2bbaserlu88yVkvwxwQFSOcw1olNPFVo/QqWdOMf1ctF6tzSODEEsoZ+qzImJYRlnyHLlF3Llhjmp5adZ8o+nzNvec1Wphwkhrojf6PbwXtFTU0SwNYMJnpCwzVLOFwY4IQ/ecJHilwE24jVXgGQVyLhC3BzFpXHHytcVgWQndtGkbC4RKy6ae7DN5PC+febkpIxLVj88ZztLTUhSgStASxLDeoS5D0bBbl84B/UQGjN9M/Kyvqm4xa+ZQLfKzijh1Av9/+KH7UXxfV0DGxGoK086qc5aPb1GmmZlj/sf6t3yM+zKAr/2Fd3o0w1zkUftlbgdhTzSO8e9iXe/i0LhF2PSQq/wnHErJKpW/yztCVP4z9xiHKyXPhE916JFX7eeILYOETV/JKhTb+ehKLlnKir8BnV+Go4hOd0V+B46/EWP+QIvDVAaQPqdGY6lcEju9guLr4W8JQbay/+rU5kGwFVWxgHzommu1aHT7zS9JlDa0xFXMct3WnLrGO5gzEUGoQKTQaGrIVLbLFEO6bsJ/O1vD9i0Y4wPEyECMIAAACy+NJOPi90sC4HLaeBjBjz85+CSCozL8H7OplTBIBtTUuZqcPLw3JqxxUVM4MeU2uHf806f9XiAo46yhOdwET8AhN+tVdC2fBLaxMenEgFxo5vuElpDbRF1ERftcJyWVGIwDlZX+pa785sErJqfXzh0UA3z99xiBgYjcfdokHDXl9sJEcUq7qrlyaBByd0KonEeODykMuzRbokuEVFEKRQ+JBdEnlEdRQT0JUoLgMRQzs7TgDuRrkE9xI9OIUIwA0JRhGO6HsmhPHYt+PXLDziOI7pFHTaOEe2zwziBLEJ3dYmvXtQHB4e0un1hYl0HqlG6VVhF+e125hBZqaXvO1jfUZ0vnHaDNSIj2HYsjlJXzB6puqXRFVajOcwVMVUMf5KQf7j00yAx1/pjHWCx6MgiU0gawTTLsTkSne9AyFY8+PoEUWl6CoCX1alUUWfv1gQW/r7zIe1axd7NL9w1BlihEz+Vrsp6jwTTZ/IFRbU7mwnm9AAMR5jeyoTv2BSbDXMeunvbrcDngIE62qwBMPDpq8Mf6QFc7LhO1GMnqZYAuzxP4t0sa87bRukmtbNtADNX3ktwp0g0GcurYqXwOP7hnPDT32NWqDakN74IysmicnpO62DzUX4XG2r3LUZp+ZVjnxXQ6ptAGZVEvNIrz5wY6asW1OczRKxuv25V08vfGwackCOVp/BuWskIm8C1SeRuPr4WcpaB+Zql5RlF7I9IgurBW/hmj4HQTAN6mEGqeN9d4vjid43gDeJNwyoBqFYco7DDhAQqekzKRvcFL0LxITeicmDweng12FThShPz/nd9dvhXq7mneiH7Dv68IPPMxodIcYRiZyd4XX7IcgNuiiBEvbF9x5MwMLoJvTN1js59iZAb0ycu+vwKm8TLg3bTrBCBqSOcreplm3QDhIpeke6ygMmzCdzXayoitT+nQPcOZVTI9DhOpI2UVNUNqOK/yLlJqHAskQNN1mhRwclT261LTG/bf0YngYbnBB8SWv2u2HUSgzlDTIsbwdoCoErbkU2tkYLjtlowGEBIKwVQjOdoGeEfR1kQI2MTl4pgshMhOYZiCcalNd1SOWVUk9oSwLoiiOfrVUTLGAINBN1xld/XU6uIsmHJN8g/uniiIZFmcpbVNzurHzReOFxIYSL0wp7Xjc6ZSSCXDc3JNwrvQKC5gpxmxaubjjxM7YrYghWJEU9+wR1txA4LjAS4ID4x2kqHWHAaEOsSi6zSLo3+OyAtblVG7nX4k1FjvzNB+OOqK/vLk1bCx6QIDmel5X/h4N4XmWtqyotLz899jLSfOEKId9h287igZ34XhtVePn/EF/+CT1oyEifNyLm8/EWJ7FSabdc5c47v2igbv5IO/aY+mLXHBDRzme1skupgAozRvQkwV5L987T2Ljaq2qSjWpxVgpa7NBn3izIHPJ8fPrb5NFl/xbk1eIvtLmH542aLP9pcjAmG3ch1ygNIdhGKUTp7wU0yBixILzldPU21W+bSeWJH0YD7ZlhDoNkol8VA61Q5a49gHSLOkTV32Wbk5ZncsQo+W96qmh/i5iCRhE9kLV/iVjSncIxvYd66Rg0lbssLuweX21Au5E6LYONPSKlQpn3snG1uidDosXdDo2HQ+BuQBr+K5BQMTDbMJa4oIQTjWZ3qbxaLUTDqgNQt3Jcw5qmXiyJvcV+7+Pn3gb6KQwHpNqShK1uEwa9GE6e6F3tkLvV7uiZqcqBrrSAHp+Eq/VCTgj9HfnXhTj9ZPoWrIhS8O0lhVthJOryAC/VpNEgrvr3VmqInHkU2sefkNSm6Z5KbsiaFUER7hbnnQjTgd/c1joBRJvqY3XzAMcpJO+y/bcsTjojNuuDIF96REKFC2Idh8vS/0/7VwBg3gR7GC2bdMtALU2a+N8WwJfEjqHgAGIm6YaGzCm2RFHqIAOAGqOW+6aUKAhJqrgqCd8wi3XgIKJmgRzqtM7fiu6zgK3/JIW6KVOkOqQYgMZYpEObe5cv+589UN0xML1nGEc7hjHIxj9jIWWuQH3lWnhiEJ82WznyCXZH0Rla8Z1adahPFvyJmyYJR3Sc7An6Y5tGuuPWGYh4yaM/rV8jozN3DWF4L41yPBKbr7dSDudwORp9i+Gt3usdF+omefSVlDgg9RkEIOcBEw4Zqht5ix9ymBOiy0OQMR2wH0fudZBVCxl3FH4SpEIxC+8PT0r3YgHXFRWWJr8Xipag5nE/ZMOFfqPJvQwbvoTraZ4Mbm5NLWBwj2d4UtJcYJAPXzmg9TcKjxxTVGGqJWeZCM23U0mu2lcrgOwln6NBex0UbllDo9k4avdEc1DnfKGQ44bPCSrMXuAE0WALLlp01ugY00vnL0HoHYFlEJpHIxKf6HxIk6p65RJG05Ks84Ob/W2wqzLh7ailJ5IdOPe2GT1zdY/79tQPN1W5zB8C9wuR46+snQGs5BdQZYUsDEdD7ETXwfB6pogkJy8kU4QvUMutqgR0VWDs3lD3pettulgHO4mFf/w9v82wL711fvtjUTfxO5H5nxBlk5Sd2TjL81bvsKK2jhAOqysGzjRl15LHCPkVYC0+D84pzTxdRkuJN/Ti9irdWCwJZc1KxxiNdZ+8hNEp8shM7mJ0Fg4eDBcGjCAhBjyfstm2yobAIqbr524WsZDWVpEKMSnK92xQP3NHpgnMxX91p/EOQ3PMMy2u0ktNsMhur7dSlzxOxYMFIaxbiPkhG0iPz0WjHUYjHqrhluthGRKNVQhieKgrP6/n+dyKRZ7/omuev5ADZ1+ovPOrqbomH3F4Tte57vdrx7xInqKMUcnVzsp+ho8x2HyzGpb7LDrbjNmZta0PNgNUI8YI5K2TpcYRD/CeYP+h/IsQhUgDTEFfhvQDJU06jRtl3XL6EWOHmNkrNxN6VGEmo4EMg46FiQO6iOpYSC0BSWY/ptdEfO+QJwzmlMNl+Kn+p3XCCYc0gPjzPLPFNp6JyFSWRpYXMunAArsxoiTDXtZVleDri2uBL2v+qlcB/5CFpSxq1WW6PyIb21iVupukKqnj6DFkWUzdNWC0Iy3YJYCF3K9zPt/a+eURTmporloUsnFusVKN+KgRVgrpAGJYVwFTdMTIxo+FtfZvRMN3/H9cTFjiP3+HYkR98enxXOrZAVbG8dZ/Yn3NHBIvN7zuyykKye6fPAdQBqUw1bobjo6BI0zE62viuomrvaN4axk/7BDoKad21Ul4jpFX2q5MBIZq3Or0m+RYcmyi4SIxc+weXJbJHgY/AktQinaiI4kbJIGiiuiuXs5M7nfGHJ+KFxSq+8EvzRgXVa0qTTHD1PvzyyubCrnhBytuihFDva6XtKuX/uSYtxG+CL9sd6t5jXBXszp+zHVn3IKZXSCM0EBMDV/HsBDHWTyY6bD7qP+nzFu5sp7Iv0SXJdZ2FLe7sUwApkeh+XidtqMw1vqTUJQd1cjwlIwevHj/ytNppV0avWVas6kM823W0zR+ezDrdiFWYGm0Hrzdmk1azkV/W1LI04e+gE7fEkp+u7mKlLE87IaTarv7IgP7TwgP0caDx+WBRaNHuD87SVkJrfKv28S6M17R6c9pdtfQE5wXazA6IhJE46BEPTUQiqGbW5tevx41UzKwpQ82v2dpVGR7v7iWa2X3DCTWwJxBa24bM52ool27IKrCrQZWdNmQa7++QRJCJK4e+MyuVTN2SFxejnqnpG70dlJmX5vUF1l+83VAkf2ekthIZ1cAdtD6MoqKd3pEmEYgqVS2x7Fzr8h5cb8vKNUK3GFq2VyjWpAUYbhg0k/s2/LRN8/ifwKQube3EdnoqthbXHI9hVU9aaIcO1CehcP+y5Cda3CCPshXJmEgdhpDhjboAmZjxrFB25Wv8ETQyhtkQz6ADWah5EreoKtHejYRfUUbHgcNITqob4f+vKt1AryHtxBCPv4L+zuR4kOH+SIsmJfo8OLGeoi7t7zW3+VYQu8OrvGIFHVEcIBFspiLUNfu6y6nLLBlBjWX7H88WMmqRjcDiLoH2XF46h6ioAf32Psp+WItwkxEXL/Ia++J0QvUfY0K1JzOO69N+o+OrCrYd6HNX3w/JFDcqm9DDKruQ0Po/+GEpp1tnJlt/YKeqQWN2yz+sGdJtXM9O9ak3Pr04lPLa/33y0Ga1XS3y71TbHxLhyHzEr6s05JqbArdd/U1ZUgEeGHEDZOIK8Gi3HjUlsaQBG1GWrnLAI/NVZkUJvaWUZoRPtRH6BBnYT09eDCyXwf5xZaB/S6HnqP5rnD+svjMaJmV/sEW/IQhvbrgps+0E1hKsCkhlfwmZI1gO3ptYdMsbVMKTTqZpITZ4bCo6ZsD92JcY5UnGRu8mNr72cQ8dWwN2utO45YjDZGVtR3gThgS4A2gBwT361NCI3+eCQn2dVTgs3BlI+qN3H8uzbVL4WPdvhGTY264t14smlQ5J2b+9EqqsdJLN7s6FlbebBvOETdwqghLfFSHLfeeqEHtsu2f4F5y4HvDcCbMbrd/MgGYDYVHSqhILDgwaZpSpKBkqNWfc1+kmM5j9Rhsa+EbHuapaNnMeew07vxavWKaDNpA8bFyU8lKt/KaYiKtPrOSGB2mfHzuoDKOhTruBcPBnZLhDL4uJPRFUD5whNIc/Jj0iG56DE+GRIG87wBUSunD5WFcGA1+rnKepjGOLIVSWPOFIWisT3zOz1roL+guu0TA+xFyeJJUsPFIBvMbXUfnK9mzNv0r0Ar2vBOhzaZJTDSQFa24vKFWtOtx86GlLZu7SxvezXaJcglqoiwwLujRwZ1Bax2JfN5uCmuonFffhLTiS2sKFmAUpsTgJ3RCFnzouNQPjKD1Hna8nZShUmKT7U0DK7AGDBwWM2rCnYCEyVQT3nZ4r7X53jxjk1YnT3rM12/8T0yFT4vDNT7a4OnRDqZFrQgHWYRB0c3mwxnMIyB5y4kwYBt5lL05zvj95aKQLwvXBGjmqUQUotNyNgvktelVsvu1E71tb2yRQQfd3RynZO+WimGFqluRA/qiNwx4d5AioqE8d6IXGgaiuaJXE0L5xq7YRrKk6nmJaOKmOrT27jTqNcXwev/70e6S3Uuom4mr0bKQyRrXcs7fZyQ/NDqAcpW75T84BXvpJTBR15loEA1Y8SFncx2O6r/pIvBRnPAAE0hDsJFydKHRv5/zzFZUbt1igNK/aPncaSoWEcG1zRfO9GDRFLOJGtlUZuloYaeVKsxoXLunH+vdFCJEClHGOecjOeOP2CEKaFOP4Upmq2Kh2Ryw3kr/ejJxhsNgfM8oBgVjj0thjqdF4BJAT4HoR5HHTSVEq9N+ilZhxP6KSZp6hP8z0ycBGGnrsIyF7ROwjSFvAi04hsUW0oOxyQLvtOuC/AwqEaSCkWMrIQBMimFTNwJyxaBNZeYZ5pCRu91TxCOw8wg/HiHnSVKG7NcyBf8fDDSMwCZU6vEW7NQ15+EpNryDJzjyl6hLvQeJz7Q+0zI4RHno18v1tBZilhxumIzGpIBVt+3XEwgNpcS3GZvUKdaoCgK2nvzvzbPslM0nQdZL6wHLe1gxOZRISKjAKEiq59En5r7OWP3kdI9lwRXjaO1Ws48lPuCLV830UeooKTm1tZoMyMP+2KC0OlPlfsDQ/iUcxdvTINh9iQ71mkjnMraYnWeCEHVDnvY7Ms9Hl4uNOwCONWGsSMdrs0wtMv15oFSWXx8vgLLrW2nhDb7HcfYkFz+HlYG8pa65gItlbC+WdNaK1Tur68V3cz2cM+uHJO/lGIuJzXXokeNuqdbCCe0XnZQ7Y/DKMTe9f0en4q0MA6Tg1bf0KPNC7uicSM2vZCfvHoZFl3ZyhTr1Z7iqxAh8xgMBORcn5B4XDDsXjDrAggLoTc3ccGi6nLFat045SOIYb4lWDdWyr8AyICmC0e5799H07pp1CJAwm4cuNK1N9e5zCw9Pat7tOwjkBLEXc8IFUaMXkb5BmEw/KoggeeOvzh+TAZpRWVzYA9Puy21JUa82mbYCzgTCNgYPMCdAZR0fIMBfue43ezrqlBHRkSswLbldeNb6wfiuPBuqvwXOsuafzix3ASacQ+RCu/cyjpJrKONpikl5JaO995cY/wUvtyxJJ7jC3QLvmJH5/GBUwhT3NhcsI1Nel9b2UuPGQHYFfpz2UCbC9lCis0VT2MDc/wBq2c5zIG2VSEdAYj3OhCSnX1U80gCWxHzaH4Atc7Md8Mx5mL8e13uhkUmjiwekL7RGiet9bVI37adocvTyBonwt6oQZQrls8HhxUXloz1gUqrB8uCZZ3X+0LyIwps8vip0TfFgLucZGCAS9iXVBGY1POu9iGGgtzv7hiVGk+/ZJ+gUaVt4vwWF/sUFojwWPvtz3S5Szy81AgW0y9oGZsRRbExShlEyIuEkFOE2Ac71245zXyHN843cxGkvQVUDHX4rhVyVe8Fq0mEQrhdiZTH3WcUFZZf51pTb6zzwCyZkiET96WQsc9gQkP5zRJRBCMjjFPugNK5+ZUhuvKIikbOnVCpDlA8Tl2W5yVY4wwM7oYwhoYH7wrEmERHR5CYNwRcCGXZ541+XSfGJdMOwimbTkBMbavWvvfvRKhk3i8BdiS9R7nCSR1S6ruYC/8J3+n3COdUwhDgmfUbwb7XT+tzvXGjuhqMpNFo5lrhGVnS58fm7UFE8akaFOZUh8nwKnRD6Lc+MVmU9fOFdVXaLkPJG4LTHBcGno7PxkBI8RgGbHWDDEV0vWKTOhnACuge6AGupnIprH2FyFnmCQpEeQQ9AMKIYDMKdCRV6PABfyFDrlKOyWUUM+YFadJYemWYOVEEVL5Z53T9Fc4FO9frZf7mdHbhPreG8K+tZTS84h/APoAL725b+qRD8WE5CjLjyytoNcewiceQOz703ASXDh2JF2kqpUQ+JKc7v9ZmNP74UNePsGP4z6SiWaj3KS0JNuhrDUhmY0k269VP7n5xPxce1DVMh7+j8YhHZEAkyAJQI9f0rN2f2MSkKf3SebeadiOtMrX0abBkgeFEg3z3uQUgQnA+GOgl6GL682Cgz001CfOY/9xD2T8FQocCftcTfwwQom2O7XXw9cjK0efFuksQek5k0/exef3Jq1Nqh4KIF80SyzETqSNj1knTBp+WxXa1iZGw9g2GYiLshIckiwzNLlkoWilT6AKJ+w0pEEmtIN9q3v6ffY3VGOdSNuroIIz1FcrEpMfmPC71Sb12RZp8dEkD93H4gE/Ij6jncwxIUa+9sEWNnNxLVqxR+Zgbako8x+zGeJHA9EGMwwt8isouQPW8cDDs6a06Zhtc1F/4sBeHsLhSCLg528qaNYQkQlEORcDWyFbC/GdUDMAqRP79HB4wCfngrHwYFbB5H6Re0nEAj9BXazPT5m3OYqEPd2PCUqG5ofjaosvB/lClu+egzYCPa7Ox4a2ZJbOcNczf5gS+FNQ2wXFObCghWZ9zYMtXuYESHWR6vdBy8w+B7Bv1PngTP7F7X2C8jzvTUubsIBnvMABH4hFTjb5N52Ktv80Wy/XSWxfg9CDwH7YPcyao9XXd6kST6ynrRn6LyuwKY87XB2XkDzcGQESm8kk00J86HCX+7LIP7VPXYOdDVHaPeluTlyIl8jKfIGUHm4vJjUVOsuyFvtSOYn2wVHXNoBWnDQ7dolqu7LbqeyTV/adu0KitIpuH8mpzb+fTH8JHBNf4oWYYV3b0I0udDmg7g5l7LeN09ohc6opLoM6jUhbOeF3v+tt9r1UoWxjFVKoRIvyjzH5NSgLRHtKGWnoAjVGhvfsHN9I9YvdQAl8OIxpnDQmGYbfGvAF1a/YkojPLuIN7Qm+JAv6FEGTOmpbJuofY3Mx11uPyTT0g3qxcVQsXm0tOpflE6Iz32fMcUYkFNiU26VybBfdk8DDlq6d6itxPm2kdttXSKBAAAAA=";
function snapmakerAdaptiveRemaining(samples,progress,now=Date.now()){
  const rows=(Array.isArray(samples)?samples:[]).filter(x=>Number.isFinite(x?.t)&&Number.isFinite(x?.progress)&&x.t>=now-15*60000&&x.t<=now);
  if(rows.length<2||progress>=100)return null;
  const first=rows[0],last=rows[rows.length-1];
  const minutes=(last.t-first.t)/60000,delta=last.progress-first.progress;
  if(minutes<1||delta<=0)return null;
  return Math.max(0,(100-progress)/(delta/minutes));
}

class SnapmakerU1Card extends HTMLElement {
  // Home Assistant sets preview=true in the card editor. Only this
  // temporary preview shows every block while the printer is powered off.
  set preview(value) {
    const next=value===true;
    if(this._inEditorPreview===next)return;
    this._inEditorPreview=next;
    if(this.config&&this._hass)this.render();
  }
  get preview(){return this._inEditorPreview===true;}
  setConfig(config) {
    this.config = { ...DEFAULTS, ...config };
    this._previewOpen=undefined;
    this._cameraOpen=undefined;
    this._cameraZoomOpen=false;
    this.attachShadowOnce();
    this.render();
  }
  attachShadowOnce() { if (!this.shadowRoot) this.attachShadow({mode:"open"}); }
  set hass(hass) {
    this._hass=hass;
    if(!this.config)return;
    const c=this.config;
    const ids=new Set(Object.values(c).filter(v=>typeof v==="string"&&/^(sensor|binary_sensor|camera|button|switch|light|number|input_boolean)\./.test(v)));
    if(c.show_spoolman_inventory===true)for(const id of Object.keys(hass.states))if(/^sensor\.spoolman_spool_\d+(?:_color_hex|_filament_name|_vendor)?$/.test(id))ids.add(id);
    const language=cardLanguage(c,hass);
    const themeSignature=JSON.stringify([hass.themes?.darkMode,hass.themes?.theme,hass.themes?.themes?.[hass.themes?.theme]]);
    const changed=!this._lastHass||this._lastLanguage!==language||this._lastThemeSignature!==themeSignature||[...ids].some(id=>this._lastHass.states?.[id]!==hass.states?.[id]);
    this._lastHass=hass;
    this._lastLanguage=language;
    this._lastThemeSignature=themeSignature;
    if(changed)this.render();
  }
  connectedCallback() {
    if(!this._energyRefreshTimer)this._energyRefreshTimer=setInterval(()=>{if(this.config&&this._hass)this.render();},10000);
    if(!this._cameraRefreshTimer)this._cameraRefreshTimer=setInterval(()=>{
      const img=this.shadowRoot?.querySelector("details.camera-panel[open] img.camera-image");
      const zoomImg=this.shadowRoot?.querySelector(".camera-zoom:not([hidden]) img.camera-zoom-image");
      const activeImg=zoomImg||img;
      if(activeImg&&activeImg.dataset.cameraBase&&this._hass?.states?.[this.config?.live_camera]?.state!=="unavailable"){
        const separator=activeImg.dataset.cameraBase.includes("?")?"&":"?";
        const refreshed=activeImg.dataset.cameraBase+separator+"_refresh="+Date.now();
        if(img)img.src=refreshed;
        if(zoomImg)zoomImg.src=refreshed;
      }
    },2500);
  }
  disconnectedCallback() {
    if(this._fullscreenRenderListener){document.removeEventListener("fullscreenchange",this._fullscreenRenderListener);this._fullscreenRenderListener=null;}
    if(this._cameraRefreshTimer){clearInterval(this._cameraRefreshTimer);this._cameraRefreshTimer=null;}
    if(this._energyRefreshTimer){clearInterval(this._energyRefreshTimer);this._energyRefreshTimer=null;}
  }
  getCardSize() { return 5; }
  static getStubConfig() { return {}; }
  static getConfigElement() { return document.createElement("snapmaker-u1-card-editor"); }
  read(id) { return this._hass?.states?.[id]?.state ?? "unavailable"; }
  esc(value) { return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
  render() {
    if (!this.shadowRoot || !this.config) return;
    const editorPreview=this.preview===true;
    const activeMediaDialog=this.shadowRoot.querySelector("dialog.u1-media-dialog");
    if(activeMediaDialog?.open){
      if(this._zoomCameraCard)this._zoomCameraCard.hass=this._hass;
      return;
    }
    // Replacing the fullscreen element via innerHTML exits fullscreen in browsers.
    // Defer DOM reconstruction until the camera leaves fullscreen; image refresh
    // remains active independently and the latest HA state is retained in _hass.
    const fullscreenCamera=this.shadowRoot.querySelector(".camera-zoom");
    if(fullscreenCamera&&document.fullscreenElement===fullscreenCamera){
      if(!this._fullscreenRenderListener){
        this._fullscreenRenderListener=()=>{
          if(document.fullscreenElement===fullscreenCamera)return;
          document.removeEventListener("fullscreenchange",this._fullscreenRenderListener);
          this._fullscreenRenderListener=null;
          if(this.isConnected)this.render();
        };
        document.addEventListener("fullscreenchange",this._fullscreenRenderListener);
      }
      return;
    }
    const existingInventory=this.shadowRoot.querySelector("details.inventory");
    if(existingInventory) this._inventoryOpen=existingInventory.open;
    const existingPreview=this.shadowRoot.querySelector("details.preview-panel");
    if(existingPreview) this._previewOpen=existingPreview.open;
    const existingCamera=this.shadowRoot.querySelector("details.camera-panel");
    if(existingCamera) this._cameraOpen=existingCamera.open;
    if(this._previewOpen===undefined)this._previewOpen=this.config.preview_open_default===true;
    if(this._cameraOpen===undefined)this._cameraOpen=this.config.camera_open_default===true;
    const existingGui=this.shadowRoot.querySelector("details.gui-screen");
    if(existingGui)this._guiOpen=existingGui.open;
    if(this._guiOpen===undefined)this._guiOpen=this.config.gui_open_default===true;
    if(this._chartsOpen===undefined)this._chartsOpen=this.config.charts_open_default!==false;
    const c=this.config, lang=cardLanguage(c,this._hass), printer=this.read(c.printer_state), state=this.read(c.print_state);
    // Treat either missing status feed as disconnected; never show stale print controls.
    const statusMissing=value=>["unknown","unavailable","none",""].includes(String(value).trim().toLowerCase());
    const offline=statusMissing(printer)||statusMissing(state);
    const updateAvailable=this.read(c.update_available_sensor)==="on";
    const powerEntity=c.power_switch_entity||"";
    const powerState=powerEntity?this._hass?.states?.[powerEntity]?.state:"unavailable";
    const powerReady=powerState==="on"||powerState==="off";
    const switchChangedAt=Date.parse(this._hass?.states?.[powerEntity]?.last_changed||"");
    const printerUpdatedAt=Date.parse(this._hass?.states?.[c.printer_state]?.last_updated||"");
    const freshPrinterSignal=!offline&&(!Number.isFinite(switchChangedAt)||Number.isFinite(printerUpdatedAt)&&printerUpdatedAt>=switchChangedAt);
    const ledEntity=c.led_light_entity;
    const ledState=ledEntity?this._hass?.states?.[ledEntity]?.state:"unavailable";
    const ledOn=ledState==="on";
    const ledUnavailable=!["on","off"].includes(ledState);
    const ledBrightness=ledOn?Math.round((Number(this._hass?.states?.[ledEntity]?.attributes?.brightness)||255)*100/255):0;
    const normalizedState=String(state).toLowerCase();
    const printing=!offline && normalizedState==="printing", paused=!offline && normalizedState==="paused";
    const displayStatus=powerState==="off"?"Apagada":printing?"Imprimiendo":paused?"En pausa":powerState==="on"?(offline||!freshPrinterSignal?"Encendiéndose":printer==="ready"?"Disponible":this.esc(printer)):offline?"Apagada":printer==="ready"?"Disponible":this.esc(printer);
    const rawActive=this.read(c.active_tool);
    const active=/^[0-3]$/.test(String(rawActive).trim())?Number(rawActive):null;
    const rawProgress=this.read(c.progress);
    const progressValid=!offline&&!statusMissing(rawProgress)&&Number.isFinite(Number(rawProgress));
    const progress=progressValid?Math.max(0,Math.min(100,Number(rawProgress))):0;
    const metric=(id,suffix="")=>{const v=this.read(id);return ["unknown","unavailable","none",""].includes(String(v).toLowerCase())?"—":this.esc(v)+suffix;};
    const layer=(printing||paused)?metric(c.current_layer):"—", total=(printing||paused)?metric(c.total_layers):"—";
    const rawRemaining=this.read(c.time_left);
    const remaining=(!printing && !paused)?"—":(()=>{const n=Number(rawRemaining);if(!Number.isFinite(n)||n<0||["unknown","unavailable",""].includes(rawRemaining))return "—";const unit=this._hass?.states?.[c.time_left]?.attributes?.unit_of_measurement;const minutes=unit==="s"?Math.ceil(n/60):unit==="h"?Math.ceil(n*60):Math.ceil(n);return `${Math.floor(minutes/60)} h ${String(minutes%60).padStart(2,"0")} min`;})();
    const bed=metric(c.bed_temperature," °C"), chamber=metric(c.chamber_temperature," °C");
    const plannedTools=[0,1,2,3].map(i=>{
      const raw=this.read(c["tool"+i+"_job_estimated"]);
      return (printing||paused) && Number.isFinite(Number(raw)) && Number(raw)>0;
    });

    const spoolCacheKey="snapmaker-u1-card-spools-v1";
    let saved={};
    try { saved=JSON.parse(localStorage.getItem(spoolCacheKey)||"{}")||{}; } catch(e) {}
    const valid=(v)=>!["unknown","unavailable","none","null",""].includes(String(v).trim().toLowerCase());
    const slotPresent=[0,1,2,3].map(i=>{const v=this.read(c["tool"+i+"_present"]);return v==="on"?true:v==="off"?false:null;});
    const spoolData=[0,1,2,3].map(i=>{
      const color=this.read(c["tool"+i+"_color"]);
      const weight=this.read(c["tool"+i+"_weight"]);
      const material=this.read(c["tool"+i+"_material"]);
      if(!offline && slotPresent[i]===false){delete saved[i];return {color:"#FFFFFF",weight:"",material:"",empty:true};}
      const fresh=!offline && valid(material) && String(material).toLowerCase()!=="libre" && /^#?[0-9a-fA-F]{6}$/.test(String(color).trim()) && valid(weight) && Number(weight)>0;
      if(fresh) saved[i]={color,weight,material};
      if(fresh) return {color,weight,material};
      if(saved[i]) return saved[i];
      const spoolIds=Array.isArray(c.spoolman_spool_ids)?c.spoolman_spool_ids:[];
      const spoolId=Number(spoolIds[i]);
      if(!Number.isInteger(spoolId)||spoolId<=0) return {color:"#FFFFFF",weight:"",material:""};
      const fallbackColor=this.read("sensor.spoolman_spool_"+spoolId+"_color_hex");
      const fallbackWeight=this.read("sensor.spoolman_spool_"+spoolId);
      const fallbackName=this.read("sensor.spoolman_spool_"+spoolId+"_filament_name");
      if(/^#?[0-9a-fA-F]{6}$/.test(String(fallbackColor).trim()) && Number(fallbackWeight)>0 && valid(fallbackName)){
        return {color:fallbackColor,weight:fallbackWeight,material:String(fallbackName).split(" ")[0]};
      }
      return {color:"#FFFFFF",weight:"",material:""};
    });
    if(!offline) { try {localStorage.setItem(spoolCacheKey,JSON.stringify(saved));}catch(e){} }
    const spool=(i)=>{
      if(spoolData[i].empty){const emptyLabel=({es:"Libre",en:"Empty",fr:"Vide",de:"Leer",it:"Vuoto",pt:"Vazio",nl:"Leeg"})[lang]||"Empty";return `<div class="tool empty"><div class="empty-slot">T${i}<small>${emptyLabel}</small></div></div>`;}
      const color=spoolData[i].color;
      const normalizedColor=String(color).trim();
      const safeColor=/^#?[0-9a-fA-F]{6}$/.test(normalizedColor)?(normalizedColor.startsWith("#")?normalizedColor:"#"+normalizedColor):"#808080";
      const rawWeight=spoolData[i].weight;
      const weight=Number(rawWeight);
      const grams=rawWeight!=="" && !["unknown","unavailable","none"].includes(String(rawWeight).toLowerCase()) && Number.isFinite(weight)?Math.round(weight)+" g":"—";
      const rawMaterial=spoolData[i].material;
      const material=!valid(rawMaterial)?"":this.esc(rawMaterial);
      
      const selected=!offline && active===i && (printing||paused);
      const feeding=printing && selected;
      const planned=plannedTools[i] || selected;
      return `<div data-spool-tool="${i}" role="button" tabindex="0" title="${lang==="es"?"Ver propiedades de la bobina":"View spool properties"}" class="tool ${selected?"selected":""} ${feeding?"feeding":""} ${planned?"planned":""}" style="--filament:${safeColor}"><strong class="tool-name">T${i}</strong><div class="spool-side"><div class="spool-rim"></div><div class="spool-winding"></div><div class="spool-rim rear"></div></div><small>${material}</small><span>${grams}</span>${feeding?`<em class="tool-active-label">${this.esc(snapmakerV020Text("inUse",lang))}</em>`:planned?`<em class="tool-planned">${this.esc(cardTranslate("En este trabajo",lang))}</em>`:""}</div>`;
    };
    const leftTools=spool(0)+spool(1),rightTools=spool(2)+spool(3);
    const headColors=[0,1,2,3].map(i=>{
      const value=spoolData[i].color;
      const v=String(value).trim();return /^#?[0-9a-fA-F]{6}$/.test(v)?(v.startsWith("#")?v:"#"+v):"#808080";
    });
    // Dynamic printer photo: spool overlays reuse the same spoolData,
    // active tool and planned-tools data as the spool block below.
    // Mapping matches the card layout: T0 upper-left, T1 lower-left,
    // T2 upper-right, T3 lower-right.
    const photoSpoolBoxes=[
      {left:5.8,top:40.3,width:6.3,height:19.1},
      {left:4.9,top:65.0,width:7.6,height:18.1},
      {left:87.9,top:40.3,width:6.3,height:19.1},
      {left:86.8,top:65.0,width:7.8,height:18.1}
    ];
    const photoPhase=(-(Date.now()%2400)/1000).toFixed(2)+"s";
    const photoSpools=[0,1,2,3].map(i=>{
      const box=photoSpoolBoxes[i],data=spoolData[i];
      const rawWeight=data.weight,weight=Number(rawWeight);
      const hasGrams=rawWeight!==""&&valid(rawWeight)&&Number.isFinite(weight);
      const hasData=data.empty||hasGrams||valid(data.material);
      if(!hasData)return "";
      const color=headColors[i];
      const isActive=printing&&active===i;
      const isPlanned=(printing||paused)&&(plannedTools[i]||active===i);
      const emptyLabel=({es:"Libre",en:"Empty",fr:"Vide",de:"Leer",it:"Vuoto",pt:"Vazio",nl:"Leeg"})[lang]||"Empty";
      const label=data.empty?`T${i} ${emptyLabel}`:(hasGrams?`T${i} ${Math.round(weight)} g`:`T${i}`);
      const labelSide=i<2?"label-left":"label-right";
      return `<div class="photo-spool ${data.empty?"photo-empty":""} ${isActive?"photo-active":""} ${isPlanned&&!isActive?"photo-planned":""}" data-photo-tool="${i}" data-photo-color="${color}"${hasGrams?` data-photo-grams="${Math.round(weight)}"`:""} style="left:${box.left}%;top:${box.top}%;width:${box.width}%;height:${box.height}%;--filament:${color};--photo-phase:${photoPhase}"><span class="photo-winding"></span><span class="photo-label ${labelSide}">${this.esc(label)}</span></div>`;
    }).join("");
    const photoLegend=(printing||paused)&&[0,1,2,3].some(i=>plannedTools[i]||active===i)?`<div class="u1-photo-legend">${this.esc(snapmakerV020Text("photoLegend",lang))}</div>`:"";
    const photoHtml=`<div class="u1-photo-wrap"><div class="u1-photo ${offline?"photo-offline":""}"><img src="${SNAPMAKER_U1_PHOTO}" alt="${this.esc(snapmakerV020Text("photoAlt",lang))}" draggable="false">${photoSpools}</div>${photoLegend}</div>`;
    const heads=headColors.map((color,i)=>{
      const highlighted=printing && active===i;
      const planned=plannedTools[i] || ((printing||paused) && active===i);
      const temp=metric(c["extruder"+(i+1)+"_temperature"]," °C");
      return `<g class="head ${highlighted?"head-printing":""} ${planned?"head-planned":""}" transform="translate(${105+i*52},29)" style="--head-color:${color}">
        <text x="0" y="-20" text-anchor="middle" font-size="10" font-weight="700" fill="${highlighted?color:"#e3eff7"}">${this.esc(temp)}</text><rect x="-18" y="-12" width="36" height="30" rx="5" fill="#111c27" stroke="${planned?color:"#667d90"}" stroke-width="2"/><rect x="-12" y="-7" width="24" height="6" rx="2" fill="#344655"/><rect x="-9" y="8" width="18" height="7" rx="2" fill="#263b4b"/><path d="M-14 -10 H14 M-14 16 H14" stroke="#91a5b2" stroke-width="1" opacity=".65"/><rect x="-15" y="-3" width="4" height="14" rx="1" fill="#455f71"/><rect x="11" y="-3" width="4" height="14" rx="1" fill="#455f71"/>
        <path d="M-6 18 H6 L3 25 H-3Z" fill="${highlighted?color:"#a4b4bf"}"/>
        <circle cx="0" cy="2" r="5" fill="${color}" stroke="#ffffff44" stroke-width="1"/>
      </g>`;
    }).join("");
    const routePoints=[
      [55,82,236,125],
      [55,252,291,125],
      [545,82,346,125],
      [545,252,401,125]
    ];
    const filamentRoute=(i)=>{
      const [sx,sy,ex]=routePoints[i];
      // Two smooth, parallel lanes on each side; all four tubes
      // approach their head vertically, above the temperature label.
      const left=i<2, sign=left?1:-1;
      const laneY=(i===0||i===2)?2:-14;
      const edgeX=left?138:462;
      const entryY=63; // clear gap above the hotend temperature labels
      const bendX=ex-sign*12;
      return `M${sx} ${sy} C${sx+sign*32} ${sy},${edgeX-sign*28} ${laneY},${edgeX} ${laneY} L${bendX} ${laneY} Q${ex} ${laneY},${ex} ${laneY+12} L${ex} ${entryY}`;
    };
    const filamentGuides=headColors.map((color,i)=>
      spoolData[i].empty?"":`<path d="${filamentRoute(i)}" fill="none" stroke="#0a1520" stroke-width="5" stroke-linecap="round"/><path d="${filamentRoute(i)}" fill="none" stroke="${color}" stroke-width="2.5" stroke-opacity=".85" stroke-linecap="round"/>`
    ).join("");
    const filamentPaths=headColors.map((color,i)=>{
      if(!printing || active!==i || spoolData[i].empty) return "";
      return `<path class="filament-track" d="${filamentRoute(i)}" fill="none" stroke="${color}" stroke-width="3.5" stroke-linecap="round"/>`;
    }).join("");
    const controls=[
      {key:"pause",label:"Pausar",icon:"⏸",entity:c.pause_button,enabled:printing},
      {key:"resume",label:"Reanudar",icon:"▶",entity:c.resume_button,enabled:paused},
      {key:"cancel",label:"Parar",icon:"■",entity:c.cancel_button,enabled:printing||paused},
      {key:"emergency",label:"Emergencia",icon:"!",entity:c.emergency_button,enabled:!offline}
    ];
    const controlsHtml=`<div class="printer-controls">${controls.map(item=>`<button type="button" class="printer-action ${item.key}" data-action="${item.key}" ${!item.enabled||this.read(item.entity)==="unavailable"?"disabled":""} title="${item.label}"><span>${item.icon}</span>${item.label}</button>`).join("")}</div>`;
    const showInventory=c.show_spoolman_inventory===true;
    const inventory=showInventory?Object.keys(this._hass?.states||{})
      .map(id=>/^sensor\.spoolman_spool_(\d+)$/.exec(id))
      .filter(Boolean)
      .map(match=>{
        const id=Number(match[1]),prefix="sensor.spoolman_spool_"+id;
        const rawColor=this.read(prefix+"_color_hex");
        const color=/^#?[0-9a-fA-F]{6}$/.test(String(rawColor).trim())?(String(rawColor).startsWith("#")?rawColor:"#"+rawColor):"#d6dbe1";
        const name=this.read(prefix+"_filament_name");
        const grams=this.read(prefix);
        const vendor=this.read(prefix+"_vendor");
        return {id,color,name:valid(name)?String(name):"Filamento",grams:Number(grams),vendor:valid(vendor)?String(vendor):""};
      }).filter(item=>Number.isFinite(item.grams)&&item.grams>=0).sort((a,b)=>a.name.localeCompare(b.name,"es")):[];
    const fileName=this.read(c.filename);
    const jobName=valid(fileName)?String(fileName).split("/").pop():"";
    const picture=(id)=>{const state=this._hass?.states?.[id];const path=state?.attributes?.entity_picture;return state&&!["unknown","unavailable"].includes(state.state)&&typeof path==="string"&&path.startsWith("/api/camera_proxy/")?path:"";};
    const thumbUrl=picture(c.thumbnail_camera);
    const cameraUrl=picture(c.live_camera);
    const guiCameraUrl=picture(c.gui_camera);
    const rawEta=this.read(c.print_eta);
    let eta="—";
    if(printing||paused){const date=valid(rawEta)?Date.parse(rawEta):NaN;if(Number.isFinite(date))eta=new Intl.DateTimeFormat(lang==="es"?"es-ES":"en-US",{hour:"2-digit",minute:"2-digit"}).format(new Date(date));else if(printing&&valid(rawRemaining)&&Number.isFinite(Number(rawRemaining))&&Number(rawRemaining)>0){const unit=this._hass?.states?.[c.time_left]?.attributes?.unit_of_measurement;const mins=unit==="s"?Number(rawRemaining)/60:unit==="h"?Number(rawRemaining)*60:Number(rawRemaining);eta=new Intl.DateTimeFormat(lang==="es"?"es-ES":"en-US",{hour:"2-digit",minute:"2-digit"}).format(new Date(Date.now()+mins*60000));}}
    // Prefer the firmware timestamp; use its remaining-time sensor only as fallback.
    const etaConfidence="";
    const exception=this._hass?.states?.[c.exception_sensor];
    const exceptionText=exception?.attributes?.exceptions;
    const warnings=[];
    // Suppress stale firmware exceptions after a new print or power-on.
    const exceptionRaisedAt=Date.parse(exception?.last_changed||"");
    const printStartedAt=Date.parse(this._hass?.states?.[c.print_state]?.last_changed||"");
    const sessionBoundary=Math.max(0,Number.isFinite(switchChangedAt)&&powerState==="on"?switchChangedAt:0,Number.isFinite(printStartedAt)&&!["unknown","unavailable"].includes(String(state).toLowerCase())?printStartedAt:0);
    if(exception?.state==="on"&&Number.isFinite(exceptionRaisedAt)&&exceptionRaisedAt>=sessionBoundary){
      const entries=Array.isArray(exceptionText)&&exceptionText.length?exceptionText:[exceptionText];
      for(const entry of entries){
        let detail=entry;
        if(typeof detail==="string"){try{detail=JSON.parse(detail);}catch(e){}}
        const message=typeof detail==="object"&&detail!==null?String(detail.message??""):String(detail??"");
        const match=message.match(/e([0-3])_filament[ _-]?runout/i);
        if(match){const tool=Number(match[1]);const relevant=(printing||paused)&&(active===tool||plannedTools[tool]);warnings.push((lang==="es"?"Aviso de filamento en T":"Filament warning on T")+tool+(relevant?(lang==="es"?" · Revisa el filamento":" · Check filament"):(lang==="es"?" · Puede ser de una impresión anterior":" · May be from a previous print")));}
        else warnings.push(message||(lang==="es"?"La impresora comunica una incidencia":"Printer reports an issue"));
      }
    }
    if(printing||paused){for(let i=0;i<4;i++)if(slotPresent[i]===false&&(plannedTools[i]||active===i))warnings.push("T"+i+": falta filamento");}
    const required=[0,1,2,3].map(i=>{const v=this.read(c["tool"+i+"_job_estimated"]);const n=Number(v);return valid(v)&&Number.isFinite(n)&&n>0?n:null;});
    const marginRaw=Number(c.filament_safety_margin??0);
    const filamentMargin=Number.isFinite(marginRaw)?Math.max(0,Math.min(100,marginRaw)):0;
    const filamentCheck=(printing||paused)?required.map((need,i)=>{if(need===null||!Number.isFinite(need)||need<=0)return {i,unused:true,low:false,unknown:false};const raw=spoolData[i].weight;const available=raw!==null&&raw!==undefined&&String(raw).trim()!==""&&valid(raw)&&Number.isFinite(Number(raw))?Number(raw):null;const needed=need*(1+filamentMargin/100);if(available===null||spoolData[i].empty)return {i,need,needed,available:null,low:false,unknown:true};return {i,need,needed,available,low:available<needed,unknown:false};}).filter(Boolean):[];
    for(const f of filamentCheck)if(f.low)warnings.push("T"+f.i+": filamento insuficiente ("+Math.round(f.available)+" g / "+Math.round(f.needed)+" g con margen)");
    const powerRaw=this.read(c.power_sensor);
    const power=valid(powerRaw)&&Number.isFinite(Number(powerRaw))?Number(powerRaw):null;
    const dailyEnergyRaw=this.read(c.daily_energy_sensor);
    const dailyEnergyState=this._hass?.states?.[c.daily_energy_sensor];
    const dailyEnergyNumber=Number(dailyEnergyRaw);
    const dailyEnergy=valid(dailyEnergyRaw)&&String(dailyEnergyRaw).trim()!==""&&Number.isFinite(dailyEnergyNumber)?dailyEnergyNumber*(dailyEnergyState?.attributes?.unit_of_measurement==="Wh"?0.001:1):null;
    const energyRaw=this.read(c.energy_sensor);
    const energy=valid(energyRaw)&&Number.isFinite(Number(energyRaw))?Number(energyRaw):null;
    const priceMode=c.electricity_price_mode||"sensor";
    const priceRaw=priceMode==="fixed"?c.electricity_price:this.read(c.electricity_price_sensor);
    const price=priceRaw!==null&&priceRaw!==undefined&&String(priceRaw).trim()!==""&&valid(priceRaw)&&Number.isFinite(Number(priceRaw))&&Number(priceRaw)>=0?Number(priceRaw):null;
    // Estimate job energy from observed power samples; cumulative meters may reset.
    const trackingKey="snapmaker-u1-card-print-energy-v5:"+String(c.energy_sensor||c.power_sensor||c.power_switch_entity||"printer");
    if(!this._jobTracking||this._jobTrackingKey!==trackingKey){
      this._jobTrackingKey=trackingKey;
      try{this._jobTracking=JSON.parse(localStorage.getItem(trackingKey)||"null");}catch(e){this._jobTracking=null;}
    }
    const now=Date.now(),trackingActive=printing||paused;
    const prior=this._jobTracking;
    const newJob=trackingActive&&prior&&(
      (jobName&&prior.jobName&&prior.jobName!==jobName)||
      (!prior.wasActive&&printing&&Boolean(prior.completedAt))||
      (printing&&Number.isFinite(Number(prior.lastProgress))&&Number(prior.lastProgress)>5&&progressValid&&progress+2<Number(prior.lastProgress))
    );
    if(newJob){this._jobTracking=null;this._etaTracking=null;try{localStorage.removeItem(trackingKey);}catch(e){}}
    if(trackingActive&&!this._jobTracking){
      this._jobTracking={jobName,usedKwh:0,cost:0,lastEnergy:energy,lastTick:now,lastPower:power,lastPrice:price,lastState:normalizedState,wasActive:true,pendingKwh:0,pendingCost:0,powerSamples:power!==null&&printing?[{t:now,w:power,kwh:0,eur:0}]:[],startedAt:now};
    }
    if(this._jobTracking){
      const t=this._jobTracking;
      // On completion, freeze the last estimate instead of clearing it on idle.
      if(!trackingActive&&!offline&&t.wasActive){
        t.usedKwh+=Number(t.pendingKwh)||0;
        t.cost+=Number(t.pendingCost)||0;
        t.pendingKwh=0;t.pendingCost=0;
        t.completedAt=now;
      }
      // Integrate only while both adjacent observations belong to an active print.
      // Never bill a long browser-closed interval as if the last power reading stayed constant.
      const elapsedMs=now-(Number(t.lastTick)||now);
      const hours=elapsedMs>0&&elapsedMs<=60000?elapsedMs/3600000:0;
      if(t.lastState==="printing"&&printing&&Number.isFinite(t.lastPower)&&t.lastPower>=0){
        const estimated=t.lastPower*hours/1000;
        t.pendingKwh=(Number(t.pendingKwh)||0)+estimated;
        if(Number.isFinite(t.lastPrice)&&t.lastPrice>=0)t.pendingCost=(Number(t.pendingCost)||0)+estimated*t.lastPrice;
      }
      if(trackingActive&&printing&&power!==null){
        if(!Array.isArray(t.powerSamples))t.powerSamples=[];
        if(!t.powerSamples.length||now-t.powerSamples[t.powerSamples.length-1].t>=15000){
          t.powerSamples.push({t:now,w:power,kwh:t.usedKwh+(Number(t.pendingKwh)||0),eur:t.cost+(Number(t.pendingCost)||0)});
          if(t.powerSamples.length>240)t.powerSamples=t.powerSamples.filter((_,i)=>i%2===0).slice(-240);
        }
      }
      t.lastTick=now;t.lastPower=power;t.lastPrice=price;t.lastState=offline?t.lastState:normalizedState;t.wasActive=offline?t.wasActive:trackingActive;
      if(jobName&&trackingActive)t.jobName=jobName;
      try{localStorage.setItem(trackingKey,JSON.stringify(t));}catch(e){}
    }
    // Material estimate: slicer grams per tool × Spoolman filament price / spool filament weight.
    // Snapshot per job so subsequent spool changes do not alter a finished print.
    const materialRows=[0,1,2,3].map(i=>{
      const spoolId=Number(Array.isArray(c.spoolman_spool_ids)?c.spoolman_spool_ids[i]:null);
      const attrs=spoolId>0?this._hass?.states?.["sensor.spoolman_spool_"+spoolId]?.attributes:null;
      const grams=required[i];
      const filamentPrice=Number(attrs?.filament_price);
      const filamentWeight=Number(attrs?.filament_weight);
      const validPrice=attrs?.filament_price!==null&&attrs?.filament_price!==undefined&&Number.isFinite(filamentPrice)&&filamentPrice>=0;
      const validWeight=Number.isFinite(filamentWeight)&&filamentWeight>0;
      return {tool:i,spoolId,grams,unitCost:validPrice&&validWeight?filamentPrice/filamentWeight:null};
    });
    if(this._jobTracking){
      const t=this._jobTracking;
      if(trackingActive&&!offline){
        if(!Array.isArray(t.materialRows))t.materialRows=[null,null,null,null];
        for(const row of materialRows){
          if(row.grams!==null&&row.grams>0&&row.unitCost!==null&&(!t.materialRows[row.tool]||t.materialRows[row.tool].grams!==row.grams))
            t.materialRows[row.tool]=row;
        }
        t.lastProgress=Math.max(Number(t.lastProgress)||0,progressValid?progress:0);
      }
      if(!trackingActive&&!offline&&t.completedAt&&Number(t.lastProgress)>=99)t.lastProgress=100;
      try{localStorage.setItem(trackingKey,JSON.stringify(t));}catch(e){}
    }
    const materialTracked=this._jobTracking?.materialRows||[];
    const materialRequired=materialTracked.filter(row=>row&&row.grams>0);
    const materialKnown=materialRequired.length>0&&materialRequired.every(row=>row.unitCost!==null)&&materialRows.filter(row=>row.grams!==null&&row.grams>0).every(row=>row.unitCost!==null);
    const showLastJob=trackingActive||(!offline&&["complete","cancelled","error"].includes(normalizedState)&&Boolean(this._jobTracking?.completedAt));
    const materialCost=showLastJob&&materialKnown?materialRequired.reduce((sum,row)=>sum+row.grams*row.unitCost,0):null;
    const energyUsed=showLastJob&&this._jobTracking?this._jobTracking.usedKwh+(Number(this._jobTracking.pendingKwh)||0):null;
    const jobCost=showLastJob&&this._jobTracking?this._jobTracking.cost+(Number(this._jobTracking.pendingCost)||0):null;
    const money=v=>v===null?"--":v.toLocaleString(lang==="es"?"es-ES":"en-US",{minimumFractionDigits:3,maximumFractionDigits:3})+" €";
    const combinedCost=jobCost!==null&&materialCost!==null?jobCost+materialCost:null;
    const samples=Array.isArray(this._jobTracking?.powerSamples)?this._jobTracking.powerSamples:[];
    const spark=(key,color,source=samples)=>{if(!source.length)return '<span class="chart-empty">—</span>';if(source.length===1){const v=Number(source[0][key]);return `<span class="chart-empty">${Number.isFinite(v)?v.toLocaleString(lang==="es"?"es-ES":"en-US",{maximumFractionDigits:key==="w"?1:4}):"—"}</span>`;}const vals=source.map(p=>Number(p[key])||0);const max=Math.max(0.001,...vals),min=Math.min(0,...vals);const format=n=>n.toLocaleString(lang==="es"?"es-ES":"en-US",{maximumFractionDigits:key==="w"?0:key==="kwh"?3:3});const pts=vals.map((v,i)=>((i/(vals.length-1))*100).toFixed(2)+","+((1-(v-min)/(max-min||1))*42+3).toFixed(2)).join(" ");return '<div class="chart-with-axis"><div class="chart-y-axis"><span>'+format(max)+'</span><span>'+format(min)+'</span></div><svg viewBox="0 0 100 48" preserveAspectRatio="none" role="img" aria-label="Trend"><polyline points="'+pts+'" fill="none" stroke="'+color+'" stroke-width="1.8" vector-effect="non-scaling-stroke"/></svg></div>';};
        const configuredCharts=Array.isArray(c.print_chart_items)?c.print_chart_items:["power","energy","cost"].filter(id=>c[{"power":"chart_power","energy":"chart_energy","cost":"chart_cost"}[id]]!==false);
    const palette=["#65c9ff","#a5e6b0","#ffc88a","#d6b1ff","#f7a6c2","#f2d276"];
    if(!this._customChartSamples)this._customChartSamples={};
    const chartItems=configuredCharts.slice(0,8).map((id,index)=>{
      const color=palette[index%palette.length];
      if(id==="power")return `<div><small>${lang==="es"?"Potencia (W)":"Power (W)"}</small>${spark("w",color)}</div>`;
      if(id==="energy")return `<div><small>${lang==="es"?"Energía (kWh)":"Energy (kWh)"}</small>${spark("kwh",color)}</div>`;
      if(id==="cost")return `<div><small>${lang==="es"?"Coste eléctrico (€)":"Electricity cost (€)"}</small>${spark("eur",color)}</div>`;
      if(typeof id!=="string"||!(/^(sensor|number|input_number)\./.test(id)))return "";
      const entity=this._hass?.states?.[id],value=Number(entity?.state),now=Date.now();
      const history=this._customChartSamples[id]||(this._customChartSamples[id]=[]);
      if(entity&&!["unknown","unavailable",""].includes(entity.state)&&Number.isFinite(value)&&(!history.length||now-history[history.length-1].t>=10000)){
        history.push({t:now,value});if(history.length>120)history.shift();
      }
      const label=entity?.attributes?.friendly_name||id;
      const unit=entity?.attributes?.unit_of_measurement||"";
      return `<div><small>${this.esc(label)}${unit?" ("+this.esc(unit)+")":""}</small>${spark("value",color,history)}</div>`;
    }).join("");
    // Print charts visibility is controlled exclusively by the visual editor.
    // The standard details header still allows expanding/collapsing the panel.
    const chartsHtml=c.show_print_charts===false?"":`<details class="energy-charts" ${this._chartsOpen?"open":""}><summary>${lang==="es"?"📈 Gráficos de impresión":"📈 Print charts"}</summary><div class="chart-grid">${chartItems}</div><small class="chart-note">${lang==="es"?"Muestras tomadas mientras la tarjeta está abierta":"Samples collected while the card is open"}</small></details>`;
    const energyLabel=lang==="es"?"Energía impresión":"Print energy";
    const energyText=energyUsed===null?"—":energyUsed.toLocaleString(lang==="es"?"es-ES":"en-US",{minimumFractionDigits:3,maximumFractionDigits:3})+" kWh";
    // Electricity visibility is configured in the visual editor (show_energy).
    // Do not add an extra toggle to the card itself.
    const electricityHtml=c.show_energy===false?"":`<div class="electricity"><div class="electricity-usage"><span>⚡ ${lang==="es"?"Potencia":"Power"}: <b>${power===null?"—":Math.round(power)+" W"}</b></span><span>${energyLabel}: <b>${energyText}</b></span></div><div class="electricity-costs"><span>${lang==="es"?"Electricidad":"Electricity"}: <b>${money(jobCost)}</b></span><span>${lang==="es"?"Material":"Material"}: <b>${money(materialCost)}</b></span><span class="total-print-cost">${lang==="es"?"Total":"Total"}: <b>${money(combinedCost)}</b></span></div></div>`;
    // Only expose the per-tool required/remaining weight comparison when a
    // Spoolman spool is actually mapped to the card. Lava-only configurations
    // cannot reliably report remaining inventory.
    const hasSpoolmanMapping=[0,1,2,3].some(i=>{
      const id=Number(Array.isArray(c.spoolman_spool_ids)?c.spoolman_spool_ids[i]:0);
      const spoolEntity=id>0?"sensor.spoolman_spool_"+id:"";
      const configuredWeight=c["tool"+i+"_weight"]||"";
      return (id>0&&!!this._hass?.states?.[spoolEntity])||
        (/^sensor\.spoolman_spool_\d+$/.test(configuredWeight)&&!!this._hass?.states?.[configuredWeight]);
    });
    const filamentHtml=hasSpoolmanMapping&&filamentCheck.length?`<div class="filament-check">${filamentCheck.map(f=>`<span class="${f.unused?"unknown":f.unknown?"unknown":f.low?"low":"ok"}">T${f.i}: ${f.unused?"-- / --":(f.available===null?"sin lectura":Math.round(f.available)+" g")+" / "+Math.round(f.needed)+" g "+(f.unknown?"?":f.low?"⚠":"✓")}</span>`).join("")}</div>`:"";
    // v0.2.0 smart alerts (visual only).
    const printStateChangedAt=Date.parse(this._hass?.states?.[c.print_state]?.last_changed||"");
    if(paused&&Number.isFinite(printStateChangedAt)&&Date.now()-printStateChangedAt>30*60000)warnings.push(snapmakerV020Text("pausedLong",lang));
    if(!trackingActive&&powerState==="on"&&this._jobTracking?.completedAt&&Date.now()-this._jobTracking.completedAt>15*60000&&power!==null&&power>20)warnings.push(snapmakerV020Text("finishedOn",lang));
    if(printing&&valid(rawEta)&&Number.isFinite(Date.parse(rawEta))&&Date.now()-Date.parse(rawEta)>10*60000)warnings.push(snapmakerV020Text("etaPassed",lang));
    // Adaptive ETA from real progress rhythm (samples kept in job tracking).
    if(this._jobTracking&&printing&&progressValid){
      const t=this._jobTracking;
      if(!Array.isArray(t.progressSamples))t.progressSamples=[];
      const layerNow=Number(this.read(c.current_layer));
      if(!t.progressSamples.length||now-t.progressSamples[t.progressSamples.length-1].t>=30000){
        t.progressSamples.push({t:now,progress,layer:Number.isFinite(layerNow)?layerNow:null});
        t.progressSamples=t.progressSamples.filter(x=>x.t>=now-20*60000).slice(-60);
        try{localStorage.setItem(trackingKey,JSON.stringify(t));}catch(e){}
      }
    }
    const adaptiveMinutes=(printing&&progressValid)?snapmakerAdaptiveRemaining(this._jobTracking?.progressSamples,progress,now):null;
    const sensorMinutes=(()=>{const n=Number(rawRemaining);if(!Number.isFinite(n)||n<0)return null;const u=this._hass?.states?.[c.time_left]?.attributes?.unit_of_measurement;return u==="h"?n*60:u==="s"?n/60:n;})();
    const blendedMinutes=adaptiveMinutes!==null&&sensorMinutes!==null?adaptiveMinutes*0.6+sensorMinutes*0.4:(adaptiveMinutes??sensorMinutes);
    const adaptiveEtaText=blendedMinutes===null?"—":new Intl.DateTimeFormat(lang==="es"?"es-ES":"en-US",{hour:"2-digit",minute:"2-digit"}).format(new Date(now+blendedMinutes*60000));
    const warningsHtml=warnings.length?`<div class="printer-warnings" role="alert">⚠ ${warnings.map(w=>this.esc(w)).join(" · ")}</div>`:"";
    const jobHtml=(printing||paused)&&jobName?`<div class="job-summary">${thumbUrl?`<img class="job-thumbnail-zoom" src="${this.esc(thumbUrl)}" alt="${lang==="es"?"Ampliar imagen del trabajo actual":"Enlarge current job image"}" title="${lang==="es"?"Ampliar imagen":"Enlarge image"}" loading="lazy" tabindex="0" role="button">`:""}<div><small>Trabajo actual</small><strong title="${this.esc(jobName)}">${this.esc(jobName)}</strong><span>Finalización estimada: ${eta}${etaConfidence}</span></div></div>`:"";
    // The current print thumbnail is already shown in the job summary.
    // Do not render a duplicate preview panel, including when idle.
    const previewHtml="";
    // A valid camera entity is independent from the printer's smart-plug state.
    // Home Assistant's native picture-entity card supports streaming cameras whose
    // picture URL is absent, non-proxy, or not suitable for a plain <img> tag.
    const cameraState=c.live_camera?this._hass?.states?.[c.live_camera]:null;
    // Cameras without the HA STREAM feature (notably MJPEG IP Camera)
    // need the MJPEG proxy, not the picture-entity snapshot fallback.
    const cameraPlatform=this._hass?.entities?.[c.live_camera]?.platform;
    const isMjpegCamera=c.live_camera&&cameraPlatform==="mjpeg"||
      (c.live_camera&&!cameraPlatform&&Number(cameraState?.attributes?.supported_features)===0);
    const accessToken=cameraState?.attributes?.access_token;
    const mjpegUrl=isMjpegCamera&&accessToken&&/^camera\.[a-z0-9_]+$/.test(c.live_camera)?
      "/api/camera_proxy_stream/"+c.live_camera+"?token="+encodeURIComponent(accessToken):"";
    const cameraAvailable=cameraState&&!["unknown","unavailable"].includes(cameraState.state);
    const cameraHtml=c.show_camera!==false&&cameraAvailable?`<details class="camera-panel" ${this._cameraOpen?"open":""}><summary>📷 ${lang==="es"?"Cámara de la impresora":"Printer camera"}</summary><div class="native-camera-host"></div></details>`:"";
    const guiHtml=c.gui_camera&&powerState==="on"&&guiCameraUrl?`<details class="gui-screen" ${this._guiOpen?"open":""}><summary>🖥️ ${lang==="es"?"Pantalla de la impresora":"Printer screen"}</summary><img src="${this.esc(guiCameraUrl)}" alt="Snapmaker U1 GUI" loading="lazy" style="display:block;width:100%;height:auto;max-height:400px;object-fit:contain;margin-top:10px;border-radius:8px"></details>`:"";
    const inventoryHtml=showInventory&&inventory.length?`<details class="inventory" ${this._inventoryOpen?"open":""}><summary>Inventario Spoolman <span>${inventory.length} bobinas</span></summary><div class="inventory-grid">${inventory.map(item=>`<div class="inventory-item"><span class="inventory-reel" style="--filament:${item.color}"></span><div class="inventory-info"><b>${this.esc(item.name)}</b><small>${this.esc(item.vendor)}</small><strong>${Math.round(item.grams)} g</strong></div></div>`).join("")}</div></details>`:"";
    this.shadowRoot.innerHTML=`<style>
      :host{display:block;color:#edf5ff;font-family:system-ui,sans-serif}
      ha-card{background:linear-gradient(145deg,#152536,#09111b);color:inherit;border:1px solid #31485c;border-radius:20px;padding:20px;overflow:hidden}
      /* Powered-off minimalist view: keep only the power control, printer illustration, spools and Spoolman inventory. */
      ha-card.power-off:not(.editor-preview) .top>:not(.power-toggle){display:none!important}
      ha-card.power-off:not(.editor-preview) .top{justify-content:flex-start}
      ha-card.power-off:not(.editor-preview) .progress-top,ha-card.power-off:not(.editor-preview) .metrics,ha-card.power-off:not(.editor-preview) .job,ha-card.power-off:not(.editor-preview) .filament,ha-card.power-off:not(.editor-preview) .warnings,ha-card.power-off:not(.editor-preview) .electricity,ha-card.power-off:not(.editor-preview) .controls,ha-card.power-off:not(.editor-preview) .preview,ha-card.power-off:not(.editor-preview) .gui-screen,ha-card.power-off:not(.editor-preview) .led-control{display:none!important}
      .inventory{margin-top:16px;border:1px solid #334a5b;border-radius:12px;padding:10px 12px;background:#0c1a27}.inventory summary{cursor:pointer;font-size:13px;font-weight:700;display:flex;justify-content:space-between;align-items:center}.inventory summary span{color:#91afc1;font-size:11px}.inventory-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:9px;margin-top:12px}.inventory-item{display:flex;align-items:center;gap:10px;padding:9px;background:#172a3a;border-radius:10px;min-width:0}.inventory-reel{width:34px;height:34px;flex:none;border-radius:50%;background:radial-gradient(circle at center,#152535 0 20%,#7c8790 22% 29%,var(--filament) 31% 70%,#647584 72% 78%,#1b2b38 80%);box-shadow:0 2px 8px #0007}.inventory-info{display:flex;flex-direction:column;min-width:0;gap:2px}.inventory-info b{font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.inventory-info small{font-size:10px;color:#9cb2c2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.inventory-info strong{font-size:11px;color:#d7e8f3}
      .electricity{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;font-size:11px}.electricity-usage,.electricity-costs{display:flex;flex-wrap:wrap;gap:8px;width:100%}.electricity-costs span{flex:1 1 80px;min-width:0}@media(max-width:550px){.electricity-costs{flex-wrap:nowrap;gap:5px}.electricity-costs span{font-size:10px;padding:7px 5px;white-space:nowrap;text-align:center}}.electricity span{background:#162c3e;border:1px solid #33495c;border-radius:8px;padding:8px}.chart-toggle-row{margin-top:9px}.chart-visibility-toggle{padding:7px 11px;background:var(--u1-tile,#172a3a);border:1px solid var(--u1-line,#33495c);color:var(--u1-text,#edf5ff);border-radius:8px;font:inherit;font-size:11px;cursor:pointer}.chart-visibility-toggle:focus-visible{outline:2px solid var(--u1-accent,#65c9ff);outline-offset:2px}.filament-check{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;font-size:11px}.filament-check span{padding:6px 8px;border-radius:7px;background:#193b30}.filament-check .low{background:#603223;color:#ffe3bf}.compact{padding:11px!important}.compact .top{margin-bottom:2px}.compact .title{font-size:14px;letter-spacing:.055em}.compact .status{font-size:11px}.compact .scene-layout{grid-template-columns:minmax(44px,1fr) minmax(0,2.8fr) minmax(44px,1fr);gap:2px;max-width:320px;margin:0 auto}.compact .scene{max-width:205px;margin:1px auto 0}.compact .tool{transform:scale(.82);transform-origin:center center}.compact .tools-side{gap:2px}.compact .filament-overlay{opacity:.8}.compact .metrics{grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin-top:3px}.compact .metric{padding:5px 4px;border-radius:7px}.compact .metric label{font-size:9px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.compact .metric b{font-size:11px;white-space:nowrap}.compact .electricity{gap:4px;margin-top:5px;font-size:10px}.compact .electricity span{padding:5px}.compact .printer-controls{gap:4px;margin-top:6px}.compact .printer-action{padding:6px 2px;font-size:10px;gap:2px;border-radius:7px}.compact .printer-action span{font-size:16px}.compact .preview-panel,.compact .camera-panel,.compact .inventory{margin-top:5px;padding:7px;border-radius:8px}.compact .filament-check{margin-top:4px;gap:4px}.compact .bar{margin-top:7px}.compact .foot{font-size:10px}.compact .inventory[open]{padding:8px}@media(max-width:350px){.compact .metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.compact .scene{max-width:180px}.compact .tool{transform:scale(.74)}}
      .preview-panel{margin-top:10px;border:1px solid #344b5e;border-radius:10px;padding:10px;background:#102131}.preview-panel summary{cursor:pointer;font-size:12px;font-weight:650}.preview-body{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 4px;color:#b5c7d8;font-size:12px}.preview-body img{width:100%;max-height:260px;object-fit:contain;border-radius:8px;background:#06121b}.preview-body strong{max-width:100%;overflow-wrap:anywhere}.preview-body small{color:#a7bece}
      .empty-slot{width:43px;height:78px;border:1px dashed #516778;border-radius:9px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#8ba3b6;font-size:13px}.empty-slot small{font-size:10px}.printer-warnings{margin-top:10px;padding:10px;border:1px solid #d48b50;border-radius:10px;background:#4b2b20;color:#ffe1c1;font-size:12px}.job-summary{display:flex;align-items:center;gap:10px;margin-top:10px;padding:9px;border:1px solid #304658;border-radius:10px;background:#132536;min-width:0}.job-summary img{width:70px;height:70px;object-fit:contain;border-radius:7px;background:#081522}.job-summary>div{display:flex;flex-direction:column;gap:4px;min-width:0}.job-summary small,.job-summary span{font-size:11px;color:#a7bece}.job-summary strong{font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}.camera-panel{margin-top:10px;border:1px solid #344b5e;border-radius:10px;padding:10px;background:#102131}.camera-panel summary{cursor:pointer;font-size:12px;font-weight:650}.energy-charts{margin:10px 0;padding:12px;border:1px solid var(--divider-color,#344b5e);border-radius:12px;background:var(--secondary-background-color,#1d2935);color:var(--primary-text-color,#edf5ff)}.energy-charts summary{cursor:pointer;font-weight:650;color:var(--primary-text-color,#edf5ff)}.chart-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px;margin-top:12px}.chart-grid>div{min-width:0}.chart-grid small{display:block;color:var(--primary-text-color,#b5cbd9)}.chart-with-axis{display:flex;align-items:stretch;gap:4px;margin-top:4px}.chart-y-axis{display:flex;flex-direction:column;justify-content:space-between;flex:0 0 auto;font-size:9px;line-height:1.1;color:var(--secondary-text-color,#93a8b8);text-align:right;min-width:24px}.chart-grid svg{width:100%;min-width:0;flex:1;height:75px;display:block;background:var(--card-background-color,#071723);border-radius:6px}.chart-note{color:var(--secondary-text-color,#93a8b8);display:block;margin-top:8px}
      .camera-image{width:100%;height:auto;max-height:300px;object-fit:contain;margin-top:10px;border-radius:8px;background:#06121b;cursor:zoom-in}
      .camera-zoom[hidden]{display:none!important}.job-thumbnail-zoom{cursor:zoom-in}.job-thumbnail-zoom:focus-visible,.camera-enlarge-trigger:focus-visible{outline:3px solid var(--u1-accent,#65c9ff);outline-offset:2px}
      .native-camera-host{position:relative;min-height:70px}
      .native-camera-host .camera-enlarge-trigger{position:absolute;inset:0;width:100%;height:100%;z-index:3;border:0;background:transparent;cursor:zoom-in}
      dialog.u1-media-dialog{position:fixed;inset:0;box-sizing:border-box;width:fit-content;max-width:94vw;height:fit-content;max-height:92vh;padding:12px;border-radius:14px;border:1px solid #526b82;background:#0b1621;color:#f2f6fb;box-shadow:0 14px 60px #000a;overflow:auto}
      dialog.u1-media-dialog::backdrop{background:rgba(0,0,0,.88)}
      dialog.u1-media-dialog.u1-camera-dialog{width:min(92vw,940px);max-height:92vh}
      .u1-camera-dialog .u1-media-content{width:100%;min-height:0;max-height:calc(92vh - 74px)}
      .u1-camera-dialog .u1-media-content hui-picture-entity-card{display:block;width:100%;max-width:100%}
      dialog.u1-media-dialog.u1-thumbnail-dialog{width:fit-content;max-width:92vw;max-height:86vh;padding:12px}
      .u1-thumbnail-dialog .u1-media-content{width:fit-content;max-width:100%;min-height:0;max-height:calc(86vh - 75px);overflow:hidden;border-radius:9px}
      .u1-thumbnail-dialog .u1-media-content img,.u1-thumbnail-dialog .u1-media-content canvas{display:block;width:auto;height:auto;max-width:calc(92vw - 26px);max-height:calc(86vh - 75px);object-fit:contain}
      .u1-media-header{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px;font-size:15px;font-weight:700}
      .u1-media-close{border:1px solid #64809a;border-radius:8px;background:#203c53;color:#fff;padding:7px 13px;cursor:pointer;font-size:20px}
      .u1-media-content{width:100%;display:flex;justify-content:center;align-items:center;min-height:100px}
      .u1-media-content hui-picture-entity-card{display:block;width:100%;max-width:1100px}
      .u1-media-content img{display:block;max-width:100%;max-height:calc(94vh - 95px);object-fit:contain}
      /* Individually framed blocks; their order is stored in block_order. */
      ha-card .u1-block{position:relative;min-width:0;margin-top:12px;padding:10px;border:1px solid #31485c;border-radius:13px;background:color-mix(in srgb,var(--u1-surface,#142536) 48%,transparent)}
      ha-card .u1-block:first-child{margin-top:0}
      ha-card .u1-block-title{margin:0 0 9px;font-size:12px;font-weight:750;letter-spacing:.025em;color:var(--u1-accent-strong,#58c7f4)}
      ha-card .u1-block .scene-layout{margin-top:0}
      ha-card .u1-block .job-summary,ha-card .u1-block .inventory,ha-card .u1-block .energy-charts,ha-card .u1-block .camera-panel{margin-top:0}
      ha-card.power-off:not(.editor-preview) .u1-block:not([data-block="header"]):not([data-block="photo"]):not([data-block="printer"]):not([data-block="inventory"]){display:none!important}
      ha-card .u1-block-placeholder{padding:10px;border:1px dashed #516879;border-radius:9px;color:#b1c6d3;font-size:12px;line-height:1.5}
      ha-card.editor-preview .u1-block{min-height:42px}
      ha-card .u1-block-title{display:flex;align-items:center;gap:8px;width:100%;background:none;border:0;padding:0;cursor:pointer;text-align:left;font:inherit}
      ha-card .u1-block-title .u1-collapse-chevron{margin-left:auto;transition:transform .2s}
      ha-card .u1-block.collapsed .u1-collapse-chevron{transform:rotate(-90deg)}
      ha-card .u1-block.collapsed .u1-block-body{display:none}
      ha-card .u1-block.block-hidden{opacity:.55}
      .camera-zoom{position:fixed;inset:0;z-index:9999;background:rgba(2,8,15,.96);display:flex;align-items:center;justify-content:center;padding:54px 12px 12px;box-sizing:border-box}
      .camera-zoom-image{max-width:100%;max-height:100%;object-fit:contain}.camera-zoom-toolbar{position:absolute;top:10px;right:14px;display:flex;gap:8px}
      .camera-zoom-toolbar button{background:#203c53;color:#fff;border:1px solid #64809a;border-radius:8px;padding:8px 12px;cursor:pointer}
      .top{display:flex;align-items:center;justify-content:space-between;gap:12px}.title{font-size:18px;font-weight:750;letter-spacing:.08em}.status{font-size:12px;color:#a5b9c8}
      .scene{margin:12px auto 8px;width:min(360px,100%);height:auto;position:relative;transition:filter .5s,opacity .5s}.machine{display:block;width:100%;height:auto;filter:drop-shadow(0 8px 16px #0007)}
      .print-carriage{transform-origin:center;will-change:transform}.print-carriage.moving{animation:carriage-sweep 3.2s ease-in-out infinite}@keyframes carriage-sweep{0%,100%{transform:translateX(0)}25%{transform:translateX(73px)}50%{transform:translateX(0)}75%{transform:translateX(-73px)}}.filament-track{stroke-dasharray:7 8;animation:filament-move 1.1s linear infinite;opacity:.9;filter:drop-shadow(0 0 3px #d1e8ff)}@keyframes filament-move{to{stroke-dashoffset:-30}}.head-planned:not(.head-printing){filter:drop-shadow(0 0 2px var(--head-color))}.head-printing{filter:drop-shadow(0 0 6px var(--head-color))}.scene.offline{opacity:.55}.scene-layout.offline .tool{opacity:.55}.scene-layout.offline .filament-overlay{opacity:.5}.printer{height:100%;border:9px solid #506779;border-radius:13px 13px 5px 5px;background:linear-gradient(140deg,#23394c,#0b1722);box-shadow:inset 0 0 0 4px #101b28,0 8px 24px #0008;position:relative}
      .printer:before{content:"";position:absolute;left:12%;right:12%;bottom:19%;height:8px;background:#738e9d;box-shadow:0 4px 9px #000}
      .printer:after{content:"U1";position:absolute;left:46%;top:20%;font-size:13px;background:#152533;padding:12px 5px 20px;border-radius:4px;box-shadow:0 0 12px #5da0ca55}
      .metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-top:10px}.metric{background:#142536;border:1px solid #304658;border-radius:10px;padding:6px 9px;min-height:0}.metric label{display:block;color:#9fb4c4;font-size:11px}.metric b{display:block;font-size:14px;margin-top:2px}
      .hot-active{border-color:#73b9e5;background:#1b3245}.printer-controls{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin-top:10px}.printer-action{border:1px solid #47637a;border-radius:10px;background:#1a3449;color:#e9f6ff;padding:10px 3px;font:600 11px system-ui;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px}.printer-action span{font-size:19px}.printer-action.cancel{border-color:#a37d51}.printer-action.emergency{background:#69262b;border-color:#d66a6a;color:white}.printer-action:disabled{opacity:.35;cursor:not-allowed}.scene-layout{position:relative;display:grid;grid-template-columns:minmax(68px,1fr) minmax(0,4.1fr) minmax(68px,1fr);gap:5px;align-items:center;margin-top:14px;isolation:isolate}.scene-layout .tools-side:first-child{margin-right:0;z-index:2}.scene-layout .tools-side:last-child{margin-left:0;z-index:2}.filament-overlay{position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none;overflow:visible}.scene-layout .scene{z-index:1;transform:scale(1.02);filter:drop-shadow(0 9px 10px #0008)}.tools-side{display:flex;flex-direction:column;gap:12px;min-width:0}.scene-layout .scene{width:100%;margin:0}.tool{border:0;border-radius:9px;padding:5px 1px;background:transparent;display:flex;align-items:center;flex-direction:column;gap:5px;min-width:0}
      .tool.planned:not(.selected) .spool-side{filter:drop-shadow(0 0 5px var(--filament))}.tool-planned{font-style:normal;font-size:9px;color:#a8cde4;white-space:nowrap}.tool.selected{background:transparent;box-shadow:none}.spool-side{position:relative;width:43px;height:78px;transform:perspective(160px) rotateY(-17deg);filter:drop-shadow(0 3px 5px #0008)}.tools-side:last-child .spool-side{transform:perspective(160px) rotateY(17deg)}.spool-winding{position:absolute;left:5px;right:5px;top:7px;bottom:7px;border-radius:8px;background:repeating-linear-gradient(0deg,color-mix(in srgb,var(--filament) 72%,#111) 0px,var(--filament) 3px,color-mix(in srgb,var(--filament) 60%,#000) 5px);box-shadow:inset 3px 0 5px #0007,inset -3px 0 4px #fff3}.spool-rim{position:absolute;z-index:2;left:0;top:1px;bottom:1px;width:6px;border-radius:45%;background:linear-gradient(90deg,#aeb7bc,#414b54);border:1px solid #8b979f}.spool-side:after{content:"";position:absolute;inset:12px 8px;border:1px solid #ffffff24;border-radius:4px;pointer-events:none}.spool-rim.rear{left:auto;right:0;background:linear-gradient(90deg,#48515a,#a4b0b8)}.feeding .spool-winding{animation:filament-flow 1.8s linear infinite}.feeding .spool-side{filter:drop-shadow(0 0 8px var(--filament))}@keyframes filament-flow{50%{filter:brightness(1.35);background-position:0 8px}}.tool small{font-size:10px;color:#a7b8c8;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tool span{font-size:11px}.bar{height:7px;border-radius:8px;background:#304456;margin-top:18px;overflow:hidden}.bar>div{height:100%;background:#49b8fa;transition:width .4s}.foot{margin-top:8px;color:#b8c9d7;font-size:12px;display:flex;justify-content:space-between}
      @media(prefers-reduced-motion:reduce){.feeding,.feeding .spool-winding,.filament-track,.print-carriage.moving{animation:none}}@keyframes spin{to{transform:rotate(360deg)}}@keyframes pulse{50%{opacity:.35}}
      @media(max-width:480px){ha-card{padding:12px}.scene-layout{grid-template-columns:minmax(57px,1fr) minmax(0,3.8fr) minmax(57px,1fr);gap:3px}.spool-side{width:28px;height:56px}.spool-winding{top:5px;bottom:5px}.tool{padding:6px 2px}.tool small{font-size:9px}.tool span{font-size:9px}}
    
      /* Neutral theme-aware surfaces inspired by EV Builder Card. */
      :host{--u1-surface:var(--card-background-color,#fff);--u1-text:var(--primary-text-color,#222);--u1-muted:var(--secondary-text-color,#666);--u1-tile:var(--secondary-background-color,#e8e8e8);--u1-line:var(--divider-color,#d6d6d6);--u1-accent:var(--primary-color,#03a9d8);color:var(--u1-text)}
      ha-card{background:var(--u1-surface);color:var(--u1-text);border:1px solid var(--u1-line);border-radius:14px;padding:16px;box-shadow:none}
      .metric{background:var(--u1-tile);border:1px solid transparent;border-radius:18px;padding:8px 12px;color:var(--u1-text)}
      .metric label{color:var(--u1-muted)}.metric b{color:var(--u1-text)}
      .metric.hot-active{background:color-mix(in srgb,var(--u1-accent) 15%,var(--u1-surface));border-color:var(--u1-accent)}
      .printer-action{background:var(--u1-tile);color:var(--u1-text);border:1px solid var(--u1-line);border-radius:12px;transition:background .15s,border-color .15s}
      .printer-action:not(:disabled):hover{border-color:var(--u1-accent);background:color-mix(in srgb,var(--u1-accent) 12%,var(--u1-surface))}
      .printer-action.emergency{background:color-mix(in srgb,#d94141 14%,var(--u1-surface));border-color:#d94141;color:var(--u1-text)}
      .gui-screen{margin-top:10px;padding:10px;border:1px solid var(--u1-line);border-radius:10px;background:var(--u1-surface);color:var(--u1-text)}.gui-screen summary{cursor:pointer;font-size:12px;font-weight:650}\n      .inventory,.preview-panel,.camera-panel{background:var(--u1-surface);border:1px solid var(--u1-line);color:var(--u1-text)}
      .inventory-item{background:var(--u1-tile);color:var(--u1-text)}
      .inventory-info small,.inventory summary span{color:var(--u1-muted)}
      .top .title,.top .status{color:var(--u1-text)}

      /* Electricity pills: readable in both light and dark Home Assistant themes. */
      .electricity{color:var(--u1-text);gap:6px}
      .electricity span{background:var(--u1-tile);border:1px solid var(--u1-line);color:var(--u1-text);border-radius:14px;padding:8px 10px}
      .electricity span b{color:var(--u1-text);font-weight:750}

      /* EV Builder visual identity: cyan-blue accent on text and progress. */
      :host{--u1-accent:#00a6d6;--u1-accent-strong:#008dbd}
      .bar{background:color-mix(in srgb,var(--u1-accent) 16%,var(--u1-tile));border-radius:999px;overflow:hidden}
      .bar>div{background:var(--u1-accent)!important;border-radius:999px}
      .foot{color:var(--u1-accent-strong)}.foot span{color:var(--u1-accent-strong)}
      .electricity span{color:var(--u1-accent-strong)}.electricity span b{color:var(--u1-accent-strong)}
      /* Inventory readability: maintain contrast on light and dark themes. */
      .inventory-info{min-width:0}
      .inventory-info b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;white-space:normal;overflow-wrap:anywhere;line-height:1.25;color:var(--u1-text)}
      .inventory-info small{color:var(--u1-muted);opacity:1}
      .inventory-info strong{display:block;color:var(--u1-text);font-weight:800;font-size:13px;opacity:1}
      .metric label{color:var(--u1-accent-strong)}
      .printer-action:not(:disabled):not(.emergency){color:var(--u1-accent-strong)}

      /* Current job: match the approved EV Builder-inspired light theme. */
      .job-summary{background:var(--u1-surface);border:1px solid var(--u1-line);color:var(--u1-text);border-radius:14px}
      .job-summary img{background:var(--u1-tile);border:1px solid var(--u1-line)}
      .job-summary small{color:var(--u1-accent-strong);font-weight:650}
      .job-summary strong{color:var(--u1-text)}
      .job-summary span{color:var(--u1-muted)}

      /* Filament estimates and active tool: neutral, high-contrast EV Builder look. */
      .filament-check span{background:var(--u1-tile);color:var(--u1-text);border:1px solid var(--u1-line);border-radius:14px;font-weight:650}
      .filament-check .ok{background:color-mix(in srgb,var(--u1-accent) 9%,var(--u1-surface));border-color:color-mix(in srgb,var(--u1-accent) 38%,var(--u1-line));color:var(--u1-accent-strong)}
      .filament-check .unknown{background:var(--u1-tile);color:var(--u1-muted)}
      .filament-check .low{background:color-mix(in srgb,#d67b22 13%,var(--u1-surface));border-color:#c77a25;color:var(--u1-text)}
      .tool.selected{background:transparent;border:0;box-shadow:none;padding:5px 1px}
      .tool-active-label{display:block;color:var(--u1-accent-strong);font-size:10px;font-weight:800;line-height:1.2;text-align:center;white-space:nowrap}
      .tool.selected .spool-side{filter:drop-shadow(0 0 5px var(--u1-accent))}
      .power-toggle{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;flex:none;border:1px solid var(--u1-line);border-radius:9px;background:var(--u1-tile);color:var(--u1-muted);cursor:pointer;padding:3px;transition:background .2s,color .2s,border-color .2s}.power-toggle:hover{background:var(--u1-surface)}.power-toggle.on{color:#37c976;border-color:color-mix(in srgb,#37c976 35%,var(--u1-line));background:color-mix(in srgb,#37c976 9%,var(--u1-tile))}.power-toggle:disabled{opacity:.45;cursor:not-allowed}.power-toggle svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.update-notice{font-size:11px;font-weight:700;color:#ffe2a0;background:#6b451d;border:1px solid #a87834;border-radius:8px;padding:4px 8px;white-space:nowrap}
.led-control{display:flex;flex-direction:column;gap:8px;margin:4px auto 12px;padding:10px 12px;max-width:420px;border:1px solid var(--u1-line);border-radius:12px;background:var(--u1-tile);font-size:12px}.led-control.on{border-color:#b28b3d}.led-control .led-header{display:flex;align-items:center;gap:9px}.led-control .led-toggle{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border:0;border-radius:50%;background:transparent;color:var(--u1-muted);font-size:21px;cursor:pointer}.led-control .led-toggle{filter:grayscale(1) brightness(.65);opacity:.55}.led-control.on .led-toggle{filter:none;opacity:1;color:#eab748;background:color-mix(in srgb,#eab748 13%,transparent)}.led-control .led-toggle:disabled,.led-control input:disabled{opacity:.35;cursor:not-allowed}.led-control input[type=range]{width:100%;accent-color:#d7a73a;cursor:pointer}

      /* Dynamic realistic printer photo with recoloured spool overlays. */
      .u1-photo-wrap{display:flex;flex-direction:column;align-items:center;gap:6px}
      .u1-photo{position:relative;width:min(280px,82%);aspect-ratio:1120/1600;border-radius:14px;overflow:hidden;background:#101216;box-shadow:0 8px 22px #0006}
      .u1-photo img{display:block;width:100%;height:100%;object-fit:cover;user-select:none}
      .u1-photo.photo-offline img{filter:grayscale(.55) brightness(.72)}
      .photo-spool{position:absolute;pointer-events:none}
      .photo-winding{position:absolute;inset:0;border-radius:999px;background:repeating-linear-gradient(0deg,color-mix(in srgb,var(--filament) 68%,#000) 0 2px,var(--filament) 2px 4px,color-mix(in srgb,var(--filament) 78%,#fff) 4px 5px);box-shadow:inset 3px 0 5px #0009,inset -3px 0 4px #fff4,inset 0 6px 8px #fff2,inset 0 -8px 10px #0007;opacity:.96}
      .photo-empty .photo-winding{background:repeating-linear-gradient(0deg,#3a4148 0 2px,#59616a 2px 4px);opacity:.55}
      .photo-planned .photo-winding{outline:2px solid var(--filament);outline-offset:2px;filter:drop-shadow(0 0 5px var(--filament))}
      .photo-active .photo-winding{animation:photo-spool-flow 1.2s linear infinite;animation-delay:var(--photo-phase,0s);outline:2px solid var(--filament);outline-offset:2px}
      .photo-active::after{content:"";position:absolute;inset:-7px;border-radius:999px;border:2px solid var(--filament);animation:photo-spool-pulse 1.6s ease-out infinite;animation-delay:var(--photo-phase,0s)}
      @keyframes photo-spool-flow{to{background-position:0 10px;filter:brightness(1.18) drop-shadow(0 0 7px var(--filament))}}
      @keyframes photo-spool-pulse{0%{opacity:.95;transform:scale(.96)}70%{opacity:0;transform:scale(1.14)}100%{opacity:0;transform:scale(1.14)}}
      .photo-label{position:absolute;top:calc(100% + 3px);white-space:nowrap;font-size:10px;font-weight:750;line-height:1.5;padding:0 7px;border-radius:999px;background:rgba(5,10,16,.82);color:#f2f7fb;border:1px solid #ffffff33}
      .photo-label.label-left{left:-4px}
      .photo-label.label-right{right:-4px}
      .photo-planned .photo-label{border-color:var(--filament)}
      .photo-active .photo-label{border-color:var(--filament);box-shadow:0 0 8px var(--filament)}
      .u1-photo-legend{font-size:10px;color:var(--u1-muted,#8aa);text-align:center}
      .tool-name{font-size:10px;font-weight:800;color:var(--u1-muted,#8aa);line-height:1}
      ha-card.power-off:not(.editor-preview) .u1-photo{width:min(205px,68%)}
      .compact .u1-photo{width:min(205px,68%)}
      @media(prefers-reduced-motion:reduce){.photo-active .photo-winding,.photo-active::after{animation:none}}

</style><ha-card class="${c.display_mode==="compact"?"compact":""} ${powerState==="off"?"power-off":""} ${editorPreview?"editor-preview":""}"><div class="top">${powerEntity?`<button class="power-toggle ${powerState==="on"?"on":""}" type="button" title="${powerState==="on"?"Apagar impresora":"Encender impresora"}" aria-label="${powerState==="on"?"Apagar impresora":"Encender impresora"}" ${!powerReady?"disabled":""}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v10M5.6 5.6a9 9 0 1 0 12.8 0"/></svg></button>`:""}${c.title===undefined?`<div class="title">SNAPMAKER U1</div>`:String(c.title).trim()?`<div class="title">${this.esc(c.title)}</div>`:""}${updateAvailable?`<div class="update-notice" title="Actualización disponible">⬆ ${lang==="es"?"Actualización disponible":"Update available"}</div>`:""}<div class="status">${displayStatus}</div></div>${photoHtml}<div class="scene-layout ${offline?"offline":""}"><svg class="filament-overlay" viewBox="0 0 600 350" preserveAspectRatio="none" aria-hidden="true">${filamentGuides}${filamentPaths}</svg><div class="tools-side">${leftTools}</div><div class="scene ${offline?"offline":""}">
<svg class="machine" viewBox="0 -20 360 270" role="img" aria-label="Snapmaker U1, vista frontal estilizada">
<defs><linearGradient id="u1shell" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#6c7984"/><stop offset=".5" stop-color="#303d49"/><stop offset="1" stop-color="#151f29"/></linearGradient><linearGradient id="u1glass" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#29485c" stop-opacity=".8"/><stop offset="1" stop-color="#09141e" stop-opacity=".9"/></linearGradient></defs>
<ellipse cx="181" cy="236" rx="160" ry="11" fill="#000" opacity=".42"/>
<path d="M30 47 L45 32 V215 L30 218Z" fill="#283847" stroke="#718a9c" stroke-width="1.5"/>
<path d="M329 32 L344 47 V216 L329 221Z" fill="#182733" stroke="#667c8d" stroke-width="1.5"/>
<path d="M48 219 H328 L311 238 H44Z" fill="#1d2c39" stroke="#7e94a2" stroke-width="1.5"/>
<path d="M57 35 L76 19 H300 L313 35Z" fill="#5a6b78" opacity=".55"/>
<path d="M46 31 L70 12 H312 L329 32 V221 L310 235 H45 L31 217 V46Z" fill="url(#u1shell)" stroke="#8b9aa6" stroke-width="2"/>
<path d="M50 42 L75 26 H300 L314 42 V203 H50Z" fill="#111b25" stroke="#738796" stroke-width="2"/>
<path d="M72 48 H294 V190 H72Z" fill="url(#u1glass)" stroke="#415767" stroke-width="2"/><path d="M76 53 H290 V186 H76Z" fill="none" stroke="#9cc0d0" stroke-opacity=".22" stroke-width="2"/><path d="M80 57 L97 57 L97 183" fill="none" stroke="#ffffff" stroke-opacity=".09" stroke-width="4"/>
<path d="M88 94 V144 M278 94 V144" stroke="#496579" stroke-width="3" opacity=".55"/><path d="M85 61 H281 M85 74 H281" stroke="#6b8799" stroke-width="3" opacity=".6"/><path d="M91 84 H275" stroke="#a8cad6" stroke-width="2" opacity=".25"/>
<path d="M91 166 L118 151 H265 L284 166 V184 H91Z" fill="#344a59" stroke="#81929d" stroke-width="2"/><path d="M118 151 L132 143 H252 L265 151Z" fill="#617c8d" stroke="#a4b8c3" stroke-width="1.5"/><path d="M131 146 H253" stroke="#d2e4ed" stroke-width="1" opacity=".65"/>
<path d="M117 155 H266" stroke="#b3bdc3" stroke-width="4"/>
<path d="M100 163 H276" stroke="#a6c5d7" stroke-width="1.5" opacity=".45"/>
<path d="M114 166 L132 176 H255 L271 166" fill="none" stroke="#162936" stroke-width="3"/>
<path d="M92 182 H281" stroke="#4d6777" stroke-width="3" opacity=".65"/>
<g class="${printing?"print-carriage moving":paused?"print-carriage paused": "print-carriage"}">
<path d="M158 69 H206 V76 H158Z" fill="#263a49" stroke="#90a9b7" stroke-width="1.5"/><path d="M166 76 H198 V112 L190 121 H173 L166 112Z" fill="#758995" stroke="#b2c2ca" stroke-width="2"/><path d="M171 80 H193 V105 H171Z" fill="#95a8b2" opacity=".28"/><rect x="178" y="84" width="9" height="14" rx="2" fill="#283d4b"/><circle cx="182" cy="103" r="3" fill="#d3e1e9"/>
<path d="M177 122 L183 136 L189 122" fill="${printing && active!==null ? headColors[active] : "#e7a857"}"/></g>
<path d="M72 48 V190 M294 48 V190" stroke="#a5b6c2" stroke-width="5" opacity=".75"/>
<path d="M50 42 L72 26 M314 42 L299 26" stroke="#b4c0c8" stroke-width="4"/>
<path d="M31 217 H329" stroke="#9baab4" stroke-width="4"/>
<rect x="151" y="205" width="66" height="21" rx="5" fill="#0d1b27" stroke="#526d80"/>
<text x="184" y="220" text-anchor="middle" fill="#d8e8f3" font-size="13" font-family="system-ui" font-weight="700">U1</text>
<g opacity=".8"><rect x="72" y="17" width="40" height="7" rx="2" fill="#283c49"/><rect x="121" y="17" width="40" height="7" rx="2" fill="#283c49"/><rect x="171" y="17" width="40" height="7" rx="2" fill="#283c49"/><rect x="221" y="17" width="40" height="7" rx="2" fill="#283c49"/></g>
<path d="M102 47 C107 62 105 70 112 78 M154 47 C158 58 157 64 162 72 M206 47 C211 59 211 65 216 72 M258 47 C265 61 268 66 270 78" fill="none" stroke="#647d8e" stroke-width="2" stroke-dasharray="3 4" opacity=".5"/><path d="M99 52 L130 52 M245 52 L275 52" stroke="#b3d6ec" opacity=".3" stroke-width="2"/>
${heads}
</svg></div><div class="tools-side">${rightTools}</div></div><div class="progress-top" style="${powerState==="off"&&!editorPreview?"display:none":""}"><div class="bar"><div style="width:${progress}%"></div></div><div class="foot"><span>${(normalizedState==="standby"?"En espera":normalizedState==="ready"?"Disponible":statusMissing(state)?({es:"Conectando…",en:"Connecting…",fr:"Connexion…",de:"Verbindung wird hergestellt…",it:"Connessione in corso…",pt:"A ligar…",nl:"Verbinden…"}[lang]||"Connecting…"):this.esc(state))}</span><span>${progressValid?progress.toFixed(0)+"%":"—"}</span></div></div><div class="metrics" style="${powerState==="off"&&!editorPreview?"display:none":""}"><div class="metric"><label>Capa</label><b>${layer} / ${total}</b></div><div class="metric"><label>Tiempo restante</label><b>${remaining}</b></div><div class="metric"><label>${snapmakerV020Text("adaptiveEta",lang)}</label><b>${adaptiveEtaText}</b></div><div class="metric"><label>Cama</label><b>${bed}</b></div><div class="metric"><label>Interior</label><b>${chamber}</b></div></div>${powerState==="off"?"":jobHtml+filamentHtml+warningsHtml+electricityHtml+chartsHtml+controlsHtml+previewHtml+cameraHtml+guiHtml}${powerState!=="off"&&ledEntity?`<div class="led-control ${ledOn?"on":""}"><div class="led-header"><button class="led-toggle" ${ledUnavailable?"disabled":""} aria-label="${ledOn?"Apagar luz LED":"Encender luz LED"}" title="${ledOn?"Apagar":"Encender"}">💡</button></div><input class="led-brightness" type="range" min="0" max="100" value="${ledBrightness}" ${ledUnavailable?"disabled":""} aria-label="${lang==="es"?"Brillo LED":"LED brightness"}"></div>`:""}${inventoryHtml}</ha-card><dialog class="u1-media-dialog" aria-label="${lang==="es"?"Ampliación de imagen":"Image enlargement"}"><div class="u1-media-header"><strong class="u1-media-title"></strong><button class="u1-media-close" type="button" aria-label="${lang==="es"?"Cerrar":"Close"}">✕</button></div><div class="u1-media-content"></div></dialog>`;
    // Move existing card nodes (never clone them) into clearly identified,
    // individually reorderable visual blocks before attaching their listeners.
    const cardSurface=this.shadowRoot.querySelector("ha-card");
    if(cardSurface){
      const initialChildren=[...cardSurface.children];
      const nodes=new Map();
      for(const definition of SNAPMAKER_BLOCK_DEFINITIONS){
        const group=[];
        for(const selector of definition.selectors){
          const child=initialChildren.find(node=>node.matches(selector));
          if(child)group.push(child);
        }
        if(group.length)nodes.set(definition.id,group);
      }
      const blockElements=[];
      const hiddenBlocks=new Set(Array.isArray(c.hidden_blocks)?c.hidden_blocks:[]);
      const collapsedKey="snapmaker-u1-card-collapsed-v1:"+String(c.printer_state||c.title||"printer");
      if(!this._collapsedBlocks){
        try{const savedCollapsed=JSON.parse(localStorage.getItem(collapsedKey)||"null");this._collapsedBlocks=new Set(Array.isArray(savedCollapsed)?savedCollapsed:(Array.isArray(c.collapsed_blocks)?c.collapsed_blocks:[]));}
        catch(e){this._collapsedBlocks=new Set(Array.isArray(c.collapsed_blocks)?c.collapsed_blocks:[]);}
      }
      for(const id of snapmakerBlockOrder(c.block_order)){
        const children=nodes.get(id);
        const isHidden=hiddenBlocks.has(id);
        if(isHidden&&!editorPreview)continue;
        if(!children?.length&&!editorPreview)continue;
        const definition=SNAPMAKER_BLOCK_DEFINITIONS.find(item=>item.id===id);
        const section=document.createElement("section");
        section.className="u1-block"+(isHidden?" block-hidden":"")+(this._collapsedBlocks.has(id)&&!editorPreview?" collapsed":"");
        section.dataset.block=id;
        const heading=document.createElement("button");
        heading.type="button";
        heading.className="u1-block-title";
        heading.setAttribute("aria-expanded",String(!section.classList.contains("collapsed")));
        heading.title=snapmakerV020Text(section.classList.contains("collapsed")?"expand":"collapse",lang);
        const headingText=document.createElement("span");
        headingText.textContent=lang==="es"?definition.es:definition.en;
        const chevron=document.createElement("span");
        chevron.className="u1-collapse-chevron";chevron.textContent="▾";chevron.setAttribute("aria-hidden","true");
        heading.append(headingText,chevron);
        heading.addEventListener("click",()=>{
          if(this._collapsedBlocks.has(id))this._collapsedBlocks.delete(id);else this._collapsedBlocks.add(id);
          try{localStorage.setItem(collapsedKey,JSON.stringify([...this._collapsedBlocks]));}catch(e){}
          this.render();
        });
        section.appendChild(heading);
        const body=document.createElement("div");
        body.className="u1-block-body";
        if(children?.length)body.append(...children);
        else if(editorPreview){
          const placeholder=document.createElement("div");
          placeholder.className="u1-block-placeholder";
          placeholder.textContent=isHidden?snapmakerV020Text("hiddenBlock",lang):(lang==="es"?
            "Vista previa: apartado disponible cuando la impresora esté encendida o tenga datos.":
            "Preview: section available when the printer is powered on or data is present.");
          body.appendChild(placeholder);
        }
        section.appendChild(body);
        blockElements.push(section);
      }
      cardSurface.replaceChildren(...blockElements);
      // The editing preview is for layout only, never for printer actions.
      if(editorPreview)cardSurface.querySelectorAll(".power-toggle,.printer-action,.led-toggle,.led-brightness").forEach(control=>{control.disabled=true;});
    }
    const chartsPanel=this.shadowRoot.querySelector(".energy-charts");
    if(chartsPanel){chartsPanel.addEventListener("toggle",()=>{this._chartsOpen=chartsPanel.open;});}
    if(lang!=="es"){
      const walker=document.createTreeWalker(this.shadowRoot,NodeFilter.SHOW_TEXT);
      let node;while((node=walker.nextNode())){if(node.parentElement?.closest("style,script,svg"))continue;const next=cardTranslate(node.nodeValue,lang);if(next!==node.nodeValue)node.nodeValue=next;}
      for(const el of this.shadowRoot.querySelectorAll("[title]"))el.title=cardTranslate(el.title,lang);
    }
    // Open the complete Home Assistant entity details for the selected spool.
    for(const el of this.shadowRoot.querySelectorAll("[data-spool-tool]")){
      const openSpool=()=>{
        const i=Number(el.dataset.spoolTool);
        const id=Number(Array.isArray(c.spoolman_spool_ids)?c.spoolman_spool_ids[i]:null);
        const entity=id>0?"sensor.spoolman_spool_"+id:c["tool"+i+"_weight"];
        if(!entity||!this._hass?.states?.[entity])return;
        this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:true,composed:true,detail:{entityId:entity}}));
      };
      el.addEventListener("click",openSpool);
      el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openSpool();}});
      el.style.cursor="pointer";
    }
    const guiDetails=this.shadowRoot.querySelector("details.gui-screen");
    if(guiDetails){
      guiDetails.addEventListener("toggle",()=>{this._guiOpen=guiDetails.open;});
    }
    const powerButton=this.shadowRoot.querySelector("button.power-toggle");
    powerButton?.addEventListener("click",async()=>{
      if(this._commandPending||!powerReady)return;
      const turningOff=powerState==="on";
      if(turningOff){
        const currentPrint=this.read(c.print_state).toLowerCase();
        if(["printing","paused","pausing","resuming"].includes(currentPrint)){window.alert(lang==="es"?"No se puede apagar: hay una impresión activa o pausada.":"Cannot power off: a print is active or paused.");return;}
        if(!window.confirm(lang==="es"?"¿Apagar la impresora Snapmaker U1?":"Turn off the Snapmaker U1 printer?"))return;
      }
      this._commandPending=true;powerButton.disabled=true;
      try{await this._hass.callService("switch",turningOff?"turn_off":"turn_on",{entity_id:powerEntity});}
      catch(error){console.error("Snapmaker U1 power control failed",error);window.alert(lang==="es"?"No se pudo cambiar la alimentación de la impresora.":"Could not change printer power.");}
      finally{this._commandPending=false;}
    });
    for(const button of this.shadowRoot.querySelectorAll("button.printer-action")){
      button.addEventListener("click",async()=>{
        if(button.disabled||this._commandPending)return;
        const action=button.dataset.action;
        const item=controls.find(x=>x.key===action);
        if(!item||!item.enabled||this.read(item.entity)==="unavailable")return;
        if((action==="cancel"||action==="emergency")&&!window.confirm(action==="emergency"?"¿Ejecutar PARADA DE EMERGENCIA? Puede interrumpir inmediatamente el funcionamiento.":"¿Cancelar la impresión actual?"))return;
        this._commandPending=true;button.disabled=true;
        try{await this._hass.callService("button","press",{entity_id:item.entity});}
        catch(error){console.error("Snapmaker U1 control failed",error);window.alert("No se pudo ejecutar "+item.label+". Revisa la conexión de la impresora.");}
        finally{this._commandPending=false;}
      });
    }
    const ledButton=this.shadowRoot.querySelector(".led-toggle");
    if(ledButton)ledButton.addEventListener("click",async()=>{
      if(!ledEntity||ledButton.disabled)return;
      ledButton.disabled=true;
      try{const isOn=this._hass?.states?.[ledEntity]?.state==="on";if(isOn)await this._hass.callService("light","turn_off",{entity_id:ledEntity});else {await this._hass.callService("light","turn_on",{entity_id:ledEntity});await this._hass.callService("light","turn_on",{entity_id:ledEntity,brightness_pct:100});}}
      catch(error){console.error("Snapmaker LED toggle failed",error);}
      finally{ledButton.disabled=false;}
    });
    const ledSlider=this.shadowRoot.querySelector(".led-brightness");
    if(ledSlider){
      const setLedLevel=async value=>{
        if(!ledEntity||ledUnavailable)return;
        const pct=Math.max(0,Math.min(100,Math.round(Number(value)||0)));
        try{
          if(pct===0)return; // Zero on the slider is never an implicit OFF; use the LED button.
          else {if(this._hass?.states?.[ledEntity]?.state!=="on")await this._hass.callService("light","turn_on",{entity_id:ledEntity});if(pct!==100)await this._hass.callService("light","turn_on",{entity_id:ledEntity,brightness_pct:pct});}
        }catch(error){console.error("Snapmaker LED brightness failed",error);}
      };
      // Handle pointer interactions ourselves. Native range events can reset the
      // thumb to zero while the light state is updating, issuing an unwanted OFF.
      let dragging=false;
      const valueAt=event=>{
        const rect=ledSlider.getBoundingClientRect();
        return rect.width?Math.round(Math.max(0,Math.min(1,(event.clientX-rect.left)/rect.width))*100):Number(ledSlider.value);
      };
      ledSlider.addEventListener("pointerdown",event=>{
        if(ledSlider.disabled)return;
        event.preventDefault();
        dragging=true;
        ledSlider.setPointerCapture?.(event.pointerId);
        ledSlider.value=String(valueAt(event));
      });
      ledSlider.addEventListener("pointermove",event=>{
        if(dragging)ledSlider.value=String(valueAt(event));
      });
      ledSlider.addEventListener("pointerup",event=>{
        if(!dragging)return;
        event.preventDefault();
        dragging=false;
        const pct=valueAt(event);
        ledSlider.value=String(pct);
        void setLedLevel(pct);
      });
      ledSlider.addEventListener("pointercancel",()=>{dragging=false;});
      ledSlider.addEventListener("change",event=>{
        if(event.isTrusted&&event.detail===0&&!dragging&&Number(ledSlider.value)>0)void setLedLevel(ledSlider.value);
      });
    }
    const previewDetails=this.shadowRoot.querySelector("details.preview-panel");
    if(previewDetails)previewDetails.addEventListener("toggle",()=>{this._previewOpen=previewDetails.open;});
    const chartDetails=this.shadowRoot.querySelector("details.energy-charts");
    chartDetails?.addEventListener("toggle",()=>{this._chartsOpen=chartDetails.open;});
    const cameraDetails=this.shadowRoot.querySelector("details.camera-panel");
    if(cameraDetails){
      cameraDetails.addEventListener("toggle",()=>{this._cameraOpen=cameraDetails.open;});
      const host=cameraDetails.querySelector(".native-camera-host");
      if(host&&c.live_camera){
        const mountNative=()=>{
          try{
            let nativeCamera=this._nativeCameraCard;
            if(!nativeCamera||this._nativeCameraEntity!==c.live_camera){
              nativeCamera=document.createElement("hui-picture-entity-card");
              nativeCamera.setConfig({type:"picture-entity",entity:c.live_camera,camera_view:"live",show_name:false,show_state:false});
              this._nativeCameraCard=nativeCamera;
              this._nativeCameraEntity=c.live_camera;
            }
            nativeCamera.hass=this._hass;
            host.appendChild(nativeCamera);
          }catch(error){
            if(cameraUrl){
              const fallback=document.createElement("img");
              fallback.className="camera-image";
              fallback.src=cameraUrl;fallback.alt="Snapmaker U1";
              fallback.style.cssText="display:block;width:100%;height:auto;border-radius:8px";
              host.appendChild(fallback);
            }
          }
        };
        if(mjpegUrl){
          // Render the authenticated multipart MJPEG stream. Unlike the
          // generic picture-entity component, this does not freeze on a still.
          // Reuse the same image node between card renders: replacing it would
          // repeatedly disconnect the multipart stream while the printer updates.
          let stream=this._nativeMjpegImage;
          if(!stream||this._nativeMjpegEntity!==c.live_camera){
            stream=document.createElement("img");
            this._nativeMjpegImage=stream;
            this._nativeMjpegEntity=c.live_camera;
          }
          stream.className="u1-mjpeg-stream";
          stream.alt=lang==="es"?"Cámara en directo":"Live camera";
          stream.style.cssText="display:block;width:100%;height:auto;border-radius:8px";
          stream.onerror=()=>{if(stream.isConnected){stream.remove();mountNative();}};
          if(stream.src!==new URL(mjpegUrl,document.baseURI).href)stream.src=mjpegUrl;
          host.appendChild(stream);
        }else mountNative();
      }
    }
    // Native Home Assistant camera renders inside a custom element, not img.camera-image.
    // Use an accessible top-layer <dialog> for both live camera and job thumbnail.
    const mediaDialog=this.shadowRoot.querySelector("dialog.u1-media-dialog");
    const mediaContent=mediaDialog?.querySelector(".u1-media-content");
    const mediaTitle=mediaDialog?.querySelector(".u1-media-title");
    const closeMedia=()=>{if(mediaDialog?.open)mediaDialog.close();};
    if(mediaDialog){
      mediaDialog.querySelector(".u1-media-close")?.addEventListener("click",closeMedia);
      mediaDialog.addEventListener("click",e=>{if(e.target===mediaDialog)closeMedia();});
      mediaDialog.addEventListener("close",()=>{
        this._zoomCameraCard=null;
        if(this.isConnected)this.render();
      });
    }
    const openMedia=kind=>{
      if(!mediaDialog||!mediaContent||mediaDialog.open)return;
      mediaContent.replaceChildren();
      mediaDialog.classList.toggle("u1-thumbnail-dialog",kind==="thumbnail");
      mediaDialog.classList.toggle("u1-camera-dialog",kind==="camera");
      this._zoomCameraCard=null;
      if(kind==="camera"){
        if(!c.live_camera||!this._hass?.states?.[c.live_camera])return;
        mediaTitle.textContent=lang==="es"?"Cámara de la impresora":"Printer camera";
        const mountNative=()=>{
          try{
            const live=document.createElement("hui-picture-entity-card");
            live.setConfig({type:"picture-entity",entity:c.live_camera,camera_view:"live",show_name:false,show_state:false});
            live.hass=this._hass;
            mediaContent.appendChild(live);
            this._zoomCameraCard=live;
          }catch(error){
            if(cameraUrl){
              const img=document.createElement("img");
              img.src=cameraUrl;img.alt=mediaTitle.textContent;
              mediaContent.appendChild(img);
            }
          }
        };
        if(mjpegUrl){
          const stream=document.createElement("img");
          stream.className="u1-mjpeg-stream";
          stream.alt=mediaTitle.textContent;
          stream.addEventListener("error",()=>{stream.remove();mountNative();},{once:true});
          stream.src=mjpegUrl;
          mediaContent.appendChild(stream);
        }else mountNative();
      }else{
        const pictureState=this._hass?.states?.[c.thumbnail_camera];
        const url=pictureState?.attributes?.entity_picture||thumbUrl;
        if(!url)return;
        mediaTitle.textContent=lang==="es"?"Imagen del trabajo actual":"Current job image";
        const image=document.createElement("img");
        image.alt=mediaTitle.textContent;
        image.src=url;
        mediaContent.appendChild(image);
        // Crop transparent or near-uniform opaque backgrounds in slicer renders,
        // then size the dialog according to the actual image, not its source canvas.
        image.addEventListener("load",()=>{
          if(!image.naturalWidth||!image.naturalHeight||!mediaDialog.open)return;
          let output=image;
          let width=image.naturalWidth,height=image.naturalHeight;
          try{
            const canvas=document.createElement("canvas");
            canvas.width=width;canvas.height=height;
            const ctx=canvas.getContext("2d",{willReadFrequently:true});
            if(ctx){
              ctx.drawImage(image,0,0);
              const pixels=ctx.getImageData(0,0,width,height).data;
              const at=(x,y)=>{const i=(y*width+x)*4;return [pixels[i],pixels[i+1],pixels[i+2],pixels[i+3]];};
              const corners=[at(0,0),at(width-1,0),at(0,height-1),at(width-1,height-1)];
              const bg=corners[0];
              const delta=(a,b)=>Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]),Math.abs(a[2]-b[2]));
              // Only segment opaque backgrounds when the four corners agree.
              const uniform=corners.every(c=>c[3]>245&&delta(c,bg)<28);
              const step=Math.max(1,Math.floor(Math.max(width,height)/1600));
              let minX=width,minY=height,maxX=-1,maxY=-1;
              for(let y=0;y<height;y+=step)for(let x=0;x<width;x+=step){
                const i=(y*width+x)*4;
                const alpha=pixels[i+3];
                const foreground=alpha>20&&(!uniform||alpha<245||
                  Math.max(Math.abs(pixels[i]-bg[0]),Math.abs(pixels[i+1]-bg[1]),Math.abs(pixels[i+2]-bg[2]))>36);
                if(foreground){minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);}
              }
              if(maxX>=minX&&maxY>=minY){
                const bw=maxX-minX+step,bh=maxY-minY+step;
                // Never crop a full-background image or a tiny noisy fragment.
                const ratio=(bw*bh)/(width*height);
                if(ratio>.003&&ratio<.8){
                  const pad=Math.ceil(Math.max(bw,bh)*.09);
                  const left=Math.max(0,minX-pad),top=Math.max(0,minY-pad);
                  const right=Math.min(width,maxX+step+pad),bottom=Math.min(height,maxY+step+pad);
                  const crop=document.createElement("canvas");
                  crop.width=right-left;crop.height=bottom-top;
                  crop.getContext("2d")?.drawImage(canvas,left,top,crop.width,crop.height,0,0,crop.width,crop.height);
                  if(crop.width&&crop.height){
                    image.replaceWith(crop);output=crop;
                    width=crop.width;height=crop.height;
                  }
                }
              }
            }
          }catch(error){
            // Unreadable cross-origin images keep their original dimensions.
          }
          // Preserve the picture's proportions; enlarge small model renders up
          // to a practical reading size, while limiting the viewport height.
          const maxWidth=Math.min(window.innerWidth*.9-28,760);
          const maxHeight=window.innerHeight*.84-80;
          const preferred=Math.max(1,Math.min(3,500/Math.max(width,1)));
          const scale=Math.min(preferred,maxWidth/width,maxHeight/height);
          output.style.width=Math.round(width*scale)+"px";
          output.style.height="auto";
        },{once:true});
      }
      if(typeof mediaDialog.showModal==="function"){
        mediaDialog.showModal();
        mediaDialog.querySelector(".u1-media-close")?.focus();
      }
    };
    const cameraHost=cameraDetails?.querySelector(".native-camera-host");
    if(cameraHost){
      const trigger=document.createElement("button");
      trigger.type="button";
      trigger.className="camera-enlarge-trigger";
      trigger.setAttribute("aria-label",lang==="es"?"Ampliar cámara":"Enlarge camera");
      trigger.title=lang==="es"?"Ampliar cámara":"Enlarge camera";
      cameraHost.appendChild(trigger);
      trigger.addEventListener("click",e=>{e.stopPropagation();openMedia("camera");});
    }
    const thumbnail=this.shadowRoot.querySelector(".job-thumbnail-zoom");
    thumbnail?.addEventListener("click",()=>openMedia("thumbnail"));
    thumbnail?.addEventListener("keydown",e=>{
      if(e.key==="Enter"||e.key===" "){e.preventDefault();openMedia("thumbnail");}
    });
    const inventoryDetails=this.shadowRoot.querySelector("details.inventory");
    if(inventoryDetails) inventoryDetails.addEventListener("toggle",()=>{this._inventoryOpen=inventoryDetails.open;});
  }
}

// Stable block IDs persist independently in each Lovelace card configuration.
const SNAPMAKER_BLOCK_DEFINITIONS=[
  {id:"header",es:"Estado y encendido",en:"Status and power",selectors:[".top"]},
  {id:"photo",es:"Imagen de la impresora",en:"Printer image",selectors:[".u1-photo-wrap"]},
  {id:"printer",es:"Impresora y bobinas",en:"Printer and spools",selectors:[".scene-layout"]},
  {id:"progress",es:"Progreso y temperaturas",en:"Progress and temperatures",selectors:[".progress-top",".metrics"]},
  {id:"job",es:"Trabajo actual y avisos",en:"Current job and alerts",selectors:[".job-summary",".printer-warnings"]},
  {id:"filament",es:"Filamento del trabajo",en:"Job filament",selectors:[".filament-check"]},
  {id:"energy",es:"Potencia, energía y costes",en:"Power, energy and costs",selectors:[".electricity"]},
  {id:"charts",es:"Gráficos de impresión",en:"Print charts",selectors:[".energy-charts"]},
  {id:"controls",es:"Controles de impresión",en:"Print controls",selectors:[".printer-controls"]},
  {id:"camera",es:"Cámara en directo",en:"Live camera",selectors:[".camera-panel"]},
  {id:"gui",es:"Pantalla de la impresora",en:"Printer screen",selectors:[".gui-screen"]},
  {id:"led",es:"Iluminación",en:"Lighting",selectors:[".led-control"]},
  {id:"inventory",es:"Inventario Spoolman",en:"Spoolman inventory",selectors:[".inventory"]}
];
function snapmakerBlockOrder(order){
  const ids=SNAPMAKER_BLOCK_DEFINITIONS.map(block=>block.id);
  if(!Array.isArray(order))return ids;
  // Ignore unknown or repeated IDs, and append newly introduced blocks.
  return [...new Set(order.filter(id=>ids.includes(id))),...ids.filter(id=>!order.includes(id))];
}

class SnapmakerU1CardEditor extends HTMLElement {
  constructor(){super();this.attachShadow({mode:"open"});}
  setConfig(config){this._config={...config};this.render();}
  set hass(hass){
    // The visual editor only needs a fresh entity registry when it is first built.
    // Avoid recreating dozens of entity pickers on every sensor update.
    this._hass=hass;
    if(!this._editorInitialized){this._editorInitialized=true;this.render();}
  }
  change(key,value){
    if(!this._config)return;
    const config={...this._config};
    if((value===""||value===null)&&key!=="title")delete config[key];else config[key]=value??"";
    this._config=config;
    if(key==="language"){this._editorInitialized=true;this.render();}
    this.dispatchEvent(new CustomEvent("config-changed",{detail:{config},bubbles:true,composed:true}));
  }
  moveBlock(id,targetIndex){
    const current=snapmakerBlockOrder(this._config?.block_order);
    const from=current.indexOf(id);
    if(from<0||targetIndex<0||targetIndex>=current.length||from===targetIndex)return;
    current.splice(targetIndex,0,current.splice(from,1)[0]);
    this.change("block_order",current);
    this.render();
  }
  buildBlockOrderEditor(){
    const lang=cardLanguage(this._config,this._hass);
    const es=lang==="es";
    const details=document.createElement("details");
    details.className="group u1-block-editor";
    details.open=this._blockOrderOpen!==false;
    details.innerHTML='<summary></summary>';
    details.querySelector("summary").textContent=es?"Orden de bloques":"Block order";
    details.addEventListener("toggle",()=>{this._blockOrderOpen=details.open;});
    const help=document.createElement("p");
    help.textContent=es?
      "Arrastra los seis puntos para cambiar el orden de los bloques completos. También puedes usar Alt + ↑/↓ o los botones de flecha. El orden se guarda en esta tarjeta.":
      "Drag the six-dot handle to reorder complete blocks. Alt + ↑/↓ and arrow buttons also work. Order is saved in this card.";
    details.appendChild(help);
    const order=snapmakerBlockOrder(this._config.block_order);
    order.forEach((id,index)=>{
      const definition=SNAPMAKER_BLOCK_DEFINITIONS.find(block=>block.id===id);
      const row=document.createElement("div");
      row.className="u1-order-row";
      row.dataset.blockId=id;
      const handle=document.createElement("button");
      handle.type="button";handle.draggable=true;
      handle.className="u1-order-handle";handle.textContent="⠿";
      handle.title=es?"Arrastra para ordenar · Alt + flechas":"Drag to reorder · Alt + arrows";
      handle.setAttribute("aria-label",(es?"Mover ":"Move ")+(es?definition.es:definition.en));
      handle.addEventListener("dragstart",e=>{
        this._dragBlock=id;
        e.dataTransfer?.setData("text/plain",id);
        if(e.dataTransfer)e.dataTransfer.effectAllowed="move";
        row.classList.add("dragging");
      });
      const finishDrag=()=>{this._dragBlock=null;this.shadowRoot.querySelectorAll(".u1-order-row").forEach(el=>el.classList.remove("dragging","drop-target"));};
      handle.addEventListener("dragend",finishDrag);
      handle.addEventListener("keydown",e=>{
        if(e.altKey&&(e.key==="ArrowUp"||e.key==="ArrowDown")){
          e.preventDefault();
          this.moveBlock(id,index+(e.key==="ArrowUp"?-1:1));
        }
      });
      row.addEventListener("dragover",e=>{
        if(this._dragBlock&&this._dragBlock!==id){e.preventDefault();row.classList.add("drop-target");if(e.dataTransfer)e.dataTransfer.dropEffect="move";}
      });
      row.addEventListener("dragleave",()=>row.classList.remove("drop-target"));
      row.addEventListener("drop",e=>{
        if(!this._dragBlock)return;
        e.preventDefault();const moved=this._dragBlock;finishDrag();this.moveBlock(moved,index);
      });
      const label=document.createElement("span");
      label.textContent=es?definition.es:definition.en;
      const up=document.createElement("button"),down=document.createElement("button");
      up.type=down.type="button";
      up.textContent="↑";down.textContent="↓";
      up.title=es?"Subir bloque":"Move up";down.title=es?"Bajar bloque":"Move down";
      up.disabled=index===0;down.disabled=index===order.length-1;
      up.addEventListener("click",()=>this.moveBlock(id,index-1));
      down.addEventListener("click",()=>this.moveBlock(id,index+1));
      const hiddenSet=new Set(Array.isArray(this._config.hidden_blocks)?this._config.hidden_blocks:[]);
      const collapsedSet=new Set(Array.isArray(this._config.collapsed_blocks)?this._config.collapsed_blocks:[]);
      const eye=document.createElement("button");
      eye.type="button";eye.textContent=hiddenSet.has(id)?"🙈":"👁";
      eye.title=snapmakerV020Text(hiddenSet.has(id)?"showBlock":"hideBlock",lang);
      eye.setAttribute("aria-label",eye.title+" "+label.textContent);
      eye.addEventListener("click",()=>{const next=new Set(hiddenSet);if(next.has(id))next.delete(id);else next.add(id);this.change("hidden_blocks",[...next]);this.render();});
      const fold=document.createElement("button");
      fold.type="button";fold.textContent=collapsedSet.has(id)?"▸":"▾";
      fold.title=snapmakerV020Text("collapsedDefault",lang);
      fold.setAttribute("aria-label",fold.title+" "+label.textContent);
      fold.addEventListener("click",()=>{const next=new Set(collapsedSet);if(next.has(id))next.delete(id);else next.add(id);this.change("collapsed_blocks",[...next]);this.render();});
      row.append(handle,label,eye,fold,up,down);
      details.appendChild(row);
    });
    return details;
  }
  detectEntities(){
    const states=this._hass?.states||{};
    const all=Object.keys(states);
    const specs={printer_state:["sensor",["printer_state","printer_status"]],print_state:["sensor",["current_print_state","print_state"]],progress:["sensor",["progress"]],active_tool:["sensor",["active_tool"]],current_layer:["sensor",["current_layer"]],total_layers:["sensor",["total_layer"]],time_left:["sensor",["print_time_left","time_left"]],bed_temperature:["sensor",["bed_temperature"]],chamber_temperature:["sensor",["cavity_temp","chamber_temperature"]],filename:["sensor",["filename"]],print_eta:["sensor",["print_eta"]],thumbnail_camera:["camera",["thumbnail"]],live_camera:["camera",["case","live"]],exception_sensor:["binary_sensor",["exception"]],led_light_entity:["light",["led_cavity_led","snapmaker"]],update_available_sensor:["binary_sensor",["update_available_lava","update_available"]],pause_button:["button",["pause_print"]],resume_button:["button",["resume_print"]],cancel_button:["button",["cancel_print"]],emergency_button:["button",["emergency_stop"]],power_sensor:["sensor",["energy_power","printer_power"]],daily_energy_sensor:["sensor",["energy_today","daily_energy"]],energy_sensor:["sensor",["energy_total"]],electricity_price_sensor:["sensor",["precio_kwh","electricity_price"]]};
    for(let i=0;i<4;i++){
      specs["extruder"+(i+1)+"_temperature"]=["sensor",["head_"+i+"_nozzle_temperature","extruder"+(i+1)+"_temperature"]];
      for(const [k,terms,domain] of [["present",["slot_"+i+"_filament_present"],"binary_sensor"],["job_estimated",["slot_"+i+"_job_filament_estimated"],"sensor"],["color",["u1_t"+i+"_color"],"sensor"],["weight",["u1_t"+i+"_peso","u1_t"+i+"_weight"],"sensor"],["material",["t"+i+"_filamento_display"],"sensor"]])specs["tool"+i+"_"+k]=[domain,terms];
    }
    const printerIds=all.filter(id=>/snapmaker|lava/i.test(id));
    const prefixGroups=new Map();
    for(const id of printerIds){const m=id.match(/(?:snapmaker_u1|u1)_[a-z0-9_]+/i);if(m){const prefix=m[0].replace(/_(?:despacho|office|printer|impresora)$/i,"");prefixGroups.set(prefix,(prefixGroups.get(prefix)||0)+1);}}
    const candidates={};const ambiguous=[];const detected={};
    for(const [key,[domain,terms]] of Object.entries(specs)){
      const matches=all.filter(id=>id.startsWith(domain+".")&&terms.some(t=>id.includes(t)));
      const scoped=matches.filter(id=>/snapmaker|lava|spoolman|u1_/i.test(id));
      const pool=scoped.length?scoped:matches;
      const ranked=pool.map(id=>({id,score:(/snapmaker|lava|u1_/i.test(id)?5:0)+(id.includes("snapmaker_u1")?3:0)+(terms.some(t=>id.endsWith(t))?2:0)})).sort((a,b)=>b.score-a.score);
      if(ranked.length===1||ranked.length>1&&ranked[0].score>ranked[1].score&&ranked[0].score>=5){detected[key]=ranked[0].id;}
      else if(ranked.length>0){ambiguous.push(key);candidates[key]=ranked.map(x=>x.id);}
    }
    const required=["printer_state","print_state"];
    return {detected,ambiguous,candidates,required,optional:["Lava","Spoolman","Cámara","Energía"],counts:{printer:printerIds.length,lava:all.filter(x=>x.includes("_lava")).length,spoolman:all.filter(x=>x.includes("spoolman")).length,camera:all.filter(x=>x.startsWith("camera.")&&/snapmaker|u1/i.test(x)).length}};
  }
  applyDetection(fromWizard=true){
    const result=this.detectEntities();const changes={};
    for(const [key,id] of Object.entries(result.detected))if(!this._config[key])changes[key]=id;
    if(Object.keys(changes).length){this._config={...this._config,...changes};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:{...this._config}},bubbles:true,composed:true}));}
    this._detectionResult={...result,applied:Object.keys(changes).length};
    if(fromWizard)this.renderWizard();
  }
  renderWizard(){
    const es=cardLanguage(this._config,this._hass)==="es";
    const lang=cardLanguage(this._config,this._hass);
    const tr=(esText,enText)=>lang==="es"?esText:(CARD_WIZARD_EXTRA_I18N[lang]?.[esText]||CARD_WIZARD_I18N[lang]?.[esText]||enText);
    const steps=[
      {title:tr("1. Impresora","1. Printer"),desc:tr("Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.","Select the main entities to display your Snapmaker U1 status."),fields:[["printer_state",tr("Estado de la impresora","Printer status")],["print_state",tr("Estado de impresión","Print status")],["progress",tr("Progreso (%)","Progress (%)")],["active_tool",tr("Cabezal activo (T0–T3)","Active toolhead (T0–T3)")]]},
      {title:tr("2. Cabezales","2. Toolheads"),desc:tr("Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.","Assign the temperature sensors. You can configure additional sensors later."),fields:[["extruder1_temperature",tr("Temperatura T0","T0 temperature")],["extruder2_temperature",tr("Temperatura T1","T1 temperature")],["extruder3_temperature",tr("Temperatura T2","T2 temperature")],["extruder4_temperature",tr("Temperatura T3","T3 temperature")]]},
      {title:tr("3. Funciones opcionales","3. Optional features"),desc:tr("La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.","Camera, Spoolman and electricity can also be configured later in the advanced editor."),fields:[["thumbnail_camera",tr("Miniatura","Thumbnail")],["live_camera",tr("Cámara","Camera")],["power_sensor",tr("Potencia eléctrica","Electric power")],["electricity_price_sensor",tr("Precio de electricidad","Electricity price")]]}
    ];
    const step=Math.max(0,Math.min(steps.length-1,this._wizardStep||0));const current=steps[step];const found=this._detectionResult;const safe=v=>String(v).replace(/[&<>"\x27]/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","\x27":"&#39;"}[ch]));
    this.shadowRoot.innerHTML=`<style>:host{display:block;color:var(--primary-text-color)}.wizard{border:1px solid var(--divider-color);border-radius:12px;padding:16px}.wizard h3{margin:0 0 8px}.wizard p{color:var(--secondary-text-color);font-size:13px}.wizard label{display:block;font-size:13px;margin:14px 0 5px}ha-entity-picker{display:block;width:100%}input[data-card-title]{display:block;width:100%;box-sizing:border-box;padding:10px;border:1px solid var(--divider-color);border-radius:8px;background:var(--card-background-color);color:var(--primary-text-color)}.actions{display:flex;gap:8px;justify-content:space-between;margin-top:18px}button{padding:10px 14px;border:1px solid var(--divider-color);border-radius:8px;background:var(--card-background-color);color:var(--primary-text-color);cursor:pointer}button.primary{background:var(--primary-color);color:var(--text-primary-color,#fff)}</style><div class="wizard"><label>${tr("Nombre de la tarjeta","Card name")}</label><input type="text" data-card-title placeholder="Snapmaker U1" value="${safe(this._config.title||"")}"><h3>${tr("Configuración inicial","Initial setup")} · ${current.title}</h3><p>${current.desc}</p>${step===0?`<p class="requirements-note">${tr("Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.","For full functionality, configure Moonraker and Lava. Spoolman is optional.")}</p>`:""}<p>${tr("Paso","Step")} ${step+1} ${tr("de","of")} ${steps.length}</p><button type="button" data-detect>${tr("Detectar entidades automáticamente","Auto-detect entities")}</button>${found?`<p>${tr("Detectadas y aplicadas","Detected and assigned")}: ${found.applied}. ${tr("Revisión manual","Manual review")}: ${found.ambiguous.length}. Lava: ${found.counts.lava?tr("detectada","detected"):tr("no detectada","not detected")} · Spoolman: ${found.counts.spoolman?tr("detectada","detected"):tr("no detectada","not detected")} · ${tr("Cámara","Camera")}: ${found.counts.camera?tr("detectada","detected"):tr("no detectada","not detected")}. ${tr("Las coincidencias ambiguas no se asignan.","Ambiguous matches are not assigned.")}</p>`:""}<div class="fields">${current.fields.map(([key,label])=>`<label>${label}</label><ha-entity-picker data-key="${key}" allow-custom-entity></ha-entity-picker>`).join("")}</div><div class="actions"><button data-prev ${step===0?"disabled":""}>${tr("Anterior","Back")}</button><button class="primary" data-next>${step===steps.length-1?tr("Terminar","Finish"):tr("Siguiente","Next")}</button></div><p>${tr("Los campos opcionales pueden dejarse vacíos. La configuración avanzada siempre estará disponible.","Optional fields can be left empty. Advanced configuration remains available.")}</p></div>`;
    const wizardLang=document.createElement("select");wizardLang.setAttribute("aria-label","Language / Idioma");wizardLang.style.cssText="width:100%;padding:10px;border:1px solid var(--divider-color);border-radius:10px;background:var(--card-background-color);color:var(--primary-text-color);margin-bottom:14px;cursor:pointer";
    for(const [value,label] of [["auto","🌐 Auto · Home Assistant"],["en","🇬🇧 English"],["es","🇪🇸 Español"],["pt","🇵🇹 Português"],["fr","🇫🇷 Français"],["de","🇩🇪 Deutsch"],["it","🇮🇹 Italiano"],["nl","🇳🇱 Nederlands"]]){const opt=document.createElement("option");opt.value=value;opt.textContent=label;wizardLang.appendChild(opt);}
    wizardLang.value=this._config.language||"auto";wizardLang.addEventListener("change",()=>this.change("language",wizardLang.value));this.shadowRoot.querySelector(".wizard").prepend(wizardLang);
    translateEditor(this.shadowRoot,lang);
    for(const picker of this.shadowRoot.querySelectorAll("ha-entity-picker[data-key]")){
      const key=picker.dataset.key;picker.hass=this._hass;picker.value=this._config[key]||"";
      picker.addEventListener("value-changed",e=>{if(e.detail?.value!==undefined)this.change(key,e.detail.value);});
    }
    this.shadowRoot.querySelector("[data-card-title]")?.addEventListener("change",e=>this.change("title",e.target.value.trim()));
    this.shadowRoot.querySelector("[data-detect]").addEventListener("click",()=>this.applyDetection());
    this.shadowRoot.querySelector("[data-prev]").addEventListener("click",()=>{this._wizardStep=step-1;this.renderWizard();});
    this.shadowRoot.querySelector("[data-next]").addEventListener("click",()=>{
      if(step===0&&(!this._config.printer_state||!this._config.print_state)){
        this.shadowRoot.querySelector(".wizard p").textContent=tr("Selecciona el estado de la impresora y el estado de impresión para continuar.","Select the printer status and print status to continue.");return;
      }
      if(step<steps.length-1){this._wizardStep=step+1;this.renderWizard();}
      else{this.change("setup_complete",true);this.render();}
    });
  }
  render(){
    if(!this._config||!this._hass)return;
    // First-run wizard: only for a new, unconfigured card.
    if(this._wizardActive===undefined)this._wizardActive=this._config.setup_complete!==true&&(!this._config.printer_state||!this._config.print_state);
    if(this._wizardActive&&this._config.setup_complete!==true){
      this.renderWizard();return;
    }
    const languageRow=document.createElement("label");languageRow.style.cssText="display:block;margin:8px 0 14px";languageRow.textContent=cardLanguage(this._config,this._hass)==="es"?"Idioma / Language":"Language / Idioma";
    const languageSelect=document.createElement("select");languageSelect.style.cssText="display:block;width:100%;padding:12px;margin-top:8px;border:1px solid var(--divider-color);border-radius:12px;background:var(--card-background-color);color:var(--primary-text-color);font:inherit;cursor:pointer;min-height:44px";
    for(const [value,label] of [["auto","🌐 Auto · Home Assistant"],["es","🇪🇸 Español"],["en","🇬🇧 English"],["fr","🇫🇷 Français"],["de","🇩🇪 Deutsch"],["it","🇮🇹 Italiano"],["pt","🇵🇹 Português"],["nl","🇳🇱 Nederlands"]]){const opt=document.createElement("option");opt.value=value;opt.textContent=label;languageSelect.appendChild(opt);}
    languageSelect.value=this._config.language||"auto";languageSelect.addEventListener("change",()=>this.change("language",languageSelect.value));languageRow.appendChild(languageSelect);
    const sections=[
      ["Impresora y estado",[
        ["printer_state","Estado de la impresora"],["print_state","Estado de impresión"],["power_switch_entity","Interruptor de alimentación"],
        ["active_tool","Herramienta activa"],["progress","Progreso"],
        ["current_layer","Capa actual"],["total_layers","Capas totales"],
        ["time_left","Tiempo restante"],["bed_temperature","Temperatura de cama"],
        ["chamber_temperature","Temperatura interior"],["filename","Archivo de impresión"],["print_eta","Hora de finalización"],["thumbnail_camera","Cámara de miniatura"],["live_camera","Cámara interior"],["gui_camera","Pantalla GUI de la impresora"],["exception_sensor","Sensor de errores"],["led_light_entity","Luz LED de la impresora"],["update_available_sensor","Actualización disponible (Lava)"],["power_sensor","Potencia eléctrica (W)"],["daily_energy_sensor","Consumo diario (kWh)"],["energy_sensor","Energía acumulada (kWh)"]
      ]],
      ["Controles de impresión", [["pause_button","Botón de pausa"],["resume_button","Botón de reanudación"],["cancel_button","Botón de cancelar"],["emergency_button","Botón de emergencia"]]],
      ["Presencia de filamento", [0,1,2,3].map(i=>["tool"+i+"_present","Filamento presente en T"+i])],
      ["Temperaturas de los cabezales",[0,1,2,3].map(i=>["extruder"+(i+1)+"_temperature","Temperatura T"+i])],
      ...[0,1,2,3].map(i=>["Bobina T"+i,[
        ["tool"+i+"_color","Color del filamento"],
        ["tool"+i+"_weight","Peso del filamento"],
        ["tool"+i+"_material","Material"],
        ["tool"+i+"_job_estimated","Filamento previsto para el trabajo"]
      ]])
    ];
    const es=(this._hass?.language||navigator.language||"en").toLowerCase().startsWith("es");
    if(!es){const terms={"Impresora y estado":"Printer and status","Estado de la impresora":"Printer status","Estado de impresión":"Print status","Herramienta activa":"Active tool","Progreso":"Progress","Capa actual":"Current layer","Capas totales":"Total layers","Tiempo restante":"Time remaining","Temperatura de cama":"Bed temperature","Temperatura interior":"Chamber temperature","Archivo de impresión":"Print file","Hora de finalización":"Finish time","Cámara de miniatura":"Thumbnail camera","Cámara interior":"Live camera","Sensor de errores":"Error sensor","Potencia eléctrica (W)":"Electric power (W)","Energía acumulada (kWh)":"Total energy (kWh)","Controles de impresión":"Print controls","Botón de pausa":"Pause button","Botón de reanudación":"Resume button","Botón de cancelar":"Cancel button","Botón de emergencia":"Emergency stop button","Presencia de filamento":"Filament presence","Filamento presente en T":"Filament present in T","Temperaturas de los cabezales":"Toolhead temperatures","Temperatura T":"Temperature T","Bobina T":"Spool T","Color del filamento":"Filament color","Peso del filamento":"Filament weight","Material":"Material","Filamento previsto para el trabajo":"Estimated filament for job"};for(const section of sections){section[0]=terms[section[0]]||section[0].replace("Bobina T","Spool T");for(const field of section[1]){field[1]=terms[field[1]]||field[1].replace("Filamento presente en T","Filament present in T").replace("Temperatura T","Temperature T");}}}
    const style=`<style>:host{display:block;color:var(--primary-text-color)}.group{border:1px solid var(--divider-color);border-radius:12px;padding:12px;margin:12px 0}.group summary{cursor:pointer;font-size:15px;font-weight:650;padding:4px 0;list-style-position:inside}.group[open] summary{margin-bottom:12px}h3{font-size:15px;margin:0 0 12px}label{display:block;font-size:13px;margin:10px 0 5px}ha-entity-picker{display:block;width:100%}input{width:100%;box-sizing:border-box;padding:10px;border:1px solid var(--divider-color);border-radius:8px;background:var(--card-background-color);color:var(--primary-text-color)}p{font-size:12px;color:var(--secondary-text-color)}</style>`;
    this.shadowRoot.innerHTML=style+`<label for="snapmaker-card-title">${es?"Nombre de la tarjeta":"Card name"}</label><input id="snapmaker-card-title" type="text" placeholder="" value="${String(this._config.title||"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}">`+sections.map(([title,fields],index)=>`<details class="group" data-editor-group="${index}" ${this._openGroups?.has(String(index))?"open":""}><summary>${title}</summary>${fields.map(([key,label])=>`<label>${label}</label><ha-entity-picker data-key="${key}" allow-custom-entity></ha-entity-picker>`).join("")}</details>`).join("")+`<details class="group" data-editor-group="spoolman" ${this._openGroups?.has("spoolman")?"open":""}><summary>Spoolman (opcional)</summary><p>Introduce el ID de cada bobina de Spoolman. Si no utilizas Spoolman, deja estos campos vacíos.</p>${[0,1,2,3].map(i=>`<label>Bobina T${i} · ID de Spoolman</label><input data-spool="${i}" type="number" min="1" step="1" placeholder="Sin Spoolman"></input>`).join("")}</details>`;
    this.shadowRoot.prepend(languageRow);
    const blockOrderEditor=this.buildBlockOrderEditor();
    blockOrderEditor.insertAdjacentHTML("afterbegin",`<style>
      .u1-order-row{display:flex;align-items:center;gap:8px;padding:7px 5px;margin:5px 0;border:1px solid var(--divider-color);border-radius:9px;min-width:0}
      .u1-order-row>span{flex:1;font-size:13px;min-width:0}
      .u1-order-row button{width:36px;height:36px;cursor:pointer;border:1px solid var(--divider-color);border-radius:8px;background:var(--card-background-color);color:var(--primary-text-color)}
      .u1-order-row button:disabled{opacity:.3;cursor:default}
      .u1-order-row .u1-order-handle{font-size:23px;cursor:grab;touch-action:none}
      .u1-order-row.dragging{opacity:.45}
      .u1-order-row.drop-target{outline:2px solid var(--primary-color)}
    </style>`);
    languageRow.after(blockOrderEditor);
    const inventoryToggle=document.createElement("label");
    inventoryToggle.style.cssText="display:flex;align-items:center;gap:10px;margin:14px 0;padding:12px;border:1px solid var(--divider-color);border-radius:10px";
    inventoryToggle.innerHTML='<input type="checkbox" style="width:auto"> Mostrar inventario completo de Spoolman (opcional)';
    const toggle=inventoryToggle.querySelector("input");
    toggle.checked=this._config.show_spoolman_inventory===true;
    toggle.addEventListener("change",()=>this.change("show_spoolman_inventory",toggle.checked));
    this.shadowRoot.appendChild(inventoryToggle);
    const marginRow=document.createElement("details");marginRow.className="group";marginRow.innerHTML='<summary>Control de filamento</summary><label>Margen de seguridad (%)</label><input data-margin type="number" min="0" max="100" step="0.5"><p>0 % = comparación exacta; puedes añadir un margen si lo deseas.</p>';
    marginRow.dataset.editorGroup="filament";marginRow.open=this._openGroups?.has("filament")??false;this.shadowRoot.appendChild(marginRow);
    const marginInput=marginRow.querySelector("[data-margin]");marginInput.value=this._config.filament_safety_margin??0;
    marginInput.addEventListener("change",()=>{const n=Number(marginInput.value);this.change("filament_safety_margin",Number.isFinite(n)?Math.max(0,Math.min(100,n)):0);});
    const extra=document.createElement("details");extra.className="group";extra.innerHTML='<summary>Visualización y electricidad</summary><label>Modo de tarjeta</label><select data-display><option value="full">Completo</option><option value="compact">Compacto</option></select><label>Origen del precio eléctrico</label><select data-price-mode><option value="sensor">Sensor de Home Assistant</option><option value="fixed">Precio fijo</option></select><div data-sensor-row><label>Sensor de precio (€/kWh)</label><ha-entity-picker data-price-sensor allow-custom-entity></ha-entity-picker></div><div data-fixed-row><label>Precio fijo (€/kWh)</label><input data-rate type="number" min="0" step="0.0001" placeholder="0.0753"></input></div>';
    extra.dataset.editorGroup="electricity";extra.open=this._openGroups?.has("electricity")??false;this.shadowRoot.appendChild(extra);
    const display=extra.querySelector("[data-display]");display.value=this._config.display_mode||"full";display.addEventListener("change",()=>this.change("display_mode",display.value));
    const mode=extra.querySelector("[data-price-mode]");mode.value=this._config.electricity_price_mode||"sensor";
    const sensorPicker=extra.querySelector("[data-price-sensor]");sensorPicker.hass=this._hass;sensorPicker.value=this._config.electricity_price_sensor||"";
    sensorPicker.addEventListener("value-changed",ev=>{if(ev.detail?.value!==undefined)this.change("electricity_price_sensor",ev.detail.value);});
    const syncPriceFields=()=>{extra.querySelector("[data-sensor-row]").hidden=mode.value!=="sensor";extra.querySelector("[data-fixed-row]").hidden=mode.value!=="fixed";};
    mode.addEventListener("change",()=>{this.change("electricity_price_mode",mode.value);syncPriceFields();});syncPriceFields();
    const rateInput=extra.querySelector("[data-rate]");rateInput.value=this._config.electricity_price??"";rateInput.addEventListener("change",()=>this.change("electricity_price",rateInput.value===""?null:Number(rateInput.value)));
    for(const [key,label] of [["camera_open_default","Cámara abierta por defecto"],["gui_open_default","Mostrar pantalla al iniciar"],["show_energy","Mostrar potencia, energía y costes"],["show_print_charts","Mostrar gráficos de impresión"],["charts_open_default","Gráficos abiertos por defecto"],["chart_power","Gráfico: potencia (W)"],["chart_energy","Gráfico: energía (kWh)"],["chart_cost","Gráfico: coste eléctrico (€)"]]){
      const row=document.createElement("label");
      row.style.cssText="display:flex;align-items:center;gap:10px;margin:10px 0;padding:12px;border:1px solid var(--divider-color);border-radius:10px";
      const checkbox=document.createElement("input");checkbox.type="checkbox";checkbox.style.width="auto";checkbox.checked=["show_energy","show_print_charts","charts_open_default","chart_power","chart_energy","chart_cost"].includes(key)?this._config[key]!==false:this._config[key]===true;
      checkbox.addEventListener("change",()=>this.change(key,checkbox.checked));
      row.append(checkbox,document.createTextNode(label));this.shadowRoot.appendChild(row);
    }
    const chartEditor=document.createElement("details");
    chartEditor.className="group";
    chartEditor.open=this._chartEditorOpen===true;
    chartEditor.addEventListener("toggle",()=>{this._chartEditorOpen=chartEditor.open;});
    chartEditor.innerHTML='<summary>Gráficos personalizados y orden</summary><div data-chart-rows></div><div data-chart-actions></div><p style="color:var(--secondary-text-color);font-size:12px;margin:10px 2px 0">Hasta 8 gráficos. Las entidades numéricas se registran mientras la tarjeta esté abierta.</p>';
    this.shadowRoot.appendChild(chartEditor);
    const defaults=["power","energy","cost"].filter(id=>this._config[{"power":"chart_power","energy":"chart_energy","cost":"chart_cost"}[id]]!==false);
    const getItems=()=>Array.isArray(this._config.print_chart_items)?[...this._config.print_chart_items]:defaults;
    const saveItems=items=>{this._chartEditorOpen=true;this.change("print_chart_items",items);drawItems();};
    const iconButton=(icon,title,fn,disabled=false)=>{
      const button=document.createElement("ha-icon-button");
      button.setAttribute("title",title);button.setAttribute("aria-label",title);
      button.innerHTML='<ha-icon icon="'+icon+'"></ha-icon>';
      button.style.cssText="flex:0 0 36px;--mdc-icon-button-size:36px";
      button.disabled=disabled;
      button.addEventListener("click",fn);
      return button;
    };
    const drawItems=()=>{
      const container=chartEditor.querySelector("[data-chart-rows]");
      container.replaceChildren();
      const items=getItems();
      items.forEach((id,index)=>{
        const row=document.createElement("div");
        row.style.cssText="padding:8px 10px;margin:6px 0;border:1px solid var(--divider-color);border-radius:12px;background:var(--card-background-color)";
        const top=document.createElement("div");
        top.style.cssText="display:flex;align-items:center;gap:4px;margin-bottom:4px";
        const label=document.createElement("span");
        label.style.cssText="font-size:13px;font-weight:500;flex:1";
        label.textContent="Gráfico "+(index+1);
        top.appendChild(label);
        top.appendChild(iconButton("mdi:arrow-up","Subir",()=>{const next=getItems();[next[index],next[index-1]]=[next[index-1],next[index]];saveItems(next);},index===0));
        top.appendChild(iconButton("mdi:arrow-down","Bajar",()=>{const next=getItems();[next[index],next[index+1]]=[next[index+1],next[index]];saveItems(next);},index===items.length-1));
        top.appendChild(iconButton("mdi:delete-outline","Eliminar gráfico",()=>saveItems(getItems().filter((_,i)=>i!==index))));
        row.appendChild(top);
        const presets={power:"Potencia",energy:"Energía",cost:"Coste"};
        const isPreset=Object.hasOwn(presets,id);
        const presetRow=document.createElement("div");
        presetRow.style.cssText="display:flex;gap:6px;margin:2px 0 10px;flex-wrap:wrap";
        for(const [key,name] of Object.entries(presets)){
          const button=document.createElement("button");
          button.type="button";button.textContent=name;
          button.style.cssText="border:1px solid var(--divider-color);border-radius:18px;padding:6px 10px;background:"+(id===key?"var(--primary-color)":"var(--card-background-color)")+";color:"+(id===key?"var(--text-primary-color,#fff)":"var(--primary-text-color)")+";cursor:pointer";
          button.addEventListener("click",()=>{if(id===key)return;const next=getItems();if(next.some((x,i)=>i!==index&&x===key))return;next[index]=key;saveItems(next);});
          presetRow.appendChild(button);
        }
        const customButton=document.createElement("button");
        customButton.type="button";customButton.textContent="Entidad HA";
        customButton.style.cssText="border:1px solid var(--divider-color);border-radius:18px;padding:6px 10px;background:"+(!isPreset?"var(--primary-color)":"var(--card-background-color)")+";color:"+(!isPreset?"var(--text-primary-color,#fff)":"var(--primary-text-color)")+";cursor:pointer";
        customButton.addEventListener("click",()=>{
          if(!isPreset)return;
          const next=getItems();
          const candidate=Object.keys(this._hass?.states||{}).find(k=>/^(sensor|number|input_number)\./.test(k)&&!next.includes(k)&&Number.isFinite(Number(this._hass.states[k].state))&&this._hass.states[k].state!=="")||"sensor.unknown";
          next[index]=candidate;saveItems(next);
        });
        presetRow.appendChild(customButton);
        row.appendChild(presetRow);
        const picker=document.createElement("ha-entity-picker");
        picker.style.cssText="display:block;width:100%";
        picker.hass=this._hass;picker.label="Entidad de Home Assistant";
        picker.value=["power","energy","cost"].includes(id)?"":id;
        picker.includeDomains=["sensor","number","input_number"];
        picker.addEventListener("value-changed",ev=>{
          const value=ev.detail?.value;
          if(!value||value===id||getItems().some((x,i)=>i!==index&&x===value))return;
          const state=this._hass?.states?.[value];
          if(!state||!["sensor","number","input_number"].includes(value.split(".")[0]))return;const numeric=Number(state.state);if(!["unknown","unavailable",""].includes(state.state)&&!Number.isFinite(numeric))return;
          const next=getItems();next[index]=value;saveItems(next);
        });
        if(!isPreset)row.appendChild(picker);
        container.appendChild(row);
      });
      const actions=chartEditor.querySelector("[data-chart-actions]");
      actions.replaceChildren();
      const add=document.createElement("ha-button");
      add.textContent="Añadir gráfico";
      add.style.cssText="margin-top:8px";
      add.disabled=items.length>=8;
      add.addEventListener("click",()=>{const current=getItems();if(current.length>=8)return;const available=["power","energy","cost"].find(id=>!current.includes(id));const sensor=Object.keys(this._hass?.states||{}).find(id=>id.startsWith("sensor.")&&!current.includes(id)&&Number.isFinite(Number(this._hass.states[id].state)));saveItems([...current,available||sensor||"sensor.unknown"]);});
      actions.appendChild(add);
    };
    drawItems();
    // v0.2.0 editor search and detected-entity suggestions.
    const v020Lang=cardLanguage(this._config,this._hass);
    const searchRow=document.createElement("div");
    searchRow.innerHTML='<input type="search" data-editor-search style="display:block;width:100%;box-sizing:border-box;padding:12px;margin:8px 0;border:1px solid var(--divider-color);border-radius:12px;background:var(--card-background-color);color:var(--primary-text-color)">';
    const searchInput=searchRow.querySelector("input");
    searchInput.placeholder=snapmakerV020Text("searchEditor",v020Lang);
    searchInput.setAttribute("aria-label",searchInput.placeholder);
    languageRow.after(searchRow);
    const normalizeSearch=value=>String(value||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
    searchInput.addEventListener("input",()=>{
      const query=normalizeSearch(searchInput.value.trim());
      for(const group of this.shadowRoot.querySelectorAll("details.group")){
        let groupMatch=!query||normalizeSearch(group.querySelector("summary")?.textContent).includes(query);
        for(const label of group.querySelectorAll("label")){
          const match=!query||groupMatch||normalizeSearch(label.textContent).includes(query);
          label.style.display=match?"":"none";
          const field=label.nextElementSibling;
          if(field&&(field.tagName==="HA-ENTITY-PICKER"||field.tagName==="INPUT"||field.tagName==="SELECT"))field.style.display=match?"":"none";
          if(match&&query)groupMatch=true;
        }
        group.style.display=groupMatch?"":"none";
        if(query&&groupMatch)group.open=true;
      }
    });
    const detection=this.detectEntities();
    for(const picker of this.shadowRoot.querySelectorAll("ha-entity-picker[data-key]")){
      const key=picker.dataset.key;
      if(this._config[key]||!detection.detected[key])continue;
      const chip=document.createElement("button");
      chip.type="button";
      chip.style.cssText="display:block;margin:4px 0 10px;padding:7px 12px;border:1px solid var(--primary-color);border-radius:999px;background:transparent;color:var(--primary-color);cursor:pointer;font-size:12px";
      chip.textContent="✨ "+snapmakerV020Text("detected",v020Lang)+": "+detection.detected[key]+" · "+snapmakerV020Text("apply",v020Lang);
      chip.addEventListener("click",()=>{this.change(key,detection.detected[key]);this.render();});
      picker.after(chip);
    }
    const detectButton=document.createElement("button");
    detectButton.type="button";
    detectButton.style.cssText="display:block;margin:10px 0;padding:11px 16px;border:1px solid var(--primary-color);border-radius:12px;background:transparent;color:var(--primary-color);cursor:pointer;font-weight:650";
    detectButton.textContent="✨ "+snapmakerV020Text("detectEmpty",v020Lang);
    detectButton.addEventListener("click",()=>{this.applyDetection(false);this.render();});
    searchRow.after(detectButton);
    translateEditor(this.shadowRoot,cardLanguage(this._config,this._hass));
    this.shadowRoot.querySelector("#snapmaker-card-title")?.addEventListener("input",e=>this.change("title",e.target.value));
    for(const section of this.shadowRoot.querySelectorAll("details[data-editor-group]"))section.addEventListener("toggle",()=>{
      if(!this._openGroups)this._openGroups=new Set();
      if(section.open)this._openGroups.add(section.dataset.editorGroup);else this._openGroups.delete(section.dataset.editorGroup);
    });
    for(const el of this.shadowRoot.querySelectorAll("ha-entity-picker[data-key]")){
      const key=el.dataset.key;el.hass=this._hass;el.value=this._config[key]??"";
      el.addEventListener("value-changed",ev=>{if(ev.detail?.value!==undefined)this.change(key,ev.detail.value);});
    }
    for(const el of this.shadowRoot.querySelectorAll("input[data-spool]")){
      const i=Number(el.dataset.spool);el.value=this._config.spoolman_spool_ids?.[i]??"";
      el.addEventListener("change",()=>{
        const ids=Array.isArray(this._config.spoolman_spool_ids)?[...this._config.spoolman_spool_ids]:[];
        ids[i]=el.value?Number(el.value):null;
        this.change("spoolman_spool_ids",ids.some(Boolean)?ids:"");
      });
    }
  }
}
if(!customElements.get("snapmaker-u1-card-editor"))customElements.define("snapmaker-u1-card-editor",SnapmakerU1CardEditor);

if (!customElements.get("snapmaker-u1-card")) customElements.define("snapmaker-u1-card",SnapmakerU1Card);
// Home Assistant card picker metadata. Use HA's UI language and default to English.
const SNAPMAKER_PICKER_DESCRIPTIONS = {
  en: "Snapmaker U1 dashboard: four toolheads, print progress, temperatures, filament, camera and controls.",
  es: "Panel Snapmaker U1: cuatro cabezales, progreso de impresión, temperaturas, filamentos, cámara y controles.",
  fr: "Tableau de bord Snapmaker U1 : quatre têtes, progression, températures, filaments, caméra et commandes.",
  de: "Snapmaker U1: vier Druckköpfe, Druckfortschritt, Temperaturen, Filament, Kamera und Steuerung.",
  it: "Pannello Snapmaker U1: quattro testine, avanzamento stampa, temperature, filamenti, fotocamera e comandi.",
  pt: "Painel Snapmaker U1: quatro cabeças, progresso de impressão, temperaturas, filamentos, câmara e controlos.",
  nl: "Snapmaker U1-dashboard: vier printkoppen, printvoortgang, temperaturen, filament, camera en bediening."
};
function snapmakerPickerLanguage() {
  const root = document.querySelector("home-assistant");
  const uiLanguage = root?.hass?.language || document.documentElement.lang || navigator.language || "en";
  const code = String(uiLanguage).toLowerCase().split(/[-_]/)[0];
  return Object.hasOwn(SNAPMAKER_PICKER_DESCRIPTIONS, code) ? code : "en";
}
window.customCards = window.customCards || [];
const snapmakerPickerInfo = {
  type: "snapmaker-u1-card",
  name: "Snapmaker U1 Card",
  description: SNAPMAKER_PICKER_DESCRIPTIONS[snapmakerPickerLanguage()],
  preview: true,
  documentationURL: "https://github.com/sergey08/snapmaker-u1-card"
};
const snapmakerPickerIndex = window.customCards.findIndex(card => card.type === snapmakerPickerInfo.type);
if (snapmakerPickerIndex === -1) window.customCards.push(snapmakerPickerInfo);
else Object.assign(window.customCards[snapmakerPickerIndex], snapmakerPickerInfo);
