/* Snapmaker U1 Card — MIT License. */
const DEFAULTS = {};
const CARD_EXTRA_I18N={"en":{"Trabajo actual":"Current job","En este trabajo":"Used in this job"},"fr":{"Trabajo actual":"Impression en cours","En este trabajo":"Utilisé pour cette impression","Finalización estimada":"Fin estimée"},"de":{"Trabajo actual":"Aktueller Druck","En este trabajo":"Für diesen Druck","Finalización estimada":"Voraussichtliches Ende"},"it":{"Trabajo actual":"Stampa attuale","En este trabajo":"Usato in questa stampa","Finalización estimada":"Fine prevista"},"pt":{"Trabajo actual":"Impressão atual","En este trabajo":"Usado nesta impressão","Finalización estimada":"Conclusão prevista"},"nl":{"Trabajo actual":"Huidige print","En este trabajo":"Gebruikt voor deze print","Finalización estimada":"Verwacht einde"}};
const CARD_I18N={...{"fr":{"Apagada":"Hors ligne","Imprimiendo":"Impression","En pausa":"En pause","Disponible":"Disponible","En espera":"En attente","Capa":"Couche","Tiempo restante":"Temps restant","Cama":"Plateau","Interior":"Chambre","Pausar":"Pause","Reanudar":"Reprendre","Parar":"Arrêter","Emergencia":"Urgence","Vista previa de la pieza":"Aperçu de l'impression","Cámara de la impresora":"Caméra de l'imprimante","Inventario Spoolman":"Inventaire Spoolman","bobinas":"bobines","Potencia":"Puissance","Trabajo":"Travail","Coste":"Coût"},"de":{"Apagada":"Offline","Imprimiendo":"Druckt","En pausa":"Pausiert","Disponible":"Bereit","En espera":"Standby","Capa":"Schicht","Tiempo restante":"Restzeit","Cama":"Druckbett","Interior":"Bauraum","Pausar":"Pause","Reanudar":"Fortsetzen","Parar":"Stoppen","Emergencia":"Not-Aus","Vista previa de la pieza":"Druckvorschau","Cámara de la impresora":"Druckerkamera","Inventario Spoolman":"Spoolman-Bestand","bobinas":"Spulen","Potencia":"Leistung","Trabajo":"Auftrag","Coste":"Kosten"},"it":{"Apagada":"Offline","Imprimiendo":"In stampa","En pausa":"In pausa","Disponible":"Disponibile","En espera":"In attesa","Capa":"Strato","Tiempo restante":"Tempo rimanente","Cama":"Piano","Interior":"Camera","Pausar":"Pausa","Reanudar":"Riprendi","Parar":"Ferma","Emergencia":"Emergenza","Vista previa de la pieza":"Anteprima stampa","Cámara de la impresora":"Fotocamera stampante","Inventario Spoolman":"Inventario Spoolman","bobinas":"bobine","Potencia":"Potenza","Trabajo":"Lavoro","Coste":"Costo"},"pt":{"Apagada":"Desligada","Imprimiendo":"A imprimir","En pausa":"Em pausa","Disponible":"Disponível","En espera":"Em espera","Capa":"Camada","Tiempo restante":"Tempo restante","Cama":"Mesa","Interior":"Câmara","Pausar":"Pausar","Reanudar":"Retomar","Parar":"Parar","Emergencia":"Emergência","Vista previa de la pieza":"Pré-visualização","Cámara de la impresora":"Câmara da impressora","Inventario Spoolman":"Inventário Spoolman","bobinas":"bobinas","Potencia":"Potência","Trabajo":"Trabalho","Coste":"Custo"},"nl":{"Apagada":"Offline","Imprimiendo":"Bezig met printen","En pausa":"Gepauzeerd","Disponible":"Beschikbaar","En espera":"Stand-by","Capa":"Laag","Tiempo restante":"Resterende tijd","Cama":"Printbed","Interior":"Kamer","Pausar":"Pauzeren","Reanudar":"Hervatten","Parar":"Stoppen","Emergencia":"Noodstop","Vista previa de la pieza":"Afdrukvoorbeeld","Cámara de la impresora":"Printercamera","Inventario Spoolman":"Spoolman-voorraad","bobinas":"spoelen","Potencia":"Vermogen","Trabajo":"Taak","Coste":"Kosten"}},en:{"Apagada":"Offline","Imprimiendo":"Printing","En pausa":"Paused","Disponible":"Available","En espera":"Standby","Capa":"Layer","Tiempo restante":"Time left","Cama":"Bed","Interior":"Chamber","Pausar":"Pause","Reanudar":"Resume","Parar":"Stop","Emergencia":"Emergency","Vista previa de la pieza":"Print preview","Cámara de la impresora":"Printer camera","Inventario Spoolman":"Spoolman inventory","bobinas":"spools","Potencia":"Power","Trabajo":"Job","Coste":"Cost","Finalización estimada":"Estimated finish","Miniatura no disponible":"Thumbnail unavailable","La impresora comunica una incidencia":"The printer reports an issue","falta filamento":"filament missing","Filamento":"Filament","Completo":"Full","Compacto":"Compact","Desconocido":"Unknown","No se pudo ejecutar":"Could not execute","Revisa la conexión de la impresora.":"Check the printer connection.","¿Cancelar la impresión actual?":"Cancel the current print?","¿Ejecutar PARADA DE EMERGENCIA? Puede interrumpir inmediatamente el funcionamiento.":"Execute EMERGENCY STOP? This may immediately interrupt operation."}};
const CARD_WIZARD_EXTRA_I18N={"fr":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Pour profiter de toutes les fonctions, configurez Moonraker et Lava. Spoolman est facultatif.","Detectadas y aplicadas":"Détectées et attribuées","Revisión manual":"Vérification manuelle","Las coincidencias ambiguas no se asignan.":"Les correspondances ambiguës ne sont pas attribuées."},"de":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Für alle Funktionen werden Moonraker und Lava benötigt. Spoolman ist optional.","Detectadas y aplicadas":"Erkannt und zugeordnet","Revisión manual":"Manuelle Prüfung","Las coincidencias ambiguas no se asignan.":"Mehrdeutige Treffer werden nicht zugeordnet."},"it":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Per tutte le funzioni servono Moonraker e Lava. Spoolman è opzionale.","Detectadas y aplicadas":"Rilevate e assegnate","Revisión manual":"Verifica manuale","Las coincidencias ambiguas no se asignan.":"Le corrispondenze ambigue non vengono assegnate."},"pt":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Para todas as funcionalidades, configure Moonraker e Lava. Spoolman é opcional.","Detectadas y aplicadas":"Detetadas e atribuídas","Revisión manual":"Revisão manual","Las coincidencias ambiguas no se asignan.":"As correspondências ambíguas não são atribuídas."},"nl":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Voor alle functies zijn Moonraker en Lava nodig. Spoolman is optioneel.","Detectadas y aplicadas":"Gedetecteerd en toegewezen","Revisión manual":"Handmatige controle","Las coincidencias ambiguas no se asignan.":"Onduidelijke overeenkomsten worden niet toegewezen."}};
const CARD_WIZARD_I18N={"en":{"Configuración inicial":"Initial setup","1. Impresora":"1. Printer","2. Cabezales":"2. Toolheads","3. Funciones opcionales":"3. Optional features","Detectar entidades automáticamente":"Auto-detect entities","Anterior":"Back","Siguiente":"Next","Terminar":"Finish","Paso":"Step","de":"of","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Select the main entities to display your Snapmaker U1 status.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Assign the temperature sensors. You can configure additional sensors later.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"Camera, Spoolman and electricity can also be configured later in the advanced editor."},"pt":{"Configuración inicial":"Configuração inicial","1. Impresora":"1. Impressora","2. Cabezales":"2. Cabeças","3. Funciones opcionales":"3. Funções opcionais","Detectar entidades automáticamente":"Detetar entidades automaticamente","Anterior":"Anterior","Siguiente":"Seguinte","Terminar":"Concluir","Paso":"Passo","de":"de","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Selecione as entidades principais para mostrar o estado da Snapmaker U1.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Associe os sensores de temperatura. Pode configurar outros sensores mais tarde.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"A câmara, Spoolman e a eletricidade podem ser configurados depois no editor avançado."},"fr":{"Configuración inicial":"Configuration initiale","1. Impresora":"1. Imprimante","2. Cabezales":"2. Têtes d'impression","3. Funciones opcionales":"3. Fonctions facultatives","Detectar entidades automáticamente":"Détecter automatiquement les entités","Anterior":"Précédent","Siguiente":"Suivant","Terminar":"Terminer","Paso":"Étape","de":"sur","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Sélectionnez les entités principales pour afficher l'état de la Snapmaker U1.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Associez les capteurs de température. Vous pourrez compléter les autres capteurs plus tard.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"La caméra, Spoolman et l'électricité pourront être configurés dans l'éditeur avancé."},"de":{"Configuración inicial":"Ersteinrichtung","1. Impresora":"1. Drucker","2. Cabezales":"2. Druckköpfe","3. Funciones opcionales":"3. Optionale Funktionen","Detectar entidades automáticamente":"Entitäten automatisch erkennen","Anterior":"Zurück","Siguiente":"Weiter","Terminar":"Fertigstellen","Paso":"Schritt","de":"von","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Wähle die wichtigsten Entitäten für den Status deiner Snapmaker U1.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Ordne die Temperatursensoren zu. Weitere Sensoren kannst du später konfigurieren.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"Kamera, Spoolman und Strom lassen sich später im erweiterten Editor konfigurieren."},"it":{"Configuración inicial":"Configurazione iniziale","1. Impresora":"1. Stampante","2. Cabezales":"2. Testine","3. Funciones opcionales":"3. Funzioni opzionali","Detectar entidades automáticamente":"Rileva automaticamente le entità","Anterior":"Indietro","Siguiente":"Avanti","Terminar":"Fine","Paso":"Passo","de":"di","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Seleziona le entità principali per mostrare lo stato della Snapmaker U1.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Assegna i sensori di temperatura. Potrai configurare altri sensori in seguito.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"Fotocamera, Spoolman ed elettricità si possono configurare nell'editor avanzato."},"nl":{"Configuración inicial":"Eerste configuratie","1. Impresora":"1. Printer","2. Cabezales":"2. Printkoppen","3. Funciones opcionales":"3. Optionele functies","Detectar entidades automáticamente":"Entiteiten automatisch detecteren","Anterior":"Vorige","Siguiente":"Volgende","Terminar":"Voltooien","Paso":"Stap","de":"van","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Selecteer de belangrijkste entiteiten om de status van de Snapmaker U1 te tonen.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Koppel de temperatuursensoren. Andere sensoren kun je later instellen.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"Camera, Spoolman en elektriciteit kunnen later in de geavanceerde editor worden ingesteld."}};
const CARD_EDITOR_EXTRA_I18N={"en":{"Fondo de la imagen de la impresora":"Printer image background","Oscuro":"Dark","Claro":"Light","Automático (fondo de HA)":"Automatic (HA background)","Spoolman (opcional)":"Spoolman (optional)","Introduce el ID de cada bobina de Spoolman. Si no utilizas Spoolman, deja estos campos vacíos.":"Enter each Spoolman spool ID. Leave these fields empty if you do not use Spoolman.","Bobina T":"Spool T","Sin Spoolman":"No Spoolman","Mostrar inventario completo de Spoolman (opcional)":"Show full Spoolman inventory (optional)","Control de filamento":"Filament monitoring","Margen de seguridad (%)":"Safety margin (%)","0 % = comparación exacta; puedes añadir un margen si lo deseas.":"0% = exact comparison; you can add a safety margin.","Visualización y electricidad":"Display and electricity","Modo de tarjeta":"Card display mode","Completo":"Full","Compacto":"Compact","Origen del precio eléctrico":"Electricity price source","Sensor de Home Assistant":"Home Assistant sensor","Precio fijo":"Fixed price","Sensor de precio (€/kWh)":"Price sensor (€/kWh)","Precio fijo (€/kWh)":"Fixed price (€/kWh)","Miniatura abierta por defecto":"Thumbnail expanded by default","Cámara abierta por defecto":"Camera expanded by default"},"pt":{"Fondo de la imagen de la impresora":"Fundo da imagem da impressora","Oscuro":"Escuro","Claro":"Claro","Automático (fondo de HA)":"Automático (fundo do HA)","Spoolman (opcional)":"Spoolman (opcional)","Control de filamento":"Monitorização do filamento","Margen de seguridad (%)":"Margem de segurança (%)","Modo de tarjeta":"Modo do cartão","Sensor de Home Assistant":"Sensor do Home Assistant","Precio fijo":"Preço fixo","Miniatura abierta por defecto":"Miniatura aberta por predefinição","Cámara abierta por defecto":"Câmara aberta por predefinição"},"fr":{"Fondo de la imagen de la impresora":"Fond de l'image de l'imprimante","Oscuro":"Sombre","Claro":"Clair","Automático (fondo de HA)":"Automatique (fond HA)","Spoolman (opcional)":"Spoolman (facultatif)","Control de filamento":"Surveillance du filament","Margen de seguridad (%)":"Marge de sécurité (%)","Modo de tarjeta":"Mode de la carte","Sensor de Home Assistant":"Capteur Home Assistant","Precio fijo":"Prix fixe","Miniatura abierta por defecto":"Miniature ouverte par défaut","Cámara abierta por defecto":"Caméra ouverte par défaut"},"de":{"Fondo de la imagen de la impresora":"Hintergrund des Druckerbilds","Oscuro":"Dunkel","Claro":"Hell","Automático (fondo de HA)":"Automatisch (HA-Hintergrund)","Spoolman (opcional)":"Spoolman (optional)","Control de filamento":"Filamentüberwachung","Margen de seguridad (%)":"Sicherheitszuschlag (%)","Modo de tarjeta":"Kartenansicht","Sensor de Home Assistant":"Home Assistant-Sensor","Precio fijo":"Festpreis","Miniatura abierta por defecto":"Vorschaubild standardmäßig geöffnet","Cámara abierta por defecto":"Kamera standardmäßig geöffnet"},"it":{"Fondo de la imagen de la impresora":"Sfondo dell'immagine della stampante","Oscuro":"Scuro","Claro":"Chiaro","Automático (fondo de HA)":"Automatico (sfondo HA)","Spoolman (opcional)":"Spoolman (opzionale)","Control de filamento":"Monitoraggio filamento","Margen de seguridad (%)":"Margine di sicurezza (%)","Modo de tarjeta":"Modalità scheda","Sensor de Home Assistant":"Sensore Home Assistant","Precio fijo":"Prezzo fisso","Miniatura abierta por defecto":"Anteprima aperta per impostazione predefinita","Cámara abierta por defecto":"Fotocamera aperta per impostazione predefinita"},"nl":{"Fondo de la imagen de la impresora":"Achtergrond van printerafbeelding","Oscuro":"Donker","Claro":"Licht","Automático (fondo de HA)":"Automatisch (HA-achtergrond)","Spoolman (opcional)":"Spoolman (optioneel)","Control de filamento":"Filamentbewaking","Margen de seguridad (%)":"Veiligheidsmarge (%)","Modo de tarjeta":"Kaartweergave","Sensor de Home Assistant":"Home Assistant-sensor","Precio fijo":"Vaste prijs","Miniatura abierta por defecto":"Miniatuur standaard geopend","Cámara abierta por defecto":"Camera standaard geopend"}};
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
 enlargePiece:{es:"Ampliar imagen de la pieza",en:"Enlarge piece image",fr:"Agrandir l'image de la pièce",de:"Bild des Teils vergrößern",it:"Ingrandisci immagine del pezzo",pt:"Ampliar imagem da peça",nl:"Afbeelding van het onderdeel vergroten"},
 photoAlt:{es:"Snapmaker U1 con las bobinas cargadas",en:"Snapmaker U1 with loaded spools",fr:"Snapmaker U1 avec les bobines chargées",de:"Snapmaker U1 mit geladenen Spulen",it:"Snapmaker U1 con le bobine caricate",pt:"Snapmaker U1 com as bobinas carregadas",nl:"Snapmaker U1 met geladen spoelen"},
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
/* Same exact crop/geometry as a transparent cut-out (alpha), so in
   auto mode the printer sits directly on the HA card background and
   blends with any theme. The photo carriage is inpainted out in all
   variants; a CSS carriage overlay parks/moves over the rail. */
const SNAPMAKER_U1_PHOTO_CUTOUT="data:image/webp;base64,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";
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
      const isEmpty=data.empty||(!hasGrams&&!valid(data.material));
      const color=headColors[i];
      const isActive=!isEmpty&&printing&&active===i;
      const isPlanned=!isEmpty&&(printing||paused)&&(plannedTools[i]||active===i);
      const emptyLabel=({es:"Libre",en:"Empty",fr:"Vide",de:"Leer",it:"Vuoto",pt:"Vazio",nl:"Leeg"})[lang]||"Empty";
      const material=valid(data.material)?String(data.material).trim():"";
      // Visible spool numbering is 1-4 (internal tool index + 1):
      // big number beside the spool, material and weight stacked in
      // the column outside the number (beta.14), plain text with no
      // pill background.
      const labelSide=i<2?"label-left":"label-right";
      const meta=isEmpty?`<span class="photo-material">${this.esc(emptyLabel)}</span>`:[material?`<span class="photo-material">${this.esc(material)}</span>`:"",hasGrams?`<span class="photo-weight">${Math.round(weight)} g</span>`:""].filter(Boolean).join("");
      return `<div class="photo-spool ${i<2?"photo-left":"photo-right"} ${i%2===0?"photo-upper":"photo-lower"} ${isEmpty?"photo-empty":""} ${isActive?"photo-active":""} ${isPlanned&&!isActive?"photo-planned":""}" data-photo-tool="${i}" data-photo-empty="${isEmpty}" data-photo-color="${color}"${hasGrams&&!isEmpty?` data-photo-grams="${Math.round(weight)}"`:""}${material&&!isEmpty?` data-photo-material="${this.esc(material)}"`:""} style="left:${box.left}%;top:${box.top}%;width:${box.width}%;height:${box.height}%;--filament:${color};--photo-phase:${photoPhase}">${isEmpty?"":`<span class="photo-winding"></span>`}<span class="photo-number ${labelSide}">${i+1}</span>${meta?`<span class="photo-meta ${labelSide}">${meta}</span>`:""}</div>`;
    }).join("");
    // Glowing PTFE tube overlay (beta.12): paths measured on the
    // 800x660 photo crop, one per toolhead. Only the active tool's
    // tube flows/glows in its filament colour while printing; tubes
    // of other job spools get a soft static mark, never competing.
    const photoTubePaths=[
      "M316 -6 C314 34 311 74 310 128",
      "M368 -6 C367 34 366 74 365 128",
      "M433 -6 C431 34 428 74 426 128",
      "M488 -6 C487 34 486 74 485 128"
    ];
    const photoTubes=`<svg class="photo-tubes" viewBox="0 0 800 660" preserveAspectRatio="none" aria-hidden="true" style="--photo-phase:${photoPhase}">${[0,1,2,3].map(i=>{
      const data=spoolData[i],weight=Number(data.weight);
      const empty=data.empty||(!(data.weight!==""&&valid(data.weight)&&Number.isFinite(weight))&&!valid(data.material));
      const tubeActive=!empty&&printing&&active===i;
      const tubePlanned=!empty&&!tubeActive&&(printing||paused)&&plannedTools[i];
      if(!tubeActive&&!tubePlanned)return "";
      return `<path class="photo-tube ${tubeActive?"photo-tube-active":"photo-tube-planned"}" data-photo-tube="${i}" data-photo-tube-state="${tubeActive?"active":"planned"}" d="${photoTubePaths[i]}" style="--filament:${headColors[i]}"/>`;
    }).join("")}</svg>`;
    const photoBgMode=["dark","light","auto"].includes(c.printer_image_background)?c.printer_image_background:"auto";
    const photoTheme=photoBgMode==="auto";
    const photoLight=photoBgMode==="light";
    const photoSrc=photoTheme?SNAPMAKER_U1_PHOTO_CUTOUT:photoLight?SNAPMAKER_U1_PHOTO_LIGHT:SNAPMAKER_U1_PHOTO;
    const photoBgName=photoTheme?"theme":photoLight?"light":"dark";
    // CSS carriage over the rail: parked centred when idle/paused,
    // sweeping while printing, tinted with the active filament colour.
    const carriagePhase=(-(Date.now()%4800)/1000).toFixed(2)+"s";
    const carriageColor=active!==null?headColors[active]:"#f59e0b";
    // Live temperatures on the photo (beta.16): bed temperature on
    // the build plate while a job is printing or paused, active
    // hotend temperature riding with the simulated carriage only
    // while printing. Stopped/standby/off shows neither, and a
    // missing or unavailable sensor shows nothing instead of a
    // fictitious value. Same entities the card already uses.
    const tempValue=(id)=>{const raw=this.read(id);if(!valid(raw))return null;const n=Number(raw);return Number.isFinite(n)?Math.round(n):null;};
    const bedTemp=(printing||paused)?tempValue(c.bed_temperature):null;
    const hotendTemp=printing&&active!==null?tempValue(c["extruder"+(active+1)+"_temperature"]):null;
    const photoBedTemp=bedTemp===null?"":`<div class="photo-bed-temp" data-photo-bed-temp="${bedTemp}" aria-hidden="true">${bedTemp} °C</div>`;
    // Growing piece on the build plate (beta.16): the real job
    // thumbnail when the configured thumbnail camera has one,
    // otherwise a drawn benchy in the active filament colour. It
    // reveals bottom-up with the real print progress, stays at its
    // percentage while paused, stays complete on the plate after
    // finishing until the next print or power-off, and the plate
    // is empty when stopped with no finished job.
    const thumbState=this._hass?.states?.[c.thumbnail_camera];
    const thumbPath=thumbState?.attributes?.entity_picture;
    const photoThumbUrl=thumbState&&!["unknown","unavailable"].includes(thumbState.state)&&typeof thumbPath==="string"&&thumbPath.startsWith("/api/camera_proxy/")?thumbPath:"";
    // On completion the finished piece stays complete on the plate
    // until the next print starts or the printer is switched off:
    // a complete/finished state, or standby/ready/idle while the
    // finished job thumbnail (and its file/progress) is still
    // there, keeps it at 100%. Temperatures still disappear.
    const jobFinished=["complete","completed","finished","done"].includes(normalizedState);
    const idleAfterJob=["standby","ready","idle"].includes(normalizedState)&&Boolean(photoThumbUrl)&&(progress>=99||valid(this.read(c.filename)));
    // Power cycle clears the finished piece: after switching off
    // and back on, the plate is empty again instead of resurrecting
    // the previous job. Two signals, most reliable first: the power
    // switch turned on after the print state last changed (works
    // even if the card was closed during the cycle), and a latch
    // recorded when this card itself sees the printer switched off.
    const pieceStateChangedAt=Date.parse(this._hass?.states?.[c.print_state]?.last_changed||"");
    const powerCycledSinceJob=!printing&&!paused&&Number.isFinite(switchChangedAt)&&Number.isFinite(pieceStateChangedAt)&&switchChangedAt>pieceStateChangedAt;
    const pieceClearedKey="snapmaker-u1-card-piece-cleared-v1";
    let pieceClearedFile="";
    try{pieceClearedFile=localStorage.getItem(pieceClearedKey)||"";}catch(e){}
    const currentFile=valid(this.read(c.filename))?String(this.read(c.filename)):"";
    if(printing){if(pieceClearedFile){try{localStorage.removeItem(pieceClearedKey);}catch(e){}pieceClearedFile="";}}
    else if(powerState==="off"){if(currentFile&&pieceClearedFile!==currentFile){try{localStorage.setItem(pieceClearedKey,currentFile);}catch(e){}pieceClearedFile=currentFile;}}
    const pieceCleared=powerCycledSinceJob||(Boolean(currentFile)&&pieceClearedFile===currentFile);
    const pieceComplete=!offline&&powerState!=="off"&&!pieceCleared&&(jobFinished||idleAfterJob);
    const pieceProgress=pieceComplete?100:(progressValid?progress:0);
    const pieceReveal=Math.max(3,Math.min(100,pieceProgress));
    const benchySvg=`<svg class="photo-benchy" viewBox="0 0 100 82" aria-hidden="true"><path d="M8 62 L92 62 L82 76 L20 76 Z" fill="var(--filament,#f59e0b)"/><path d="M14 62 L24 46 L58 46 L58 62 Z" fill="var(--filament,#f59e0b)" opacity=".82"/><path d="M30 46 L30 30 L52 30 L52 46 Z" fill="var(--filament,#f59e0b)"/><rect x="62" y="18" width="9" height="28" rx="2" fill="var(--filament,#f59e0b)" opacity=".9"/><path d="M58 46 Q78 34 84 50 L84 62 L74 62 L74 52 Q70 44 58 50 Z" fill="var(--filament,#f59e0b)" opacity=".72"/><rect x="36" y="35" width="10" height="8" rx="1.5" fill="#10161c" opacity=".55"/><circle cx="41" cy="55" r="4.5" fill="#10161c" opacity=".55"/></svg>`;
    // Clicking the piece opens the same enlarged thumbnail viewer
    // as "Current job and alerts" (beta.17). Only the real
    // thumbnail is clickable; the drawn benchy fallback is not, so
    // it never opens an empty viewer. The reveal clip lives on an
    // inner wrapper so the whole piece box stays tappable even at
    // low progress, when only its base is visible.
    const pieceLabel=this.esc(snapmakerV020Text("enlargePiece",lang));
    const photoPiece=(printing||paused||pieceComplete)?`<div class="photo-piece${photoThumbUrl?" photo-piece-zoom":""}" data-photo-piece="${photoThumbUrl?"thumbnail":"benchy"}" data-photo-piece-state="${pieceComplete?"complete":printing?"printing":"paused"}" data-photo-piece-progress="${pieceProgress.toFixed(0)}"${photoThumbUrl?` role="button" tabindex="0" aria-label="${pieceLabel}" title="${pieceLabel}"`:` aria-hidden="true"`} style="--piece-reveal:${pieceReveal}%;--filament:${carriageColor}"><div class="photo-piece-reveal" aria-hidden="true">${photoThumbUrl?`<img class="photo-piece-thumb" src="${this.esc(photoThumbUrl)}" alt="" draggable="false" loading="lazy">`:benchySvg}</div></div>`:"";
    const photoHotendTemp=hotendTemp===null?"":`<span class="photo-hotend-temp" data-photo-hotend-temp="${hotendTemp}" data-photo-hotend-tool="${active}">${hotendTemp} °C</span>`;
    const photoCarriage=`<div class="photo-carriage ${printing?"moving":""}" data-photo-carriage="${printing?"moving":"parked"}" aria-hidden="true" style="--filament:${carriageColor};--carriage-phase:${carriagePhase}">${photoHotendTemp}<span class="photo-carriage-dot"></span><span class="photo-nozzle"></span></div>`;
    const photoHtml=`<div class="u1-photo-wrap"><div class="u1-photo photo-${photoBgName} ${offline?"photo-offline":""}" data-photo-background="${photoBgName}"><img src="${photoSrc}" alt="${this.esc(snapmakerV020Text("photoAlt",lang))}" draggable="false">${photoTubes}${photoCarriage}${photoSpools}${photoPiece}${photoBedTemp}</div></div>`;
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
      /* Responsive stage (beta.11, gutter widened in beta.14): the
         photo plus its side numbers and labels scale as one unit.
         48px of label gutter is reserved on each side inside the
         card width, so the outer material/weight column, the number
         and the spool all fit without clipping on mobile. */
      .u1-photo-wrap{display:flex;flex-direction:column;align-items:center;width:100%;max-width:100%;box-sizing:border-box;overflow:hidden}
      .u1-photo{position:relative;width:min(430px,calc(100% - 96px));aspect-ratio:1600/1320;border-radius:14px;overflow:hidden;background:#101216;box-shadow:0 8px 22px #0006}
      .u1-photo.photo-dark{background:#101216}
      .u1-photo img{display:block;width:100%;height:100%;object-fit:cover;user-select:none}
      .u1-photo.photo-offline img{filter:grayscale(.55) brightness(.72)}
      .photo-spool{position:absolute;pointer-events:none}
      .photo-winding{position:absolute;inset:0;border-radius:42%/6%;background:repeating-linear-gradient(0deg,color-mix(in srgb,var(--filament) 84%,#000) 0 2px,var(--filament) 2px 4px,color-mix(in srgb,var(--filament) 88%,#fff) 4px 5px);box-shadow:inset 2px 0 4px #0006,inset -2px 0 3px #fff3,inset 0 5px 7px #fff2,inset 0 -7px 9px #0006;opacity:1}
      .u1-photo.photo-light{background:#e7edf2;box-shadow:0 8px 22px #0003,inset 0 0 0 1px #b9c6d2}
      /* Auto: transparent cut-out directly on the HA card background,
         labels in theme text colours so they read on any theme. */
      .u1-photo.photo-theme{background:transparent;box-shadow:none;border-radius:0;overflow:visible}
      .u1-photo.photo-theme .photo-number{color:var(--primary-text-color,#eef5fa);text-shadow:0 1px 2px color-mix(in srgb,var(--primary-text-color,#000) 25%,transparent)}
      .u1-photo.photo-theme .photo-meta{color:var(--primary-text-color,#eef5fa);text-shadow:none}
      .u1-photo.photo-theme .photo-weight{color:var(--secondary-text-color,#c7d5df)}
      /* Simulated hotend carriage sweeping the rail while printing. */
      /* Glowing filament tube for the active toolhead (beta.12). */
      .photo-tubes{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
      .photo-tube{fill:none;stroke:var(--filament);stroke-linecap:round}
      .photo-tube-planned{stroke-width:5;opacity:.38;filter:drop-shadow(0 0 3px var(--filament))}
      .photo-tube-active{stroke-width:7;stroke-dasharray:11 9;opacity:.95;filter:drop-shadow(0 0 5px var(--filament)) drop-shadow(0 0 11px var(--filament));animation:photo-tube-flow 1.1s linear infinite;animation-delay:var(--photo-phase,0s)}
      @keyframes photo-tube-flow{to{stroke-dashoffset:-40}}
      .photo-carriage{position:absolute;left:46.6%;top:22.2%;width:6.8%;height:13%;border-radius:22% 22% 10% 10%;background:linear-gradient(180deg,#fdfdfd,#dfe3e6 70%,#c9ced3);box-shadow:inset -2px 0 4px #0003,inset 2px 0 4px #fff,0 3px 7px #0007;pointer-events:none;will-change:transform}
      .photo-carriage-dot{position:absolute;left:50%;bottom:9%;width:58%;aspect-ratio:1;transform:translateX(-50%);border-radius:50%;background:radial-gradient(circle at 38% 34%,#ffb347,#f58a07 62%,#c25e00);box-shadow:inset 0 0 0 2px #8a4a0033}
      .photo-nozzle{position:absolute;left:50%;bottom:-7%;width:16%;aspect-ratio:1;transform:translateX(-50%);border-radius:50%;background:var(--filament,#f59e0b);opacity:.0}
      .photo-carriage.moving{animation:photo-carriage-sweep 4.8s ease-in-out infinite;animation-delay:var(--carriage-phase,0s)}
      .photo-carriage.moving .photo-nozzle{opacity:1;box-shadow:0 0 9px 3px var(--filament,#f59e0b);animation:photo-nozzle-glow 1.2s ease-in-out infinite;animation-delay:var(--photo-phase,0s)}
      @keyframes photo-carriage-sweep{0%,100%{transform:translateX(-235%)}50%{transform:translateX(235%)}}
      @keyframes photo-nozzle-glow{50%{filter:brightness(1.45)}}
      .u1-photo.photo-light .photo-number{color:#16222e;text-shadow:0 1px 2px #fff,0 0 8px #fffd,0 0 14px #fff9}
      .u1-photo.photo-light .photo-meta{color:#1d2c3a;text-shadow:0 1px 3px #fffc,0 0 7px #fffa}
      .u1-photo.photo-light .photo-weight{color:#3d5266}
      /* White/light filament stays visible on both backgrounds:
         soft grey edge around the winding, clean white inside. */
      .photo-winding{outline:1px solid color-mix(in srgb,var(--filament) 55%,#5a6a78);outline-offset:-1px}
      /* Base photo has no spools: flange and holder hub are drawn
         with the winding, so an empty slot shows nothing at all. */
      .photo-winding::before{content:"";position:absolute;top:-3%;width:24%;height:106%;border-radius:50%/4%;background:linear-gradient(90deg,#8a6a4e,#c8a37e 45%,#a37f5c);box-shadow:inset -2px 0 3px #0005,0 2px 5px #0006}
      .photo-winding::after{content:"";position:absolute;top:38%;width:34%;height:24%;border-radius:22%;background:linear-gradient(180deg,#fdfdfd,#d8dde1 70%,#b9c0c7);box-shadow:inset -2px 0 3px #0003,0 2px 5px #0006}
      .photo-left .photo-winding::before{right:100%}
      .photo-left .photo-winding::after{right:calc(100% + 18%)}
      .photo-right .photo-winding::before{left:100%}
      .photo-right .photo-winding::after{left:calc(100% + 18%)}
      .photo-planned .photo-winding{outline:2px solid var(--filament);outline-offset:2px;filter:drop-shadow(0 0 5px var(--filament))}
      .photo-active .photo-winding{animation:photo-spool-flow 1.2s linear infinite;animation-delay:var(--photo-phase,0s);outline:2px solid var(--filament);outline-offset:2px}
      .photo-active::after{content:"";position:absolute;inset:-7px;border-radius:42%/6%;border:2px solid var(--filament);animation:photo-spool-pulse 1.6s ease-out infinite;animation-delay:var(--photo-phase,0s)}
      @keyframes photo-spool-flow{to{background-position:0 10px;filter:brightness(1.18) drop-shadow(0 0 7px var(--filament))}}
      @keyframes photo-spool-pulse{0%{opacity:.95;transform:scale(.96)}70%{opacity:0;transform:scale(1.14)}100%{opacity:0;transform:scale(1.14)}}
      .photo-number{position:absolute;top:50%;transform:translateY(-50%);font-size:19px;font-weight:900;line-height:1;color:#fff;text-shadow:0 1px 2px #000,0 0 8px #000d,0 0 14px #0009}
      /* Beta.14 columns, outside-in: material/weight, number, spool.
         Both text columns centre on their spool, so upper and lower
         labels can never meet. */
      .photo-number.label-left{right:calc(100% + 18px)}
      .photo-number.label-right{left:calc(100% + 18px)}
      .photo-meta{position:absolute;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;white-space:nowrap;line-height:1.22;color:#eef5fa;text-shadow:0 1px 3px #000c,0 0 7px #000a}
      .photo-meta.label-left{right:calc(100% + 36px);align-items:flex-end;text-align:right}
      .photo-meta.label-right{left:calc(100% + 36px);align-items:flex-start;text-align:left}
      .photo-material{font-size:11px;font-weight:750}
      .photo-weight{font-size:11px;font-weight:650;color:#c7d5df}
      .photo-planned .photo-number,.photo-active .photo-number{text-decoration:underline 2px var(--filament);text-underline-offset:3px}
      .photo-active .photo-number{filter:drop-shadow(0 0 5px var(--filament))}
      .tool-name{font-size:10px;font-weight:800;color:var(--u1-muted,#8aa);line-height:1}
      ha-card.power-off:not(.editor-preview) .u1-photo{width:min(320px,calc(100% - 96px))}
      .compact .u1-photo{width:min(320px,calc(100% - 96px))}
      /* Live temperatures (beta.16): dark translucent chips stay
         legible on the plate and over the toolheads in every theme
         and photo-background variant. Bed chip sits centred just
         under the front edge of the build plate, clear of the
         growing piece; hotend chip rides above the moving
         carriage so it always points at the printing head. */
      .photo-piece{position:absolute;left:50%;bottom:20.5%;width:23%;height:29%;transform:translateX(-50%);pointer-events:none}
      .photo-piece-reveal{width:100%;height:100%;clip-path:inset(calc(100% - var(--piece-reveal,3%)) 0 0 0);transition:clip-path 1.2s linear;filter:drop-shadow(0 4px 5px #0009)}
      .photo-piece-zoom{pointer-events:auto;cursor:zoom-in}
      .photo-piece-zoom:focus-visible{outline:3px solid var(--u1-accent,#65c9ff);outline-offset:2px;border-radius:6px}
      .photo-piece-thumb{display:block;width:100%;height:100%;object-fit:contain;object-position:bottom center}
      .photo-benchy{display:block;width:100%;height:100%}
      .photo-bed-temp{position:absolute;left:50%;top:84.2%;transform:translate(-50%,-50%);padding:2px 8px;border-radius:999px;background:#10161cd9;border:1px solid #ffffff38;color:#fff;font-size:12px;font-weight:800;line-height:1.35;white-space:nowrap;pointer-events:none;box-shadow:0 2px 7px #0008}
      .photo-hotend-temp{position:absolute;left:50%;bottom:calc(100% + 5px);transform:translateX(-50%);padding:2px 7px;border-radius:999px;background:#10161cd9;border:1px solid color-mix(in srgb,var(--filament,#f59e0b) 65%,#fff);color:#fff;font-size:11px;font-weight:800;line-height:1.35;white-space:nowrap;pointer-events:none;box-shadow:0 2px 7px #0008,0 0 7px color-mix(in srgb,var(--filament,#f59e0b) 55%,transparent)}
      @media(prefers-reduced-motion:reduce){.photo-active .photo-winding,.photo-active::after,.photo-carriage.moving,.photo-carriage.moving .photo-nozzle,.photo-tube-active{animation:none}.photo-piece-reveal{transition:none}}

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
    // Same enlarged viewer from the piece on the build plate.
    const pieceZoom=this.shadowRoot.querySelector(".photo-piece-zoom");
    pieceZoom?.addEventListener("click",()=>openMedia("thumbnail"));
    pieceZoom?.addEventListener("keydown",e=>{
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
    const extra=document.createElement("details");extra.className="group";extra.innerHTML='<summary>Visualización y electricidad</summary><label>Modo de tarjeta</label><select data-display><option value="full">Completo</option><option value="compact">Compacto</option></select><label>Fondo de la imagen de la impresora</label><select data-photo-bg><option value="auto">Automático (fondo de HA)</option><option value="dark">Oscuro</option><option value="light">Claro</option></select><label>Origen del precio eléctrico</label><select data-price-mode><option value="sensor">Sensor de Home Assistant</option><option value="fixed">Precio fijo</option></select><div data-sensor-row><label>Sensor de precio (€/kWh)</label><ha-entity-picker data-price-sensor allow-custom-entity></ha-entity-picker></div><div data-fixed-row><label>Precio fijo (€/kWh)</label><input data-rate type="number" min="0" step="0.0001" placeholder="0.0753"></input></div>';
    extra.dataset.editorGroup="electricity";extra.open=this._openGroups?.has("electricity")??false;this.shadowRoot.appendChild(extra);
    const display=extra.querySelector("[data-display]");display.value=this._config.display_mode||"full";display.addEventListener("change",()=>this.change("display_mode",display.value));
    const photoBg=extra.querySelector("[data-photo-bg]");photoBg.value=["dark","light","auto"].includes(this._config.printer_image_background)?this._config.printer_image_background:"auto";photoBg.addEventListener("change",()=>this.change("printer_image_background",photoBg.value));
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
