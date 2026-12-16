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
