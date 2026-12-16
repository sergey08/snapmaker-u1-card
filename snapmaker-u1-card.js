/* Snapmaker U1 Card — MIT License. */
const DEFAULTS = {};
const CARD_EXTRA_I18N={"en":{"Trabajo actual":"Current job","En este trabajo":"Used in this job"},"fr":{"Trabajo actual":"Impression en cours","En este trabajo":"Utilisé pour cette impression","Finalización estimada":"Fin estimée"},"de":{"Trabajo actual":"Aktueller Druck","En este trabajo":"Für diesen Druck","Finalización estimada":"Voraussichtliches Ende"},"it":{"Trabajo actual":"Stampa attuale","En este trabajo":"Usato in questa stampa","Finalización estimada":"Fine prevista"},"pt":{"Trabajo actual":"Impressão atual","En este trabajo":"Usado nesta impressão","Finalización estimada":"Conclusão prevista"},"nl":{"Trabajo actual":"Huidige print","En este trabajo":"Gebruikt voor deze print","Finalización estimada":"Verwacht einde"}};
const CARD_I18N={...{"fr":{"Apagada":"Hors ligne","Imprimiendo":"Impression","En pausa":"En pause","Disponible":"Disponible","En espera":"En attente","Capa":"Couche","Tiempo restante":"Temps restant","Cama":"Plateau","Interior":"Chambre","Pausar":"Pause","Reanudar":"Reprendre","Parar":"Arrêter","Emergencia":"Urgence","Vista previa de la pieza":"Aperçu de l'impression","Cámara de la impresora":"Caméra de l'imprimante","Inventario Spoolman":"Inventaire Spoolman","bobinas":"bobines","Potencia":"Puissance","Trabajo":"Travail","Coste":"Coût"},"de":{"Apagada":"Offline","Imprimiendo":"Druckt","En pausa":"Pausiert","Disponible":"Bereit","En espera":"Standby","Capa":"Schicht","Tiempo restante":"Restzeit","Cama":"Druckbett","Interior":"Bauraum","Pausar":"Pause","Reanudar":"Fortsetzen","Parar":"Stoppen","Emergencia":"Not-Aus","Vista previa de la pieza":"Druckvorschau","Cámara de la impresora":"Druckerkamera","Inventario Spoolman":"Spoolman-Bestand","bobinas":"Spulen","Potencia":"Leistung","Trabajo":"Auftrag","Coste":"Kosten"},"it":{"Apagada":"Offline","Imprimiendo":"In stampa","En pausa":"In pausa","Disponible":"Disponibile","En espera":"In attesa","Capa":"Strato","Tiempo restante":"Tempo rimanente","Cama":"Piano","Interior":"Camera","Pausar":"Pausa","Reanudar":"Riprendi","Parar":"Ferma","Emergencia":"Emergenza","Vista previa de la pieza":"Anteprima stampa","Cámara de la impresora":"Fotocamera stampante","Inventario Spoolman":"Inventario Spoolman","bobinas":"bobine","Potencia":"Potenza","Trabajo":"Lavoro","Coste":"Costo"},"pt":{"Apagada":"Desligada","Imprimiendo":"A imprimir","En pausa":"Em pausa","Disponible":"Disponível","En espera":"Em espera","Capa":"Camada","Tiempo restante":"Tempo restante","Cama":"Mesa","Interior":"Câmara","Pausar":"Pausar","Reanudar":"Retomar","Parar":"Parar","Emergencia":"Emergência","Vista previa de la pieza":"Pré-visualização","Cámara de la impresora":"Câmara da impressora","Inventario Spoolman":"Inventário Spoolman","bobinas":"bobinas","Potencia":"Potência","Trabajo":"Trabalho","Coste":"Custo"},"nl":{"Apagada":"Offline","Imprimiendo":"Bezig met printen","En pausa":"Gepauzeerd","Disponible":"Beschikbaar","En espera":"Stand-by","Capa":"Laag","Tiempo restante":"Resterende tijd","Cama":"Printbed","Interior":"Kamer","Pausar":"Pauzeren","Reanudar":"Hervatten","Parar":"Stoppen","Emergencia":"Noodstop","Vista previa de la pieza":"Afdrukvoorbeeld","Cámara de la impresora":"Printercamera","Inventario Spoolman":"Spoolman-voorraad","bobinas":"spoelen","Potencia":"Vermogen","Trabajo":"Taak","Coste":"Kosten"}},en:{"Apagada":"Offline","Imprimiendo":"Printing","En pausa":"Paused","Disponible":"Available","En espera":"Standby","Capa":"Layer","Tiempo restante":"Time left","Cama":"Bed","Interior":"Chamber","Pausar":"Pause","Reanudar":"Resume","Parar":"Stop","Emergencia":"Emergency","Vista previa de la pieza":"Print preview","Cámara de la impresora":"Printer camera","Inventario Spoolman":"Spoolman inventory","bobinas":"spools","Potencia":"Power","Trabajo":"Job","Coste":"Cost","Finalización estimada":"Estimated finish","Miniatura no disponible":"Thumbnail unavailable","La impresora comunica una incidencia":"The printer reports an issue","falta filamento":"filament missing","Filamento":"Filament","Completo":"Full","Compacto":"Compact","Desconocido":"Unknown","No se pudo ejecutar":"Could not execute","Revisa la conexión de la impresora.":"Check the printer connection.","¿Cancelar la impresión actual?":"Cancel the current print?","¿Ejecutar PARADA DE EMERGENCIA? Puede interrumpir inmediatamente el funcionamiento.":"Execute EMERGENCY STOP? This may immediately interrupt operation."}};
const CARD_WIZARD_EXTRA_I18N={"fr":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Pour profiter de toutes les fonctions, configurez Moonraker et Lava. Spoolman est facultatif.","Detectadas y aplicadas":"Détectées et attribuées","Revisión manual":"Vérification manuelle","Las coincidencias ambiguas no se asignan.":"Les correspondances ambiguës ne sont pas attribuées."},"de":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Für alle Funktionen werden Moonraker und Lava benötigt. Spoolman ist optional.","Detectadas y aplicadas":"Erkannt und zugeordnet","Revisión manual":"Manuelle Prüfung","Las coincidencias ambiguas no se asignan.":"Mehrdeutige Treffer werden nicht zugeordnet."},"it":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Per tutte le funzioni servono Moonraker e Lava. Spoolman è opzionale.","Detectadas y aplicadas":"Rilevate e assegnate","Revisión manual":"Verifica manuale","Las coincidencias ambiguas no se asignan.":"Le corrispondenze ambigue non vengono assegnate."},"pt":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Para todas as funcionalidades, configure Moonraker e Lava. Spoolman é opcional.","Detectadas y aplicadas":"Detetadas e atribuídas","Revisión manual":"Revisão manual","Las coincidencias ambiguas no se asignan.":"As correspondências ambíguas não são atribuídas."},"nl":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Voor alle functies zijn Moonraker en Lava nodig. Spoolman is optioneel.","Detectadas y aplicadas":"Gedetecteerd en toegewezen","Revisión manual":"Handmatige controle","Las coincidencias ambiguas no se asignan.":"Onduidelijke overeenkomsten worden niet toegewezen."}};
const CARD_WIZARD_I18N={"en":{"Configuración inicial":"Initial setup","1. Impresora":"1. Printer","2. Cabezales":"2. Toolheads","3. Funciones opcionales":"3. Optional features","Detectar entidades automáticamente":"Auto-detect entities","Anterior":"Back","Siguiente":"Next","Terminar":"Finish","Paso":"Step","de":"of","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Select the main entities to display your Snapmaker U1 status.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Assign the temperature sensors. You can configure additional sensors later.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"Camera, Spoolman and electricity can also be configured later in the advanced editor."},"pt":{"Configuración inicial":"Configuração inicial","1. Impresora":"1. Impressora","2. Cabezales":"2. Cabeças","3. Funciones opcionales":"3. Funções opcionais","Detectar entidades automáticamente":"Detetar entidades automaticamente","Anterior":"Anterior","Siguiente":"Seguinte","Terminar":"Concluir","Paso":"Passo","de":"de","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Selecione as entidades principais para mostrar o estado da Snapmaker U1.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Associe os sensores de temperatura. Pode configurar outros sensores mais tarde.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"A câmara, Spoolman e a eletricidade podem ser configurados depois no editor avançado."},"fr":{"Configuración inicial":"Configuration initiale","1. Impresora":"1. Imprimante","2. Cabezales":"2. Têtes d'impression","3. Funciones opcionales":"3. Fonctions facultatives","Detectar entidades automáticamente":"Détecter automatiquement les entités","Anterior":"Précédent","Siguiente":"Suivant","Terminar":"Terminer","Paso":"Étape","de":"sur","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Sélectionnez les entités principales pour afficher l'état de la Snapmaker U1.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Associez les capteurs de température. Vous pourrez compléter les autres capteurs plus tard.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"La caméra, Spoolman et l'électricité pourront être configurés dans l'éditeur avancé."},"de":{"Configuración inicial":"Ersteinrichtung","1. Impresora":"1. Drucker","2. Cabezales":"2. Druckköpfe","3. Funciones opcionales":"3. Optionale Funktionen","Detectar entidades automáticamente":"Entitäten automatisch erkennen","Anterior":"Zurück","Siguiente":"Weiter","Terminar":"Fertigstellen","Paso":"Schritt","de":"von","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Wähle die wichtigsten Entitäten für den Status deiner Snapmaker U1.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Ordne die Temperatursensoren zu. Weitere Sensoren kannst du später konfigurieren.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"Kamera, Spoolman und Strom lassen sich später im erweiterten Editor konfigurieren."},"it":{"Configuración inicial":"Configurazione iniziale","1. Impresora":"1. Stampante","2. Cabezales":"2. Testine","3. Funciones opcionales":"3. Funzioni opzionali","Detectar entidades automáticamente":"Rileva automaticamente le entità","Anterior":"Indietro","Siguiente":"Avanti","Terminar":"Fine","Paso":"Passo","de":"di","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Seleziona le entità principali per mostrare lo stato della Snapmaker U1.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Assegna i sensori di temperatura. Potrai configurare altri sensori in seguito.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"Fotocamera, Spoolman ed elettricità si possono configurare nell'editor avanzato."},"nl":{"Configuración inicial":"Eerste configuratie","1. Impresora":"1. Printer","2. Cabezales":"2. Printkoppen","3. Funciones opcionales":"3. Optionele functies","Detectar entidades automáticamente":"Entiteiten automatisch detecteren","Anterior":"Vorige","Siguiente":"Volgende","Terminar":"Voltooien","Paso":"Stap","de":"van","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Selecteer de belangrijkste entiteiten om de status van de Snapmaker U1 te tonen.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Koppel de temperatuursensoren. Andere sensoren kun je later instellen.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"Camera, Spoolman en elektriciteit kunnen later in de geavanceerde editor worden ingesteld."}};
const CARD_EDITOR_EXTRA_I18N={"en":{"Fondo de la imagen de la impresora":"Printer image background","Oscuro":"Dark","Claro":"Light","Automático (tema de HA)":"Automatic (HA theme)","Spoolman (opcional)":"Spoolman (optional)","Introduce el ID de cada bobina de Spoolman. Si no utilizas Spoolman, deja estos campos vacíos.":"Enter each Spoolman spool ID. Leave these fields empty if you do not use Spoolman.","Bobina T":"Spool T","Sin Spoolman":"No Spoolman","Mostrar inventario completo de Spoolman (opcional)":"Show full Spoolman inventory (optional)","Control de filamento":"Filament monitoring","Margen de seguridad (%)":"Safety margin (%)","0 % = comparación exacta; puedes añadir un margen si lo deseas.":"0% = exact comparison; you can add a safety margin.","Visualización y electricidad":"Display and electricity","Modo de tarjeta":"Card display mode","Completo":"Full","Compacto":"Compact","Origen del precio eléctrico":"Electricity price source","Sensor de Home Assistant":"Home Assistant sensor","Precio fijo":"Fixed price","Sensor de precio (€/kWh)":"Price sensor (€/kWh)","Precio fijo (€/kWh)":"Fixed price (€/kWh)","Miniatura abierta por defecto":"Thumbnail expanded by default","Cámara abierta por defecto":"Camera expanded by default"},"pt":{"Fondo de la imagen de la impresora":"Fundo da imagem da impressora","Oscuro":"Escuro","Claro":"Claro","Automático (tema de HA)":"Automático (tema do HA)","Spoolman (opcional)":"Spoolman (opcional)","Control de filamento":"Monitorização do filamento","Margen de seguridad (%)":"Margem de segurança (%)","Modo de tarjeta":"Modo do cartão","Sensor de Home Assistant":"Sensor do Home Assistant","Precio fijo":"Preço fixo","Miniatura abierta por defecto":"Miniatura aberta por predefinição","Cámara abierta por defecto":"Câmara aberta por predefinição"},"fr":{"Fondo de la imagen de la impresora":"Fond de l'image de l'imprimante","Oscuro":"Sombre","Claro":"Clair","Automático (tema de HA)":"Automatique (thème HA)","Spoolman (opcional)":"Spoolman (facultatif)","Control de filamento":"Surveillance du filament","Margen de seguridad (%)":"Marge de sécurité (%)","Modo de tarjeta":"Mode de la carte","Sensor de Home Assistant":"Capteur Home Assistant","Precio fijo":"Prix fixe","Miniatura abierta por defecto":"Miniature ouverte par défaut","Cámara abierta por defecto":"Caméra ouverte par défaut"},"de":{"Fondo de la imagen de la impresora":"Hintergrund des Druckerbilds","Oscuro":"Dunkel","Claro":"Hell","Automático (tema de HA)":"Automatisch (HA-Design)","Spoolman (opcional)":"Spoolman (optional)","Control de filamento":"Filamentüberwachung","Margen de seguridad (%)":"Sicherheitszuschlag (%)","Modo de tarjeta":"Kartenansicht","Sensor de Home Assistant":"Home Assistant-Sensor","Precio fijo":"Festpreis","Miniatura abierta por defecto":"Vorschaubild standardmäßig geöffnet","Cámara abierta por defecto":"Kamera standardmäßig geöffnet"},"it":{"Fondo de la imagen de la impresora":"Sfondo dell'immagine della stampante","Oscuro":"Scuro","Claro":"Chiaro","Automático (tema de HA)":"Automatico (tema HA)","Spoolman (opcional)":"Spoolman (opzionale)","Control de filamento":"Monitoraggio filamento","Margen de seguridad (%)":"Margine di sicurezza (%)","Modo de tarjeta":"Modalità scheda","Sensor de Home Assistant":"Sensore Home Assistant","Precio fijo":"Prezzo fisso","Miniatura abierta por defecto":"Anteprima aperta per impostazione predefinita","Cámara abierta por defecto":"Fotocamera aperta per impostazione predefinita"},"nl":{"Fondo de la imagen de la impresora":"Achtergrond van printerafbeelding","Oscuro":"Donker","Claro":"Licht","Automático (tema de HA)":"Automatisch (HA-thema)","Spoolman (opcional)":"Spoolman (optioneel)","Control de filamento":"Filamentbewaking","Margen de seguridad (%)":"Veiligheidsmarge (%)","Modo de tarjeta":"Kaartweergave","Sensor de Home Assistant":"Home Assistant-sensor","Precio fijo":"Vaste prijs","Miniatura abierta por defecto":"Miniatuur standaard geopend","Cámara abierta por defecto":"Camera standaard geopend"}};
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
const SNAPMAKER_U1_PHOTO="data:image/webp;base64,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";
/* Same exact crop/geometry with a light neutral background
   (background replaced by flood fill from the embedded dark photo),
   so spool overlays and labels stay aligned in both variants. */
const SNAPMAKER_U1_PHOTO_LIGHT="data:image/webp;base64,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";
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
      if(spoolData[i].empty){const emptyLabel=({es:"Libre",en:"Empty",fr:"Vide",de:"Leer",it:"Vuoto",pt:"Vazio",nl:"Leeg"})[lang]||"Empty";return `<div class="tool empty"><div class="empty-slot">${i+1}<small>${emptyLabel}</small></div></div>`;}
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
      return `<div data-spool-tool="${i}" role="button" tabindex="0" title="${lang==="es"?"Ver propiedades de la bobina":"View spool properties"}" class="tool ${selected?"selected":""} ${feeding?"feeding":""} ${planned?"planned":""}" style="--filament:${safeColor}"><strong class="tool-name">${i+1}</strong><div class="spool-side"><div class="spool-rim"></div><div class="spool-winding"></div><div class="spool-rim rear"></div></div><small>${material}</small><span>${grams}</span>${feeding?`<em class="tool-active-label">${this.esc(snapmakerV020Text("inUse",lang))}</em>`:planned?`<em class="tool-planned">${this.esc(cardTranslate("En este trabajo",lang))}</em>`:""}</div>`;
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
    // Boxes measured on the tighter crop; sized to fully cover the
    // original spool winding (beta.3 ellipse let the photo's yellow
    // lower-left spool peek out around a white overlay).
    const photoSpoolBoxes=[
      {left:18.4,top:27.5,width:5.3,height:22.5},
      {left:17.5,top:56.6,width:6.2,height:23.5},
      {left:75.7,top:27.5,width:5.3,height:22.5},
      {left:75.1,top:56.6,width:6.2,height:23.5}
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
      const material=valid(data.material)?String(data.material).trim():"";
      // Visible spool numbering is 1-4 (internal tool index + 1):
      // big number beside the spool in the outer side margin (beta.6,
      // above the spool was hard to read), material and weight stacked
      // below it, plain text with no pill background.
      const labelSide=i<2?"label-left":"label-right";
      const meta=data.empty?`<span class="photo-material">${this.esc(emptyLabel)}</span>`:[material?`<span class="photo-material">${this.esc(material)}</span>`:"",hasGrams?`<span class="photo-weight">${Math.round(weight)} g</span>`:""].filter(Boolean).join("");
      return `<div class="photo-spool ${data.empty?"photo-empty":""} ${isActive?"photo-active":""} ${isPlanned&&!isActive?"photo-planned":""}" data-photo-tool="${i}" data-photo-color="${color}"${hasGrams?` data-photo-grams="${Math.round(weight)}"`:""}${material?` data-photo-material="${this.esc(material)}"`:""} style="left:${box.left}%;top:${box.top}%;width:${box.width}%;height:${box.height}%;--filament:${color};--photo-phase:${photoPhase}"><span class="photo-winding"></span><span class="photo-number ${labelSide}">${i+1}</span>${meta?`<span class="photo-meta ${labelSide}">${meta}</span>`:""}</div>`;
    }).join("");
    const photoLegend=(printing||paused)&&[0,1,2,3].some(i=>plannedTools[i]||active===i)?`<div class="u1-photo-legend">${this.esc(snapmakerV020Text("photoLegend",lang))}</div>`:"";
    const photoBgMode=["dark","light","auto"].includes(c.printer_image_background)?c.printer_image_background:"dark";
    const photoLight=photoBgMode==="light"||(photoBgMode==="auto"&&this._hass?.themes?.darkMode===false);
    const photoHtml=`<div class="u1-photo-wrap"><div class="u1-photo ${photoLight?"photo-light":"photo-dark"} ${offline?"photo-offline":""}" data-photo-background="${photoLight?"light":"dark"}"><img src="${photoLight?SNAPMAKER_U1_PHOTO_LIGHT:SNAPMAKER_U1_PHOTO}" alt="${this.esc(snapmakerV020Text("photoAlt",lang))}" draggable="false">${photoSpools}</div>${photoLegend}</div>`;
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
        if(match){const tool=Number(match[1]);const relevant=(printing||paused)&&(active===tool||plannedTools[tool]);warnings.push((lang==="es"?"Aviso de filamento en la bobina ":"Filament warning on spool ")+(tool+1)+(relevant?(lang==="es"?" · Revisa el filamento":" · Check filament"):(lang==="es"?" · Puede ser de una impresión anterior":" · May be from a previous print")));}
        else warnings.push(message||(lang==="es"?"La impresora comunica una incidencia":"Printer reports an issue"));
      }
    }
    if(printing||paused){for(let i=0;i<4;i++)if(slotPresent[i]===false&&(plannedTools[i]||active===i))warnings.push("Bobina "+(i+1)+": falta filamento");}
    const required=[0,1,2,3].map(i=>{const v=this.read(c["tool"+i+"_job_estimated"]);const n=Number(v);return valid(v)&&Number.isFinite(n)&&n>0?n:null;});
    const marginRaw=Number(c.filament_safety_margin??0);
    const filamentMargin=Number.isFinite(marginRaw)?Math.max(0,Math.min(100,marginRaw)):0;
    const filamentCheck=(printing||paused)?required.map((need,i)=>{if(need===null||!Number.isFinite(need)||need<=0)return {i,unused:true,low:false,unknown:false};const raw=spoolData[i].weight;const available=raw!==null&&raw!==undefined&&String(raw).trim()!==""&&valid(raw)&&Number.isFinite(Number(raw))?Number(raw):null;const needed=need*(1+filamentMargin/100);if(available===null||spoolData[i].empty)return {i,need,needed,available:null,low:false,unknown:true};return {i,need,needed,available,low:available<needed,unknown:false};}).filter(Boolean):[];
    for(const f of filamentCheck)if(f.low)warnings.push("Bobina "+(f.i+1)+": filamento insuficiente ("+Math.round(f.available)+" g / "+Math.round(f.needed)+" g con margen)");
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
    const filamentHtml=hasSpoolmanMapping&&filamentCheck.length?`<div class="filament-check">${filamentCheck.map(f=>`<span class="${f.unused?"unknown":f.unknown?"unknown":f.low?"low":"ok"}">${f.i+1}: ${f.unused?"-- / --":(f.available===null?"sin lectura":Math.round(f.available)+" g")+" / "+Math.round(f.needed)+" g "+(f.unknown?"?":f.low?"⚠":"✓")}</span>`).join("")}</div>`:"";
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
      .u1-photo{position:relative;width:min(430px,100%);aspect-ratio:1600/1320;border-radius:14px;overflow:hidden;background:#101216;box-shadow:0 8px 22px #0006}
      .u1-photo img{display:block;width:100%;height:100%;object-fit:cover;user-select:none}
      .u1-photo.photo-offline img{filter:grayscale(.55) brightness(.72)}
      .photo-spool{position:absolute;pointer-events:none}
      .photo-winding{position:absolute;inset:0;border-radius:42%/6%;background:repeating-linear-gradient(0deg,color-mix(in srgb,var(--filament) 84%,#000) 0 2px,var(--filament) 2px 4px,color-mix(in srgb,var(--filament) 88%,#fff) 4px 5px);box-shadow:inset 2px 0 4px #0006,inset -2px 0 3px #fff3,inset 0 5px 7px #fff2,inset 0 -7px 9px #0006;opacity:1}
      .u1-photo.photo-light{background:#e7edf2;box-shadow:0 8px 22px #0003,inset 0 0 0 1px #b9c6d2}
      .u1-photo.photo-light .photo-number{color:#16222e;text-shadow:0 1px 2px #fff,0 0 8px #fffd,0 0 14px #fff9}
      .u1-photo.photo-light .photo-meta{color:#1d2c3a;text-shadow:0 1px 3px #fffc,0 0 7px #fffa}
      .u1-photo.photo-light .photo-weight{color:#3d5266}
      /* White/light filament stays visible on both backgrounds:
         soft grey edge around the winding, clean white inside. */
      .photo-winding{outline:1px solid color-mix(in srgb,var(--filament) 55%,#5a6a78);outline-offset:-1px}
      .photo-empty .photo-winding{background:repeating-linear-gradient(0deg,#3a4148 0 2px,#59616a 2px 4px);opacity:.55}
      .photo-planned .photo-winding{outline:2px solid var(--filament);outline-offset:2px;filter:drop-shadow(0 0 5px var(--filament))}
      .photo-active .photo-winding{animation:photo-spool-flow 1.2s linear infinite;animation-delay:var(--photo-phase,0s);outline:2px solid var(--filament);outline-offset:2px}
      .photo-active::after{content:"";position:absolute;inset:-7px;border-radius:42%/6%;border:2px solid var(--filament);animation:photo-spool-pulse 1.6s ease-out infinite;animation-delay:var(--photo-phase,0s)}
      @keyframes photo-spool-flow{to{background-position:0 10px;filter:brightness(1.18) drop-shadow(0 0 7px var(--filament))}}
      @keyframes photo-spool-pulse{0%{opacity:.95;transform:scale(.96)}70%{opacity:0;transform:scale(1.14)}100%{opacity:0;transform:scale(1.14)}}
      .photo-number{position:absolute;top:50%;transform:translateY(-50%);font-size:19px;font-weight:900;line-height:1;color:#fff;text-shadow:0 1px 2px #000,0 0 8px #000d,0 0 14px #0009}
      .photo-number.label-left{right:calc(100% + 16px)}
      .photo-number.label-right{left:calc(100% + 16px)}
      .photo-meta{position:absolute;top:calc(100% + 4px);display:flex;flex-direction:column;white-space:nowrap;line-height:1.3;color:#eef5fa;text-shadow:0 1px 3px #000c,0 0 7px #000a}
      .photo-meta.label-left{right:calc(100% + 6px);align-items:flex-end;text-align:right}
      .photo-meta.label-right{left:calc(100% + 6px);align-items:flex-start;text-align:left}
      .photo-material{font-size:11px;font-weight:750}
      .photo-weight{font-size:11px;font-weight:650;color:#c7d5df}
      .photo-planned .photo-number,.photo-active .photo-number{text-decoration:underline 2px var(--filament);text-underline-offset:3px}
      .photo-active .photo-number{filter:drop-shadow(0 0 5px var(--filament))}
      .u1-photo-legend{font-size:10px;color:var(--u1-muted,#8aa);text-align:center}
      .tool-name{font-size:10px;font-weight:800;color:var(--u1-muted,#8aa);line-height:1}
      ha-card.power-off:not(.editor-preview) .u1-photo{width:min(320px,88%)}
      .compact .u1-photo{width:min(320px,88%)}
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
    const extra=document.createElement("details");extra.className="group";extra.innerHTML='<summary>Visualización y electricidad</summary><label>Modo de tarjeta</label><select data-display><option value="full">Completo</option><option value="compact">Compacto</option></select><label>Fondo de la imagen de la impresora</label><select data-photo-bg><option value="dark">Oscuro</option><option value="light">Claro</option><option value="auto">Automático (tema de HA)</option></select><label>Origen del precio eléctrico</label><select data-price-mode><option value="sensor">Sensor de Home Assistant</option><option value="fixed">Precio fijo</option></select><div data-sensor-row><label>Sensor de precio (€/kWh)</label><ha-entity-picker data-price-sensor allow-custom-entity></ha-entity-picker></div><div data-fixed-row><label>Precio fijo (€/kWh)</label><input data-rate type="number" min="0" step="0.0001" placeholder="0.0753"></input></div>';
    extra.dataset.editorGroup="electricity";extra.open=this._openGroups?.has("electricity")??false;this.shadowRoot.appendChild(extra);
    const display=extra.querySelector("[data-display]");display.value=this._config.display_mode||"full";display.addEventListener("change",()=>this.change("display_mode",display.value));
    const photoBg=extra.querySelector("[data-photo-bg]");photoBg.value=["dark","light","auto"].includes(this._config.printer_image_background)?this._config.printer_image_background:"dark";photoBg.addEventListener("change",()=>this.change("printer_image_background",photoBg.value));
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
