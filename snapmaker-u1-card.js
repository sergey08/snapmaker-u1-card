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
 photoAlt:{es:"Snapmaker U1 con las bobinas cargadas",en:"Snapmaker U1 with loaded spools",fr:"Snapmaker U1 avec les bobines chargées",de:"Snapmaker U1 mit geladenen Spulen",it:"Snapmaker U1 con le bobine caricate",pt:"Snapmaker U1 com as bobinas carregadas",nl:"Snapmaker U1 met geladen spoelen"},
 photoLegend:{es:"Bobina animada: en uso · borde marcado: en este trabajo · carro en movimiento: imprimiendo",en:"Animated spool: in use · marked outline: used in this job · moving carriage: printing",fr:"Bobine animée : en cours · contour marqué : utilisée pour cette impression · chariot en mouvement : impression",de:"Animierte Spule: in Verwendung · markierte Kontur: für diesen Druck · bewegter Wagen: Druck läuft",it:"Bobina animata: in uso · bordo marcato: usata in questa stampa · carrello in movimento: stampa in corso",pt:"Bobina animada: em uso · contorno marcado: usada neste trabalho · carro em movimento: a imprimir",nl:"Geanimeerde spoel: in gebruik · gemarkeerde rand: gebruikt voor deze print · bewegende wagen: printen"},
 collapsedDefault:{es:"Minimizado por defecto",en:"Collapsed by default",fr:"Réduit par défaut",de:"Standardmäßig eingeklappt",it:"Compresso per impostazione predefinita",pt:"Minimizado por omissão",nl:"Standaard ingeklapt"},
};
function snapmakerV020Text(key,lang){const e=SNAPMAKER_V020_I18N[key]||{};return e[lang]||e.en||e.es||key;}
/* Realistic U1 front (maintainer-chosen option 1), cropped and optimised
   to 640px WebP (~22 KB) and embedded so the HACS plugin stays one file.
   Spool overlays are positioned in % over this exact crop (1120x1600). */
const SNAPMAKER_U1_PHOTO="data:image/webp;base64,UklGRqBAAABXRUJQVlA4IJRAAABwjQGdASogA5QCPmEwlUekIympIlNZuTAMCWlu1ORezndb8/9OY/7JQ08vZ8c54v+rxoLGOzpc9cq/i9T8hvQAZnXbcP3Wfaqry34fTVoO9O/9t81DpY+YDox+bH1RPoI9MTkL3a301eZX7LxF/I/r39T+av986G3X3m7/PPx7+6/w/+N95f9p/2vyn9R/2X+N/3/+H9hf2p/r+BD27/f+gv7kfT/+L/dv8V+13uf/cf9v0g+yH/a/xPwBf0T+rf8v1k/0fjxfSP+57BH8u/wP/u/Xf3Qv/D/U/5P9qPf9+g/7X9lv7/8i387/uf/g/vH+X4l0Yrq7N0BFuYB3+6t2rQIZz2typTtakzvSjkEQb7f0sGwO97UC0eIceRpsrjw9ugItzAPS/+5ZUSQw9ugIyP9ksb94wXAwc74jKlnUoZXn6r5sgTb+vIgHt7olMMNbfvBoUIul2aNd1iPZGVxe1yxvgv0Ul4x2WgAIuGO0utBN36dN6iA2bYtXtNGPzr9sKpvMaJnvGmPp7FfhpD4MXPFIpoVCasDtYYLBfrfXtYm5my3TxAbWiQw9ugItzAGYRh+jKIR9A9uxmqVBvHv5FKb6oDzqL4bUeei5oVMtvjPZIdG2kvEqoVuhGC6vPiqohkjL7P1g63JCYNE9bGZwrU69FKI8PkAYzjf/oz3MZ9xKBswzL8+5gRAkMiDKSdeMdRhbjTQdqsOlAQ+lkEtuxCcrMsB3z9JtoSbcECbQ7/A1DeqfU0wdYUFJ+XTAR65DbUOpQg6dwdtrsDDxpjjqwb0kXt15AhC4sxtYBBV9i0TjfLM6MfpzdLo4oGZIq0HZzYu/DVG6rIe8PmN/sJKZ8nkrV46OJUmaIudMEaDucO4NgaamUAS0MyIZU81zqsNeOz4j2IEXeivlx73gFPLUoXvAv0vbAN8PEFIBKg5Uszo2URfsQ0orFkM7GB1Ry9WCWI/DdvFJsXv55pYjtUAFvm1R64C9AvpogW8r8I3RGcUESurOIVhpLh5kQsrbC04Uegyzx1nz6L4xiJmeJLF+S2lf+E826o8nC3Jw1OqRg8/jcatq5pttyAkQQES2kApFWT2oOwFpNo6bGu8MXDK/RvSOjBfQbbJdL5H29oIPcGzJLAGnPZtDvoAHT3P5CdRq6XSO4xsI9TAazcrZOg5SH2Z15B2WZ4LgnbNyN2GPJTRp0sdwh8JJcbJwJe3fDaH9gcRZpfGwe8i4nlgZQLSeQ6P0OfQN9Gss5UxK9Au3D0u0EtYER5qRFt6XVfJFncI8kuxj8oqQFBOWeYir+VDEVXx4hmBmhx8mUkfo00I7DZyFX7FEcoVGbkBO5VdWxyEocmG4mWZtj/AXXFUMSkiJDHlYDruowOR6cNnjb5QHLWYhomYFFdQK/dHGAiV7xvLRh5lKJqsXdhuL4unjzjcVtxjyhS7YbN5rOOXZUtTyIbyzIimTTAIElekz6wfypLnZ1pIYijCergrzS6aSzRKW0XDtusyTAxQuH7ip778BHAguj5aCZKKO1gPNwewH86ky8ks3oGhxKROr/FYIU8cG5qgYL2A+PakwGU4qaRyHmSRTk3zmSle0u7dMiYhfh4/Mcr11cmftZI1VDqr+WH4kmjNkksdveNDQvj0y+Z9WsUHDnzB1au1q4ARARbmAc1jbxIxDuSSszgQ/d2D/5wi+lfRLJvxfMrq2d/5TYEc155Yu28CdNtmeVd7p84qFNnUmzIVjJyfTCI3V/8m7hMCSWzOyypjsclvux4vJpodfjU7mPFL2bsFbjE4MTwcr+541Wluzo8BFuZdPgNwRI5uLPHZK+0t+Ig9YpmedFEgv4dbmqwQMl8ZhcNEZQXzupKqeOF/QxY0CYjg5NeqE2p30u/3nwzttBL4E41Gep3VyXgSou36ajlESx9nLCh2y2rCSymASfg8htLrfEt2i+/r0qFa4AVa9yqO/iiz8NPPQMsvSLo7gVlRJDTiGFcDEVCvg62cDxlEPGneRyM7xAqp+27REydLNRpXivp3PIDXHzWSoPM7+/bHmNEpxLRoqUIQTMUnzGjjGPCss1TbUDcREJ62uxCab0G6UDipXaVvddJY4xObZIH/qkOHyF41Q9/xD1mowNBDORlzDFioL1OrZLbx6f+XBrlwOmsAZeb0wd6NBXfQ3ZHsPboCDstIxvv13Y0ubrgeKXeKsGOo2p3zBI6DJKvRQ9EZ+5x4Nv4U/EtH0gL0+9JXQkYpeAjmh+YZZAiTBN70aGnlE4XHbVlPOsOMms8Ezpuq+aaFiN2hj2BtyAeGAnfErczyKlxWnMyua8uTTuUCICOgcOB6S7l5Z4ZyFuMGVyEQmUlCf5pFfygzp/gg4fYCrEciq+TU1tW5nt+P5m/otK56CUYZ+KJY3InRcdN4pzaLH6/9HpkUXgvGkOxf1+VGRQglm0VYISRKAUV+sFvOOqek4hyus3WDXA1XN4Lk41jR3uz3mqjN2FqW4lz/XKRReDgwxj//K+5iWujNbD83lY9z+DkX9QxShD3DnLGszTQigPy8HHbNfR7A0460zKwM86V+uRAT0CLbIiLp7OpncDU0Mn23BPDhrLQxKY9JCA5kh5PUfsjXFg7Iyv2ln7wYG81hTvW2b1qjoRKCBoa2iFkhETj6kK9s+/0s+PKPAWr7irORDDs+XRL73wpWuP8yc50WyjlL+LMrzik802JtLkUnz8mwzWrXgUtHCmMprhKEeKMsganUBI+3LAkH21bZ93JPVq8bt3m9F4hmI3jZSAgmnPCG5V7bgIJlcmXD3Hk8pXxifLxfkUJ/BrvZ4FLCUcP+F8u24o9+3JjKXlC7dZoc0bZb+HjJpOWZcTX1jxNOu3SumhDlVAxhHNe3XnJLnTXoGwYo4m/Q1V4eZjbX8qYtoKuiab+MBDUoLCADdrjmwQv4uXAhWaE55SsxyNxaRuflfJSIhhnJ937yqmhN492UQOfdB060TcyaY9gZQFYmkSm/821Th4KuMxDSPQhzZ2N78kjLeVSf3xkMe2fmkSgoNJH1s8tSeAXiD2rQVBu+49VY8h5sKv8SVT/caG2P+vQtucUtVL7TCF3UQMssSOs9oQUi/DSQTWU23mHY+zpktMFvNBBtPp0gSByBedAfnbQ7q7yJdhfbh9tfSo4/HcmRIqQsmniFzV5EzHSt1WOtNBTDzRi22Jn6EQT8434ukQyNDlt09xcxPKMeSZibPY7YMEVjdrnkAJARegOZ+TNmg+WFa3tSQjuaGHt0GQBoA/k2llXlU0A2BXEQUd1qVQ5miS2NScWJNw+Pc1t0aAIWLjCSGHt0Da2Dkv9ARrCZrhf7YAvcrURATuGHsVxxVxrUCJ1Kj/frN+XCBZKGCw2Ii3MFHlpVbBurpXcLa3lWR1ZMnWkti+9HNaKgqvF/iSqkmBuaplGhSmwGqX8oRTXZwxWI/d5olkfmrLRkroxh46p1SC+FIn4m5MB/2pprzsAkQPba+v22nrBJp3ewHNXayZANezKZIh1cQATULe6ty5MBNJYJTHriqdbfzL+QnJNQpUwnJJ5ZJQKhxWtZudm+f9z/JY4fxg0yvEfu82khHhvl1Nfq4t/y8La2vLE1ntQJmkIVMfhheYKJx3LZY93T8dmu85zDfgh6zHClDYsRh4xkzAGFhtN6QUXegOA7aR5tAByLF1jcOjlr8SUkfmUNWiRIS3NfoEPGgcBeYTHbHVJaoaoA6SF8kyjfvQX0oqOSZGWh/glmyhZ/iJ+blEJoZ81N1L/7zwKHYB0/Vj3QBLh/3oUQyu1337dI9xgpJyg4k2lvsdxEsNq0Zd/9dcINolBdfOCI0TPecacAnIQ0ycDagkiQCuISxmPxktTXo3uwvyOc8sTpPPLxOVuWKMJ8EIuzXLlJQzxklxFp2ROkE3S/Hz51DRGtA53oC4gsXuricldBGn1ZCMLfXzRRvAiSWJ1z+kJE+qV3Gx+n6QBEpmnym6J977f5b8QQpk07xNDAq6rq7NeZ+cOGpZ2rbd3xk1arSifFOD8EHWlJIK/Er03YngVjKRmm60taSC1gfAucbDHrK45KE3XB+SEhEBXivT/unGV5ZlGz+lNdp0NM09dTLOhBodLNQDY7GAi5svgrqw6OkOWtFtLOSqDi8E9WRu7xUZeSYSdVmBuyusCJURnQlfFF4IjOj9RpXivnstsnSzUZyz7o9doi9ERz0VFckl1qplAVLMja9F61AY/ebocM2rZQdWzvinrwbCB+iV5caTh0M7kLpaLgSoAD+4ekZLi/BHUnITn01Z/1BIPTuKs1O6RTULAxJ33ajS1c61KHSyOCZ6uEwRxqJW5EDaUHs+v+2vIR5qoLbtNfrasJgun0yIGsYDht7w9/AmFvC+FV36/4GhU63EVYtmp+WrHtNh2tbi1O+gWI/YSsQif9R28Ok80WrbATBgEK5Tskap5yOwWVfqt9hrON58OdKIRO6ahYcSw62ynMpc28B0yyAFNpHysal1GMit5C4XySh9/z4Ukk9D+Ojusw+YL573b1R/FNPws/86h6J8D4c971qfjVzybrrPMEM8oIndvXNF7ViUcI+NzGKng8HZcG1z2t5BOczWKtU+kilVgiVSjFinkFSd4sGF80/1X0Y+tTPzKxvc+iiJJEnOCRKlxABITp1nXxgl/maGlDiAI/qX16uPMbhHRZUf+9hLQ05djKl8rBdqW9npve5xrxLrNb/RQxElUgSiH81Gb1vDppP+gBMyIrrJCLZnfiQ9ISzu+kHo1ArAliF5WXVV4z9J084CtID7cq7uXywgTsJuFlwMeHGilTjAFM3anbGigVVlcNlWVaxgnXnLuiPtM39+sg42Kc7SRDx+jmh9X138K2MHdWxf+RSxLtD1/4CFH1hfvt4b/bZTHSPaGDSacvmJV/1iQJu5vYZlWP4Pm6J6dBsoaF4l83SLos/mz8RVa6EvkGrrpS/3BILRuuJM013PSIeno7zqDdaVEk96DjEt4MRGo/5BxaEUzYYwUVFT7iMDqCXTksFN5Pqdu3zbEHFR4iOqSHCgABq3pWdD7YsdfBCoIVNElnqMtFyd+KFqUBQkYcN8NYIAAGdThYYV+sKAig8VWaeL0BcumO2TbMC2Y+7H/FgHwhUjBPF3p/nReSbBDoIVyHbIzeZr9L35gQqjSGYhUzv24BoWMwtoneXWBSy3jC6mjvsMIVpAHoO3a9pEYSEehGnUSb7aS/fQuU/Le3qM8TezieMql4apzRE7kAcno+OSP2BCiWwiTL9E3SDyS2vTb1ohQr3bdKqYv20AGJzBgd4V4dbA9/IXWujFMkF7RwyYGS+KGjcuIQHC/tupuujklXz3SfY2LFJJpestqhLeTCE8CGbEFVPTNngsSWW1zZEp0m/XVDJi/uNMS3XpzmEy7/1lip+bp49i5dXYcUlWoR9H6yGACsgrYc80RB9F+rXSiueiX8li/s6IpnvIgdDvTME1oZMksJlXN1jjX0vw0VwpQIRV+XdnjN+q08p3MUDTuadEWbbnKxWxVUsPLZtnLja0rmqKLEPUyJCKuvpkp0OCEbk8oPNAyHnbztbmwCYxTNTb+c6WIxKFmP2iBVcAYMkATp6Td74I0B5jy3sl0tW1Z1TIXDhhygvMOCHTsKoi0yXvYPd+AA16nxg17R2AFQohp4hVt7lodaqfUdu7PTslUZ7FGkvnhl3AdNCgJom053zzd7maNvxK4xaEHFDjQOrnQyTdzQNsYE/vLq8wcKmVbF0AdS2NV2XCEw15hEvZiOvhT61b4nVoOdZ1jnQ2GNCqDgmpi3xbJNmjxs5l+aLWpBq7I9y45cmvTXLnoZXT0oqWIHd8cdpEBB4ZA1tUQGGrdWKXbR1ow1f3rgu98ucpotoqvy9xidIwhbdALgJW534KShwo4ZVCz+FnyU5IdkK2EnfUga09ZdWcl8IuRC/t1VBsKTn8qdsSqGnmeC6zv3eN2nr9MfB4DbHjDaQuvkCUPvaoaJqAxKRAB9/f5FWrcYOT90+ghmi2ziApyjpJ6CUC4awwyYrveivyLIml0z2wp+4AmGQ/32bzdwhsU7s7ebOQ0XNjVRAF6QmD25Ml9uWF0Lq4QetQqjirCHYDlhp7JTtAAEJ8ehtZf0jBRflLPJ2cEoB3jgvWsnbe/3Db5oWo09RFigahTBJ+lShWQiKaU+TcMphxB47/HsXbL0EQmzzh+4fBOH+Y7gWKpOC+OBgJOQtuhgTo9z6e4V/QLuoKFFzwoidSJ8T0IkEhGy4O0OjFIX594rKbI5rnDHwc3je38zK3dygS72lNp3cMMkp67TQvo/AxphePHZX9nUfocnxuvUUR94WyG/wBPOpD/q8oKYLlmxAVZLKPEfGdFKVgq22oHr8RVFzlImxVVT88PGBl6dTaR0j5oJv1kh82II3Z5fPQcRvcf2qZ0WXOdshsZNWDePFBs2DEJRqu4uvPkvsAV3Kx3InlbwPNnpMxuqZHqJ5mHq0RYUyCkrOfkLCodbHwRPfG13V5NjsaoqocktAgb14mHHxo1vJAnlnHvJ6kfY+eOKa4Z8ylbFo7zYi4JZdPbDx8PYVAIWkgeNDnmDOvXwkhsWUo5ul5Mh+N99lOcy02/adUhAcMcJg4xmNMuWqvCi8l5541RXTwoZQuRpRgJn7LeAZ1ZBDkql37Mb/1y710aicvX7mlek2ysa6KNawFcF15tagDm68cakpXxqcvidJrXPWfHU0zJ4Z6KxaNjsytLtdsCeSEUfz7ofVxdqyjXYzlXvwNtxsHBRR8m/ZqjPsmKd8hdj3sShncs0HvdHDP+HxA1+Alq1GPqqsEn86nprdKynJBwU6sMXYY20j1VIV5tF2lYlhf7+8Ou2nPCl1s7QiTuCa3NsgtAlpILLOrOnhG5uwjgvnjXR5h3zqQH5x7UAShRwlHzyVCGE7iZmnFI1Le27dE9qUVDgnA39QISY6j/Vv96Mqh1bm/ufqY23PPnvaaBni9B/YVZao/7FPOBlYrBnhnwpSjPiARBxeBCBm/re7E8loXG/UxpJ/0I4fYnhMx3hWF6+w/Bf2a2GDlmubHgwe5BqzAjItMDkT713rh1EEp6hTJ8VAjmO40ttRARbAPyCi5kn6jEmGSvMoM9k7d72jMLZ36VgAFfmq8rzJOzF/HzPuEq3aQq4lHsePyM1Bl512WzeLgLFZB/f9bdqd60n2N+mneThx6n0q3nfoZV+DnFH1xTY+2O7ZnQWv/MvOgnF2UcW1tFQByrSdiPc9p9WsXTXgNIqsTpKc7SeEQw5sjAFPgpEQCfHx/ahaMlACG9RFJfAv3B5j7uETnSRGCwpc5n1Or6ZuGF7TVxjFAprf6gpg8VRKfcY2Ha/A7fyMlyqRxunNMwHA5mAdb86ILZ9Bv2DvAn7Qy48JukuY7nvVwFjiw1MZT/xTPWLfyAWVi7Qf+N0usB086lT6dD4D+U1Q3Nd7M2NO2dbcLnFPyohuyuEi6UnOcjAA0hynptEtt9CDI3vnMd0zWsYkuW1GSTfdIKBiTgcF8TRmiL+cuB7BhgqEwgtnJKdH7jzsvoABGgKGs3ZWHEVyY3WwlUrEqsivvLGEk2VS31T6gYYBRNssGspvnMYq9MUZX3whTWjYJRvj5QbuGOjv68GX//ATBGoTsdxpFVNOhhZLVM4pZX3zPXV9Xx3LG4es4x+VCagzFCRyntEm5RRvRUjgy/V2r1bM6anPtt+/vxGzFwSaoG/UE0SR/RLa6R9IGL3Ycj7LHGGq472UkgzjlLI03bTZEA87wzFRlUvq2HNX/c5XP+LDJynbfUqxJvlzujsxW7PyesS6QV3P/8L6LHSulAB5FnKXx3qLZXFUV7pzQr3cjmomsuQlr/O/+K+ZLbsBH6OuZpXJPl/zl8tBxxAZR+LrsR0+EbSAGDlsfV4AotPFSFlEN41W92GksM8ooUpmhHLiaeMr/3Wst+Ohk0cv9nXK/xs1aaC9ceP9uuVbXxK75tBaluu62UcTtOUg/FlbDQWM7ZkKzF44AhT8Lr+vT9m3U9kxlaH9lERw8YYJSv7QXzUkrkghQwPpzM83sVFpNsjOkxGymMjbC/QFfKixh87MkBFMYDI7kUjnPMh5n/70/j2tXITUTgLEci7gvwU9HIwU5ZOw49kbUMfAR4bHAfJkx0KhEag41lHNaoeSv6LX/zGsMSi0RYEMMRScjGACKUmfLv0HX0KtQDghlZOS6GbFBaWX78OP/qOF0Ek74fHeBK6hnrpMI5CqfVnni/smgcFdcSpdw2sdlli7gV36adXPEfIOeFbhkhoWJnClQeTvq+xIAECVcNB5ojRNc7Rqcftdnm3Vg8Xh0KI+tJb+o4wYY5h5KRo8fVDGyU7Ajovzj8HFXeO5Xegs1evj5EUSuBuXS94OcQAnIlDjTlQOoDCuLNN9cjiL13ZHwLappcD2jtXHhNb0Pn9ShmasNbppxYPDScw6TBdKeQoL9QzoCF758x+TJ4o3OpnlCJniYikhiEm3IkA9lIO/QczYlENxAH1oxv1RqkJQnfJ3WGT9Sn41CU5FDIdvafK/Pumii3co7mNRt19h74mCUltfkoF99lan6C3bKMvfu+i51FA1JQK70FclJSr9SB4hqhTh83k1wPdv7VrucBM7v0cYMAZoe8n5mB+GthB+A8QAtBcdysp5Himccz31ejAmN68d8tcy4ZsHPjrHOj6fVlV1iYnu0VXF36Pp9uiFdgFNl0na3JUOtq2pPb7ggeagaFOeUY/zpKk3Gb0DpNYMHET1JD7OQwU6jMAOQvRE49C2CqTiYRx3ffl+gLx4TX5KvnVot0d+LUVDaLMH8YdJkOO5k0hjOEXiGld++j1l8aeBdgmOC25yUn0KSnF3OBsALz2O0qsoUG7kcYNMLr6VRzn3Qsf2p1z2nb8JAF8j5lSHP5pkte+M+COYpOSuxiFNFLqOjYQftNXMC1bspcWtFgsd6YrbGnnu9YEz7rnwpB6MRX1Ibg6kIip5iJPqMbB0faWK1bl05P6lEhqtOV63WzXy1qvcbB9/JI20iMDhfTPBXA3fxACBIpPmFOpQ2QRRSUGM74aSQd8au8EH4SbvsyXhwd8aG6I0eTvQeDIK/cdllM2vanqic1gs0vBJ+qJtram7TUrg8H3vFtCOTwQVtr22zEm3n43t8aK16J4n9nOt4bTb5hk1paH7d1Xsw6IoGkO38GuhWzGN7BLMaYnxkKKaESZL2PAKGJCcyT6lfVyGiPHdKMAIYKs1OiyFTDE2Z7TwGXnMl/SZml1kLz7he08PxBxVtnfqfu0BHnAdsypk+JcLIoyfaDdBqFx8lsgwl9pLIt/EHRmaXOQ5TRW2ZHk1yoTHKI/QBaWDZaywVyGXp01xw/SSWjb3roPXHI+PllxIS9+SGxVQ7B0/kTUYbe6mT4McA4QOgWpNTY19deVwXOamtll6mEfTFnsUh6hH3cvchxY5bTZl0R+14loncH6t1qM64UdhtjJjCxyU+KIlH6GTycPgzygx4H0VUINgz8QoS/Y/CCN6ITJMy5BjC+e6hZIZagDGPzEWhUfLMwmIE5FoKIys2EESR0IOBNVcoRTFOzBCcV7tFarEt8utfRzJ4ZNyXRo4EYA6C7w+idFxam7WBgpRtBTYLetvxGW4g2iLjXA+4sf1+Rw1dcZd2znOBordUQYnO971f6IO30g632ciD5/ZM95n8V+CmxQnnngZbrIldW0UgMoCVUHxee+4Pg0P8pwjwTYLB+qOBcdELDFEIaabEiMiTlexyqCpBZQOac6zRWXJ54X35l2XI1D2u/xBm2tmJxvDH+k3dWECn7nlKX0TEsrSeLB4FH4/0VJCQ4wuNMFJt9xYdM3w7HnUwCkwcR/tveVd4l8uUIrgcdRRCWdUgXBJmwwGT4LWgFDqUCBL76ypwOyJ7VUIaUB0JZ6thblxFXKM32oN+3eg7Enx2b+Gidc9M0sitWD1ak5G/iKN6vWt+KKXXe6ZTX92iRqzeTggMRcWGX0ABLAQQ416PnAOd1C2EuBWahes4ReZWfpYHBLiK2K2cC7V5mtgzzhOoURX0uT/TtWe1HklA8jXiyWbSCYZbeLytq1uwvDUGVO3tb3tAkbHzQ4Opa1HZClj333vudeceYP9HIowYAwUk5ftouQUjdh6yrQtFSbtJ0uS77B2gsRZ4CmyzQtik2JvjcyKEy6yZiEOaOznaqW4KPGlETqvd/y/QV1sBY99A7bqMIB9RQDzHW/xBcv37GCvMy+A2S4QZ7MZ779vqU/wBv5OlJSrQeiqzncjGvKzZfyyE4TbxrHbW0IZEsnOyG7MUFN872ba7P2h9hTA7Kz0pT0CUk4n1Btck0ExSIaEWFJm0m/7NojS5s1NylYMHPufbTyGinff+vefBcBFjLqWekTy8OPgSAWmDofOia0F5f7KGCLrUAsuRgestDNhoSp7GAeehcp8P9yVa0KEFvFKkswnCT+VFfShDOWxwUA57yRQFTngi7/p3GD+HR8KMwMC4i3q4FHePhSxsZ626ZjisTXbfUNtrnwLTcmOP99X/9dnRzDXoSl2rat5X3aqz4b6JTR8b4Wd72G3ev3I0nzkpAyjI3HFkZgx5fRgWOoYx+s4hfVAofADt5oaQg3y3dYtVSI0ktEQf8D0e/t7JrpnHCXOSGi3LvX13QUVsbf8EuVTd76YbzDXNr21WUDwBOsrX2ibmnUkCKI3+IZGT0Ln7h+Agoj6RtJYbAE5VOJLM3r+pJ35Gue9AQdzTqGPkLHY7nafbNbqRMqqL4vCz7yoT1ODWchQb8NRJ/feI4zpJBiMP7wDUixm+UhpPJ2WmjsVvxncMvIgU/3ySlCsMip9iK15V0NIdZAO8yBlxPdZGZwbMpAqdKanB6D6+aAdR1/eU3JU4CJI56v8RN4SUHOlcHzd1LMKFLfnS9kExi1IcoHu+92mZwG9oyCmBI2Uh54ypmanrANppUnc0bthdNjkj1zk0MzztYo9MsdX/7ThwKYAzlGZqemoLMbBK1PrAAgQ22W0ckYK9Ub7Fp6NiRabDTA9yNiw+KteRILeE1DD8r4wvBld7xRM5yp/v6b/OwYDskcl0r8lzY05i6u5llBt+BbOjJuG4IaDiXQqVMkBQFM1aKDQy2tribYn1U7C/ZW8QRymBiiqftcsoHO0VfgqehZueXVzyPnprZ9ip1ah1Wp/U2zuA9fvrpnmlhFpGi953Ty81mUD8IzOYQ+9o8deD/itRB3tG8ppiAF0emppRomGMBPvJAeg8v90WGFf14ji5fA+6Yiw3j6ifdfiQ0xykUgPvnE13cb+yFQyS3ogzVVkZLyp9fGsF3/bTO0vtNSD0xaUETIq9Mn0x5e1k3okfAx2tlBn1uzTniYG41BD59b8iK++zlT5tJswRO3Zj8Ps3kdA5+t3SiZ8wlKAIUVB6/MoAwUaKCvTyXYHXIxD0bUIvLb7asn9DgIRuWDRgqINx5lhQeWuxvqaOx52/PLnloSldgfik+9xd2ND+q1WgSkQTPi8A7ekz9s3GbN5ZmgJ6rzovd7SRsWRvueypDtBYMzT0zp97Wccg1yy4NT3iQQDfw6wZTZ/ephQbnA/rEwViB0+Nrdgyq80DYdHdio1SBQoT4exhB/uaxmbhJTXSJCmhofXAhC/yW7QhMx/C8ob4S948dpO+psVzk+S2jo0AzrGSA/KlagkZmn4W/fKCPPsHzgb7cX3bHj2BGucs1feAlFNhVwguEoM9wm0TKvsGwU50OCyLK+uBv+p8WZ2OjdiVHUOoAoL6JvDPvn9nZesgi2fDEQ7EEHgsVIdB0GhKOBEUhdyhe0XouRSmjZBADlnCdxO2Afgx6jfeUWiKEKAV6/FS1UMybw7ipq8462A7RmKa/aj+57qgqI3BTcSw+1Uyppr/wOGI+pRqGix/w9ykP5nnKC9cxrTqt19yhEaC0/nOi/SG7fRZXDM/9NWI0aTZwcash0d9/js9kYNTzOMENsJMH65t5InWDyYPS6KtY/WoyKepAx8YBj8gfjskeA39Cm0lFYNHYgudRxrfTR62RuS4VbeF9twBgg0Yw6sBVl1t2uyIRkagpHSL2E/kI8NESdCHdCl1anDFf5CjBqrz0G+NVrOJSnsurm62C1gODpDkUtP2E9Tb1Qjk0TMCeuJpRgGg9Gvu07/zp9vD2vKDaMXWaSLYvPYcZoQN2CJqu4F/ewJzf/qFIB0U4nDHFHv7iAnwNIgEr79QL9nq6Kov7FkXb/1PKZP2aLBuRSbiOYWVyrMI6gkGfsLY9F1xOrbLg3ObHWnK6ZgDBVn5dYEx+RfS3Wk9T1JxfaPI9H812kv+LnQ1CIRydqf/7U0TNVfldjetCq8Cz9GYfWYV4ARa0gqG4tjUytc6FEaFmXaakcWvW+IYrkC5hc5nYD5khZVRyow9QNIoSi8lINJK02eLMojHfz+4i/6dZeixN2D+FVASZSh+FJFYVjQf9pa8S7IgAPhe2+ejyWJAmEUgo7zbDehJfA7n5Mll72GsR76sajgkIGVrvJkFyfY5rcRN83RNmJuwP9sgVfoRxZiCeCVPBr/jREFTfqDQrsPD1C0cmyqm5Wo6FJq7b/+okdOVxVQcrv69zhAAmPdkRge0WPWg4ygxjl096aFdYj+hGP6FzYMn5j3Iry/aMS9fcSyDE9U+FvCgoWNJIFwqU26bFAvJDalPxedye5qcZyFQW4jtKfpWP4IVstLclVqkIegDgaZ7/AfhWpsC3+Cb9HO4cKlPMVDX8x6dj8Pgn7IwCZ2v5bew0lAZgFK6/4aCJSnf7V1oHTUGkh+XQ9+a77eFmRO4advu0iOw70iOzzLX1GaXy/jFAjvwRqn6jkFybMylYamyFgcEcKwwIDlmJ3EKTP4EeRJgI81J4jr57NYUFxMfURapsWaDDzvrOdBbJuafuS/G8q+HJJ63Fd9IwBV7z9MCpyDDVhaItBb7d6Shxn9SNJ5lJR9Wrl3O+4UxaNqK3JVRBFgU4WxuN1tLYKp23EsGh3Lj7avM/7uGSd7PB5P6LZX5l293BkC2USSvKFvKiW42T9RhnBI/g+DI5VSrNXqPEbLF6JV8fgq9VnNQfcFR5I9uI/6fQfgxJlB4hKVz+0kD/Bj4RWarQimHYn3lcDilzfJyPFCYwksaYRocx/YyTT942+y1zrb6ii7XUFIZQ0VD88Slr7AcSckWAvqCZ04Di8uesH9kVkj0TVNGSFj9Dx003nwsnGNgkMjZJxHVaj0LdDlPWpz04T4d/9obsq9Do02f3SycS5U5GVJgStY0XujxWaP+r4jODseAic0n14lwG6OFriN2Zd6cArteTrozqnfA8vAhjI8/CK6k+UZI2dKW3R1cL768t0icWqR6wzHZXEr2dlF2pQrW8ONxaSb5orCMS/4Kp3hpGCBqXjkOOtliohhbMX7/zG6+b3luS6r1L13lz+7Jn+nwzivctrFcD9c9b0aOP+4WT6mqPlbXdwT2/4KZN3t+jaDKDl6g0Skk7Sp5Hpb0bPb8+Khtdhuwr3WuCOMyxk7KsRbG0FIicl0tHZPwP9vl4sTtwb7suCyibzl8VM/cUm1wIDag0O+32q5la0/ZjHmJNZAZwqkc/Fc3ePbRIXmFgi0IFu80JNyu++iZmJyoVqo/+VanTxM5x6Wdm3yypdShDwtIFW8CpYPZqLiqMpfiDhlNhCKbGo/Y6Y1fsxuEqlfoj6GGF3/wmEcf0ExANjZV2+nBgX3q2xMQjPxAMce9sZEnFzeX/x6mtHNegpbA29uiHXWUrJrgOp9kWGfy3yOvLLx2ET7t/py4sa9g6RWylokHv/A/VcUFt60tSwLv/SyW3AVM5KnF3ZLzdCA5VWPc1xPUIlRooK1G8z7MqaCrakE+Zr51NTVkBtXJhxqOSDGTtcTXg/PVePGRmWv3EoT9Ljy8RkmVdrxljhBqLn64x9xLSs8byxmxfd4kMLDKkahG0du7Ajvm189Q86nEqDjHO+qxyZc9pXmFWfUEkfQjMyaPbkIrOkPmdpxYh3Pcif3Em7eBFXk91qxYGgzOIsLnjP9LueLhVzz1G9e1gBIuAA0MBs49skvoFmyqMZxeLQW4MXZ0ix2Ko2P9FNWvAUezkWq8nuXYrC5qP5jpp5MDCYxUbmU537e+fUgxv0ZlcTUXf9GO9Vzu8MSWCkTpPzEh0lfaFy3TCh9a66Y7RM8Dq5oVSmQOeyT/vi7RUARw5b+owhUnW1duj6CjTyw1HfFvkIDS8UmGvwNHy1WKDs0JZJCG+vIybMWm6G519KSTYRBfF8XxD3HLCkx3me/ph2hPfBsC7nkzQwcgZLXyXiALm/erXkWP/JLUP/tH52j2JVkqED3biX2NN3eh34yZcXXkErUih5bxr2wW9gFcf7BeDDMfFLraPspKriWjF/zlCW5vHrTgSDNkfB9W/roNM7eu+O0J5J2JjnieyeVxYjT6s9wAMGQmKu0MOjRB4JNbiiZ+rNoVgfuu1oXsLiv7cKw31VwUBSUF9LuMnC4ZJTdzCdxawCmuvLg3JQyoAPw46JnsI1rB3xvE/thR5wyP3Cm1eOcOuDe+pcmSpgPI+3OC4i7H/AxFu+rqmHi6FpQ6yVdOcGw8plpjr5FdsP9//D3cR/AIokJMkpA/NTsDj0AH9ueGJ+Jv8voYdmfABp1euc24zq1Z/fmaCZQnnoRyzxPKbs3YxDx25VSvvMU0voY0olQ6m65ZlEGl4bVKDr2yLeo1yxbOSEuAVWSyT/O4ZVLuHMM+8Ng7c39KswnFHDCRpjc1/JVUB/tuc1Ski3QQ359QY6BdCoJkU87poxNqr/8SOdIYlTEo4C8mYYzHWlnDpPiAoM86tW3R3DUKCPJBget07J/c/+c1sI76NuGDuLqwTuYIb9xpv0HK0MTA7IPmeNIPNfX5KOhOdhgYYVBa2j+hyDx7MNkZS41udOTvsKBZXN65M9wr2WufeL1ZJ898HdGA/Y+943JoYVVIlHjvWPXF1XTIZspYY/+473wtj9AoMNxdSc0wlHIlMFvFnc7EoaL+d1BH9vXdWTIjXvEz6V28jLs84W0URnPttbR0bLk6wBtI14T2X4huTAjpi34GD8mBIq9deYt2kUG9pTj3kGU63tsvrverjbq9R+2wU3wNbRLO4DFAiT4ThRWzlBepjaCtdvMNkb4oaAIAArBCiVeUrQ/i3BLhHQLlXaIalG1u491zPKAuW2qC+KkQb//pYqfJohWCTNJd1YSgJKIbh/QJrP7PIkIxUL+IYvq2jANkjLf+FWMAVjjie1wZVvb4tlgg7I/YZ1k+qROPgbPy4Sixngc9XF69Za1At9G0SvBiu9klWn10efPiVa9Q+fdMo5mXf9hsyijUei5RlU/onJnDAFgoVL0OYGdVVN9yP4fp6H6Xov6v5CFZOIdRcCME4q64EH/LMTO9TtGxfRrc7FQxzU6J0kqqdfazN1F32KH3B0PVkda6H3psnSVcICC/hPKO+UtD+5+zGDGAbqE+f3wqg8KA4elwJa+LLLpplfmXQ5Pe6SrbpZidX32yq/Cra3LVg5qtM056Hc7oZUp4Jr2M7I8czV1k9T/FIWkUyOzpb8PYSP1o3qE6cOpdUqCRLQsY57LOuPo5IDCVf4+5YcOR6+MjC5YSfTp4N4iFlrvRQVPO7c4yptR1MbHaK/1VdolpxmCYEgF1IJUqhfH8geNQvj2Z/suzl7fV6KbwZ86OdTznfzoqO53pqFfYGz+HHRbuPLW8AOEz3FY8MAEeH+BmdfOoKeqJTi9W6TIfnTUD8FjYuju71/DTq0YIqr7HzaQd0ppOnlqRKzVQspL4ghvlFO84/QMtNqZXpbGR2kg18MfpXGPovKT9CSrNClV98ByyzgWHfH1cmNMEY+0BMIPP0395wfzqea7ClKDB7LI4ClTsq5xFUgn54ecrdQp3sCCf9QP29iT+g2R0RglxY25q05g9hfeuQvXhHqeA5RDqnmXKXWvDrS8vlROp/dtVT09xVEGAgAUHuunVwmyYjl14bQOmxm1br+8S0vm6uxiizaJRjPUm1t41JX3icVjP1x0K9NduS6GJXvdd+/aG1KdJLbH3NNM3nuI9ryhPey1WwGT+jbz0kyXSYMOkq66ic7UWV7bQcgkw/XDq816YN6+fc7yMPHVa9dVWu/5q/le3sycqfXx2aXlf/BYH5kHIw3FDCpVqxYdznafnzbZaI6uNR7DRaTvJUuSvqdF3KZ3rm9i4d3cs1jR/3FAVBody3GVNmIErb2+RdwY1x1t3gHJQo4xBE9936jIftsJjAuW/4qB54RdwR38NxttuUSfPsGOQmX7yufIGHAbyTsndU9wxFwn97yKNaPRJ2j/hviLt0gklJV2tc76wZnRvKHAuCVSzS5OJVBb1f1ioFQKF5we2mPCHAv8tLd58hihGcYpOUYK9jhqyfYoj6FmTaUxzQdxEjAb5Zd0cBAwyvH0sKGLKbPpy5Cou+DoGDhVfiyupXNSktcucmwAH39LhItigbje+M66EDpq1b6Y/9xLzEMmk5DsFi2rFQn+KJzSltLNZFRXjhuzCK4qSgTLFX658eO/Ig9yIscNTeXcEUn7N9mGI+T7jIbvIK+w2fyxhkycNEBKGQczWtAl9L0Y0tJsEFTZ4JbWIkGlc4Z1A5LVYxDNVyLEc6mYfdUQFUWFpg2WHzvNDcvGR0JHruZfFOAXvazA69G0do6adQlH/OcHGdSEEpOrMILiofM99Vq3lrVFxrlFF/N4SyChEbAtzaUr06TU6iLPBNYUC4HPDYcn7jPQuZ8nyrVOKvTegvhC2k0wqysbp0eypmrnPuKbdpdf1HLvsNsdKquBQ+RjoGYe/9ViIVmbzOvYknCgZB4d7JZ9K6/NecPuK8yzKwuaROFCXDTDISlgah6THY/Ldxlb+mQJXq/9Q/oLyWwOuPprJzvjGtPeVRRgX/HdmFWhZTsTwJBYHqkImQh9d2Qu5ZMX8dGtQCYSFKveSPX4t/7puxmr5SoNZ3A4J7jCtpc95cRW/i1hk1MDu5CU522pEjU5BXT9fnSTMZbxg3QUt7e3OMvBNDv5oVT/Vv3bsWwwjE/5hibN80CY56qlCspefcMjIysPOqSJrIw+EorJYP/oeWh5hynO0qlC6BnX6ghHIMzTfrOao88odNUJSEIBpcLvvpvFn+PNKFKt78+fs9hWfQHVSymAatCynlTHbHhethzUY8+4HKreiaKXU7vO7aS1oSIOUss/NxZVi/9XkG+8Vi0HhJQLQjWpXjQp3R5qDpKZCOvhBk6w83GiJn5mN9pwVMWPBjZqiNoboVo3d0hNoCAGcDrIRVqslYLFN2akztFndj69ncTp6U4EJDXdywlRkDYJ/6zpuxXjGbDlWBYRntET9yQsKmkAzSUrtcVlK1kbKQkYnUo9nUxQqv+/GkPaxd+EOJPtz00LBkoAPExVqRgU2ja4EtPpIc/ZcBtLPY/tr8uaytJPEGpcNMrl9SYqQdWbyuvTqndyzQCzfW3Pa8xeDeAYCkWTOpqwzryRGuw37KslWK5yo3OD+PJkPONVAz4rmsvHhyhZ8ACQm/kr7dBRxX91jJuYMLsimkdzCjP4+FfUqKVFXVDdi1i9jFdlOtH9GyZd6/zy+acx23Z0HmQJuJZv+uyrAaz1aJ7NdeecbdZhOYOvjOM1wxNSBf2KAMoBop9pvior7xN0XwvsEwV6Njim/Nib9qFYW0SFqTtbrvi6V56GCxcDe6Y5j+iOuRdmgf97bbSZhyHsycgGNkd+IAMZWV19qMOA9CJjSxUQvWQgqGHWatM6p7TEGCt/pswhDSGpfL1Qg+0YjKI5twEtcClyK0ER4qWQc5YzKMhHzrACb53SrW3lW9AEfJaG7/d3oChkg5KzuaGDfompuSNvz5yZ9FEI7+mA/Z6EU7gD+YX1tTvks3o5a62hugw6J8VYKzUyQuyM/GPP1HPAluF37FAFZ+sBwqhPki/lNMe6nxax1uvqCHy+xs4JUZqCt/bdS1BItnDHlz5U8GJ7DbmtHrLck1tUD/EU4t1tDGJO8cZkD0icQ4DUPcYavbgVBpCEgQgbNW7/jmYs4fCchVE6vD0TuMLzqxf8j10xRhriL/A3wuXh/UrH5N/ojj9rSYojI9dCq2B4jCWDYDnRwoIxMXcj8QxBp+j42oZRKXirrQyRRqkb0yQ7Lw0Y/k4KfCiPYTEvsWc6SYUVieZIL0HLyqW+QxjQ2J2acX2zZO451CAhO5mZ8r9h6hggGmX/CdEO/WPYerXOksmYVzYByP2zyN+6nn4bCr50IGeQuWNxAMdMc4ClUVAmXYKpyLQbRewiX/0P10Jrwaa/VHTdCzIBUpEBwDD8WotMIStbuvyS83JcZLOWQUE1byUAHbfULLjX24USPVRLvMLEtPYAga4E8ZJIkszx6ts7Lkb+K8yqi3QUGm5ZBSgEpu/RwViIQ9zdEehA0jmJ2h5WZtiuJ4Pki3n0qV5ed4BYoUQ7N5Ye9LQqlF6pCWRU+TlLyxU3qyF8htpTwaZBL4OYB06BLZ0MiJSqxgFQhNvOqul12L4wJFZ6eS01QyVFooJwZ20xyLJYGf8SlIjvjMhjJJw/toq+FLlFnRwvgcoKGy7BYRqNL9OE0cm6bmUzKl7zU2GkuJ9Vm/Q+vCtUbtk3i4128/MMC9JbMZdKw3J7xZKLojctzDKCWDX0nf1MUxiWf+04sjUPqQw+eywql+d7O3NtzbnMC3vXjZtywv07pMCGYUz1fUnJQa3fEPAniByRqkpR8PMnQVlb1LsvidgofPsRDKILD5QuS3WOzt4BfAFrpsaYlJUrMVKdzyVR01AaOnFqH+TmAS5Qst0HMTfwEpBcGZp77HHut6MkOuJzx4H2xzYn6vkWLqRo3BkrGHOWXtk5rQgwkDFJb7mmKPkaJIYKo1aNUYad4OeYUyPQX8JJA7ktxvf7Gzu6QcLh98BL5qo/OTDl72KX6OLyvkl8aiFf/U6wJYW5l+euoeyHgysqvoNr5BCwSRe1tWEvsENa0fwS94C9EiH9HP5TcXAxTdFgpmAsltub7f7AfLDMQDkyNrZ2KMPTXSGBappjwbIppediUKA4Io4dhYCNT6t4rQvG71riYgkYAHsd6S2rb2rB7Nnte3yix1qtA0GUTGMOs4XLWtvYewMLnfLFiurI6Ax9l1QLSCs/LTLyjyctbItPOAfbPvCrwPd9jx8EQ89XIP/czjBVA0Y7UQYj578W69/PyT7ZlwJow30fuTlYsbSbXD9aUky58wM5/UZIQhGfh58+jodDZG8rJFZC5ogcyL9hZXGnFTUdJgvSiFeaB5UPt7zRkCJP2RVp4ebFCSxZkl9bN83kmW9P43xSq5KMdIJIQgi/M1KI3wOFj1EkKYBMfwm0NYzBsWMmTTow7eCGjid8wQMDp9VwssyhiVOT6+bVWna6B1b76eghtxNuNZWiXxS+cK3SbuH+lj8CgBVBGAbmJVh6KWoxqm0CKPoFXtwXteCJHupikBetcDLemzwHWwMrXOT32zdXahKLLIyGnGxmtVfzI0fkFxXI1Qulr3//Jy3rem9tQqZpbOZZF8bj712xSZLeMpIh7ETlmdfLUcqfkvQbnkk9r0bbByrC/6/aHI3DTlbynZGUOCJkq5F0K99mxg2nyq61cFT5uu4HeIIZXTzXcSia1jOZQZRfJMnYu5jPzoHf+E5FkbKrwGm9RQhyJ4AWpH0GzViI+YTjRRDgkfd1rXsArCQgyBmjbHEDbwtg/FVgtnNMzM4QulKbKVVe3q2v3F91geB8X9xrfABmizJ6F46jOd29gM6uFwg25HWPMgC0wr7p5ZM0Me9uM0gIM8MMkG0gWpcwzmfjzDCGvzzirBVB64WpnJYX9ImS6O4igG6hAQHJCSAFeHKPfynBCu3j5ntW7LZkvGSAIZAcpdCwQGqCV06R7pipIrsHB0purUp18s4jIc6/Ptbb5CnfYvj9in1JzK7eCTseYb+K1RxGzlr0McdKgtGvrwXrLQjkkP/q+5FJ0Piwx37tvJY5mQvw+4qKOTi06dvdB1g7/VklbwAUMPsRjqeWQ2FnI4W2hOQ7uRsFBQfUxkCEkQhfqG5o6TMg1BXOHYhTzOg3qA5ZP6IiMTSh6xQMWGQvJRbBy+4FJZlCgfOGOHCvGNGTZIBRf47sNuatMDS05F6o4OgesbcjZ57/sMd+H7gj3DTfbJsQRovv2xAP1XIJax1b+gK3aI8cRh4qcQUsJhQ+H3Mm3RwGJfMvTE2A9NAt5pSEubPNbcXFgvSH+XTgT/FKfBcv0DAybrfxmIiZaUdkKv1A9ST5I1ZwitkC0jaiR1BIQZHmEUXkEEJMLMdqLCfQBZuxgwFYreIr07NntvBokXtdsHg6pFtCBnuc5nxASyirGRrm8xUHAQhglaXAhr1CyvlsMOxDEMNaCXHsMaxaQnVQNrqHD87kft2VWiAgsmir+LuAJ/ArcgijaMtTY3Oc9k85ce/CQ79reryGHOgRXqfuwlJikE1NdkWDULyjLLs/LLz9sYZDW60J1bRvzFhZXCn4Se5R2vRtgMCCf8hTF8bsfsJHmgRbs2ZmTnnGQcRJeeyET8ZHGeUlwNNpOn7BcvbAuSxVDwKW+zSebqVcuT80nmJUCVJ/ezxbxz6h7ZSaqFZd9kSagSc5+b/jeEQ+j682brS3Q/PAixyS8UPQbyxURlNot/pemuPxIkh/dsWgkcEcB1HHJ5iuaOpB/KQu10UvfNUIRXj6ompws4920IMcVZIKB8irwA0EQtwu6yZfZcp/HfKmMJgjpT/fX3oqwU9SUepLWydSFkVKPYTe++oAdyKMnRJH1BBJdQHmm82G6bui+YAf+tjyo0Ui0U9r+vlKrRAvGAAkPF+znWQJxw6PPMo7nAimEDN7L0TTjomsB4UKwBPRXMCLkT9DegZIS7ggmi99oohABbebEqI74TXWm5hBJTJdUks0d7riszO9of7qzb+YUrw/RDZB0AP22056njx2jZTB7k9tzXMv8PVtVN3tsPmZBr9+G2MFnXr0EJQlp5rX5kIM+CZq97pyNkb2maMcZGoNsYCYYSanxgJvPnBLgZu+uVrYM3anmFI1zWTeriqrKSg3oFa/eiTkMPUIod+uWQPBWqB+WePdzzUMEcmVrf7/vzSQ8Savitdf5vGzNzKVLOq+1Ky7cBcy6HimU9PN9Wqa4IHd9RDaZzmm5HZcJDn2n3RwPQb7i4kY9IzO4vHfsIQt4mGpE1IUWokLKHpP5SYFl5ROmqJ5I7F7nGpboNJB++CegBfktET7OpSbKa3cUSEXE6jvS07BLcqR3PvVX4Z2oq3+DtuoB/dG9CuLoHb3nZNYNlc1uWJy+UKOc8vMpi4XDiDO6nfnIPKE8nmtTfcvyC3TMQg32Dcq7gMzbXYxPxtWwWS1s4cJXw7n5hMRFXkL6r4ac8zUhHzx+kMfQRjF3z0uyeoTLd6XoW6dkZegfm4ohifikucpJINEithHwdRxJqniESv02+Zcg4oSMXVXYns9QZSgewoPsnEX8F58yhf/2VrB2uj0THRVdXh7gUFGEhOk2eP8b0LVl1mGN2WyYphxwznpABZ0g0+bEq7jd06OPM6sy6K0HRnxYiCR6WBvVKNkzED0Wma3W5OqNpFm/v078nNEe9TM+7UG7FSJS6XhZG5iUNhNyTdR2If2nLcBOL6cr5DLTKaM3T8qI7LkM4n6YaoG+qD8FhEw/ApLLcc01OQtImKrgUQeFBu1DVCqRajYDk5ir8QQHX8ou1Bq/+3dPqB0BYsB+vIYzP0FiWxL8xjKBRZ9k8GmYIN/F1EQaBGki5NMmRcCjNEEqOF9x1i2gi3rQ0k4xz6s9mnozWbcvUrMnOilS/c8ysRstI6wBu1j9LQP5kApXrgNTEUzBbkTeewSmkduAOOP68d0La9B3oTPkuxusmFLazZcBGIKCphaEHm+xgjPhLdPuvXrVR8YX4Ecq3c46cKhvo1PApivLk8v9d9wQzbiIEToViFgcnci9fyqy1/0d1HBVEi2jZQz2TRjtzDcZ5leV4guEfcEzyIQyivwcExcSRuvGqBebWL4e1wtuqLlESHp0Ww+TnAAAA==";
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
      // big number beside the spool in the outer side margin (beta.6,
      // above the spool was hard to read), material and weight stacked
      // below it, plain text with no pill background.
      const labelSide=i<2?"label-left":"label-right";
      const meta=isEmpty?`<span class="photo-material">${this.esc(emptyLabel)}</span>`:[material?`<span class="photo-material">${this.esc(material)}</span>`:"",hasGrams?`<span class="photo-weight">${Math.round(weight)} g</span>`:""].filter(Boolean).join("");
      return `<div class="photo-spool ${i<2?"photo-left":"photo-right"} ${isEmpty?"photo-empty":""} ${isActive?"photo-active":""} ${isPlanned&&!isActive?"photo-planned":""}" data-photo-tool="${i}" data-photo-empty="${isEmpty}" data-photo-color="${color}"${hasGrams&&!isEmpty?` data-photo-grams="${Math.round(weight)}"`:""}${material&&!isEmpty?` data-photo-material="${this.esc(material)}"`:""} style="left:${box.left}%;top:${box.top}%;width:${box.width}%;height:${box.height}%;--filament:${color};--photo-phase:${photoPhase}">${isEmpty?"":`<span class="photo-winding"></span>`}<span class="photo-number ${labelSide}">${i+1}</span>${meta?`<span class="photo-meta ${labelSide}">${meta}</span>`:""}</div>`;
    }).join("");
    const photoLegend=(printing||paused)&&[0,1,2,3].some(i=>plannedTools[i]||active===i)?`<div class="u1-photo-legend">${this.esc(snapmakerV020Text("photoLegend",lang))}</div>`:"";
    const photoBgMode=["dark","light","auto"].includes(c.printer_image_background)?c.printer_image_background:"auto";
    const photoTheme=photoBgMode==="auto";
    const photoLight=photoBgMode==="light";
    const photoSrc=photoTheme?SNAPMAKER_U1_PHOTO_CUTOUT:photoLight?SNAPMAKER_U1_PHOTO_LIGHT:SNAPMAKER_U1_PHOTO;
    const photoBgName=photoTheme?"theme":photoLight?"light":"dark";
    // CSS carriage over the rail: parked centred when idle/paused,
    // sweeping while printing, tinted with the active filament colour.
    const carriagePhase=(-(Date.now()%4800)/1000).toFixed(2)+"s";
    const carriageColor=active!==null?headColors[active]:"#f59e0b";
    const photoCarriage=`<div class="photo-carriage ${printing?"moving":""}" data-photo-carriage="${printing?"moving":"parked"}" aria-hidden="true" style="--filament:${carriageColor};--carriage-phase:${carriagePhase}"><span class="photo-carriage-dot"></span><span class="photo-nozzle"></span></div>`;
    const photoHtml=`<div class="u1-photo-wrap"><div class="u1-photo photo-${photoBgName} ${offline?"photo-offline":""}" data-photo-background="${photoBgName}"><img src="${photoSrc}" alt="${this.esc(snapmakerV020Text("photoAlt",lang))}" draggable="false">${photoCarriage}${photoSpools}</div>${photoLegend}</div>`;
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
      .photo-winding::before{content:"";position:absolute;top:-19%;width:32%;height:138%;border-radius:50%;background:linear-gradient(90deg,#8a6a4e,#c8a37e 45%,#a37f5c);box-shadow:inset -2px 0 3px #0005,0 2px 5px #0006}
      .photo-winding::after{content:"";position:absolute;top:33%;width:44%;height:34%;border-radius:22%;background:linear-gradient(180deg,#fdfdfd,#d8dde1 70%,#b9c0c7);box-shadow:inset -2px 0 3px #0003,0 2px 5px #0006}
      .photo-left .photo-winding::before{right:100%}
      .photo-left .photo-winding::after{right:calc(100% + 30%)}
      .photo-right .photo-winding::before{left:100%}
      .photo-right .photo-winding::after{left:calc(100% + 30%)}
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
      @media(prefers-reduced-motion:reduce){.photo-active .photo-winding,.photo-active::after,.photo-carriage.moving,.photo-carriage.moving .photo-nozzle{animation:none}}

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
