/* Snapmaker U1 Card — MIT License. */
const DEFAULTS = {};
const CARD_EXTRA_I18N={"en":{"Trabajo actual":"Current job","En este trabajo":"Used in this job"},"fr":{"Trabajo actual":"Impression en cours","Finalización estimada":"Fin estimée","En este trabajo":"Utilisé pour cette impression"},"de":{"Trabajo actual":"Aktueller Druck","Finalización estimada":"Voraussichtliches Ende","En este trabajo":"Für diesen Druck"},"it":{"Trabajo actual":"Stampa attuale","Finalización estimada":"Fine prevista","En este trabajo":"Usato in questa stampa"},"pt":{"Trabajo actual":"Impressão atual","Finalización estimada":"Conclusão prevista","En este trabajo":"Usado nesta impressão"},"nl":{"Trabajo actual":"Huidige print","Finalización estimada":"Verwacht einde","En este trabajo":"Gebruikt voor deze print"}};
const CARD_I18N={...{"fr":{"Apagada":"Éteinte","Imprimiendo":"Impression","En pausa":"En pause","Disponible":"Disponible","En espera":"En attente","Capa":"Couche","Tiempo restante":"Temps restant","Cama":"Plateau","Interior":"Chambre","Pausar":"Pause","Reanudar":"Reprendre","Parar":"Arrêter","Emergencia":"Urgence","Vista previa de la pieza":"Aperçu de l'impression","Cámara de la impresora":"Caméra de l'imprimante","Inventario Spoolman":"Inventaire Spoolman","bobinas":"bobines","Potencia":"Puissance","Trabajo":"Impression","Coste":"Coût"},"de":{"Apagada":"Aus","Imprimiendo":"Druckt","En pausa":"Pausiert","Disponible":"Bereit","En espera":"Standby","Capa":"Schicht","Tiempo restante":"Restzeit","Cama":"Druckbett","Interior":"Bauraum","Pausar":"Pause","Reanudar":"Fortsetzen","Parar":"Stoppen","Emergencia":"Not-Aus","Vista previa de la pieza":"Druckvorschau","Cámara de la impresora":"Druckerkamera","Inventario Spoolman":"Spoolman-Bestand","bobinas":"Spulen","Potencia":"Leistung","Trabajo":"Druck","Coste":"Kosten"},"it":{"Apagada":"Spenta","Imprimiendo":"In stampa","En pausa":"In pausa","Disponible":"Disponibile","En espera":"In attesa","Capa":"Strato","Tiempo restante":"Tempo rimanente","Cama":"Piano","Interior":"Camera","Pausar":"Pausa","Reanudar":"Riprendi","Parar":"Ferma","Emergencia":"Emergenza","Vista previa de la pieza":"Anteprima stampa","Cámara de la impresora":"Fotocamera stampante","Inventario Spoolman":"Inventario Spoolman","bobinas":"bobine","Potencia":"Potenza","Trabajo":"Stampa","Coste":"Costo"},"pt":{"Apagada":"Desligada","Imprimiendo":"A imprimir","En pausa":"Em pausa","Disponible":"Disponível","En espera":"Em espera","Capa":"Camada","Tiempo restante":"Tempo restante","Cama":"Mesa","Interior":"Câmara","Pausar":"Pausar","Reanudar":"Retomar","Parar":"Parar","Emergencia":"Emergência","Vista previa de la pieza":"Pré-visualização","Cámara de la impresora":"Câmara da impressora","Inventario Spoolman":"Inventário Spoolman","bobinas":"bobinas","Potencia":"Potência","Trabajo":"Impressão","Coste":"Custo"},"nl":{"Apagada":"Uitgeschakeld","Imprimiendo":"Bezig met printen","En pausa":"Gepauzeerd","Disponible":"Beschikbaar","En espera":"Stand-by","Capa":"Laag","Tiempo restante":"Resterende tijd","Cama":"Printbed","Interior":"Kamer","Pausar":"Pauzeren","Reanudar":"Hervatten","Parar":"Stoppen","Emergencia":"Noodstop","Vista previa de la pieza":"Afdrukvoorbeeld","Cámara de la impresora":"Printercamera","Inventario Spoolman":"Spoolman-voorraad","bobinas":"spoelen","Potencia":"Vermogen","Trabajo":"Print","Coste":"Kosten"}},en:{"Apagada":"Off","Imprimiendo":"Printing","En pausa":"Paused","Disponible":"Available","En espera":"Standby","Capa":"Layer","Tiempo restante":"Time left","Cama":"Bed","Interior":"Chamber","Pausar":"Pause","Reanudar":"Resume","Parar":"Stop","Emergencia":"Emergency","Vista previa de la pieza":"Print preview","Cámara de la impresora":"Printer camera","Inventario Spoolman":"Spoolman inventory","bobinas":"spools","Potencia":"Power","Trabajo":"Job","Coste":"Cost","Finalización estimada":"Estimated finish","Miniatura no disponible":"Thumbnail unavailable","La impresora comunica una incidencia":"The printer reports an issue","falta filamento":"filament missing","Filamento":"Filament","Desconocido":"Unknown","No se pudo ejecutar":"Could not execute","Revisa la conexión de la impresora.":"Check the printer connection.","¿Cancelar la impresión actual?":"Cancel the current print?","¿Ejecutar PARADA DE EMERGENCIA? Puede interrumpir inmediatamente el funcionamiento.":"Execute EMERGENCY STOP? This may immediately interrupt operation."}};
const CARD_WIZARD_EXTRA_I18N={"fr":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Pour profiter de toutes les fonctions, configurez Moonraker et Lava. Spoolman est facultatif.","Detectadas y aplicadas":"Détectées et attribuées","Revisión manual":"Vérification manuelle","Las coincidencias ambiguas no se asignan.":"Les correspondances ambiguës ne sont pas attribuées."},"de":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Für alle Funktionen werden Moonraker und Lava benötigt. Spoolman ist optional.","Detectadas y aplicadas":"Erkannt und zugeordnet","Revisión manual":"Manuelle Prüfung","Las coincidencias ambiguas no se asignan.":"Mehrdeutige Treffer werden nicht zugeordnet."},"it":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Per tutte le funzioni servono Moonraker e Lava. Spoolman è opzionale.","Detectadas y aplicadas":"Rilevate e assegnate","Revisión manual":"Verifica manuale","Las coincidencias ambiguas no se asignan.":"Le corrispondenze ambigue non vengono assegnate."},"pt":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Para todas as funcionalidades, configure Moonraker e Lava. Spoolman é opcional.","Detectadas y aplicadas":"Detetadas e atribuídas","Revisión manual":"Revisão manual","Las coincidencias ambiguas no se asignan.":"As correspondências ambíguas não são atribuídas."},"nl":{"Para utilizar todas las funciones necesitas Moonraker y Lava. Spoolman es opcional.":"Voor alle functies zijn Moonraker en Lava nodig. Spoolman is optioneel.","Detectadas y aplicadas":"Gedetecteerd en toegewezen","Revisión manual":"Handmatige controle","Las coincidencias ambiguas no se asignan.":"Onduidelijke overeenkomsten worden niet toegewezen."}};
const CARD_WIZARD_I18N={"en":{"Configuración inicial":"Initial setup","1. Impresora":"1. Printer","2. Cabezales":"2. Toolheads","3. Funciones opcionales":"3. Optional features","Detectar entidades automáticamente":"Auto-detect entities","Anterior":"Back","Siguiente":"Next","Terminar":"Finish","Paso":"Step","de":"of","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Select the main entities to display your Snapmaker U1 status.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Assign the temperature sensors. You can configure additional sensors later.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"Camera, Spoolman and electricity can also be configured later in the advanced editor."},"pt":{"Configuración inicial":"Configuração inicial","1. Impresora":"1. Impressora","2. Cabezales":"2. Cabeças","3. Funciones opcionales":"3. Funções opcionais","Detectar entidades automáticamente":"Detetar entidades automaticamente","Anterior":"Anterior","Siguiente":"Seguinte","Terminar":"Concluir","Paso":"Passo","de":"de","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Selecione as entidades principais para mostrar o estado da Snapmaker U1.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Associe os sensores de temperatura. Pode configurar outros sensores mais tarde.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"A câmara, Spoolman e a eletricidade podem ser configurados depois no editor avançado."},"fr":{"Configuración inicial":"Configuration initiale","1. Impresora":"1. Imprimante","2. Cabezales":"2. Têtes d'impression","3. Funciones opcionales":"3. Fonctions facultatives","Detectar entidades automáticamente":"Détecter automatiquement les entités","Anterior":"Précédent","Siguiente":"Suivant","Terminar":"Terminer","Paso":"Étape","de":"sur","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Sélectionnez les entités principales pour afficher l'état de la Snapmaker U1.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Associez les capteurs de température. Vous pourrez compléter les autres capteurs plus tard.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"La caméra, Spoolman et l'électricité pourront être configurés dans l'éditeur avancé."},"de":{"Configuración inicial":"Ersteinrichtung","1. Impresora":"1. Drucker","2. Cabezales":"2. Druckköpfe","3. Funciones opcionales":"3. Optionale Funktionen","Detectar entidades automáticamente":"Entitäten automatisch erkennen","Anterior":"Zurück","Siguiente":"Weiter","Terminar":"Fertigstellen","Paso":"Schritt","de":"von","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Wähle die wichtigsten Entitäten für den Status deiner Snapmaker U1.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Ordne die Temperatursensoren zu. Weitere Sensoren kannst du später konfigurieren.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"Kamera, Spoolman und Strom lassen sich später im erweiterten Editor konfigurieren."},"it":{"Configuración inicial":"Configurazione iniziale","1. Impresora":"1. Stampante","2. Cabezales":"2. Testine","3. Funciones opcionales":"3. Funzioni opzionali","Detectar entidades automáticamente":"Rileva automaticamente le entità","Anterior":"Indietro","Siguiente":"Avanti","Terminar":"Fine","Paso":"Passo","de":"di","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Seleziona le entità principali per mostrare lo stato della Snapmaker U1.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Assegna i sensori di temperatura. Potrai configurare altri sensori in seguito.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"Fotocamera, Spoolman ed elettricità si possono configurare nell'editor avanzato."},"nl":{"Configuración inicial":"Eerste configuratie","1. Impresora":"1. Printer","2. Cabezales":"2. Printkoppen","3. Funciones opcionales":"3. Optionele functies","Detectar entidades automáticamente":"Entiteiten automatisch detecteren","Anterior":"Vorige","Siguiente":"Volgende","Terminar":"Voltooien","Paso":"Stap","de":"van","Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.":"Selecteer de belangrijkste entiteiten om de status van de Snapmaker U1 te tonen.","Asigna los sensores de temperatura. Puedes completar otros sensores más adelante.":"Koppel de temperatuursensoren. Andere sensoren kun je later instellen.","La cámara, Spoolman y la electricidad se pueden configurar después en el editor avanzado.":"Camera, Spoolman en elektriciteit kunnen later in de geavanceerde editor worden ingesteld."}};
const CARD_EDITOR_EXTRA_I18N={"en":{"Fondo de la imagen de la impresora":"Printer image background","Oscuro":"Dark","Claro":"Light","Automático (fondo de HA)":"Automatic (HA background)","Spoolman (opcional)":"Spoolman (optional)","Introduce el ID de cada bobina de Spoolman. Si no utilizas Spoolman, deja estos campos vacíos.":"Enter each Spoolman spool ID. Leave these fields empty if you do not use Spoolman.","Bobina T":"Spool T","Sin Spoolman":"No Spoolman","Mostrar inventario completo de Spoolman (opcional)":"Show full Spoolman inventory (optional)","Control de filamento":"Filament monitoring","Margen de seguridad (%)":"Safety margin (%)","0 % = comparación exacta; puedes añadir un margen si lo deseas.":"0% = exact comparison; you can add a safety margin.","Visualización y electricidad":"Display and electricity","Modo de tarjeta":"Card display mode","Origen del precio eléctrico":"Electricity price source","Sensor de Home Assistant":"Home Assistant sensor","Precio fijo":"Fixed price","Sensor de precio (€/kWh)":"Price sensor (€/kWh)","Precio fijo (€/kWh)":"Fixed price (€/kWh)","Miniatura abierta por defecto":"Thumbnail expanded by default","Cámara abierta por defecto":"Camera expanded by default","Estilo de imagen de la impresora":"Printer image style","Foto dinámica (nueva)":"Dynamic photo (new)","Diagrama clásico (antigua)":"Classic diagram (old)"},"pt":{"Fondo de la imagen de la impresora":"Fundo da imagem da impressora","Oscuro":"Escuro","Claro":"Claro","Automático (fondo de HA)":"Automático (fundo do HA)","Spoolman (opcional)":"Spoolman (opcional)","Control de filamento":"Monitorização do filamento","Margen de seguridad (%)":"Margem de segurança (%)","Modo de tarjeta":"Modo do cartão","Sensor de Home Assistant":"Sensor do Home Assistant","Precio fijo":"Preço fixo","Miniatura abierta por defecto":"Miniatura aberta por predefinição","Cámara abierta por defecto":"Câmara aberta por predefinição","Estilo de imagen de la impresora":"Estilo da imagem da impressora","Foto dinámica (nueva)":"Foto dinâmica (nova)","Diagrama clásico (antigua)":"Diagrama clássico (antigo)"},"fr":{"Fondo de la imagen de la impresora":"Fond de l'image de l'imprimante","Oscuro":"Sombre","Claro":"Clair","Automático (fondo de HA)":"Automatique (fond HA)","Spoolman (opcional)":"Spoolman (facultatif)","Control de filamento":"Surveillance du filament","Margen de seguridad (%)":"Marge de sécurité (%)","Modo de tarjeta":"Mode de la carte","Sensor de Home Assistant":"Capteur Home Assistant","Precio fijo":"Prix fixe","Miniatura abierta por defecto":"Miniature ouverte par défaut","Cámara abierta por defecto":"Caméra ouverte par défaut","Estilo de imagen de la impresora":"Style d'image de l'imprimante","Foto dinámica (nueva)":"Photo dynamique (nouvelle)","Diagrama clásico (antigua)":"Schéma classique (ancien)"},"de":{"Fondo de la imagen de la impresora":"Hintergrund des Druckerbilds","Oscuro":"Dunkel","Claro":"Hell","Automático (fondo de HA)":"Automatisch (HA-Hintergrund)","Spoolman (opcional)":"Spoolman (optional)","Control de filamento":"Filamentüberwachung","Margen de seguridad (%)":"Sicherheitszuschlag (%)","Modo de tarjeta":"Kartenansicht","Sensor de Home Assistant":"Home Assistant-Sensor","Precio fijo":"Festpreis","Miniatura abierta por defecto":"Vorschaubild standardmäßig geöffnet","Cámara abierta por defecto":"Kamera standardmäßig geöffnet","Estilo de imagen de la impresora":"Bildstil des Druckers","Foto dinámica (nueva)":"Dynamisches Foto (neu)","Diagrama clásico (antigua)":"Klassisches Diagramm (alt)"},"it":{"Fondo de la imagen de la impresora":"Sfondo dell'immagine della stampante","Oscuro":"Scuro","Claro":"Chiaro","Automático (fondo de HA)":"Automatico (sfondo HA)","Spoolman (opcional)":"Spoolman (opzionale)","Control de filamento":"Monitoraggio filamento","Margen de seguridad (%)":"Margine di sicurezza (%)","Modo de tarjeta":"Modalità scheda","Sensor de Home Assistant":"Sensore Home Assistant","Precio fijo":"Prezzo fisso","Miniatura abierta por defecto":"Anteprima aperta per impostazione predefinita","Cámara abierta por defecto":"Fotocamera aperta per impostazione predefinita","Estilo de imagen de la impresora":"Stile immagine stampante","Foto dinámica (nueva)":"Foto dinamica (nuova)","Diagrama clásico (antigua)":"Diagramma classico (vecchio)"},"nl":{"Fondo de la imagen de la impresora":"Achtergrond van printerafbeelding","Oscuro":"Donker","Claro":"Licht","Automático (fondo de HA)":"Automatisch (HA-achtergrond)","Spoolman (opcional)":"Spoolman (optioneel)","Control de filamento":"Filamentbewaking","Margen de seguridad (%)":"Veiligheidsmarge (%)","Modo de tarjeta":"Kaartweergave","Sensor de Home Assistant":"Home Assistant-sensor","Precio fijo":"Vaste prijs","Miniatura abierta por defecto":"Miniatuur standaard geopend","Cámara abierta por defecto":"Camera standaard geopend","Estilo de imagen de la impresora":"Afbeeldingsstijl van de printer","Foto dinámica (nueva)":"Dynamische foto (nieuw)","Diagrama clásico (antigua)":"Klassiek diagram (oud)"}};
const CARD_EDITOR_I18N={"en":{"Impresora y estado":"Printer and status","Estado de la impresora":"Printer status","Estado de impresión":"Print status","Herramienta activa":"Active toolhead","Progreso":"Progress","Capa actual":"Current layer","Capas totales":"Total layers","Tiempo restante":"Time remaining","Temperatura de cama":"Bed temperature","Temperatura interior":"Chamber temperature","Archivo de impresión":"Print filename","Hora de finalización":"Estimated finish","Cabezales y temperaturas":"Toolheads and temperatures","Control de filamento":"Filament monitoring","Visualización y electricidad":"Display and electricity","Modo de tarjeta":"Card display mode","Origen del precio eléctrico":"Electricity price source","Completo":"Full","Compacto":"Compact"},"fr":{"Impresora y estado":"Imprimante et état","Estado de la impresora":"État de l’imprimante","Estado de impresión":"État de l’impression","Herramienta activa":"Tête active","Progreso":"Progression","Capa actual":"Couche actuelle","Capas totales":"Nombre de couches","Tiempo restante":"Temps restant","Temperatura de cama":"Température du plateau","Temperatura interior":"Température de la chambre","Archivo de impresión":"Fichier d’impression","Hora de finalización":"Fin estimée","Cabezales y temperaturas":"Têtes et températures","Control de filamento":"Surveillance du filament","Visualización y electricidad":"Affichage et électricité","Modo de tarjeta":"Mode d’affichage","Origen del precio eléctrico":"Source du prix électrique","Completo":"Complet","Compacto":"Compact"},"de":{"Impresora y estado":"Drucker und Status","Estado de la impresora":"Druckerstatus","Estado de impresión":"Druckstatus","Herramienta activa":"Aktiver Druckkopf","Progreso":"Fortschritt","Capa actual":"Aktuelle Schicht","Capas totales":"Schichten gesamt","Tiempo restante":"Restzeit","Temperatura de cama":"Druckbetttemperatur","Temperatura interior":"Bauraumtemperatur","Archivo de impresión":"Druckdatei","Hora de finalización":"Voraussichtliches Ende","Cabezales y temperaturas":"Druckköpfe und Temperaturen","Control de filamento":"Filamentüberwachung","Visualización y electricidad":"Anzeige und Strom","Modo de tarjeta":"Kartenansicht","Origen del precio eléctrico":"Strompreisquelle","Completo":"Vollständig","Compacto":"Kompakt"},"it":{"Impresora y estado":"Stampante e stato","Estado de la impresora":"Stato stampante","Estado de impresión":"Stato stampa","Herramienta activa":"Testina attiva","Progreso":"Avanzamento","Capa actual":"Strato attuale","Capas totales":"Strati totali","Tiempo restante":"Tempo rimanente","Temperatura de cama":"Temperatura piano","Temperatura interior":"Temperatura camera","Archivo de impresión":"File di stampa","Hora de finalización":"Fine prevista","Cabezales y temperaturas":"Testine e temperature","Control de filamento":"Monitoraggio filamento","Visualización y electricidad":"Visualizzazione ed elettricità","Modo de tarjeta":"Modalità scheda","Origen del precio eléctrico":"Fonte prezzo energia","Completo":"Completo","Compacto":"Compatto"},"pt":{"Impresora y estado":"Impressora e estado","Estado de la impresora":"Estado da impressora","Estado de impresión":"Estado da impressão","Herramienta activa":"Cabeça ativa","Progreso":"Progresso","Capa actual":"Camada atual","Capas totales":"Total de camadas","Tiempo restante":"Tempo restante","Temperatura de cama":"Temperatura da mesa","Temperatura interior":"Temperatura da câmara","Archivo de impresión":"Ficheiro de impressão","Hora de finalización":"Fim previsto","Cabezales y temperaturas":"Cabeças e temperaturas","Control de filamento":"Monitorização do filamento","Visualización y electricidad":"Visualização e eletricidade","Modo de tarjeta":"Modo do cartão","Origen del precio eléctrico":"Origem do preço da eletricidade","Completo":"Completo","Compacto":"Compacto"},"nl":{"Impresora y estado":"Printer en status","Estado de la impresora":"Printerstatus","Estado de impresión":"Afdrukstatus","Herramienta activa":"Actieve printkop","Progreso":"Voortgang","Capa actual":"Huidige laag","Capas totales":"Totaal lagen","Tiempo restante":"Resterende tijd","Temperatura de cama":"Bedtemperatuur","Temperatura interior":"Kamertemperatuur","Archivo de impresión":"Afdrukbestand","Hora de finalización":"Verwachte eindtijd","Cabezales y temperaturas":"Printkoppen en temperaturen","Control de filamento":"Filamentbewaking","Visualización y electricidad":"Weergave en elektriciteit","Modo de tarjeta":"Kaartweergave","Origen del precio eléctrico":"Bron elektriciteitsprijs","Completo":"Volledig","Compacto":"Compact"}};
const SNAPMAKER_V021_I18N={"Mostrar versión de firmware":{"en":"Show firmware version","fr":"Afficher la version du firmware","de":"Firmware-Version anzeigen","it":"Mostra versione firmware","pt":"Mostrar versão do firmware","nl":"Firmwareversie tonen"},"Versión de firmware":{"en":"Firmware version","fr":"Version du firmware","de":"Firmware-Version","it":"Versione firmware","pt":"Versão do firmware","nl":"Firmwareversie"},"Entidad de firmware (opcional)":{"en":"Firmware entity (optional)","fr":"Entité firmware (facultatif)","de":"Firmware-Entität (optional)","it":"Entità firmware (facoltativo)","pt":"Entidade de firmware (opcional)","nl":"Firmware-entiteit (optioneel)"},"Pantalla táctil":{"en":"Touch screen","fr":"Écran tactile","de":"Touchscreen","it":"Schermo touch","pt":"Ecrã tátil","nl":"Aanraakscherm"},"Pantalla táctil incrustada (ruta Ingress, opcional)":{"en":"Embedded touch screen (Ingress path, optional)","fr":"Écran tactile intégré (chemin Ingress, facultatif)","de":"Eingebetteter Touchscreen (Ingress-Pfad, optional)","it":"Schermo touch incorporato (percorso Ingress, facoltativo)","pt":"Ecrã tátil incorporado (caminho Ingress, opcional)","nl":"Ingesloten aanraakscherm (Ingress-pad, optioneel)"},"Fuente de la pantalla de la impresora":{"en":"Printer screen source","fr":"Source de l'écran de l'imprimante","de":"Quelle des Druckerbildschirms","it":"Sorgente dello schermo della stampante","pt":"Fonte do ecrã da impressora","nl":"Bron van het printerscherm"},"Cámara (imagen)":{"en":"Camera (image)","fr":"Caméra (image)","de":"Kamera (Bild)","it":"Fotocamera (immagine)","pt":"Câmara (imagem)","nl":"Camera (afbeelding)"},"Pantalla táctil Ingress":{"en":"Ingress touch screen","fr":"Écran tactile Ingress","de":"Ingress-Touchscreen","it":"Schermo touch Ingress","pt":"Ecrã tátil Ingress","nl":"Ingress-aanraakscherm"},"La pantalla táctil no está disponible con la impresora apagada":{"en":"The touch screen is not available while the printer is powered off","fr":"L'écran tactile n'est pas disponible lorsque l'imprimante est éteinte","de":"Der Touchscreen ist bei ausgeschaltetem Drucker nicht verfügbar","it":"Lo schermo touch non è disponibile con la stampante spenta","pt":"O ecrã tátil não está disponível com a impressora desligada","nl":"Het aanraakscherm is niet beschikbaar als de printer uit staat"},"No se pudo cargar la pantalla táctil Ingress. Revisa el panel Ingress y vuelve a intentarlo.":{"en":"The Ingress touch screen could not load. Check the Ingress panel and try again.","fr":"L'écran tactile Ingress n'a pas pu se charger. Vérifiez le panneau Ingress et réessayez.","de":"Der Ingress-Touchscreen konnte nicht geladen werden. Prüfe das Ingress-Panel und versuche es erneut.","it":"Lo schermo touch Ingress non si è caricato. Controlla il pannello Ingress e riprova.","pt":"O ecrã tátil Ingress não carregou. Verifique o painel Ingress e tente novamente.","nl":"Het Ingress-aanraakscherm kon niet laden. Controleer het Ingress-paneel en probeer opnieuw."},"Mostrar botón de encendido/apagado":{"en":"Show power on/off button","fr":"Afficher le bouton marche/arrêt","de":"Ein-/Ausschaltknopf anzeigen","it":"Mostra pulsante di accensione/spegnimento","pt":"Mostrar botão de ligar/desligar","nl":"Aan-/uitknop tonen"},"Finalización estimada":{"en":"Estimated finish","fr":"Fin estimée","de":"Voraussichtliches Ende","it":"Fine prevista","pt":"Conclusão prevista","nl":"Verwacht einde"},"Miniatura no disponible":{"en":"Thumbnail unavailable","fr":"Miniature indisponible","de":"Vorschaubild nicht verfügbar","it":"Anteprima non disponibile","pt":"Miniatura indisponível","nl":"Miniatuur niet beschikbaar"},"La impresora comunica una incidencia":{"en":"The printer reports an issue","fr":"L'imprimante signale un problème","de":"Der Drucker meldet ein Problem","it":"La stampante segnala un problema","pt":"A impressora comunica um problema","nl":"De printer meldt een probleem"},"falta filamento":{"en":"filament missing","fr":"filament manquant","de":"Filament fehlt","it":"filamento mancante","pt":"falta filamento","nl":"filament ontbreekt"},"Filamento":{"en":"Filament","fr":"Filament","de":"Filament","it":"Filamento","pt":"Filamento","nl":"Filament"},"Desconocido":{"en":"Unknown","fr":"Inconnu","de":"Unbekannt","it":"Sconosciuto","pt":"Desconhecido","nl":"Onbekend"},"No se pudo ejecutar":{"en":"Could not execute","fr":"Exécution impossible","de":"Ausführung fehlgeschlagen","it":"Impossibile eseguire","pt":"Não foi possível executar","nl":"Uitvoeren mislukt"},"Revisa la conexión de la impresora.":{"en":"Check the printer connection.","fr":"Vérifiez la connexion de l'imprimante.","de":"Prüfe die Druckerverbindung.","it":"Controlla la connessione della stampante.","pt":"Verifique a ligação da impressora.","nl":"Controleer de printerverbinding."},"¿Cancelar la impresión actual?":{"en":"Cancel the current print?","fr":"Annuler l'impression en cours ?","de":"Aktuellen Druck abbrechen?","it":"Annullare la stampa attuale?","pt":"Cancelar a impressão atual?","nl":"Huidige print annuleren?"},"¿Ejecutar PARADA DE EMERGENCIA? Puede interrumpir inmediatamente el funcionamiento.":{"en":"Execute EMERGENCY STOP? This may immediately interrupt operation.","fr":"Exécuter l'ARRÊT D'URGENCE ? Le fonctionnement peut être interrompu immédiatement.","de":"NOT-AUS ausführen? Der Betrieb kann sofort unterbrochen werden.","it":"Eseguire l'ARRESTO DI EMERGENZA? Il funzionamento potrebbe interrompersi subito.","pt":"Executar a PARAGEM DE EMERGÊNCIA? O funcionamento pode ser interrompido imediatamente.","nl":"NOODSTOP uitvoeren? De werking kan onmiddellijk worden onderbroken."},"Encendiéndose":{"en":"Powering on","fr":"Démarrage","de":"Wird eingeschaltet","it":"Accensione in corso","pt":"A ligar","nl":"Wordt ingeschakeld"},"Conectando…":{"en":"Connecting…","fr":"Connexion…","de":"Verbindung wird hergestellt…","it":"Connessione in corso…","pt":"A ligar…","nl":"Verbinden…"},"Introduce el ID de cada bobina de Spoolman. Si no utilizas Spoolman, deja estos campos vacíos.":{"en":"Enter each Spoolman spool ID. Leave these fields empty if you do not use Spoolman.","fr":"Saisissez l'ID de chaque bobine Spoolman. Laissez ces champs vides si vous n'utilisez pas Spoolman.","de":"Gib die ID jeder Spoolman-Spule ein. Lass diese Felder leer, wenn du Spoolman nicht nutzt.","it":"Inserisci l'ID di ogni bobina Spoolman. Lascia vuoti questi campi se non usi Spoolman.","pt":"Introduza o ID de cada bobina Spoolman. Deixe estes campos vazios se não utilizar Spoolman.","nl":"Voer het ID van elke Spoolman-spoel in. Laat deze velden leeg als je Spoolman niet gebruikt."},"Bobina T":{"en":"Spool T","fr":"Bobine T","de":"Spule T","it":"Bobina T","pt":"Bobina T","nl":"Spoel T"},"Bobina ":{"en":"Spool ","fr":"Bobine ","de":"Spule ","it":"Bobina ","pt":"Bobina ","nl":"Spoel "},"Sin Spoolman":{"en":"No Spoolman","fr":"Sans Spoolman","de":"Ohne Spoolman","it":"Senza Spoolman","pt":"Sem Spoolman","nl":"Geen Spoolman"},"Mostrar inventario completo de Spoolman (opcional)":{"en":"Show full Spoolman inventory (optional)","fr":"Afficher l'inventaire Spoolman complet (facultatif)","de":"Gesamten Spoolman-Bestand anzeigen (optional)","it":"Mostra inventario Spoolman completo (opzionale)","pt":"Mostrar inventário completo do Spoolman (opcional)","nl":"Volledige Spoolman-voorraad tonen (optioneel)"},"Visualización y electricidad":{"en":"Display and electricity","fr":"Affichage et électricité","de":"Anzeige und Strom","it":"Visualizzazione ed elettricità","pt":"Visualização e eletricidade","nl":"Weergave en elektriciteit"},"Origen del precio eléctrico":{"en":"Electricity price source","fr":"Source du prix électrique","de":"Strompreisquelle","it":"Fonte prezzo energia","pt":"Origem do preço da eletricidade","nl":"Bron elektriciteitsprijs"},"Sensor de precio (€/kWh)":{"en":"Price sensor (€/kWh)","fr":"Capteur de prix (€/kWh)","de":"Preissensor (€/kWh)","it":"Sensore prezzo (€/kWh)","pt":"Sensor de preço (€/kWh)","nl":"Prijsensor (€/kWh)"},"Precio fijo (€/kWh)":{"en":"Fixed price (€/kWh)","fr":"Prix fixe (€/kWh)","de":"Festpreis (€/kWh)","it":"Prezzo fisso (€/kWh)","pt":"Preço fixo (€/kWh)","nl":"Vaste prijs (€/kWh)"},"0 % = comparación exacta; puedes añadir un margen si lo deseas.":{"en":"0% = exact comparison; you can add a safety margin.","fr":"0 % = comparaison exacte ; vous pouvez ajouter une marge.","de":"0 % = exakter Vergleich; du kannst einen Zuschlag hinzufügen.","it":"0% = confronto esatto; puoi aggiungere un margine.","pt":"0% = comparação exata; pode adicionar uma margem.","nl":"0% = exacte vergelijking; je kunt een marge toevoegen."},"Completo":{"en":"Full","fr":"Complet","de":"Vollständig","it":"Completo","pt":"Completo","nl":"Volledig"},"Compacto":{"en":"Compact","fr":"Compact","de":"Kompakt","it":"Compatto","pt":"Compacto","nl":"Compact"},"Interruptor de alimentación":{"en":"Power switch","fr":"Interrupteur d'alimentation","de":"Netzschalter","it":"Interruttore di alimentazione","pt":"Interruptor de alimentação","nl":"Voedingsschakelaar"},"Cámara de miniatura":{"en":"Thumbnail camera","fr":"Caméra de miniature","de":"Vorschaukamera","it":"Fotocamera anteprima","pt":"Câmara de miniatura","nl":"Miniatuurcamera"},"Pantalla GUI de la impresora":{"en":"Printer GUI screen","fr":"Écran GUI de l'imprimante","de":"GUI-Bildschirm des Druckers","it":"Schermo GUI della stampante","pt":"Ecrã GUI da impressora","nl":"GUI-scherm van de printer"},"Sensor de errores":{"en":"Error sensor","fr":"Capteur d'erreurs","de":"Fehlersensor","it":"Sensore errori","pt":"Sensor de erros","nl":"Foutensensor"},"Luz LED de la impresora":{"en":"Printer LED light","fr":"Lumière LED de l'imprimante","de":"LED-Licht des Druckers","it":"Luce LED della stampante","pt":"Luz LED da impressora","nl":"LED-licht van de printer"},"Actualización disponible (Lava)":{"en":"Update available (Lava)","fr":"Mise à jour disponible (Lava)","de":"Update verfügbar (Lava)","it":"Aggiornamento disponibile (Lava)","pt":"Atualização disponível (Lava)","nl":"Update beschikbaar (Lava)"},"Potencia eléctrica (W)":{"en":"Electric power (W)","fr":"Puissance électrique (W)","de":"Elektrische Leistung (W)","it":"Potenza elettrica (W)","pt":"Potência elétrica (W)","nl":"Elektrisch vermogen (W)"},"Consumo diario (kWh)":{"en":"Daily consumption (kWh)","fr":"Consommation quotidienne (kWh)","de":"Tagesverbrauch (kWh)","it":"Consumo giornaliero (kWh)","pt":"Consumo diário (kWh)","nl":"Dagverbruik (kWh)"},"Energía acumulada (kWh)":{"en":"Total energy (kWh)","fr":"Énergie cumulée (kWh)","de":"Gesamtenergie (kWh)","it":"Energia totale (kWh)","pt":"Energia acumulada (kWh)","nl":"Totale energie (kWh)"},"Controles de impresión":{"en":"Print controls","fr":"Commandes d'impression","de":"Drucksteuerung","it":"Controlli di stampa","pt":"Controlos de impressão","nl":"Printbediening"},"Botón de pausa":{"en":"Pause button","fr":"Bouton de pause","de":"Pausentaste","it":"Pulsante di pausa","pt":"Botão de pausa","nl":"Pauzeknop"},"Botón de reanudación":{"en":"Resume button","fr":"Bouton de reprise","de":"Fortsetzen-Taste","it":"Pulsante di ripresa","pt":"Botão de retoma","nl":"Hervattingsknop"},"Botón de cancelar":{"en":"Cancel button","fr":"Bouton d'annulation","de":"Abbrechen-Taste","it":"Pulsante di annullamento","pt":"Botão de cancelar","nl":"Annuleerknop"},"Botón de emergencia":{"en":"Emergency stop button","fr":"Bouton d'urgence","de":"Not-Aus-Taste","it":"Pulsante di emergenza","pt":"Botão de emergência","nl":"Noodstopknop"},"Presencia de filamento":{"en":"Filament presence","fr":"Présence du filament","de":"Filamentpräsenz","it":"Presenza filamento","pt":"Presença de filamento","nl":"Filamentaanwezigheid"},"Filamento presente en T":{"en":"Filament present in T","fr":"Filament présent dans T","de":"Filament vorhanden in T","it":"Filamento presente in T","pt":"Filamento presente em T","nl":"Filament aanwezig in T"},"Temperaturas de los cabezales":{"en":"Toolhead temperatures","fr":"Températures des têtes","de":"Druckkopftemperaturen","it":"Temperature testine","pt":"Temperaturas das cabeças","nl":"Printkoptemperaturen"},"Temperatura T":{"en":"Temperature T","fr":"Température T","de":"Temperatur T","it":"Temperatura T","pt":"Temperatura T","nl":"Temperatuur T"},"Color del filamento":{"en":"Filament color","fr":"Couleur du filament","de":"Filamentfarbe","it":"Colore filamento","pt":"Cor do filamento","nl":"Filamentkleur"},"Peso del filamento":{"en":"Filament weight","fr":"Poids du filament","de":"Filamentgewicht","it":"Peso filamento","pt":"Peso do filamento","nl":"Filamentgewicht"},"Material":{"en":"Material","fr":"Matériau","de":"Material","it":"Materiale","pt":"Material","nl":"Materiaal"},"Marca del filamento":{"en":"Filament brand","fr":"Marque du filament","de":"Filamentmarke","it":"Marca filamento","pt":"Marca do filamento","nl":"Filamentmerk"},"Temperatura de secado":{"en":"Drying temperature","fr":"Température de séchage","de":"Trocknungstemperatur","it":"Temperatura di essiccazione","pt":"Temperatura de secagem","nl":"Droogtemperatuur"},"Bobina oficial":{"en":"Official spool","fr":"Bobine officielle","de":"Offizielle Spule","it":"Bobina ufficiale","pt":"Bobina oficial","nl":"Officiële spoel"},"Filamento previsto para el trabajo":{"en":"Estimated filament for job","fr":"Filament prévu pour l'impression","de":"Geschätztes Filament für den Druck","it":"Filamento previsto per la stampa","pt":"Filamento previsto para a impressão","nl":"Geschat filament voor de print"},"Mostrar pantalla al iniciar":{"en":"Show printer screen on start","fr":"Afficher l'écran au démarrage","de":"Bildschirm beim Start anzeigen","it":"Mostra schermo all'avvio","pt":"Mostrar ecrã ao iniciar","nl":"Scherm tonen bij start"},"Mostrar potencia, energía y costes":{"en":"Show power, energy and costs","fr":"Afficher puissance, énergie et coûts","de":"Leistung, Energie und Kosten anzeigen","it":"Mostra potenza, energia e costi","pt":"Mostrar potência, energia e custos","nl":"Vermogen, energie en kosten tonen"},"Mostrar gráficos de impresión":{"en":"Show print charts","fr":"Afficher les graphiques d'impression","de":"Druckdiagramme anzeigen","it":"Mostra grafici di stampa","pt":"Mostrar gráficos de impressão","nl":"Printgrafieken tonen"},"Gráficos abiertos por defecto":{"en":"Charts expanded by default","fr":"Graphiques ouverts par défaut","de":"Diagramme standardmäßig geöffnet","it":"Grafici aperti per impostazione predefinita","pt":"Gráficos abertos por predefinição","nl":"Grafieken standaard geopend"},"Gráfico: potencia (W)":{"en":"Chart: power (W)","fr":"Graphique : puissance (W)","de":"Diagramm: Leistung (W)","it":"Grafico: potenza (W)","pt":"Gráfico: potência (W)","nl":"Grafiek: vermogen (W)"},"Gráfico: energía (kWh)":{"en":"Chart: energy (kWh)","fr":"Graphique : énergie (kWh)","de":"Diagramm: Energie (kWh)","it":"Grafico: energia (kWh)","pt":"Gráfico: energia (kWh)","nl":"Grafiek: energie (kWh)"},"Gráfico: coste eléctrico (€)":{"en":"Chart: electricity cost (€)","fr":"Graphique : coût électrique (€)","de":"Diagramm: Stromkosten (€)","it":"Grafico: costo elettrico (€)","pt":"Gráfico: custo elétrico (€)","nl":"Grafiek: elektriciteitskosten (€)"},"Gráficos personalizados y orden":{"en":"Custom charts and order","fr":"Graphiques personnalisés et ordre","de":"Benutzerdefinierte Diagramme und Reihenfolge","it":"Grafici personalizzati e ordine","pt":"Gráficos personalizados e ordem","nl":"Aangepaste grafieken en volgorde"},"Hasta 8 gráficos. Las entidades numéricas se registran mientras la tarjeta esté abierta.":{"en":"Up to 8 charts. Numeric entities are recorded while the card is open.","fr":"Jusqu'à 8 graphiques. Les entités numériques sont enregistrées tant que la carte est ouverte.","de":"Bis zu 8 Diagramme. Numerische Entitäten werden aufgezeichnet, solange die Karte geöffnet ist.","it":"Fino a 8 grafici. Le entità numeriche vengono registrate mentre la scheda è aperta.","pt":"Até 8 gráficos. As entidades numéricas são registadas enquanto o cartão estiver aberto.","nl":"Tot 8 grafieken. Numerieke entiteiten worden vastgelegd zolang de kaart open is."},"Gráfico ":{"en":"Chart ","fr":"Graphique ","de":"Diagramm ","it":"Grafico ","pt":"Gráfico ","nl":"Grafiek "},"Subir":{"en":"Move up","fr":"Monter","de":"Nach oben","it":"Sposta su","pt":"Subir","nl":"Omhoog"},"Bajar":{"en":"Move down","fr":"Descendre","de":"Nach unten","it":"Sposta giù","pt":"Descer","nl":"Omlaag"},"Eliminar gráfico":{"en":"Delete chart","fr":"Supprimer le graphique","de":"Diagramm löschen","it":"Elimina grafico","pt":"Eliminar gráfico","nl":"Grafiek verwijderen"},"Entidad HA":{"en":"HA entity","fr":"Entité HA","de":"HA-Entität","it":"Entità HA","pt":"Entidade HA","nl":"HA-entiteit"},"Entidad de Home Assistant":{"en":"Home Assistant entity","fr":"Entité Home Assistant","de":"Home Assistant-Entität","it":"Entità Home Assistant","pt":"Entidade do Home Assistant","nl":"Home Assistant-entiteit"},"Añadir gráfico":{"en":"Add chart","fr":"Ajouter un graphique","de":"Diagramm hinzufügen","it":"Aggiungi grafico","pt":"Adicionar gráfico","nl":"Grafiek toevoegen"},"Nombre de la tarjeta":{"en":"Card name","fr":"Nom de la carte","de":"Kartenname","it":"Nome scheda","pt":"Nome do cartão","nl":"Kaartnaam"},"Orden de bloques":{"en":"Block order","fr":"Ordre des blocs","de":"Blockreihenfolge","it":"Ordine dei blocchi","pt":"Ordem dos blocos","nl":"Blokvolgorde"},"Arrastra para ordenar · Alt + flechas":{"en":"Drag to reorder · Alt + arrows","fr":"Glisser pour réordonner · Alt + flèches","de":"Ziehen zum Sortieren · Alt + Pfeile","it":"Trascina per riordinare · Alt + frecce","pt":"Arraste para ordenar · Alt + setas","nl":"Sleep om te ordenen · Alt + pijlen"},"Mover ":{"en":"Move ","fr":"Déplacer ","de":"Verschieben: ","it":"Sposta ","pt":"Mover ","nl":"Verplaats "},"Subir bloque":{"en":"Move block up","fr":"Monter le bloc","de":"Block nach oben","it":"Sposta blocco su","pt":"Subir bloco","nl":"Blok omhoog"},"Bajar bloque":{"en":"Move block down","fr":"Descendre le bloc","de":"Block nach unten","it":"Sposta blocco giù","pt":"Descer bloco","nl":"Blok omlaag"},"Ver propiedades de la bobina":{"en":"View spool properties","fr":"Voir les propriétés de la bobine","de":"Spuleneigenschaften anzeigen","it":"Vedi proprietà bobina","pt":"Ver propriedades da bobina","nl":"Spoeleigenschappen bekijken"},"Aviso de filamento en la bobina ":{"en":"Filament warning on spool ","fr":"Alerte filament sur la bobine ","de":"Filamentwarnung an Spule ","it":"Avviso filamento sulla bobina ","pt":"Aviso de filamento na bobina ","nl":"Filamentwaarschuwing op spoel "}," · Revisa el filamento":{"en":" · Check filament","fr":" · Vérifiez le filament","de":" · Filament prüfen","it":" · Controlla il filamento","pt":" · Verifique o filamento","nl":" · Controleer het filament"}," · Puede ser de una impresión anterior":{"en":" · May be from a previous print","fr":" · Peut provenir d'une impression précédente","de":" · Kann von einem früheren Druck stammen","it":" · Potrebbe essere di una stampa precedente","pt":" · Pode ser de uma impressão anterior","nl":" · Kan van een eerdere print zijn"},"Potencia (W)":{"en":"Power (W)","fr":"Puissance (W)","de":"Leistung (W)","it":"Potenza (W)","pt":"Potência (W)","nl":"Vermogen (W)"},"Energía (kWh)":{"en":"Energy (kWh)","fr":"Énergie (kWh)","de":"Energie (kWh)","it":"Energia (kWh)","pt":"Energia (kWh)","nl":"Energie (kWh)"},"Coste eléctrico (€)":{"en":"Electricity cost (€)","fr":"Coût électrique (€)","de":"Stromkosten (€)","it":"Costo elettrico (€)","pt":"Custo elétrico (€)","nl":"Elektriciteitskosten (€)"},"Muestras tomadas mientras la tarjeta está abierta":{"en":"Samples collected while the card is open","fr":"Échantillons relevés pendant que la carte est ouverte","de":"Messwerte, solange die Karte geöffnet ist","it":"Campioni raccolti mentre la scheda è aperta","pt":"Amostras recolhidas enquanto o cartão está aberto","nl":"Metingen verzameld terwijl de kaart open is"},"Energía impresión":{"en":"Print energy","fr":"Énergie d'impression","de":"Druckenergie","it":"Energia stampa","pt":"Energia da impressão","nl":"Printenergie"},"Electricidad":{"en":"Electricity","fr":"Électricité","de":"Strom","it":"Elettricità","pt":"Eletricidade","nl":"Elektriciteit"},"Total":{"en":"Total","fr":"Total","de":"Gesamt","it":"Totale","pt":"Total","nl":"Totaal"},"Ampliar imagen del trabajo actual":{"en":"Enlarge current job image","fr":"Agrandir l'image de l'impression en cours","de":"Bild des aktuellen Drucks vergrößern","it":"Ingrandisci immagine della stampa attuale","pt":"Ampliar imagem da impressão atual","nl":"Afbeelding van huidige print vergroten"},"Ampliar imagen":{"en":"Enlarge image","fr":"Agrandir l'image","de":"Bild vergrößern","it":"Ingrandisci immagine","pt":"Ampliar imagem","nl":"Afbeelding vergroten"},"Actualización disponible":{"en":"Update available","fr":"Mise à jour disponible","de":"Update verfügbar","it":"Aggiornamento disponibile","pt":"Atualização disponível","nl":"Update beschikbaar"},"Brillo LED":{"en":"LED brightness","fr":"Luminosité LED","de":"LED-Helligkeit","it":"Luminosità LED","pt":"Brilho LED","nl":"LED-helderheid"},"Ampliación de imagen":{"en":"Image enlargement","fr":"Agrandissement de l'image","de":"Bildvergrößerung","it":"Ingrandimento immagine","pt":"Ampliação de imagem","nl":"Afbeelding vergroten"},"Cerrar":{"en":"Close","fr":"Fermer","de":"Schließen","it":"Chiudi","pt":"Fechar","nl":"Sluiten"},"No se puede apagar: hay una impresión activa o pausada.":{"en":"Cannot power off: a print is active or paused.","fr":"Impossible d'éteindre : une impression est en cours ou en pause.","de":"Ausschalten nicht möglich: Ein Druck läuft oder ist pausiert.","it":"Impossibile spegnere: una stampa è attiva o in pausa.","pt":"Não é possível desligar: há uma impressão ativa ou em pausa.","nl":"Uitschakelen niet mogelijk: er is een actieve of gepauzeerde print."},"¿Apagar la impresora Snapmaker U1?":{"en":"Turn off the Snapmaker U1 printer?","fr":"Éteindre l'imprimante Snapmaker U1 ?","de":"Snapmaker U1-Drucker ausschalten?","it":"Spegnere la stampante Snapmaker U1?","pt":"Desligar a impressora Snapmaker U1?","nl":"Snapmaker U1-printer uitschakelen?"},"No se pudo cambiar la alimentación de la impresora.":{"en":"Could not change printer power.","fr":"Impossible de modifier l'alimentation de l'imprimante.","de":"Druckerstrom konnte nicht geändert werden.","it":"Impossibile modificare l'alimentazione della stampante.","pt":"Não foi possível alterar a alimentação da impressora.","nl":"Printervoeding kon niet worden gewijzigd."},"Imagen del trabajo actual":{"en":"Current job image","fr":"Image de l'impression en cours","de":"Bild des aktuellen Drucks","it":"Immagine della stampa attuale","pt":"Imagem da impressão atual","nl":"Afbeelding van huidige print"},"Apagar impresora":{"en":"Turn off printer","fr":"Éteindre l'imprimante","de":"Drucker ausschalten","it":"Spegni stampante","pt":"Desligar impressora","nl":"Printer uitschakelen"},"Encender impresora":{"en":"Turn on printer","fr":"Allumer l'imprimante","de":"Drucker einschalten","it":"Accendi stampante","pt":"Ligar impressora","nl":"Printer inschakelen"},"Apagar luz LED":{"en":"Turn off LED light","fr":"Éteindre la lumière LED","de":"LED-Licht ausschalten","it":"Spegni luce LED","pt":"Desligar luz LED","nl":"LED-licht uitschakelen"},"Encender luz LED":{"en":"Turn on LED light","fr":"Allumer la lumière LED","de":"LED-Licht einschalten","it":"Accendi luce LED","pt":"Ligar luz LED","nl":"LED-licht inschakelen"},"Apagar":{"en":"Turn off","fr":"Éteindre","de":"Ausschalten","it":"Spegni","pt":"Desligar","nl":"Uitschakelen"},"Encender":{"en":"Turn on","fr":"Allumer","de":"Einschalten","it":"Accendi","pt":"Ligar","nl":"Inschakelen"},"sin lectura":{"en":"no reading","fr":"aucune lecture","de":"keine Messung","it":"nessuna lettura","pt":"sem leitura","nl":"geen meting"},": falta filamento":{"en":": filament missing","fr":" : filament manquant","de":": Filament fehlt","it":": filamento mancante","pt":": falta filamento","nl":": filament ontbreekt"},": filamento insuficiente (":{"en":": insufficient filament (","fr":" : filament insuffisant (","de":": unzureichendes Filament (","it":": filamento insufficiente (","pt":": filamento insuficiente (","nl":": onvoldoende filament ("}," g con margen)":{"en":" g with margin)","fr":" g avec marge)","de":" g mit Zuschlag)","it":" g con margine)","pt":" g com margem)","nl":" g met marge)"},"Vista previa: apartado disponible cuando la impresora esté encendida o tenga datos.":{"en":"Preview: section available when the printer is powered on or data is present.","fr":"Aperçu : section disponible lorsque l'imprimante est allumée ou que des données sont présentes.","de":"Vorschau: Abschnitt verfügbar, wenn der Drucker eingeschaltet ist oder Daten vorliegen.","it":"Anteprima: sezione disponibile quando la stampante è accesa o sono presenti dati.","pt":"Pré-visualização: secção disponível quando a impressora estiver ligada ou tiver dados.","nl":"Voorbeeld: sectie beschikbaar wanneer de printer aan staat of gegevens aanwezig zijn."},"Estado y encendido":{"en":"Status and power","fr":"État et alimentation","de":"Status und Strom","it":"Stato e alimentazione","pt":"Estado e alimentação","nl":"Status en voeding"},"Imagen de la impresora":{"en":"Printer image","fr":"Image de l'imprimante","de":"Druckerbild","it":"Immagine stampante","pt":"Imagem da impressora","nl":"Printerafbeelding"},"Progreso y temperaturas":{"en":"Progress and temperatures","fr":"Progression et températures","de":"Fortschritt und Temperaturen","it":"Avanzamento e temperature","pt":"Progresso e temperaturas","nl":"Voortgang en temperaturen"},"Trabajo actual y avisos":{"en":"Current job and alerts","fr":"Impression en cours et alertes","de":"Aktueller Druck und Hinweise","it":"Stampa attuale e avvisi","pt":"Impressão atual e avisos","nl":"Huidige print en meldingen"},"Filamento del trabajo":{"en":"Job filament","fr":"Filament de l'impression","de":"Druckfilament","it":"Filamento della stampa","pt":"Filamento da impressão","nl":"Printfilament"},"Potencia, energía y costes":{"en":"Power, energy and costs","fr":"Puissance, énergie et coûts","de":"Leistung, Energie und Kosten","it":"Potenza, energia e costi","pt":"Potência, energia e custos","nl":"Vermogen, energie en kosten"},"Gráficos de impresión":{"en":"Print charts","fr":"Graphiques d'impression","de":"Druckdiagramme","it":"Grafici di stampa","pt":"Gráficos de impressão","nl":"Printgrafieken"},"Cámara en directo":{"en":"Live camera","fr":"Caméra en direct","de":"Live-Kamera","it":"Telecamera live","pt":"Câmara ao vivo","nl":"Live camera"},"Pantalla de la impresora":{"en":"Printer screen","fr":"Écran de l'imprimante","de":"Druckerbildschirm","it":"Schermo stampante","pt":"Ecrã da impressora","nl":"Printerscherm"},"Iluminación":{"en":"Lighting","fr":"Éclairage","de":"Beleuchtung","it":"Illuminazione","pt":"Iluminação","nl":"Verlichting"},"Progreso (%)":{"en":"Progress (%)","fr":"Progression (%)","de":"Fortschritt (%)","it":"Avanzamento (%)","pt":"Progresso (%)","nl":"Voortgang (%)"},"Cabezal activo (T0–T3)":{"en":"Active toolhead (T0–T3)","fr":"Tête active (T0–T3)","de":"Aktiver Druckkopf (T0–T3)","it":"Testina attiva (T0–T3)","pt":"Cabeça ativa (T0–T3)","nl":"Actieve printkop (T0–T3)"},"Temperatura T0":{"en":"T0 temperature","fr":"Température T0","de":"Temperatur T0","it":"Temperatura T0","pt":"Temperatura T0","nl":"Temperatuur T0"},"Temperatura T1":{"en":"T1 temperature","fr":"Température T1","de":"Temperatur T1","it":"Temperatura T1","pt":"Temperatura T1","nl":"Temperatuur T1"},"Temperatura T2":{"en":"T2 temperature","fr":"Température T2","de":"Temperatur T2","it":"Temperatura T2","pt":"Temperatura T2","nl":"Temperatuur T2"},"Temperatura T3":{"en":"T3 temperature","fr":"Température T3","de":"Temperatur T3","it":"Temperatura T3","pt":"Temperatura T3","nl":"Temperatuur T3"},"Miniatura":{"en":"Thumbnail","fr":"Miniature","de":"Vorschaubild","it":"Anteprima","pt":"Miniatura","nl":"Miniatuur"},"Cámara":{"en":"Camera","fr":"Caméra","de":"Kamera","it":"Fotocamera","pt":"Câmara","nl":"Camera"},"Potencia eléctrica":{"en":"Electric power","fr":"Puissance électrique","de":"Elektrische Leistung","it":"Potenza elettrica","pt":"Potência elétrica","nl":"Elektrisch vermogen"},"Precio de electricidad":{"en":"Electricity price","fr":"Prix de l'électricité","de":"Strompreis","it":"Prezzo elettricità","pt":"Preço da eletricidade","nl":"Elektriciteitsprijs"},"detectada":{"en":"detected","fr":"détectée","de":"erkannt","it":"rilevata","pt":"detetada","nl":"gedetecteerd"},"no detectada":{"en":"not detected","fr":"non détectée","de":"nicht erkannt","it":"non rilevata","pt":"não detetada","nl":"niet gedetecteerd"},"Los campos opcionales pueden dejarse vacíos. La configuración avanzada siempre estará disponible.":{"en":"Optional fields can be left empty. Advanced configuration remains available.","fr":"Les champs facultatifs peuvent rester vides. La configuration avancée restera disponible.","de":"Optionale Felder können leer bleiben. Die erweiterte Konfiguration bleibt verfügbar.","it":"I campi opzionali possono restare vuoti. La configurazione avanzata resterà disponibile.","pt":"Os campos opcionais podem ficar vazios. A configuração avançada estará sempre disponível.","nl":"Optionele velden mogen leeg blijven. Geavanceerde configuratie blijft beschikbaar."},"Selecciona el estado de la impresora y el estado de impresión para continuar.":{"en":"Select the printer status and print status to continue.","fr":"Sélectionnez l'état de l'imprimante et l'état d'impression pour continuer.","de":"Wähle Druckerstatus und Druckstatus, um fortzufahren.","it":"Seleziona lo stato della stampante e lo stato di stampa per continuare.","pt":"Selecione o estado da impressora e o estado de impressão para continuar.","nl":"Selecteer de printerstatus en printstatus om door te gaan."},"Arrastra los seis puntos para cambiar el orden de los bloques completos. También puedes usar Alt + ↑/↓ o los botones de flecha. El orden se guarda en esta tarjeta.":{"en":"Drag the six-dot handle to reorder complete blocks. Alt + ↑/↓ and arrow buttons also work. Order is saved in this card.","fr":"Glissez la poignée à six points pour réordonner les blocs complets. Alt + ↑/↓ et les boutons flèches fonctionnent aussi. L'ordre est enregistré dans cette carte.","de":"Ziehe am Sechs-Punkte-Griff, um ganze Blöcke zu sortieren. Alt + ↑/↓ und die Pfeiltasten funktionieren auch. Die Reihenfolge wird in dieser Karte gespeichert.","it":"Trascina la maniglia a sei punti per riordinare i blocchi completi. Funzionano anche Alt + ↑/↓ e i pulsanti freccia. L'ordine viene salvato in questa scheda.","pt":"Arraste o manípulo de seis pontos para reordenar blocos completos. Alt + ↑/↓ e os botões de seta também funcionam. A ordem fica guardada neste cartão.","nl":"Sleep aan de greep met zes stippen om hele blokken te ordenen. Alt + ↑/↓ en de pijlknoppen werken ook. De volgorde wordt in deze kaart opgeslagen."},"Opciones detectadas":{"en":"Detected options","fr":"Options détectées","de":"Erkannte Optionen","it":"Opzioni rilevate","pt":"Opções detetadas","nl":"Gedetecteerde opties"},"Usar esta opción":{"en":"Use this option","fr":"Utiliser cette option","de":"Diese Option verwenden","it":"Usa questa opzione","pt":"Usar esta opção","nl":"Deze optie gebruiken"},"Altura de la pantalla táctil (%)":{"en":"Touch screen height (%)","fr":"Hauteur de l'écran tactile (%)","de":"Höhe des Touchscreens (%)","it":"Altezza dello schermo touch (%)","pt":"Altura do ecrã tátil (%)","nl":"Hoogte aanraakscherm (%)"},"Elige la cámara de pantalla o la pantalla táctil Ingress detectada.":{"en":"Choose the screen camera or the detected Ingress touch screen.","fr":"Choisissez la caméra d'écran ou l'écran tactile Ingress détecté.","de":"Wähle die Bildschirmkamera oder den erkannten Ingress-Touchscreen.","it":"Scegli la fotocamera dello schermo o lo schermo touch Ingress rilevato.","pt":"Escolhe a câmara do ecrã ou o ecrã tátil Ingress detetado.","nl":"Kies de schermcamera of het gedetecteerde Ingress-aanraakscherm."}};
const SNAPMAKER_V033_I18N={"Velocidad": {"en": "Speed", "fr": "Vitesse", "de": "Geschwindigkeit", "it": "Velocità", "pt": "Velocidade", "nl": "Snelheid"}, "Mostrar controles de velocidad": {"en": "Show speed controls", "fr": "Afficher les commandes de vitesse", "de": "Geschwindigkeitssteuerung anzeigen", "it": "Mostra controlli velocità", "pt": "Mostrar controlos de velocidade", "nl": "Snelheidsbediening tonen"}, "Factor de velocidad (opcional)": {"en": "Speed factor (optional)", "fr": "Facteur de vitesse (facultatif)", "de": "Geschwindigkeitsfaktor (optional)", "it": "Fattore di velocità (opzionale)", "pt": "Fator de velocidade (opcional)", "nl": "Snelheidsfactor (optioneel)"}, "Confirmar": {"en": "Confirm", "fr": "Confirmer", "de": "Bestätigen", "it": "Conferma", "pt": "Confirmar", "nl": "Bevestigen"}, "Toca otra vez para confirmar": {"en": "Tap again to confirm", "fr": "Touchez à nouveau pour confirmer", "de": "Zum Bestätigen erneut tippen", "it": "Tocca di nuovo per confermare", "pt": "Toque outra vez para confirmar", "nl": "Tik nogmaals om te bevestigen"}, "No se pudo cambiar la velocidad. Revisa la conexión de la impresora.": {"en": "Could not change the speed. Check the printer connection.", "fr": "Impossible de changer la vitesse. Vérifiez la connexion de l'imprimante.", "de": "Geschwindigkeit konnte nicht geändert werden. Prüfe die Druckerverbindung.", "it": "Impossibile cambiare la velocità. Controlla la connessione della stampante.", "pt": "Não foi possível alterar a velocidade. Verifique a ligação da impressora.", "nl": "Snelheid kon niet worden gewijzigd. Controleer de printerverbinding."}, "Descargar filamento": {"en": "Unload filament", "fr": "Décharger le filament", "de": "Filament entladen", "it": "Scarica filamento", "pt": "Descarregar filamento", "nl": "Filament ontladen"}, "Descargar": {"en": "Unload", "fr": "Décharger", "de": "Entladen", "it": "Scarica", "pt": "Descarregar", "nl": "Ontladen"}, "¿Descargar el filamento de la bobina ": {"en": "Unload the filament from spool ", "fr": "Décharger le filament de la bobine ", "de": "Filament von Spule ", "it": "Scaricare il filamento dalla bobina ", "pt": "Descarregar o filamento da bobina ", "nl": "Filament van spoel "}, "? La impresora calentará el cabezal y retirará el filamento.": {"en": "? The printer will heat the toolhead and retract the filament.", "fr": " ? L'imprimante chauffera la tête et rétractera le filament.", "de": " entladen? Der Drucker heizt den Druckkopf auf und zieht das Filament zurück.", "it": "? La stampante riscalderà la testina e ritirerà il filamento.", "pt": "? A impressora aquecerá a cabeça e retrairá o filamento.", "nl": " ontladen? De printer warmt de printkop op en trekt het filament terug."}, "No se pudo descargar el filamento. Revisa la conexión de la impresora.": {"en": "Could not unload the filament. Check the printer connection.", "fr": "Impossible de décharger le filament. Vérifiez la connexion de l'imprimante.", "de": "Filament konnte nicht entladen werden. Druckerverbindung prüfen.", "it": "Impossibile scaricare il filamento. Controlla la connessione della stampante.", "pt": "Não foi possível descarregar o filamento. Verifique a ligação da impressora.", "nl": "Filament ontladen mislukt. Controleer de printerverbinding."}, "Mostrar detección de bandeja": {"en": "Show bed detection", "fr": "Afficher la détection du plateau", "de": "Druckbett-Erkennung anzeigen", "it": "Mostra rilevamento piano", "pt": "Mostrar deteção da mesa", "nl": "Beddetectie tonen"}, "Entidad de detección de bandeja (opcional)": {"en": "Bed detection entity (optional)", "fr": "Entité de détection du plateau (facultatif)", "de": "Entität für Druckbett-Erkennung (optional)", "it": "Entità rilevamento piano (facoltativa)", "pt": "Entidade de deteção da mesa (opcional)", "nl": "Entiteit voor beddetectie (optioneel)"}, "Bandeja": {"en": "Bed", "fr": "Plateau", "de": "Druckbett", "it": "Piano", "pt": "Mesa", "nl": "Bed"}, "Objeto en la bandeja": {"en": "Object on the bed", "fr": "Objet sur le plateau", "de": "Objekt auf dem Druckbett", "it": "Oggetto sul piano", "pt": "Objeto na mesa", "nl": "Object op het bed"}, "Bandeja vacía": {"en": "Bed empty", "fr": "Plateau vide", "de": "Druckbett leer", "it": "Piano vuoto", "pt": "Mesa vazia", "nl": "Bed leeg"}, "Sin resultado de detección": {"en": "No detection result", "fr": "Aucun résultat de détection", "de": "Kein Erkennungsergebnis", "it": "Nessun risultato di rilevamento", "pt": "Sem resultado de deteção", "nl": "Geen detectieresultaat"}, "La detección clean_bed de la impresora actúa al iniciar la impresión; Home Assistant no expone su resultado.": {"en": "The printer clean_bed detection runs when a print starts; Home Assistant does not expose its result.", "fr": "La détection clean_bed de l'imprimante agit au début de l'impression ; Home Assistant n'expose pas son résultat.", "de": "Die clean_bed-Erkennung des Druckers läuft beim Druckstart; Home Assistant stellt ihr Ergebnis nicht bereit.", "it": "Il rilevamento clean_bed della stampante agisce all'avvio della stampa; Home Assistant non ne espone il risultato.", "pt": "A deteção clean_bed da impressora atua no início da impressão; o Home Assistant não expõe o resultado.", "nl": "De clean_bed-detectie van de printer werkt bij de start van een print; Home Assistant stelt het resultaat niet beschikbaar.", "Sin dato de sensor": {"en": "No sensor data", "fr": "Aucune donnée de capteur", "de": "Keine Sensordaten", "it": "Nessun dato sensore", "pt": "Sem dados do sensor", "nl": "Geen sensorgegevens"}, "Filamento en cabezal T": {"en": "Filament in toolhead T", "fr": "Filament dans la tête T", "de": "Filament im Druckkopf T", "it": "Filamento nella testina T", "pt": "Filamento na cabeça T", "nl": "Filament in printkop T"}}, "Cargar": {"en": "Load", "fr": "Charger", "de": "Laden", "it": "Carica", "pt": "Carregar", "nl": "Laden"}, "Cargar filamento": {"en": "Load filament", "fr": "Charger le filament", "de": "Filament laden", "it": "Carica filamento", "pt": "Carregar filamento", "nl": "Filament laden"}, "¿Cargar el filamento de la bobina ": {"en": "Load the filament from spool ", "fr": "Charger le filament de la bobine ", "de": "Filament von Spule laden: ", "it": "Caricare il filamento della bobina ", "pt": "Carregar o filamento da bobina ", "nl": "Filament van spoel laden: "}, "? La impresora calentará el cabezal y cargará el filamento.": {"en": "? The printer will heat the toolhead and load the filament.", "fr": " ? L'imprimante chauffera la tête et chargera le filament.", "de": "? Der Drucker heizt den Kopf auf und lädt das Filament.", "it": "? La stampante riscalderà la testina e caricherà il filamento.", "pt": "? A impressora aquecerá a cabeça e carregará o filamento.", "nl": "? De printer verwarmt de kop en laadt het filament."}, "No se pudo cargar el filamento. Revisa la conexión de la impresora.": {"en": "Could not load the filament. Check the printer connection.", "fr": "Impossible de charger le filament. Vérifiez la connexion de l'imprimante.", "de": "Filament konnte nicht geladen werden. Prüfe die Druckerverbindung.", "it": "Impossibile caricare il filamento. Controlla la connessione della stampante.", "pt": "Não foi possível carregar o filamento. Verifique a ligação da impressora.", "nl": "Filament laden mislukt. Controleer de printerverbinding."}, "Acciones de bobina al tocarla (cargar/descargar)": {"en": "Spool actions on tap (load/unload)", "fr": "Actions de bobine au toucher (charger/décharger)", "de": "Spulenaktionen beim Antippen (Laden/Entladen)", "it": "Azioni bobina al tocco (carica/scarica)", "pt": "Ações da bobina ao tocar (carregar/descarregar)", "nl": "Spoelacties bij aanraken (laden/ontladen)"}, "Cargado y listo": {"en": "Loaded and ready", "fr": "Chargé et prêt", "de": "Geladen und bereit", "it": "Caricato e pronto", "pt": "Carregado e pronto", "nl": "Geladen en klaar"}, "Filamento colocado, no cargado": {"en": "Filament fitted, not loaded", "fr": "Filament en place, non chargé", "de": "Filament eingelegt, nicht geladen", "it": "Filamento inserito, non caricato", "pt": "Filamento colocado, não carregado", "nl": "Filament geplaatst, niet geladen"}, "Hueco vacío": {"en": "Empty slot", "fr": "Emplacement vide", "de": "Leerer Platz", "it": "Alloggiamento vuoto", "pt": "Ranhura vazia", "nl": "Lege sleuf"}, "Opciones de la bobina": {"en": "Spool options", "fr": "Options de la bobine", "de": "Spulenoptionen", "it": "Opzioni bobina", "pt": "Opções da bobina", "nl": "Spoelopties"}, "Bobina ": {"en": "Spool ", "fr": "Bobine ", "de": "Spule ", "it": "Bobina ", "pt": "Bobina ", "nl": "Spoel "},"Comprobar bandeja": {"en": "Check bed", "fr": "Vérifier le plateau", "de": "Druckbett prüfen", "it": "Controlla piano", "pt": "Verificar mesa", "nl": "Bed controleren"},"Comprobando…": {"en": "Checking…", "fr": "Vérification…", "de": "Prüfe…", "it": "Controllo…", "pt": "A verificar…", "nl": "Controleren…"},"Script de comprobación de bandeja (opcional)": {"en": "Bed check script (optional)", "fr": "Script de vérification du plateau (facultatif)", "de": "Skript zur Druckbettprüfung (optional)", "it": "Script controllo piano (facoltativo)", "pt": "Script de verificação da mesa (opcional)", "nl": "Bedcontrole-script (optioneel)"},"No se pudo comprobar la bandeja. Revisa el script de comprobación.": {"en": "Could not check the bed. Check the bed-check script.", "fr": "Impossible de vérifier le plateau. Vérifiez le script de vérification.", "de": "Druckbett konnte nicht geprüft werden. Prüfe das Prüfskript.", "it": "Impossibile controllare il piano. Controlla lo script di controllo.", "pt": "Não foi possível verificar a mesa. Verifique o script de verificação.", "nl": "Bed kon niet worden gecontroleerd. Controleer het controlescript."},"Placa en uso": {"en": "Plate in use", "fr": "Plateau occupé", "de": "Druckplatte in Benutzung", "it": "Piano in uso", "pt": "Mesa em uso", "nl": "Bed in gebruik"},"Placa libre": {"en": "Plate free", "fr": "Plateau libre", "de": "Druckplatte frei", "it": "Piano libero", "pt": "Mesa livre", "nl": "Bed vrij"},"Luz al 100% al encender la impresora": {"en": "Light at 100% when the printer turns on", "fr": "Lumière à 100 % à l'allumage de l'imprimante", "de": "Licht auf 100 % beim Einschalten des Druckers", "it": "Luce al 100% all'accensione della stampante", "pt": "Luz a 100% ao ligar a impressora", "nl": "Licht op 100% bij het inschakelen van de printer"},"Halo de luz en la imagen de la impresora": {"en": "Light halo on the printer image", "fr": "Halo lumineux sur l'image de l'imprimante", "de": "Lichthalo auf dem Druckerbild", "it": "Alone luminoso sull'immagine della stampante", "pt": "Halo de luz na imagem da impressora", "nl": "Lichthalo op de printerafbeelding"},"Ver entidad de temperatura de cama": {"en": "View bed temperature entity", "fr": "Voir l'entité de température du plateau", "de": "Betttemperatur-Entität anzeigen", "it": "Mostra entità temperatura piano", "pt": "Ver entidade de temperatura da mesa", "nl": "Bedtemperatuur-entiteit bekijken"},"Ver entidad de temperatura del cabezal": {"en": "View toolhead temperature entity", "fr": "Voir l'entité de température de la tête", "de": "Kopftemperatur-Entität anzeigen", "it": "Mostra entità temperatura testina", "pt": "Ver entidade de temperatura da cabeça", "nl": "Koptemperatuur-entiteit bekijken"},"Pantalla de la impresora como cámara. La pantalla táctil Ingress está aparcada; actívala en Mostrar pantalla táctil Ingress (aparcada).": {"en": "Printer screen as camera. The Ingress touch screen is parked; enable it under Show Ingress touch screen (parked).", "fr": "Écran de l'imprimante en caméra. L'écran tactile Ingress est en pause ; activez-le dans Afficher l'écran tactile Ingress (en pause).", "de": "Druckerbildschirm als Kamera. Der Ingress-Touchscreen ist pausiert; aktiviere ihn unter Ingress-Touchscreen anzeigen (pausiert).", "it": "Schermo stampante come telecamera. Lo schermo tattile Ingress è in pausa; attivalo in Mostra schermo tattile Ingress (in pausa).", "pt": "Ecrã da impressora como câmara. O ecrã tátil Ingress está em pausa; ative-o em Mostrar ecrã tátil Ingress (em pausa).", "nl": "Printerscherm als camera. Het Ingress-aanraakscherm is geparkeerd; schakel het in bij Ingress-aanraakscherm tonen (geparkeerd)."},"Mostrar pantalla táctil Ingress (aparcada)": {"en": "Show Ingress touch screen (parked)", "fr": "Afficher l'écran tactile Ingress (en pause)", "de": "Ingress-Touchscreen anzeigen (pausiert)", "it": "Mostra schermo tattile Ingress (in pausa)", "pt": "Mostrar ecrã tátil Ingress (em pausa)", "nl": "Ingress-aanraakscherm tonen (geparkeerd)"},"Cámara extra superior de inspección de placa (opcional)": {"en": "Extra top bed-inspection camera (optional)", "fr": "Caméra supérieure supplémentaire d'inspection du plateau (facultatif)", "de": "Zusätzliche obere Kamera zur Druckbettprüfung (optional)", "it": "Telecamera superiore extra per ispezione piano (facoltativa)", "pt": "Câmara superior extra de inspeção da mesa (opcional)", "nl": "Extra bovenste camera voor bedinspectie (optioneel)"},"Descargando…":{"en":"Unloading…","fr":"Déchargement…","de":"Entladen…","it":"Scaricamento…","pt":"A descarregar…","nl":"Ontladen…"},"Cargando…":{"en":"Loading…","fr":"Chargement…","de":"Laden…","it":"Caricamento…","pt":"A carregar…","nl":"Laden…"}};

// v0.3.3-beta.22: advanced Spoolman spool properties. Keyed
// strings so every label exists in all seven languages; only
// fields really present in Home Assistant are rendered.
const SNAPMAKER_SPOOL_I18N={
 properties:{es:"Propiedades de la bobina",en:"Spool properties",fr:"Propriétés de la bobine",de:"Spuleneigenschaften",it:"Proprietà della bobina",pt:"Propriedades da bobina",nl:"Spoeleigenschappen"},
 spool:{es:"Bobina",en:"Spool",fr:"Bobine",de:"Spule",it:"Bobina",pt:"Bobina",nl:"Spoel"},
 openEntity:{es:"Abrir entidad en Home Assistant",en:"Open entity in Home Assistant",fr:"Ouvrir l’entité dans Home Assistant",de:"Entität in Home Assistant öffnen",it:"Apri entità in Home Assistant",pt:"Abrir entidade no Home Assistant",nl:"Entiteit openen in Home Assistant"},
 close:{es:"Cerrar",en:"Close",fr:"Fermer",de:"Schließen",it:"Chiudi",pt:"Fechar",nl:"Sluiten"},
 filament:{es:"Filamento",en:"Filament",fr:"Filament",de:"Filament",it:"Filamento",pt:"Filamento",nl:"Filament"},
 vendor:{es:"Marca",en:"Brand",fr:"Marque",de:"Marke",it:"Marca",pt:"Marca",nl:"Merk"},
 material:{es:"Material",en:"Material",fr:"Matériau",de:"Material",it:"Materiale",pt:"Material",nl:"Materiaal"},
 subtype:{es:"Subtipo",en:"Subtype",fr:"Sous-type",de:"Untertyp",it:"Sottotipo",pt:"Subtipo",nl:"Subtype"},
 color:{es:"Color",en:"Colour",fr:"Couleur",de:"Farbe",it:"Colore",pt:"Cor",nl:"Kleur"},
 remaining:{es:"Restante",en:"Remaining",fr:"Restant",de:"Verbleibend",it:"Rimanente",pt:"Restante",nl:"Resterend"},
 initial:{es:"Inicial",en:"Initial",fr:"Initial",de:"Anfänglich",it:"Iniziale",pt:"Inicial",nl:"Initieel"},
 used:{es:"Usado",en:"Used",fr:"Utilisé",de:"Verbraucht",it:"Usato",pt:"Usado",nl:"Gebruikt"},
 remainingLength:{es:"Longitud restante",en:"Remaining length",fr:"Longueur restante",de:"Restlänge",it:"Lunghezza rimanente",pt:"Comprimento restante",nl:"Resterende lengte"},
 usedLength:{es:"Longitud usada",en:"Used length",fr:"Longueur utilisée",de:"Verbrauchte Länge",it:"Lunghezza usata",pt:"Comprimento usado",nl:"Gebruikte lengte"},
 diameter:{es:"Diámetro",en:"Diameter",fr:"Diamètre",de:"Durchmesser",it:"Diametro",pt:"Diâmetro",nl:"Diameter"},
 density:{es:"Densidad",en:"Density",fr:"Densité",de:"Dichte",it:"Densità",pt:"Densidade",nl:"Dichtheid"},
 extruderTemp:{es:"Temperatura de extrusor recomendada",en:"Recommended extruder temperature",fr:"Température d’extrudeur recommandée",de:"Empfohlene Extrudertemperatur",it:"Temperatura estrusore consigliata",pt:"Temperatura do extrusor recomendada",nl:"Aanbevolen extrudertemperatuur"},
 bedTemp:{es:"Temperatura de cama recomendada",en:"Recommended bed temperature",fr:"Température de plateau recommandée",de:"Empfohlene Betttemperatur",it:"Temperatura piano consigliata",pt:"Temperatura da mesa recomendada",nl:"Aanbevolen bedtemperatuur"},
 price:{es:"Precio del filamento",en:"Filament price",fr:"Prix du filament",de:"Filamentpreis",it:"Prezzo del filamento",pt:"Preço do filamento",nl:"Filamentprijs"},
 emptySpoolWeight:{es:"Peso de la bobina vacía",en:"Empty spool weight",fr:"Poids de la bobine vide",de:"Leerspulengewicht",it:"Peso bobina vuota",pt:"Peso da bobina vazia",nl:"Gewicht lege spoel"},
 location:{es:"Ubicación",en:"Location",fr:"Emplacement",de:"Standort",it:"Posizione",pt:"Localização",nl:"Locatie"},
 lot:{es:"Lote",en:"Lot",fr:"Lot",de:"Charge",it:"Lotto",pt:"Lote",nl:"Partij"},
 comment:{es:"Comentario",en:"Comment",fr:"Commentaire",de:"Kommentar",it:"Commento",pt:"Comentário",nl:"Opmerking"},
 registered:{es:"Registrada",en:"Registered",fr:"Enregistrée",de:"Registriert",it:"Registrata",pt:"Registada",nl:"Geregistreerd"},
 firstUsed:{es:"Primer uso",en:"First used",fr:"Première utilisation",de:"Erste Verwendung",it:"Primo uso",pt:"Primeira utilização",nl:"Eerst gebruikt"},
 lastUsed:{es:"Último uso",en:"Last used",fr:"Dernière utilisation",de:"Zuletzt verwendet",it:"Ultimo uso",pt:"Última utilização",nl:"Laatst gebruikt"},
 archived:{es:"Archivada",en:"Archived",fr:"Archivée",de:"Archiviert",it:"Archiviata",pt:"Arquivada",nl:"Gearchiveerd"},
 yes:{es:"Sí",en:"Yes",fr:"Oui",de:"Ja",it:"Sì",pt:"Sim",nl:"Ja"},
 identification:{es:"Identificación",en:"Identification",fr:"Identification",de:"Identifizierung",it:"Identificazione",pt:"Identificação",nl:"Identificatie"},
 byUid:{es:"UID de etiqueta exacto",en:"Exact tag UID",fr:"UID d’étiquette exact",de:"Exakte Tag-UID",it:"UID etichetta esatto",pt:"UID exato da etiqueta",nl:"Exacte tag-UID"},
 byConfiguredId:{es:"ID de Spoolman configurado",en:"Configured Spoolman ID",fr:"ID Spoolman configuré",de:"Konfigurierte Spoolman-ID",it:"ID Spoolman configurato",pt:"ID Spoolman configurado",nl:"Geconfigureerde Spoolman-ID"},
 byWeightEntity:{es:"Entidad de peso Spoolman configurada",en:"Configured Spoolman weight entity",fr:"Entité de poids Spoolman configurée",de:"Konfigurierte Spoolman-Gewichtsentität",it:"Entità peso Spoolman configurata",pt:"Entidade de peso Spoolman configurada",nl:"Geconfigureerde Spoolman-gewichtsentiteit"},
 byExactWeight:{es:"Peso y material exactos y únicos",en:"Unique exact weight and material",fr:"Poids et matériau exacts et uniques",de:"Eindeutiges exaktes Gewicht und Material",it:"Peso e materiale esatti e unici",pt:"Peso e material exatos e únicos",nl:"Uniek exact gewicht en materiaal"},
 tagEntity:{es:"Etiqueta de la bobina (opcional, para UID Spoolman)",en:"Spool tag (optional, for Spoolman UID)",fr:"Étiquette de bobine (facultatif, pour UID Spoolman)",de:"Spulen-Tag (optional, für Spoolman-UID)",it:"Etichetta bobina (facoltativo, per UID Spoolman)",pt:"Etiqueta da bobina (opcional, para UID Spoolman)",nl:"Spoeltag (optioneel, voor Spoolman-UID)"},
 printer:{es:"Impresora",en:"Printer",fr:"Imprimante",de:"Drucker",it:"Stampante",pt:"Impressora",nl:"Printer"},
 dryingTemp:{es:"Temperatura de secado",en:"Drying temperature",fr:"Température de séchage",de:"Trocknungstemperatur",it:"Temperatura di essiccazione",pt:"Temperatura de secagem",nl:"Droogtemperatuur"},
 officialSpool:{es:"Bobina oficial",en:"Official spool",fr:"Bobine officielle",de:"Offizielle Spule",it:"Bobina ufficiale",pt:"Bobina oficial",nl:"Officiële spoel"},
 spoolmanHelp:{es:"La bobina se identifica primero por el UID exacto de su etiqueta contra Spoolman. El ID configurado solo es respaldo cuando no hay UID; si no utilizas Spoolman, déjalo vacío; la tarjeta usará material, marca y color de Lava sin inventar gramos.",en:"The spool is identified first by its exact tag UID against Spoolman. The configured ID is only a fallback when there is no UID; leave it empty if you do not use Spoolman; the card will use Lava material, brand and colour without inventing grams.",fr:"La bobine est identifiée d’abord par l’UID exact de son étiquette dans Spoolman. L’ID configuré ne sert que sans UID ; laissez vide sans Spoolman ; la carte utilisera matériau, marque et couleur Lava sans inventer de grammes.",de:"Die Spule wird zuerst über ihre exakte Tag-UID in Spoolman identifiziert. Die konfigurierte ID ist nur Ersatz ohne UID; ohne Spoolman leer lassen; die Karte nutzt Lava-Material, Marke und Farbe ohne erfundene Gramm.",it:"La bobina viene identificata prima con l’UID esatto dell’etichetta in Spoolman. L’ID configurato è solo riserva senza UID; lascia vuoto senza Spoolman; la scheda userà materiale, marca e colore Lava senza inventare grammi.",pt:"A bobina é identificada primeiro pelo UID exato da etiqueta no Spoolman. O ID configurado é apenas reserva sem UID; deixe vazio sem Spoolman; o cartão usará material, marca e cor Lava sem inventar gramas.",nl:"De spoel wordt eerst geïdentificeerd via de exacte tag-UID in Spoolman. Het geconfigureerde ID is alleen reserve zonder UID; laat leeg zonder Spoolman; de kaart gebruikt Lava-materiaal, merk en kleur zonder grammen te verzinnen."}
};
function snapmakerSpoolText(key,lang){const e=SNAPMAKER_SPOOL_I18N[key]||{};return e[lang]||e.en||e.es||key;}

// v0.3.4-beta.6: controllable printer screen via hass_ingress.
// Snapshot + touch are separate small operations (learned from
// Ironoxx's mechanism, implemented here from scratch); no iframe
// and no printer web page is embedded.
const SNAPMAKER_SCREEN_I18N={
 camera:{es:"Cámara (imagen)",en:"Camera (image)",fr:"Caméra (image)",de:"Kamera (Bild)",it:"Fotocamera (immagine)",pt:"Câmara (imagem)",nl:"Camera (afbeelding)"},
 control:{es:"Pantalla controlable",en:"Controllable screen",fr:"Écran contrôlable",de:"Steuerbarer Bildschirm",it:"Schermo controllabile",pt:"Ecrã controlável",nl:"Bestuurbaar scherm"},
 toggle:{es:"Mostrar pantalla controlable (experimental)",en:"Show controllable screen (experimental)",fr:"Afficher l’écran contrôlable (expérimental)",de:"Steuerbaren Bildschirm anzeigen (experimentell)",it:"Mostra schermo controllabile (sperimentale)",pt:"Mostrar ecrã controlável (experimental)",nl:"Bestuurbaar scherm tonen (experimenteel)"},
 arm:{es:"Controlar pantalla",en:"Control screen",fr:"Contrôler l’écran",de:"Bildschirm steuern",it:"Controlla schermo",pt:"Controlar ecrã",nl:"Scherm bedienen"},
 locked:{es:"Control bloqueado",en:"Control locked",fr:"Contrôle verrouillé",de:"Steuerung gesperrt",it:"Controllo bloccato",pt:"Controlo bloqueado",nl:"Bediening vergrendeld"},
 active:{es:"Control activo",en:"Control active",fr:"Contrôle actif",de:"Steuerung aktiv",it:"Controllo attivo",pt:"Controlo ativo",nl:"Bediening actief"},
 adminOnly:{es:"Solo un administrador puede controlar la pantalla.",en:"Only an administrator can control the screen.",fr:"Seul un administrateur peut contrôler l’écran.",de:"Nur ein Administrator kann den Bildschirm steuern.",it:"Solo un amministratore può controllare lo schermo.",pt:"Só um administrador pode controlar o ecrã.",nl:"Alleen een beheerder kan het scherm bedienen."},
 error:{es:"No se pudo cargar la pantalla controlable. Revisa el panel Ingress, que el firmware paxx12 tenga Remote Screen activado y vuelve a intentarlo.",en:"The controllable screen could not load. Check the Ingress panel, that paxx12 firmware has Remote Screen enabled, and try again.",fr:"Impossible de charger l’écran contrôlable. Vérifie le panneau Ingress, que le firmware paxx12 a Remote Screen activé, puis réessaie.",de:"Der steuerbare Bildschirm konnte nicht geladen werden. Prüfe das Ingress-Panel, ob Remote Screen in der paxx12-Firmware aktiviert ist, und versuche es erneut.",it:"Impossibile caricare lo schermo controllabile. Controlla il pannello Ingress, che il firmware paxx12 abbia Remote Screen attivo, e riprova.",pt:"Não foi possível carregar o ecrã controlável. Verifica o painel Ingress, se o firmware paxx12 tem Remote Screen ativado, e tenta novamente.",nl:"Het bestuurbaar scherm kon niet laden. Controleer het Ingress-paneel, of Remote Screen in de paxx12-firmware aanstaat, en probeer opnieuw."},
 errorIntegration:{es:"No se pudo cargar la pantalla controlable. Revisa la conexión con Moonraker, que el firmware paxx12 tenga Remote Screen activado y vuelve a intentarlo.",en:"The controllable screen could not load. Check the Moonraker connection, that paxx12 firmware has Remote Screen enabled, and try again.",fr:"Impossible de charger l’écran contrôlable. Vérifie la connexion à Moonraker, que le firmware paxx12 a Remote Screen activé, puis réessaie.",de:"Der steuerbare Bildschirm konnte nicht geladen werden. Prüfe die Moonraker-Verbindung, ob Remote Screen in der paxx12-Firmware aktiviert ist, und versuche es erneut.",it:"Impossibile caricare lo schermo controllabile. Controlla la connessione a Moonraker, che il firmware paxx12 abbia Remote Screen attivo, e riprova.",pt:"Não foi possível carregar o ecrã controlável. Verifica a ligação ao Moonraker, se o firmware paxx12 tem Remote Screen ativado, e tenta novamente.",nl:"Het bestuurbaar scherm kon niet laden. Controleer de Moonraker-verbinding, of Remote Screen in de paxx12-firmware aanstaat, en probeer opnieuw."},
 touchError:{es:"No se pudo enviar el toque a la pantalla.",en:"The touch could not be sent to the screen.",fr:"Impossible d’envoyer le toucher à l’écran.",de:"Die Berührung konnte nicht an den Bildschirm gesendet werden.",it:"Impossibile inviare il tocco allo schermo.",pt:"Não foi possível enviar o toque para o ecrã.",nl:"De aanraking kon niet naar het scherm worden gestuurd."},
 fallback:{es:"Usar cámara GUI",en:"Use GUI camera",fr:"Utiliser la caméra GUI",de:"GUI-Kamera verwenden",it:"Usa fotocamera GUI",pt:"Usar câmara GUI",nl:"GUI-camera gebruiken"},
 off:{es:"La pantalla controlable no está disponible con la impresora apagada",en:"The controllable screen is not available while the printer is powered off",fr:"L’écran contrôlable n’est pas disponible imprimante éteinte",de:"Der steuerbare Bildschirm ist bei ausgeschaltetem Drucker nicht verfügbar",it:"Lo schermo controllabile non è disponibile a stampante spenta",pt:"O ecrã controlável não está disponível com a impressora desligada",nl:"Het bestuurbaar scherm is niet beschikbaar als de printer uit staat"},
 help:{es:"Elige la cámara GUI o la pantalla controlable detectada. Requiere firmware paxx12 con Remote Screen y un panel hass_ingress con require_admin: true; sin eso, ocultar el botón no es seguridad.",en:"Choose the GUI camera or the detected controllable screen. Requires paxx12 firmware with Remote Screen and a hass_ingress panel with require_admin: true; without that, hiding the button is not security.",fr:"Choisis la caméra GUI ou l’écran contrôlable détecté. Nécessite le firmware paxx12 avec Remote Screen et un panneau hass_ingress avec require_admin: true ; sans cela, masquer le bouton n’est pas une sécurité.",de:"Wähle die GUI-Kamera oder den erkannten steuerbaren Bildschirm. Erfordert paxx12-Firmware mit Remote Screen und ein hass_ingress-Panel mit require_admin: true; ohne das ist ein versteckter Button keine Sicherheit.",it:"Scegli la fotocamera GUI o lo schermo controllabile rilevato. Richiede firmware paxx12 con Remote Screen e un pannello hass_ingress con require_admin: true; senza, nascondere il pulsante non è sicurezza.",pt:"Escolhe a câmara GUI ou o ecrã controlável detetado. Requer firmware paxx12 com Remote Screen e um painel hass_ingress com require_admin: true; sem isso, esconder o botão não é segurança.",nl:"Kies de GUI-camera of het gedetecteerde bestuurbaar scherm. Vereist paxx12-firmware met Remote Screen en een hass_ingress-paneel met require_admin: true; zonder dat is een verborgen knop geen beveiliging."},
 parkedHelp:{es:"Pantalla de la impresora como cámara. La pantalla controlable es experimental y está desactivada; actívala en Mostrar pantalla controlable (experimental).",en:"Printer screen as camera. The controllable screen is experimental and off; enable it under Show controllable screen (experimental).",fr:"Écran de l’imprimante en caméra. L’écran contrôlable est expérimental et désactivé ; active-le dans Afficher l’écran contrôlable (expérimental).",de:"Druckerbildschirm als Kamera. Der steuerbare Bildschirm ist experimentell und aus; aktiviere ihn unter Steuerbaren Bildschirm anzeigen (experimentell).",it:"Schermo stampante come fotocamera. Lo schermo controllabile è sperimentale e disattivato; attivalo in Mostra schermo controllabile (sperimentale).",pt:"Ecrã da impressora como câmara. O ecrã controlável é experimental e está desligado; ativa-o em Mostrar ecrã controlável (experimental).",nl:"Printerscherm als camera. Het bestuurbaar scherm is experimenteel en uit; zet het aan bij Bestuurbaar scherm tonen (experimenteel)."},
 path:{es:"Pantalla controlable (ruta Ingress, opcional)",en:"Controllable screen (Ingress path, optional)",fr:"Écran contrôlable (chemin Ingress, facultatif)",de:"Steuerbarer Bildschirm (Ingress-Pfad, optional)",it:"Schermo controllabile (percorso Ingress, facoltativo)",pt:"Ecrã controlável (caminho Ingress, opcional)",nl:"Bestuurbaar scherm (Ingress-pad, optioneel)"}
,
 helpIntegration:{es:"Pantalla controlable, historial, mapa de placa y timelapses a través de la integración Snapmaker U1. Requiere firmware paxx12 con Remote Screen; solo un administrador puede controlar la pantalla, reimprimir o cancelar objetos.",en:"Controllable screen, history, build-plate map and timelapses through the Snapmaker U1 integration. Requires paxx12 firmware with Remote Screen; only an administrator can control the screen, reprint or cancel objects.",fr:"Écran contrôlable, historique, carte du plateau et timelapses via l’intégration Snapmaker U1. Nécessite le firmware paxx12 avec Remote Screen ; seul un administrateur peut contrôler l’écran, réimprimer ou annuler des objets.",de:"Steuerbarer Bildschirm, Verlauf, Druckbett-Karte und Zeitraffer über die Snapmaker-U1-Integration. Erfordert paxx12-Firmware mit Remote Screen; nur ein Administrator kann den Bildschirm steuern, erneut drucken oder Objekte abbrechen.",it:"Schermo controllabile, cronologia, mappa del piano e timelapse tramite l’integrazione Snapmaker U1. Richiede firmware paxx12 con Remote Screen; solo un amministratore può controllare lo schermo, ristampare o annullare oggetti.",pt:"Ecrã controlável, histórico, mapa da mesa e timelapses através da integração Snapmaker U1. Requer firmware paxx12 com Remote Screen; só um administrador pode controlar o ecrã, reimprimir ou cancelar objetos.",nl:"Bestuurbaar scherm, historie, bouwplaatkaart en timelapses via de Snapmaker U1-integratie. Vereist paxx12-firmware met Remote Screen; alleen een beheerder kan het scherm bedienen, opnieuw printen of objecten annuleren."},
 integrationPath:{es:"Integración Snapmaker U1 (ruta proxy, opcional)",en:"Snapmaker U1 integration (proxy path, optional)",fr:"Intégration Snapmaker U1 (chemin proxy, facultatif)",de:"Snapmaker-U1-Integration (Proxy-Pfad, optional)",it:"Integrazione Snapmaker U1 (percorso proxy, facoltativo)",pt:"Integração Snapmaker U1 (caminho proxy, opcional)",nl:"Snapmaker U1-integratie (proxypad, optioneel)"}
};
function snapmakerScreenText(key,lang){const e=SNAPMAKER_SCREEN_I18N[key]||{};return e[lang]||e.en||e.es||key;}
// v0.3.4-beta.17: timelapse download-first playback. Ivan still
// saw jumps in beta.16: hass_ingress does not sustain the
// Dragon's 17.7 Mbps. Ironoxx avoids this with its companion
// integration's signed range proxy straight to Moonraker; a
// card alone cannot register that proxy, so beta.17 downloads
// the whole MP4 through Ingress with visible progress, plays
// and downloads from the local blob, and revokes it on close.
// The future companion integration can replace this with a
// signed range proxy.
// v0.3.4-beta.16: timelapse playback smoothness. Ivan's Dragon
// MP4 is 12.7 s / 302 frames / 23.8 fps at 17.7 Mbps, and
// Moonraker serves byte ranges (206) correctly, so the jumps
// were ours: every hass update rebuilt the whole card DOM,
// recreating the <video> and throwing its buffer away, and
// preload="metadata" started playback with almost no buffer
// for a very high-bitrate file. Now renders defer while the
// popup is open (latest hass state is kept and applied on
// close), the video preloads fully and playback starts once
// enough is buffered, and the blob fallback only runs on a
// real media error.
// v0.3.4-beta.15: Timelapses block (Ivan's request, laid out
// like History: 5 by default, 5/10/20 selector, Show more).
// Moonraker's timelapse root lists each video beside its cover
// and thumbnail images; the same hass_ingress panel serves the
// list, covers and the video itself same-origin. Tapping one
// opens a centred popup player with download. No delete.
// v0.3.4-beta.14: cancel one object from the build-plate map.
// Tapping an object while printing opens a centred popup; the
// cancel button is admin-only, blocked for the current, only or
// already-excluded object, asks an irreversible confirmation
// naming the object, sends EXCLUDE_OBJECT via Moonraker over
// the same hass_ingress panel and re-reads exclude_object to
// verify. Sidebar panel and companion integration stay future
// phases decided by Ivan; History was validated by him in real.
// v0.3.4-beta.13: build-plate map (exclude_object objects,
// current/excluded, nozzle position, layer/Z) via the same
// hass_ingress panel.
// v0.3.4-beta.12: history auto-load keeps showing "loading"
// while it retries a transient Ingress session race (Ivan saw
// the error first and the list appear by itself seconds later).
// v0.3.4-beta.11: history auto-loads on expand (no refresh
// button) and the reprint detail is a centred popup.
// v0.3.4-beta.10: history pagination and reprint popup.
// v0.3.4-beta.9: print history, files and guarded reprint via
// the same hass_ingress panel as the controllable screen. This
// is Ivan's own layout, not a clone of another card: a folded
// block, Recent/Files tabs, search, compact cards and a detail
// view. No upload, delete, queue, scheduling or remapping.
const SNAPMAKER_HISTORY_I18N={
 toggle:{es:"Mostrar historial y archivos",en:"Show history and files",fr:"Afficher l’historique et les fichiers",de:"Verlauf und Dateien anzeigen",it:"Mostra cronologia e file",pt:"Mostrar histórico e ficheiros",nl:"Historie en bestanden tonen"},
 recent:{es:"Recientes",en:"Recent",fr:"Récents",de:"Zuletzt",it:"Recenti",pt:"Recentes",nl:"Recent"},
 files:{es:"Archivos",en:"Files",fr:"Fichiers",de:"Dateien",it:"File",pt:"Ficheiros",nl:"Bestanden"},
 search:{es:"Buscar por nombre",en:"Search by name",fr:"Rechercher par nom",de:"Nach Name suchen",it:"Cerca per nome",pt:"Pesquisar por nome",nl:"Zoeken op naam"},
 loading:{es:"Cargando historial…",en:"Loading history…",fr:"Chargement de l’historique…",de:"Verlauf wird geladen…",it:"Caricamento cronologia…",pt:"A carregar histórico…",nl:"Historie laden…"},
 error:{es:"No se pudo cargar el historial. Revisa el panel Ingress y vuelve a intentarlo.",en:"History could not load. Check the Ingress panel and try again.",fr:"Impossible de charger l’historique. Vérifie le panneau Ingress et réessaie.",de:"Verlauf konnte nicht geladen werden. Prüfe das Ingress-Panel und versuche es erneut.",it:"Impossibile caricare la cronologia. Controlla il pannello Ingress e riprova.",pt:"Não foi possível carregar o histórico. Verifica o painel Ingress e tenta novamente.",nl:"Historie kon niet laden. Controleer het Ingress-paneel en probeer opnieuw."},
 errorIntegration:{es:"No se pudo cargar el historial. Revisa la conexión con Moonraker y vuelve a intentarlo.",en:"History could not load. Check the Moonraker connection and try again.",fr:"Impossible de charger l’historique. Vérifie la connexion à Moonraker et réessaie.",de:"Verlauf konnte nicht geladen werden. Prüfe die Moonraker-Verbindung und versuche es erneut.",it:"Impossibile caricare la cronologia. Controlla la connessione a Moonraker e riprova.",pt:"Não foi possível carregar o histórico. Verifica a ligação ao Moonraker e tenta novamente.",nl:"Historie kon niet laden. Controleer de Moonraker-verbinding en probeer opnieuw."},
 unavailable:{es:"Historial no disponible sin panel Ingress de la impresora.",en:"History is unavailable without a printer Ingress panel.",fr:"Historique indisponible sans panneau Ingress de l’imprimante.",de:"Verlauf ohne Ingress-Panel des Druckers nicht verfügbar.",it:"Cronologia non disponibile senza pannello Ingress della stampante.",pt:"Histórico indisponível sem painel Ingress da impressora.",nl:"Historie niet beschikbaar zonder Ingress-paneel van de printer."},
 empty:{es:"Sin resultados",en:"No results",fr:"Aucun résultat",de:"Keine Ergebnisse",it:"Nessun risultato",pt:"Sem resultados",nl:"Geen resultaten"},
 completed:{es:"Completado",en:"Completed",fr:"Terminé",de:"Abgeschlossen",it:"Completato",pt:"Concluído",nl:"Voltooid"},
 cancelled:{es:"Cancelado",en:"Cancelled",fr:"Annulé",de:"Abgebrochen",it:"Annullato",pt:"Cancelado",nl:"Geannuleerd"},
 errorStatus:{es:"Error",en:"Error",fr:"Erreur",de:"Fehler",it:"Errore",pt:"Erro",nl:"Fout"},
 layers:{es:"capas",en:"layers",fr:"couches",de:"Schichten",it:"strati",pt:"camadas",nl:"lagen"},
 reprint:{es:"Imprimir de nuevo",en:"Print again",fr:"Réimprimer",de:"Erneut drucken",it:"Stampa di nuovo",pt:"Imprimir novamente",nl:"Opnieuw printen"},
 deleteHistory:{es:"Borrar del historial",en:"Delete from history",fr:"Supprimer de l’historique",de:"Aus Verlauf löschen",it:"Elimina dalla cronologia",pt:"Apagar do histórico",nl:"Uit historie verwijderen"},
 deleteConfirm:{es:"¿Borrar del historial «{name}» ({date} · {status})? Solo se borra este trabajo del historial de Moonraker; el archivo G-code se conserva.",en:"Delete “{name}” ({date} · {status}) from history? Only this Moonraker history job is deleted; the G-code file is kept.",fr:"Supprimer « {name} » ({date} · {status}) de l’historique ? Seul ce travail Moonraker est supprimé ; le fichier G-code est conservé.",de:"„{name}“ ({date} · {status}) aus dem Verlauf löschen? Nur dieser Moonraker-Verlaufseintrag wird gelöscht; die G-Code-Datei bleibt erhalten.",it:"Eliminare «{name}» ({date} · {status}) dalla cronologia? Viene eliminato solo questo lavoro Moonraker; il file G-code viene conservato.",pt:"Apagar «{name}» ({date} · {status}) do histórico? Só este trabalho do Moonraker é apagado; o ficheiro G-code é conservado.",nl:"“{name}” ({date} · {status}) uit de historie verwijderen? Alleen deze Moonraker-taak wordt verwijderd; het G-codebestand blijft behouden."},
 deleteError:{es:"No se pudo borrar del historial. Revisa la conexión con Moonraker.",en:"Could not delete from history. Check the Moonraker connection.",fr:"Impossible de supprimer de l’historique. Vérifie la connexion à Moonraker.",de:"Aus Verlauf konnte nicht gelöscht werden. Prüfe die Moonraker-Verbindung.",it:"Impossibile eliminare dalla cronologia. Controlla la connessione a Moonraker.",pt:"Não foi possível apagar do histórico. Verifica a ligação ao Moonraker.",nl:"Verwijderen uit historie mislukt. Controleer de Moonraker-verbinding."},
 deleteAdminOnly:{es:"Solo un administrador puede borrar del historial.",en:"Only an administrator can delete from history.",fr:"Seul un administrateur peut supprimer de l’historique.",de:"Nur ein Administrator kann aus dem Verlauf löschen.",it:"Solo un amministratore può eliminare dalla cronologia.",pt:"Só um administrador pode apagar do histórico.",nl:"Alleen een beheerder kan uit de historie verwijderen."},
 adminOnly:{es:"Solo un administrador puede volver a imprimir.",en:"Only an administrator can print again.",fr:"Seul un administrateur peut réimprimer.",de:"Nur ein Administrator kann erneut drucken.",it:"Solo un amministratore può stampare di nuovo.",pt:"Só um administrador pode imprimir novamente.",nl:"Alleen een beheerder kan opnieuw printen."},
 notReady:{es:"La impresora no está lista para imprimir.",en:"The printer is not ready to print.",fr:"L’imprimante n’est pas prête à imprimer.",de:"Der Drucker ist nicht druckbereit.",it:"La stampante non è pronta a stampare.",pt:"A impressora não está pronta para imprimir.",nl:"De printer is niet klaar om te printen."},
 missing:{es:"El archivo ya no existe en la impresora.",en:"The file no longer exists on the printer.",fr:"Le fichier n’existe plus sur l’imprimante.",de:"Die Datei existiert nicht mehr auf dem Drucker.",it:"Il file non esiste più sulla stampante.",pt:"O ficheiro já não existe na impressora.",nl:"Het bestand bestaat niet meer op de printer."},
 confirm:{es:"¿Imprimir de nuevo «{name}»? Confirma solo si la cama está despejada y la placa está libre.",en:"Print “{name}” again? Confirm only if the bed is clear and the plate is free.",fr:"Réimprimer « {name} » ? Confirme seulement si le plateau est dégagé et libre.",de:"„{name}“ erneut drucken? Nur bestätigen, wenn das Druckbett frei und leer ist.",it:"Stampare di nuovo «{name}»? Conferma solo se il piano è libero e sgombro.",pt:"Imprimir novamente «{name}»? Confirma apenas se a mesa estiver livre e desimpedida.",nl:"“{name}” opnieuw printen? Bevestig alleen als het bed vrij en leeg is."},
 started:{es:"Impresión enviada a la impresora.",en:"Print sent to the printer.",fr:"Impression envoyée à l’imprimante.",de:"Druck an den Drucker gesendet.",it:"Stampa inviata alla stampante.",pt:"Impressão enviada para a impressora.",nl:"Print naar de printer gestuurd."},
 startError:{es:"No se pudo iniciar la impresión. Revisa la impresora y el panel Ingress.",en:"The print could not start. Check the printer and Ingress panel.",fr:"Impossible de démarrer l’impression. Vérifie l’imprimante et le panneau Ingress.",de:"Druck konnte nicht starten. Prüfe Drucker und Ingress-Panel.",it:"Impossibile avviare la stampa. Controlla stampante e pannello Ingress.",pt:"Não foi possível iniciar a impressão. Verifica a impressora e o painel Ingress.",nl:"Print kon niet starten. Controleer printer en Ingress-paneel."},
 startErrorIntegration:{es:"No se pudo iniciar la impresión. Revisa la impresora y la conexión con Moonraker.",en:"The print could not start. Check the printer and the Moonraker connection.",fr:"Impossible de démarrer l’impression. Vérifie l’imprimante et la connexion à Moonraker.",de:"Druck konnte nicht starten. Prüfe Drucker und Moonraker-Verbindung.",it:"Impossibile avviare la stampa. Controlla stampante e connessione a Moonraker.",pt:"Não foi possível iniciar a impressão. Verifica a impressora e a ligação ao Moonraker.",nl:"Print kon niet starten. Controleer printer en Moonraker-verbinding."},
 required:{es:"Necesita",en:"Needs",fr:"Requiert",de:"Benötigt",it:"Richiede",pt:"Precisa",nl:"Nodig"},
 current:{es:"Ahora",en:"Now",fr:"Actuel",de:"Aktuell",it:"Ora",pt:"Agora",nl:"Nu"},
 mismatch:{es:"Revisa el filamento: material, color o gramos pueden no coincidir.",en:"Check the filament: material, colour or grams may not match.",fr:"Vérifie le filament : matière, couleur ou grammes peuvent différer.",de:"Filament prüfen: Material, Farbe oder Gramm können abweichen.",it:"Controlla il filamento: materiale, colore o grammi possono non corrispondere.",pt:"Verifica o filamento: material, cor ou gramas podem não coincidir.",nl:"Controleer het filament: materiaal, kleur of gram kan afwijken."},
 show:{es:"Mostrar",en:"Show",fr:"Afficher",de:"Anzeigen",it:"Mostra",pt:"Mostrar",nl:"Tonen"},
 more:{es:"Seguir",en:"Show more",fr:"Voir plus",de:"Mehr anzeigen",it:"Mostra altro",pt:"Mostrar mais",nl:"Meer tonen"},
 showing:{es:"{shown} de {total}",en:"{shown} of {total}",fr:"{shown} sur {total}",de:"{shown} von {total}",it:"{shown} di {total}",pt:"{shown} de {total}",nl:"{shown} van {total}"},
 missingFilament:{es:"Falta",en:"Missing",fr:"Manquant",de:"Fehlt",it:"Mancante",pt:"Falta",nl:"Ontbreekt"},
 close:{es:"Cerrar",en:"Close",fr:"Fermer",de:"Schließen",it:"Chiudi",pt:"Fechar",nl:"Sluiten"}
};
function snapmakerHistoryText(key,lang){const e=SNAPMAKER_HISTORY_I18N[key]||{};return e[lang]||e.en||e.es||key;}
const SNAPMAKER_PLATE_I18N={
 toggle:{es:"Mostrar mapa de placa",en:"Show build-plate map",fr:"Afficher la carte du plateau",de:"Druckbett-Karte anzeigen",it:"Mostra mappa del piano",pt:"Mostrar mapa da mesa",nl:"Bouwplaatkaart tonen"},
 loading:{es:"Cargando mapa de placa…",en:"Loading build-plate map…",fr:"Chargement de la carte du plateau…",de:"Druckbett-Karte wird geladen…",it:"Caricamento mappa del piano…",pt:"A carregar mapa da mesa…",nl:"Bouwplaatkaart laden…"},
 error:{es:"No se pudo cargar el mapa de placa. Revisa el panel Ingress.",en:"The build-plate map could not load. Check the Ingress panel.",fr:"Impossible de charger la carte du plateau. Vérifie le panneau Ingress.",de:"Druckbett-Karte konnte nicht laden. Prüfe das Ingress-Panel.",it:"Impossibile caricare la mappa del piano. Controlla il pannello Ingress.",pt:"Não foi possível carregar o mapa da mesa. Verifica o painel Ingress.",nl:"Bouwplaatkaart kon niet laden. Controleer het Ingress-paneel."},
 errorIntegration:{es:"No se pudo cargar el mapa de placa. Revisa la conexión con Moonraker.",en:"The build-plate map could not load. Check the Moonraker connection.",fr:"Impossible de charger la carte du plateau. Vérifie la connexion à Moonraker.",de:"Druckbett-Karte konnte nicht laden. Prüfe die Moonraker-Verbindung.",it:"Impossibile caricare la mappa del piano. Controlla la connessione a Moonraker.",pt:"Não foi possível carregar o mapa da mesa. Verifica a ligação ao Moonraker.",nl:"Bouwplaatkaart kon niet laden. Controleer de Moonraker-verbinding."},
 unavailable:{es:"Mapa de placa no disponible sin panel Ingress de la impresora.",en:"Build-plate map is unavailable without a printer Ingress panel.",fr:"Carte du plateau indisponible sans panneau Ingress de l’imprimante.",de:"Druckbett-Karte ohne Ingress-Panel des Druckers nicht verfügbar.",it:"Mappa del piano non disponibile senza pannello Ingress della stampante.",pt:"Mapa da mesa indisponível sem painel Ingress da impressora.",nl:"Bouwplaatkaart niet beschikbaar zonder Ingress-paneel van de printer."},
 empty:{es:"Sin objetos etiquetados en el trabajo actual. El mapa aparece cuando el G-code lleva objetos.",en:"No labelled objects in the current job. The map appears when the G-code carries objects.",fr:"Aucun objet étiqueté dans le travail actuel. La carte apparaît quand le G-code contient des objets.",de:"Keine beschrifteten Objekte im aktuellen Auftrag. Die Karte erscheint, wenn der G-Code Objekte enthält.",it:"Nessun oggetto etichettato nel lavoro attuale. La mappa appare quando il G-code contiene oggetti.",pt:"Sem objetos etiquetados no trabalho atual. O mapa aparece quando o G-code tem objetos.",nl:"Geen gelabelde objecten in de huidige opdracht. De kaart verschijnt als de G-code objecten bevat."},
 current:{es:"Imprimiendo ahora",en:"Printing now",fr:"Impression en cours",de:"Wird gedruckt",it:"Stampa in corso",pt:"A imprimir agora",nl:"Nu aan het printen"},
 other:{es:"Otras piezas",en:"Other parts",fr:"Autres pièces",de:"Andere Teile",it:"Altre parti",pt:"Outras peças",nl:"Andere delen"},
 excluded:{es:"Excluida",en:"Excluded",fr:"Exclue",de:"Ausgeschlossen",it:"Esclusa",pt:"Excluída",nl:"Uitgesloten"},
 nozzle:{es:"Boquilla",en:"Nozzle",fr:"Buse",de:"Düse",it:"Ugello",pt:"Bico",nl:"Nozzle"},
 front:{es:"Frente",en:"Front",fr:"Avant",de:"Vorne",it:"Fronte",pt:"Frente",nl:"Voorkant"},
 layer:{es:"Capa",en:"Layer",fr:"Couche",de:"Schicht",it:"Strato",pt:"Camada",nl:"Laag"},
 layerView:{es:"Vista de capas",en:"Layer view",fr:"Vue des couches",de:"Schichtansicht",it:"Vista strati",pt:"Vista de camadas",nl:"Laagweergave"},
 printed:{es:"impreso",en:"printed",fr:"imprimé",de:"gedruckt",it:"stampato",pt:"impresso",nl:"geprint"},
 supports:{es:"soportes",en:"supports",fr:"supports",de:"Stützen",it:"supporti",pt:"suportes",nl:"supports"},
 pending:{es:"pendiente",en:"pending",fr:"en attente",de:"ausstehend",it:"in attesa",pt:"pendente",nl:"resterend"},
 filamentToToolhead:{es:"Filamento {filament} → Cabezal {toolhead}",en:"Filament {filament} → Toolhead {toolhead}",fr:"Filament {filament} → Tête {toolhead}",de:"Filament {filament} → Druckkopf {toolhead}",it:"Filamento {filament} → Testina {toolhead}",pt:"Filamento {filament} → Cabeça {toolhead}",nl:"Filament {filament} → Printkop {toolhead}"},
 live:{es:"En vivo",en:"Live",fr:"En direct",de:"Live",it:"Dal vivo",pt:"Ao vivo",nl:"Live"},
 pieceView:{es:"Pieza",en:"Part",fr:"Pièce",de:"Teil",it:"Pezzo",pt:"Peça",nl:"Onderdeel"},
 bedView:{es:"Cama",en:"Bed",fr:"Plateau",de:"Bett",it:"Piano",pt:"Mesa",nl:"Bed"},
 preparingFirstLayer:{es:"Preparando la primera capa; se muestra completa como pendiente.",en:"Preparing the first layer; it is shown complete as pending.",fr:"Préparation de la première couche ; elle est affichée entière en attente.",de:"Erste Schicht wird vorbereitet; sie wird vollständig als ausstehend gezeigt.",it:"Preparazione del primo strato; viene mostrato completo come in attesa.",pt:"A preparar a primeira camada; é mostrada completa como pendente.",nl:"Eerste laag wordt voorbereid; deze wordt volledig als resterend getoond."},
 contourOnly:{es:"Contorno del objeto; el trazo de la capa no está disponible para este archivo.",en:"Object contour; the layer path is not available for this file.",fr:"Contour de l’objet ; le tracé de la couche n’est pas disponible pour ce fichier.",de:"Objektkontur; der Schichtpfad ist für diese Datei nicht verfügbar.",it:"Contorno dell’oggetto; il percorso dello strato non è disponibile per questo file.",pt:"Contorno do objeto; o traço da camada não está disponível para este ficheiro.",nl:"Objectcontour; het laagpad is niet beschikbaar voor dit bestand."},
 progress:{es:"Progreso",en:"Progress",fr:"Progression",de:"Fortschritt",it:"Avanzamento",pt:"Progresso",nl:"Voortgang"},
 file:{es:"Archivo",en:"File",fr:"Fichier",de:"Datei",it:"File",pt:"Ficheiro",nl:"Bestand"},
 object:{es:"Objeto",en:"Object",fr:"Objet",de:"Objekt",it:"Oggetto",pt:"Objeto",nl:"Object"},
 toolhead:{es:"Cabezal",en:"Toolhead",fr:"Tête",de:"Druckkopf",it:"Testina",pt:"Cabeça",nl:"Printkop"},
 position:{es:"Posición",en:"Position",fr:"Position",de:"Position",it:"Posizione",pt:"Posição",nl:"Positie"},
 speed:{es:"Velocidad",en:"Speed",fr:"Vitesse",de:"Geschwindigkeit",it:"Velocità",pt:"Velocidade",nl:"Snelheid"},
 filamentUsed:{es:"Filamento usado",en:"Filament used",fr:"Filament utilisé",de:"Filament verbraucht",it:"Filamento usato",pt:"Filamento usado",nl:"Filament gebruikt"},
 elapsed:{es:"Transcurrido",en:"Elapsed",fr:"Écoulé",de:"Vergangen",it:"Trascorso",pt:"Decorrido",nl:"Verstreken"},
 objects:{es:"objetos",en:"objects",fr:"objets",de:"Objekte",it:"oggetti",pt:"objetos",nl:"objecten"},
 printing:{es:"Imprimiendo",en:"Printing",fr:"Impression",de:"Druckt",it:"Stampa",pt:"A imprimir",nl:"Printen"},
 paused:{es:"En pausa",en:"Paused",fr:"En pause",de:"Pausiert",it:"In pausa",pt:"Em pausa",nl:"Gepauzeerd"},
 standby:{es:"En espera",en:"Standby",fr:"En attente",de:"Bereit",it:"In attesa",pt:"Em espera",nl:"Stand-by"},
 complete:{es:"Completado",en:"Completed",fr:"Terminé",de:"Abgeschlossen",it:"Completato",pt:"Concluído",nl:"Voltooid"},
 cancelled:{es:"Cancelado",en:"Cancelled",fr:"Annulé",de:"Abgebrochen",it:"Annullato",pt:"Cancelado",nl:"Geannuleerd"},
 tapObject:{es:"Toca una pieza para verla o cancelarla.",en:"Tap a part to view or cancel it.",fr:"Touche une pièce pour la voir ou l’annuler.",de:"Tippe auf ein Teil, um es anzusehen oder abzubrechen.",it:"Tocca una parte per vederla o annullarla.",pt:"Toca numa peça para a ver ou cancelar.",nl:"Tik op een deel om het te bekijken of te annuleren."},
 cancelObject:{es:"Cancelar objeto",en:"Cancel object",fr:"Annuler l’objet",de:"Objekt abbrechen",it:"Annulla oggetto",pt:"Cancelar objeto",nl:"Object annuleren"},
 close:{es:"Cerrar",en:"Close",fr:"Fermer",de:"Schließen",it:"Chiudi",pt:"Fechar",nl:"Sluiten"},
 adminOnly:{es:"Solo un administrador puede cancelar un objeto.",en:"Only an administrator can cancel an object.",fr:"Seul un administrateur peut annuler un objet.",de:"Nur ein Administrator kann ein Objekt abbrechen.",it:"Solo un amministratore può annullare un oggetto.",pt:"Só um administrador pode cancelar um objeto.",nl:"Alleen een beheerder kan een object annuleren."},
 onlyPrinting:{es:"Solo se puede cancelar un objeto mientras se imprime.",en:"An object can only be cancelled while printing.",fr:"Un objet ne peut être annulé que pendant l’impression.",de:"Ein Objekt kann nur während des Drucks abgebrochen werden.",it:"Un oggetto si può annullare solo durante la stampa.",pt:"Um objeto só pode ser cancelado durante a impressão.",nl:"Een object kan alleen tijdens het printen worden geannuleerd."},
 currentObject:{es:"Es la pieza que se está imprimiendo ahora; no se puede cancelar.",en:"This is the part printing now; it cannot be cancelled.",fr:"C’est la pièce en cours d’impression ; elle ne peut pas être annulée.",de:"Dieses Teil wird gerade gedruckt; es kann nicht abgebrochen werden.",it:"È la parte in stampa ora; non si può annullare.",pt:"É a peça que está a imprimir agora; não pode ser cancelada.",nl:"Dit deel wordt nu geprint; het kan niet worden geannuleerd."},
 onlyObject:{es:"Es la única pieza que queda; cancela la impresión completa si quieres pararla.",en:"It is the only part left; cancel the whole print if you want to stop it.",fr:"C’est la seule pièce restante ; annule toute l’impression pour l’arrêter.",de:"Es ist das einzige verbleibende Teil; brich den ganzen Druck ab, um ihn zu stoppen.",it:"È l’unica parte rimasta; annulla tutta la stampa per fermarla.",pt:"É a única peça que resta; cancela a impressão completa para a parar.",nl:"Het is het enige resterende deel; annuleer de hele print om te stoppen."},
 alreadyExcluded:{es:"Esta pieza ya está cancelada.",en:"This part is already cancelled.",fr:"Cette pièce est déjà annulée.",de:"Dieses Teil ist bereits abgebrochen.",it:"Questa parte è già annullata.",pt:"Esta peça já está cancelada.",nl:"Dit deel is al geannuleerd."},
 unknownObject:{es:"Ese objeto ya no está en el trabajo actual.",en:"That object is no longer in the current job.",fr:"Cet objet n’est plus dans le travail actuel.",de:"Dieses Objekt ist nicht mehr im aktuellen Auftrag.",it:"Quell’oggetto non è più nel lavoro attuale.",pt:"Esse objeto já não está no trabalho atual.",nl:"Dat object zit niet meer in de huidige opdracht."},
 unsafeName:{es:"El nombre de este objeto no se puede enviar de forma segura.",en:"This object name cannot be sent safely.",fr:"Le nom de cet objet ne peut pas être envoyé en sécurité.",de:"Dieser Objektname kann nicht sicher gesendet werden.",it:"Il nome di questo oggetto non si può inviare in sicurezza.",pt:"O nome deste objeto não pode ser enviado em segurança.",nl:"Deze objectnaam kan niet veilig worden verzonden."},
 confirmCancel:{es:"¿Cancelar «{name}»? Dejará de imprimirse en esta impresión y no se puede deshacer.",en:"Cancel “{name}”? It will stop printing in this job and it cannot be undone.",fr:"Annuler « {name} » ? Elle ne sera plus imprimée dans ce travail et c’est irréversible.",de:"„{name}“ abbrechen? Es wird in diesem Auftrag nicht mehr gedruckt und lässt sich nicht rückgängig machen.",it:"Annullare «{name}»? Non verrà più stampata in questo lavoro e non si può annullare l’operazione.",pt:"Cancelar «{name}»? Deixará de ser impressa neste trabalho e não pode ser anulado.",nl:"“{name}” annuleren? Het wordt in deze opdracht niet meer geprint en dit kan niet ongedaan worden gemaakt."},
 cancelDone:{es:"Objeto cancelado: «{name}» ya no se imprimirá.",en:"Object cancelled: “{name}” will no longer print.",fr:"Objet annulé : « {name} » ne sera plus imprimé.",de:"Objekt abgebrochen: „{name}“ wird nicht mehr gedruckt.",it:"Oggetto annullato: «{name}» non verrà più stampato.",pt:"Objeto cancelado: «{name}» já não será impresso.",nl:"Object geannuleerd: “{name}” wordt niet meer geprint."},
 cancelError:{es:"No se pudo cancelar el objeto. Revisa la impresora y el panel Ingress.",en:"The object could not be cancelled. Check the printer and Ingress panel.",fr:"Impossible d’annuler l’objet. Vérifie l’imprimante et le panneau Ingress.",de:"Objekt konnte nicht abgebrochen werden. Prüfe Drucker und Ingress-Panel.",it:"Impossibile annullare l’oggetto. Controlla stampante e pannello Ingress.",pt:"Não foi possível cancelar o objeto. Verifica a impressora e o painel Ingress.",nl:"Object kon niet worden geannuleerd. Controleer printer en Ingress-paneel."}
,
 cancelErrorIntegration:{es:"No se pudo cancelar el objeto. Revisa la impresora y la conexión con Moonraker.",en:"The object could not be cancelled. Check the printer and the Moonraker connection.",fr:"Impossible d’annuler l’objet. Vérifie l’imprimante et la connexion à Moonraker.",de:"Objekt konnte nicht abgebrochen werden. Prüfe Drucker und Moonraker-Verbindung.",it:"Impossibile annullare l’oggetto. Controlla stampante e connessione a Moonraker.",pt:"Não foi possível cancelar o objeto. Verifica a impressora e a ligação ao Moonraker.",nl:"Object kon niet worden geannuleerd. Controleer printer en Moonraker-verbinding."}
};
function snapmakerPlateText(key,lang){const e=SNAPMAKER_PLATE_I18N[key]||{};return e[lang]||e.en||e.es||key;}
// Moonraker console (beta.8): live gcode_store, admin-only send.
const SNAPMAKER_CONSOLE_I18N={
 toggle:{es:"Mostrar consola Moonraker",en:"Show Moonraker console",fr:"Afficher la console Moonraker",de:"Moonraker-Konsole anzeigen",it:"Mostra console Moonraker",pt:"Mostrar consola Moonraker",nl:"Moonraker-console tonen"},
 loading:{es:"Cargando consola…",en:"Loading console…",fr:"Chargement de la console…",de:"Konsole wird geladen…",it:"Caricamento console…",pt:"A carregar consola…",nl:"Console laden…"},
 error:{es:"No se pudo cargar la consola. Revisa la conexión con Moonraker.",en:"The console could not load. Check the Moonraker connection.",fr:"La console n’a pas pu charger. Vérifie la connexion à Moonraker.",de:"Konsole konnte nicht laden. Prüfe die Moonraker-Verbindung.",it:"La console non si è caricata. Controlla la connessione a Moonraker.",pt:"A consola não carregou. Verifica a ligação ao Moonraker.",nl:"Console kon niet laden. Controleer de Moonraker-verbinding."},
 unavailable:{es:"Consola no disponible sin integración o panel Ingress de la impresora.",en:"Console is unavailable without the integration or a printer Ingress panel.",fr:"Console indisponible sans intégration ni panneau Ingress.",de:"Konsole ohne Integration oder Ingress-Panel nicht verfügbar.",it:"Console non disponibile senza integrazione o pannello Ingress.",pt:"Consola indisponível sem integração ou painel Ingress.",nl:"Console niet beschikbaar zonder integratie of Ingress-paneel."},
 empty:{es:"Sin mensajes todavía",en:"No messages yet",fr:"Aucun message",de:"Noch keine Meldungen",it:"Nessun messaggio",pt:"Sem mensagens",nl:"Nog geen berichten"},
 placeholder:{es:"Comando G-code, por ejemplo M220 S100",en:"G-code command, for example M220 S100",fr:"Commande G-code, par exemple M220 S100",de:"G-Code-Befehl, zum Beispiel M220 S100",it:"Comando G-code, ad esempio M220 S100",pt:"Comando G-code, por exemplo M220 S100",nl:"G-code-opdracht, bijvoorbeeld M220 S100"},
 send:{es:"Enviar",en:"Send",fr:"Envoyer",de:"Senden",it:"Invia",pt:"Enviar",nl:"Verzenden"},
 clear:{es:"Limpiar vista",en:"Clear view",fr:"Effacer la vue",de:"Ansicht leeren",it:"Pulisci vista",pt:"Limpar vista",nl:"Weergave wissen"},
 adminOnly:{es:"Solo un administrador puede enviar comandos.",en:"Only an administrator can send commands.",fr:"Seul un administrateur peut envoyer des commandes.",de:"Nur ein Administrator kann Befehle senden.",it:"Solo un amministratore può inviare comandi.",pt:"Só um administrador pode enviar comandos.",nl:"Alleen een beheerder kan opdrachten verzenden."},
 confirmDanger:{es:"«{command}» puede mover, calentar o parar la impresora. ¿Enviarlo de verdad?",en:"“{command}” can move, heat or stop the printer. Really send it?",fr:"« {command} » peut déplacer, chauffer ou arrêter l’imprimante. L’envoyer vraiment ?",de:"„{command}“ kann den Drucker bewegen, heizen oder stoppen. Wirklich senden?",it:"«{command}» può muovere, riscaldare o fermare la stampante. Inviarlo davvero?",pt:"«{command}» pode mover, aquecer ou parar a impressora. Enviar mesmo?",nl:"“{command}” kan de printer bewegen, verwarmen of stoppen. Echt verzenden?"},
 sendError:{es:"No se pudo enviar el comando. Revisa la conexión con Moonraker.",en:"The command could not be sent. Check the Moonraker connection.",fr:"La commande n’a pas pu être envoyée. Vérifie la connexion à Moonraker.",de:"Befehl konnte nicht gesendet werden. Prüfe die Moonraker-Verbindung.",it:"Il comando non è stato inviato. Controlla la connessione a Moonraker.",pt:"O comando não foi enviado. Verifica a ligação ao Moonraker.",nl:"Opdracht kon niet worden verzonden. Controleer de Moonraker-verbinding."}
};
function snapmakerConsoleText(key,lang){const e=SNAPMAKER_CONSOLE_I18N[key]||{};return e[lang]||e.en||e.es||key;}
function snapmakerConsoleDangerous(command){
  return /^(M112|M999|RESTART|FIRMWARE_RESTART|PAUSE|CANCEL_PRINT|SDCARD_RESET_FILE|M104|M109|M140|M190|M141|M191|G28|G0|G1|G2|G3|SET_HEATER_TEMPERATURE|TURN_OFF_HEATERS|EXCLUDE_OBJECT|SDCARD_PRINT_FILE)\b/i.test(String(command||"").trim());
}
const SNAPMAKER_CONSOLE_FALLBACK_COMMANDS=["M220 S100","M221 S100","M114","M115","M105","G28","PAUSE","RESUME","CANCEL_PRINT","RESTART","FIRMWARE_RESTART","EXCLUDE_OBJECT","SET_PRINT_STATS_INFO","QUERY_ENDSTOPS","STATUS"];

// v0.4.0-beta.5 layer view: parse every real extrusion move of
// the current layer (perimeters, infill and supports, classified
// by the slicer's ;TYPE:/;FEATURE: comments) from a bounded
// G-code range and split them at virtual_sdcard.file_position
// into printed / pending. Moves before layerStartOffset only seed
// the XY/E state. No path is invented: without extrusion moves
// the caller falls back to the object contour alone.
function snapmakerParseLayerPath(text,startOffset,filePosition,layerStartOffset){
  if(!text||!Number.isFinite(filePosition))return null;
  const lists={printed:[],pending:[],supportPrinted:[],supportPending:[]};
  let bounds=null;
  let x=null,y=null,e=null,absolute=true,eAbsolute=true,support=false;
  let segment=null,segmentKey=null;
  const flush=()=>{if(segment&&segment.length>1)lists[segmentKey].push(segment);segment=null;segmentKey=null;};
  const grow=(px,py)=>{bounds=bounds?[Math.min(bounds[0],px),Math.min(bounds[1],py),Math.max(bounds[2],px),Math.max(bounds[3],py)]:[px,py,px,py];};
  let offset=0;
  for(const rawLine of String(text).split("\n")){
    const lineOffset=startOffset+offset;offset+=rawLine.length+1;
    const comment=(rawLine.split(";").slice(1).join(";")||"").trim();
    const feature=comment.match(/^(?:TYPE|FEATURE)\s*:\s*(.+)$/i);
    if(feature){support=/support/i.test(feature[1]);flush();continue;}
    const line=rawLine.split(";")[0].trim().toUpperCase();
    if(!line)continue;
    const code=(line.match(/^[GM]\d+/)||[])[0];
    if(code==="G90"){absolute=true;eAbsolute=true;continue;}
    if(code==="G91"){absolute=false;eAbsolute=false;continue;}
    if(code==="M82"){eAbsolute=true;continue;}
    if(code==="M83"){eAbsolute=false;continue;}
    const param=letter=>{const m=line.match(new RegExp("(?:^|\\s|\\d)"+letter+"(-?(?:\\d+(?:\\.\\d*)?|\\.\\d+))"));return m?Number(m[1]):null;};
    if(code==="G92"){const ne=param("E");if(ne!==null)e=ne;continue;}
    if(code!=="G0"&&code!=="G1"&&code!=="G2"&&code!=="G3")continue;
    const nx=param("X"),ny=param("Y"),ne=param("E");
    const tx=nx===null?x:(absolute?nx:(x??0)+nx);
    const ty=ny===null?y:(absolute?ny:(y??0)+ny);
    let de=0;
    if(ne!==null){de=eAbsolute?(e===null?0:(ne<e&&ne<2?ne:ne-e)):ne;e=eAbsolute?ne:(e??0)+ne;}
    const inLayer=layerStartOffset===undefined||lineOffset>=layerStartOffset;
    if(inLayer&&de>0&&x!==null&&y!==null&&tx!==null&&ty!==null&&(tx!==x||ty!==y)){
      const key=(support?"support":"")+(lineOffset<=filePosition?"Printed":"Pending");
      const listKey=support?key:(lineOffset<=filePosition?"printed":"pending");
      if(!segment||segmentKey!==listKey){flush();segment=[[x,y]];segmentKey=listKey;grow(x,y);}
      segment.push([tx,ty]);grow(tx,ty);
      if(segment.length>2000){flush();segment=[[tx,ty]];segmentKey=listKey;}
    }else flush();
    if(tx!==null)x=tx;
    if(ty!==null)y=ty;
  }
  flush();
  const total=Object.values(lists).reduce((n,list)=>n+list.length,0);
  if(!total)return null;
  // Keep the figure readable: drop only points closer than
  // 0.12 mm to the previous kept point instead of stepping
  // through the list, which used to erase infill and supports.
  const thin=list=>list.map(seg=>{
    const out=[seg[0]];
    for(let i=1;i<seg.length-1;i++){
      const [lx,ly]=out[out.length-1],[px,py]=seg[i];
      if((px-lx)**2+(py-ly)**2>=0.0144)out.push(seg[i]);
    }
    out.push(seg[seg.length-1]);
    return out;
  }).filter(seg=>seg.length>1);
  return {printed:thin(lists.printed),pending:thin(lists.pending),
    supportPrinted:thin(lists.supportPrinted),supportPending:thin(lists.supportPending),
    bounds};
}
const SNAPMAKER_TIMELAPSE_I18N={
 toggle:{es:"Mostrar timelapses",en:"Show timelapses",fr:"Afficher les timelapses",de:"Zeitraffer anzeigen",it:"Mostra timelapse",pt:"Mostrar timelapses",nl:"Timelapses tonen"},
 loading:{es:"Cargando timelapses…",en:"Loading timelapses…",fr:"Chargement des timelapses…",de:"Zeitraffer werden geladen…",it:"Caricamento timelapse…",pt:"A carregar timelapses…",nl:"Timelapses laden…"},
 error:{es:"No se pudieron cargar los timelapses. Revisa el panel Ingress y vuelve a intentarlo.",en:"Timelapses could not load. Check the Ingress panel and try again.",fr:"Impossible de charger les timelapses. Vérifie le panneau Ingress et réessaie.",de:"Zeitraffer konnten nicht laden. Prüfe das Ingress-Panel und versuche es erneut.",it:"Impossibile caricare i timelapse. Controlla il pannello Ingress e riprova.",pt:"Não foi possível carregar os timelapses. Verifica o painel Ingress e tenta novamente.",nl:"Timelapses konden niet laden. Controleer het Ingress-paneel en probeer opnieuw."},
 errorIntegration:{es:"No se pudieron cargar los timelapses. Revisa la conexión con Moonraker y vuelve a intentarlo.",en:"Timelapses could not load. Check the Moonraker connection and try again.",fr:"Impossible de charger les timelapses. Vérifie la connexion à Moonraker et réessaie.",de:"Zeitraffer konnten nicht laden. Prüfe die Moonraker-Verbindung und versuche es erneut.",it:"Impossibile caricare i timelapse. Controlla la connessione a Moonraker e riprova.",pt:"Não foi possível carregar os timelapses. Verifica a ligação ao Moonraker e tenta novamente.",nl:"Timelapses konden niet laden. Controleer de Moonraker-verbinding en probeer opnieuw."},
 unavailable:{es:"Timelapses no disponibles sin panel Ingress de la impresora.",en:"Timelapses are unavailable without a printer Ingress panel.",fr:"Timelapses indisponibles sans panneau Ingress de l’imprimante.",de:"Zeitraffer ohne Ingress-Panel des Druckers nicht verfügbar.",it:"Timelapse non disponibili senza pannello Ingress della stampante.",pt:"Timelapses indisponíveis sem painel Ingress da impressora.",nl:"Timelapses niet beschikbaar zonder Ingress-paneel van de printer."},
 empty:{es:"Sin timelapses todavía",en:"No timelapses yet",fr:"Aucun timelapse pour l’instant",de:"Noch keine Zeitraffer",it:"Nessun timelapse per ora",pt:"Sem timelapses ainda",nl:"Nog geen timelapses"},
 download:{es:"Descargar",en:"Download",fr:"Télécharger",de:"Herunterladen",it:"Scarica",pt:"Transferir",nl:"Downloaden"},
 play:{es:"Ver timelapse",en:"Watch timelapse",fr:"Voir le timelapse",de:"Zeitraffer ansehen",it:"Guarda timelapse",pt:"Ver timelapse",nl:"Timelapse bekijken"},
 videoError:{es:"No se pudo reproducir el vídeo. Revisa el panel Ingress.",en:"The video could not play. Check the Ingress panel.",fr:"Impossible de lire la vidéo. Vérifie le panneau Ingress.",de:"Video konnte nicht abgespielt werden. Prüfe das Ingress-Panel.",it:"Impossibile riprodurre il video. Controlla il pannello Ingress.",pt:"Não foi possível reproduzir o vídeo. Verifica o painel Ingress.",nl:"Video kon niet afspelen. Controleer het Ingress-paneel."},
 videoErrorIntegration:{es:"No se pudo reproducir el vídeo. Revisa la conexión con Moonraker.",en:"The video could not play. Check the Moonraker connection.",fr:"Impossible de lire la vidéo. Vérifie la connexion à Moonraker.",de:"Video konnte nicht abgespielt werden. Prüfe die Moonraker-Verbindung.",it:"Impossibile riprodurre il video. Controlla la connessione a Moonraker.",pt:"Não foi possível reproduzir o vídeo. Verifica a ligação ao Moonraker.",nl:"Video kon niet afspelen. Controleer de Moonraker-verbinding."},
 recordDefault:{es:"Grabar timelapse por defecto",en:"Record timelapse by default",fr:"Enregistrer le timelapse par défaut",de:"Zeitraffer standardmäßig aufnehmen",it:"Registra timelapse per impostazione predefinita",pt:"Gravar timelapse por predefinição",nl:"Timelapse standaard opnemen"},
 recordDefaultNote:{es:"Se guarda en la integración y se aplica a la impresora cuando está libre. El G-code inicial del laminador puede cambiarlo para un trabajo.",en:"Saved in the integration and applied to the printer while idle. The slicer start G-code can override it for one job.",fr:"Enregistré dans l’intégration et appliqué à l’imprimante au repos. Le G-code de démarrage du trancheur peut le modifier pour un travail.",de:"In der Integration gespeichert und im Leerlauf auf den Drucker angewendet. Der Start-G-Code des Slicers kann es für einen Auftrag überschreiben.",it:"Salvato nell’integrazione e applicato alla stampante da ferma. Il G-code iniziale dello slicer può modificarlo per un lavoro.",pt:"Guardado na integração e aplicado à impressora em repouso. O G-code inicial do laminador pode alterá-lo para um trabalho.",nl:"Opgeslagen in de integratie en toegepast wanneer de printer vrij is. De start-G-code van de slicer kan dit voor één taak overschrijven."},
 deleteTimelapse:{es:"Borrar timelapse",en:"Delete timelapse",fr:"Supprimer le timelapse",de:"Zeitraffer löschen",it:"Elimina timelapse",pt:"Apagar timelapse",nl:"Timelapse verwijderen"},
 deleteConfirm:{es:"¿Borrar de la impresora «{name}» ({date} · {size})? El vídeo y su portada se eliminarán de Moonraker.",en:"Delete “{name}” ({date} · {size}) from the printer? The video and its cover will be removed from Moonraker.",fr:"Supprimer « {name} » ({date} · {size}) de l’imprimante ? La vidéo et sa couverture seront retirées de Moonraker.",de:"„{name}“ ({date} · {size}) vom Drucker löschen? Video und Cover werden aus Moonraker entfernt.",it:"Eliminare «{name}» ({date} · {size}) dalla stampante? Video e copertina saranno rimossi da Moonraker.",pt:"Apagar «{name}» ({date} · {size}) da impressora? O vídeo e a capa serão removidos do Moonraker.",nl:"“{name}” ({date} · {size}) van de printer verwijderen? Video en cover worden uit Moonraker verwijderd."},
 deleteError:{es:"No se pudo borrar el timelapse de la impresora.",en:"The timelapse could not be deleted from the printer.",fr:"Impossible de supprimer le timelapse de l’imprimante.",de:"Der Zeitraffer konnte nicht vom Drucker gelöscht werden.",it:"Impossibile eliminare il timelapse dalla stampante.",pt:"Não foi possível apagar o timelapse da impressora.",nl:"De timelapse kon niet van de printer worden verwijderd."},
 buffering:{es:"Cargando vídeo…",en:"Buffering video…",fr:"Chargement de la vidéo…",de:"Video wird gepuffert…",it:"Caricamento video…",pt:"A carregar o vídeo…",nl:"Video bufferen…"}
};
function snapmakerTimelapseText(key,lang){const e=SNAPMAKER_TIMELAPSE_I18N[key]||{};return e[lang]||e.en||e.es||key;}
// v0.3.4-beta.18: progressive timelapse playback. Ivan said
// beta.17 (download first) is better, but Ironoxx plays in real
// time through its integration's signed range proxy. A card
// alone cannot register that proxy, and plain MP4 streaming
// through hass_ingress jumps, so beta.18 transmuxes in the
// browser: Moonraker timelapse MP4s are single-track H.264 with
// moov at the end, so the card range-fetches the tail for moov,
// streams the file once, re-wraps complete samples as fragmented
// MP4 (moof/mdat) and feeds MediaSource Extensions, starting
// playback once the buffered media cannot underrun at the
// measured download rate. Every downloaded chunk is kept, so
// any MSE/codec/parse failure falls back to the beta.17 local
// blob, which also serves Download. No Ironoxx dependency.
function snapmakerMp4U32(view,offset){return view.getUint32(offset);}
function snapmakerMp4Boxes(view,start,end){
  const boxes=[];let offset=start;
  while(offset+8<=end){
    let size=view.getUint32(offset);
    const type=String.fromCharCode(view.getUint8(offset+4),view.getUint8(offset+5),view.getUint8(offset+6),view.getUint8(offset+7));
    let header=8;
    if(size===1){size=Number(view.getBigUint64(offset+8));header=16;}
    else if(size===0)size=end-offset;
    if(size<header||offset+size>end)break;
    boxes.push({type,offset,size,header});
    offset+=size;
  }
  return boxes;
}
function snapmakerMp4Find(view,start,end,path){
  let range={start,end},node=null;
  for(const type of path){
    node=snapmakerMp4Boxes(view,range.start,range.end).find(box=>box.type===type)||null;
    if(!node)return null;
    range={start:node.offset+node.header,end:node.offset+node.size};
  }
  return node;
}
function snapmakerMp4Box(type,payload){
  const out=new Uint8Array(8+payload.length),view=new DataView(out.buffer);
  view.setUint32(0,out.length);
  for(let i=0;i<4;i++)view.setUint8(4+i,type.charCodeAt(i));
  out.set(payload,8);
  return out;
}
function snapmakerMp4FullBox(type,version,flags,payload){
  const body=new Uint8Array(4+payload.length),view=new DataView(body.buffer);
  view.setUint8(0,version);view.setUint32(0,(version<<24)|flags);
  body.set(payload,4);
  return snapmakerMp4Box(type,body);
}
function snapmakerMp4Concat(parts){
  const total=parts.reduce((sum,part)=>sum+part.length,0),out=new Uint8Array(total);
  let offset=0;
  for(const part of parts){out.set(part,offset);offset+=part.length;}
  return out;
}
// Parse a moov (bytes may be a tail slice; baseOffset is the
// file offset of bytes[0] only for locating moov, sample offsets
// inside stco/co64 are absolute file offsets). Returns null for
// anything the transmuxer does not honestly support: multiple
// tracks, audio, non-H.264, missing tables.
function snapmakerParseTimelapseMp4(bytes){
  try{
    const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    let moov=snapmakerMp4Find(view,0,bytes.length,["moov"]);
    if(!moov){
      // Tail slice starting mid-mdat: scan for a moov header
      // whose box ends exactly at EOF.
      for(let i=0;i+8<=bytes.length;i++){
        if(bytes[i+4]===0x6d&&bytes[i+5]===0x6f&&bytes[i+6]===0x6f&&bytes[i+7]===0x76){
          const size=view.getUint32(i);
          if(size>=8&&i+size===bytes.length){moov={type:"moov",offset:i,size,header:8};break;}
        }
      }
    }
    if(!moov)return null;
    const moovStart=moov.offset+moov.header,moovEnd=moov.offset+moov.size;
    const traks=snapmakerMp4Boxes(view,moovStart,moovEnd).filter(box=>box.type==="trak");
    if(traks.length!==1)return null;
    const trak=traks[0],trakStart=trak.offset+trak.header,trakEnd=trak.offset+trak.size;
    const raw=node=>bytes.subarray(node.offset,node.offset+node.size);
    const find=path=>snapmakerMp4Find(view,trakStart,trakEnd,path);
    const mvhdNode=snapmakerMp4Find(view,moovStart,moovEnd,["mvhd"]);
    const tkhd=find(["tkhd"]),mdhd=find(["mdia","mdhd"]),hdlr=find(["mdia","hdlr"]);
    const vmhd=find(["mdia","minf","vmhd"]),dinf=find(["mdia","minf","dinf"]);
    const stsd=find(["mdia","minf","stbl","stsd"]);
    const stts=find(["mdia","minf","stbl","stts"]),stsc=find(["mdia","minf","stbl","stsc"]);
    const stsz=find(["mdia","minf","stbl","stsz"]);
    const stco=find(["mdia","minf","stbl","stco"]),co64=find(["mdia","minf","stbl","co64"]);
    const ctts=find(["mdia","minf","stbl","ctts"]),stss=find(["mdia","minf","stbl","stss"]);
    if(!mvhdNode||!tkhd||!mdhd||!hdlr||!vmhd||!dinf||!stsd||!stts||!stsc||!stsz||(!stco&&!co64))return null;
    const handler=String.fromCharCode(bytes[hdlr.offset+hdlr.header+8],bytes[hdlr.offset+hdlr.header+9],bytes[hdlr.offset+hdlr.header+10],bytes[hdlr.offset+hdlr.header+11]);
    if(handler!=="vide")return null;
    const avc1=snapmakerMp4Find(view,stsd.offset+stsd.header+8,stsd.offset+stsd.size,["avc1"]);
    if(!avc1)return null;
    const avcC=snapmakerMp4Find(view,avc1.offset+avc1.header+78,avc1.offset+avc1.size,["avcC"]);
    if(!avcC||avcC.size<12)return null;
    const codec="avc1."+[1,2,3].map(i=>bytes[avcC.offset+avcC.header+i].toString(16).padStart(2,"0")).join("");
    const mvhdVersion=bytes[mvhdNode.offset+mvhdNode.header];
    const movieTimescale=mvhdVersion===1?view.getUint32(mvhdNode.offset+mvhdNode.header+20):view.getUint32(mvhdNode.offset+mvhdNode.header+12);
    const tkhdVersion=bytes[tkhd.offset+tkhd.header];
    const trackId=tkhdVersion===1?view.getUint32(tkhd.offset+tkhd.header+20):view.getUint32(tkhd.offset+tkhd.header+12);
    const mdhdVersion=bytes[mdhd.offset+mdhd.header];
    const timescale=mdhdVersion===1?view.getUint32(mdhd.offset+mdhd.header+20):view.getUint32(mdhd.offset+mdhd.header+12);
    const durationUnits=mdhdVersion===1?Number(view.getBigUint64(mdhd.offset+mdhd.header+24)):view.getUint32(mdhd.offset+mdhd.header+16);
    if(!timescale||!durationUnits||!trackId)return null;
    const durations=[];
    for(let k=0;k<view.getUint32(stts.offset+stts.header+4);k++){
      const count=view.getUint32(stts.offset+stts.header+8+k*8),delta=view.getUint32(stts.offset+stts.header+12+k*8);
      for(let j=0;j<count;j++)durations.push(delta);
    }
    const composition=new Array(durations.length).fill(0);
    if(ctts){
      const version=bytes[ctts.offset+ctts.header];let index=0;
      for(let k=0;k<view.getUint32(ctts.offset+ctts.header+4);k++){
        const count=view.getUint32(ctts.offset+ctts.header+8+k*8);
        const offset=version===1?view.getInt32(ctts.offset+ctts.header+12+k*8):view.getUint32(ctts.offset+ctts.header+12+k*8);
        for(let j=0;j<count&&index<composition.length;j++)composition[index++]=offset;
      }
    }
    const sync=new Set();
    if(stss)for(let k=0;k<view.getUint32(stss.offset+stss.header+4);k++)sync.add(view.getUint32(stss.offset+stss.header+8+k*4)-1);
    const fixedSize=view.getUint32(stsz.offset+stsz.header+4);
    const sampleCount=view.getUint32(stsz.offset+stsz.header+8);
    if(!sampleCount||durations.length<sampleCount)return null;
    const sizes=[];
    for(let k=0;k<sampleCount;k++)sizes.push(fixedSize||view.getUint32(stsz.offset+stsz.header+12+k*4));
    const chunkOffsets=[];
    if(stco)for(let k=0;k<view.getUint32(stco.offset+stco.header+4);k++)chunkOffsets.push(view.getUint32(stco.offset+stco.header+8+k*4));
    else for(let k=0;k<view.getUint32(co64.offset+co64.header+4);k++)chunkOffsets.push(Number(view.getBigUint64(co64.offset+co64.header+8+k*8)));
    const chunkMap=[];
    for(let k=0;k<view.getUint32(stsc.offset+stsc.header+4);k++){
      chunkMap.push({first:view.getUint32(stsc.offset+stsc.header+8+k*12),per:view.getUint32(stsc.offset+stsc.header+12+k*12)});
    }
    const samples=[];let index=0;
    chunkOffsets.forEach((chunkOffset,chunkIndex)=>{
      const per=[...chunkMap].reverse().find(entry=>entry.first<=chunkIndex+1)?.per||0;
      let position=chunkOffset;
      for(let j=0;j<per&&index<sampleCount;j++){
        samples.push({offset:position,size:sizes[index],duration:durations[index],composition:composition[index],sync:!stss||sync.has(index)});
        position+=sizes[index];index++;
      }
    });
    if(samples.length!==sampleCount||samples.some(sample=>!sample.size||!sample.duration))return null;
    const emptyTable=(type,payload)=>snapmakerMp4FullBox(type,0,0,payload);
    const stbl=snapmakerMp4Box("stbl",snapmakerMp4Concat([
      raw(stsd),
      emptyTable("stts",new Uint8Array(4)),
      emptyTable("stsc",new Uint8Array(4)),
      emptyTable("stsz",new Uint8Array(8)),
      emptyTable("stco",new Uint8Array(4))
    ]));
    const minf=snapmakerMp4Box("minf",snapmakerMp4Concat([raw(vmhd),raw(dinf),stbl]));
    const mdia=snapmakerMp4Box("mdia",snapmakerMp4Concat([raw(mdhd),raw(hdlr),minf]));
    const trakOut=snapmakerMp4Box("trak",snapmakerMp4Concat([raw(tkhd),mdia]));
    const mehdPayload=new Uint8Array(4);
    new DataView(mehdPayload.buffer).setUint32(0,Math.round(durationUnits*(movieTimescale||1000)/timescale));
    const trexPayload=new Uint8Array(20),trexView=new DataView(trexPayload.buffer);
    trexView.setUint32(0,trackId);trexView.setUint32(4,1);
    const mvex=snapmakerMp4Box("mvex",snapmakerMp4Concat([
      snapmakerMp4FullBox("mehd",0,0,mehdPayload),
      snapmakerMp4FullBox("trex",0,0,trexPayload)
    ]));
    const ftyp=snapmakerMp4Box("ftyp",snapmakerMp4Concat([
      new Uint8Array([105,115,111,109]),new Uint8Array([0,0,2,0]),new Uint8Array([105,115,111,109,105,115,111,54,97,118,99,49,109,112,52,49])
    ]));
    const initSegment=snapmakerMp4Concat([ftyp,snapmakerMp4Box("moov",snapmakerMp4Concat([raw(mvhdNode),trakOut,mvex]))]);
    return {codec,mime:'video/mp4; codecs="'+codec+'"',timescale,duration:durationUnits/timescale,samples,initSegment,trackId,hasComposition:Boolean(ctts)};
  }catch(error){return null;}
}
function snapmakerTimelapseFragment(meta,startIndex,sampleBytesList,sequence,decodeTime){
  const group=meta.samples.slice(startIndex,startIndex+sampleBytesList.length);
  const hasComposition=meta.hasComposition;
  const trunFlags=0x000001|0x000100|0x000200|0x000400|(hasComposition?0x000800:0);
  const entrySize=hasComposition?16:12;
  const trunPayload=new Uint8Array(8+group.length*entrySize),trunView=new DataView(trunPayload.buffer);
  trunView.setUint32(0,group.length);
  group.forEach((sample,i)=>{
    const at=8+i*entrySize;
    trunView.setUint32(at,sample.duration);
    trunView.setUint32(at+4,sample.size);
    trunView.setUint32(at+8,sample.sync?0x02000000:0x01010000);
    if(hasComposition)trunView.setInt32(at+12,sample.composition||0);
  });
  const tfhdPayload=new Uint8Array(4);new DataView(tfhdPayload.buffer).setUint32(0,meta.trackId);
  const tfdtPayload=new Uint8Array(8);new DataView(tfdtPayload.buffer).setBigUint64(0,BigInt(decodeTime));
  const mfhdPayload=new Uint8Array(4);new DataView(mfhdPayload.buffer).setUint32(0,sequence);
  const traf=snapmakerMp4Box("traf",snapmakerMp4Concat([
    snapmakerMp4FullBox("tfhd",0,0x020000,tfhdPayload),
    snapmakerMp4FullBox("tfdt",1,0,tfdtPayload),
    snapmakerMp4FullBox("trun",hasComposition?1:0,trunFlags,trunPayload)
  ]));
  const moof=snapmakerMp4Box("moof",snapmakerMp4Concat([snapmakerMp4FullBox("mfhd",0,0,mfhdPayload),traf]));
  // data-offset points from the start of moof to the first sample.
  new DataView(moof.buffer,moof.byteOffset,moof.byteLength).setInt32(moof.length-4-group.length*entrySize,moof.length+8);
  return snapmakerMp4Concat([moof,snapmakerMp4Box("mdat",snapmakerMp4Concat(sampleBytesList))]);
}
// Start once the buffered media cannot underrun: at download
// rate R and media bitrate B, playback of D seconds needs a
// head start of D*(1-R/B) when R<B, plus a safety margin.
function snapmakerTimelapseStartReady(bufferedSeconds,duration,downloadRate,mediaBitrate,complete){
  if(complete)return bufferedSeconds>0;
  if(!(bufferedSeconds>0)||!(duration>0))return false;
  if(!(downloadRate>0)||!(mediaBitrate>0))return bufferedSeconds>=Math.min(4,duration);
  const ratio=downloadRate/mediaBitrate;
  const needed=ratio>=1?Math.min(2,duration):Math.min(duration,duration*(1-ratio)+1);
  return bufferedSeconds>=needed;
}


function snapmakerUidTokens(value){
  if(Array.isArray(value)&&value.length&&value.every(v=>Number.isInteger(Number(v))&&Number(v)>=0&&Number(v)<=255))
    return [value.map(v=>Number(v).toString(16).padStart(2,"0")).join("").toUpperCase()];
  return String(value??"").split(/[\s,;|]+/).map(token=>token.replace(/^#/,"").replace(/[^0-9a-fA-F]/g,"").toUpperCase()).filter(token=>token.length>=6);
}
// Beta.28: pause reason, multi load/unload, Spoolman scan/assign.
const SNAPMAKER_BETA28_I18N={
pausedBecause:{es:"Pausa",en:"Paused",fr:"Pause",de:"Pause",it:"Pausa",pt:"Pausa",nl:"Pauze"},
pause_spaghetti:{es:"Spaghetti detectado",en:"Spaghetti detected",fr:"Spaghetti détecté",de:"Spaghetti erkannt",it:"Spaghetti rilevato",pt:"Esparguete detetado",nl:"Spaghetti gedetecteerd"},
pause_foreign_object:{es:"Objeto extraño en la cama",en:"Foreign object on the bed",fr:"Objet étranger sur le plateau",de:"Fremdkörper auf dem Bett",it:"Oggetto estraneo sul piano",pt:"Objeto estranho na mesa",nl:"Vreemd voorwerp op het bed"},
pause_residue:{es:"Residuos en la cama",en:"Residue on the bed",fr:"Résidus sur le plateau",de:"Rückstände auf dem Bett",it:"Residui sul piano",pt:"Resíduos na mesa",nl:"Resten op het bed"},
pause_dirty_nozzle:{es:"Boquilla sucia",en:"Dirty nozzle",fr:"Buse sale",de:"Verschmutzte Düse",it:"Ugello sporco",pt:"Bico sujo",nl:"Vuile nozzle"},
pause_filament_runout:{es:"Filamento agotado",en:"Filament ran out",fr:"Filament épuisé",de:"Filament leer",it:"Filamento esaurito",pt:"Filamento esgotado",nl:"Filament op"},
pause_filament_tangle:{es:"Filamento enredado",en:"Filament tangled",fr:"Filament emmêlé",de:"Filament verheddert",it:"Filamento aggrovigliato",pt:"Filamento emaranhado",nl:"Filament verward"},
pause_filament_wrapped:{es:"Filamento enrollado en el cabezal",en:"Filament wrapped around the print head",fr:"Filament enroulé autour de la tête",de:"Filament um den Druckkopf gewickelt",it:"Filamento avvolto attorno alla testina",pt:"Filamento enrolado na cabeça",nl:"Filament om de printkop gewikkeld"},
pause_check_plate:{es:"Revisa la placa",en:"Check the build plate",fr:"Vérifiez le plateau",de:"Druckplatte prüfen",it:"Controlla il piano",pt:"Verifique a mesa",nl:"Controleer het bed"},
loadSeveral:{es:"Cargar varias",en:"Load several",fr:"Charger plusieurs",de:"Mehrere laden",it:"Carica più",pt:"Carregar várias",nl:"Meerdere laden"},
unloadSeveral:{es:"Descargar varias",en:"Unload several",fr:"Décharger plusieurs",de:"Mehrere entladen",it:"Scarica più",pt:"Descarregar várias",nl:"Meerdere ontladen"},
loadSeveralTitle:{es:"Cargar varias bobinas",en:"Load several spools",fr:"Charger plusieurs bobines",de:"Mehrere Spulen laden",it:"Carica più bobine",pt:"Carregar várias bobinas",nl:"Meerdere spoelen laden"},
unloadSeveralTitle:{es:"Descargar varias bobinas",en:"Unload several spools",fr:"Décharger plusieurs bobines",de:"Mehrere Spulen entladen",it:"Scarica più bobine",pt:"Descarregar várias bobinas",nl:"Meerdere spoelen ontladen"},
multiHint:{es:"Las que se pueden hacer van marcadas. Se hacen una a una.",en:"The ones that can run are ticked. They run one by one.",fr:"Celles possibles sont cochées. Elles se font une par une.",de:"Die möglichen sind markiert. Sie laufen nacheinander.",it:"Quelle possibili sono selezionate. Vanno una alla volta.",pt:"As possíveis estão marcadas. Fazem-se uma a uma.",nl:"De mogelijke zijn aangevinkt. Ze gaan één voor één."},
alreadyLoaded:{es:"Ya cargada",en:"Already loaded",fr:"Déjà chargée",de:"Bereits geladen",it:"Già caricata",pt:"Já carregada",nl:"Al geladen"},
notLoaded:{es:"No cargada",en:"Not loaded",fr:"Non chargée",de:"Nicht geladen",it:"Non caricata",pt:"Não carregada",nl:"Niet geladen"},
emptySlot:{es:"Hueco vacío",en:"Empty slot",fr:"Emplacement vide",de:"Leerer Platz",it:"Alloggiamento vuoto",pt:"Ranhura vazia",nl:"Lege sleuf"},
softFilament:{es:"Filamento blando: descarga manual",en:"Soft filament: unload by hand",fr:"Filament souple : décharge manuelle",de:"Weiches Filament: von Hand entladen",it:"Filamento morbido: scarico manuale",pt:"Filamento macio: descarga manual",nl:"Zacht filament: handmatig ontladen"},
printingBlocked:{es:"Imprimiendo o en pausa",en:"Printing or paused",fr:"Impression ou pause",de:"Druckt oder pausiert",it:"In stampa o in pausa",pt:"A imprimir ou em pausa",nl:"Bezig of gepauzeerd"},
noSensorData:{es:"Sin dato de sensor",en:"No sensor data",fr:"Aucune donnée de capteur",de:"Keine Sensordaten",it:"Nessun dato sensore",pt:"Sem dados do sensor",nl:"Geen sensorgegevens"},
startMulti:{es:"Empezar",en:"Start",fr:"Commencer",de:"Starten",it:"Avvia",pt:"Começar",nl:"Starten"},
stopAfterCurrent:{es:"Parar tras la actual",en:"Stop after this one",fr:"Arrêter après celle-ci",de:"Nach dieser stoppen",it:"Ferma dopo questa",pt:"Parar após esta",nl:"Stoppen na deze"},
closeKeepGoing:{es:"Cerrar (sigue)",en:"Close (keeps going)",fr:"Fermer (continue)",de:"Schließen (läuft weiter)",it:"Chiudi (continua)",pt:"Fechar (continua)",nl:"Sluiten (gaat door)"},
pending:{es:"En espera",en:"Waiting",fr:"En attente",de:"Wartend",it:"In attesa",pt:"Em espera",nl:"Wachtend"},
running:{es:"En curso…",en:"Running…",fr:"En cours…",de:"Läuft…",it:"In corso…",pt:"Em curso…",nl:"Bezig…"},
done:{es:"Hecha",en:"Done",fr:"Terminée",de:"Fertig",it:"Fatta",pt:"Feita",nl:"Klaar"},
failed:{es:"Falló",en:"Failed",fr:"Échec",de:"Fehlgeschlagen",it:"Fallita",pt:"Falhou",nl:"Mislukt"},
skipped:{es:"Omitida",en:"Skipped",fr:"Ignorée",de:"Übersprungen",it:"Saltata",pt:"Ignorada",nl:"Overgeslagen"},
multiFailedStop:{es:"Una bobina falló; las demás no se tocaron.",en:"One spool failed; the rest were not touched.",fr:"Une bobine a échoué ; les autres n'ont pas été touchées.",de:"Eine Spule ist fehlgeschlagen; die übrigen blieben unberührt.",it:"Una bobina è fallita; le altre non sono state toccate.",pt:"Uma bobina falhou; as restantes não foram tocadas.",nl:"Eén spoel mislukte; de rest bleef ongemoeid."},
scanSpool:{es:"Escanear bobina",en:"Scan spool",fr:"Scanner la bobine",de:"Spule scannen",it:"Scansiona bobina",pt:"Ler bobina",nl:"Spoel scannen"},
chooseSpool:{es:"Elegir bobina Spoolman",en:"Choose Spoolman spool",fr:"Choisir une bobine Spoolman",de:"Spoolman-Spule wählen",it:"Scegli bobina Spoolman",pt:"Escolher bobina Spoolman",nl:"Spoolman-spoel kiezen"},
chooseFromList:{es:"Elegir de la lista",en:"Choose from list",fr:"Choisir dans la liste",de:"Aus Liste wählen",it:"Scegli dall'elenco",pt:"Escolher da lista",nl:"Kiezen uit lijst"},
scanTitle:{es:"Escanea la etiqueta de la bobina",en:"Scan the spool label",fr:"Scannez l'étiquette de la bobine",de:"Etikett der Spule scannen",it:"Scansiona l'etichetta della bobina",pt:"Leia a etiqueta da bobina",nl:"Scan het spoellabel"},
scanInvalid:{es:"Eso no es una etiqueta de bobina Spoolman",en:"That is not a Spoolman spool label",fr:"Ce n'est pas une étiquette de bobine Spoolman",de:"Das ist kein Spoolman-Spulenetikett",it:"Non è un'etichetta bobina Spoolman",pt:"Isso não é uma etiqueta de bobina Spoolman",nl:"Dat is geen Spoolman-spoellabel"},
searchSpool:{es:"Buscar bobina…",en:"Search spool…",fr:"Chercher une bobine…",de:"Spule suchen…",it:"Cerca bobina…",pt:"Procurar bobina…",nl:"Spoel zoeken…"},
manualId:{es:"ID Spoolman manual",en:"Manual Spoolman ID",fr:"ID Spoolman manuel",de:"Spoolman-ID manuell",it:"ID Spoolman manuale",pt:"ID Spoolman manual",nl:"Handmatige Spoolman-ID"},
assign:{es:"Asignar",en:"Assign",fr:"Attribuer",de:"Zuweisen",it:"Assegna",pt:"Atribuir",nl:"Toewijzen"},
assignedTo:{es:"Asignada a la bobina",en:"Assigned to spool",fr:"Attribuée à la bobine",de:"Zugewiesen an Spule",it:"Assegnata alla bobina",pt:"Atribuída à bobina",nl:"Toegewezen aan spoel"},
needIntegration:{es:"Asignar necesita la integración compañera Snapmaker U1 Card (sergey08).",en:"Assigning needs the Snapmaker U1 Card (sergey08) companion integration.",fr:"L'attribution nécessite l'intégration Snapmaker U1 Card (sergey08).",de:"Zuweisen braucht die Snapmaker U1 Card (sergey08) Integration.",it:"L'assegnazione richiede l'integrazione Snapmaker U1 Card (sergey08).",pt:"Atribuir precisa da integração Snapmaker U1 Card (sergey08).",nl:"Toewijzen vereist de Snapmaker U1 Card (sergey08) integratie."},
assignFailed:{es:"No se pudo asignar la bobina.",en:"Could not assign the spool.",fr:"Impossible d'attribuer la bobine.",de:"Spule konnte nicht zugewiesen werden.",it:"Impossibile assegnare la bobina.",pt:"Não foi possível atribuir a bobina.",nl:"Spoel toewijzen mislukt."},
spoolNotFound:{es:"Esa bobina no existe en Spoolman o está archivada.",en:"That spool does not exist in Spoolman or is archived.",fr:"Cette bobine n'existe pas dans Spoolman ou est archivée.",de:"Diese Spule gibt es in Spoolman nicht oder sie ist archiviert.",it:"Quella bobina non esiste in Spoolman o è archiviata.",pt:"Essa bobina não existe no Spoolman ou está arquivada.",nl:"Die spoel bestaat niet in Spoolman of is gearchiveerd."},
warnCurrent:{es:"La bobina ya tiene otra asignada",en:"This slot already has another spool assigned",fr:"Cet emplacement a déjà une autre bobine",de:"Dieser Platz hat schon eine andere Spule",it:"Questo alloggiamento ha già un'altra bobina",pt:"Esta ranhura já tem outra bobina",nl:"Deze sleuf heeft al een andere spoel"},
warnOtherSlot:{es:"Esa bobina está asignada a otra bobina",en:"That spool is assigned to another slot",fr:"Cette bobine est attribuée à un autre emplacement",de:"Diese Spule ist einem anderen Platz zugewiesen",it:"Quella bobina è assegnata a un altro alloggiamento",pt:"Essa bobina está atribuída a outra ranhura",nl:"Die spoel is aan een andere sleuf toegewezen"},
warnEmpty:{es:"El hueco está vacío según la impresora",en:"The slot is empty according to the printer",fr:"L'emplacement est vide selon l'imprimante",de:"Der Platz ist laut Drucker leer",it:"L'alloggiamento è vuoto secondo la stampante",pt:"A ranhura está vazia segundo a impressora",nl:"De sleuf is leeg volgens de printer"},
warnPrinting:{es:"Hay una impresión en curso o en pausa",en:"A print is running or paused",fr:"Une impression est en cours ou en pause",de:"Ein Druck läuft oder pausiert",it:"Una stampa è in corso o in pausa",pt:"Há uma impressão em curso ou em pausa",nl:"Er loopt een print of hij is gepauzeerd"},
warnRfid:{es:"La etiqueta RFID dice otro material",en:"The RFID tag reports another material",fr:"L'étiquette RFID indique un autre matériau",de:"Der RFID-Tag meldet ein anderes Material",it:"Il tag RFID indica un altro materiale",pt:"A etiqueta RFID indica outro material",nl:"De RFID-tag meldt een ander materiaal"},
confirmAssign:{es:"¿Asignar de todos modos?",en:"Assign anyway?",fr:"Attribuer quand même ?",de:"Trotzdem zuweisen?",it:"Assegnare comunque?",pt:"Atribuir mesmo assim?",nl:"Toch toewijzen?"},
clearAssignment:{es:"Quitar asignación",en:"Clear assignment",fr:"Retirer l'attribution",de:"Zuweisung entfernen",it:"Rimuovi assegnazione",pt:"Remover atribuição",nl:"Toewijzing wissen"},
close:{es:"Cerrar",en:"Close",fr:"Fermer",de:"Schließen",it:"Chiudi",pt:"Fechar",nl:"Sluiten"}
};
function snapmakerBeta28Text(key,lang){const e=SNAPMAKER_BETA28_I18N[key]||{};return e[lang]||e.en||e.es||key;}
// Spoolman label -> spool id. Compact WEB+SPOOLMAN:S-<id> or a
// /spool/show/<id> URL; F-<id> is a filament, never a spool. The
// scanned URL is never navigated to, only the id is extracted.
function snapmakerParseSpoolmanLabel(raw){
  const text=String(raw||"").trim();
  let match=/^web\+spoolman:s-(\d{1,9})$/i.exec(text);
  if(!match)match=/\/spool\/show\/(\d{1,9})(?:[/?#].*)?$/i.exec(text);
  if(!match)return null;
  const id=Number(match[1]);
  return id>0?id:null;
}
// Card-side pause classification fallback (no companion integration):
// same firmware texts the integration maps from print_stats.
function snapmakerClassifyPauseText(raw){
  const low=String(raw||"").trim().toLowerCase();
  if(!low||["paused","pause","print paused"].includes(low))return null;
  const patterns=[
    [["dirty bed","clean_bed","clean bed","foreign"],"foreign_object"],
    [["spaghetti","noodle"],"spaghetti"],
    [["dirty nozzle"],"dirty_nozzle"],
    [["wraphead","wrapped"],"filament_wrapped"],
    [["residue"],"residue"],
    [["runout","run out"],"filament_runout"],
    [["tangle","entangle"],"filament_tangle"],
    [["plate"],"check_plate"]];
  for(const [keys,reason] of patterns)if(keys.some(k=>low.includes(k)))return reason;
  return "other";
}
const SNAPMAKER_SOFT_MATERIALS=["TPU","PVA","PEBA","TPE"];
function snapmakerIsSoftMaterial(material){
  const value=String(material||"").trim().toUpperCase();
  return SNAPMAKER_SOFT_MATERIALS.some(soft=>value===soft||value.startsWith(soft+" ")||value.startsWith(soft+"-"));
}
// Multi load/unload eligibility per bobina. info: {present, head,
// material}; context: {printing, paused, offline}. Returns
// {eligible, reasonKey} — reasonKey is a beta.28 i18n key or null.
function snapmakerMultiEligibility(action,info,context){
  if(context?.offline||context?.printing||context?.paused)
    return {eligible:false,reasonKey:"printingBlocked"};
  if(!info||info.present===null||info.present===undefined)
    return {eligible:false,reasonKey:"noSensorData"};
  if(info.present===false)return {eligible:false,reasonKey:"emptySlot"};
  if(action==="load"){
    if(info.head===true)return {eligible:false,reasonKey:"alreadyLoaded"};
    if(info.head===null||info.head===undefined)
      return {eligible:false,reasonKey:"noSensorData"};
    return {eligible:true,reasonKey:null};
  }
  if(info.head!==true)return {eligible:false,reasonKey:"notLoaded"};
  if(snapmakerIsSoftMaterial(info.material))
    return {eligible:false,reasonKey:"softFilament"};
  return {eligible:true,reasonKey:null};
}
function snapmakerText(source,lang,fallback){if(lang==="es")return source;const v033=SNAPMAKER_V033_I18N[source];if(v033?.[lang])return v033[lang];const v021=SNAPMAKER_V021_I18N[source];return v021?.[lang]||CARD_I18N[lang]?.[source]||CARD_EXTRA_I18N[lang]?.[source]||CARD_EDITOR_I18N[lang]?.[source]||CARD_EDITOR_EXTRA_I18N[lang]?.[source]||fallback||v021?.en||CARD_I18N.en[source]||source;}
function snapmakerHeadPresent(hass,config,i){const configured=config?.["tool"+i+"_head_present"];const id=configured||Object.keys(hass?.states||{}).find(x=>new RegExp("^binary_sensor\\.e"+i+"_filament(_|$)").test(x))||"";const v=id?hass?.states?.[id]?.state:"";return v==="on"?true:v==="off"?false:null;}
// v0.3.4-beta.7: honest no-Spoolman fallback (Jason Yap's use
// case). Lava already reports presence, material, brand, colour,
// recommended/drying temperatures, official-spool and tag UID per
// slot. Remaining grams are NOT taken from Lava spool_weight:
// its semantics are not a reliable remaining weight. Configured
// entities and Spoolman keep priority; autodetection only accepts
// one unambiguous Lava printer group, or the group named by an
// already configured slot entity, so several printers never mix.
function snapmakerValidSpoolValue(value){
  return value!==null&&value!==undefined&&String(value).trim()!==""&&
    !["unknown","unavailable","none","null","libre"].includes(String(value).trim().toLowerCase());
}
function snapmakerSpoolColour(value){
  const text=String(value||"").trim();
  const match=/^#?([0-9a-fA-F]{6})(?:[0-9a-fA-F]{2})?$/.exec(text);
  return match?"#"+match[1]:"";
}
// v0.3.5-beta.1 (issue #28): native filament entities exposed
// without Lava/Spoolman, e.g.
// sensor.basement_snapmaker_u1_e0_filament_info (RGBA state,
// vendor/type/sub_type/official attributes) plus
// binary_sensor.snapmaker_u1_e0_filament for presence. The two
// prefixes need not match, so each is accepted only when it is
// the single candidate for that head or explicitly configured.
function snapmakerNativeFilamentInfoPattern(i){
  return new RegExp("^sensor\\.[a-z0-9_]*_e"+i+"_filament_info$","i");
}
function snapmakerNativeFilamentPresentPattern(i){
  return new RegExp("^binary_sensor\\.[a-z0-9_]*_e"+i+"_filament$","i");
}
function snapmakerUniqueNativeEntity(hass,config,i,pattern,keys){
  const states=hass?.states||{};
  for(const key of keys){
    const configured=String(config?.["tool"+i+"_"+key]||"");
    if(pattern.test(configured))return configured;
  }
  const matches=Object.keys(states).filter(id=>pattern.test(id));
  return matches.length===1?matches[0]:"";
}
const SNAPMAKER_LAVA_SPOOL_FIELDS=[
  ["present","binary_sensor","filament_present"],
  ["official","binary_sensor","official_spool"],
  ["material","sensor","filament"],
  ["vendor","sensor","vendor"],
  ["color","sensor","color"],
  ["nozzleTemp","sensor","recommended_nozzle_temperature"],
  ["dryingTemp","sensor","drying_temperature"],
  ["tag","sensor","tag_manufactured"]
];
function snapmakerLavaSpoolSuffix(hass,config,i){
  const states=hass?.states||{};
  const pattern=new RegExp("^(?:sensor|binary_sensor)\\.slot_"+i+"_(?:filament_present|official_spool|filament|vendor|color|recommended_nozzle_temperature|drying_temperature|tag_manufactured)_lava(_[a-z0-9_]+)?$","i");
  const configured=new Set();
  for(const key of ["present","material","color","vendor","tag","official","nozzle_temp","drying_temp"]){
    const match=pattern.exec(String(config?.["tool"+i+"_"+key]||""));
    if(match)configured.add(match[1]||"");
  }
  if(configured.size===1)return [...configured][0];
  if(configured.size>1)return null;
  const groups=new Set(Object.keys(states).map(id=>pattern.exec(id)).filter(Boolean).map(match=>match[1]||""));
  return groups.size===1?[...groups][0]:null;
}
function snapmakerPrinterSpoolInfo(hass,config,i){
  const c=config||{},states=hass?.states||{};
  const suffix=snapmakerLavaSpoolSuffix(hass,c,i);
  const configKeys={present:"present",official:"official",material:"material",vendor:"vendor",color:"color",nozzleTemp:"nozzle_temp",dryingTemp:"drying_temp",tag:"tag"};
  const entities={},values={};
  for(const [field,domain,lavaField] of SNAPMAKER_LAVA_SPOOL_FIELDS){
    const configured=c["tool"+i+"_"+configKeys[field]];
    const lava=suffix===null?"":domain+".slot_"+i+"_"+lavaField+"_lava"+suffix;
    const entity=(configured&&states[configured])?configured:(lava&&states[lava])?lava:(configured||"");
    entities[field]=entity;
    values[field]=entity?states[entity]?.state:undefined;
  }
  const nativeInfo=snapmakerUniqueNativeEntity(hass,c,i,
    snapmakerNativeFilamentInfoPattern(i),["color","material","vendor","official"]);
  const nativePresent=snapmakerUniqueNativeEntity(hass,c,i,
    snapmakerNativeFilamentPresentPattern(i),["present"]);
  const nativeState=nativeInfo?states[nativeInfo]:null;
  const nativeAttrs=nativeState?.attributes||{};
  if(nativeInfo){
    entities.info=nativeInfo;
    if(!entities.material||!states[entities.material])entities.material=nativeInfo;
    if(!entities.color||!states[entities.color])entities.color=nativeInfo;
    if(!entities.vendor||!states[entities.vendor])entities.vendor=nativeInfo;
  }
  if(nativePresent&&(!entities.present||!states[entities.present]))
    entities.present=nativePresent;
  // A configured filament_info entity carries colour in its
  // state and material/vendor in attributes: never read that
  // state as material or brand.
  for(const field of ["material","vendor"])
    if(snapmakerNativeFilamentInfoPattern(i).test(entities[field]||""))
      values[field]=undefined;
  if(!snapmakerValidSpoolValue(values.material))values.material=nativeAttrs.type;
  if(!snapmakerValidSpoolValue(values.vendor))values.vendor=nativeAttrs.vendor;
  if(snapmakerSpoolColour(nativeState?.state))values.color=nativeState.state;
  else if(!snapmakerSpoolColour(values.color))values.color=nativeState?.state;
  const presentValue=values.present==="on"||values.present==="off"?values.present:
    nativePresent?states[nativePresent]?.state:values.present;
  const present=presentValue==="on"?true:presentValue==="off"?false:null;
  const tagState=entities.tag?states[entities.tag]:null;
  let uid="";
  for(const value of [tagState?.attributes?.card_uid,tagState?.attributes?.card_uids,tagState?.attributes?.uid,values.tag]){
    const tokens=snapmakerUidTokens(value);
    if(tokens.length&&snapmakerValidSpoolValue(value)){uid=tokens[0];break;}
  }
  const number=value=>{const n=Number(value);return snapmakerValidSpoolValue(value)&&Number.isFinite(n)?n:null;};
  return {
    present,
    material:snapmakerValidSpoolValue(values.material)?String(values.material).trim():"",
    vendor:snapmakerValidSpoolValue(values.vendor)?String(values.vendor).trim():"",
    color:snapmakerSpoolColour(values.color),
    nozzleTemp:number(values.nozzleTemp),
    dryingTemp:number(values.dryingTemp),
    subtype:snapmakerValidSpoolValue(nativeAttrs.sub_type??nativeAttrs.subtype)?
      String(nativeAttrs.sub_type??nativeAttrs.subtype).trim():"",
    official:values.official==="on"||nativeAttrs.official===true?true:
      values.official==="off"||nativeAttrs.official===false?false:null,
    uid,entities
  };
}
// v0.3.3-beta.10: chamber-light halo strength in 4 degrees from
// the real brightness of the configured light entity. Off or
// unavailable means no halo (never invented); on without a
// brightness attribute counts as degree 3.
function snapmakerLightLevel(hass,config){
  if(config?.show_light_halo===false)return 0;
  const id=config?.led_light_entity;
  const st=id?hass?.states?.[id]:null;
  if(!st||st.state!=="on")return 0;
  const b=Number(st.attributes?.brightness);
  if(!Number.isFinite(b)||b<=0)return 3;
  return Math.min(4,Math.max(1,Math.ceil((b/255)*4)));
}
function snapmakerLocale(lang){return {es:"es-ES",en:"en-US",fr:"fr-FR",de:"de-DE",it:"it-IT",pt:"pt-PT",nl:"nl-NL"}[lang]||"en-US";}
// v0.3.3-beta.15: travelling flow dots must contrast with the
// filament itself. Lightened dots vanished on white filament
// (user screenshot: printing white, tube looked still), while
// dark dots would vanish on black. Pick the direction by
// relative luminance and mix 80% toward black or white, keeping
// a hint of the filament hue for mid colours.
function snapmakerFlowColor(color){
  const m=/^#?([0-9a-fA-F]{6})$/.exec(String(color||"").trim());
  const rgb=m?[0,2,4].map(i=>parseInt(m[1].slice(i,i+2),16)):[128,128,128];
  const lin=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};
  const lum=0.2126*lin(rgb[0])+0.7152*lin(rgb[1])+0.0722*lin(rgb[2]);
  const target=lum>0.18?[17,17,17]:[255,255,255];
  return "#"+rgb.map((v,i)=>Math.round(v+(target[i]-v)*0.8).toString(16).padStart(2,"0")).join("");
}
// v0.3.3-beta.16: bed check parked by default. A stale VACÍA
// result (checked the night before, disc printed/placed later)
// claimed "Placa libre" with the disc on the plate. The standard
// camera cannot see the whole plate once the platform lowers, so
// it can only ever detect occupied; free needs an extra top
// inspection camera. Results also expire after 5 minutes and any
// print-state change after the check invalidates them.
function snapmakerBedCheckedAt(value,fallback){
  const text=String(value||"").trim();
  const m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})[ ,]+(\d{1,2}):(\d{2})(?::(\d{2}))?/.exec(text);
  if(m)return new Date(Number(m[3]),Number(m[2])-1,Number(m[1]),Number(m[4]),Number(m[5]),Number(m[6]||0)).getTime();
  const parsed=Date.parse(text);
  if(Number.isFinite(parsed))return parsed;
  const fb=Date.parse(fallback||"");
  return Number.isFinite(fb)?fb:NaN;
}
function translateEditor(root,lang){if(lang==="es")return;const dictionary={...Object.fromEntries(Object.entries(SNAPMAKER_V033_I18N).map(([k,v])=>[k,v.en])),...(CARD_EDITOR_I18N.en||{}),...(CARD_EDITOR_EXTRA_I18N.en||{}),...Object.fromEntries(Object.entries(SNAPMAKER_V021_I18N).map(([k,v])=>[k,v.en])),...(CARD_EDITOR_I18N[lang]||{}),...(CARD_EDITOR_EXTRA_I18N[lang]||{}),...Object.fromEntries(Object.entries(SNAPMAKER_V021_I18N).map(([k,v])=>[k,v[lang]||v.en]))};const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;while((node=walker.nextNode())){if(node.parentElement?.closest("style,script"))continue;let text=node.nodeValue;for(const [source,target] of Object.entries(dictionary).sort((a,b)=>b[0].length-a[0].length))text=text.split(source).join(target);node.nodeValue=text;}for(const element of root.querySelectorAll("[placeholder],[title],[aria-label]")){for(const attr of ["placeholder","title","aria-label"]){const original=element.getAttribute(attr);if(!original)continue;let translated=original;for(const [source,target] of Object.entries(dictionary).sort((a,b)=>b[0].length-a[0].length))translated=translated.split(source).join(target);if(translated!==original)element.setAttribute(attr,translated);}}}
function cardLanguage(config,hass){const selected=config?.language||"auto";const supported=["es","en","fr","de","it","pt","nl"];if(selected!=="auto")return supported.includes(selected)?selected:"en";const detected=(hass?.language||navigator.language||"en").toLowerCase().split(/[-_]/)[0];return supported.includes(detected)?detected:"en";}
function cardTranslate(text,language){if(language==="es")return text;const map={...Object.fromEntries(Object.entries(SNAPMAKER_V033_I18N).map(([k,v])=>[k,v.en])),...CARD_I18N.en,...Object.fromEntries(Object.entries(SNAPMAKER_V021_I18N).map(([k,v])=>[k,v.en])),...(CARD_I18N[language]||{}),...Object.fromEntries(Object.entries(SNAPMAKER_V033_I18N).map(([k,v])=>[k,v[language]||v.en])),...(CARD_EXTRA_I18N[language]||{}),...Object.fromEntries(Object.entries(SNAPMAKER_V021_I18N).map(([k,v])=>[k,v[language]||v.en]))};const keys=Object.keys(map).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));return String(text).replace(new RegExp(keys.join("|"),"g"),match=>map[match]||match);}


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
 liveCameras:{es:"Cámaras en directo",en:"Live cameras",fr:"Caméras en direct",de:"Live-Kameras",it:"Telecamere live",pt:"Câmaras ao vivo",nl:"Live camera's"},
 addCamera:{es:"Añadir cámara",en:"Add camera",fr:"Ajouter une caméra",de:"Kamera hinzufügen",it:"Aggiungi telecamera",pt:"Adicionar câmara",nl:"Camera toevoegen"},
 cameraName:{es:"Nombre (opcional)",en:"Name (optional)",fr:"Nom (facultatif)",de:"Name (optional)",it:"Nome (facoltativo)",pt:"Nome (opcional)",nl:"Naam (optioneel)"},
 removeCamera:{es:"Quitar cámara",en:"Remove camera",fr:"Retirer la caméra",de:"Kamera entfernen",it:"Rimuovi telecamera",pt:"Remover câmara",nl:"Camera verwijderen"},
 cameraReady:{es:"Lista",en:"Ready",fr:"Prête",de:"Bereit",it:"Pronta",pt:"Pronta",nl:"Klaar"},
 cameraReadyMessage:{es:"La impresora está lista",en:"Printer is ready",fr:"L’imprimante est prête",de:"Drucker ist bereit",it:"La stampante è pronta",pt:"A impressora está pronta",nl:"Printer is klaar"},
 cameraLayer:{es:"Capa",en:"Layer",fr:"Couche",de:"Schicht",it:"Strato",pt:"Camada",nl:"Laag"},
 cameraUnavailable:{es:"No disponible",en:"Unavailable",fr:"Indisponible",de:"Nicht verfügbar",it:"Non disponibile",pt:"Indisponível",nl:"Niet beschikbaar"},
 cameraRemaining:{es:"Quedan",en:"Remaining",fr:"Restant",de:"Verbleibend",it:"Rimanente",pt:"Restante",nl:"Resterend"},
 cameraEta:{es:"Fin",en:"Finish",fr:"Fin",de:"Ende",it:"Fine",pt:"Fim",nl:"Einde"},
 cameraBed:{es:"Cama",en:"Bed",fr:"Plateau",de:"Bett",it:"Piano",pt:"Mesa",nl:"Bed"},
 cameraHotend:{es:"Cabezal",en:"Toolhead",fr:"Tête",de:"Kopf",it:"Testina",pt:"Cabeça",nl:"Kop"},
 cameraZoomHint:{es:"Rueda, pellizco o doble toque para zoom",en:"Wheel, pinch or double-tap to zoom",fr:"Molette, pincement ou double toucher pour zoomer",de:"Rad, Pinch oder Doppeltippen zum Zoomen",it:"Rotella, pizzico o doppio tocco per zoomare",pt:"Roda, pinça ou toque duplo para ampliar",nl:"Wiel, knijpen of dubbeltikken om te zoomen"},
 enlargeCamera:{es:"Ampliar cámara",en:"Enlarge camera",fr:"Agrandir la caméra",de:"Kamera vergrößern",it:"Ingrandisci telecamera",pt:"Ampliar câmara",nl:"Camera vergroten"},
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
const SNAPMAKER_U1_PHOTO_CUTOUT="data:image/webp;base64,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NpB1h4GwtipAJz5fdAGd+AwzDYZGPr7psI2XadbxIuyep41o5uHW4jMPtxafSla7sA1k3WEbiIrBOAi7yjYIu8o2UIOusg2u1jzGwVLHZxx0fNaBv+k//vvvv//++++///7777///vvvv//++++///7777///vvvv//++++///7777///vvvv//++++///7777///vvvv//++++///7777///vvfYYd5sNTx13nc9w3mqi3GgWI4jANZ3/Qf//3333///ffff/83zkcqNxkHBc3y2AY51Wyxj/siG/tgfUcgf2HZZR+wj8D6jiSCrG/6j//++78uBUeXhY2taJYlgV3cd0ajLfAfu7jtvkZbgB2mcdt9dQxFpI+K42nkG9r4gj6+oZAbJyt1fMM0bryvzYUZkWncF4i95QE4DNVqG9GD9r0Tg28YptVPoodH519td6BNH4+tRBtIQwXP/y4fmuTopQ29Gfw/uM6/l49sSdFLG6wzT7QyOQN8TNu27muHtqYopg3v6d5K8QzkMeaCdmLXZIrGWrmftjvopnUcIkadKeQEnr5aSaFImxA0qEqXdr6HiMmmeRprZYsibQrRwCrRdiKIiKGzNvAn2iYdDaxCie0MEZ8WBlgh0jIP2fQf//33H/8YAgBWUDggRjsAABB5AZ0BKiADlAI+YTCVR6QjIiEiM5oIgAwJaW734R6TvTtirw/7/mBf9O0K7f/0uB1l0XifO9/0LWvzHnAsn/g/4WrcRNe3/NeJDMh0T/nP0JenvxR+lP5h9yA6oz0HemI8oDVJvVn+m9NXlN+t+3f1L/Hfrn9F+Z/+E5+vXXbv/d/sP64/9b/M/tF6c/KP+69Q72p/tuAv2X/Yegj7bfWP+B/gfyr9Q//b9F/sZ/4P8f8AX8z/rv/L9eP9X43H0X/pewP/Mf8D/6/2M+HX+//9v+l/yv7S++b89/2P7M/3v5GP5v/cf+//deFY/dAbThOJ+SQSjk2XT6DxKAWSLxHwDgUAHH7p5x0W/QVCfJ+4or/+6BDNvc73GrEg24o+wn61e6zh9iblD/eLSep1cGQgXCPgXCPhTaI0YkNIpJEGYtay67/F9DUiDRbuFP7n4RyxtyGtUNaGM4sOXwQKdOuJ+SQSjk3COuj5kszW4mqgRmcSAH6Mb/949H5QrW2G0WwJob+da3i0nrOH2JuUP94Erifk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";
function snapmakerAdaptiveRemaining(samples,progress,now=Date.now()){
  const rows=(Array.isArray(samples)?samples:[]).filter(x=>Number.isFinite(x?.t)&&Number.isFinite(x?.progress)&&x.t>=now-15*60000&&x.t<=now);
  if(rows.length<2||progress>=100)return null;
  const first=rows[0],last=rows[rows.length-1];
  const minutes=(last.t-first.t)/60000,delta=last.progress-first.progress;
  if(minutes<1||delta<=0)return null;
  return Math.max(0,(100-progress)/(delta/minutes));
}

// Live cameras (beta.20): live_cameras is a list of camera entity
// IDs or {entity, name} objects. The legacy single live_camera
// keeps working untouched and is merged in if not already listed.
function snapmakerLiveCameras(config){
  const out=[];const seen=new Set();
  const add=(entity,name)=>{
    entity=String(entity||"").trim();
    if(!/^camera\.[a-z0-9_]+$/i.test(entity)||seen.has(entity))return;
    seen.add(entity);out.push({entity,name:String(name||"").trim()});
  };
  if(Array.isArray(config?.live_cameras))for(const item of config.live_cameras){
    if(typeof item==="string")add(item,"");
    else if(item&&typeof item==="object")add(item.entity,item.name);
  }
  add(config?.live_camera,"");
  return out;
}
// Beta.25: with the companion integration, the chamber camera
// comes from the integration itself (authenticated snapshot
// proxy), so no camera entity has to be configured and a legacy
// MJPEG Snapmaker camera whose stream died is replaced by it.
// Other explicitly configured cameras stay untouched.
function snapmakerOwnCameraEntity(hass){
  for(const [id,state] of Object.entries(hass?.states||{})){
    if(!id.startsWith("camera."))continue;
    if(hass?.entities?.[id]?.platform==="snapmaker_u1_sergey08")return id;
  }
  return "";
}
function snapmakerEffectiveLiveCameras(config,hass){
  const configured=snapmakerLiveCameras(config);
  const proxy=snapmakerEffectiveIntegrationProxyBase(config,hass);
  if(!proxy)return configured;
  const own=snapmakerOwnCameraEntity(hass);
  const isLegacySnapmakerMjpeg=cam=>{
    const state=hass?.states?.[cam.entity];
    const platform=hass?.entities?.[cam.entity]?.platform;
    const label=cam.entity+" "+(state?.attributes?.friendly_name||"");
    return platform==="mjpeg"&&/snapmaker|\bu1\b/i.test(label);
  };
  const replaceable=configured.some(cam=>cam.entity===own||isLegacySnapmakerMjpeg(cam));
  if(configured.length&&!replaceable)return configured;
  const rest=configured.filter(cam=>cam.entity!==own&&!isLegacySnapmakerMjpeg(cam));
  return [{entity:own,name:"",integration:true,proxy},...rest];
}
// Printer screen detection (v0.3.2-beta.6, fixed beta.7): the
// Ingress touch screen is detected from the real Home Assistant
// panel registry (hass.panels), never from a guessed slug. Real
// panel shapes vary: add-on Ingress panels carry
// component_name "ingress", panel_iframe "iframe", and the
// hass_ingress integration registers through panel_custom, so its
// panels arrive as component_name "custom" with the ingress
// element in config._panel_custom (beta.6 filtered those out and
// the panel was never detected). A panel whose path, title or
// config names the printer and which carries Ingress evidence
// yields /api/ingress/<panel>/screen/. The screen camera is
// detected from GUI camera entities. Both options are offered
// in the editor and in the block switch; the user picks.
function snapmakerIngressTouchCandidates(hass){
  const out=[];const seen=new Set();
  const panels=Array.isArray(hass?.panels)
    ?hass.panels.map(panel=>[panel?.url_path,panel])
    :Object.entries(hass?.panels||{});
  for(const [key,panel] of panels){
    if(!panel||typeof panel!=="object")continue;
    const urlPath=String(panel.url_path||key||"").trim().replace(/^\/+|\/+$/g,"");
    const slug=urlPath.split("/")[0];
    const title=String(panel.title||panel.sidebar_title||"");
    const component=String(panel.component_name||"");
    const config=(panel.config&&typeof panel.config==="object")?panel.config:{};
    const custom=(config._panel_custom&&typeof config._panel_custom==="object")?config._panel_custom:{};
    if(!/^[A-Za-z0-9_-]+$/.test(slug))continue;
    const ingressEvidence=/ingress|iframe/i.test(component)
      ||/ingress/i.test(String(custom.name||"")+" "+String(custom.module_url||custom.js_url||""))
      ||typeof config.ingress==="string"&&config.ingress.trim()!==""
      ||/ingress/i.test(String(panel.name||""));
    if(!ingressEvidence)continue;
    const identity=[urlPath,title,config.ingress,custom.name].filter(v=>typeof v==="string").join(" ");
    if(!/snapmaker|fluidd|mainsail|moonraker|\bu1\b/i.test(identity))continue;
    const url="/api/ingress/"+slug+"/screen/";
    if(seen.has(url))continue;
    seen.add(url);out.push({panel:slug,title:title||slug,url});
  }
  return out;
}
// Companion integration (snapmaker_u1_sergey08): its connection
// entity carries attributes.proxy_base="/api/snapmaker_u1_sergey08/
// <entry_id>/" and the proxy mirrors the Moonraker routes this card
// already requests through Ingress (screen/, server/, printer/).
// Exactly one distinct base auto-detects; several are ambiguous and
// never auto-picked (pin one with integration_proxy_base). The
// route is authenticated by Home Assistant itself, so requests go
// through hass.fetchWithAuth and no Ingress session is created.
const SNAPMAKER_INTEGRATION_PROXY_RE=/^\/api\/snapmaker_u1_sergey08\/[A-Za-z0-9_-]+\/$/;
function snapmakerIntegrationProxyBases(hass){
  const bases=new Set();
  for(const state of Object.values(hass?.states||{})){
    const base=state?.attributes?.proxy_base;
    if(typeof base==="string"&&SNAPMAKER_INTEGRATION_PROXY_RE.test(base))bases.add(base);
  }
  return [...bases].sort();
}
function snapmakerIntegrationProxyBase(hass){
  const bases=snapmakerIntegrationProxyBases(hass);
  return bases.length===1?bases[0]:"";
}
function snapmakerConfiguredIntegrationProxyBase(config){
  const raw=String(config?.integration_proxy_base||"").trim();
  return SNAPMAKER_INTEGRATION_PROXY_RE.test(raw)?raw:"";
}
function snapmakerEffectiveIntegrationProxyBase(config,hass){
  return snapmakerConfiguredIntegrationProxyBase(config)
    ||snapmakerIntegrationProxyBase(hass);
}
function snapmakerIsIntegrationProxyUrl(url){
  return typeof url==="string"&&url.startsWith("/api/snapmaker_u1_sergey08/");
}
function snapmakerIsLegacyIngressTouchUrl(url){
  return typeof url==="string"&&/^\/api\/(?:ingress|hassio_ingress)\//.test(url);
}
function snapmakerControllableScreenEnabled(config,hass){
  const c=config||{};
  if(c.show_controllable_screen===false||c.show_ingress_touch_screen===false)return false;
  if(c.show_controllable_screen===true||c.show_ingress_touch_screen===true)return true;
  // Beta.8: controllable screen is the default whenever a saved
  // Ingress route exists or exactly one printer panel is detected.
  // Explicit false above still parks it and keeps the GUI camera.
  // The companion integration counts the same way: a pinned or
  // uniquely detected proxy base enables it by default.
  const raw=String(c.touch_screen_url||"").trim();
  if(/^\/[A-Za-z0-9._~!$&'()*+,;=:@%/-]*$/.test(raw)&&!raw.startsWith("//"))return true;
  if(snapmakerEffectiveIntegrationProxyBase(c,hass))return true;
  return snapmakerIngressTouchCandidates(hass).length===1;
}
function snapmakerGuiCameraCandidates(hass){
  return Object.entries(hass?.states||{})
    .filter(([id,state])=>id.startsWith("camera.")&&/gui/i.test(id+" "+(state?.attributes?.friendly_name||""))&&/snapmaker|\bu1\b|printer|impresora/i.test(id+" "+(state?.attributes?.friendly_name||"")))
    .map(([id,state])=>({entity:id,name:state?.attributes?.friendly_name||id,available:!["unknown","unavailable"].includes(state?.state)}))
    .sort((a,b)=>Number(b.available)-Number(a.available)||a.entity.localeCompare(b.entity));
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
    this._controlArmedUntil=0;
    this._screenSource=undefined;
    this._previewOpen=undefined;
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
    for(const cam of snapmakerEffectiveLiveCameras(c,hass))if(cam.entity)ids.add(cam.entity);
    for(let tool=0;tool<4;tool++){const tempId=this.resolveToolTemperatureEntity(tool);if(tempId)ids.add(tempId);}
    if(c.show_spoolman_inventory===true)for(const id of Object.keys(hass.states))if(/^sensor\.spoolman_spool_\d+(?:_color_hex|_filament_name|_vendor)?$/.test(id))ids.add(id);
    // Beta.22: tag UID / Spoolman identity and the open spool
    // properties panel must refresh with real HA data.
    for(const id of Object.keys(hass.states))if(/^sensor\.spoolman_spool_\d+(?:_(?:extra_card_uids|filament_name|vendor|material|color_hex|location|lot_nr|comment|price))?$/.test(id)||/^(?:sensor|binary_sensor)\.slot_[0-3]_(?:filament_present|official_spool|filament|vendor|color|recommended_nozzle_temperature|drying_temperature|tag_manufactured)_lava(?:_|$)/.test(id)||/^sensor\.[a-z0-9_]*_e[0-3]_filament_info$/i.test(id)||/^binary_sensor\.[a-z0-9_]*_e[0-3]_filament$/i.test(id))ids.add(id);
    // Companion integration: its connection entity is not in the
    // card config, so watch proxy_base entities in the new and the
    // previous hass; appearing, changing or vanishing re-renders.
    for(const source of [hass,this._lastHass])
      for(const [id,state] of Object.entries(source?.states||{}))
        if(SNAPMAKER_INTEGRATION_PROXY_RE.test(String(state?.attributes?.proxy_base||""))
          ||state?.attributes?.snapmaker_u1_timelapse_default===true)ids.add(id);
    const language=cardLanguage(c,hass);
    const themeSignature=JSON.stringify([hass.themes?.darkMode,hass.themes?.theme,hass.themes?.themes?.[hass.themes?.theme]]);
    const changed=!this._lastHass||this._lastLanguage!==language||this._lastThemeSignature!==themeSignature||[...ids].some(id=>this._lastHass.states?.[id]!==hass.states?.[id]);
    this._lastHass=hass;
    this._lastLanguage=language;
    this._lastThemeSignature=themeSignature;
    // v0.3.3-beta.10: light at 100% also when the printer is
    // switched on outside this card, as long as the card is open
    // to see the off->on transition. Guaranteeing it with the
    // panel closed needs a Home Assistant automation (documented
    // in the release notes); a frontend card cannot run then.
    const powerEntityNow=this.resolvePowerSwitchEntity();
    const powerStateNow=powerEntityNow?hass.states?.[powerEntityNow]?.state:undefined;
    if(this._lastPowerState==="off"&&powerStateNow==="on"&&c.led_light_entity&&
       c.led_full_on_power_on!==false&&!this.preview){
      this._ledFullPendingUntil=Date.now()+180000;
    }
    if(powerStateNow==="on"||powerStateNow==="off")this._lastPowerState=powerStateNow;
    this.maybeApplyLedFullOnPowerOn();
    // v0.3.3-beta.13: the chamber-light beam refreshes in place on
    // every hass update, even while the embedded touch screen pauses
    // full re-renders to protect its iframe. Turning the light on
    // used to leave the beam stale until some tap forced a render.
    this.updateLightHaloDom();
    if(changed&&!this.touchScreenActive(hass))this.render();
  }
  connectedCallback() {
    if(!this._controlVisibilityHandler){
      this._controlVisibilityHandler=()=>{
        if(document.hidden){this.stopControlScreenPolling?.();this.disarmControlScreen?.();}
        else if(this.config&&this._hass)this.render();
      };
      document.addEventListener("visibilitychange",this._controlVisibilityHandler);
    }
    if(!this._energyRefreshTimer)this._energyRefreshTimer=setInterval(()=>{if(this.config&&this._hass&&!this.touchScreenActive(this._hass))this.render();},10000);
    if(!this._cameraRefreshTimer)this._cameraRefreshTimer=setInterval(()=>{
      this.refreshIntegrationCamera?.();
      const img=this.shadowRoot?.querySelector(".camera-panel img.camera-image");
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
    this.stopSpoolScan?.();
    this.stopControlScreenPolling?.();this.disarmControlScreen?.();
    if(this._controlBlobUrl){URL.revokeObjectURL(this._controlBlobUrl);this._controlBlobUrl="";}
    if(this._controlVisibilityHandler){document.removeEventListener("visibilitychange",this._controlVisibilityHandler);this._controlVisibilityHandler=null;}
    this.cleanupTouchScreenSession();
    if(this._fullscreenRenderListener){document.removeEventListener("fullscreenchange",this._fullscreenRenderListener);this._fullscreenRenderListener=null;}
    if(this._cameraRefreshTimer){clearInterval(this._cameraRefreshTimer);this._cameraRefreshTimer=null;}
    if(this._integrationCameraBlobUrl){URL.revokeObjectURL(this._integrationCameraBlobUrl);this._integrationCameraBlobUrl="";}
    if(this._energyRefreshTimer){clearInterval(this._energyRefreshTimer);this._energyRefreshTimer=null;}
  }
  getCardSize() { return 5; }
  static getStubConfig() { return {}; }
  static getConfigElement() { return document.createElement("snapmaker-u1-card-editor"); }
  read(id) { return this._hass?.states?.[id]?.state ?? "unavailable"; }
  esc(value) { return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
  // Light at 100% when switching the printer on from this card
  // (beta.20). The pending flag is only set by the power button in
  // this card; opening the panel or switching on elsewhere never
  // fires a service. The light entity is usually unavailable while
  // the printer boots, so the order stays pending (max 3 minutes)
  // until the entity answers on/off, then fires once. Without a
  // configured light entity nothing happens.
  // Update only the chamber-light beam classes/opacity in the
  // existing DOM (photo, classic diagram, mini). Never re-renders,
  // so an open Ingress touch-screen iframe is not reloaded and a
  // running print is untouched. Returns false before first render.
  updateLightHaloDom(){
    if(!this.shadowRoot||!this.config)return false;
    const level=snapmakerLightLevel(this._hass,this.config);
    let updated=false;
    for(const wrap of this.shadowRoot.querySelectorAll(".u1-photo-wrap")){
      for(let i=0;i<=4;i++)wrap.classList.toggle("light-halo-"+i,i===level);
      wrap.dataset.lightLevel=String(level);
      updated=true;
    }
    for(const beam of this.shadowRoot.querySelectorAll(".classic-chamber-light")){
      beam.setAttribute("opacity",String([0,.14,.24,.36,.5][level]));
      updated=true;
    }
    for(const wrap of this.shadowRoot.querySelectorAll(".mini-photo-wrap")){
      for(let i=0;i<=4;i++)wrap.classList.toggle("mini-light-halo-"+i,i===level);
      wrap.dataset.lightLevel=String(level);
      updated=true;
    }
    return updated;
  }
  maybeApplyLedFullOnPowerOn(){
    if(!this._ledFullPendingUntil||this._ledFullApplying)return;
    if(Date.now()>this._ledFullPendingUntil){this._ledFullPendingUntil=0;return;}
    const c=this.config||{};
    const ledEntity=c.led_light_entity;
    if(!ledEntity){this._ledFullPendingUntil=0;return;}
    const powerEntity=this.resolvePowerSwitchEntity();
    const powerState=powerEntity?this._hass?.states?.[powerEntity]?.state:"unavailable";
    if(powerState==="off"){this._ledFullPendingUntil=0;return;}
    const ledState=this._hass?.states?.[ledEntity]?.state;
    if(!["on","off"].includes(ledState))return;
    this._ledFullPendingUntil=0;this._ledFullApplying=true;
    (async()=>{try{await this._hass.callService("light","turn_on",{entity_id:ledEntity});await this._hass.callService("light","turn_on",{entity_id:ledEntity,brightness_pct:100});}catch(error){console.error("Snapmaker LED full-on after power-on failed",error);}finally{this._ledFullApplying=false;}})();
  }
  // Configured power switch first. When the config has none (a fresh
  // mini card added from the picker never got one: auto-detection did
  // not look for it), fall back to a strict, unambiguous auto-detect so
  // the power button still appears: exactly one switch whose id clearly
  // names the 3D printer power, in a config that already points at
  // Snapmaker/Lava/U1 entities. Ambiguous or absent means no button,
  // never a guessed switch.
  // Optional power button (beta.4): not everyone has a smart plug.
  // Shown by default only when a switch is configured or unambiguously
  // auto-detected; show_power_button:false hides it even with a switch,
  // and true never invents a button without an entity.
  // Klipper/Moonraker names the four hotends extruder, extruder1,
  // extruder2, extruder3 (T0-T3), while this card's config keys are
  // extruder1_temperature..extruder4_temperature (also T0-T3). The
  // pre-v0.3.1 auto-detection matched the config number to the
  // entity number, shifting every head by one: a fresh mini card
  // showed the parked T3 temperature while T2 was printing at
  // 220 C. When the configured entity is exactly that shifted
  // Klipper name and the correct sibling entity exists, read the
  // correct one; any other configured entity is used untouched.
  resolveToolTemperatureEntity(tool){
    const configured=this.config?.["extruder"+(tool+1)+"_temperature"]||"";
    const match=String(configured).match(/^sensor\.extruder(\d)_temperature(.*)$/);
    if(match&&Number(match[1])===tool+1){
      const corrected="sensor.extruder"+(tool===0?"":tool)+"_temperature"+match[2];
      if(this._hass?.states?.[corrected])return corrected;
    }
    return configured;
  }
  powerButtonVisible(powerEntity){
    return Boolean(powerEntity)&&this.config?.show_power_button!==false;
  }
  // Print speed presets (v0.3.4-beta.1): one optional number entity
  // (Moonraker speed factor, percent). Configured wins; otherwise a
  // single unambiguous number.*speed_factor* in a Snapmaker config.
  // Ambiguous or absent means no controls, never a guessed entity.
  resolveSpeedFactorEntity(){
    const c=this.config||{};
    if(c.speed_factor_entity)return c.speed_factor_entity;
    const states=this._hass?.states||{};
    const configured=Object.values(c).filter(v=>typeof v==="string");
    if(!configured.some(v=>/snapmaker|lava|u1_/i.test(v)))return "";
    const matches=Object.keys(states).filter(id=>id.startsWith("number.")&&/speed_factor/.test(id));
    const scoped=matches.filter(id=>/snapmaker|u1/.test(id));
    if(scoped.length===1)return scoped[0];
    return matches.length===1?matches[0]:"";
  }
  speedControlsHtml(lang,printing,paused,mini=false){
    if(this.config?.show_speed_controls===false||(!printing&&!paused))return "";
    const entity=this.resolveSpeedFactorEntity();
    const raw=entity?this._hass?.states?.[entity]?.state:"";
    const current=Number(raw);
    if(!entity||!Number.isFinite(current))return "";
    const armed=this._speedArm&&this._speedArm.until>Date.now()?this._speedArm.value:null;
    const label=snapmakerText("Velocidad",lang,"Speed");
    const buttons=[50,75,100].map(value=>{
      const active=Math.abs(current-value)<0.5;
      const confirming=armed===value;
      const text=confirming?snapmakerText("Confirmar",lang,"Confirm")+" "+value+"%":value+"%";
      const title=confirming?snapmakerText("Toca otra vez para confirmar",lang,"Tap again to confirm"):label+" "+value+"%";
      return `<button type="button" class="${mini?"mini-speed-action":"speed-action"}${active?" active":""}${confirming?" confirming":""}" data-speed-value="${value}" aria-pressed="${active}" title="${this.esc(title)}" ${active&&!confirming?"disabled":""}>${text}</button>`;
    }).join("");
    return `<div class="${mini?"mini-speed-controls":"speed-controls"}" data-speed-entity="${this.esc(entity)}" data-speed-current="${current}"><span class="${mini?"mini-speed-label":"speed-label"}">${this.esc(label)}${[50,75,100].some(v=>Math.abs(current-v)<0.5)?"":" · "+Math.round(current)+"%"}</span><div class="${mini?"mini-speed-buttons":"speed-buttons"}">${buttons}</div></div>`;
  }
  bindSpeedControls(lang){
    for(const button of this.shadowRoot.querySelectorAll("button[data-speed-value]")){
      button.addEventListener("click",async()=>{
        if(button.disabled||this._commandPending)return;
        const value=Number(button.dataset.speedValue);
        const entity=this.resolveSpeedFactorEntity();
        if(!entity||![50,75,100].includes(value))return;
        // Two-tap guard against accidental touches: first tap arms
        // the preset for a few seconds, second tap applies it.
        if(!this._speedArm||this._speedArm.value!==value||this._speedArm.until<=Date.now()){
          this._speedArm={value,until:Date.now()+4000};
          this.render();
          setTimeout(()=>{if(this._speedArm?.value===value&&this._speedArm.until<=Date.now()){this._speedArm=null;if(this.isConnected)this.render();}},4100);
          return;
        }
        this._speedArm=null;this._commandPending=true;button.disabled=true;
        try{await this._hass.callService("number","set_value",{entity_id:entity,value});}
        catch(error){console.error("Snapmaker U1 speed control failed",error);window.alert(snapmakerText("No se pudo cambiar la velocidad. Revisa la conexión de la impresora.",lang,"Could not change the speed. Check the printer connection."));}
        finally{this._commandPending=false;if(this.isConnected)this.render();}
      });
    }
  }
  // Firmware version (v0.3.2): no companion integration and no new
  // required entity. Resolution order: a configured or
  // unambiguously auto-detected firmware entity (a sensor whose
  // state is the version, or an update entity with
  // installed_version), then the Home Assistant device registry
  // sw_version of the printer device behind the configured
  // entities (Lava/U1 Companion sets it; Moonraker's own device
  // does not). The device value refreshes when that integration
  // reloads, so a configured live entity always wins. Missing or
  // ambiguous means no firmware line at all, never an invented
  // version; show_firmware:false hides it.
  resolveFirmwareVersion(){
    const c=this.config||{};
    if(c.show_firmware===false)return "";
    const states=this._hass?.states||{};
    const clean=value=>{
      const text=String(value??"").trim();
      return /^[A-Za-z0-9][A-Za-z0-9.+_-]{0,39}$/.test(text)&&!["unknown","unavailable","none","on","off"].includes(text.toLowerCase())?text:"";
    };
    let entityId=c.firmware_entity||"";
    if(!entityId){
      const matches=Object.keys(states).filter(id=>/^(sensor|update)\./.test(id)&&/(snapmaker|lava|u1)/i.test(id)&&/(firmware|software_version)/i.test(id)&&!/card/i.test(id));
      if(matches.length===1)entityId=matches[0];
    }
    if(entityId&&states[entityId]){
      const attrs=states[entityId].attributes||{};
      const fromEntity=clean(attrs.installed_version)||clean(attrs.firmware_version)||clean(attrs.version)||clean(states[entityId].state);
      if(fromEntity)return fromEntity;
    }
    const entities=this._hass?.entities||{},devices=this._hass?.devices||{};
    const seen=new Set(),versions=[];
    for(const id of [c.exception_sensor,c.active_tool,c.print_state,c.printer_state,c.update_available_sensor,...Object.values(c).filter(v=>typeof v==="string")]){
      const deviceId=entities[id]?.device_id;
      if(!deviceId||seen.has(deviceId))continue;
      seen.add(deviceId);
      const device=devices[deviceId];
      const version=clean(device?.sw_version);
      if(!version)continue;
      const identity=[device.manufacturer,device.model,device.name].join(" ");
      if(/moonraker/i.test(identity)&&!/snapmaker/i.test(identity))continue;
      versions.push({version,score:(/snapmaker/i.test(identity)?2:0)+(/\bu1\b|lava/i.test(identity)?1:0)});
    }
    versions.sort((a,b)=>b.score-a.score);
    return versions.length?versions[0].version:"";
  }
  firmwareHtml(lang,className){
    const version=this.resolveFirmwareVersion();
    if(!version)return "";
    const label=snapmakerText("Versión de firmware",lang,"Firmware version");
    return `<div class="${className}" data-firmware-version="${this.esc(version)}" title="${this.esc(label)}">Firmware ${this.esc(version)}</div>`;
  }
  // Embedded touch screen (v0.3.2-beta.4): the extended firmware
  // serves the real touch UI at /screen/ on the printer, which an
  // Ingress panel can proxy under the Home Assistant origin (for
  // example /api/ingress/<panel>/screen/). Only a same-origin path
  // is accepted, so there is no mixed content and no printer
  // address or panel slug is hard-coded; empty hides the block.
  // This replaces the beta.2/3 buttons under the camera.
  configuredTouchScreenUrl(){
    const raw=String(this.config?.touch_screen_url||"").trim();
    return /^\/[A-Za-z0-9._~!$&'()*+,;=:@%/-]*$/.test(raw)&&!raw.startsWith("//")?raw:"";
  }
  detectedTouchScreenUrl(){
    const candidates=snapmakerIngressTouchCandidates(this._hass);
    return candidates.length===1?candidates[0].url:"";
  }
  integrationProxyBase(){
    return snapmakerEffectiveIntegrationProxyBase(this.config,this._hass);
  }
  // Priority: the companion integration proxy migrates a saved
  // legacy Ingress touch_screen_url automatically (beta.1 kept the
  // explicit path, so dashboards configured before the integration
  // existed stayed on the removed panel). A non-Ingress explicit
  // path still wins; then the detected Ingress panel. The
  // integration base + "screen/" keeps historyBaseUrl() (which
  // strips /screen/) and controlScreenBaseUrl() route-identical.
  touchScreenUrl(){
    const configured=this.configuredTouchScreenUrl();
    const proxy=this.integrationProxyBase();
    if(proxy&&(!configured||snapmakerIsLegacyIngressTouchUrl(configured)))
      return proxy+"screen/";
    if(configured)return configured;
    if(proxy)return proxy+"screen/";
    return this.detectedTouchScreenUrl();
  }
  integrationProxyInUse(){
    return snapmakerIsIntegrationProxyUrl(this.touchScreenUrl());
  }
  // Single fetch entry for Moonraker routes. Integration proxy:
  // authenticated through hass.fetchWithAuth (same-origin fetch
  // fallback), no Ingress cookie or panel-token rewriting.
  // Ingress keeps the exact previous behaviour.
  async fetchMoonraker(url,options={}){
    const init={credentials:"same-origin",cache:"no-store",...options};
    if(snapmakerIsIntegrationProxyUrl(url)){
      if(typeof this._hass?.fetchWithAuth==="function")
        return this._hass.fetchWithAuth(url,init);
      return fetch(url,init);
    }
    return fetch(this.haIngressFetchUrl(url),init);
  }
  touchScreenAspectRatio(){
    const value=Number(this.config?.touch_screen_aspect_ratio);
    return Number.isFinite(value)&&value>=20&&value<=200?value:60;
  }
  // Controllable screen (v0.3.4-beta.3 prototype, Ivan's choice):
  // snapshot + touch through the existing hass_ingress panel,
  // no iframe. Opt-in only; the legacy parked-iframe opt-in also
  // enables this source so saved touch config keeps working, and
  // printer_screen_source:"touch" is read as "control".
  ingressTouchEnabled(){
    return snapmakerControllableScreenEnabled(this.config,this._hass);
  }
  controllableScreenEnabled(){return this.ingressTouchEnabled();}
  printerScreenSource(){
    if(!this.ingressTouchEnabled()||!this.touchScreenUrl())return "camera";
    // Only the explicit error fallback can temporarily show GUI;
    // saved camera/touch choices migrate to controllable by default.
    return this._screenSource==="camera"?"camera":"control";
  }
  controlScreenBaseUrl(){
    const url=this.touchScreenUrl();
    if(!url)return "";
    return url.replace(/\/(?:snapshot|touch)\/?$/,"/").replace(/\/?$/,"/");
  }
  controlScreenSnapshotUrl(){const b=this.controlScreenBaseUrl();return b?b+"snapshot":"";}
  controlScreenTouchUrl(action,x,y){
    const b=this.controlScreenBaseUrl();if(!b)return "";
    return b+"touch?a="+encodeURIComponent(action)+"&x="+Math.round(x)+"&y="+Math.round(y);
  }
  controlScreenIsAdmin(){return this._hass?.user?.is_admin===true;}
  controlScreenArmed(){return this.controlScreenIsAdmin()&&Number(this._controlArmedUntil||0)>Date.now();}
  controlScreenCoords(event,rect){
    const width=Number(this._controlNaturalWidth)||480;
    const height=Number(this._controlNaturalHeight)||320;
    const clamp=(v,max)=>Math.max(0,Math.min(max-1,Math.round(v)));
    return {
      x:clamp((Number(event.clientX)-rect.left)/Math.max(1,rect.width)*width,width),
      y:clamp((Number(event.clientY)-rect.top)/Math.max(1,rect.height)*height,height)
    };
  }
  // Ingress session handling (beta.9, corrected after reading the
  // real addon-iframe-card and hass_ingress sources line by line):
  // beta.8 called window.__ingressSession for /api/ingress/ paths,
  // but that global is the Supervisor (hassio) session manager.
  // hass_ingress has its own: window.__haIngressSession, websocket
  // ha-ingress/session + ha-ingress/validate_session, user cookie
  // ha_ingress_session on path /api/ingress/. The panel token is
  // separate: the panel element requests /api/ingress/<token>/...
  // and the backend redirects to the named panel path while
  // setting its ingress_token cookie. Beta.4 fetched the named
  // path directly and wrote the user session into ingress_token,
  // so Android got the panel redirect HTML instead of the PNG.
  // Without the user cookie the
  // backend redirects the iframe to the panel route and the frame
  // sits on the HA "Loading..." splash (Ivan, mobile, beta.8).
  // addon-iframe-card itself does NOT create a session for
  // /api/ingress/ URLs (its _fixConfig only treats hassio paths
  // and add-on slugs as ingress); it only runs _fixAppShow, whose
  // partial-panel-resolver preload makes the panel element create
  // the ha-ingress cookie as a side effect. We create the cookie
  // directly, exactly like the panel element does, and keep the
  // _fixAppShow preload verbatim as a fallback. Supervisor paths
  // (/api/hassio_ingress/<token>/...) keep the ingress_session
  // cookie from supervisor/ingress/session, validated every
  // minute. Tokens live only in cookies/memory, never in config.
  ingressKind(url){
    if(/^\/api\/hassio_ingress\//.test(url||""))return "hassio";
    if(/^\/api\/ingress\//.test(url||""))return "ingress";
    return "";
  }
  haIngressPanelToken(url){
    const match=String(url||"").match(/^\/api\/ingress\/([A-Za-z0-9_-]+)\/(.*)$/);
    if(!match)return "";
    const slug=match[1];
    const rawPanels=this._hass?.panels;
    const panels=Array.isArray(rawPanels)
      ?rawPanels.map(panel=>[panel?.url_path,panel])
      :rawPanels&&typeof rawPanels.entries==="function"&&typeof rawPanels.get==="function"?[...rawPanels.entries()]
      :Object.entries(rawPanels||{});
    const tokenOf=config=>{
      const token=config?.token;
      const value=typeof token==="string"?token:token?.value;
      // hass_ingress dynamic tokens are base64url and normally end
      // in "=" padding. Keep the segment exactly as the panel
      // element sends it; percent-encoding the padding is not
      // part of that mechanism.
      return typeof value==="string"&&/^[A-Za-z0-9_-]+={0,2}$/.test(value)?value:"";
    };
    const findToken=(value,depth=0)=>{
      if(!value||typeof value!=="object"||depth>6)return "";
      const direct=tokenOf(value);
      if(direct)return direct;
      for(const child of Object.values(value)){
        const token=findToken(child,depth+1);
        if(token)return token;
      }
      return "";
    };
    const visit=(key,panel,depth=0)=>{
      if(!panel||typeof panel!=="object"||depth>3)return "";
      const urlPath=String(panel.url_path||key||"").trim().replace(/^\/+|\/+$/g,"");
      const config=(panel.config&&typeof panel.config==="object")?panel.config:{};
      if(urlPath.split("/")[0]===slug||String(key||"")===slug){
        const token=findToken(config);
        if(token)return token;
      }
      const children=config.children||panel.children||{};
      const entries=Array.isArray(children)?children.map(child=>[child?.url_path,child])
        :children&&typeof children.entries==="function"&&typeof children.get==="function"?[...children.entries()]:Object.entries(children);
      for(const [childKey,child] of entries){
        const token=visit(childKey,child,depth+1);
        if(token)return token;
      }
      return "";
    };
    for(const [key,panel] of panels){
      const token=visit(key,panel);
      if(token)return token;
    }
    return "";
  }
  clearLegacyHaIngressTokenCookie(){
    if(this._legacyIngressCookieCleared)return;
    this._legacyIngressCookieCleared=true;
    // Beta.4 wrote the user session into ingress_token on the
    // broad /api/ingress/ path. The real panel cookie uses the
    // same name on /api/ingress/<panel>/; browsers send both and
    // the server cookie parser keeps the last (broad, wrong) one,
    // so beta.5 still redirected to the panel instead of PNG.
    // Expire only the broad legacy cookie; the panel cookie on
    // its longer path is a different cookie and stays intact.
    document.cookie="ingress_token=;path=/api/ingress/;Max-Age=0;SameSite=Strict"+(location.protocol==="https:"?";Secure":"");
  }
  // Internal fetch URL only: never render, store or log the panel
  // token. Resolved fresh from hass.panels so hourly rotation is
  // picked up. Named-path fallback keeps working when the panel
  // cookie already exists from opening the sidebar panel.
  haIngressFetchUrl(url){
    const match=String(url||"").match(/^\/api\/ingress\/([A-Za-z0-9_-]+)\/(.*)$/);
    if(!match)return url;
    const token=this.haIngressPanelToken(url);
    return token?"/api/ingress/"+token+"/"+match[2]:url;
  }
  setHassioIngressCookie(session){
    document.cookie="ingress_session="+session+";path=/api/hassio_ingress/;SameSite=Strict"+(location.protocol==="https:"?";Secure":"");
  }
  async createHassioIngressSession(){
    let session="";
    try{
      const resp=await this._hass.callWS({type:"supervisor/ingress/session"});
      session=resp?.session||"";
    }catch(error){
      if(error?.code!=="unknown_command")throw error;
      const resp=await this._hass.callWS({type:"supervisor/api",endpoint:"/ingress/session",method:"post"});
      session=resp?.session||"";
    }
    if(!session)throw new Error("ingress session missing");
    this._hassioIngressSession=session;
    this.setHassioIngressCookie(session);
    return session;
  }
  async validateHassioIngressSession(){
    const session=this._hassioIngressSession;
    if(!session)return this.createHassioIngressSession();
    try{
      await this._hass.callWS({type:"supervisor/ingress/validate_session",session});
    }catch(error){
      if(error?.code!=="unknown_command")return this.createHassioIngressSession();
      try{
        await this._hass.callWS({type:"supervisor/api",endpoint:"/ingress/validate_session",method:"post",data:{session}});
      }catch(validateError){
        return this.createHassioIngressSession();
      }
    }
    this.setHassioIngressCookie(session);
    return session;
  }
  setHaIngressCookie(session){
    document.cookie="ha_ingress_session="+session+";path=/api/ingress/;SameSite=Strict"+(location.protocol==="https:"?";Secure":"");
  }
  async createHaIngressSession(force=false){
    // Prefer hass_ingress' own helper when its entrypoint has
    // loaded; it sets the same cookie and keeps it validated.
    // A forced refresh (history retry after a transient failure)
    // asks the backend for a brand-new session instead, so a
    // stale cookie cannot be handed back by the helper.
    if(!force&&window.__haIngressSession?.init){
      const ok=await window.__haIngressSession.init(this._hass);
      if(ok)return window.__haIngressSession.session||"";
    }
    const resp=await this._hass.callWS({type:"ha-ingress/session"});
    const session=resp?.session||"";
    if(!session)throw new Error("ha-ingress session missing");
    this._haIngressSession=session;
    this.setHaIngressCookie(session);
    return session;
  }
  async validateHaIngressSession(){
    if(window.__haIngressSession?.init){
      const ok=await window.__haIngressSession.init(this._hass);
      if(ok)return;
    }
    const session=this._haIngressSession;
    if(!session)return this.createHaIngressSession();
    try{
      await this._hass.callWS({type:"ha-ingress/validate_session",session});
      this.setHaIngressCookie(session);
    }catch(error){
      return this.createHaIngressSession();
    }
  }
  async prepareIngressPanel(url){
    await this.createHaIngressSession();
    // _fixAppShow, verbatim from addon-iframe-card: in the
    // companion app, /api/ingress/... may redirect to the panel
    // route with a replace parameter; loading that route once
    // through partial-panel-resolver registers the panel element
    // before the iframe src is set.
    try{
      if(!window.externalApp&&!window.webkit)return;
      if(!url.startsWith("/api/ingress/"))return;
      const response=await fetch(url);
      if(!response.ok||!response.redirected)return;
      const target=new URL(response.url);
      if(target.origin!==location.origin||!target.searchParams.has("replace"))return;
      const resolver=document.createElement("partial-panel-resolver");
      resolver.hass=this._hass;
      resolver.route={prefix:"",path:target.pathname};
      const root=this.shadowRoot||this;
      root.appendChild(resolver);
      await new Promise(resolve=>setTimeout(resolve,1000));
      root.removeChild(resolver);
      await this.createHaIngressSession();
    }catch(error){}
  }
  cleanupTouchScreenSession(){
    if(this._ingressKeepAliveTimer){clearInterval(this._ingressKeepAliveTimer);this._ingressKeepAliveTimer=null;}
    if(this._ingressReconnectHandler&&this._ingressConnection){
      this._ingressConnection.removeEventListener?.("ready",this._ingressReconnectHandler);
    }
    this._ingressReconnectHandler=null;this._ingressConnection=null;
    this._ingressSessionHeld=false;
    this._touchScreenPreparedUrl="";
  }
  stopControlScreenPolling(){
    this._controlPollGeneration=(this._controlPollGeneration||0)+1;
    if(this._controlPollTimer){clearTimeout(this._controlPollTimer);this._controlPollTimer=null;}
    this._controlPollingUrl="";
  }
  disarmControlScreen(){
    this._controlArmedUntil=0;
    if(this._controlArmTimer){clearTimeout(this._controlArmTimer);this._controlArmTimer=null;}
    this.syncControlScreenUi();
  }
  syncControlScreenUi(){
    const root=this.shadowRoot;if(!root?.querySelector)return;
    const armed=this.controlScreenArmed();
    const button=root.querySelector("[data-control-arm]");
    if(button){button.classList?.toggle?.("active",armed);button.setAttribute?.("aria-pressed",String(armed));}
    const status=root.querySelector("[data-control-status]");
    if(status&&this._controlLang)status.textContent=snapmakerScreenText(armed?"active":"locked",this._controlLang);
    const stage=root.querySelector("[data-control-stage]");
    stage?.classList?.toggle?.("armed",armed);
  }
  armControlScreen(lang){
    if(!this.controlScreenIsAdmin())return false;
    if(this.controlScreenArmed()){this.disarmControlScreen();return false;}
    this._controlLang=lang;
    this._controlArmedUntil=Date.now()+60000;
    if(this._controlArmTimer)clearTimeout(this._controlArmTimer);
    this._controlArmTimer=setTimeout(()=>this.disarmControlScreen(),60000);
    this.syncControlScreenUi();
    return true;
  }
  async ensureControlScreenSession(url,force=false){
    // Integration proxy is authenticated by Home Assistant; there
    // is no Ingress session to create or validate for it.
    if(snapmakerIsIntegrationProxyUrl(url))return;
    const kind=this.ingressKind(url);
    if(!kind)return;
    if(kind==="ingress")this.clearLegacyHaIngressTokenCookie();
    // Beta.12: one session creation at a time, reused for a
    // minute. History fires its two requests in parallel and
    // each used to create its own session; the second cookie
    // overwrote the first mid-flight and one request failed
    // with the panel redirect, so Ivan saw the error first and
    // the list appear by itself on a later retry.
    if(this._ingressSessionPromise&&this._ingressSessionKind===kind){
      // A creation already in flight is fresh by definition;
      // joining it is the whole point, forced or not.
      await this._ingressSessionPromise;
      return;
    }else if(!force&&this._ingressSessionKind===kind
      &&Date.now()-(this._ingressSessionReadyAt||0)<50000){
      return;
    }
    this._ingressSessionKind=kind;
    this._ingressSessionPromise=(async()=>{
      if(kind==="hassio")await this.createHassioIngressSession();
      else await this.createHaIngressSession(force);
      this._ingressSessionReadyAt=Date.now();
    })();
    try{await this._ingressSessionPromise;}
    finally{this._ingressSessionPromise=null;}
    if(!this._ingressKeepAliveTimer){
      this._ingressKeepAliveTimer=setInterval(async()=>{
        try{
          if(kind==="hassio")await this.validateHassioIngressSession();
          else await this.validateHaIngressSession();
          this._ingressSessionReadyAt=Date.now();
        }catch(error){}
      },60000);
    }
  }
  async fetchControlScreenSnapshot(url,retried=false){
    const integration=snapmakerIsIntegrationProxyUrl(url);
    if(this.ingressKind(url)==="ingress")this.clearLegacyHaIngressTokenCookie();
    const headers={};
    // An ETag belongs to the route that issued it; switching
    // between Ingress and the integration must not send it across.
    if(this._controlEtag&&this._controlEtagUrl===url)headers["If-None-Match"]=this._controlEtag;
    const response=await this.fetchMoonraker(url,{headers});
    const type=String(response.headers?.get?.("content-type")||"");
    const redirectedToPanel=!integration&&response.redirected&&!/\/screen\/snapshot(?:\?|$)/.test(new URL(response.url).pathname);
    // Integration 401/403/HTML is a real error: no session retry.
    if(!integration&&(response.status===401||response.status===403||redirectedToPanel||type.includes("text/html"))&&!retried){
      await this.ensureControlScreenSession(url);
      return this.fetchControlScreenSnapshot(url,true);
    }
    if(response.status===304)return {unchanged:true};
    if(!response.ok)throw new Error("snapshot HTTP "+response.status);
    if(type&&!type.startsWith("image/"))throw new Error("snapshot not image: "+type);
    const blob=await response.blob();
    if(!blob?.size)throw new Error("snapshot empty");
    this._controlEtag=response.headers?.get?.("etag")||"";
    this._controlEtagUrl=url;
    return {blob};
  }
  async pollControlScreen(url,lang,generation){
    if(generation!==this._controlPollGeneration)return;
    const started=Date.now();
    try{
      if(!this._controlSessionReadyUrl||this._controlSessionReadyUrl!==url){
        await this.ensureControlScreenSession(url);
        this._controlSessionReadyUrl=url;
      }
      const result=await this.fetchControlScreenSnapshot(url);
      if(generation!==this._controlPollGeneration)return;
      if(result.blob){
        const nextUrl=URL.createObjectURL(result.blob);
        const previous=this._controlBlobUrl;
        this._controlBlobUrl=nextUrl;
        const img=this.shadowRoot?.querySelector?.("[data-control-screen-img]");
        if(img){img.src=nextUrl;img.hidden=false;}
        const error=this.shadowRoot?.querySelector?.("[data-control-error]");
        if(error)error.hidden=true;
        const guiFallback=this.shadowRoot?.querySelector?.("[data-control-gui-fallback]");if(guiFallback)guiFallback.hidden=true;const stage=this.shadowRoot?.querySelector?.("[data-control-stage]");if(stage)stage.hidden=false;
        if(previous&&previous!==nextUrl)setTimeout(()=>URL.revokeObjectURL(previous),1000);
      }
      this._controlError="";
    }catch(error){
      if(generation!==this._controlPollGeneration)return;
      this._controlSessionReadyUrl="";
      this._controlError=String(error?.message||error);
      const box=this.shadowRoot?.querySelector?.("[data-control-error]");
      if(box){box.hidden=false;const text=box.querySelector("[data-control-error-text]");if(text)text.textContent=snapmakerScreenText(this.integrationProxyInUse()?"errorIntegration":"error",lang);}const guiFallback=this.shadowRoot?.querySelector?.("[data-control-gui-fallback]");if(guiFallback&&!this._controlBlobUrl){guiFallback.hidden=false;const stage=this.shadowRoot?.querySelector?.("[data-control-stage]");if(stage)stage.hidden=true;}
      console.error("Snapmaker U1 controllable screen snapshot failed",this._controlError);
    }
    if(generation!==this._controlPollGeneration)return;
    const fast=Number(this._controlFastUntil||0)>Date.now();
    const delay=Math.max(50,(fast?200:700)-(Date.now()-started));
    this._controlPollTimer=setTimeout(()=>this.pollControlScreen(url,lang,generation),delay);
  }
  startControlScreenPolling(url,lang){
    if(!url)return;
    this._controlLang=lang;
    if(this._controlPollingUrl===url&&this._controlPollTimer)return;
    this.stopControlScreenPolling();
    this._controlPollingUrl=url;
    const generation=this._controlPollGeneration;
    this.pollControlScreen(url,lang,generation);
  }
  async sendControlTouch(action,coords,lang){
    if(!this.controlScreenArmed())return false;
    const url=this.controlScreenTouchUrl(action,coords.x,coords.y);
    if(!url)return false;
    const run=async()=>{
      const integration=snapmakerIsIntegrationProxyUrl(url);
      if(this.ingressKind(url)==="ingress")this.clearLegacyHaIngressTokenCookie();
      let response=await this.fetchMoonraker(url,{method:"POST",keepalive:true});
      // Integration 401/403 is a real error: no session retry.
      if(!integration&&(response.status===401||response.status===403)){
        await this.ensureControlScreenSession(url);
        response=await this.fetchMoonraker(url,{method:"POST",keepalive:true});
      }
      if(!response.ok)throw new Error("touch HTTP "+response.status);
      this._controlFastUntil=Date.now()+4000;
      return true;
    };
    this._controlTouchQueue=(this._controlTouchQueue||Promise.resolve()).then(run,run);
    try{return await this._controlTouchQueue;}
    catch(error){
      console.error("Snapmaker U1 controllable screen touch failed",error?.message||error);
      this.disarmControlScreen();
      const box=this.shadowRoot?.querySelector?.("[data-control-error]");
      if(box){box.hidden=false;const text=box.querySelector("[data-control-error-text]");if(text)text.textContent=snapmakerScreenText("touchError",lang);}
      return false;
    }
  }
  bindControlScreen(lang){
    const root=this.shadowRoot;if(!root?.querySelector)return;
    const stage=root.querySelector("[data-control-stage]");
    if(!stage){this.stopControlScreenPolling();this.disarmControlScreen();return;}
    const section=stage.closest?.(".u1-block");
    const visible=!this.preview&&!section?.classList?.contains("collapsed")&&!(typeof document!=="undefined"&&document.hidden);
    if(!visible){this.stopControlScreenPolling();this.disarmControlScreen();return;}
    this._controlLang=lang;
    this.startControlScreenPolling(stage.dataset.controlSnapshotUrl,lang);
    const arm=root.querySelector("[data-control-arm]");
    arm?.addEventListener("click",()=>this.armControlScreen(lang));
    const img=root.querySelector("[data-control-screen-img]");
    if(img){
      if(this._controlBlobUrl&&!img.src)img.src=this._controlBlobUrl;
      img.addEventListener("load",()=>{
        if(img.naturalWidth)this._controlNaturalWidth=img.naturalWidth;
        if(img.naturalHeight)this._controlNaturalHeight=img.naturalHeight;
      });
    }
    let pointerId=null,lastMove=0;
    const coordsFor=event=>this.controlScreenCoords(event,stage.getBoundingClientRect());
    stage.addEventListener("pointerdown",event=>{
      if(!this.controlScreenArmed()||pointerId!==null)return;
      event.preventDefault();pointerId=event.pointerId;
      stage.setPointerCapture?.(pointerId);
      this.sendControlTouch("down",coordsFor(event),lang);
    });
    stage.addEventListener("pointermove",event=>{
      if(!this.controlScreenArmed()||pointerId!==event.pointerId)return;
      const now=Date.now();if(now-lastMove<50)return;lastMove=now;
      event.preventDefault();
      this.sendControlTouch("move",coordsFor(event),lang);
    });
    const finish=event=>{
      if(pointerId!==event.pointerId)return;
      pointerId=null;
      if(this.controlScreenArmed())this.sendControlTouch("up",coordsFor(event),lang);
    };
    stage.addEventListener("pointerup",finish);
    stage.addEventListener("pointercancel",finish);
    this.syncControlScreenUi();
  }
  touchScreenHtml(lang,powerState,guiCameraUrl){
    const url=this.ingressTouchEnabled()?this.touchScreenUrl():"";
    const source=this.printerScreenSource();
    const showControl=source==="control"&&url;
    if(!url&&!guiCameraUrl)return "";
    if(powerState==="off"&&showControl){
      return `<div class="gui-screen touch-screen touch-screen-off"><p>${this.esc(snapmakerScreenText("off",lang))}</p></div>`;
    }
    if(showControl){
      const admin=this.controlScreenIsAdmin();
      const armed=this.controlScreenArmed();
      const label=snapmakerScreenText("control",lang);
      const snapshot=this.controlScreenSnapshotUrl();
      return `<div class="gui-screen touch-screen control-screen"><div class="control-toolbar">${admin?`<button type="button" data-control-arm class="${armed?"active":""}" aria-pressed="${armed}" title="${this.esc(snapmakerScreenText("arm",lang))}"><ha-icon icon="mdi:gesture-tap"></ha-icon><span>${this.esc(snapmakerScreenText("arm",lang))}</span></button>`:""}<span data-control-status role="status">${this.esc(snapmakerScreenText(armed?"active":"locked",lang))}</span></div>${admin?"":`<p class="control-note">${this.esc(snapmakerScreenText("adminOnly",lang))}</p>`}<div class="control-stage ${armed?"armed":""}" ${this._controlError&&!this._controlBlobUrl?"hidden":""} data-control-stage data-control-snapshot-url="${this.esc(snapshot)}"><img data-control-screen-img alt="${this.esc(label)}" draggable="false" ${this._controlBlobUrl?`src="${this.esc(this._controlBlobUrl)}"`:"hidden"}></div>${guiCameraUrl?`<img data-control-gui-fallback src="${this.esc(guiCameraUrl)}" alt="Snapmaker U1 GUI" loading="lazy" class="control-gui-fallback" ${this._controlError&&!this._controlBlobUrl?"":"hidden"}>`:""}<div class="control-error" data-control-error ${this._controlError?"":"hidden"}><p data-control-error-text>${this.esc(snapmakerScreenText(this.integrationProxyInUse()?"errorIntegration":"error",lang))}</p>${guiCameraUrl?`<button type="button" data-screen-source="camera">${this.esc(snapmakerScreenText("fallback",lang))}</button>`:""}</div></div>`;
    }
    if(!guiCameraUrl)return "";
    return `<div class="gui-screen"><img src="${this.esc(guiCameraUrl)}" alt="Snapmaker U1 GUI" loading="lazy" style="display:block;width:100%;height:auto;max-height:400px;object-fit:contain;margin-top:10px;border-radius:8px"></div>`;
  }

  // History/files/reprint (beta.9). The hass_ingress panel root
  // proxies Moonraker itself, so history, files, metadata and
  // thumbnails are same-origin fetches and no printer address or
  // token is rendered. Reprint is the only write: admin only,
  // printer ready, file re-checked, explicit clear-bed confirm.
  historyEnabled(){
    return this.config?.show_history!==false&&this.ingressTouchEnabled()&&Boolean(this.touchScreenUrl());
  }
  historyBaseUrl(){
    const url=this.touchScreenUrl();
    if(!url)return "";
    return url.replace(/\/screen\/?$/,"/").replace(/\/?$/,"/");
  }
  historyUrl(path){const b=this.historyBaseUrl();return b?b+String(path).replace(/^\//,""):"";}
  async fetchIngress(url,options={},retried=false){
    // Integration proxy: authenticated fetch, and 401/403, a
    // redirect or HTML is a real error, never a session retry.
    if(snapmakerIsIntegrationProxyUrl(url))return this.fetchMoonraker(url,options);
    if(this.ingressKind(url)==="ingress")this.clearLegacyHaIngressTokenCookie();
    const response=await this.fetchMoonraker(url,options);
    const type=String(response.headers?.get?.("content-type")||"");
    const redirectedToPanel=response.redirected&&!/\/(?:server|printer)\//.test(new URL(response.url).pathname);
    if((response.status===401||response.status===403||redirectedToPanel||type.includes("text/html"))&&!retried){
      await this.ensureControlScreenSession(url,true);
      return this.fetchIngress(url,options,true);
    }
    return response;
  }
  async fetchIngressJson(path){
    const url=this.historyUrl(path);
    if(!url)throw new Error("history ingress missing");
    await this.ensureControlScreenSession(url);
    const response=await this.fetchIngress(url);
    if(!response.ok)throw new Error("history HTTP "+response.status);
    const data=await response.json();
    return data?.result??data;
  }
  historyArray(value){
    if(Array.isArray(value))return value;
    return String(value??"").split(/[;,]/).map(v=>v.trim()).filter(Boolean);
  }
  historyMetadata(raw={}){
    const weights=this.historyArray(raw.filament_weights).map(Number);
    const totalWeight=Number(raw.filament_weight_total);
    const grams=weights.some(v=>Number.isFinite(v)&&v>0)?weights.reduce((a,v)=>a+(Number.isFinite(v)?v:0),0)
      :Number.isFinite(totalWeight)&&totalWeight>0?totalWeight:null;
    const thumbs=Array.isArray(raw.thumbnails)?raw.thumbnails:[];
    const thumb=[...thumbs].sort((a,b)=>(Number(a.width)||0)-(Number(b.width)||0))
      .find(t=>Number(t.width)>=48&&t.relative_path)||thumbs.find(t=>t.relative_path);
    return {
      duration:Number(raw.estimated_time)||null,
      layers:Number(raw.layer_count)||null,
      grams,weights,
      colors:this.historyArray(raw.filament_colors).map(v=>snapmakerSpoolColour(v)||"#808080"),
      materials:this.historyArray(raw.filament_type||raw.filament_name),
      thumbPath:thumb?.relative_path||"",
      size:Number(raw.size)||null,
      modified:Number(raw.modified)||null
    };
  }
  normalizeHistoryJob(job){
    const meta=this.historyMetadata(job?.metadata||{});
    return {kind:"recent",jobId:String(job?.job_id||job?.uid||""),filename:String(job?.filename||""),exists:job?.exists!==false,
      status:String(job?.status||"").toLowerCase(),
      date:Number(job?.end_time||job?.start_time)||null,
      duration:Number(job?.print_duration||job?.total_duration)||meta.duration,
      ...meta};
  }
  normalizeHistoryFile(file){
    return {kind:"file",filename:String(file?.path||file?.filename||""),exists:true,status:"",
      date:Number(file?.modified)||null,duration:null,layers:null,grams:null,weights:[],
      colors:[],materials:[],thumbPath:"",size:Number(file?.size)||null,
      modified:Number(file?.modified)||null,metadataLoaded:false};
  }
  async loadHistoryData(force=false){
    // Beta.13: a forced reload must never reuse a load that started
    // before a delete (Iván deleted a job, Moonraker removed it, but
    // verification saw the stale in-flight list and kept the popup).
    if(this._historyLoading){
      if(!force)return this._historyLoading;
      try{await this._historyLoading;}catch(error){}
      return this.loadHistoryData(true);
    }
    if(this._historyData&&!force)return this._historyData;
    this._historyError="";
    this._historyLoading=(async()=>{
      // Beta.12: a transient Ingress session race on expand
      // retries here with a fresh session and growing waits,
      // while the block keeps showing "loading". The error is
      // only surfaced after every attempt fails.
      const delays=this.integrationProxyInUse()?[0]
        :Array.isArray(this._historyRetryDelays)?this._historyRetryDelays:[0,500,1200,2500];
      let lastError=null;
      for(let attempt=0;attempt<delays.length;attempt++){
        if(delays[attempt])await new Promise(resolve=>setTimeout(resolve,delays[attempt]));
        try{
          if(attempt)await this.ensureControlScreenSession(this.historyUrl("server/history/list"),true);
          const [history,files]=await Promise.all([
            this.fetchIngressJson("server/history/list?limit=100&order=desc"),
            this.fetchIngressJson("server/files/list?root=gcodes")
          ]);
          const jobs=Array.isArray(history?.jobs)?history.jobs:Array.isArray(history)?history:[];
          const fileList=Array.isArray(files)?files:[];
          this._historyData={
            recent:jobs.map(job=>this.normalizeHistoryJob(job)).filter(item=>item.filename),
            files:fileList.map(file=>this.normalizeHistoryFile(file)).filter(item=>item.filename)
              .sort((a,b)=>(b.date||0)-(a.date||0))
          };
          this._historyError="";this._historyLoadedAt=Date.now();
          return this._historyData;
        }catch(error){lastError=error;}
      }
      throw lastError||new Error("history load failed");
    })();
    try{return await this._historyLoading;}
    catch(error){this._historyError=String(error?.message||error);throw error;}
    finally{this._historyLoading=null;}
  }
  async enrichHistoryFiles(items){
    const pending=items.filter(item=>item.kind==="file"&&!item.metadataLoaded).slice(0,24);
    await Promise.all(pending.map(async item=>{
      try{
        const raw=await this.fetchIngressJson("server/files/metadata?filename="+encodeURIComponent(item.filename));
        Object.assign(item,this.historyMetadata(raw),{metadataLoaded:true,exists:true});
      }catch(error){item.metadataLoaded=true;item.exists=false;}
    }));
    return pending.length;
  }
  historyThumbUrl(item){
    if(!item?.thumbPath)return "";
    const dir=item.filename.includes("/")?item.filename.slice(0,item.filename.lastIndexOf("/")+1):"";
    const path=(dir+item.thumbPath).split("/").map(encodeURIComponent).join("/");
    return this.historyUrl("server/files/gcodes/"+path);
  }
  historyFormatDuration(seconds){
    const n=Number(seconds);if(!Number.isFinite(n)||n<=0)return "";
    const minutes=Math.round(n/60);
    return minutes>=60?Math.floor(minutes/60)+" h "+String(minutes%60).padStart(2,"0")+" min":minutes+" min";
  }
  historyFormatDate(seconds,lang){
    const n=Number(seconds);if(!Number.isFinite(n)||n<=0)return "";
    return new Intl.DateTimeFormat(snapmakerLocale(lang),{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}).format(new Date(n*1000));
  }
  historyStatusText(status,lang){
    if(status==="completed")return snapmakerHistoryText("completed",lang);
    if(status==="cancelled"||status==="canceled")return snapmakerHistoryText("cancelled",lang);
    if(status)return snapmakerHistoryText("errorStatus",lang);
    return "";
  }
  historyFilteredItems(){
    const tab=this._historyTab==="files"?"files":"recent";
    const query=String(this._historySearch||"").trim().toLowerCase();
    return (this._historyData?.[tab]||[]).filter(item=>!query||item.filename.toLowerCase().includes(query));
  }
  historyPageSize(){
    const size=Number(this._historyPageSize);
    return [5,10,20].includes(size)?size:5;
  }
  historyVisibleCount(total){
    const count=Number(this._historyVisibleCount);
    return Math.min(total,Number.isFinite(count)&&count>0?count:this.historyPageSize());
  }
  historyResetPagination(){this._historyVisibleCount=this.historyPageSize();}
  historyItemKey(item){return item?.kind==="recent"&&item.jobId?"job:"+item.jobId:"file:"+String(item?.filename||"");}
  historySelectedItem(){const items=this.historyFilteredItems();return items.find(item=>this.historyItemKey(item)===this._historySelected)||items.find(item=>item.filename===this._historySelected)||null;}
  historyItemHtml(item,index,lang){
    const name=item.filename.split("/").pop();
    const meta=[this.historyFormatDate(item.date,lang),this.historyStatusText(item.status,lang),
      this.historyFormatDuration(item.duration),
      item.grams!==null&&item.grams!==undefined?Math.round(item.grams)+" g":""]
      .filter(Boolean).join(" · ");
    const dots=[0,1,2,3].map(i=>{
      const needed=Number(item.weights?.[i]);
      if(!Number.isFinite(needed)||needed<=0)return "";
      return `<span class="history-dot" style="--filament:${this.esc(item.colors?.[i]||"#808080")}" title="${i+1}: ${Math.round(needed)} g"></span>`;
    }).join("");
    const thumb=this.historyThumbUrl(item);
    return `<button type="button" class="history-item ${this._historySelected===this.historyItemKey(item)?"selected":""}" data-history-index="${index}">
      <span class="history-thumb">${thumb?`<img data-history-thumb="${this.esc(thumb)}" src="${this.esc(this._historyThumbCache?.get(thumb)||"")}" alt="" loading="lazy" ${this._historyThumbCache?.has(thumb)?"":"hidden"}>`:""}<span class="history-thumb-fallback">▦</span></span>
      <span class="history-item-main"><b>${this.esc(name)}</b><small>${this.esc(meta)}</small></span>
      <span class="history-dots">${dots}</span></button>`;
  }
  historyDetailHtml(item,lang){
    if(!item)return "";
    const name=item.filename.split("/").pop();
    const context=this._historyContext||{};
    const rows=[0,1,2,3].map(i=>{
      const needed=Number(item.weights?.[i]);
      if(!Number.isFinite(needed)||needed<=0)return "";
      const current=context.spoolData?.[i]||{};
      const currentGrams=Number(current.weight);
      const material=item.materials?.[i]||item.materials?.[0]||"";
      const currentText=current.empty?"—":[current.material||"",Number.isFinite(currentGrams)&&current.weight!==""?Math.round(currentGrams)+" g":""].filter(Boolean).join(" · ")||"—";
      const mismatch=current.empty||(material&&current.material&&
        String(material).split(/\s+/)[0].toUpperCase()!==String(current.material).split(/\s+/)[0].toUpperCase())||
        (Number.isFinite(currentGrams)&&current.weight!==""&&currentGrams<needed);
      return `<div class="history-filament ${mismatch?"warn":""}"><span class="history-dot" style="--filament:${this.esc(item.colors?.[i]||"#808080")}"></span><b>${i+1}</b><span>${this.esc(snapmakerHistoryText("required",lang))}: ${this.esc(material)} ${Math.round(needed)} g</span><span>${this.esc(snapmakerHistoryText("current",lang))}: ${this.esc(currentText)}</span>${mismatch?`<span class="history-missing">${this.esc(snapmakerHistoryText("missingFilament",lang))}</span>`:""}</div>`;
    }).join("");
    const guard=this.historyPrintGuard(item);
    const facts=[this.historyFormatDuration(item.duration),
      item.layers?item.layers+" "+snapmakerHistoryText("layers",lang):"",
      item.grams!==null&&item.grams!==undefined?Math.round(item.grams)+" g":""].filter(Boolean).join(" · ");
    return `<div class="history-detail" role="dialog" aria-modal="true" aria-label="${this.esc(name)}">
      <div class="history-detail-head"><div><b>${this.esc(name)}</b><small>${this.esc(facts)}</small></div>
      <button type="button" data-history-close aria-label="${this.esc(snapmakerHistoryText("close",lang))}">✕</button></div>
      ${rows?`<div class="history-filaments">${rows}</div>`:""}
      ${rows.includes("warn")?`<p class="history-warn">${this.esc(snapmakerHistoryText("mismatch",lang))}</p>`:""}
      ${guard.reason?`<p class="history-note">${this.esc(guard.reason)}</p>`:""}
      <div class="history-actions"><button type="button" class="history-reprint" data-history-reprint ${guard.ok?"":"disabled"}>
        <ha-icon icon="mdi:printer-3d"></ha-icon><span>${this.esc(snapmakerHistoryText("reprint",lang))}</span></button>
      ${item.kind==="recent"&&item.jobId&&this.controlScreenIsAdmin()?`<button type="button" class="history-delete" data-history-delete><ha-icon icon="mdi:delete-outline"></ha-icon><span>${this.esc(snapmakerHistoryText("deleteHistory",lang))}</span></button>`:""}</div>
    </div>`;
  }
  historyListHtml(lang){
    if(!this._historyData&&this._historyLoading)return `<p class="history-note">${this.esc(snapmakerHistoryText("loading",lang))}</p>`;
    if(this._historyError&&!this._historyData)return `<p class="history-note">${this.esc(snapmakerHistoryText(this.integrationProxyInUse()?"errorIntegration":"error",lang))}</p>`;
    if(!this._historyData)return `<p class="history-note">${this.esc(snapmakerHistoryText("loading",lang))}</p>`;
    const all=this.historyFilteredItems();
    if(!all.length)return `<p class="history-note">${this.esc(snapmakerHistoryText("empty",lang))}</p>`;
    const shown=this.historyVisibleCount(all.length);
    const items=all.slice(0,shown);
    const more=shown<all.length?`<div class="history-more"><span>${this.esc(snapmakerHistoryText("showing",lang).replace("{shown}",shown).replace("{total}",all.length))}</span><button type="button" data-history-more>${this.esc(snapmakerHistoryText("more",lang))}</button></div>`:"";
    return items.map((item,index)=>this.historyItemHtml(item,index,lang)).join("")+more;
  }
  historyHtml(lang,context){
    this._historyContext=context;
    if(!this.historyEnabled()){
      return this.config?.show_history===false?"":`<div class="history-panel"><p class="history-note">${this.esc(snapmakerHistoryText("unavailable",lang))}</p></div>`;
    }
    const tab=this._historyTab==="files"?"files":"recent";
    const selected=this.historySelectedItem();
    return `<div class="history-panel">
      <div class="history-toolbar">
        <div class="history-tabs" role="tablist">
          <button type="button" data-history-tab="recent" class="${tab==="recent"?"active":""}" aria-selected="${tab==="recent"}">${this.esc(snapmakerHistoryText("recent",lang))}</button>
          <button type="button" data-history-tab="files" class="${tab==="files"?"active":""}" aria-selected="${tab==="files"}">${this.esc(snapmakerHistoryText("files",lang))}</button>
        </div>
        <input type="search" data-history-search value="${this.esc(this._historySearch||"")}" placeholder="${this.esc(snapmakerHistoryText("search",lang))}" aria-label="${this.esc(snapmakerHistoryText("search",lang))}">
        <label class="history-page-size"><span>${this.esc(snapmakerHistoryText("show",lang))}</span><select data-history-page-size aria-label="${this.esc(snapmakerHistoryText("show",lang))}">${[5,10,20].map(size=>`<option value="${size}" ${this.historyPageSize()===size?"selected":""}>${size}</option>`).join("")}</select></label>
      </div>
      <div class="history-list" data-history-list>${this.historyListHtml(lang)}</div>
      <div class="history-detail-overlay" data-history-detail ${selected?"":"hidden"}>${this.historyDetailHtml(selected,lang)}</div>
    </div>`;
  }
  historyPrintGuard(item,lang=this._historyLang||"es"){
    if(!item?.filename||item.exists===false)return {ok:false,reason:snapmakerHistoryText("missing",lang)};
    if(!this.controlScreenIsAdmin())return {ok:false,reason:snapmakerHistoryText("adminOnly",lang)};
    const c=this.config||{};
    const printer=String(this.read(c.printer_state)||"").toLowerCase();
    const state=String(this.read(c.print_state)||"").toLowerCase();
    const powerEntity=this.resolvePowerSwitchEntity();
    const power=powerEntity?this._hass?.states?.[powerEntity]?.state:"";
    const ready=printer==="ready"&&["standby","complete","cancelled","canceled",""].includes(state)&&power!=="off";
    return ready?{ok:true,reason:""}:{ok:false,reason:snapmakerHistoryText("notReady",lang)};
  }
  async deleteHistoryItem(item,lang,callbacks={}){
    if(!this.controlScreenIsAdmin()){window.alert(snapmakerHistoryText("deleteAdminOnly",lang));return false;}
    if(item?.kind!=="recent"||!item.jobId)return false;
    const name=item.filename.split("/").pop();
    const message=snapmakerHistoryText("deleteConfirm",lang)
      .replace("{name}",name)
      .replace("{date}",this.historyFormatDate(item.date,lang)||"—")
      .replace("{status}",this.historyStatusText(item.status,lang)||item.status||"—");
    if(!window.confirm(message))return false;
    const url=this.historyUrl("server/history/job?uid="+encodeURIComponent(item.jobId));
    try{
      await this.ensureControlScreenSession(url);
      const response=await this.fetchIngress(url,{method:"DELETE"});
      if(!response.ok)throw new Error("history delete HTTP "+response.status);
      // Real Moonraker deletion, never a local hide: require its
      // acknowledgement for this exact uid when it sends one, then
      // reload history from the printer and verify it is gone.
      let ack=null;
      try{const data=await response.json();ack=data?.result?.deleted_jobs||data?.deleted_jobs||null;}catch(error){}
      if(Array.isArray(ack)&&!ack.map(String).includes(String(item.jobId)))
        throw new Error("history delete not acknowledged");
      // Beta.15: Moonraker accepted the DELETE, so close the popup
      // and drop the row optimistically right away. Verification
      // against a fresh list continues in the background; if the
      // job is still there, restore it, reopen the popup and warn.
      const recent=this._historyData?.recent||[];
      const index=recent.findIndex(job=>job.jobId===item.jobId);
      if(index>=0)recent.splice(index,1);
      this._historySelected="";
      callbacks.onAccepted?.();
      this._historyDeleteVerification=(async()=>{
        let gone=false;
        for(let attempt=0;attempt<3&&!gone;attempt++){
          if(attempt)await new Promise(resolve=>setTimeout(resolve,350));
          await this.loadHistoryData(true);
          gone=!this._historyData?.recent?.some(job=>job.jobId===item.jobId);
          if(!gone&&attempt<2&&this._historyData?.recent)
            this._historyData.recent=this._historyData.recent.filter(job=>job.jobId!==item.jobId);
        }
        if(!gone)throw new Error("history job still present after delete");
        callbacks.onVerified?.();
      })().catch(error=>{
        console.error("Snapmaker U1 history delete verification failed",error?.message||error);
        if(this._historyData?.recent&&!this._historyData.recent.some(job=>job.jobId===item.jobId))
          this._historyData.recent.splice(Math.min(Math.max(index,0),this._historyData.recent.length),0,item);
        this._historySelected=this.historyItemKey(item);
        callbacks.onError?.(item,error);
        window.alert(snapmakerHistoryText("deleteError",lang));
      });
      return true;
    }catch(error){
      console.error("Snapmaker U1 history delete failed",error?.message||error);
      window.alert(snapmakerHistoryText("deleteError",lang));
      return false;
    }
  }
  async reprintHistoryItem(item,lang){
    const guard=this.historyPrintGuard(item,lang);
    if(!guard.ok){window.alert(guard.reason);return false;}
    // Re-check the file still exists; a stale history row must
    // never start a print for a deleted file.
    try{
      await this.fetchIngressJson("server/files/metadata?filename="+encodeURIComponent(item.filename));
    }catch(error){window.alert(snapmakerHistoryText("missing",lang));return false;}
    const name=item.filename.split("/").pop();
    if(!window.confirm(snapmakerHistoryText("confirm",lang).replace("{name}",name)))return false;
    const freshGuard=this.historyPrintGuard(item,lang);
    if(!freshGuard.ok){window.alert(freshGuard.reason);return false;}
    const url=this.historyUrl("printer/print/start?filename="+encodeURIComponent(item.filename));
    try{
      await this.ensureControlScreenSession(url);
      const response=await this.fetchIngress(url,{method:"POST"});
      if(!response.ok)throw new Error("print start HTTP "+response.status);
      window.alert(snapmakerHistoryText("started",lang));
      return true;
    }catch(error){
      console.error("Snapmaker U1 reprint failed",error?.message||error);
      window.alert(snapmakerHistoryText(this.integrationProxyInUse()?"startErrorIntegration":"startError",lang));
      return false;
    }
  }

  // Timelapses (beta.15). Moonraker's timelapse root holds each
  // video beside a *_cover.jpg and a small *.jpg; the list, the
  // covers and the video are same-origin through the same
  // hass_ingress panel as History. The player uses the named
  // panel path with the session cookie (the internal token URL
  // is never rendered); beta.17 downloads it whole to a blob
  // fetching the file as a blob through the guarded fetch.
  timelapsesEnabled(){
    return this.config?.show_timelapses!==false&&this.ingressTouchEnabled()&&Boolean(this.touchScreenUrl());
  }
  normalizeTimelapses(files){
    const list=Array.isArray(files)?files:[];
    const byPath=new Map(list.map(file=>[String(file?.path||file?.filename||""),file]));
    return list
      .filter(file=>/\.(mp4|webm|mov|m4v)$/i.test(String(file?.path||file?.filename||"")))
      .map(file=>{
        const path=String(file.path||file.filename);
        const base=path.replace(/\.[^.]+$/,"");
        const cover=[base+"_cover.jpg",base+"_cover.jpeg",base+"_cover.png",
          base+".jpg",base+".jpeg",base+".png"].find(candidate=>byPath.has(candidate))||"";
        const name=path.split("/").pop();
        const title=name.replace(/\.[^.]+$/,"").replace(/_\d{14}$/,"").replace(/_+/g," ").trim()||name;
        return {path,name,title,cover,
          date:Number(file.modified)||null,size:Number(file.size)||null};
      })
      .sort((a,b)=>(b.date||0)-(a.date||0));
  }
  async loadTimelapseData(force=false){
    if(this._timelapseLoading)return this._timelapseLoading;
    if(this._timelapseData&&!force)return this._timelapseData;
    this._timelapseError="";
    this._timelapseLoading=(async()=>{
      const delays=this.integrationProxyInUse()?[0]
        :Array.isArray(this._timelapseRetryDelays)?this._timelapseRetryDelays:[0,500,1200,2500];
      let lastError=null;
      for(let attempt=0;attempt<delays.length;attempt++){
        if(delays[attempt])await new Promise(resolve=>setTimeout(resolve,delays[attempt]));
        try{
          if(attempt)await this.ensureControlScreenSession(this.historyUrl("server/files/list"),true);
          const files=await this.fetchIngressJson("server/files/list?root=timelapse");
          this._timelapseData=this.normalizeTimelapses(files);
          this._timelapseError="";this._timelapseLoadedAt=Date.now();
          return this._timelapseData;
        }catch(error){lastError=error;}
      }
      throw lastError||new Error("timelapse load failed");
    })();
    try{return await this._timelapseLoading;}
    catch(error){this._timelapseError=String(error?.message||error);throw error;}
    finally{this._timelapseLoading=null;}
  }
  timelapsePageSize(){
    const size=Number(this._timelapsePageSize);
    return [5,10,20].includes(size)?size:5;
  }
  timelapseVisibleCount(total){
    const count=Number(this._timelapseVisibleCount);
    return Math.min(total,Number.isFinite(count)&&count>0?count:this.timelapsePageSize());
  }
  timelapseResetPagination(){this._timelapseVisibleCount=this.timelapsePageSize();}
  timelapseFileUrl(path){
    const encoded=String(path||"").split("/").map(encodeURIComponent).join("/");
    return this.historyUrl("server/files/timelapse/"+encoded);
  }
  timelapseFormatSize(bytes){
    const n=Number(bytes);if(!Number.isFinite(n)||n<=0)return "";
    if(n>=1024*1024)return (n/(1024*1024)).toFixed(n>=100*1024*1024?0:1)+" MB";
    if(n>=1024)return Math.round(n/1024)+" KB";
    return n+" B";
  }
  timelapseItemHtml(item,index,lang){
    const meta=[this.historyFormatDate(item.date,lang),this.timelapseFormatSize(item.size)]
      .filter(Boolean).join(" · ");
    const cover=item.cover?this.timelapseFileUrl(item.cover):"";
    return `<button type="button" class="history-item timelapse-item ${this._timelapseSelected===item.path?"selected":""}" data-timelapse-index="${index}" aria-label="${this.esc(snapmakerTimelapseText("play",lang)+": "+item.title)}">
      <span class="history-thumb timelapse-thumb">${cover?`<img data-history-thumb="${this.esc(cover)}" src="${this.esc(this._historyThumbCache?.get(cover)||"")}" alt="" loading="lazy" ${this._historyThumbCache?.has(cover)?"":"hidden"}>`:""}<span class="timelapse-play" aria-hidden="true">▶</span></span>
      <span class="history-item-main"><b>${this.esc(item.title)}</b><small>${this.esc(meta)}</small></span></button>`;
  }
  timelapseDetailHtml(item,lang){
    if(!item)return "";
    const meta=[this.historyFormatDate(item.date,lang),this.timelapseFormatSize(item.size)]
      .filter(Boolean).join(" · ");
    const poster=item.cover?(this._historyThumbCache?.get(this.timelapseFileUrl(item.cover))||""):"";
    return `<div class="history-detail timelapse-detail" role="dialog" aria-modal="true" aria-label="${this.esc(item.title)}">
      <div class="history-detail-head"><div><b>${this.esc(item.title)}</b><small>${this.esc(meta)}</small></div>
      <button type="button" data-timelapse-close aria-label="${this.esc(snapmakerHistoryText("close",lang))}">✕</button></div>
      <video class="timelapse-video" data-timelapse-video data-timelapse-path="${this.esc(item.path)}" controls playsinline preload="metadata"${poster?` poster="${this.esc(poster)}"`:""}></video>
      <p class="history-note timelapse-buffering" data-timelapse-buffering role="status"><span class="timelapse-spinner" aria-hidden="true"></span><span>${this.esc(snapmakerTimelapseText("buffering",lang))}</span></p>
      <p class="history-note" data-timelapse-error hidden>${this.esc(snapmakerTimelapseText(this.integrationProxyInUse()?"videoErrorIntegration":"videoError",lang))}</p>
      <div class="history-actions timelapse-actions">
        <button type="button" class="timelapse-download" data-timelapse-download disabled>
          <ha-icon icon="mdi:download"></ha-icon><span>${this.esc(snapmakerTimelapseText("download",lang))}</span></button>
        ${this.controlScreenIsAdmin()?`<button type="button" class="history-delete" data-timelapse-delete><ha-icon icon="mdi:delete-outline"></ha-icon><span>${this.esc(snapmakerTimelapseText("deleteTimelapse",lang))}</span></button>`:""}
      </div>
    </div>`;
  }
  timelapseListHtml(lang){
    if(!this._timelapseData&&this._timelapseLoading)return `<p class="history-note">${this.esc(snapmakerTimelapseText("loading",lang))}</p>`;
    if(this._timelapseError&&!this._timelapseData)return `<p class="history-note">${this.esc(snapmakerTimelapseText(this.integrationProxyInUse()?"errorIntegration":"error",lang))}</p>`;
    if(!this._timelapseData)return `<p class="history-note">${this.esc(snapmakerTimelapseText("loading",lang))}</p>`;
    const all=this._timelapseData;
    if(!all.length)return `<p class="history-note">${this.esc(snapmakerTimelapseText("empty",lang))}</p>`;
    const shown=this.timelapseVisibleCount(all.length);
    const more=shown<all.length?`<div class="history-more"><span>${this.esc(snapmakerHistoryText("showing",lang).replace("{shown}",shown).replace("{total}",all.length))}</span><button type="button" data-timelapse-more>${this.esc(snapmakerHistoryText("more",lang))}</button></div>`:"";
    return all.slice(0,shown).map((item,index)=>this.timelapseItemHtml(item,index,lang)).join("")+more;
  }
  timelapsesHtml(lang){
    if(!this.timelapsesEnabled()){
      return this.config?.show_timelapses===false?"":`<div class="timelapse-panel"><p class="history-note">${this.esc(snapmakerTimelapseText("unavailable",lang))}</p></div>`;
    }
    const selected=(this._timelapseData||[]).find(item=>item.path===this._timelapseSelected)||null;
    return `<div class="timelapse-panel">
      <div class="history-toolbar timelapse-toolbar">
        ${this.timelapseDefaultHtml(lang)}
        <label class="history-page-size"><span>${this.esc(snapmakerHistoryText("show",lang))}</span><select data-timelapse-page-size aria-label="${this.esc(snapmakerHistoryText("show",lang))}">${[5,10,20].map(size=>`<option value="${size}" ${this.timelapsePageSize()===size?"selected":""}>${size}</option>`).join("")}</select></label>
      </div>
      <div class="history-list" data-timelapse-list>${this.timelapseListHtml(lang)}</div>
      <div class="history-detail-overlay" data-timelapse-detail ${selected?"":"hidden"}>${this.timelapseDetailHtml(selected,lang)}</div>
    </div>`;
  }
  bindTimelapses(lang){
    const root=this.shadowRoot;if(!root?.querySelector)return;
    const panel=root.querySelector(".timelapse-panel");
    if(!panel||!this.timelapsesEnabled())return;
    this._timelapseLang=lang;
    const section=panel.closest?.(".u1-block");
    if(section?.classList?.contains("collapsed")||this.preview)return;
    const refreshList=()=>{
      const list=root.querySelector("[data-timelapse-list]");
      if(list)list.innerHTML=this.timelapseListHtml(lang);
      const all=this._timelapseData||[];
      const items=all.slice(0,this.timelapseVisibleCount(all.length));
      list?.querySelector("[data-timelapse-more]")?.addEventListener("click",()=>{this._timelapseVisibleCount=this.timelapseVisibleCount(all.length)+this.timelapsePageSize();refreshList();});
      list?.querySelectorAll("[data-timelapse-index]").forEach(button=>{
        button.addEventListener("click",async()=>{
          const item=items[Number(button.dataset.timelapseIndex)];
          if(!item)return;
          this._timelapseSelected=item.path;
          await this.ensureControlScreenSession(this.timelapseFileUrl(item.path)).catch(()=>{});
          const detail=root.querySelector("[data-timelapse-detail]");
          if(detail){detail.innerHTML=this.timelapseDetailHtml(item,lang);detail.hidden=false;}
          this.bindTimelapseDetail(lang,item);
          list.querySelectorAll(".timelapse-item").forEach(el=>el.classList.toggle("selected",el===button));
        });
      });
      this.loadHistoryThumbs(panel);
    };
    panel.querySelector("[data-timelapse-page-size]")?.addEventListener("change",event=>{this._timelapsePageSize=Number(event.currentTarget.value);this.timelapseResetPagination();refreshList();});
    panel.querySelector("[data-timelapse-default]")?.addEventListener("change",async event=>{
      const enabled=event.currentTarget.checked;
      event.currentTarget.disabled=true;
      const ok=await this.setTimelapseDefault(enabled);
      if(!ok)event.currentTarget.checked=!enabled;
      event.currentTarget.disabled=!this.controlScreenIsAdmin();
    });
    const selected=(this._timelapseData||[]).find(item=>item.path===this._timelapseSelected)||null;
    if(selected)this.bindTimelapseDetail(lang,selected);
    const now=Date.now();
    const stale=!this._timelapseLoadedAt||now-this._timelapseLoadedAt>60000;
    const retry=this._timelapseRetryOnExpand===true;
    this._timelapseRetryOnExpand=false;
    if(!this._timelapseLoading&&(!this._timelapseData&&(retry||!this._timelapseError||now-(this._timelapseLastAttempt||0)>15000))){
      this._timelapseLastAttempt=now;this._timelapseError="";
      refreshList();
      this.loadTimelapseData().then(()=>refreshList()).catch(()=>refreshList());
    }else if(!this._timelapseLoading&&this._timelapseData&&(retry?stale:now-(this._timelapseLoadedAt||0)>120000)){
      refreshList();
      this.loadTimelapseData(true).then(()=>refreshList()).catch(()=>refreshList());
    }else{
      refreshList();
      if(this._timelapseLoading)this._timelapseLoading.then(()=>refreshList()).catch(()=>refreshList());
    }
  }
  timelapseDefaultEntity(){
    const proxy=this.integrationProxyBase();
    if(!proxy)return "";
    const matches=Object.entries(this._hass?.states||{})
      .filter(([id,state])=>id.startsWith("switch.")
        &&state?.attributes?.snapmaker_u1_timelapse_default===true
        &&state?.attributes?.proxy_base===proxy)
      .map(([id])=>id);
    return matches.length===1?matches[0]:"";
  }
  timelapseDefaultHtml(lang){
    const entity=this.timelapseDefaultEntity()||this._timelapseDefaultEntity||"";
    if(!entity)return "";
    this._timelapseDefaultEntity=entity;
    const state=this._hass?.states?.[entity]?.state;
    const on=this._timelapseDefaultPending&&this._timelapseDefaultOptimistic!==undefined
      ?this._timelapseDefaultOptimistic
      :state==="on"||(state!=="off"&&this._timelapseDefaultLastOn===true);
    if(state==="on"||state==="off")this._timelapseDefaultLastOn=state==="on";
    const disabled=!this.controlScreenIsAdmin()||this._timelapseDefaultPending;
    return `<label class="timelapse-default" title="${this.esc(snapmakerTimelapseText("recordDefaultNote",lang))}">
      <span>${this.esc(snapmakerTimelapseText("recordDefault",lang))}</span>
      <input type="checkbox" data-timelapse-default ${on?"checked":""} ${disabled?"disabled":""} aria-label="${this.esc(snapmakerTimelapseText("recordDefault",lang))}">
      <span class="timelapse-default-track" aria-hidden="true"></span>
    </label>`;
  }
  async setTimelapseDefault(enabled){
    const entity=this.timelapseDefaultEntity();
    if(!entity||!this.controlScreenIsAdmin()||this._timelapseDefaultPending)return false;
    this._timelapseDefaultPending=true;this._timelapseDefaultOptimistic=enabled;
    try{
      await this._hass.callService("switch",enabled?"turn_on":"turn_off",{entity_id:entity});
      return true;
    }catch(error){
      console.error("Snapmaker U1 timelapse default failed",error?.message||error);
      return false;
    }finally{this._timelapseDefaultPending=false;this._timelapseDefaultOptimistic=undefined;}
  }
  async deleteTimelapseItem(item,lang,callbacks={}){
    if(!this.controlScreenIsAdmin()){window.alert(snapmakerHistoryText("deleteAdminOnly",lang));return false;}
    if(!item?.path)return false;
    const message=snapmakerTimelapseText("deleteConfirm",lang)
      .replace("{name}",item.name)
      .replace("{date}",this.historyFormatDate(item.date,lang)||"—")
      .replace("{size}",this.timelapseFormatSize(item.size)||"—");
    if(!window.confirm(message))return false;
    const encoded=String(item.path).split("/").map(encodeURIComponent).join("/");
    const url=this.historyUrl("server/files/timelapse/"+encoded);
    try{
      await this.ensureControlScreenSession(url);
      const response=await this.fetchIngress(url,{method:"DELETE"});
      if(!response.ok)throw new Error("timelapse delete HTTP "+response.status);
      const index=(this._timelapseData||[]).findIndex(video=>video.path===item.path);
      if(index>=0)this._timelapseData.splice(index,1);
      this._timelapseSelected="";
      callbacks.onAccepted?.();
      this._timelapseDeleteVerification=(async()=>{
        if(item.cover){
          const coverEncoded=String(item.cover).split("/").map(encodeURIComponent).join("/");
          await this.fetchIngress(this.historyUrl("server/files/timelapse/"+coverEncoded),{method:"DELETE"}).catch(()=>{});
        }
        let gone=false;
        for(let attempt=0;attempt<3&&!gone;attempt++){
          if(attempt)await new Promise(resolve=>setTimeout(resolve,350));
          await this.loadTimelapseData(true);
          gone=!(this._timelapseData||[]).some(video=>video.path===item.path);
          if(!gone&&attempt<2&&this._timelapseData)
            this._timelapseData=this._timelapseData.filter(video=>video.path!==item.path);
        }
        if(!gone)throw new Error("timelapse still present after delete");
        callbacks.onVerified?.();
      })().catch(error=>{
        console.error("Snapmaker U1 timelapse delete verification failed",error?.message||error);
        if(this._timelapseData&&!this._timelapseData.some(video=>video.path===item.path))
          this._timelapseData.splice(Math.min(Math.max(index,0),this._timelapseData.length),0,item);
        this._timelapseSelected=item.path;
        callbacks.onError?.(item,error);
        window.alert(snapmakerTimelapseText("deleteError",lang));
      });
      return true;
    }catch(error){
      console.error("Snapmaker U1 timelapse delete failed",error?.message||error);
      window.alert(snapmakerTimelapseText("deleteError",lang));
      return false;
    }
  }
  timelapseBufferReady(video){
    if(!video)return false;
    if(Number(video.readyState)>=4)return true;
    const duration=Number(video.duration),now=Number(video.currentTime)||0;
    if(!Number.isFinite(duration)||duration<=0||!video.buffered)return false;
    const needed=Math.min(4,duration);
    for(let i=0;i<video.buffered.length;i++){
      if(video.buffered.start(i)<=now+0.25&&video.buffered.end(i)-now>=needed)return true;
    }
    return false;
  }
  // Beta.18: progressive playback. Range-fetch the tail for
  // moov, transmux complete H.264 samples into fragmented MP4
  // for MediaSource while the single download continues, and
  // start once the buffer cannot underrun at the measured
  // rate. All chunks are kept: MSE/codec/parse failure falls
  // back to the beta.17 complete local blob, which also serves
  // Download. Beta.19 hides download progress entirely: only a
  // brief buffering note shows until playback starts.
  async streamTimelapse(item,lang,video,overlay,downloadButton){
    const url=this.timelapseFileUrl(item.path);
    await this.ensureControlScreenSession(url);
    const controller=typeof AbortController!=="undefined"?new AbortController():null;
    this._timelapseDownloadAbort=controller;
    const signal=controller?{signal:controller.signal}:{};
    const bufferingNote=overlay?.querySelector?.("[data-timelapse-buffering]");
    const state={
      chunks:[],received:0,total:Number(item.size)||0,startedAt:Date.now(),
      meta:null,mediaSource:null,sourceBuffer:null,mseUrl:"",appendQueue:[],appending:false,
      nextSample:0,decodeTime:0,sequence:1,appendedSeconds:0,playing:false,failed:false,complete:false
    };
    this._timelapsePlayback=state;
    const hideBuffering=()=>{if(bufferingNote)bufferingNote.hidden=true;};
    const extract=(offset,size)=>{
      const out=new Uint8Array(size);let written=0,position=0;
      for(const chunk of state.chunks){
        const chunkEnd=position+chunk.length;
        if(chunkEnd>offset&&position<offset+size){
          const from=Math.max(0,offset-position),to=Math.min(chunk.length,offset+size-position);
          out.set(chunk.subarray(from,to),written);written+=to-from;
        }
        position=chunkEnd;
        if(written>=size)break;
      }
      return written===size?out:null;
    };
    const failMse=()=>{
      if(state.failed)return;
      state.failed=true;state.appendQueue=[];
      // Playback continues from the complete blob once the
      // download finishes; nothing is re-downloaded.
    };
    const pumpQueue=()=>{
      if(state.failed||state.appending||!state.sourceBuffer||state.sourceBuffer.updating)return;
      const next=state.appendQueue.shift();
      if(!next){
        if(state.complete&&state.mediaSource?.readyState==="open"){
          try{state.mediaSource.endOfStream();}catch(error){}
        }
        return;
      }
      state.appending=true;
      try{state.sourceBuffer.appendBuffer(next);}
      catch(error){state.appending=false;failMse();}
    };
    const maybeStart=()=>{
      if(state.playing||state.failed||!state.meta)return;
      const elapsed=Math.max(0.25,(Date.now()-state.startedAt)/1000);
      const rate=state.received/elapsed;
      const mediaBitrate=state.total>0&&state.meta.duration>0?state.total/state.meta.duration:0;
      if(snapmakerTimelapseStartReady(state.appendedSeconds,state.meta.duration,rate,mediaBitrate,state.complete)){
        state.playing=true;
        hideBuffering();
        video.play?.().catch(()=>{});
      }
    };
    const feedSamples=()=>{
      if(!state.meta||state.failed||!state.sourceBuffer)return;
      while(state.nextSample<state.meta.samples.length){
        const group=[];let bytes=0;
        while(state.nextSample+group.length<state.meta.samples.length&&group.length<12&&bytes<1572864){
          const sample=state.meta.samples[state.nextSample+group.length];
          if(sample.offset+sample.size>state.received)break;
          group.push(sample);bytes+=sample.size;
        }
        if(!group.length)break;
        const parts=group.map(sample=>extract(sample.offset,sample.size));
        if(parts.some(part=>!part))break;
        const fragment=snapmakerTimelapseFragment(state.meta,state.nextSample,parts,state.sequence++,state.decodeTime);
        state.decodeTime+=group.reduce((sum,sample)=>sum+sample.duration,0);
        state.nextSample+=group.length;
        state.appendedSeconds=state.decodeTime/state.meta.timescale;
        state.appendQueue.push(fragment);
        pumpQueue();
        maybeStart();
        if(group.length<12&&state.nextSample<state.meta.samples.length
          &&state.meta.samples[state.nextSample].offset+state.meta.samples[state.nextSample].size>state.received)break;
      }
    };
    const setupMse=meta=>{
      if(typeof MediaSource==="undefined"||!MediaSource.isTypeSupported?.(meta.mime))return false;
      state.meta=meta;
      state.mediaSource=new MediaSource();
      state.mseUrl=URL.createObjectURL(state.mediaSource);
      this._timelapseMseUrl=state.mseUrl;
      video.src=state.mseUrl;
      state.sourceOpen=new Promise(resolve=>{state.resolveSourceOpen=resolve;});
      state.mediaSource.addEventListener("sourceopen",()=>{
        state.resolveSourceOpen?.();
        if(this._timelapseSelected!==item.path||state.failed)return;
        try{
          state.sourceBuffer=state.mediaSource.addSourceBuffer(meta.mime);
          state.sourceBuffer.addEventListener("updateend",()=>{state.appending=false;pumpQueue();maybeStart();});
          state.sourceBuffer.addEventListener("error",failMse);
          try{state.mediaSource.duration=meta.duration;}catch(error){}
          state.appendQueue.push(meta.initSegment);
          pumpQueue();feedSamples();
        }catch(error){failMse();}
      });
      video.addEventListener?.("error",()=>{if(!state.complete)failMse();},{once:true});
      return true;
    };
    // Tail range first: moov sits at the end of Moonraker MP4s.
    let response=null;
    if(state.total>0){
      const tailSize=Math.min(state.total,1048576);
      const tail=await this.fetchIngress(url,{...signal,headers:{Range:"bytes="+(state.total-tailSize)+"-"}});
      if(tail.status===206){
        const tailBytes=new Uint8Array(await tail.arrayBuffer());
        const meta=snapmakerParseTimelapseMp4(tailBytes);
        if(meta)setupMse(meta);
      }else if(tail.ok){
        // Range ignored: this response is the whole file, so
        // use it as the download and play the complete blob.
        response=tail;
      }
    }
    if(!response){
      response=await this.fetchIngress(url,signal);
      if(!response.ok)throw new Error("timelapse HTTP "+response.status);
    }
    state.total=Number(response.headers?.get?.("content-length"))||state.total;
    if(response.body?.getReader){
      const reader=response.body.getReader();
      for(;;){
        const {done,value}=await reader.read();
        if(done)break;
        if(value){state.chunks.push(value);state.received+=value.byteLength||value.length||0;feedSamples();}
        if(this._timelapseSelected!==item.path)throw new Error("timelapse download cancelled");
      }
    }else{
      const blob=await response.blob();
      state.chunks=[new Uint8Array(await blob.arrayBuffer())];
      state.received=blob.size;feedSamples();
    }
    if(this._timelapseSelected!==item.path)throw new Error("timelapse download cancelled");
    if(!state.received)throw new Error("timelapse empty");
    state.complete=true;
    const blob=new Blob(state.chunks,{type:response.headers?.get?.("content-type")||"video/mp4"});
    if(this._timelapseBlobUrl)URL.revokeObjectURL(this._timelapseBlobUrl);
    this._timelapseBlob=blob;
    this._timelapseBlobUrl=URL.createObjectURL(blob);
    if(downloadButton)downloadButton.disabled=false;
    if(state.meta&&!state.failed&&!state.sourceBuffer&&state.sourceOpen)
      await Promise.race([state.sourceOpen,new Promise(resolve=>setTimeout(resolve,2000))]);
    feedSamples();pumpQueue();
    if(state.meta&&!state.failed&&state.sourceBuffer&&state.nextSample>=state.meta.samples.length){
      maybeStart();
      hideBuffering();
      return blob;
    }
    // Fallback: complete local blob, preserving position.
    const resumeAt=Number(video.currentTime)||0;
    const wasPlaying=state.playing&&!video.paused;
    if(state.mseUrl){URL.revokeObjectURL(state.mseUrl);if(this._timelapseMseUrl===state.mseUrl)this._timelapseMseUrl="";}
    video.src=this._timelapseBlobUrl;
    if(resumeAt>0)video.addEventListener?.("loadedmetadata",()=>{try{video.currentTime=resumeAt;}catch(error){}},{once:true});
    hideBuffering();
    if(wasPlaying||!state.playing)video.play?.().catch(()=>{});
    return blob;
  }
  bindTimelapseDetail(lang,item){
    const root=this.shadowRoot;if(!root?.querySelector||!item)return;
    const overlay=root.querySelector("[data-timelapse-detail]");
    const video=root.querySelector("[data-timelapse-video]");
    const closeDetail=()=>{
      this._timelapseSelected="";
      this._timelapseDownloadAbort?.abort?.();
      this._timelapseDownloadAbort=null;
      this._timelapsePlayback=null;
      if(video){video.pause?.();video.removeAttribute("src");video.load?.();}
      if(this._timelapseBlobUrl){URL.revokeObjectURL(this._timelapseBlobUrl);this._timelapseBlobUrl="";}
      if(this._timelapseMseUrl){URL.revokeObjectURL(this._timelapseMseUrl);this._timelapseMseUrl="";}
      this._timelapseBlob=null;
      if(overlay){overlay.innerHTML="";overlay.hidden=true;}
      root.querySelectorAll(".timelapse-item.selected").forEach(el=>el.classList.remove("selected"));
      if(this.isConnected)this.render();
    };
    root.querySelector("[data-timelapse-close]")?.addEventListener("click",closeDetail);
    overlay?.addEventListener("click",event=>{if(event.target===overlay)closeDetail();});
    overlay?.addEventListener("keydown",event=>{if(event.key==="Escape")closeDetail();});
    root.querySelector("[data-timelapse-close]")?.focus?.();
    root.querySelector("[data-timelapse-delete]")?.addEventListener("click",async event=>{
      if(event.currentTarget.disabled||this._timelapseDeletePending)return;
      this._timelapseDeletePending=true;event.currentTarget.disabled=true;
      try{
        await this.deleteTimelapseItem(item,lang,{
          onAccepted:()=>{closeDetail();this.bindTimelapses(lang);},
          onVerified:()=>{this.bindTimelapses(lang);},
          onError:failed=>{
            const detail=root.querySelector("[data-timelapse-detail]");
            if(detail){detail.innerHTML=this.timelapseDetailHtml(failed,lang);detail.hidden=false;}
            this.bindTimelapseDetail(lang,failed);
          }
        });
      }finally{this._timelapseDeletePending=false;}
    });
    const downloadButton=root.querySelector("[data-timelapse-download]");
    downloadButton?.addEventListener("click",()=>{
      if(!this._timelapseBlobUrl||downloadButton.disabled)return;
      const link=document.createElement("a");
      link.href=this._timelapseBlobUrl;link.download=item.name;
      document.body.appendChild(link);link.click();link.remove();
    });
    if(!video||video.dataset.timelapseBound===item.path)return;
    video.dataset.timelapseBound=item.path;
    // Beta.18: progressive MSE playback while downloading,
    // complete-blob fallback (see streamTimelapse).
    (async()=>{
      try{
        await this.streamTimelapse(item,lang,video,overlay,downloadButton);
      }catch(error){
        if(this._timelapseSelected!==item.path||error?.name==="AbortError")return;
        const buffering=overlay?.querySelector?.("[data-timelapse-buffering]");
        if(buffering)buffering.hidden=true;
        const note=overlay?.querySelector?.("[data-timelapse-error]");
        if(note)note.hidden=false;
      }finally{
        if(this._timelapseSelected===item.path)this._timelapseDownloadAbort=null;
      }
    })();
  }

  // Build-plate map (beta.13, cancel object beta.14). Klipper
  // exclude_object carries each labelled object's centre and
  // polygon, the current and excluded objects; toolhead carries
  // position and axis limits. Cancelling sends EXCLUDE_OBJECT
  // through Moonraker over the same hass_ingress panel, guarded:
  // admin only, only while printing, never the current, only or
  // already-excluded object, irreversible confirmation naming
  // it, fresh re-check before sending and re-read afterwards.
  plateMapEnabled(){
    return this.config?.show_plate_map!==false&&this.ingressTouchEnabled()&&Boolean(this.touchScreenUrl());
  }
  normalizePlateMap(raw){
    const status=raw?.status||raw||{};
    const exclude=status.exclude_object||{};
    const toolhead=status.toolhead||{};
    const stats=status.print_stats||{};
    const sd=status.virtual_sdcard||{};
    const task=status.print_task_config||{};
    const point=value=>{
      const x=Number(value?.[0]),y=Number(value?.[1]);
      return Number.isFinite(x)&&Number.isFinite(y)?[x,y]:null;
    };
    const objects=(Array.isArray(exclude.objects)?exclude.objects:[]).map(item=>({
      name:String(item?.name||""),
      center:point(item?.center),
      polygon:(Array.isArray(item?.polygon)?item.polygon:[]).map(point).filter(Boolean)
    })).filter(item=>item.name&&(item.center||item.polygon.length>=3));
    const min=point(toolhead.axis_minimum)||[0,0];
    const max=point(toolhead.axis_maximum)||[271,335];
    const position=Array.isArray(toolhead.position)?toolhead.position.map(Number):[];
    return {
      objects,
      excluded:new Set(Array.isArray(exclude.excluded_objects)?exclude.excluded_objects.map(String):[]),
      current:exclude.current_object?String(exclude.current_object):"",
      min,max,
      nozzle:point(position),
      z:Number.isFinite(position[2])?position[2]:null,
      state:String(stats.state||"").toLowerCase(),
      filename:String(stats.filename||""),
      layer:Number.isFinite(Number(stats.info?.current_layer))?Number(stats.info.current_layer):null,
      totalLayers:Number(stats.info?.total_layer)||null,
      progress:Number.isFinite(Number(sd.progress))?Number(sd.progress):null,
      printDuration:Number.isFinite(Number(stats.print_duration))?Number(stats.print_duration):null,
      totalDuration:Number.isFinite(Number(stats.total_duration))?Number(stats.total_duration):null,
      filamentUsed:Number.isFinite(Number(stats.filament_used))?Number(stats.filament_used):null,
      speedFactor:Number.isFinite(Number(status.gcode_move?.speed_factor))?Number(status.gcode_move.speed_factor):null,
      filePosition:Number.isFinite(Number(sd.file_position))?Number(sd.file_position):null,
      fileSize:Number.isFinite(Number(sd.file_size))?Number(sd.file_size):null,
      activeTool:["extruder","extruder1","extruder2","extruder3"].indexOf(toolhead.extruder)>=0
        ?["extruder","extruder1","extruder2","extruder3"].indexOf(toolhead.extruder):null,
      extruderMap:Array.isArray(task.extruder_map_table)?task.extruder_map_table.map(v=>Number.isFinite(Number(v))?Number(v):null):[],
      physicalColors:(Array.isArray(task.filament_color_rgba)?task.filament_color_rgba:Array.isArray(task.filament_color)?task.filament_color:[])
        .map(v=>{const m=String(v||"").trim().match(/^#?([0-9a-fA-F]{6})(?:[0-9a-fA-F]{2})?$/);return m?"#"+m[1].toUpperCase():"";})
    };
  }
  async loadPlateMapData(){
    if(this._plateMapLoading)return this._plateMapLoading;
    this._plateMapLoading=(async()=>{
      const path="printer/objects/query?exclude_object&toolhead&print_stats&virtual_sdcard&gcode_move&print_task_config";
      try{
        return this.normalizePlateMap(await this.fetchIngressJson(path));
      }catch(error){
        // One bounded retry covers Ingress session races and a
        // transient Moonraker/proxy hiccup; stale map data stays.
        if(!this.integrationProxyInUse())
          await this.ensureControlScreenSession(this.historyUrl(path),true);
        await new Promise(resolve=>setTimeout(resolve,650));
        return this.normalizePlateMap(await this.fetchIngressJson(path));
      }
    })();
    try{
      const data=await this._plateMapLoading;
      this._plateMapData=data;this._plateMapError="";this._plateMapLoadedAt=Date.now();
      return data;
    }catch(error){
      this._plateMapError=String(error?.message||error);throw error;
    }finally{this._plateMapLoading=null;}
  }
  plateObjectLabel(name){
    return String(name||"")
      .replace(/[_\s]+ID[_\s]+\d+([_\s]+COPY[_\s]+\d+)?$/i,"")
      .replace(/[_\s]+COPY[_\s]+\d+$/i,"")
      .replace(/\.(stl|3mf|obj|step|stp)$/i,"")
      .replace(/_/g," ").trim();
  }
  plateMapStateText(state,lang){
    return ["printing","paused","standby","complete","cancelled"].includes(state)
      ?snapmakerPlateText(state,lang):state;
  }
  plateLayerCacheStore(entry){
    if(!entry?.key||!entry.text)return entry;
    if(!this._plateLayerCache)this._plateLayerCache=new Map();
    this._plateLayerCache.delete(entry.key);
    this._plateLayerCache.set(entry.key,entry);
    // Keep the last few layers of this file: a new layer takes
    // seconds to fetch, and the previous trace must stay on
    // screen meanwhile instead of vanishing every layer.
    while(this._plateLayerCache.size>4)
      this._plateLayerCache.delete(this._plateLayerCache.keys().next().value);
    this._plateLayerPath=entry;
    return entry;
  }
  plateLayerCached(data){
    const key=this.plateLayerKey(data);
    const exact=this._plateLayerCache?.get(key)
      ||(this._plateLayerPath?.key===key?this._plateLayerPath:null);
    if(exact?.text)return exact;
    // Same file, most recent layer we have: shown while the new
    // layer downloads, then swapped without a blank frame.
    const prefix=String(data?.filename||"")+"|";
    let best=null;
    for(const entry of (this._plateLayerCache?.values()||[]))
      if(entry.text&&entry.key.startsWith(prefix))best=entry;
    if(!best&&this._plateLayerPath?.text&&this._plateLayerPath.key.startsWith(prefix))
      best=this._plateLayerPath;
    return best;
  }
  plateLayerPathSegments(data){
    const cached=this.plateLayerCached(data);
    if(!cached?.text)return null;
    const exact=cached.key===this.plateLayerKey(data);
    // Previous layer: split at its own end (all printed) rather
    // than at the new layer's file position.
    const split=exact?data.filePosition:cached.startOffset+cached.text.length;
    return snapmakerParseLayerPath(cached.text,cached.startOffset,split,cached.layerStart);
  }
  plateLayerKey(data){
    return data&&data.filename&&Number(data.layer)>=1?[data.filename,data.layer,data.fileSize||""].join("|"):"";
  }

  plateLiveLayer(data){
    const layer=Number(data?.layer);
    return Number.isFinite(layer)?Math.max(1,layer):1;
  }
  plateDisplayLayer(data){
    const total=Number(this._plateLayerView?.total_layers||data?.totalLayers)||null;
    let layer=this.plateLiveLayer(data);
    if(total)layer=Math.min(total,Math.max(1,layer));
    return Math.max(1,layer);
  }
  plateViewMode(){
    if(this._plateViewMode==="bed"||this._plateViewMode==="piece")return this._plateViewMode;
    try{this._plateViewMode=localStorage.getItem("snapmaker-u1-layer-view-mode")==="piece"?"piece":"bed";}
    catch(error){this._plateViewMode="bed";}
    return this._plateViewMode;
  }
  plateLayerViewPayload(data){
    const payload=this._plateLayerView;
    if(!payload||payload.filename!==data?.filename)return null;
    return Number(payload.layer)===this.plateDisplayLayer(data)?payload:null;
  }
  async loadPlateLayerView(data){
    if(!this.integrationProxyInUse()||!data?.filename)return null;
    const layer=this.plateDisplayLayer(data);
    const key=data.filename+"|"+layer;
    if(this._plateLayerView?.filename===data.filename
      &&Number(this._plateLayerView.layer)===layer)return this._plateLayerView;
    if(this._plateLayerViewLoadingKey===key)return null;
    if(Date.now()-((this._plateLayerViewFailedAt||{})[key]||0)<5000)return null;
    this._plateLayerViewLoadingKey=key;
    try{
      const payload=await this.fetchIngressJson(
        "layer-view?filename="+encodeURIComponent(data.filename)+"&layer="+layer);
      if(!payload||!Array.isArray(payload.segments))throw new Error("layer view payload");
      this._plateLayerView=payload;
      return payload;
    }catch(error){
      if(!this._plateLayerViewFailedAt)this._plateLayerViewFailedAt={};
      this._plateLayerViewFailedAt[key]=Date.now();
      // Older integration / no endpoint: bounded-range fallback.
      return this.loadPlateLayerPath({...data,layer:this.plateLiveLayer(data)});
    }finally{this._plateLayerViewLoadingKey="";}
  }
  plateLogicalColor(data,ctx,tool){
    const valid=value=>{
      const m=String(value||"").trim().match(/^#?([0-9a-fA-F]{6})(?:[0-9a-fA-F]{2})?$/);
      return m?"#"+m[1].toUpperCase():"";
    };
    const physical=Number(data?.extruderMap?.[tool]);
    return valid(Number.isInteger(physical)?data?.physicalColors?.[physical]:"")
      ||valid(this._plateLayerView?.file_colors?.[tool])
      ||valid(ctx?.headColors?.[tool])
      ||["#65c9ff","#f0a13c","#7ee787","#ff7b72"][tool%4];
  }
  plateLayerGroups(data,ctx){
    const payload=this.plateLayerViewPayload(data);
    if(payload){
      const live=this.plateLiveLayer(data),display=Number(payload.layer);
      let position;
      if(display<live)position=payload.end_offset+1;
      else if(display>live||Number(data.layer)===0)position=payload.start_offset-1;
      else position=Number.isFinite(Number(data.filePosition))?Number(data.filePosition)
        :(Number(data.progress)&&Number(data.fileSize)?data.progress*data.fileSize:payload.start_offset-1);
      const groups=new Map();
      for(const segment of payload.segments){
        const [tool,kind,offset,object,flat]=segment;
        if(!Array.isArray(flat)||flat.length<4)continue;
        const printed=Number(offset)<=position;
        const excluded=Boolean(object&&data.excluded?.has(object));
        const key=[tool,kind,printed?1:0,excluded?1:0].join("|");
        if(!groups.has(key))groups.set(key,{tool:Number(tool)||0,kind:Number(kind)||0,printed,excluded,paths:[]});
        const points=[];
        for(let i=0;i+1<flat.length;i+=2)points.push([flat[i],flat[i+1]]);
        groups.get(key).paths.push(points);
      }
      return {groups:[...groups.values()],bounds:payload.view_bounds||null,
        tools:payload.tools||[],payload,position};
    }
    const segments=this.plateLayerPathSegments(data);
    if(!segments)return null;
    const active=Number.isInteger(data.activeTool)?data.activeTool:ctx?.active;
    const tool=Number.isInteger(active)?active:0;
    const groups=[];
    const add=(paths,kind,printed)=>{if(paths?.length)groups.push({tool,kind,printed,excluded:false,paths});};
    add(segments.pending,0,false);add(segments.printed,0,true);
    add(segments.supportPending,1,false);add(segments.supportPrinted,1,true);
    return {groups,bounds:segments.bounds,tools:[tool],payload:null,position:data.filePosition};
  }
  async fetchGcodeRange(filename,start,end){
    const url=this.historyUrl("server/files/gcodes/"+filename.split("/").map(encodeURIComponent).join("/"));
    await this.ensureControlScreenSession(url);
    const response=await this.fetchIngress(url,{headers:{Range:"bytes="+start+"-"+end}});
    if(!response.ok&&response.status!==206)throw new Error("gcode HTTP "+response.status);
    if(response.status===206)return response.text();
    // Server ignored Range (Moonraker G-code download can return
    // the whole 18 MB Charizard file): stream and keep only the
    // requested window instead of failing on file size.
    if(response.body?.getReader){
      const reader=response.body.getReader(),decoder=new TextDecoder();
      let position=0,out="";
      for(;;){
        const {done,value}=await reader.read();
        if(done)break;
        const chunkStart=position;position+=value.byteLength;
        if(position<=start)continue;
        if(chunkStart>end){try{await reader.cancel();}catch(error){}break;}
        const piece=value.subarray(Math.max(0,start-chunkStart),Math.min(value.byteLength,end-chunkStart+1));
        out+=decoder.decode(piece,{stream:true});
        if(position>end){try{await reader.cancel();}catch(error){}break;}
      }
      return out+decoder.decode();
    }
    const text=await response.text();
    return text.slice(start,end+1);
  }
  async loadPlateLayerPath(data){
    const key=this.plateLayerKey(data);
    if(!data.filePosition&&data.progress&&data.fileSize)
      data={...data,filePosition:Math.floor(data.progress*data.fileSize)};
    if(!key||!data.filePosition||!["printing","paused"].includes(data.state))return null;
    const hit=this._plateLayerCache?.get(key)
      ||(this._plateLayerPath?.key===key?this._plateLayerPath:null);
    if(hit?.text)return hit;
    if(Date.now()-((this._plateLayerFailedAt||{})[key]||0)<5000)return null;
    if(this._plateLayerLoadingKey===key)return null;
    this._plateLayerLoadingKey=key;
    try{
      const marker=/(^|\n);\s*(?:LAYER_CHANGE|CHANGE_LAYER|LAYER:|LAYER_NUM(?:BER)?:|layer \d+\/|LAYER \d+\b|layer_change\b|SET_PRINT_STATS_INFO\s+CURRENT_LAYER=)/gi;
      const chunk=1048576,maxScan=8388608;
      let start=Math.max(0,data.filePosition-chunk),text="",startOffset=start,found=-1;
      while(true){
        text=await this.fetchGcodeRange(data.filename,start,data.filePosition-1);
        startOffset=start;
        let match;marker.lastIndex=0;found=-1;
        while((match=marker.exec(text)))found=match.index+(match[1]?1:0);
        if(found>=0||start===0||data.filePosition-start>=maxScan)break;
        start=Math.max(0,start-chunk);
      }
      if(found<0){
        // No marker in 8 MB behind the head (Snapmaker Orca
        // variants): parse the bounded window around the file
        // position itself rather than showing contour only.
        const winStart=Math.max(0,data.filePosition-2097152);
        let win=await this.fetchGcodeRange(data.filename,winStart,data.filePosition-1);
        let cursor=data.filePosition;
        const fileEnd=data.fileSize?data.fileSize-1:cursor+2097152;
        while(cursor<=fileEnd&&win.length<4194304){
          const end=Math.min(fileEnd,cursor+chunk-1);
          const tail=await this.fetchGcodeRange(data.filename,cursor,end);
          if(!tail)break;
          win+=tail;cursor=end+1;
          if(tail.length<chunk)break;
        }
        return this.plateLayerCacheStore({key,text:win,startOffset:winStart,layerStart:winStart});
      }
      const seedStart=Math.max(0,found-131072);
      let layerText=text.slice(seedStart),layerStart=startOffset+found;
      const layerTextStart=startOffset+seedStart;
      let cursor=data.filePosition;
      const fileEnd=data.fileSize?data.fileSize-1:cursor+maxScan;
      while(cursor<=fileEnd&&layerText.length<maxScan){
        const end=Math.min(fileEnd,cursor+chunk-1);
        const tail=await this.fetchGcodeRange(data.filename,cursor,end);
        if(!tail)break;
        layerText+=tail;cursor=end+1;
        // Search only beyond the current file position: the
        // current layer marker is inside layerText (seeded before
        // it) and matching it truncated the layer to the marker,
        // which is why Charizard showed contour only.
        const searchFrom=Math.max(1,data.filePosition-layerTextStart);
        marker.lastIndex=0;
        const next=marker.exec(layerText.slice(searchFrom));
        if(next){layerText=layerText.slice(0,searchFrom+next.index+(next[1]?1:0));break;}
        if(tail.length<chunk)break;
      }
      if(!snapmakerParseLayerPath(layerText,layerTextStart,data.filePosition,layerStart)){
        // Marker found but no extrusion parsed (E-state seed or
        // slicer dialect): fall back to the bounded window around
        // the file position instead of contour-only all layer.
        const winStart=Math.max(0,data.filePosition-2097152);
        let win=await this.fetchGcodeRange(data.filename,winStart,data.filePosition-1);
        let c2=data.filePosition;const end2=data.fileSize?data.fileSize-1:c2+2097152;
        while(c2<=end2&&win.length<4194304){const e2=Math.min(end2,c2+chunk-1);const t2=await this.fetchGcodeRange(data.filename,c2,e2);if(!t2)break;win+=t2;c2=e2+1;if(t2.length<chunk)break;}
        return this.plateLayerCacheStore({key,text:win,startOffset:winStart,layerStart:winStart});
      }
      return this.plateLayerCacheStore({key,text:layerText,startOffset:layerTextStart,layerStart});
    }catch(error){
      // Failure keeps the cached trace on screen; retry soon.
      if(!this._plateLayerFailedAt)this._plateLayerFailedAt={};
      this._plateLayerFailedAt[key]=Date.now();
      return null;
    }finally{this._plateLayerLoadingKey="";}
  }
  plateMapBodyHtml(lang){
    if(!this._plateMapData&&this._plateMapLoading)
      return `<p class="history-note">${this.esc(snapmakerPlateText("loading",lang))}</p>`;
    if(this._plateMapError&&!this._plateMapData)
      return `<p class="history-note">${this.esc(snapmakerPlateText(this.integrationProxyInUse()?"errorIntegration":"error",lang))}</p>`;
    if(!this._plateMapData)
      return `<p class="history-note">${this.esc(snapmakerPlateText("loading",lang))}</p>`;
    const data=this._plateMapData;
    const ctx=this._plateMapContext||{};
    const active=Number.isInteger(data.activeTool)?data.activeTool
      :Number.isInteger(ctx.active)?ctx.active:null;
    const validColor=value=>{
      const m=String(value||"").trim().match(/^#?([0-9a-fA-F]{6})(?:[0-9a-fA-F]{2})?$/);
      return m?"#"+m[1].toUpperCase():"";
    };
    const colors=[0,1,2,3].map(i=>validColor(data.physicalColors?.[i])
      ||validColor(ctx.headColors?.[i])||"#808080");
    const activeColor=active!==null?colors[active]:"#65c9ff";
    const [minX,minY]=data.min,[maxX,maxY]=data.max;
    const width=Math.max(1,maxX-minX),height=Math.max(1,maxY-minY);
    const X=x=>Math.min(maxX,Math.max(minX,x));
    const Y=y=>maxY-Math.min(maxY,Math.max(minY,y))+minY;
    const layerData=this.plateLayerGroups(data,ctx);
    const payload=layerData?.payload||null;
    const displayLayer=payload?Number(payload.layer):this.plateDisplayLayer(data);
    const totalLayers=Number(payload?.total_layers||data.totalLayers)||null;
    const mode=this.plateViewMode();
    let view=[minX,minY,maxX,maxY];
    if(mode==="piece"){
      const pts=[];
      if(layerData?.bounds)pts.push([layerData.bounds[0],layerData.bounds[1]],
        [layerData.bounds[2],layerData.bounds[3]]);
      for(const item of data.objects){
        if(item.polygon.length>=3)pts.push(...item.polygon);
        else if(item.center)pts.push(item.center);
      }
      if(pts.length){
        let [x1,y1,x2,y2]=[Math.min(...pts.map(q=>q[0])),Math.min(...pts.map(q=>q[1])),
          Math.max(...pts.map(q=>q[0])),Math.max(...pts.map(q=>q[1]))];
        if(!layerData?.bounds){x1-=14;y1-=14;x2+=14;y2+=14;}
        if(x2-x1<70){const c=(x1+x2)/2;x1=c-35;x2=c+35;}
        if(y2-y1<70){const c=(y1+y2)/2;y1=c-35;y2=c+35;}
        view=[Math.max(minX,x1),Math.max(minY,y1),Math.min(maxX,x2),Math.min(maxY,y2)];
      }
    }
    const [viewX1,viewY1,viewX2,viewY2]=view;
    const viewW=Math.max(1,viewX2-viewX1),viewH=Math.max(1,viewY2-viewY1);
    const gridStep=viewW<170?10:25;
    let grid="";
    for(let x=Math.ceil(viewX1/gridStep)*gridStep;x<viewX2;x+=gridStep)
      grid+=`<line x1="${x}" y1="${Y(viewY2)}" x2="${x}" y2="${Y(viewY1)}"/>`;
    for(let y=Math.ceil(viewY1/gridStep)*gridStep;y<viewY2;y+=gridStep)
      grid+=`<line x1="${viewX1}" y1="${Y(y)}" x2="${viewX2}" y2="${Y(y)}"/>`;
    const shapes=data.objects.map((item,index)=>{
      const current=item.name===data.current;
      const excluded=data.excluded.has(item.name);
      const label=this.plateObjectLabel(item.name);
      const cls="plate-object"+(layerData?" has-layer-path":"")+(current?" current":"")
        +(excluded?" excluded":"")+(this._plateSelected===item.name?" selected":"");
      const title=`<title>${this.esc(label)}${excluded?" · "+this.esc(snapmakerPlateText("excluded",lang)):""}</title>`;
      const attrs=`data-plate-object="${index}" role="button" tabindex="0" aria-label="${this.esc(label)}"`;
      const style=current?` style="stroke:${activeColor}"`:"";
      if(item.polygon.length>=3){
        const points=item.polygon.map(([x,y])=>X(x).toFixed(1)+","+Y(y).toFixed(1)).join(" ");
        return `<polygon class="${cls}" ${attrs}${style} points="${points}">${title}</polygon>`;
      }
      const [cx,cy]=item.center;
      return `<g class="${cls}" ${attrs}><rect x="${(X(cx)-9).toFixed(1)}" y="${(Y(cy)-9).toFixed(1)}" width="18" height="18" rx="4"${style}>${title}</rect><circle cx="${X(cx).toFixed(1)}" cy="${Y(cy).toFixed(1)}" r="2.6"/></g>`;
    }).join("");
    const pathD=list=>(list||[]).map(seg=>seg.map(([x,y],i)=>(i?"L":"M")
      +X(x).toFixed(1)+" "+Y(y).toFixed(1)).join("")).join("");
    const groups=[...(layerData?.groups||[])].sort((a,b)=>
      Number(a.printed)-Number(b.printed)||a.kind-b.kind);
    const hasSupports=groups.some(group=>group.kind===1);
    const layerPaths=groups.map(group=>{
      const color=this.plateLogicalColor(data,ctx,group.tool);
      const cls="plate-layer-path"+(group.printed?" printed":" pending")
        +(group.kind===1?" support":"")+(group.kind===2?" prime":"")
        +(group.excluded?" excluded-path":"");
      const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16));
      const dark=(0.2126*rgb[0]+0.7152*rgb[1]+0.0722*rgb[2])<45;
      const halo=dark?`<path class="plate-layer-halo${group.printed?"":" pending"}" d="${pathD(group.paths)}"/>`:"";
      return halo+`<path class="${cls}" data-plate-tool="${group.tool}" style="stroke:${color}" d="${pathD(group.paths)}"/>`;
    }).join("");
    const nozzleR=Math.max(1.7,Math.min(3.6,viewW*0.014));
    const nozzle=data.nozzle
      ?`<g class="plate-gantry" data-plate-gantry transform="translate(0 ${Y(data.nozzle[1]).toFixed(1)})"><rect x="${viewX1}" y="${(-nozzleR*0.55).toFixed(1)}" width="${viewW}" height="${(nozzleR*1.1).toFixed(1)}" rx="${(nozzleR*0.55).toFixed(1)}"/></g><g class="plate-nozzle" data-plate-nozzle transform="translate(${X(data.nozzle[0]).toFixed(1)} ${Y(data.nozzle[1]).toFixed(1)})"><circle class="plate-nozzle-halo" r="${(nozzleR*2.15).toFixed(1)}"/><circle r="${nozzleR.toFixed(1)}"/><circle class="plate-nozzle-dot" r="${(nozzleR*0.36).toFixed(1)}"/><line x1="${(-nozzleR*1.7).toFixed(1)}" y1="0" x2="${(nozzleR*1.7).toFixed(1)}" y2="0"/><line x1="0" y1="${(-nozzleR*1.7).toFixed(1)}" x2="0" y2="${(nozzleR*1.7).toFixed(1)}"/><title>${this.esc(snapmakerPlateText("nozzle",lang))}</title></g>`:"";
    const zValue=payload&&Number.isFinite(Number(payload.z))?Number(payload.z)
      :displayLayer===this.plateLiveLayer(data)&&Number.isFinite(Number(data.z))?Number(data.z):null;
    const layerFacts=[
      totalLayers?snapmakerPlateText("layer",lang)+" "+displayLayer+" / "+totalLayers:"",
      zValue!==null?"Z "+(lang==="en"?zValue.toFixed(2):zValue.toFixed(2).replace(".",","))+" mm":""
    ].filter(Boolean).join(" · ");
    const facts=[
      this.plateMapStateText(data.state,lang),
      data.objects.length>1?data.objects.length+" "+snapmakerPlateText("objects",lang):""
    ].filter(Boolean).join(" · ");
    const chips=[0,1,2,3].map(i=>`<span class="plate-spool-chip${i===active?" active":""}" data-plate-spool="${i}"><b>${i+1}</b><i style="background:${colors[i]}"></i></span>`).join("");
    const tools=[...new Set(layerData?.tools||groups.map(group=>group.tool))].sort((a,b)=>a-b);
    const toolLegend=tools.map(tool=>{
      const physical=Number(data.extruderMap?.[tool]);
      const head=Number.isInteger(physical)&&physical>=0&&physical<=3?physical:tool;
      const label=snapmakerPlateText("filamentToToolhead",lang)
        .replace("{filament}",tool+1).replace("{toolhead}",head+1);
      return `<span><i class="plate-key filament" style="background:${this.plateLogicalColor(data,ctx,tool)}"></i>${this.esc(label)}</span>`;
    }).join("");
    const controls=`<div class="plate-layer-controls">
        <div class="plate-view-buttons">
          <button type="button" data-plate-view-mode="piece" class="${mode==="piece"?"active":""}">${this.esc(snapmakerPlateText("pieceView",lang))}</button>
          <button type="button" data-plate-view-mode="bed" class="${mode==="bed"?"active":""}">${this.esc(snapmakerPlateText("bedView",lang))}</button>
        </div>
      </div>`;
    return `<div class="plate-layer-head"><span class="plate-layer-title"><ha-icon icon="mdi:layers-outline"></ha-icon>${this.esc(snapmakerPlateText("layerView",lang))}</span><span data-plate-layer-facts>${this.esc(layerFacts)}</span></div>
      <div class="plate-spool-chips">${chips}</div>
      <svg class="plate-map-svg" viewBox="${viewX1.toFixed(1)} ${Y(viewY2).toFixed(1)} ${viewW.toFixed(1)} ${viewH.toFixed(1)}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${this.esc(snapmakerPlateText("layerView",lang))}">
        <rect class="plate-map-bed" x="${minX}" y="${minY}" width="${width}" height="${height}" rx="8"/>
        <g class="plate-map-grid">${grid}</g>${shapes}${layerPaths}${nozzle}
      </svg>
      ${controls}
      <div class="plate-map-head"><span data-plate-facts>${this.esc(facts)}</span></div>
      <div class="plate-map-legend">
        ${toolLegend}
        ${layerData?`<span><i class="plate-key printed" style="background:${activeColor}"></i>${this.esc(snapmakerPlateText("printed",lang))}</span><span><i class="plate-key pending"></i>${this.esc(snapmakerPlateText("pending",lang))}</span>${hasSupports?`<span><i class="plate-key supports"></i>${this.esc(snapmakerPlateText("supports",lang))}</span>`:""}`:""}
        ${data.excluded.size?`<span><i class="plate-key excluded"></i>${this.esc(snapmakerPlateText("excluded",lang))}</span>`:""}
        <span class="plate-map-front">${this.esc(snapmakerPlateText("front",lang))} ↓</span>
      </div>
      ${Number(data.layer)===0&&payload?`<p class="history-note">${this.esc(snapmakerPlateText("preparingFirstLayer",lang))}</p>`:""}
      ${!layerData&&data.objects.length&&["printing","paused"].includes(data.state)?`<p class="history-note">${this.esc(snapmakerPlateText("contourOnly",lang))}</p>`:""}
      ${data.objects.length>1&&data.state==="printing"?`<p class="history-note">${this.esc(snapmakerPlateText("tapObject",lang))}</p>`:""}
      ${data.objects.length?"":`<p class="history-note">${this.esc(snapmakerPlateText("empty",lang))}</p>`}`;
  }
  plateObjectCancelGuard(name,lang,data=this._plateMapData){
    const fail=key=>({ok:false,reason:snapmakerPlateText(key,lang)});
    if(!data||!data.objects.some(item=>item.name===name))return fail("unknownObject");
    if(!this.controlScreenIsAdmin())return fail("adminOnly");
    if(data.state!=="printing")return fail("onlyPrinting");
    if(data.excluded.has(name))return fail("alreadyExcluded");
    if(name===data.current)return fail("currentObject");
    const remaining=data.objects.filter(item=>!data.excluded.has(item.name));
    if(remaining.length<=1)return fail("onlyObject");
    if(!this.plateExcludeScript(name))return fail("unsafeName");
    return {ok:true,reason:""};
  }
  plateExcludeScript(name){
    const text=String(name||"");
    // Never let an object name break out of the one G-code line:
    // control characters, quotes, backslash and comment markers
    // are refused; a plain token goes as-is and anything else is
    // one quoted parameter. The whole script is URL-encoded.
    if(!text||/[\u0000-\u001f\u007f"'\\;#]/.test(text))return "";
    const param=/^[A-Za-z0-9_.+\-]+$/.test(text)?text:'"'+text+'"';
    return "EXCLUDE_OBJECT NAME="+param;
  }
  plateObjectDetailHtml(name,lang){
    const data=this._plateMapData;
    const item=data?.objects.find(entry=>entry.name===name);
    if(!item)return "";
    const label=this.plateObjectLabel(item.name);
    const guard=this.plateObjectCancelGuard(name,lang,data);
    const state=data.excluded.has(name)?snapmakerPlateText("excluded",lang)
      :name===data.current?snapmakerPlateText("current",lang):snapmakerPlateText("other",lang);
    return `<div class="history-detail plate-object-detail" role="dialog" aria-modal="true" aria-label="${this.esc(label)}">
      <div class="history-detail-head"><div><b>${this.esc(label)}</b><small>${this.esc(state)}</small></div>
      <button type="button" data-plate-close aria-label="${this.esc(snapmakerPlateText("close",lang))}">✕</button></div>
      ${guard.reason?`<p class="history-note">${this.esc(guard.reason)}</p>`:""}
      <button type="button" class="plate-cancel-object" data-plate-cancel ${guard.ok?"":"disabled"}>
        <ha-icon icon="mdi:cancel"></ha-icon><span>${this.esc(snapmakerPlateText("cancelObject",lang))}</span></button>
    </div>`;
  }
  async cancelPlateObject(name,lang){
    const guard=this.plateObjectCancelGuard(name,lang);
    if(!guard.ok){window.alert(guard.reason);return false;}
    const label=this.plateObjectLabel(name);
    if(!window.confirm(snapmakerPlateText("confirmCancel",lang).replace("{name}",label)))return false;
    try{
      // Fresh state after the confirmation: the object may have
      // become current, excluded or the last one meanwhile.
      const fresh=await this.loadPlateMapData();
      const freshGuard=this.plateObjectCancelGuard(name,lang,fresh);
      if(!freshGuard.ok){window.alert(freshGuard.reason);return false;}
      const script=this.plateExcludeScript(name);
      const url=this.historyUrl("printer/gcode/script?script="+encodeURIComponent(script));
      await this.ensureControlScreenSession(url);
      const response=await this.fetchIngress(url,{method:"POST"});
      if(!response.ok)throw new Error("exclude object HTTP "+response.status);
      let verified=await this.loadPlateMapData();
      if(!verified.excluded.has(name)){
        await new Promise(resolve=>setTimeout(resolve,700));
        verified=await this.loadPlateMapData();
      }
      if(!verified.excluded.has(name))throw new Error("exclude object not verified");
      window.alert(snapmakerPlateText("cancelDone",lang).replace("{name}",label));
      return true;
    }catch(error){
      console.error("Snapmaker U1 cancel object failed",error?.message||error);
      window.alert(snapmakerPlateText(this.integrationProxyInUse()?"cancelErrorIntegration":"cancelError",lang));
      return false;
    }
  }
  plateMapHtml(lang,context){
    this._plateMapContext=context;
    if(!this.plateMapEnabled()){
      return this.config?.show_plate_map===false?"":`<div class="plate-map-panel"><p class="history-note">${this.esc(snapmakerPlateText("unavailable",lang))}</p></div>`;
    }
    const selected=this._plateSelected||"";
    return `<div class="plate-map-panel" data-plate-map><div data-plate-map-body>${this.plateMapBodyHtml(lang)}</div><div class="history-detail-overlay" data-plate-detail ${selected?"":"hidden"}>${this.plateObjectDetailHtml(selected,lang)}</div></div>`;
  }
  bindPlateMap(lang){
    const root=this.shadowRoot;if(!root?.querySelector)return;
    const panel=root.querySelector("[data-plate-map]");
    if(!panel||!this.plateMapEnabled()||this.preview)return;
    this._plateLang=lang;
    const section=panel.closest?.(".u1-block");
    if(section?.classList?.contains("collapsed"))return;
    const bindShapes=()=>{
      root.querySelectorAll("[data-plate-object]").forEach(shape=>{
        const open=()=>{
          const item=this._plateMapData?.objects[Number(shape.dataset.plateObject)];
          if(!item)return;
          this._plateSelected=item.name;
          const detail=root.querySelector("[data-plate-detail]");
          if(detail){detail.innerHTML=this.plateObjectDetailHtml(item.name,lang);detail.hidden=false;}
          root.querySelectorAll("[data-plate-object]").forEach(el=>
            el.classList?.toggle("selected",el===shape));
          this.bindPlateDetail(lang,item.name);
        };
        shape.addEventListener("click",open);
        shape.addEventListener("keydown",event=>{
          if(event.key==="Enter"||event.key===" "){event.preventDefault();open();}
        });
      });
    };
    const bindControls=()=>{
      const body=root.querySelector("[data-plate-map-body]");
      if(!body)return;
      body.querySelectorAll("[data-plate-view-mode]").forEach(button=>
        button.addEventListener("click",()=>{
          this._plateViewMode=button.dataset.plateViewMode;
          try{localStorage.setItem("snapmaker-u1-layer-view-mode",this._plateViewMode);}catch(error){}
          refresh();
        }));
    };
    bindShapes();bindControls();
    if(this._plateSelected)this.bindPlateDetail(lang,this._plateSelected);
    const signature=()=>{
      const d=this._plateMapData;
      const payload=this._plateLayerView;
      const span=payload?Math.max(1,payload.end_offset-payload.start_offset):1;
      const bucket=payload
        ?Math.floor(Math.max(0,(d.filePosition||0)-payload.start_offset)/span*100):"";
      return d?[d.filename,d.layer,d.current,[...d.excluded].sort().join(","),
        d.objects.map(o=>o.name).join(","),this._plateLayerPath?.key||"",
        Boolean(this._plateLayerPath?.text),payload?.filename||"",payload?.layer||"",
        this.plateViewMode(),bucket].join("|"):"";
    };
    const refresh=()=>{
      // Body only: an open object popup must survive map refreshes.
      // While the structure is unchanged, move the nozzle/gantry
      // in place so the CSS transition glides like the toolhead
      // instead of teleporting on a full re-render.
      const body=root.querySelector("[data-plate-map-body]");
      if(!body)return;
      const data=this._plateMapData;
      const nozzle=body.querySelector("[data-plate-nozzle]");
      if(data?.nozzle&&nozzle&&this._plateSignature===signature()){
        const [minX,minY]=data.min,[maxX,maxY]=data.max;
        const X=Math.min(maxX,Math.max(minX,data.nozzle[0]));
        const Y=maxY-Math.min(maxY,Math.max(minY,data.nozzle[1]))+minY;
        nozzle.setAttribute("transform","translate("+X.toFixed(1)+" "+Y.toFixed(1)+")");
        body.querySelector("[data-plate-gantry]")?.setAttribute("transform","translate(0 "+Y.toFixed(1)+")");
        const facts=body.querySelector("[data-plate-layer-facts]");
        if(facts)facts.textContent=[
          data.totalLayers?snapmakerPlateText("layer",lang)+" "+this.plateLiveLayer(data)+" / "+data.totalLayers:"",
          ].filter(Boolean).join(" · ");
        const active=Number.isInteger(data.activeTool)?data.activeTool:this._plateMapContext?.active;
        body.querySelectorAll("[data-plate-spool]").forEach(chip=>
          chip.classList.toggle("active",Number(chip.dataset.plateSpool)===active));
        return;
      }
      body.innerHTML=this.plateMapBodyHtml(lang);
      this._plateSignature=signature();
      bindShapes();bindControls();
    };
    this._plateSignature=signature();
    const tick=async()=>{
      if(this._plateMapLoading)return;
      try{
        const data=await this.loadPlateMapData();
        if(data.filename&&["printing","paused","complete"].includes(data.state)){
          if(this.integrationProxyInUse()){
            if(!this.plateLayerViewPayload(data))
              this.loadPlateLayerView(data).then(refresh);
          }else if(["printing","paused"].includes(data.state)
            &&(this._plateLayerPath?.key!==this.plateLayerKey(data)||!this._plateLayerPath?.text))
            this.loadPlateLayerPath({...data,layer:this.plateLiveLayer(data)}).then(refresh);
        }
      }catch(error){}
      refresh();
    };
    const now=Date.now();
    const active=Boolean(this._plateMapContext?.printing||this._plateMapContext?.paused);
    const stale=!this._plateMapLoadedAt||now-this._plateMapLoadedAt>(active?1800:60000);
    if(stale&&now-(this._plateMapLastAttempt||0)>=700){
      this._plateMapLastAttempt=now;
      tick();
    }
    // Live layer view: poll Moonraker while printing/paused and
    // the block is open; the timer dies with the panel.
    if(active&&!this._platePollTimer){
      this._platePollTimer=setInterval(()=>{
        const livePanel=this.shadowRoot?.querySelector?.("[data-plate-map]");
        const liveSection=livePanel?.closest?.(".u1-block");
        if(!livePanel||liveSection?.classList?.contains("collapsed")
          ||!(this._plateMapContext?.printing||this._plateMapContext?.paused)){
          clearInterval(this._platePollTimer);this._platePollTimer=null;return;
        }
        tick();
      },700);
    }
  }

  consoleEnabled(){
    return this.config?.show_console!==false&&this.ingressTouchEnabled()&&Boolean(this.touchScreenUrl());
  }
  consoleEntries(){
    const cutoff=Number(this._consoleClearedAt)||0;
    return (Array.isArray(this._consoleData)?this._consoleData:[])
      .filter(entry=>Number(entry?.time||0)>cutoff).slice(-120);
  }
  consoleLogHtml(lang){
    if(!this._consoleData&&this._consoleLoading)
      return `<p class="history-note">${this.esc(snapmakerConsoleText("loading",lang))}</p>`;
    if(this._consoleError&&!this._consoleData)
      return `<p class="history-note">${this.esc(snapmakerConsoleText("error",lang))}</p>`;
    const entries=this.consoleEntries();
    if(!entries.length)return `<p class="history-note">${this.esc(snapmakerConsoleText("empty",lang))}</p>`;
    return entries.map(entry=>{
      const time=Number(entry.time)?new Date(Number(entry.time)*1000).toLocaleTimeString([],{hour12:false}):"";
      const type=String(entry.type||"response").toLowerCase();
      return `<div class="console-line ${this.esc(type)}"><span>${this.esc(time)}</span><code>${this.esc(String(entry.message||""))}</code></div>`;
    }).join("");
  }
  consoleHtml(lang){
    if(!this.consoleEnabled()){
      return this.config?.show_console===false?"":`<div class="console-panel"><p class="history-note">${this.esc(snapmakerConsoleText("unavailable",lang))}</p></div>`;
    }
    const admin=this.controlScreenIsAdmin();
    const commands=[...new Set([...(this._consoleCommands||[]),...SNAPMAKER_CONSOLE_FALLBACK_COMMANDS])];
    return `<div class="console-panel" data-console>
      <div class="console-log" data-console-log>${this.consoleLogHtml(lang)}</div>
      ${admin?"":`<p class="history-note">${this.esc(snapmakerConsoleText("adminOnly",lang))}</p>`}
      <div class="console-form">
        <input type="text" data-console-input list="snapmaker-console-commands" value="${this.esc(this._consoleDraft||"")}" placeholder="${this.esc(snapmakerConsoleText("placeholder",lang))}" aria-label="${this.esc(snapmakerConsoleText("placeholder",lang))}" autocomplete="off" spellcheck="false" ${admin?"":"disabled"}>
        <datalist id="snapmaker-console-commands">${commands.map(c=>`<option value="${this.esc(c)}"></option>`).join("")}</datalist>
        <button type="button" data-console-send ${admin?"":"disabled"}>${this.esc(snapmakerConsoleText("send",lang))}</button>
        <button type="button" data-console-clear>${this.esc(snapmakerConsoleText("clear",lang))}</button>
      </div>
    </div>`;
  }
  async loadConsoleData(){
    if(this._consoleLoading)return this._consoleLoading;
    this._consoleLoading=(async()=>{
      let data;
      try{data=await this.fetchIngressJson("server/gcode_store?count=120");}
      catch(error){
        await new Promise(resolve=>setTimeout(resolve,650));
        data=await this.fetchIngressJson("server/gcode_store?count=120");
      }
      this._consoleData=Array.isArray(data?.gcode_store)?data.gcode_store:Array.isArray(data?.result?.gcode_store)?data.result.gcode_store:Array.isArray(data)?data:[];
      this._consoleError="";
      if(!this._consoleCommands){
        try{
          const help=await this.fetchIngressJson("printer/gcode/help");
          const names=Object.keys(help?.result||help||{}).filter(name=>/^[A-Z0-9_]+$/i.test(name));
          if(names.length)this._consoleCommands=names.sort();
        }catch(error){}
      }
      return this._consoleData;
    })();
    try{return await this._consoleLoading;}
    catch(error){this._consoleError=String(error?.message||error);throw error;}
    finally{this._consoleLoading=null;}
  }
  async sendConsoleCommand(lang){
    const command=String(this._consoleDraft||"").trim();
    if(!command||this._consoleSending||!this.controlScreenIsAdmin())return false;
    if(snapmakerConsoleDangerous(command)
      &&!window.confirm(snapmakerConsoleText("confirmDanger",lang).replace("{command}",command)))return false;
    this._consoleSending=true;
    try{
      const url=this.historyUrl("printer/gcode/script");
      await this.ensureControlScreenSession(url);
      const response=await this.fetchIngress(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({script:command})});
      if(!response.ok)throw new Error("console HTTP "+response.status);
      this._consoleHistory=[command,...(this._consoleHistory||[])].slice(0,30);
      this._consoleHistoryIndex=-1;this._consoleDraft="";
      await this.loadConsoleData().catch(()=>{});
      return true;
    }catch(error){
      window.alert(snapmakerConsoleText("sendError",lang));
      return false;
    }finally{this._consoleSending=false;}
  }
  bindConsole(lang){
    const root=this.shadowRoot;if(!root?.querySelector)return;
    const panel=root.querySelector("[data-console]");
    if(!panel||!this.consoleEnabled()||this.preview)return;
    const section=panel.closest?.(".u1-block");
    if(section?.classList?.contains("collapsed"))return;
    const refresh=()=>{
      const log=root.querySelector("[data-console-log]");
      if(!log)return;
      const nearBottom=log.scrollHeight-log.scrollTop-log.clientHeight<60;
      log.innerHTML=this.consoleLogHtml(lang);
      if(nearBottom)log.scrollTop=log.scrollHeight;
    };
    const tick=async()=>{try{await this.loadConsoleData();}catch(error){}refresh();};
    if(!this._consoleData||Date.now()-(this._consoleLoadedAt||0)>2500){
      this._consoleLoadedAt=Date.now();tick();
    }else refresh();
    if(!this._consolePollTimer){
      this._consolePollTimer=setInterval(()=>{
        const live=root.querySelector("[data-console]");
        const liveSection=live?.closest?.(".u1-block");
        if(!live||liveSection?.classList?.contains("collapsed")){
          clearInterval(this._consolePollTimer);this._consolePollTimer=null;return;
        }
        this._consoleLoadedAt=Date.now();tick();
      },2500);
    }
    const input=root.querySelector("[data-console-input]");
    input?.addEventListener("input",()=>{this._consoleDraft=input.value;});
    input?.addEventListener("keydown",async event=>{
      if(event.key==="Enter"){
        event.preventDefault();
        if(await this.sendConsoleCommand(lang)){input.value="";refresh();}
      }else if(event.key==="ArrowUp"||event.key==="ArrowDown"){
        const history=this._consoleHistory||[];if(!history.length)return;
        event.preventDefault();
        const next=(this._consoleHistoryIndex??-1)+(event.key==="ArrowUp"?1:-1);
        this._consoleHistoryIndex=Math.max(-1,Math.min(history.length-1,next));
        input.value=this._consoleHistoryIndex<0?"":history[this._consoleHistoryIndex];
        this._consoleDraft=input.value;
      }
    });
    root.querySelector("[data-console-send]")?.addEventListener("click",async()=>{
      if(await this.sendConsoleCommand(lang)){if(input)input.value="";refresh();}
    });
    root.querySelector("[data-console-clear]")?.addEventListener("click",()=>{
      const entries=Array.isArray(this._consoleData)?this._consoleData:[];
      this._consoleClearedAt=entries.reduce((max,e)=>Math.max(max,Number(e.time)||0),Date.now()/1000);
      refresh();
    });
    const log=root.querySelector("[data-console-log]");
    if(log&&this._consoleScrollTop!==null&&this._consoleScrollTop!==undefined)
      log.scrollTop=this._consoleNearBottom?log.scrollHeight:this._consoleScrollTop;
    if(input&&this._consoleHadFocus){input.focus();const pos=this._consoleSelection??input.value.length;try{input.setSelectionRange(pos,pos);}catch(error){}}
  }
  bindPlateDetail(lang,name){
    const root=this.shadowRoot;if(!root?.querySelector)return;
    const closeDetail=()=>{
      this._plateSelected="";
      const detail=root.querySelector("[data-plate-detail]");
      if(detail){detail.innerHTML="";detail.hidden=true;}
      root.querySelectorAll("[data-plate-object].selected").forEach(el=>el.classList.remove("selected"));
    };
    root.querySelector("[data-plate-close]")?.addEventListener("click",closeDetail);
    const overlay=root.querySelector("[data-plate-detail]");
    overlay?.addEventListener("click",event=>{if(event.target===overlay)closeDetail();});
    overlay?.addEventListener("keydown",event=>{if(event.key==="Escape")closeDetail();});
    root.querySelector("[data-plate-close]")?.focus?.();
    root.querySelector("[data-plate-cancel],[data-console-send],[data-console-input]")?.addEventListener("click",async event=>{
      if(event.currentTarget.disabled||this._plateCancelPending)return;
      this._plateCancelPending=true;event.currentTarget.disabled=true;
      try{
        if(await this.cancelPlateObject(name,lang)){
          closeDetail();
          const body=root.querySelector("[data-plate-map-body]");
          if(body)body.innerHTML=this.plateMapBodyHtml(lang);
          this.bindPlateMap(lang);
      this.bindConsole(lang);
        }
      }finally{this._plateCancelPending=false;}
    });
  }
  async loadHistoryThumbs(root){
    if(!this._historyThumbCache)this._historyThumbCache=new Map();
    for(const img of root.querySelectorAll("[data-history-thumb]")){
      const url=img.dataset.historyThumb;
      if(this._historyThumbCache.has(url)){img.src=this._historyThumbCache.get(url);img.hidden=false;continue;}
      try{
        await this.ensureControlScreenSession(url);
        const response=await this.fetchIngress(url);
        if(!response.ok)continue;
        const blob=await response.blob();
        if(!blob?.size)continue;
        const objectUrl=URL.createObjectURL(blob);
        this._historyThumbCache.set(url,objectUrl);
        img.src=objectUrl;img.hidden=false;
      }catch(error){}
    }
  }
  bindHistory(lang){
    const root=this.shadowRoot;if(!root?.querySelector)return;
    const panel=root.querySelector(".history-panel");
    if(!panel||!this.historyEnabled())return;
    this._historyLang=lang;
    const section=panel.closest?.(".u1-block");
    if(section?.classList?.contains("collapsed")||this.preview)return;
    const refreshList=async()=>{
      const list=root.querySelector("[data-history-list]");
      if(list)list.innerHTML=this.historyListHtml(lang);
      const all=this.historyFilteredItems();
      const items=all.slice(0,this.historyVisibleCount(all.length));
      list?.querySelector("[data-history-more]")?.addEventListener("click",()=>{this._historyVisibleCount=this.historyVisibleCount(all.length)+this.historyPageSize();refreshList();});
      list?.querySelectorAll("[data-history-index]").forEach(button=>{
        button.addEventListener("click",()=>{
          const item=items[Number(button.dataset.historyIndex)];
          this._historySelected=item?this.historyItemKey(item):"";
          const detail=root.querySelector("[data-history-detail]");
          if(detail){detail.innerHTML=this.historyDetailHtml(item,lang);detail.hidden=false;}
          this.bindHistoryDetail(lang,item,refreshList);
          list.querySelectorAll(".history-item").forEach(el=>el.classList.toggle("selected",el===button));
        });
      });
      this.loadHistoryThumbs(panel);
      if(this._historyTab==="files"&&await this.enrichHistoryFiles(items)){
        const listNow=root.querySelector("[data-history-list]");
        if(listNow&&listNow.innerHTML!==this.historyListHtml(lang))refreshList();
      }
    };
    panel.querySelectorAll("[data-history-tab]").forEach(button=>{
      button.addEventListener("click",()=>{
        this._historyTab=button.dataset.historyTab;this._historySelected="";this.historyResetPagination();
        panel.querySelectorAll("[data-history-tab]").forEach(el=>{
          el.classList.toggle("active",el===button);el.setAttribute("aria-selected",String(el===button));
        });
        const detail=root.querySelector("[data-history-detail]");if(detail){detail.innerHTML="";detail.hidden=true;}
        refreshList();
      });
    });
    const search=panel.querySelector("[data-history-search]");
    search?.addEventListener("input",()=>{this._historySearch=search.value;this.historyResetPagination();refreshList();});
    panel.querySelector("[data-history-page-size]")?.addEventListener("change",event=>{this._historyPageSize=Number(event.currentTarget.value);this.historyResetPagination();refreshList();});
    const selected=this.historySelectedItem();
    this.bindHistoryDetail(lang,selected,refreshList);
    // Beta.11: no refresh button. Expanding the block (or opening
    // the card with it expanded) loads the first page by itself;
    // a failed first load retries on the next expand, and stale
    // data reloads in the background while the old list stays up.
    const now=Date.now();
    const stale=!this._historyLoadedAt||now-this._historyLoadedAt>60000;
    const retry=this._historyRetryOnExpand===true;
    this._historyRetryOnExpand=false;
    if(!this._historyLoading&&(!this._historyData&&(retry||!this._historyError||now-(this._historyLastAttempt||0)>15000))){
      this._historyLastAttempt=now;this._historyError="";
      refreshList();
      this.loadHistoryData().then(()=>refreshList()).catch(()=>refreshList());
    }else if(!this._historyLoading&&this._historyData&&(retry?stale:now-(this._historyLoadedAt||0)>120000)){
      refreshList();
      this.loadHistoryData(true).then(()=>refreshList()).catch(()=>refreshList());
    }else{
      refreshList();
      if(this._historyLoading)this._historyLoading.then(()=>refreshList()).catch(()=>refreshList());
    }
  }
  bindHistoryDetail(lang,item,onDeleted=null){
    const root=this.shadowRoot;if(!root?.querySelector)return;
    const closeDetail=()=>{
      this._historySelected="";
      const detail=root.querySelector("[data-history-detail]");if(detail){detail.innerHTML="";detail.hidden=true;}
      root.querySelectorAll(".history-item.selected").forEach(el=>el.classList.remove("selected"));
    };
    root.querySelector("[data-history-close]")?.addEventListener("click",closeDetail);
    const overlay=root.querySelector("[data-history-detail]");
    overlay?.addEventListener("click",event=>{if(event.target===overlay)closeDetail();});
    overlay?.addEventListener("keydown",event=>{if(event.key==="Escape")closeDetail();});
    root.querySelector("[data-history-close]")?.focus?.();
    root.querySelector("[data-history-delete]")?.addEventListener("click",async event=>{
      if(event.currentTarget.disabled||this._historyDeletePending)return;
      this._historyDeletePending=true;event.currentTarget.disabled=true;
      try{
        await this.deleteHistoryItem(item,lang,{
          onAccepted:()=>{closeDetail();onDeleted?.();},
          onVerified:()=>{onDeleted?.();},
          onError:failed=>{
            const detail=root.querySelector("[data-history-detail]");
            if(detail){detail.innerHTML=this.historyDetailHtml(failed,lang);detail.hidden=false;}
            onDeleted?.();
            this.bindHistoryDetail(lang,failed,onDeleted);
          }
        });
      }
      finally{this._historyDeletePending=false;}
    });
    root.querySelector("[data-history-reprint],[data-history-delete]")?.addEventListener("click",async event=>{
      if(event.currentTarget.disabled||this._historyPrintPending)return;
      this._historyPrintPending=true;event.currentTarget.disabled=true;
      try{await this.reprintHistoryItem(item,lang);}
      finally{this._historyPrintPending=false;}
    });
  }
  touchScreenActive(hass){
    // Snapshot polling survives re-renders (blob URL and timers
    // live on the element), so state renders no longer pause.
    return false;
  }
  resolvePowerSwitchEntity(){
    const c=this.config||{};
    if(c.power_switch_entity)return c.power_switch_entity;
    const states=this._hass?.states||{};
    const configured=Object.values(c).filter(v=>typeof v==="string");
    if(!configured.some(v=>/snapmaker|lava|u1_/i.test(v)))return "";
    const matches=Object.keys(states).filter(id=>id.startsWith("switch.")&&/(impresora_?3d|printer_power|snapmaker[^.]*power|power[^.]*snapmaker|u1_power)/i.test(id));
    return matches.length===1?matches[0]:"";
  }
  // Shared power toggle for main and mini cards: same configured
  // switch, confirmation and active-print guard when turning off,
  // and the LED-to-100% order when turning on from the card.
  async togglePrinterPower(button,lang){
    const c=this.config||{},powerEntity=this.resolvePowerSwitchEntity();
    const powerState=powerEntity?this._hass?.states?.[powerEntity]?.state:"unavailable";
    if(this._commandPending||!["on","off"].includes(powerState))return;
    const turningOff=powerState==="on";
    if(turningOff){
      const currentPrint=this.read(c.print_state).toLowerCase();
      if(["printing","paused","pausing","resuming"].includes(currentPrint)){window.alert(snapmakerText("No se puede apagar: hay una impresión activa o pausada.",lang,"Cannot power off: a print is active or paused."));return;}
      if(!window.confirm(snapmakerText("¿Apagar la impresora Snapmaker U1?",lang,"Turn off the Snapmaker U1 printer?")))return;
    }
    this._commandPending=true;if(button)button.disabled=true;
    try{await this._hass.callService("switch",turningOff?"turn_off":"turn_on",{entity_id:powerEntity});if(!turningOff&&c.led_light_entity){this._ledFullPendingUntil=Date.now()+180000;this.maybeApplyLedFullOnPowerOn();}}
    catch(error){console.error("Snapmaker U1 power control failed",error);window.alert(snapmakerText("No se pudo cambiar la alimentación de la impresora.",lang,"Could not change printer power."));}
    finally{this._commandPending=false;}
  }
  // Spool load/unload actions (v0.3.3-beta.3): options appear
  // only when tapping a fitted, visible spool; an empty slot has
  // no spool to tap and offers nothing. Load uses the printer's
  // own AUTO_FEEDING macro (LOAD=1, verified read-only in the
  // macro config, same path CHANGE_TOOL uses); unload keeps
  // TOOL_UNLOAD. Both go through the HA send_gcode service, or
  // the Moonraker device when configured. Never fired in tests.
  spoolActionsEnabled(c){
    if(c.show_unload_buttons===false)return false;
    if(c.show_unload_buttons===true)return true;
    return Boolean(this._hass?.services?.snapmaker_u1?.send_gcode||c.unload_device_id||[0,1,2,3].some(i=>c["tool"+i+"_present"]&&this._hass?.states?.[c["tool"+i+"_present"]])||Object.keys(this._hass?.states||{}).some(id=>/^binary_sensor\.(e[0-3]_filament|slot_[0-3]_filament_present)/.test(id)));
  }
  spoolOptionsHtml(i,stateKey,stateLabel,blocked,lang){
    const loadBtn=`<button type="button" class="spool-option-button" data-spool-action="load" data-spool-tool-action="${i}" ${blocked?"disabled":""}>${snapmakerText("Cargar",lang,"Load")}</button>`;
    const unloadBtn=`<button type="button" class="spool-option-button" data-spool-action="unload" data-spool-tool-action="${i}" ${blocked?"disabled":""}>${snapmakerText("Descargar",lang,"Unload")}</button>`;
    this.clearSpoolActionIfDone(i);
    const process=this.spoolActionProcess();
    const pending=process?.tool===i?process:null;
    const pendingBtn=pending?`<button type="button" class="spool-option-button" data-spool-action-pending="${pending.action}" disabled>${snapmakerText(pending.action==="load"?"Cargando…":"Descargando…",lang,pending.action==="load"?"Loading…":"Unloading…")}</button>`:"";
    const actions=pending?pendingBtn:stateKey==="loaded"?unloadBtn:stateKey==="pending-remove"?loadBtn:loadBtn+unloadBtn;
    const scanBtn=this.scannerBus()?`<button type="button" class="spool-option-button" data-spool-scan="${i}">${snapmakerBeta28Text("scanSpool",lang)}</button>`:"";
    const chooseBtn=this.spoolmanSpools().length?`<button type="button" class="spool-option-button" data-spool-choose="${i}">${snapmakerBeta28Text("chooseSpool",lang)}</button>`:"";
    return `<div class="spool-options" data-spool-options="${i}" role="group" aria-label="${snapmakerText("Opciones de la bobina",lang,"Spool options")} ${i+1}"><span class="spool-options-title">${snapmakerText("Bobina ",lang,"Spool ")}${i+1} · ${this.esc(stateLabel)}</span><span class="spool-options-buttons">${actions}${scanBtn}${chooseBtn}<button type="button" class="spool-option-button spool-option-props" data-spool-props="${i}">${snapmakerText("Ver propiedades de la bobina",lang,"View spool properties")}</button><button type="button" class="spool-option-button spool-option-close" data-spool-close="1" aria-label="${snapmakerText("Cerrar",lang,"Close")}">✕</button></span></div>`;
  }

  // v0.3.3-beta.22: advanced Spoolman properties (user asked
  // whether View spool properties could show more than the HA
  // entity, perhaps Spoolman info). Real HA check 25/12/2026:
  // sensor.spoolman_spool_<id> carries rich attributes (name,
  // vendor, material, colour, remaining/initial/used, lengths,
  // density/diameter, recommended temperatures, price, dates,
  // archived, extra_card_uids) plus sibling entities such as
  // _location. Identity is exact first: Lava tag card_uid bytes
  // (sensor.slot_<i>_tag_manufactured_lava) against Spoolman
  // extra_card_uids, so similar white/transparent spools never
  // cross. A configured ID is only a fallback when no UID is
  // known; a known UID with no Spoolman match never falls back
  // to a possibly stale configured ID.
  spoolTagUid(i){
    const c=this.config||{},states=this._hass?.states||{};
    const configured=c["tool"+i+"_tag"];
    const candidates=[configured,
      "sensor.slot_"+i+"_tag_manufactured_lava",
      ...Object.keys(states).filter(id=>new RegExp("^sensor\\.(slot_"+i+"_tag|tool"+i+"_tag|t"+i+"_tag)").test(id))].filter(Boolean);
    for(const id of [...new Set(candidates)]){
      const st=states[id];if(!st)continue;
      const attrs=st.attributes||{};
      for(const value of [attrs.card_uid,attrs.card_uids,attrs.uid,attrs.extra_card_uids,st.state]){
        const tokens=snapmakerUidTokens(value);
        // A bare numeric/unknown state is not a UID.
        if(tokens.length&&!/^(unknown|unavailable)$/i.test(String(value)))return tokens[0];
      }
    }
    return "";
  }
  resolveSpoolmanSpool(i){
    const c=this.config||{},states=this._hass?.states||{};
    // Beta.28 scanned/chosen assignment wins: the user confirmed
    // any RFID mismatch when assigning.
    const assignedId=this.assignedSpoolId(i);
    if(assignedId&&states["sensor.spoolman_spool_"+assignedId])
      return {id:assignedId,entity:"sensor.spoolman_spool_"+assignedId,source:"assigned",uid:this.spoolTagUid(i)};
    const uid=this.spoolTagUid(i);
    const mainEntity=id=>"sensor.spoolman_spool_"+id;
    if(uid){
      const matches=new Set();
      for(const [entity,st] of Object.entries(states)){
        const main=/^sensor\.spoolman_spool_(\d+)$/.exec(entity);
        const extra=/^sensor\.spoolman_spool_(\d+)_extra_card_uids$/.exec(entity);
        const values=main?[st?.attributes?.extra_card_uids]:extra?[st?.state,st?.attributes?.extra_card_uids]:[];
        if(values.some(value=>snapmakerUidTokens(value).includes(uid)))
          matches.add(Number((main||extra)[1]));
      }
      if(matches.size===1){
        const id=[...matches][0];
        if(states[mainEntity(id)])return {id,entity:mainEntity(id),source:"uid",uid};
      }
      // Known tag, no unique Spoolman record: honest fallback
      // to the plain entity, never a stale configured ID.
      return null;
    }
    const configuredWeight=String(c["tool"+i+"_weight"]||"");
    const weightMatch=/^sensor\.spoolman_spool_(\d+)$/.exec(configuredWeight);
    if(weightMatch&&states[configuredWeight])
      return {id:Number(weightMatch[1]),entity:configuredWeight,source:"weight-entity",uid:""};
    const configuredId=Number(Array.isArray(c.spoolman_spool_ids)?c.spoolman_spool_ids[i]:0);
    if(Number.isInteger(configuredId)&&configuredId>0&&states[mainEntity(configuredId)])
      return {id:configuredId,entity:mainEntity(configuredId),source:"configured-id",uid:""};
    // Last resort for an untagged spool: only a unique exact
    // remaining-weight + material (+ colour when both known)
    // match. Ambiguity means no identification at all.
    const weight=Number(this.read(c["tool"+i+"_weight"]));
    const material=String(this.read(c["tool"+i+"_material"])||"").trim().toLowerCase();
    const color=String(this.read(c["tool"+i+"_color"])||"").replace(/^#/,"").trim().toUpperCase();
    if(Number.isFinite(weight)&&weight>0&&material&&!["unknown","unavailable","libre"].includes(material)){
      const candidates=Object.entries(states).filter(([entity,st])=>{
        if(!/^sensor\.spoolman_spool_\d+$/.test(entity)||st?.attributes?.archived===true)return false;
        const remaining=Number(st?.attributes?.remaining_weight??st?.state);
        if(!Number.isFinite(remaining)||Math.abs(remaining-weight)>0.01)return false;
        if(String(st?.attributes?.filament_material||"").trim().toLowerCase()!==material)return false;
        const spoolColor=String(st?.attributes?.filament_color_hex||"").replace(/^#/,"").trim().toUpperCase();
        return !color||!spoolColor||spoolColor===color;
      });
      if(candidates.length===1){
        const entity=candidates[0][0];
        return {id:Number(entity.split("_").pop()),entity,source:"exact-weight",uid:""};
      }
    }
    return null;
  }
  spoolPropertiesCss(){
    return `
      .spool-props-backdrop{position:fixed;inset:0;z-index:999;background:rgba(0,0,0,.58);display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box}
      .spool-props-dialog{width:min(560px,100%);max-height:min(88vh,760px);overflow:auto;box-sizing:border-box;border-radius:18px;padding:18px;background:var(--ha-card-background,var(--card-background-color,#fff));color:var(--primary-text-color,#212121);border:1px solid var(--divider-color,rgba(127,127,127,.35));box-shadow:0 18px 55px rgba(0,0,0,.45);font-family:system-ui,sans-serif}
      .spool-props-head{display:flex;align-items:flex-start;gap:12px}.spool-props-head h2{margin:0;font-size:19px;line-height:1.25;overflow-wrap:anywhere}.spool-props-head p{margin:3px 0 0;color:var(--secondary-text-color,#727272);font-size:12.5px;overflow-wrap:anywhere}
      .spool-props-swatch{width:34px;height:34px;flex:none;border-radius:50%;background:var(--filament,#808080);border:2px solid color-mix(in srgb,var(--filament,#808080) 45%,#fff);box-shadow:inset 0 0 0 5px rgba(127,127,127,.18),0 1px 5px rgba(0,0,0,.35)}
      .spool-props-close{margin-left:auto;flex:none;width:38px;height:38px;border-radius:11px;border:1px solid var(--divider-color,rgba(127,127,127,.35));background:transparent;color:inherit;font-size:17px;cursor:pointer}
      .spool-props-close:focus-visible,.spool-props-entity:focus-visible{outline:3px solid var(--primary-color,#03a9f4);outline-offset:2px}
      .spool-props-remaining{margin:16px 0 4px;display:flex;align-items:baseline;justify-content:space-between;gap:12px}.spool-props-remaining strong{font-size:28px}.spool-props-remaining span{color:var(--secondary-text-color,#727272);font-weight:700}
      .spool-props-bar{height:10px;border-radius:999px;background:color-mix(in srgb,var(--primary-text-color,#212121) 14%,transparent);overflow:hidden}.spool-props-bar i{display:block;height:100%;border-radius:inherit;background:var(--filament,#58c7f4);box-shadow:inset 0 0 0 1px rgba(0,0,0,.18)}
      .spool-props-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin-top:15px}
      .spool-props-field{border:1px solid var(--divider-color,rgba(127,127,127,.3));border-radius:12px;padding:9px 11px;min-width:0}.spool-props-field small{display:block;color:var(--secondary-text-color,#727272);font-size:11px;line-height:1.3}.spool-props-field b{display:block;margin-top:2px;font-size:14px;line-height:1.35;overflow-wrap:anywhere}
      .spool-props-field.wide{grid-column:1/-1}.spool-props-field .mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}
      .spool-props-entity{margin-top:16px;width:100%;padding:11px 14px;border-radius:12px;border:1px solid var(--divider-color,rgba(127,127,127,.4));background:transparent;color:var(--primary-color,#03a9f4);font:700 14px system-ui;cursor:pointer}
      @media(max-width:430px){.spool-props-backdrop{align-items:flex-end;padding:8px}.spool-props-dialog{max-height:92vh;padding:15px;border-radius:16px}.spool-props-grid{grid-template-columns:1fr 1fr;gap:7px}.spool-props-remaining strong{font-size:24px}}
      @media(max-width:330px){.spool-props-grid{grid-template-columns:1fr}}
    `;
  }
  // Shared spool display resolution for main photo/classic and
  // Mini Card. Priority: configured entities, Spoolman record,
  // then Lava printer data. Material/colour no longer require
  // grams > 0. Cache is only an offline fallback and is replaced
  // by any fresh partial data, so an online unknown never keeps
  // showing the previous spool.
  spoolDisplayData(i,offline,saved){
    const c=this.config||{};
    const printer=snapmakerPrinterSpoolInfo(this._hass,c,i);
    if(!offline&&printer.present===false){
      delete saved[i];
      return {color:"#FFFFFF",weight:"",material:"",vendor:"",empty:true,printer};
    }
    const configuredMaterial=snapmakerNativeFilamentInfoPattern(i).test(c["tool"+i+"_material"]||"")?
      "":this.read(c["tool"+i+"_material"]);
    const configuredColor=snapmakerSpoolColour(this.read(c["tool"+i+"_color"]));
    const configuredWeight=this.read(c["tool"+i+"_weight"]);
    const spoolId=this.assignedSpoolId(i)||Number(Array.isArray(c.spoolman_spool_ids)?c.spoolman_spool_ids[i]:0);
    const spoolman=(Number.isInteger(spoolId)&&spoolId>0)?{
      color:snapmakerSpoolColour(this.read("sensor.spoolman_spool_"+spoolId+"_color_hex")),
      weight:this.read("sensor.spoolman_spool_"+spoolId),
      material:this.read("sensor.spoolman_spool_"+spoolId+"_filament_name"),
      vendor:this.read("sensor.spoolman_spool_"+spoolId+"_vendor")
    }:{};
    const material=snapmakerValidSpoolValue(configuredMaterial)?String(configuredMaterial).trim():
      snapmakerValidSpoolValue(spoolman.material)?String(spoolman.material).trim().split(/\s+/)[0]:printer.material;
    const color=configuredColor||spoolman.color||printer.color;
    const vendor=printer.vendor||(snapmakerValidSpoolValue(spoolman.vendor)?String(spoolman.vendor).trim():"");
    const weight=snapmakerValidSpoolValue(configuredWeight)&&Number.isFinite(Number(configuredWeight))?configuredWeight:
      snapmakerValidSpoolValue(spoolman.weight)&&Number.isFinite(Number(spoolman.weight))?spoolman.weight:"";
    const fresh=snapmakerValidSpoolValue(material)||color||vendor||weight!=="";
    if(fresh){
      const data={color:color||"#808080",weight,material,vendor,empty:false,printer};
      saved[i]={color:data.color,weight,material,vendor};
      return data;
    }
    if(offline&&saved[i])return {...saved[i],empty:false,printer};
    if(!offline)delete saved[i];
    return {color:"#FFFFFF",weight:"",material:"",vendor:"",empty:printer.present!==true,printer};
  }
  printerSpoolPropertiesHtml(i,lang){
    const info=snapmakerPrinterSpoolInfo(this._hass,this.config||{},i);
    if(info.present===false)return "";
    const temp=value=>value===null?null:Math.round(value)+" °C";
    const fields=[
      ["material",info.material||null],["subtype",info.subtype||null],
      ["vendor",info.vendor||null],
      ["color",info.color||null],["extruderTemp",temp(info.nozzleTemp)],
      ["dryingTemp",temp(info.dryingTemp)],
      ["officialSpool",info.official===true?snapmakerSpoolText("yes",lang):null]
    ].filter(([,value])=>snapmakerValidSpoolValue(value));
    // Sparse printer data still goes straight to the entity.
    if(fields.length<2)return "";
    const title=[info.material,info.vendor].filter(Boolean).join(" · ")||(snapmakerSpoolText("spool",lang)+" "+(i+1));
    const subtitle=[snapmakerSpoolText("spool",lang)+" "+(i+1),snapmakerSpoolText("printer",lang)].join(" · ");
    const entity=[info.entities.info,info.entities.material,info.entities.color,info.entities.vendor,info.entities.present,info.entities.tag]
      .find(candidate=>candidate&&this._hass?.states?.[candidate]);
    const fieldHtml=fields.map(([key,value])=>`<div class="spool-props-field"><small>${this.esc(snapmakerSpoolText(key,lang))}</small><b>${this.esc(value)}</b></div>`).join("");
    return `<div class="spool-props-backdrop" data-spool-props-backdrop="${i}"><section class="spool-props-dialog" data-spool-properties="${i}" data-printer-spool-properties="${i}" role="dialog" aria-modal="true" aria-label="${this.esc(snapmakerSpoolText("properties",lang))} ${i+1}" style="--filament:${info.color||"#808080"}">
      <div class="spool-props-head"><span class="spool-props-swatch" aria-hidden="true"></span><div><h2>${this.esc(title)}</h2><p>${this.esc(subtitle)}</p></div><button type="button" class="spool-props-close" data-spool-props-close="${i}" aria-label="${this.esc(snapmakerSpoolText("close",lang))}">✕</button></div>
      <div class="spool-props-grid">${fieldHtml}
        ${info.uid?`<div class="spool-props-field wide"><small>UID</small><b class="mono">${this.esc(info.uid)}</b></div>`:""}
      </div>
      ${entity?`<button type="button" class="spool-props-entity" data-spool-entity="${this.esc(entity)}">${this.esc(snapmakerSpoolText("openEntity",lang))}</button>`:""}
    </section></div>`;
  }
  spoolPropertiesHtml(i,lang){
    const resolved=this.resolveSpoolmanSpool(i);
    if(!resolved)return this.printerSpoolPropertiesHtml(i,lang);
    const states=this._hass?.states||{},st=states[resolved.entity];
    if(!st)return this.printerSpoolPropertiesHtml(i,lang);
    const attrs=st.attributes||{};
    const sibling=suffix=>states[resolved.entity+"_"+suffix]?.state;
    const valid=value=>value!==null&&value!==undefined&&String(value).trim()!==""&&!["unknown","unavailable","none","null"].includes(String(value).trim().toLowerCase());
    const first=(...values)=>values.find(valid);
    const num=value=>{const n=Number(value);return valid(value)&&Number.isFinite(n)?n:null;};
    const fmt=(value,digits=0)=>num(value)?.toLocaleString(snapmakerLocale(lang),{minimumFractionDigits:digits,maximumFractionDigits:digits});
    const grams=value=>{const text=fmt(value,0);return text===undefined?null:text+" g";};
    const metres=value=>{const n=num(value);return n===null?null:(n/1000).toLocaleString(snapmakerLocale(lang),{maximumFractionDigits:1})+" m";};
    const date=value=>{
      if(!valid(value))return null;
      const parsed=Date.parse(value);if(!Number.isFinite(parsed))return String(value);
      return new Intl.DateTimeFormat(snapmakerLocale(lang),{dateStyle:"medium",timeStyle:"short"}).format(new Date(parsed));
    };
    const name=first(attrs.filament_name,sibling("filament_name"),attrs.friendly_name);
    const vendor=first(attrs.filament_vendor_name,sibling("vendor"));
    const material=first(attrs.filament_material,sibling("material"));
    const colorRaw=first(attrs.filament_color_hex,sibling("color_hex"));
    const color=/^#?[0-9a-fA-F]{6}$/.test(String(colorRaw||"").trim())?(String(colorRaw).trim().startsWith("#")?String(colorRaw).trim():"#"+String(colorRaw).trim()):"#808080";
    const remaining=num(first(attrs.remaining_weight,st.state));
    const initial=num(attrs.initial_weight??attrs.filament_weight);
    const used=num(attrs.used_weight);
    const remainingPct=remaining!==null&&initial>0?Math.max(0,Math.min(100,remaining/initial*100)):null;
    const sourceLabel=snapmakerSpoolText({uid:"byUid",assigned:"byConfiguredId","configured-id":"byConfiguredId","weight-entity":"byWeightEntity","exact-weight":"byExactWeight"}[resolved.source]||"byConfiguredId",lang);
    const price=num(first(attrs.price,attrs.filament_price,sibling("price")));
    const priceUnit=states[resolved.entity+"_price"]?.attributes?.unit_of_measurement;
    const fields=[
      ["filament",name],["vendor",vendor],["material",material],
      ["color",valid(colorRaw)?color:null],
      ["initial",grams(initial)],["used",grams(used)],
      ["remainingLength",metres(first(attrs.remaining_length,sibling("remaining_length")))],
      ["usedLength",metres(first(attrs.used_length,sibling("used_length")))],
      ["diameter",fmt(first(attrs.filament_diameter,sibling("diameter")),2)?fmt(first(attrs.filament_diameter,sibling("diameter")),2)+" mm":null],
      ["density",fmt(first(attrs.filament_density,sibling("density")),2)?fmt(first(attrs.filament_density,sibling("density")),2)+" g/cm³":null],
      ["extruderTemp",fmt(first(attrs.filament_settings_extruder_temp,sibling("extruder_temp")),0)?fmt(first(attrs.filament_settings_extruder_temp,sibling("extruder_temp")),0)+" °C":null],
      ["bedTemp",fmt(first(attrs.filament_settings_bed_temp,sibling("bed_temp")),0)?fmt(first(attrs.filament_settings_bed_temp,sibling("bed_temp")),0)+" °C":null],
      ["price",price===null?null:price.toLocaleString(snapmakerLocale(lang),{minimumFractionDigits:2,maximumFractionDigits:2})+" "+(priceUnit||"€")],
      ["emptySpoolWeight",grams(num(attrs.spool_weight)>0?attrs.spool_weight:num(attrs.filament_spool_weight)>0?attrs.filament_spool_weight:null)],
      ["location",first(attrs.location,valid(sibling("location"))&&String(sibling("location")).toLowerCase()!=="unknown"?sibling("location"):null)],
      ["lot",first(attrs.lot_nr,attrs.lot_number,sibling("lot_nr"),sibling("lot"))],
      ["comment",first(attrs.comment,sibling("comment"))],
      ["registered",date(first(attrs.registered,sibling("registered")))],
      ["firstUsed",date(first(attrs.first_used,sibling("first_used")))],
      ["lastUsed",date(first(attrs.last_used,sibling("last_used")))],
      ["archived",attrs.archived===true?snapmakerSpoolText("yes",lang):null]
    ].filter(([,value])=>valid(value));
    // v0.3.3-beta.23: without a real, identifiable Spoolman
    // record the user asked for only the HA entity. A sparse
    // record (for example remaining grams alone) is not an
    // advanced panel either: no empty/intermediate Spoolman
    // dialog and no redundant secondary entity button.
    if(fields.length+(remaining!==null?1:0)<3)return this.printerSpoolPropertiesHtml(i,lang);
    const fieldHtml=fields.map(([key,value])=>`<div class="spool-props-field${["filament","comment"].includes(key)?" wide":""}"><small>${this.esc(snapmakerSpoolText(key,lang))}</small><b>${this.esc(value)}</b></div>`).join("");
    const title=name||(snapmakerSpoolText("spool",lang)+" "+(i+1));
    const subtitle=[snapmakerSpoolText("spool",lang)+" "+(i+1),"Spoolman #"+resolved.id,material,vendor].filter(valid).join(" · ");
    return `<div class="spool-props-backdrop" data-spool-props-backdrop="${i}"><section class="spool-props-dialog" data-spool-properties="${i}" data-spoolman-id="${resolved.id}" data-spoolman-source="${resolved.source}" role="dialog" aria-modal="true" aria-label="${this.esc(snapmakerSpoolText("properties",lang))} ${i+1}" style="--filament:${color}">
      <div class="spool-props-head"><span class="spool-props-swatch" aria-hidden="true"></span><div><h2>${this.esc(title)}</h2><p>${this.esc(subtitle)}</p></div><button type="button" class="spool-props-close" data-spool-props-close="${i}" aria-label="${this.esc(snapmakerSpoolText("close",lang))}">✕</button></div>
      ${remaining!==null?`<div class="spool-props-remaining"><strong>${this.esc(grams(remaining))}</strong><span>${this.esc(snapmakerSpoolText("remaining",lang))}${remainingPct!==null?" · "+remainingPct.toLocaleString(snapmakerLocale(lang),{maximumFractionDigits:1})+" %":""}</span></div>${remainingPct!==null?`<div class="spool-props-bar" role="progressbar" aria-label="${this.esc(snapmakerSpoolText("remaining",lang))}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(remainingPct)}"><i style="width:${remainingPct}%"></i></div>`:""}`:""}
      <div class="spool-props-grid">${fieldHtml}
        <div class="spool-props-field"><small>Spoolman ID</small><b>${resolved.id}</b></div>
        <div class="spool-props-field"><small>${this.esc(snapmakerSpoolText("identification",lang))}</small><b>${this.esc(sourceLabel)}</b></div>
        ${resolved.uid?`<div class="spool-props-field wide"><small>UID</small><b class="mono">${this.esc(resolved.uid)}</b></div>`:""}
      </div>
      <button type="button" class="spool-props-entity" data-spool-entity="${this.esc(resolved.entity)}">${this.esc(snapmakerSpoolText("openEntity",lang))}</button>
    </section></div>`;
  }
  openSpoolProperties(i,lang){
    if(this.spoolPropertiesHtml(i,lang)){
      this._spoolPropertiesTool=i;this._spoolPropertiesFocus=true;this.render();return true;
    }
    // No Spoolman detected/configured, no unique record for
    // this spool, or only a sparse record: open just the HA
    // entity directly. Close spool options/panel first so the
    // entity dialog is the only thing shown. Users without a
    // weight entity still land on their material/colour/
    // presence/head/tag entity instead of nothing happening.
    const c=this.config||{};
    const printer=snapmakerPrinterSpoolInfo(this._hass,c,i);
    const entity=[...["weight","material","color","vendor","present","head_present","tag","nozzle_temp","drying_temp","official"]
      .map(suffix=>c["tool"+i+"_"+suffix]),
      printer.entities.info,printer.entities.material,printer.entities.color,printer.entities.vendor,printer.entities.present,printer.entities.tag]
      .find(candidate=>candidate&&this._hass?.states?.[candidate]);
    this._spoolPropertiesTool=null;this._spoolOptionsTool=null;this.render();
    if(entity)
      this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:true,composed:true,detail:{entityId:entity}}));
    return false;
  }
  bindSpoolProperties(){
    const close=()=>{this._spoolPropertiesTool=null;this.render();};
    for(const button of this.shadowRoot.querySelectorAll("button[data-spool-props-close]"))
      button.addEventListener("click",close);
    for(const backdrop of this.shadowRoot.querySelectorAll("[data-spool-props-backdrop]")){
      backdrop.addEventListener("click",event=>{if(event.target===backdrop)close();});
      backdrop.addEventListener("keydown",event=>{if(event.key==="Escape"){event.preventDefault();close();}});
    }
    for(const button of this.shadowRoot.querySelectorAll("button[data-spool-entity]")){
      button.addEventListener("click",()=>{
        const entity=button.dataset.spoolEntity;
        if(entity&&this._hass?.states?.[entity])
          this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:true,composed:true,detail:{entityId:entity}}));
      });
    }
    if(this._spoolPropertiesFocus){
      this._spoolPropertiesFocus=false;
      this.shadowRoot.querySelector("button[data-spool-props-close]")?.focus?.();
    }
  }
  // v0.3.3-beta.18: load/unload macros take minutes (heat,
  // retract/feed, park). The send_gcode service waits for the
  // macro and can reject on its own timeout while the printer
  // keeps running it: real case 25/12/2026, unloading spool 3
  // showed "No se pudo descargar" about a minute in while
  // machine_state was auto_unload, head 2 was active and heating
  // to 270 C, and the macro finished. So: only an immediate
  // rejection with no sign of the macro running is a failure.
  // Otherwise the spool shows Cargando…/Descargando… and the
  // head sensor / machine state decide when it is done.
  // notifyOnError=false: Home Assistant would otherwise toast
  // "No se pudo realizar la acción snapmaker_u1/send_gcode.
  // Timeout talking to ..." itself; the card reports real
  // failures on its own instead.
  // v0.3.3-beta.20: the process must be visible beside the
  // spool itself, not only inside the tap options. Derive it
  // from the real machine state plus active toolhead as well as
  // the local pending order, so it survives a panel reload and
  // also shows when loading/unloading started outside the card.
  spoolActionProcess(){
    const states=this._hass?.states||{};
    let machineAction=null;
    for(const [id,st] of Object.entries(states)){
      if(!/machine_state/.test(id))continue;
      const v=String(st?.state||"").toLowerCase();
      if(/(auto_unload|unloading)/.test(v)){machineAction="unload";break;}
      if(/(auto_load|loading)/.test(v)){machineAction="load";break;}
    }
    if(machineAction){
      const c=this.config||{};
      const configuredActive=this.read(c.active_tool);
      let tool=/^[0-3]$/.test(String(configuredActive).trim())?Number(configuredActive):null;
      if(tool===null){
        const active=Object.entries(states).find(([id])=>/active_tool/.test(id));
        if(/^[0-3]$/.test(String(active?.[1]?.state).trim()))tool=Number(active[1].state);
      }
      if(tool===null){
        const heating=[0,1,2,3].filter(i=>{
          const target=Object.entries(states).find(([id])=>new RegExp("extruder"+i+"_target").test(id));
          return Number(target?.[1]?.state)>0;
        });
        if(heating.length===1)tool=heating[0];
      }
      if(tool!==null)return {tool,action:machineAction,source:"machine"};
      // Machine is busy but the spool is not identifiable: do
      // not invent which bobina to mark.
      return this._spoolActionPending?{...this._spoolActionPending,source:"local"}:null;
    }
    return this._spoolActionPending?{...this._spoolActionPending,source:"local"}:null;
  }
  spoolActionPillHtml(i,lang,extraClass=""){
    const process=this.spoolActionProcess();
    if(!process||process.tool!==i)return "";
    const label=snapmakerText(process.action==="load"?"Cargando…":"Descargando…",lang,process.action==="load"?"Loading…":"Unloading…");
    return `<span class="spool-action-pill spool-action-${process.action} ${extraClass}" data-spool-action-process="${process.action}" data-spool-action-tool="${i}" data-spool-action-source="${process.source}" role="status" aria-live="polite"><span class="spool-action-spinner" aria-hidden="true"></span><span>${this.esc(label)}</span></span>`;
  }
  spoolActionBusy(i){
    const process=this.spoolActionProcess();
    if(process?.source==="machine")return process.tool===i;
    const states=this._hass?.states||{};
    for(const [id,st] of Object.entries(states)){
      const v=String(st?.state||"").toLowerCase();
      if(/idle_timeout_state/.test(id)&&v==="printing")return true;
    }
    const active=Object.entries(states).find(([id])=>/active_tool/.test(id));
    const target=Object.entries(states).find(([id])=>new RegExp("extruder"+i+"_target").test(id));
    return Number(active?.[1]?.state)===i&&Number(target?.[1]?.state)>0;
  }
  clearSpoolActionIfDone(i){
    const pending=this._spoolActionPending;
    if(!pending||pending.tool!==i)return;
    const head=snapmakerHeadPresent(this._hass,this.config||{},i);
    const sensorDone=pending.action==="unload"?head===false:head===true;
    const elapsed=Date.now()-pending.startedAt;
    if(elapsed>300000||(!this.spoolActionBusy(i)&&(sensorDone||(pending.settled&&elapsed>15000)))){
      this._spoolActionPending=null;
    }
  }
  async runSpoolAction(i,action,lang,graceMs=8000,opts={}){
    if(this._commandPending)return false;
    const c=this.config||{};
    const confirmText=action==="load"
      ?snapmakerText("¿Cargar el filamento de la bobina ",lang,"Load the filament from spool ")+(i+1)+snapmakerText("? La impresora calentará el cabezal y cargará el filamento.",lang)
      :snapmakerText("¿Descargar el filamento de la bobina ",lang,"Unload the filament from spool ")+(i+1)+snapmakerText("? La impresora calentará el cabezal y retirará el filamento.",lang);
    if(opts.confirm!==false&&!window.confirm(confirmText))return false;
    this._commandPending=true;
    const beforeHead=snapmakerHeadPresent(this._hass,c,i);
    this._spoolActionPending={tool:i,action,startedAt:Date.now(),beforeHead,settled:false};
    this.render();
    const template=action==="load"?(c.load_command||"AUTO_FEEDING EXTRUDER={lane} LOAD=1"):(c.unload_command||"TOOL_UNLOAD LANE=E{lane}");
    const script=String(template).replaceAll("{lane}",String(i)).replaceAll("{tool}",String(i));
    const call=(async()=>{
      if(c.unload_device_id)await this._hass.callService("moonraker","send_gcode",{device_id:c.unload_device_id,gcode:script},undefined,false);
      else await this._hass.callService("snapmaker_u1","send_gcode",{script},undefined,false);
    })();
    const fail=(error)=>{
      console.error("Snapmaker U1 spool "+action+" failed",error);
      this._spoolActionPending=null;
      window.alert(snapmakerText(action==="load"?"No se pudo cargar el filamento. Revisa la conexión de la impresora.":"No se pudo descargar el filamento. Revisa la conexión de la impresora.",lang));
      this.render();
    };
    const macroRunning=()=>this.spoolActionBusy(i)||snapmakerHeadPresent(this._hass,c,i)!==beforeHead;
    let graceTimer;
    const grace=new Promise(resolve=>{graceTimer=setTimeout(()=>resolve("grace"),graceMs);});
    const outcome=await Promise.race([call.then(()=>"ok",error=>({error})),grace]);
    this._commandPending=false;
    if(outcome==="grace"){
      // Still running after the grace period: the order was
      // accepted. A later service timeout is not a failure
      // while the macro shows signs of running.
      call.then(()=>{
        if(this._spoolActionPending)this._spoolActionPending.settled=true;
        this.render();
      },error=>{
        if(macroRunning()){
          console.warn("Snapmaker U1 spool "+action+" service timed out, macro still running",error);
          if(this._spoolActionPending)this._spoolActionPending.settled=true;
          this.render();
        }else fail(error);
      });
      this.render();
      return true;
    }
    clearTimeout(graceTimer);
    if(outcome?.error){
      if(macroRunning()){
        console.warn("Snapmaker U1 spool "+action+" service rejected, macro running",outcome.error);
        if(this._spoolActionPending)this._spoolActionPending.settled=true;
        this.render();
        return true;
      }
      fail(outcome.error);
      return false;
    }
    if(this._spoolActionPending)this._spoolActionPending.settled=true;
    this.render();
    return true;
  }
  // ---- Beta.28: pause reason, multi load/unload, Spoolman scan ----
  connectionEntityState(){
    const proxy=this.integrationProxyBase();
    if(!proxy)return null;
    return Object.values(this._hass?.states||{})
      .find(st=>st?.attributes?.proxy_base===proxy)||null;
  }
  spoolAssignments(){
    const raw=this.connectionEntityState()?.attributes?.spoolman_assignments;
    const result={};
    if(raw&&typeof raw==="object")
      for(const slot of [1,2,3,4]){
        const id=Number(raw[slot]??raw[String(slot)]);
        if(Number.isInteger(id)&&id>0)result[slot]=id;
      }
    return result;
  }
  assignedSpoolId(i){return this.spoolAssignments()[i+1]||0;}
  pauseReasonInfo(lang){
    const attrs=this.connectionEntityState()?.attributes||{};
    let reason=attrs.pause_reason||null;
    let text=attrs.pause_reason_text||"";
    if(!reason){
      // No companion integration: classify the configured
      // exception/message entities' firmware text ourselves.
      const c=this.config||{};
      const candidates=[];
      const exception=this._hass?.states?.[c.exception_sensor];
      const entries=Array.isArray(exception?.attributes?.exceptions)
        ?exception.attributes.exceptions:[exception?.attributes?.exceptions];
      for(const entry of entries){
        let detail=entry;
        if(typeof detail==="string"){try{detail=JSON.parse(detail);}catch(e){}}
        if(detail)candidates.push(typeof detail==="object"?detail.message:detail);
      }
      candidates.push(this.read(c.message_entity),this.read(c.printer_message));
      for(const candidate of candidates){
        if(!candidate||["unknown","unavailable","none"].includes(String(candidate).trim().toLowerCase()))continue;
        const classified=snapmakerClassifyPauseText(candidate);
        if(classified){reason=classified;text=String(candidate).trim();break;}
      }
    }
    if(!reason)return null;
    const label=reason==="other"&&text
      ?text:snapmakerBeta28Text("pause_"+reason,lang);
    return {reason,text,label};
  }
  spoolInfoSnapshot(i){
    const c=this.config||{};
    const printer=snapmakerPrinterSpoolInfo(this._hass,c,i);
    const data=this._lastSpoolData?.[i];
    return {
      present:printer.present??null,
      head:snapmakerHeadPresent(this._hass,c,i),
      material:printer.material||data?.material||"",
      printer,
    };
  }
  multiContext(){
    const state=String(this.read(this.config?.print_state)).toLowerCase();
    const printer=String(this.read(this.config?.printer_state)).toLowerCase();
    const missing=v=>["unknown","unavailable","none",""].includes(v);
    return {
      offline:missing(state)||missing(printer),
      printing:state==="printing",
      paused:state==="paused",
    };
  }
  openMultiDialog(action,lang){
    const context=this.multiContext();
    const rows=[0,1,2,3].map(i=>{
      const info=this.spoolInfoSnapshot(i);
      const eligibility=snapmakerMultiEligibility(action,info,context);
      return {i,info,...eligibility,selected:eligibility.eligible,status:null};
    });
    this._multiDialog={action,rows,running:false,stopAfterCurrent:false,lang};
    this.render();
  }
  multiBarHtml(lang,offline,printing,paused){
    if(!this.spoolActionsEnabled(this.config||{}))return "";
    const blocked=offline||printing||paused;
    return `<div class="multi-bar">
      <button type="button" class="spool-option-button" data-multi-open="load" ${blocked?"disabled":""}>${snapmakerBeta28Text("loadSeveral",lang)}</button>
      <button type="button" class="spool-option-button" data-multi-open="unload" ${blocked?"disabled":""}>${snapmakerBeta28Text("unloadSeveral",lang)}</button>
    </div>`;
  }
  multiDialogHtml(lang){
    const dialog=this._multiDialog;
    if(!dialog)return "";
    const t=key=>snapmakerBeta28Text(key,lang);
    const title=t(dialog.action==="load"?"loadSeveralTitle":"unloadSeveralTitle");
    const rows=dialog.rows.map(row=>{
      const status=row.status
        ?`<span class="multi-status multi-${row.status}">${this.esc(t(row.status))}</span>`
        :row.eligible?"":`<span class="multi-reason">${this.esc(t(row.reasonKey))}</span>`;
      return `<label class="multi-row${row.eligible?"":" multi-disabled"}">
        <input type="checkbox" data-multi-check="${row.i}" ${row.selected?"checked":""} ${row.eligible&&!dialog.running?"":"disabled"}>
        <span class="multi-spool">${snapmakerText("Bobina ",lang,"Spool ")}${row.i+1}${row.info.material?" · "+this.esc(row.info.material):""}</span>
        ${status}</label>`;
    }).join("");
    const anySelected=dialog.rows.some(r=>r.selected&&r.eligible);
    return `<div class="spool-props-backdrop" data-multi-backdrop>
      <section class="spool-props-dialog multi-dialog" role="dialog" aria-modal="true" aria-label="${this.esc(title)}">
        <div class="spool-props-head"><div><h2>${this.esc(title)}</h2>
        <p>${this.esc(t("multiHint"))}</p></div>
        <button type="button" class="spool-props-close" data-multi-close aria-label="${this.esc(t("close"))}">✕</button></div>
        <div class="multi-rows">${rows}</div>
        ${dialog.failed?`<p class="multi-failed" role="alert">${this.esc(t("multiFailedStop"))}</p>`:""}
        <div class="multi-actions">
          ${dialog.running
            ?`<button type="button" class="spool-option-button" data-multi-stop ${dialog.stopAfterCurrent?"disabled":""}>${this.esc(t("stopAfterCurrent"))}</button>`
            :`<button type="button" class="spool-option-button multi-start" data-multi-start ${anySelected?"":"disabled"}>${this.esc(t("startMulti"))}</button>`}
          <button type="button" class="spool-option-button" data-multi-close>${this.esc(t(dialog.running?"closeKeepGoing":"close"))}</button>
        </div>
      </section></div>`;
  }
  async waitSpoolActionDone(i,action){
    const started=Date.now();
    let sawRunning=false;
    while(Date.now()-started<360000){
      const process=this.spoolActionProcess();
      const busy=this.spoolActionBusy(i)||process?.tool===i;
      if(busy)sawRunning=true;
      const head=snapmakerHeadPresent(this._hass,this.config||{},i);
      const sensorDone=action==="unload"?head===false:head===true;
      if(!busy&&sensorDone&&(sawRunning||Date.now()-started>20000))return true;
      if(!busy&&!sawRunning&&Date.now()-started>45000)return sensorDone;
      await new Promise(resolve=>setTimeout(resolve,2000));
      if(this._multiDialog)this.render();
    }
    return false;
  }
  async runMultiDialog(lang){
    const dialog=this._multiDialog;
    if(!dialog||dialog.running)return;
    dialog.running=true;dialog.failed=false;
    for(const row of dialog.rows)row.status=row.selected&&row.eligible?"pending":null;
    this.render();
    for(const row of dialog.rows){
      if(row.status!=="pending")continue;
      if(dialog.stopAfterCurrent){row.status="skipped";continue;}
      // Re-check eligibility right before touching this bobina.
      const fresh=snapmakerMultiEligibility(
        dialog.action,this.spoolInfoSnapshot(row.i),this.multiContext());
      if(!fresh.eligible){row.status="skipped";this.render();continue;}
      row.status="running";this.render();
      const accepted=await this.runSpoolAction(
        row.i,dialog.action,lang,8000,{confirm:false});
      const done=accepted&&await this.waitSpoolActionDone(row.i,dialog.action);
      row.status=done?"done":"failed";
      this.render();
      if(!done){
        dialog.failed=true;
        for(const rest of dialog.rows)
          if(rest.status==="pending")rest.status="skipped";
        break;
      }
    }
    dialog.running=false;
    this.render();
  }
  bindMultiDialog(lang){
    const dialog=this._multiDialog;
    if(!dialog)return;
    for(const check of this.shadowRoot.querySelectorAll("[data-multi-check]"))
      check.addEventListener("change",()=>{
        const row=dialog.rows[Number(check.dataset.multiCheck)];
        if(row)row.selected=check.checked;
        this.render();
      });
    for(const button of this.shadowRoot.querySelectorAll("[data-multi-close]"))
      button.addEventListener("click",()=>{
        // Closing never cancels a running sequence.
        this._multiDialog=null;this.render();
      });
    this.shadowRoot.querySelector("[data-multi-stop]")
      ?.addEventListener("click",()=>{
        dialog.stopAfterCurrent=true;this.render();
      });
    this.shadowRoot.querySelector("[data-multi-start]")
      ?.addEventListener("click",()=>this.runMultiDialog(lang));
  }
  // Spoolman picker + scanner (beta.28). Assignment persists in the
  // companion integration (set_spool service); without it the card
  // says so instead of pretending. The scanner uses the companion
  // app external bus (bar_code/scan) the way Ironoxx does (MIT):
  // no official card API exists, so detection gates the button and
  // the list picker always works as fallback.
  spoolmanSpools(){
    const states=this._hass?.states||{};
    return Object.entries(states)
      .map(([entity,st])=>{
        const match=/^sensor\.spoolman_spool_(\d+)$/.exec(entity);
        if(!match||st?.attributes?.archived===true)return null;
        const attrs=st.attributes||{};
        const grams=Number(attrs.remaining_weight??st.state);
        return {
          id:Number(match[1]),entity,
          name:attrs.filament_name||attrs.friendly_name||("#"+match[1]),
          vendor:attrs.filament_vendor_name||"",
          material:attrs.filament_material||"",
          color:/^#?[0-9a-fA-F]{6}$/.test(String(attrs.filament_color_hex||""))
            ?(String(attrs.filament_color_hex).startsWith("#")
              ?attrs.filament_color_hex:"#"+attrs.filament_color_hex):"#808080",
          grams:Number.isFinite(grams)?grams:null,
        };
      })
      .filter(Boolean)
      .sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  }
  scannerBus(){
    const bus=this._hass?.auth?.external;
    if(bus?.config?.hasBarCodeScanner
      &&typeof bus.fireMessage==="function"
      &&typeof bus.receiveMessage==="function")return bus;
    return null;
  }
  openSpoolPicker(i,lang){
    this._spoolPicker={slot:i,query:"",lang};
    this.render();
    this.shadowRoot.querySelector("[data-spool-search]")?.focus?.();
  }
  spoolPickerHtml(lang){
    const picker=this._spoolPicker;
    if(!picker)return "";
    const t=key=>snapmakerBeta28Text(key,lang);
    const query=picker.query.trim().toLowerCase();
    const spools=this.spoolmanSpools().filter(spool=>!query
      ||[spool.name,spool.vendor,spool.material,String(spool.id)]
        .join(" ").toLowerCase().includes(query));
    const assigned=this.assignedSpoolId(picker.slot);
    const items=spools.slice(0,60).map(spool=>
      `<button type="button" class="spool-pick-item" data-spool-pick="${spool.id}">
        <span class="spool-pick-swatch" style="--filament:${spool.color}"></span>
        <span class="spool-pick-info"><b>${this.esc(spool.name)}</b>
        <small>${this.esc([spool.vendor,spool.material,"#"+spool.id].filter(Boolean).join(" · "))}</small></span>
        ${spool.grams!==null?`<strong>${Math.round(spool.grams)} g</strong>`:""}
      </button>`).join("");
    return `<div class="spool-props-backdrop" data-spool-picker-backdrop>
      <section class="spool-props-dialog spool-picker" role="dialog" aria-modal="true"
        aria-label="${this.esc(t("chooseSpool"))} ${picker.slot+1}">
        <div class="spool-props-head"><div>
          <h2>${this.esc(t("chooseSpool"))}</h2>
          <p>${snapmakerText("Bobina ",lang,"Spool ")}${picker.slot+1}${assigned?" · #"+assigned:""}</p></div>
          <button type="button" class="spool-props-close" data-spool-picker-close aria-label="${this.esc(t("close"))}">✕</button></div>
        <input type="search" class="spool-pick-search" data-spool-search
          placeholder="${this.esc(t("searchSpool"))}" value="${this.esc(picker.query)}">
        <div class="spool-pick-list">${items}</div>
        <div class="spool-pick-manual">
          <input type="number" min="1" inputmode="numeric" data-spool-manual
            placeholder="${this.esc(t("manualId"))}" aria-label="${this.esc(t("manualId"))}">
          <button type="button" class="spool-option-button" data-spool-manual-assign>${this.esc(t("assign"))}</button>
          ${assigned?`<button type="button" class="spool-option-button" data-spool-clear>${this.esc(t("clearAssignment"))}</button>`:""}
        </div>
      </section></div>`;
  }
  async assignSpool(i,spoolId,lang){
    const t=key=>snapmakerBeta28Text(key,lang);
    const spool=this.spoolmanSpools().find(s=>s.id===spoolId);
    if(!spool){window.alert(t("spoolNotFound"));return false;}
    if(!this._hass?.services?.snapmaker_u1_sergey08?.set_spool){
      window.alert(t("needIntegration"));return false;
    }
    const warnings=[];
    const current=this.assignedSpoolId(i)
      ||this.resolveSpoolmanSpool(i)?.id||0;
    if(current&&current!==spoolId)warnings.push(t("warnCurrent"));
    const assignments=this.spoolAssignments();
    if(Object.entries(assignments).some(
      ([slot,id])=>id===spoolId&&Number(slot)!==i+1))
      warnings.push(t("warnOtherSlot"));
    const info=this.spoolInfoSnapshot(i);
    if(info.present===false)warnings.push(t("warnEmpty"));
    const context=this.multiContext();
    if(context.printing||context.paused)warnings.push(t("warnPrinting"));
    if(info.printer?.material&&spool.material
      &&String(info.printer.material).trim().toLowerCase()
        !==String(spool.material).trim().toLowerCase())
      warnings.push(t("warnRfid")+" ("+info.printer.material
        +" ≠ "+spool.material+")");
    if(warnings.length&&!window.confirm(
      warnings.join("\n")+"\n\n"+t("confirmAssign")))return false;
    const entryId=this.connectionEntityState()
      ?.attributes?.snapmaker_u1_sergey08_entry_id;
    try{
      await this._hass.callService("snapmaker_u1_sergey08","set_spool",{
        slot:i+1,spool_id:spoolId,
        ...(entryId?{entry_id:entryId}:{}),
      });
    }catch(error){
      console.error("Snapmaker U1 assign spool failed",error);
      window.alert(t("assignFailed"));return false;
    }
    this._spoolPicker=null;
    this.render();
    return true;
  }
  async clearSpoolAssignment(i,lang){
    const entryId=this.connectionEntityState()
      ?.attributes?.snapmaker_u1_sergey08_entry_id;
    try{
      await this._hass.callService("snapmaker_u1_sergey08","clear_spool",{
        slot:i+1,...(entryId?{entry_id:entryId}:{}),
      });
      this._spoolPicker=null;this.render();
    }catch(error){
      console.error("Snapmaker U1 clear spool failed",error);
      window.alert(snapmakerBeta28Text("assignFailed",lang));
    }
  }
  stopSpoolScan(){
    const scan=this._spoolScan;
    if(!scan)return;
    this._spoolScan=null;
    clearTimeout(scan.timer);
    // Restore only if nobody hooked on top of us meanwhile.
    if(scan.bus.receiveMessage===scan.relay){
      if(scan.hadOwn)scan.bus.receiveMessage=scan.original;
      else delete scan.bus.receiveMessage;
    }
  }
  startSpoolScan(i,lang){
    const bus=this.scannerBus();
    if(!bus){this.openSpoolPicker(i,lang);return;}
    this.stopSpoolScan();
    const t=key=>snapmakerBeta28Text(key,lang);
    const scan={bus,slot:i,lang,hadOwn:Object.prototype.hasOwnProperty
      .call(bus,"receiveMessage"),original:bus.receiveMessage,timer:null,relay:null};
    scan.relay=(message)=>{
      try{
        if(this._spoolScan===scan){
          if(message?.command==="bar_code/scan_result"){
            const spoolId=snapmakerParseSpoolmanLabel(
              message?.payload?.rawValue);
            if(spoolId===null){
              bus.fireMessage({type:"bar_code/notify",
                payload:{message:t("scanInvalid")}});
            }else{
              this.stopSpoolScan();
              bus.fireMessage({type:"bar_code/close",payload:{}});
              this.assignSpool(i,spoolId,lang);
            }
          }else if(message?.command==="bar_code/aborted"){
            const reason=message?.payload?.reason;
            this.stopSpoolScan();
            if(reason==="alternative_options")this.openSpoolPicker(i,lang);
          }
        }
      }finally{
        // The frontend must always get the message: it answers
        // the app with the result acknowledgement.
        return scan.original.call(bus,message);
      }
    };
    bus.receiveMessage=scan.relay;
    scan.timer=setTimeout(()=>this.stopSpoolScan(),180000);
    this._spoolScan=scan;
    bus.fireMessage({type:"bar_code/scan",payload:{
      title:t("scanTitle"),
      description:snapmakerText("Bobina ",lang,"Spool ")+(i+1),
      alternative_option_label:t("chooseFromList"),
    }});
  }
  bindSpoolPicker(lang){
    const picker=this._spoolPicker;
    if(!picker)return;
    for(const button of this.shadowRoot.querySelectorAll("[data-spool-picker-close]"))
      button.addEventListener("click",()=>{
        this._spoolPicker=null;this.render();
      });
    const search=this.shadowRoot.querySelector("[data-spool-search]");
    search?.addEventListener("input",()=>{
      picker.query=search.value;
      const list=this.shadowRoot.querySelector(".spool-pick-list");
      // Re-render only the list so the search box keeps focus.
      const query=picker.query.trim().toLowerCase();
      const spools=this.spoolmanSpools().filter(spool=>!query
        ||[spool.name,spool.vendor,spool.material,String(spool.id)]
          .join(" ").toLowerCase().includes(query));
      if(list){
        list.innerHTML=spools.slice(0,60).map(spool=>
          `<button type="button" class="spool-pick-item" data-spool-pick="${spool.id}">
            <span class="spool-pick-swatch" style="--filament:${spool.color}"></span>
            <span class="spool-pick-info"><b>${this.esc(spool.name)}</b>
            <small>${this.esc([spool.vendor,spool.material,"#"+spool.id].filter(Boolean).join(" · "))}</small></span>
            ${spool.grams!==null?`<strong>${Math.round(spool.grams)} g</strong>`:""}
          </button>`).join("");
        this.bindSpoolPickItems(lang);
      }
    });
    this.bindSpoolPickItems(lang);
    this.shadowRoot.querySelector("[data-spool-manual-assign]")
      ?.addEventListener("click",()=>{
        const value=Number(
          this.shadowRoot.querySelector("[data-spool-manual]")?.value);
        if(Number.isInteger(value)&&value>0)
          this.assignSpool(picker.slot,value,lang);
      });
    this.shadowRoot.querySelector("[data-spool-clear]")
      ?.addEventListener("click",()=>this.clearSpoolAssignment(picker.slot,lang));
  }
  bindSpoolPickItems(lang){
    const picker=this._spoolPicker;
    if(!picker)return;
    for(const button of this.shadowRoot.querySelectorAll("[data-spool-pick]"))
      button.addEventListener("click",()=>
        this.assignSpool(picker.slot,Number(button.dataset.spoolPick),lang));
  }
  beta28Css(){
    return `
      .multi-rows{display:flex;flex-direction:column;gap:8px;margin-top:14px}
      .multi-row{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--divider-color,rgba(127,127,127,.35));border-radius:12px;cursor:pointer}
      .multi-row input{width:20px;height:20px;flex:none}
      .multi-disabled{opacity:.55;cursor:default}
      .multi-spool{font-weight:700}
      .multi-reason,.multi-status{margin-left:auto;font-size:12px;color:var(--secondary-text-color,#727272);text-align:right}
      .multi-running{color:var(--primary-color,#03a9f4);font-weight:700}
      .multi-done{color:#2e7d32;font-weight:700}
      .multi-failed{color:#c62828;font-weight:700}
      .multi-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}
      .multi-start{font-weight:800}
      .spool-pick-search{width:100%;box-sizing:border-box;margin-top:14px;padding:10px 12px;border-radius:11px;border:1px solid var(--divider-color,rgba(127,127,127,.4));background:transparent;color:inherit;font:inherit}
      .spool-pick-list{display:flex;flex-direction:column;gap:6px;margin-top:10px;max-height:46vh;overflow:auto}
      .spool-pick-item{display:flex;align-items:center;gap:10px;padding:9px 11px;border:1px solid var(--divider-color,rgba(127,127,127,.3));border-radius:12px;background:transparent;color:inherit;cursor:pointer;text-align:left;font:inherit}
      .spool-pick-swatch{width:26px;height:26px;flex:none;border-radius:50%;background:var(--filament,#808080);border:2px solid color-mix(in srgb,var(--filament,#808080) 45%,#fff)}
      .spool-pick-info{display:flex;flex-direction:column;min-width:0}
      .spool-pick-info b,.spool-pick-info small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .spool-pick-item strong{margin-left:auto}
      .spool-pick-manual{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
      .spool-pick-manual input{flex:1;min-width:140px;padding:9px 11px;border-radius:11px;border:1px solid var(--divider-color,rgba(127,127,127,.4));background:transparent;color:inherit;font:inherit}
      .multi-bar{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:8px 0 2px}
    `;
  }
  bindSpoolOptions(lang){
    for(const button of this.shadowRoot.querySelectorAll("button[data-spool-action]")){
      button.addEventListener("click",async()=>{
        if(button.disabled||this._commandPending)return;
        button.disabled=true;
        await this.runSpoolAction(Number(button.dataset.spoolToolAction),button.dataset.spoolAction,lang);
      });
    }
    for(const button of this.shadowRoot.querySelectorAll("button[data-spool-props]")){
      button.addEventListener("click",()=>this.openSpoolProperties(Number(button.dataset.spoolProps),lang));
    }
    this.bindSpoolProperties();
    // v0.3.3-beta.11: bed/hotend temperature chips on the photo
    // open their Home Assistant entity (more-info), like spool
    // properties. Buttons, so keyboard Enter/Space work too;
    // stopPropagation keeps piece zoom and spool taps untouched.
    for(const chip of this.shadowRoot.querySelectorAll("button[data-temp-entity]")){
      chip.addEventListener("click",(ev)=>{
        ev.stopPropagation();
        const entity=chip.dataset.tempEntity;
        if(entity&&this._hass?.states?.[entity])this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:true,composed:true,detail:{entityId:entity}}));
      });
    }
    for(const button of this.shadowRoot.querySelectorAll("button[data-spool-close]")){
      button.addEventListener("click",()=>{this._spoolOptionsTool=null;this.render();});
    }
    for(const button of this.shadowRoot.querySelectorAll("button[data-spool-scan]")){
      button.addEventListener("click",()=>this.startSpoolScan(Number(button.dataset.spoolScan),lang));
    }
    for(const button of this.shadowRoot.querySelectorAll("button[data-spool-choose]")){
      button.addEventListener("click",()=>this.openSpoolPicker(Number(button.dataset.spoolChoose),lang));
    }
    for(const button of this.shadowRoot.querySelectorAll("button[data-multi-open]")){
      button.addEventListener("click",()=>this.openMultiDialog(button.dataset.multiOpen,lang));
    }
    this.bindMultiDialog(lang);
    this.bindSpoolPicker(lang);
  }
  // Beta.25: chamber snapshot through the companion integration
  // proxy (authenticated by HA). The U1 webcam is WebRTC in
  // Moonraker, so a refreshed snapshot is the honest live view;
  // monitor.jpg is the fallback when snapshot.jpg fails.
  async refreshIntegrationCamera(force=false){
    const host=this.shadowRoot?.querySelector(".native-camera-host[data-camera-integration]");
    const proxy=host?.dataset.cameraProxy||snapmakerEffectiveIntegrationProxyBase(this.config,this._hass);
    if(!proxy||!this._hass?.fetchWithAuth||this._integrationCameraLoading)return;
    if(!force&&this._integrationCameraAt&&Date.now()-this._integrationCameraAt<2400)return;
    this._integrationCameraLoading=true;
    try{
      let blob=null;
      for(const path of ["webcam/snapshot.jpg","server/files/camera/monitor.jpg"]){
        try{
          const response=await this._hass.fetchWithAuth(proxy+path+"?_="+Date.now());
          if(response?.ok){blob=await response.blob();if(blob?.size)break;blob=null;}
        }catch(error){/* try fallback */}
      }
      if(!blob)throw new Error("camera snapshot unavailable");
      const url=URL.createObjectURL(blob);
      const previous=this._integrationCameraBlobUrl;
      this._integrationCameraBlobUrl=url;
      this._integrationCameraAt=Date.now();
      this._integrationCameraError=false;
      for(const img of this.shadowRoot.querySelectorAll("img[data-integration-camera-img]"))img.src=url;for(const box of this.shadowRoot.querySelectorAll("[data-integration-camera-error]"))box.remove();
      if(previous)setTimeout(()=>URL.revokeObjectURL(previous),1000);
    }catch(error){
      this._integrationCameraError=true;
      const box=this.shadowRoot?.querySelector("[data-integration-camera-error]");
      if(box&&!this._integrationCameraBlobUrl)box.hidden=false;
    }finally{this._integrationCameraLoading=false;}
  }
  render() {
    if (!this.shadowRoot || !this.config) return;
    const editorPreview=this.preview===true;
    // Beta.16: never rebuild the DOM under an open timelapse
    // popup; recreating <video> discards its buffer and the
    // playback jumps. Latest hass state stays in _hass and is
    // rendered when the popup closes.
    if(this._timelapseSelected&&this.shadowRoot.querySelector("[data-timelapse-video]"))return;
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
    const existingPreview=this.shadowRoot.querySelector("details.preview-panel");
    if(existingPreview) this._previewOpen=existingPreview.open;
    if(this._previewOpen===undefined)this._previewOpen=this.config.preview_open_default===true;
    const c=this.config, lang=cardLanguage(c,this._hass), printer=this.read(c.printer_state), state=this.read(c.print_state);
    // Treat either missing status feed as disconnected; never show stale print controls.
    const statusMissing=value=>["unknown","unavailable","none",""].includes(String(value).trim().toLowerCase());
    const offline=statusMissing(printer)||statusMissing(state);
    const updateAvailable=this.read(c.update_available_sensor)==="on";
    const firmwareHtml=this.firmwareHtml(lang,"firmware-version");
    const powerEntity=this.resolvePowerSwitchEntity();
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
    let remaining=(!printing && !paused)?"—":(()=>{const n=Number(rawRemaining);if(!Number.isFinite(n)||n<0||["unknown","unavailable",""].includes(rawRemaining))return "—";const unit=this._hass?.states?.[c.time_left]?.attributes?.unit_of_measurement;const minutes=unit==="s"?Math.ceil(n/60):unit==="h"?Math.ceil(n*60):Math.ceil(n);return `${Math.floor(minutes/60)} h ${String(minutes%60).padStart(2,"0")} min`;})();
    const chamber=metric(c.chamber_temperature," °C");
    const plannedTools=[0,1,2,3].map(i=>{
      const raw=this.read(c["tool"+i+"_job_estimated"]);
      return (printing||paused) && Number.isFinite(Number(raw)) && Number(raw)>0;
    });

    const spoolCacheKey="snapmaker-u1-card-spools-v1";
    let saved={};
    try { saved=JSON.parse(localStorage.getItem(spoolCacheKey)||"{}")||{}; } catch(e) {}
    const valid=(v)=>!["unknown","unavailable","none","null",""].includes(String(v).trim().toLowerCase());
    const spoolData=[0,1,2,3].map(i=>this.spoolDisplayData(i,offline,saved));
    this._lastSpoolData=spoolData;
    const slotPresent=spoolData.map(data=>data.printer?.present??null);
    if(!offline) { try {localStorage.setItem(spoolCacheKey,JSON.stringify(saved));}catch(e){} }
    const headColors=[0,1,2,3].map(i=>{
      const value=spoolData[i].color;
      const v=String(value).trim();return /^#?[0-9a-fA-F]{6}$/.test(v)?(v.startsWith("#")?v:"#"+v):"#808080";
    });
    // Spool state per bobina (v0.3.3-beta.21): loaded and ready
    // = no dot; empty/free slot = no dot either, only its number
    // and Empty/Free label; filament fitted but not loaded =
    // orange dot, the only remaining dot. No sensor data /
    // powered off shows no
    // dot: nothing is asserted without a sensor. The
    // in-use spool while printing keeps its existing glow/blink,
    // so no fourth dot colour is needed.
    const spoolStates=[0,1,2,3].map(i=>{
      const head=snapmakerHeadPresent(this._hass,c,i);
      const isEmpty=spoolData[i].empty||slotPresent[i]===false;
      if(head===true)return {key:"loaded",label:snapmakerText("Cargado y listo",lang,"Loaded and ready")};
      if(slotPresent[i]===true&&head===false)return {key:"pending-remove",label:snapmakerText("Filamento colocado, no cargado",lang,"Filament fitted, not loaded")};
      if(isEmpty)return {key:"free",label:snapmakerText("Hueco vacío",lang,"Empty slot")};
      return {key:"unknown",label:snapmakerText("Sin dato de sensor",lang,"No sensor data")};
    });
    const spoolStateDot=(i,extra="")=>{
      const st=spoolStates[i];
      if(st.key==="loaded"||st.key==="free"||st.key==="unknown")return `<span class="spool-state-dot state-none ${extra}" data-spool-state="${st.key}" data-spool-state-tool="${i}" aria-hidden="true"></span>`;
      return `<span class="spool-state-dot state-${st.key} ${extra}" data-spool-state="${st.key}" data-spool-state-tool="${i}" role="img" aria-label="${this.esc(st.label)}" title="${this.esc(st.label)}"></span>`;
    };
    // Load/unload options appear only on tapping a fitted spool
    // (beta.3); no visible button row. An empty slot shows no
    // spool, only number and Empty/Free label, no dot, and
    // tapping does nothing.
    const spoolActionsOn=this.spoolActionsEnabled(c);
    this.clearSpoolActionIfDone(this._spoolActionPending?.tool);
    const spoolActionProcess=this.spoolActionProcess();
    const optionsTool=Number.isInteger(this._spoolOptionsTool)?this._spoolOptionsTool:null;
    const spoolOptionsHtml=spoolActionsOn&&optionsTool!==null&&spoolStates[optionsTool].key!=="free"&&!spoolData[optionsTool].empty
      ?this.spoolOptionsHtml(optionsTool,spoolStates[optionsTool].key,spoolStates[optionsTool].label,offline||printing||paused,lang):"";
    // Dynamic printer photo: spool overlays reuse spoolData,
    // active tool and planned-tools data.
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
      const actionProcess=spoolActionProcess?.tool===i?spoolActionProcess:null;
      const isEmpty=!actionProcess&&data.empty===true;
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
      return `<div class="photo-spool ${i<2?"photo-left":"photo-right"} ${i%2===0?"photo-upper":"photo-lower"} ${isEmpty?"photo-empty":""} ${isActive?"photo-active":""} ${isPlanned&&!isActive?"photo-planned":""} ${actionProcess?`photo-action-process photo-action-${actionProcess.action}`:""}" data-photo-tool="${i}" data-photo-empty="${isEmpty}" data-photo-color="${color}"${actionProcess?` data-photo-action-process="${actionProcess.action}"`:""}${hasGrams&&!isEmpty?` data-photo-grams="${Math.round(weight)}"`:""}${material&&!isEmpty?` data-photo-material="${this.esc(material)}"`:""} style="left:${box.left}%;top:${box.top}%;width:${box.width}%;height:${box.height}%;--filament:${color};--photo-phase:${photoPhase}">${isEmpty?"":`<span class="photo-winding"></span>`}<span class="photo-number ${labelSide}"><span>${i+1}</span>${spoolStateDot(i)}</span>${meta?`<span class="photo-meta ${labelSide}">${meta}</span>`:""}${actionProcess?this.spoolActionPillHtml(i,lang,"photo-action-pill"):""}</div>`;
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
      const empty=data.empty===true;
      const tubeActive=!empty&&printing&&active===i;
      const tubePlanned=!empty&&!tubeActive&&(printing||paused)&&plannedTools[i];
      if(!tubeActive&&!tubePlanned)return "";
      const tubeState=tubeActive?"active":"planned";
      // v0.3.3-beta.14: only the actively printing spool's tube
      // flows with movement. A planned job spool keeps a discreet
      // fixed glow on its tube, no travelling dots; loaded spools
      // outside the job get no tube mark at all.
      return `<path class="photo-tube photo-tube-${tubeState}" data-photo-tube="${i}" data-photo-tube-state="${tubeState}" d="${photoTubePaths[i]}" style="--filament:${headColors[i]}"/>${tubeActive?`<path class="photo-tube-flowline photo-tube-flowline-active" data-photo-tube-flow="${i}" d="${photoTubePaths[i]}" style="--filament:${headColors[i]};--flow:${snapmakerFlowColor(headColors[i])}"/>`:""}`;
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
    // Live temperatures on the photo (beta.16, bed amended
    // beta.19): bed temperature on the build plate whenever the
    // sensor has data, also stopped/standby after finishing;
    // off with no data shows nothing, never invented. Active
    // hotend temperature riding with the simulated carriage only
    // while printing. Stopped/standby/off shows neither, and a
    // missing or unavailable sensor shows nothing instead of a
    // fictitious value. Same entities the card already uses.
    const tempValue=(id)=>{const raw=this.read(id);if(!valid(raw))return null;const n=Number(raw);return Number.isFinite(n)?Math.round(n):null;};
    const bedTemp=tempValue(c.bed_temperature);
    const hotendTemp=printing&&active!==null?tempValue(this.resolveToolTemperatureEntity(active)):null;
    const photoBedTemp=bedTemp===null?"":`<button type="button" class="photo-bed-temp" data-photo-bed-temp="${bedTemp}" data-temp-entity="${this.esc(c.bed_temperature||"")}" title="${this.esc(snapmakerText("Ver entidad de temperatura de cama",lang,"View bed temperature entity"))}" aria-label="${this.esc(snapmakerText("Ver entidad de temperatura de cama",lang,"View bed temperature entity"))}: ${bedTemp} °C">${bedTemp} °C</button>`;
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
    // Completed piece persists only while its thumbnail is still
    // available (beta.19): if the thumbnail goes away, the whole
    // piece disappears and the plate is empty, no broken-image
    // icon or frame. (Printing/paused keep the benchy fallback.)
    const pieceComplete=!offline&&powerState!=="off"&&!pieceCleared&&Boolean(photoThumbUrl)&&(jobFinished||idleAfterJob);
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
    const photoHotendTemp=hotendTemp===null?"":`<button type="button" class="photo-hotend-temp" data-photo-hotend-temp="${hotendTemp}" data-photo-hotend-tool="${active}" data-temp-entity="${this.esc(this.resolveToolTemperatureEntity(active)||"")}" title="${this.esc(snapmakerText("Ver entidad de temperatura del cabezal",lang,"View toolhead temperature entity"))}" aria-label="${this.esc(snapmakerText("Ver entidad de temperatura del cabezal",lang,"View toolhead temperature entity"))}: ${hotendTemp} °C">${hotendTemp} °C</button>`;
    const photoCarriage=`<div class="photo-carriage ${printing?"moving":""}" data-photo-carriage="${printing?"moving":"parked"}" aria-hidden="true" style="--filament:${carriageColor};--carriage-phase:${carriagePhase}">${photoHotendTemp}<span class="photo-carriage-dot"></span><span class="photo-nozzle"></span></div>`;
    // Classic printer diagram (beta.21): the pre-beta.20
    // "Printer and spools" SVG scene, recovered from the archive
    // branch archive/old-printer-spools-block (beta.19 commit)
    // with everything it had. It is a style of this same image
    // block, chosen with printer_image_style: photo (default,
    // dynamic photo) or classic. Same spoolData/active/planned
    // data, so colours, grams, material, in-use/planned labels,
    // animated filament lines and head temperatures match.
    const printerImageStyle=c.printer_image_style==="classic"?"classic":"photo";
    const spool=(i)=>{
      const actionProcess=spoolActionProcess?.tool===i?spoolActionProcess:null;
      if(spoolData[i].empty&&!actionProcess){const emptyLabel=({es:"Libre",en:"Empty",fr:"Vide",de:"Leer",it:"Vuoto",pt:"Vazio",nl:"Leeg"})[lang]||"Empty";return `<div class="tool empty"><div class="empty-slot"><span>${i+1}</span>${spoolStateDot(i)}<small>${emptyLabel}</small></div></div>`;}
      const color=spoolData[i].color;
      const normalizedColor=String(color).trim();
      const safeColor=/^#?[0-9a-fA-F]{6}$/.test(normalizedColor)?(normalizedColor.startsWith("#")?normalizedColor:"#"+normalizedColor):"#808080";
      const rawWeight=spoolData[i].weight;
      const weight=Number(rawWeight);
      const grams=rawWeight!=="" && !["unknown","unavailable","none"].includes(String(rawWeight).toLowerCase()) && Number.isFinite(weight)?Math.round(weight)+" g":"";
      const rawMaterial=spoolData[i].material;
      const material=!valid(rawMaterial)?"":this.esc(rawMaterial);
      
      const selected=!offline && active===i && (printing||paused);
      const feeding=printing && selected;
      const planned=plannedTools[i] || selected;
      return `<div data-spool-tool="${i}"${actionProcess?` data-spool-action-process="${actionProcess.action}"`:""} role="button" tabindex="0" title="${snapmakerText("Ver propiedades de la bobina",lang,"View spool properties")}" class="tool ${selected?"selected":""} ${feeding?"feeding":""} ${planned?"planned":""} ${actionProcess?`tool-action-process tool-action-${actionProcess.action}`:""}" style="--filament:${safeColor}"><strong class="tool-name"><span>${i+1}</span>${spoolStateDot(i)}</strong><div class="spool-side"><div class="spool-rim"></div><div class="spool-winding"></div><div class="spool-rim rear"></div></div><small>${material}</small>${grams?`<span>${grams}</span>`:""}${actionProcess?this.spoolActionPillHtml(i,lang,"classic-action-pill"):feeding?`<em class="tool-active-label">${this.esc(snapmakerV020Text("inUse",lang))}</em>`:planned?`<em class="tool-planned">${this.esc(cardTranslate("En este trabajo",lang))}</em>`:""}</div>`;
    };
    const leftTools=spool(0)+spool(1),rightTools=spool(2)+spool(3);
    const heads=headColors.map((color,i)=>{
      const highlighted=printing && active===i;
      const planned=plannedTools[i] || ((printing||paused) && active===i);
      const temp=metric(this.resolveToolTemperatureEntity(i)," °C");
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
    const filamentGuides=headColors.map((color,i)=>{
      if(spoolData[i].empty)return "";
      // v0.3.3-beta.14: planned job spool = discreet fixed glow
      // on its route, no movement; only the active spool gets the
      // animated filament-track below. Loaded non-job: plain guide.
      const guidePlanned=(printing||paused)&&plannedTools[i]&&active!==i;
      return `<path d="${filamentRoute(i)}" fill="none" stroke="#0a1520" stroke-width="5" stroke-linecap="round"/><path class="${guidePlanned?"filament-guide-planned":"filament-guide"}" data-filament-guide="${i}" data-filament-guide-state="${guidePlanned?"planned":"loaded"}" d="${filamentRoute(i)}" fill="none" stroke="${color}" stroke-width="2.5" stroke-opacity=".85" stroke-linecap="round" style="--filament:${color}"/>`;
    }).join("");
    const filamentPaths=headColors.map((color,i)=>{
      if(!printing || active!==i || spoolData[i].empty) return "";
      return `<path class="filament-track" data-filament-track="${i}" d="${filamentRoute(i)}" fill="none" stroke="${snapmakerFlowColor(color)}" stroke-width="3.5" stroke-linecap="round"/>`;
    }).join("");
    const lightLevel=snapmakerLightLevel(this._hass,c);
    const classicHtml=`<div class="u1-photo-wrap u1-classic-wrap light-halo-${lightLevel}" data-printer-image-style="classic" data-light-level="${lightLevel}"><div class="scene-layout ${offline?"offline":""}"><svg class="filament-overlay" viewBox="0 0 600 350" preserveAspectRatio="none" aria-hidden="true">${filamentGuides}${filamentPaths}</svg><div class="tools-side">${leftTools}</div><div class="scene ${offline?"offline":""}">
<svg class="machine" viewBox="0 -20 360 270" role="img" aria-label="Snapmaker U1, vista frontal estilizada">
<defs><linearGradient id="u1shell" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#6c7984"/><stop offset=".5" stop-color="#303d49"/><stop offset="1" stop-color="#151f29"/></linearGradient><linearGradient id="u1beam" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffe1a8" stop-opacity=".95"/><stop offset=".55" stop-color="#ffcf87" stop-opacity=".45"/><stop offset="1" stop-color="#ffbe6e" stop-opacity=".12"/></linearGradient><linearGradient id="u1glass" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#29485c" stop-opacity=".8"/><stop offset="1" stop-color="#09141e" stop-opacity=".9"/></linearGradient></defs>
<ellipse cx="181" cy="236" rx="160" ry="11" fill="#000" opacity=".42"/>
<path d="M30 47 L45 32 V215 L30 218Z" fill="#283847" stroke="#718a9c" stroke-width="1.5"/>
<path d="M329 32 L344 47 V216 L329 221Z" fill="#182733" stroke="#667c8d" stroke-width="1.5"/>
<path d="M48 219 H328 L311 238 H44Z" fill="#1d2c39" stroke="#7e94a2" stroke-width="1.5"/>
<path d="M57 35 L76 19 H300 L313 35Z" fill="#5a6b78" opacity=".55"/>
<path d="M46 31 L70 12 H312 L329 32 V221 L310 235 H45 L31 217 V46Z" fill="url(#u1shell)" stroke="#8b9aa6" stroke-width="2"/>
<path d="M50 42 L75 26 H300 L314 42 V203 H50Z" fill="#111b25" stroke="#738796" stroke-width="2"/>
<path d="M72 48 H294 V190 H72Z" fill="url(#u1glass)" stroke="#415767" stroke-width="2"/><path d="M76 53 H290 V186 H76Z" fill="none" stroke="#9cc0d0" stroke-opacity=".22" stroke-width="2"/><path d="M80 57 L97 57 L97 183" fill="none" stroke="#ffffff" stroke-opacity=".09" stroke-width="4"/>
<polygon class="classic-chamber-light" points="122,52 244,52 276,164 90,164" fill="url(#u1beam)" opacity="${[0,.14,.24,.36,.5][lightLevel]}"/><path d="M88 94 V144 M278 94 V144" stroke="#496579" stroke-width="3" opacity=".55"/><path d="M85 61 H281 M85 74 H281" stroke="#6b8799" stroke-width="3" opacity=".6"/><path d="M91 84 H275" stroke="#a8cad6" stroke-width="2" opacity=".25"/>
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
</svg></div><div class="tools-side">${rightTools}</div></div>${spoolOptionsHtml}</div>`;
    const photoHtml=`<div class="u1-photo-wrap light-halo-${lightLevel}" data-printer-image-style="photo" data-light-level="${lightLevel}"><div class="u1-photo photo-${photoBgName} ${offline?"photo-offline":""}" data-photo-background="${photoBgName}"><img src="${photoSrc}" alt="${this.esc(snapmakerV020Text("photoAlt",lang))}" draggable="false"><div class="photo-chamber-light" aria-hidden="true"></div>${photoTubes}${photoCarriage}${photoSpools}${photoPiece}${photoBedTemp}</div>${spoolOptionsHtml}</div>`;
    const controls=[
      {key:"pause",label:"Pausar",icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',entity:c.pause_button,enabled:printing},
      {key:"resume",label:"Reanudar",icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',entity:c.resume_button,enabled:paused},
      {key:"cancel",label:"Parar",icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h12v12H6z"/></svg>',entity:c.cancel_button,enabled:printing||paused},
      {key:"emergency",label:"Emergencia",icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 3.2 22.4 20.4H1.6Z M11 9.6h2v6h-2Z M11 16.9h2v2h-2Z"/></svg>',entity:c.emergency_button,enabled:!offline}
    ];
    const controlsHtml=`<div class="printer-controls">${controls.map(item=>`<button type="button" class="printer-action ${item.key}" data-action="${item.key}" ${!item.enabled||this.read(item.entity)==="unavailable"?"disabled":""} title="${snapmakerText(item.label,lang,item.label)}"><span>${item.icon}</span>${snapmakerText(item.label,lang,item.label)}</button>`).join("")}${this.speedControlsHtml(lang,printing,paused,false)}</div>`;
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
    const guiCameraUrl=picture(c.gui_camera)||picture(snapmakerGuiCameraCandidates(this._hass).find(cam=>cam.available)?.entity);
    const rawEta=this.read(c.print_eta);
    let eta="—";
    if(printing||paused){const date=valid(rawEta)?Date.parse(rawEta):NaN;if(Number.isFinite(date))eta=new Intl.DateTimeFormat(snapmakerLocale(lang),{hour:"2-digit",minute:"2-digit"}).format(new Date(date));else if(printing&&valid(rawRemaining)&&Number.isFinite(Number(rawRemaining))&&Number(rawRemaining)>0){const unit=this._hass?.states?.[c.time_left]?.attributes?.unit_of_measurement;const mins=unit==="s"?Number(rawRemaining)/60:unit==="h"?Number(rawRemaining)*60:Number(rawRemaining);eta=new Intl.DateTimeFormat(snapmakerLocale(lang),{hour:"2-digit",minute:"2-digit"}).format(new Date(Date.now()+mins*60000));}}
    if(remaining==="—"&&(printing||paused)){const etaDate=valid(rawEta)?Date.parse(rawEta):NaN;if(Number.isFinite(etaDate)){const mins=Math.max(0,Math.ceil((etaDate-Date.now())/60000));remaining=`${Math.floor(mins/60)} h ${String(mins%60).padStart(2,"0")} min`;}}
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
        if(match){const tool=Number(match[1]);const relevant=(printing||paused)&&(active===tool||plannedTools[tool]);warnings.push((snapmakerText("Aviso de filamento en la bobina ",lang,"Filament warning on spool "))+(tool+1)+(relevant?(snapmakerText(" · Revisa el filamento",lang," · Check filament")):(snapmakerText(" · Puede ser de una impresión anterior",lang," · May be from a previous print"))));}
        else warnings.push(message||(snapmakerText("La impresora comunica una incidencia",lang,"Printer reports an issue")));
      }
    }
    if(printing||paused){for(let i=0;i<4;i++)if(slotPresent[i]===false&&(plannedTools[i]||active===i))warnings.push(snapmakerText("Bobina ",lang,"Spool ")+(i+1)+snapmakerText(": falta filamento",lang,": filament missing"));}
    const required=[0,1,2,3].map(i=>{const v=this.read(c["tool"+i+"_job_estimated"]);const n=Number(v);return valid(v)&&Number.isFinite(n)&&n>0?n:null;});
    const marginRaw=Number(c.filament_safety_margin??0);
    const filamentMargin=Number.isFinite(marginRaw)?Math.max(0,Math.min(100,marginRaw)):0;
    const filamentCheck=(printing||paused)?required.map((need,i)=>{if(need===null||!Number.isFinite(need)||need<=0)return {i,unused:true,low:false,unknown:false};const raw=spoolData[i].weight;const available=raw!==null&&raw!==undefined&&String(raw).trim()!==""&&valid(raw)&&Number.isFinite(Number(raw))?Number(raw):null;const needed=need*(1+filamentMargin/100);if(available===null||spoolData[i].empty)return {i,need,needed,available:null,low:false,unknown:true};return {i,need,needed,available,low:available<needed,unknown:false};}).filter(Boolean):[];
    for(const f of filamentCheck)if(f.low)warnings.push(snapmakerText("Bobina ",lang,"Spool ")+(f.i+1)+snapmakerText(": filamento insuficiente (",lang,": insufficient filament (")+Math.round(f.available)+" g / "+Math.round(f.needed)+snapmakerText(" g con margen)",lang," g with margin)"));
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
    const money=v=>v===null?"--":v.toLocaleString(snapmakerLocale(lang),{minimumFractionDigits:3,maximumFractionDigits:3})+" €";
    const combinedCost=jobCost!==null&&materialCost!==null?jobCost+materialCost:null;
    const samples=Array.isArray(this._jobTracking?.powerSamples)?this._jobTracking.powerSamples:[];
    const spark=(key,color,source=samples)=>{if(!source.length)return '<span class="chart-empty">—</span>';if(source.length===1){const v=Number(source[0][key]);return `<span class="chart-empty">${Number.isFinite(v)?v.toLocaleString(snapmakerLocale(lang),{maximumFractionDigits:key==="w"?1:4}):"—"}</span>`;}const vals=source.map(p=>Number(p[key])||0);const max=Math.max(0.001,...vals),min=Math.min(0,...vals);const format=n=>n.toLocaleString(snapmakerLocale(lang),{maximumFractionDigits:key==="w"?0:key==="kwh"?3:3});const pts=vals.map((v,i)=>((i/(vals.length-1))*100).toFixed(2)+","+((1-(v-min)/(max-min||1))*42+3).toFixed(2)).join(" ");return '<div class="chart-with-axis"><div class="chart-y-axis"><span>'+format(max)+'</span><span>'+format(min)+'</span></div><svg viewBox="0 0 100 48" preserveAspectRatio="none" role="img" aria-label="Trend"><polyline points="'+pts+'" fill="none" stroke="'+color+'" stroke-width="1.8" vector-effect="non-scaling-stroke"/></svg></div>';};
        const configuredCharts=Array.isArray(c.print_chart_items)?c.print_chart_items:["power","energy","cost"].filter(id=>c[{"power":"chart_power","energy":"chart_energy","cost":"chart_cost"}[id]]!==false);
    const palette=["#65c9ff","#a5e6b0","#ffc88a","#d6b1ff","#f7a6c2","#f2d276"];
    if(!this._customChartSamples)this._customChartSamples={};
    const chartItems=configuredCharts.slice(0,8).map((id,index)=>{
      const color=palette[index%palette.length];
      if(id==="power")return `<div><small>${snapmakerText("Potencia (W)",lang,"Power (W)")}</small>${spark("w",color)}</div>`;
      if(id==="energy")return `<div><small>${snapmakerText("Energía (kWh)",lang,"Energy (kWh)")}</small>${spark("kwh",color)}</div>`;
      if(id==="cost")return `<div><small>${snapmakerText("Coste eléctrico (€)",lang,"Electricity cost (€)")}</small>${spark("eur",color)}</div>`;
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
    // No inner collapsible (beta.18): each block already collapses
    // and hides as a whole, so a second details/summary inside the
    // charts, camera, printer-screen and inventory blocks was
    // redundant. Content shows directly; collapsed_blocks and
    // hidden_blocks keep working, and the old *_open_default
    // options are simply ignored.
    const chartsHtml=c.show_print_charts===false?"":`<div class="energy-charts"><div class="chart-grid">${chartItems}</div><small class="chart-note">${snapmakerText("Muestras tomadas mientras la tarjeta está abierta",lang,"Samples collected while the card is open")}</small></div>`;
    const energyLabel=snapmakerText("Energía impresión",lang,"Print energy");
    const energyText=energyUsed===null?"—":energyUsed.toLocaleString(snapmakerLocale(lang),{minimumFractionDigits:3,maximumFractionDigits:3})+" kWh";
    // Electricity visibility is configured in the visual editor (show_energy).
    // Do not add an extra toggle to the card itself.
    const electricityHtml=c.show_energy===false?"":`<div class="electricity"><div class="electricity-usage"><span>⚡ ${snapmakerText("Potencia",lang,"Power")}: <b>${power===null?"—":Math.round(power)+" W"}</b></span><span>${energyLabel}: <b>${energyText}</b></span></div><div class="electricity-costs"><span>${snapmakerText("Electricidad",lang,"Electricity")}: <b>${money(jobCost)}</b></span><span>${snapmakerText("Material",lang,"Material")}: <b>${money(materialCost)}</b></span><span class="total-print-cost">${snapmakerText("Total",lang,"Total")}: <b>${money(combinedCost)}</b></span></div></div>`;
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
    const filamentHtml=hasSpoolmanMapping&&filamentCheck.length?`<div class="filament-check">${filamentCheck.map(f=>`<span class="${f.unused?"unknown":f.unknown?"unknown":f.low?"low":"ok"}">${f.i+1}: ${f.unused?"-- / --":(f.available===null?snapmakerText("sin lectura",lang,"no reading"):Math.round(f.available)+" g")+" / "+Math.round(f.needed)+" g "+(f.unknown?"?":f.low?"⚠":"✓")}</span>`).join("")}</div>`:"";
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
    const adaptiveEtaText=blendedMinutes===null?"—":new Intl.DateTimeFormat(snapmakerLocale(lang),{hour:"2-digit",minute:"2-digit"}).format(new Date(now+blendedMinutes*60000));
    const pauseInfo=paused?this.pauseReasonInfo(lang):null;
    if(pauseInfo)warnings.unshift(snapmakerBeta28Text("pausedBecause",lang)+": "+pauseInfo.label);
    const warningsHtml=warnings.length?`<div class="printer-warnings" role="alert">⚠ ${warnings.map(w=>this.esc(w)).join(" · ")}</div>`:"";
    const jobHtml=(printing||paused)&&jobName?`<div class="job-summary">${thumbUrl?`<img class="job-thumbnail-zoom" src="${this.esc(thumbUrl)}" alt="${snapmakerText("Ampliar imagen del trabajo actual",lang,"Enlarge current job image")}" title="${snapmakerText("Ampliar imagen",lang,"Enlarge image")}" loading="lazy" tabindex="0" role="button">`:""}<div><small>Trabajo actual</small><strong title="${this.esc(jobName)}">${this.esc(jobName)}</strong><span>Finalización estimada: ${eta}${etaConfidence}</span></div></div>`:"";
    // The current print thumbnail is already shown in the job summary.
    // Do not render a duplicate preview panel, including when idle.
    const previewHtml="";
    // Live cameras (beta.20): one camera renders exactly as
    // before; several render as a named grid. An unavailable
    // camera shows its tile as unavailable without breaking the
    // block; the block hides only when no camera is available.
    // A valid camera entity is independent from the printer's
    // smart-plug state. Home Assistant's native picture-entity
    // card supports streaming cameras whose picture URL is
    // absent, non-proxy, or not suitable for a plain <img> tag.
    const liveCameras=snapmakerEffectiveLiveCameras(c,this._hass).map(cam=>{
      const state=cam.entity?this._hass?.states?.[cam.entity]:null;
      const available=cam.integration?!offline:Boolean(state&&!["unknown","unavailable"].includes(state.state));
      const name=cam.name||state?.attributes?.friendly_name||snapmakerText("Cámara de la impresora",lang,"Printer camera");
      return {...cam,available,name};
    });
    // Beta.25: discreet info overlay on the camera, like the
    // competitor card Iván liked: status first, then progress and
    // layer while printing, ready message when idle.
    const cameraOverlayStatus=printing?snapmakerText("Imprimiendo",lang,"Printing"):paused?snapmakerText("En pausa",lang,"Paused"):powerState==="off"?snapmakerText("Apagada",lang,"Off"):printer==="ready"?snapmakerV020Text("cameraReady",lang):snapmakerText(displayStatus,lang,displayStatus);
    const cameraOverlayDetail=paused&&pauseInfo?pauseInfo.label:printer==="ready"&&powerState!=="off"&&!printing&&!paused?snapmakerV020Text("cameraReadyMessage",lang):"";
    const cameraBottomParts=(printing||paused)?[
      layer!=="—"?{text:snapmakerV020Text("cameraLayer",lang)+" "+layer+(total!=="—"?"/"+total:"")} :null,
      remaining&&remaining!=="—"?{text:snapmakerV020Text("cameraRemaining",lang)+" "+remaining}:null,
      adaptiveEtaText&&adaptiveEtaText!=="—"?{text:snapmakerV020Text("cameraEta",lang)+" "+adaptiveEtaText}:null,
      hotendTemp!==null?{text:snapmakerV020Text("cameraHotend",lang)+" "+hotendTemp+"°",temp:true}:null,
      bedTemp!==null?{text:snapmakerV020Text("cameraBed",lang)+" "+bedTemp+"°",temp:true}:null
    ].filter(Boolean):[];
    const cameraOverlayHtml=`<div class="camera-overlay" aria-hidden="true"><strong>${this.esc(cameraOverlayStatus)}</strong>${cameraOverlayDetail?`<span>${this.esc(cameraOverlayDetail)}</span>`:""}</div>${(printing||paused)&&progressValid?`<div class="camera-bottom-overlay" aria-hidden="true"><strong>${Math.round(progress)}%</strong>${cameraBottomParts.length?`<span class="camera-bottom-parts">${cameraBottomParts.map(part=>`<span class="camera-bottom-part${part.temp?" camera-bottom-temp":""}">${this.esc(part.text)}</span>`).join("")}</span>`:""}</div>`:""}`;
    const mjpegUrlFor=entity=>{
      const state=this._hass?.states?.[entity];
      const platform=this._hass?.entities?.[entity]?.platform;
      // Beta.25: only a real MJPEG platform gets the MJPEG proxy.
      // Snapshot cameras (supported_features 0, e.g. our own
      // integration) used to be guessed MJPEG and hung black.
      const isMjpeg=platform==="mjpeg";
      const token=state?.attributes?.access_token;
      return isMjpeg&&token&&/^camera\.[a-z0-9_]+$/.test(entity)?"/api/camera_proxy_stream/"+entity+"?token="+encodeURIComponent(token):"";
    };
    // Parked by default (beta.16): only an explicit
    // show_bed_detection:true enables indicator and button.
    const bedEnabled=c.show_bed_detection===true;
    const bedEntity=c.bed_detection_entity||Object.keys(this._hass?.states||{}).find(id=>/^(binary_sensor|sensor|input_text|input_select)\.[a-z0-9_]*(clean_bed|bed_object|object_on_bed|plate_object)[a-z0-9_]*$/.test(id))||"";
    const bedRaw=bedEntity?this.read(bedEntity):"";
    const bedStateRaw=bedRaw==="on"||/object|occupied|present|dirty|ocupad/i.test(String(bedRaw))?"object":bedRaw==="off"||/empty|clean|clear|vac[ií]a|vacia/i.test(String(bedRaw))?"empty":"unknown";
    const bedDetailEntity=bedEntity?bedEntity.replace(/resultado$/,"detalle"):"";
    const bedDetail=bedDetailEntity&&bedDetailEntity!==bedEntity&&this._hass?.states?.[bedDetailEntity]?this.read(bedDetailEntity):"";
    const bedCheckedEntity=bedEntity?bedEntity.replace(/resultado$/,"comprobada"):"";
    const bedChecked=bedCheckedEntity&&bedCheckedEntity!==bedEntity&&this._hass?.states?.[bedCheckedEntity]?this.read(bedCheckedEntity):"";
    const bedCheckedAt=snapmakerBedCheckedAt(bedChecked,this._hass?.states?.[bedEntity]?.last_changed);
    const bedResultFresh=Number.isFinite(bedCheckedAt)&&now-bedCheckedAt>=-60000&&now-bedCheckedAt<=5*60000;
    const bedPrintStateChangedAt=Date.parse(this._hass?.states?.[c.print_state]?.last_changed||"");
    let bedInvalidated=Number.isFinite(bedPrintStateChangedAt)&&Number.isFinite(bedCheckedAt)&&bedPrintStateChangedAt>bedCheckedAt+1000;
    try{
      const bedLatchKey="snapmaker-u1-bed-invalidated-"+bedEntity;
      if((printing||paused)&&Number.isFinite(bedCheckedAt))localStorage.setItem(bedLatchKey,String(bedCheckedAt));
      if(Number(localStorage.getItem(bedLatchKey))===bedCheckedAt)bedInvalidated=true;
    }catch(e){}
    const bedInspectionCamera=typeof c.bed_inspection_camera==="string"&&/^camera\.[a-z0-9_]+$/.test(c.bed_inspection_camera)&&this._hass?.states?.[c.bed_inspection_camera]&&!["unknown","unavailable"].includes(this._hass.states[c.bed_inspection_camera].state)?c.bed_inspection_camera:"";
    // Standard camera never proves free: empty only counts with
    // an extra top inspection camera seeing the whole plate.
    const bedState=bedEnabled&&bedResultFresh&&!bedInvalidated&&(bedStateRaw!=="empty"||bedInspectionCamera)?bedStateRaw:"unknown";
    const bedCheckScript=c.bed_check_script||Object.keys(this._hass?.states||{}).find(id=>/^script\.[a-z0-9_]*(comprobar_bandeja|check_bed|bed_check)[a-z0-9_]*$/.test(id))||"";
    const bedChecking=bedCheckScript&&this.read(bedCheckScript)==="on";
    // Beta.6 (user request): while printing or paused the bed is
    // in use, so there is nothing to check; the check button
    // shows only when the printer is stopped/available (known
    // state, not printing, not paused, not powered off).
    const bedStopped=!offline&&!printing&&!paused&&powerState!=="off";
    // Plate status under the printer image, sure states only:
    // in use while printing/paused or on an OCUPADA result, free
    // only on a VACÍA result while stopped. NO_SEGURO, no result
    // or any doubt shows nothing at all.
    const plateSure=bedEnabled&&!offline&&powerState!=="off"&&(printing||paused||bedState==="object"||bedState==="empty");
    const plateInUse=printing||paused||bedState==="object";
    const plateHtml=plateSure?`<div class="plate-status ${plateInUse?"plate-in-use":"plate-free"}"><span class="bed-dot" aria-hidden="true"></span>${plateInUse?snapmakerText("Placa en uso",lang,"Plate in use"):snapmakerText("Placa libre",lang,"Plate free")}</div>`:"";
    // Under the camera only the check button (stopped only),
    // plus detail/timestamp when the result is a sure one. With
    // doubt there is no status text, just the button to check.
    const bedSure=bedState==="object"||bedState==="empty";
    const bedHtml=bedStopped&&bedEnabled&&bedCheckScript?`<div class="bed-detection bed-${bedState}">${bedSure?`<span class="bed-dot" aria-hidden="true"></span><b>${snapmakerText("Bandeja",lang,"Bed")}:</b> ${bedState==="object"?snapmakerText("Objeto en la bandeja",lang,"Object on the bed"):snapmakerText("Bandeja vacía",lang,"Bed empty")}`:""}<button type="button" class="bed-check-button" data-bed-check-script="${this.esc(bedCheckScript)}" data-bed-inspection-camera="${this.esc(bedInspectionCamera)}" ${bedChecking?"disabled":""}>${bedChecking?snapmakerText("Comprobando…",lang,"Checking…"):snapmakerText("Comprobar bandeja",lang,"Check bed")}</button>${bedSure&&bedDetail&&bedDetail!=="unknown"&&bedDetail!=="unavailable"?`<small>${this.esc(bedDetail)}${bedChecked&&bedChecked!=="unknown"&&bedChecked!=="unavailable"?" · "+this.esc(bedChecked):""}</small>`:""}</div>`:"";
    const visibleCameras=liveCameras.filter(cam=>cam.available);
    const cameraHtml=c.show_camera!==false&&visibleCameras.length?`<div class="camera-panel"><div class="camera-grid${visibleCameras.length>1?" multi":""}">${visibleCameras.map(cam=>`<figure class="camera-tile"><div class="native-camera-host" data-camera-entity="${this.esc(cam.entity||"")}" data-camera-name="${this.esc(cam.name)}"${cam.integration?` data-camera-integration="1" data-camera-proxy="${this.esc(cam.proxy)}"`:""}>${cameraOverlayHtml}</div>${visibleCameras.length>1?`<figcaption>${this.esc(cam.name)}</figcaption>`:""}</figure>`).join("")}</div></div>`:"";
    const guiHtml=powerState==="on"||(this.ingressTouchEnabled()&&this.touchScreenUrl())?this.touchScreenHtml(lang,powerState,powerState==="on"?guiCameraUrl:""):"";
    const historyHtml=this.historyHtml(lang,{printing,paused,offline,powerState,spoolData});
    const timelapsesHtml=this.timelapsesHtml(lang);
    const plateMapHtml=this.plateMapHtml(lang,{printing,paused,offline,powerState,active,headColors,plannedTools});
    const consoleHtml=this.consoleHtml(lang);
    const inventoryHtml=showInventory&&inventory.length?`<div class="inventory"><div class="inventory-count"><span>${inventory.length} bobinas</span></div><div class="inventory-grid">${inventory.map(item=>`<div class="inventory-item"><span class="inventory-reel" style="--filament:${item.color}"></span><div class="inventory-info"><b>${this.esc(item.name)}</b><small>${this.esc(item.vendor)}</small><strong>${Math.round(item.grams)} g</strong></div></div>`).join("")}</div></div>`:"";
    const _consoleActive=this.shadowRoot.activeElement;
    this._consoleHadFocus=Boolean(_consoleActive?.matches?.("[data-console-input]"));
    this._consoleSelection=_consoleActive?.selectionStart??null;
    const _consoleLog=this.shadowRoot.querySelector("[data-console-log]");
    this._consoleScrollTop=_consoleLog?_consoleLog.scrollTop:null;
    this._consoleNearBottom=_consoleLog?(_consoleLog.scrollHeight-_consoleLog.scrollTop-_consoleLog.clientHeight<60):true;
    this.shadowRoot.innerHTML=`<style>
      :host{display:block;color:#edf5ff;font-family:system-ui,sans-serif}
      ha-card{background:linear-gradient(145deg,#152536,#09111b);color:inherit;border:1px solid #31485c;border-radius:20px;padding:20px;overflow:hidden}
      /* Powered-off minimalist view: keep only the power control, printer image and Spoolman inventory. */
      ha-card.power-off:not(.editor-preview) .top>:not(.power-toggle){display:none!important}
      ha-card.power-off:not(.editor-preview) .top{justify-content:flex-start}
      ha-card.power-off:not(.editor-preview) .progress-top,ha-card.power-off:not(.editor-preview) .metrics,ha-card.power-off:not(.editor-preview) .job,ha-card.power-off:not(.editor-preview) .filament,ha-card.power-off:not(.editor-preview) .warnings,ha-card.power-off:not(.editor-preview) .electricity,ha-card.power-off:not(.editor-preview) .controls,ha-card.power-off:not(.editor-preview) .preview,ha-card.power-off:not(.editor-preview) .gui-screen,ha-card.power-off:not(.editor-preview) .led-control,ha-card.power-off:not(.editor-preview) .history-panel,ha-card.power-off:not(.editor-preview) .plate-map-panel,ha-card.power-off:not(.editor-preview) .timelapse-panel,ha-card.power-off:not(.editor-preview) .console-panel{display:none!important}

      .history-panel{margin-top:14px}.history-toolbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
      .history-tabs{display:flex;gap:4px}.history-tabs button,.history-toolbar>button{border:1px solid #334a5b;background:#122636;color:#d7e8f3;border-radius:999px;padding:7px 12px;cursor:pointer;font:inherit}
      .history-tabs button.active{background:#00a6d6;color:#04131d;border-color:#00a6d6;font-weight:700}
      .history-toolbar input{flex:1 1 180px;min-width:0;border:1px solid #334a5b;background:#0c1a27;color:#edf5ff;border-radius:999px;padding:8px 12px;font:inherit}
      .history-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:9px;margin-top:12px}
      .history-item{display:flex;align-items:center;gap:10px;text-align:left;border:1px solid #334a5b;background:#122636;color:#edf5ff;border-radius:12px;padding:9px;cursor:pointer;font:inherit;min-width:0}
      .history-item.selected{border-color:#00a6d6;box-shadow:0 0 0 1px #00a6d6 inset}
      .history-thumb{position:relative;width:54px;height:54px;flex:none;border-radius:9px;background:#08131e;display:grid;place-items:center;overflow:hidden;color:#91afc1}
      .history-thumb img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#fff}
      .history-item-main{display:flex;flex-direction:column;min-width:0;flex:1}.history-item-main b{font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .history-item-main small{font-size:11px;color:#9cb2c2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .history-dots{display:flex;gap:4px;flex:none}.history-dot{width:11px;height:11px;border-radius:50%;background:var(--filament);border:1px solid #ffffff55;box-shadow:0 0 0 1px #0006}
      .history-page-size{display:inline-flex;gap:6px;align-items:center;color:#9cb2c2;font-size:12px}.history-page-size select{border:1px solid #334a5b;background:#122636;color:#d7e8f3;border-radius:999px;padding:7px 9px;font:inherit}
      .history-more{grid-column:1/-1;display:flex;justify-content:center;align-items:center;gap:10px;color:#9cb2c2;font-size:12px}.history-more button{border:1px solid #334a5b;background:#122636;color:#d7e8f3;border-radius:999px;padding:8px 16px;cursor:pointer;font:inherit;font-weight:700}
      .history-detail-overlay{position:fixed;inset:0;z-index:1000;background:#000a;display:flex;justify-content:center;align-items:center;padding:16px;box-sizing:border-box}
      .history-detail-overlay[hidden]{display:none}
      .history-detail{width:min(520px,100%);max-height:min(88dvh,760px);overflow:auto;border:1px solid var(--divider-color,#334a5b);border-radius:18px;padding:18px;background:var(--card-background-color,#0c1a27);color:var(--primary-text-color,#edf5ff);box-shadow:0 24px 60px #000a;box-sizing:border-box}
      .history-missing{border:1px solid var(--warning-color,#ffb35c);color:var(--warning-color,#ffc88a);border-radius:999px;padding:1px 7px;font-size:11px;font-weight:700}
      .timelapse-panel{margin-top:14px}.timelapse-thumb{width:84px}.timelapse-thumb img{object-fit:cover}
      .timelapse-play{position:relative;z-index:1;width:26px;height:26px;border-radius:50%;background:#000a;color:#fff;display:grid;place-items:center;font-size:11px;padding-left:2px;box-sizing:border-box}
      .timelapse-detail{width:min(860px,100%)}.timelapse-video{display:block;width:100%;aspect-ratio:16/9;background:#000;border-radius:12px;margin-top:12px}
      .timelapse-buffering{display:flex;align-items:center;gap:8px;margin:10px 0 0}.timelapse-buffering[hidden]{display:none}.timelapse-spinner{width:12px;height:12px;flex:none;border-radius:50%;border:2px solid #9cb2c255;border-top-color:#38bdf8;animation:timelapse-spin .8s linear infinite}@keyframes timelapse-spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.timelapse-spinner{animation:none}}.timelapse-download{margin-top:12px;display:inline-flex;gap:7px;align-items:center;border:1px solid #334a5b;background:#122636;color:#d7e8f3;border-radius:999px;padding:8px 16px;cursor:pointer;font:inherit;font-weight:700}
      .timelapse-download:disabled{opacity:.55;cursor:default}
      .timelapse-toolbar{align-items:center;gap:12px;flex-wrap:wrap}.timelapse-default{display:inline-flex;align-items:center;gap:9px;font-weight:700;cursor:pointer}.timelapse-default input{position:absolute;opacity:0;width:1px;height:1px}.timelapse-default-track{width:44px;height:24px;border-radius:999px;background:var(--disabled-color,#667);position:relative;transition:background .18s;flex:none}.timelapse-default-track::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .18s}.timelapse-default input:checked+.timelapse-default-track{background:var(--primary-color,#03a9f4)}.timelapse-default input:checked+.timelapse-default-track::after{transform:translateX(20px)}.timelapse-default input:focus-visible+.timelapse-default-track{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}.timelapse-default input:disabled+.timelapse-default-track{opacity:.5}.timelapse-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}.timelapse-actions .timelapse-download{margin-top:0}@media(max-width:560px){.timelapse-actions{flex-direction:column}.timelapse-actions button{width:100%;justify-content:center}}
      @media(max-width:650px){.history-detail-overlay{padding:10px}.history-detail{width:100%;max-width:100%;max-height:88dvh;border-radius:16px;padding:16px}.history-actions{flex-direction:column;align-items:stretch}.history-reprint,.history-delete{width:100%;justify-content:center;box-sizing:border-box;white-space:normal;text-align:center}}
      .history-detail-head{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}.history-detail-head div{display:flex;flex-direction:column;min-width:0}
      .history-detail-head b{color:var(--primary-text-color,#edf5ff);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.history-detail-head small{color:var(--secondary-text-color,#9cb2c2)}
      .history-detail-head button{border:0;background:transparent;color:var(--primary-text-color,#d7e8f3);cursor:pointer;font-size:16px}
      .history-filaments{display:grid;gap:7px;margin-top:10px}.history-filament{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:12px;color:var(--primary-text-color,#edf5ff)}
      .history-filament.warn{color:var(--warning-color,#ffc88a)}.history-warn{color:var(--warning-color,#ffc88a);font-size:12px}.history-detail .history-note{color:var(--secondary-text-color,#9cb2c2);font-size:12px}.history-note{color:#9cb2c2;font-size:12px}
      .history-reprint{display:inline-flex;gap:8px;align-items:center;border:0;border-radius:999px;padding:9px 14px;background:#00a6d6;color:#04131d;font:inherit;font-weight:700;cursor:pointer}
      .history-reprint:disabled{opacity:.45;cursor:not-allowed}
      .history-actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
      .history-delete{display:inline-flex;gap:8px;align-items:center;border:1px solid var(--error-color,#e05252);border-radius:999px;padding:8px 13px;background:transparent;color:var(--error-color,#ff8a8a);font:inherit;font-weight:700;cursor:pointer}
      .history-delete:disabled{opacity:.45;cursor:not-allowed}
      @media(max-width:550px){.history-list{grid-template-columns:1fr}.history-toolbar input{flex-basis:100%;order:3}}

      .console-panel{margin-top:14px}.console-log{height:260px;overflow:auto;border:1px solid #334a5b;border-radius:12px;background:#07131e;padding:10px;font-size:12px}
      .console-line{display:flex;gap:9px;padding:2px 0;align-items:flex-start}.console-line span{color:#7f9db2;flex:none;font-variant-numeric:tabular-nums}
      .console-line code{white-space:pre-wrap;overflow-wrap:anywhere;color:#d7e8f3;font-family:ui-monospace,monospace}
      .console-line.command code{color:#65c9ff;font-weight:700}.console-line.error code{color:#ffb4a2}
      .console-form{display:flex;gap:7px;margin-top:8px;flex-wrap:wrap}
      .console-form input{flex:1 1 220px;min-width:0;border:1px solid #334a5b;background:#0c1a27;color:#edf5ff;border-radius:999px;padding:9px 13px;font:inherit;font-family:ui-monospace,monospace}
      .console-form button{border:1px solid #334a5b;background:#122636;color:#d7e8f3;border-radius:999px;padding:9px 15px;cursor:pointer;font:inherit;font-weight:700}
      .console-form button:disabled,.console-form input:disabled{opacity:.5;cursor:not-allowed}
      .plate-map-panel{margin-top:14px}.plate-map-head{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;color:#9cb2c2;font-size:12px;margin-bottom:8px}.plate-map-head b{color:#edf5ff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .plate-map-svg{display:block;width:100%;max-height:430px;background:radial-gradient(120% 120% at 50% 42%,#0d1b29 0%,#08131e 62%,#060f18 100%);border:1px solid #ffffff14;border-radius:12px}
      .plate-map-bed{fill:#0a1724;stroke:#33475c;stroke-width:1;vector-effect:non-scaling-stroke}
      .plate-map-grid line{stroke:#ffffff0d;stroke-width:.6;vector-effect:non-scaling-stroke}
      .plate-object{fill:#65c9ff14;stroke:#65c9ff99;stroke-width:1.1;vector-effect:non-scaling-stroke;cursor:pointer}
      .plate-object:focus{outline:none;stroke:#fff;stroke-width:1.8}
      .plate-object.selected{stroke:#fff;stroke-width:1.8}
      g.plate-object.selected rect{stroke:#fff;stroke-width:1.8}
      .plate-cancel-object{display:inline-flex;gap:8px;align-items:center;border:0;border-radius:999px;padding:9px 14px;background:#e5484d;color:#fff;font:inherit;font-weight:700;cursor:pointer;margin-top:10px}
      .plate-cancel-object:disabled{opacity:.45;cursor:not-allowed}
      .plate-object.current{fill:none;stroke-width:1.25}
      .plate-object.has-layer-path{fill:none}
      .plate-object.current.has-layer-path{fill:none}
      .plate-object.excluded{fill:none;stroke:#9aa7b1;stroke-dasharray:5 4}
      g.plate-object rect{fill:#65c9ff14;stroke:#65c9ff99;stroke-width:1.1;vector-effect:non-scaling-stroke}
      g.plate-object.current rect{fill:none;stroke-width:1.25}
      g.plate-object.excluded rect{fill:none;stroke:#9aa7b1;stroke-dasharray:5 4}
      g.plate-object circle{fill:#edf5ff}
      .plate-nozzle circle{fill:#08131ecc;stroke:#fff;stroke-width:1.3;vector-effect:non-scaling-stroke}.plate-nozzle line{stroke:#ffffffcc;stroke-width:1;vector-effect:non-scaling-stroke}
      .plate-nozzle .plate-nozzle-halo{fill:#65c9ff26;stroke:#65c9ff66;stroke-width:1}
      .plate-map-legend{display:flex;gap:12px;flex-wrap:wrap;color:#9cb2c2;font-size:11px;margin-top:8px}
      .plate-layer-head{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px}
      .plate-layer-title{display:inline-flex;align-items:center;gap:6px;font-weight:700;color:#edf5ff}
      .plate-layer-title ha-icon{--mdc-icon-size:18px;color:#65c9ff}
      .plate-layer-head [data-plate-layer-facts]{color:#9cb2c2;font-size:12px}
      .plate-spool-chips{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:8px}
      .plate-spool-chip{display:flex;flex-direction:column;align-items:center;gap:5px;padding:7px 4px;border:1px solid #334a5b;border-radius:10px;background:#122636;color:#9cb2c2;font-size:12px}
      .plate-spool-chip i{display:block;width:70%;height:5px;border-radius:999px;border:1px solid #ffffff33}
      .plate-spool-chip.active{border:1.5px dashed #65c9ff;color:#edf5ff}
      .plate-gantry rect{fill:#ffffff14}
      .plate-gantry,.plate-nozzle{transition:transform .65s linear}
      @media(prefers-reduced-motion:reduce){.plate-gantry,.plate-nozzle{transition:none}}
      .plate-nozzle-dot{fill:#65c9ff;stroke:none}
      .plate-layer-halo{fill:none;stroke:#ffffff;stroke-width:2.7;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round;opacity:.38}.plate-layer-halo.pending{opacity:.16}.plate-layer-path{fill:none;stroke-width:1.55;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round;opacity:.96}
      .plate-layer-path.pending{stroke-width:1.15;opacity:.30}
      .plate-layer-path.support{stroke-dasharray:3.2 2.1;opacity:.85}
      .plate-layer-path.support.pending{opacity:.30}
      .plate-layer-path.prime{stroke-dasharray:1.6 1.6;opacity:.55}
      .plate-layer-path.excluded-path{opacity:.08}
      .plate-layer-controls{display:flex;margin-top:10px;color:var(--u1-muted,#9cb2c2);font-size:11px}
      .plate-view-buttons{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-start}
      .plate-view-buttons button{border:1px solid var(--u1-line,#334a5b);background:var(--u1-tile,#122636);color:var(--u1-text,#edf5ff);border-radius:999px;padding:7px 10px;font:600 11px system-ui;cursor:pointer;min-height:32px}
      .plate-view-buttons button.active{border-color:var(--u1-accent,#65c9ff);background:color-mix(in srgb,var(--u1-accent,#65c9ff) 22%,var(--u1-tile,#122636))}
      .plate-view-buttons button:focus-visible{outline:2px solid var(--u1-accent,#65c9ff);outline-offset:2px}
      .plate-layer-printed{fill:none;stroke-width:1.55;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round;opacity:.95}
      .plate-layer-pending{fill:none;stroke:#8fb3cc;stroke-width:1.05;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round;opacity:.38}
      .plate-layer-support-printed{fill:none;stroke:#f0a13c;stroke-width:1.15;stroke-dasharray:3.2 2.1;vector-effect:non-scaling-stroke;stroke-linecap:round;opacity:.92}
      .plate-layer-support-pending{fill:none;stroke:#f0a13c;stroke-width:1;stroke-dasharray:3.2 2.1;vector-effect:non-scaling-stroke;stroke-linecap:round;opacity:.34}
      .plate-key.supports{border-top:2px dashed #f0a13c;background:none}
      .plate-key.filament,.plate-key.printed{border-color:#ffffff44}
      .plate-key.pending{border-top-color:#8fb3cc99;background:none}
      .plate-map-legend span{display:inline-flex;align-items:center;gap:5px}.plate-map-front{margin-left:auto}
      .plate-key{width:16px;height:0;border-radius:999px;border-top:2px solid #65c9ff;display:inline-block;border:1px solid #65c9ff;background:#00a6d655}
      .plate-key.excluded{border-top:2px dashed #9aa7b1;background:none}
      .plate-key.nozzle{border-radius:50%;border-color:#fff;background:transparent}
      .inventory{margin-top:16px;border:1px solid #334a5b;border-radius:12px;padding:10px 12px;background:#0c1a27}.inventory-count{display:flex;justify-content:flex-end;margin-bottom:6px}.inventory-count span{color:#91afc1;font-size:11px}.inventory-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:9px;margin-top:12px}.inventory-item{display:flex;align-items:center;gap:10px;padding:9px;background:#172a3a;border-radius:10px;min-width:0}.inventory-reel{width:34px;height:34px;flex:none;border-radius:50%;background:radial-gradient(circle at center,#152535 0 20%,#7c8790 22% 29%,var(--filament) 31% 70%,#647584 72% 78%,#1b2b38 80%);box-shadow:0 2px 8px #0007}.inventory-info{display:flex;flex-direction:column;min-width:0;gap:2px}.inventory-info b{font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.inventory-info small{font-size:10px;color:#9cb2c2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.inventory-info strong{font-size:11px;color:#d7e8f3}
      .electricity{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;font-size:11px}.electricity-usage,.electricity-costs{display:flex;flex-wrap:wrap;gap:8px;width:100%}.electricity-costs span{flex:1 1 80px;min-width:0}@media(max-width:550px){.electricity-costs{flex-wrap:nowrap;gap:5px}.electricity-costs span{font-size:10px;padding:7px 5px;white-space:nowrap;text-align:center}}.electricity span{background:#162c3e;border:1px solid #33495c;border-radius:8px;padding:8px}.chart-toggle-row{margin-top:9px}.chart-visibility-toggle{padding:7px 11px;background:var(--u1-tile,#172a3a);border:1px solid var(--u1-line,#33495c);color:var(--u1-text,#edf5ff);border-radius:8px;font:inherit;font-size:11px;cursor:pointer}.chart-visibility-toggle:focus-visible{outline:2px solid var(--u1-accent,#65c9ff);outline-offset:2px}.filament-check{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;font-size:11px}.filament-check span{padding:6px 8px;border-radius:7px;background:#193b30}.filament-check .low{background:#603223;color:#ffe3bf}.compact{padding:11px!important}.compact .top{margin-bottom:2px}.compact .title{font-size:14px;letter-spacing:.055em}.compact .status{font-size:11px}.compact .metrics{grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin-top:3px}.compact .metric{padding:5px 4px;border-radius:7px}.compact .metric label{font-size:9px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.compact .metric b{font-size:11px;white-space:nowrap}.compact .electricity{gap:4px;margin-top:5px;font-size:10px}.compact .electricity span{padding:5px}.compact .printer-controls{gap:4px;margin-top:6px}.compact .printer-action{padding:6px 2px;font-size:10px;gap:2px;border-radius:7px}.compact .printer-action span{font-size:16px}.compact .preview-panel,.compact .camera-panel,.compact .inventory{margin-top:5px;padding:7px;border-radius:8px}.compact .filament-check{margin-top:4px;gap:4px}.compact .bar{margin-top:7px}.compact .foot{font-size:10px}.compact .inventory[open]{padding:8px}@media(max-width:350px){.compact .metrics{grid-template-columns:repeat(2,minmax(0,1fr))}}
      .preview-panel{margin-top:10px;border:1px solid #344b5e;border-radius:10px;padding:10px;background:#102131}.preview-panel summary{cursor:pointer;font-size:12px;font-weight:650}.preview-body{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 4px;color:#b5c7d8;font-size:12px}.preview-body img{width:100%;max-height:260px;object-fit:contain;border-radius:8px;background:#06121b}.preview-body strong{max-width:100%;overflow-wrap:anywhere}.preview-body small{color:#a7bece}.printer-warnings{margin-top:10px;padding:10px;border:1px solid #d48b50;border-radius:10px;background:#4b2b20;color:#ffe1c1;font-size:12px}.job-summary{display:flex;align-items:center;gap:10px;margin-top:10px;padding:9px;border:1px solid #304658;border-radius:10px;background:#132536;min-width:0}.job-summary img{width:70px;height:70px;object-fit:contain;border-radius:7px;background:#081522}.job-summary>div{display:flex;flex-direction:column;gap:4px;min-width:0}.job-summary small,.job-summary span{font-size:11px;color:#a7bece}.job-summary strong{font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}.camera-panel{margin-top:10px;border:1px solid #344b5e;border-radius:10px;padding:10px;background:#102131}.camera-panel summary{cursor:pointer;font-size:12px;font-weight:650}.energy-charts{margin:10px 0;padding:12px;border:1px solid var(--divider-color,#344b5e);border-radius:12px;background:var(--secondary-background-color,#1d2935);color:var(--primary-text-color,#edf5ff)}.energy-charts summary{cursor:pointer;font-weight:650;color:var(--primary-text-color,#edf5ff)}.chart-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px;margin-top:12px}.chart-grid>div{min-width:0}.chart-grid small{display:block;color:var(--primary-text-color,#b5cbd9)}.chart-with-axis{display:flex;align-items:stretch;gap:4px;margin-top:4px}.chart-y-axis{display:flex;flex-direction:column;justify-content:space-between;flex:0 0 auto;font-size:9px;line-height:1.1;color:var(--secondary-text-color,#93a8b8);text-align:right;min-width:24px}.chart-grid svg{width:100%;min-width:0;flex:1;height:75px;display:block;background:var(--card-background-color,#071723);border-radius:6px}.chart-note{color:var(--secondary-text-color,#93a8b8);display:block;margin-top:8px}
      .camera-image{width:100%;height:auto;max-height:300px;object-fit:contain;margin-top:10px;border-radius:8px;background:#06121b;cursor:zoom-in}
      .screen-source-switch{display:flex;gap:6px;margin-bottom:10px}.screen-source-switch button{flex:1;padding:7px 10px;border:1px solid #47637a;border-radius:8px;background:transparent;color:inherit;font:inherit;font-size:12px;cursor:pointer}.screen-source-switch button.active{background:var(--u1-accent,#65c9ff);color:#06121b;font-weight:700}.touch-screen{margin-top:10px;border:1px solid #344b5e;border-radius:10px;padding:10px;background:#102131}.control-toolbar{display:flex;align-items:center;gap:10px;margin-bottom:8px}.control-toolbar button{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border:1px solid #47637a;border-radius:999px;background:transparent;color:inherit;font:inherit;font-size:12px;cursor:pointer}.control-toolbar button.active{background:#ffb020;color:#1a1200;border-color:#ffb020;font-weight:700}.control-toolbar [data-control-status]{font-size:12px;color:#a7bece}.control-note{margin:0 0 8px;color:#a7bece;font-size:12px}.control-stage{position:relative;border-radius:8px;background:#1a1a1a;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}.control-stage.armed{outline:3px solid #ffb020;outline-offset:-3px}.control-stage img[hidden],.control-error[hidden]{display:none!important}.control-stage img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:contain;pointer-events:none}.control-error{margin-top:8px;color:#ffd7a8;font-size:12px}.control-error button{padding:7px 12px;border:1px solid #47637a;border-radius:8px;background:transparent;color:inherit;font:inherit;cursor:pointer}.touch-screen-off p{margin:0;color:#a7bece;font-size:12px}.camera-zoom[hidden]{display:none!important}.job-thumbnail-zoom{cursor:zoom-in}.job-thumbnail-zoom:focus-visible,.camera-enlarge-trigger:focus-visible{outline:3px solid var(--u1-accent,#65c9ff);outline-offset:2px}
      .native-camera-host{position:relative;min-height:70px}
      .native-camera-host .camera-enlarge-trigger{position:absolute;inset:0;width:100%;height:100%;z-index:3;border:0;background:transparent;cursor:zoom-in}
      .camera-overlay{position:absolute;top:8px;left:8px;z-index:4;pointer-events:none;display:flex;flex-direction:column;gap:1px;max-width:min(72%,260px);padding:6px 10px;border-radius:999px;background:rgba(5,12,20,.68);color:#fff;backdrop-filter:blur(3px);line-height:1.25}.camera-overlay strong{font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.camera-overlay span{font-size:11px;opacity:.92;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}@media(max-width:420px){.camera-overlay{top:6px;left:6px;padding:5px 8px}.camera-overlay strong{font-size:11px}.camera-overlay span{font-size:10px}}.camera-bottom-overlay{position:absolute;left:8px;right:8px;bottom:8px;z-index:4;pointer-events:none;display:flex;align-items:center;gap:8px;padding:5px 9px;border-radius:10px;background:rgba(5,12,20,.68);color:#fff;backdrop-filter:blur(3px);line-height:1.25;box-sizing:border-box}.camera-bottom-overlay strong{font-size:20px;font-weight:800;white-space:nowrap;flex:none}.camera-bottom-parts{display:flex;flex-wrap:wrap;gap:1px 8px;min-width:0}.camera-bottom-part{font-size:11px;opacity:.95;white-space:nowrap}@media(max-width:520px){.camera-bottom-temp{display:none}}@media(max-width:420px){.camera-bottom-overlay{left:6px;right:6px;bottom:6px;padding:4px 7px;gap:6px}.camera-bottom-overlay strong{font-size:17px}.camera-bottom-part{font-size:10px}}.camera-zoom-viewport{position:relative;overflow:hidden;touch-action:none;cursor:grab;border-radius:8px}.camera-zoom-viewport:active{cursor:grabbing}.camera-zoom-stage{transform-origin:center center;will-change:transform}.camera-zoom-hint{position:absolute;left:8px;bottom:8px;z-index:5;pointer-events:none;padding:4px 8px;border-radius:999px;background:rgba(5,12,20,.68);color:#fff;font-size:11px}.camera-grid{display:grid;gap:8px}.camera-grid.multi{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}.camera-tile{margin:0;min-width:0}.camera-tile figcaption{text-align:center;font-size:11px;color:var(--u1-muted,#8aa);padding:4px 2px 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.camera-unavailable-box[hidden]{display:none!important}.control-gui-fallback{display:block;width:100%;height:auto;max-height:400px;object-fit:contain;border-radius:8px}.control-gui-fallback[hidden],.control-stage[hidden]{display:none!important}.camera-unavailable-box{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:90px;border:1px dashed var(--u1-line,#33495c);border-radius:8px;color:var(--u1-muted,#8aa);font-size:12px;text-align:center;padding:8px}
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
      ha-card .u1-block .job-summary,ha-card .u1-block .inventory,ha-card .u1-block .energy-charts,ha-card .u1-block .camera-panel{margin-top:0}
      ha-card.power-off:not(.editor-preview) .u1-block:not([data-block="header"]):not([data-block="photo"]):not([data-block="inventory"]){display:none!important}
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
      .top{display:flex;align-items:center;justify-content:space-between;gap:12px}.title-wrap{min-width:0}.title{font-size:18px;font-weight:750;letter-spacing:.08em}.firmware-version{font-size:11px;color:var(--u1-muted,#8aa0b4);letter-spacing:.02em;margin-top:1px;white-space:nowrap}.status{font-size:12px;color:#a5b9c8}
      .metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-top:10px}.metric{background:#142536;border:1px solid #304658;border-radius:10px;padding:6px 9px;min-height:0}.metric label{display:block;color:#9fb4c4;font-size:11px}.metric b{display:block;font-size:14px;margin-top:2px}
      .hot-active{border-color:#73b9e5;background:#1b3245}.spool-options{display:flex;flex-wrap:wrap;align-items:center;gap:8px;width:100%;margin-top:10px;box-sizing:border-box;padding:8px 10px;border:1px solid var(--u1-line,#47637a);border-radius:12px;background:var(--u1-tile,#1a3449)}.spool-options-title{font-size:12px;font-weight:650;color:var(--u1-text,#e9f6ff)}.spool-options-buttons{display:inline-flex;flex-wrap:wrap;gap:6px;margin-left:auto}.spool-option-button{padding:7px 12px;border:1px solid var(--u1-line,#47637a);border-radius:10px;background:var(--u1-surface,#122636);color:var(--u1-text,#e9f6ff);font:600 12px system-ui;cursor:pointer}.spool-option-button:not(:disabled):hover{border-color:var(--u1-accent,#58c7f4)}.spool-option-button:disabled{opacity:.45;cursor:not-allowed}.spool-state-dot{display:inline-block;width:9px;height:9px;flex:none;border-radius:50%;box-sizing:border-box}.spool-state-dot.state-pending-remove{background:#f5821f;border:1px solid #b85c0d}.spool-state-dot.state-none{visibility:hidden;border:1px solid transparent;background:transparent}.plate-status{display:flex;align-items:center;justify-content:center;text-align:center;width:100%;box-sizing:border-box;gap:7px;margin-top:8px;font-size:12px;font-weight:650;color:var(--u1-text,#e9f6ff)}.plate-status .bed-dot{width:10px;height:10px;border-radius:50%;flex:none}.plate-in-use .bed-dot{background:#e0a23c}.plate-free .bed-dot{background:#37c976}.bed-detection{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin-top:10px;padding:9px 11px;border:1px solid var(--u1-line);border-radius:10px;background:var(--u1-tile);font-size:12px}.bed-detection small{flex-basis:100%;color:var(--u1-muted)}.bed-dot{width:10px;height:10px;border-radius:50%;background:#9aa7b1;flex:none}.bed-object .bed-dot{background:#e0a23c}.bed-empty .bed-dot{background:#37c976}.bed-check-button{margin-left:auto;padding:6px 12px;border:1px solid var(--u1-line,#47637a);border-radius:9px;background:var(--u1-surface,#122636);color:var(--u1-text,#e9f6ff);font:600 12px system-ui;cursor:pointer}.bed-check-button:disabled{opacity:.5;cursor:wait}.printer-controls{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin-top:10px}.printer-action{border:1px solid #47637a;border-radius:10px;background:#1a3449;color:#e9f6ff;padding:10px 3px;font:600 11px system-ui;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px}.printer-action span{font-size:19px;line-height:0}.printer-action svg{width:19px;height:19px;fill:currentColor;display:block}.printer-action.cancel{border-color:#a37d51}.printer-action.emergency{background:#69262b;border-color:#d66a6a;color:white}.printer-action:disabled{opacity:.35;cursor:not-allowed}.speed-controls{grid-column:1/-1;display:flex;align-items:center;gap:8px;flex-wrap:wrap}.speed-label{font-size:11px;font-weight:650;color:var(--u1-muted,#666)}.speed-buttons{display:flex;gap:6px;flex:1}.speed-action{flex:1;border:1px solid var(--u1-line,#47637a);border-radius:10px;background:var(--u1-tile,#1a3449);color:var(--u1-text,#e9f6ff);padding:8px 4px;font:600 11px system-ui;cursor:pointer}.speed-action.active{border-color:var(--u1-accent,#03a9d8);background:color-mix(in srgb,var(--u1-accent,#03a9d8) 22%,var(--u1-surface,#fff));cursor:default;opacity:1}.speed-action.confirming{border-color:#d48b50;background:color-mix(in srgb,#d48b50 24%,var(--u1-surface,#fff))}.speed-action:focus-visible{outline:2px solid var(--u1-accent,#03a9d8);outline-offset:2px}.bar{height:7px;border-radius:8px;background:#304456;margin-top:18px;overflow:hidden}.bar>div{height:100%;background:#49b8fa;transition:width .4s}.foot{margin-top:8px;color:#b8c9d7;font-size:12px;display:flex;justify-content:space-between}
      
      @media(max-width:480px){ha-card{padding:12px}}
    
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
      .power-toggle{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;flex:none;border:1px solid var(--u1-line);border-radius:9px;background:var(--u1-tile);color:var(--u1-muted);cursor:pointer;padding:3px;transition:background .2s,color .2s,border-color .2s}.power-toggle:hover{background:var(--u1-surface)}.power-toggle.on{color:#37c976;border-color:color-mix(in srgb,#37c976 35%,var(--u1-line));background:color-mix(in srgb,#37c976 9%,var(--u1-tile))}.power-toggle:disabled{opacity:.45;cursor:not-allowed}.power-toggle svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.update-notice{font-size:11px;font-weight:700;color:#ffe2a0;background:#6b451d;border:1px solid #a87834;border-radius:8px;padding:4px 8px;white-space:nowrap}
.led-control{display:flex;flex-direction:column;gap:8px;margin:4px auto 12px;padding:10px 12px;max-width:420px;border:1px solid var(--u1-line);border-radius:12px;background:var(--u1-tile);font-size:12px}.led-control.on{border-color:#b28b3d}.led-control .led-header{display:flex;align-items:center;gap:9px}.led-control .led-toggle{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border:0;border-radius:50%;background:transparent;color:var(--u1-muted);font-size:21px;cursor:pointer}.led-control .led-toggle{filter:grayscale(1) brightness(.65);opacity:.55}.led-control.on .led-toggle{filter:none;opacity:1;color:#eab748;background:color-mix(in srgb,#eab748 13%,transparent)}.led-control .led-toggle:disabled,.led-control input:disabled{opacity:.35;cursor:not-allowed}.led-control input[type=range]{width:100%;accent-color:#d7a73a;cursor:pointer}

      /* Dynamic realistic printer photo with recoloured spool overlays. */
      /* Responsive stage (beta.11, gutter widened in beta.14): the
         photo plus its side numbers and labels scale as one unit.
         48px of label gutter is reserved on each side inside the
         card width, so the outer material/weight column, the number
         and the spool all fit without clipping on mobile. */
      /* Classic diagram style (beta.21, recovered from archive branch) */
      .empty-slot{width:43px;height:78px;border:1px dashed #516778;border-radius:9px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#8ba3b6;font-size:13px}.empty-slot small{font-size:10px}ha-card .u1-block .scene-layout{margin-top:0}.scene{margin:12px auto 8px;width:min(360px,100%);height:auto;position:relative;transition:filter .5s,opacity .5s}.machine{display:block;width:100%;height:auto;filter:drop-shadow(0 8px 16px #0007)}.print-carriage{transform-origin:center;will-change:transform}.print-carriage.moving{animation:carriage-sweep 3.2s ease-in-out infinite}.filament-track{stroke-dasharray:7 8;animation:filament-move 1.1s linear infinite;opacity:.9;filter:drop-shadow(0 0 3px #d1e8ff)}.filament-guide-planned{filter:drop-shadow(0 0 3px color-mix(in srgb,var(--filament) 38%,#fff))}.head-planned:not(.head-printing){filter:drop-shadow(0 0 3px color-mix(in srgb,var(--head-color) 30%,#fff)) drop-shadow(0 0 1px #000c)}.head-printing{filter:drop-shadow(0 0 6px color-mix(in srgb,var(--head-color) 30%,#fff)) drop-shadow(0 0 1px #000c)}.scene.offline{opacity:.55}.scene-layout.offline .tool{opacity:.55}.scene-layout.offline .filament-overlay{opacity:.5}.printer{height:100%;border:9px solid #506779;border-radius:13px 13px 5px 5px;background:linear-gradient(140deg,#23394c,#0b1722);box-shadow:inset 0 0 0 4px #101b28,0 8px 24px #0008;position:relative}.scene-layout{position:relative;display:grid;grid-template-columns:minmax(68px,1fr) minmax(0,4.1fr) minmax(68px,1fr);gap:5px;align-items:center;margin-top:14px;isolation:isolate}.scene-layout .tools-side:first-child{margin-right:0;z-index:2}.scene-layout .tools-side:last-child{margin-left:0;z-index:2}.filament-overlay{position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none;overflow:visible}.scene-layout .scene{z-index:1;transform:scale(1.02);filter:drop-shadow(0 9px 10px #0008)}.tools-side{display:flex;flex-direction:column;gap:12px;min-width:0}.scene-layout .scene{width:100%;margin:0}.tool{border:0;border-radius:9px;padding:5px 1px;background:transparent;display:flex;align-items:center;flex-direction:column;gap:5px;min-width:0}.tool.planned:not(.selected) .spool-side{filter:drop-shadow(0 0 6px color-mix(in srgb,var(--filament) 30%,#fff)) drop-shadow(0 0 1px #000c)}.tool-planned{font-style:normal;font-size:9px;color:#a8cde4;white-space:nowrap}.tool.selected{background:transparent;box-shadow:none}.spool-side{position:relative;width:43px;height:78px;transform:perspective(160px) rotateY(-17deg);filter:drop-shadow(0 3px 5px #0008)}.tools-side:last-child .spool-side{transform:perspective(160px) rotateY(17deg)}.spool-winding{position:absolute;left:5px;right:5px;top:7px;bottom:7px;border-radius:8px;background:repeating-linear-gradient(0deg,color-mix(in srgb,var(--filament) 72%,#111) 0px,var(--filament) 3px,color-mix(in srgb,var(--filament) 60%,#000) 5px);box-shadow:inset 3px 0 5px #0007,inset -3px 0 4px #fff3}.spool-rim{position:absolute;z-index:2;left:0;top:1px;bottom:1px;width:6px;border-radius:45%;background:linear-gradient(90deg,#aeb7bc,#414b54);border:1px solid #8b979f}.spool-side:after{content:"";position:absolute;inset:12px 8px;border:1px solid #ffffff24;border-radius:4px;pointer-events:none}.spool-rim.rear{left:auto;right:0;background:linear-gradient(90deg,#48515a,#a4b0b8)}.feeding .spool-winding{animation:filament-flow 1.8s linear infinite}.feeding .spool-side{filter:drop-shadow(0 0 9px color-mix(in srgb,var(--filament) 30%,#fff)) drop-shadow(0 0 1px #000c)}.tool small{font-size:10px;color:#a7b8c8;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tool span{font-size:11px}.tool.selected{background:transparent;border:0;box-shadow:none;padding:5px 1px}.tool-active-label{display:block;color:var(--u1-accent-strong);font-size:10px;font-weight:800;line-height:1.2;text-align:center;white-space:nowrap}.tool.selected .spool-side{filter:drop-shadow(0 0 5px var(--u1-accent))}.tool-name{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:12px;font-weight:800;color:var(--u1-muted,#8aa);line-height:1}.empty-slot .spool-state-dot{margin:2px 0}
      @keyframes carriage-sweep{0%,100%{transform:translateX(0)}25%{transform:translateX(73px)}50%{transform:translateX(0)}75%{transform:translateX(-73px)}}@keyframes filament-move{to{stroke-dashoffset:-30}}@keyframes filament-flow{50%{filter:brightness(1.35);background-position:0 8px}}
      .compact .scene-layout{grid-template-columns:minmax(44px,1fr) minmax(0,2.8fr) minmax(44px,1fr);gap:2px;max-width:320px;margin:0 auto}.compact .scene{max-width:205px;margin:1px auto 0}.compact .tool{transform:scale(.82);transform-origin:center center}.compact .tools-side{gap:2px}.compact .filament-overlay{opacity:.8}.compact .scene{max-width:180px}.compact .tool{transform:scale(.74)}
      @media(max-width:480px){.scene-layout{grid-template-columns:minmax(57px,1fr) minmax(0,3.8fr) minmax(57px,1fr);gap:3px}.spool-side{width:28px;height:56px}.spool-winding{top:5px;bottom:5px}.tool{padding:6px 2px}.tool small{font-size:9px}.tool span{font-size:9px}}
      @media(prefers-reduced-motion:reduce){.feeding,.feeding .spool-winding,.filament-track,.print-carriage.moving{animation:none}}
      .u1-photo-wrap{position:relative;display:flex;flex-direction:column;align-items:center;width:100%;max-width:100%;box-sizing:border-box;overflow:hidden}
      /* v0.3.3-beta.12: chamber light inside the printer, much
         simpler (user): no halo behind the image. One warm beam
         falls from the top of the chamber window onto the piece
         and plate, 4 degrees from the real light brightness.
         Under carriage/spools/piece/temperature chip (later DOM
         siblings), pointer-events none, so nothing is covered or
         blocked; the classic diagram draws the same beam as an
         SVG polygon inside its glass. */
      .photo-chamber-light{position:absolute;left:30%;top:45%;width:40%;height:42%;clip-path:polygon(16% 0,84% 0,100% 100%,0 100%);background:radial-gradient(ellipse 62% 18% at 50% 96%,rgba(255,214,150,.75),transparent 70%),linear-gradient(180deg,rgba(255,226,168,.9),rgba(255,205,130,.42) 55%,rgba(255,190,110,.14));opacity:0;pointer-events:none;transition:opacity .6s ease}
      .u1-photo-wrap.light-halo-1 .photo-chamber-light{opacity:.16}
      .u1-photo-wrap.light-halo-2 .photo-chamber-light{opacity:.3}
      .u1-photo-wrap.light-halo-3 .photo-chamber-light{opacity:.46}
      .u1-photo-wrap.light-halo-4 .photo-chamber-light{opacity:.64}
      @media(prefers-reduced-motion:reduce){.photo-chamber-light{transition:none}}
      .u1-photo{position:relative;width:min(430px,calc(100% - 96px));aspect-ratio:1600/1320;border-radius:14px;overflow:hidden;background:#101216;box-shadow:0 8px 22px #0006}
      .u1-photo.photo-dark{background:#101216}
      .u1-photo img{display:block;width:100%;height:100%;object-fit:cover;user-select:none}
      .u1-photo.photo-offline img{filter:grayscale(.55) brightness(.72)}
      /* Fitted photo spool + its number/material label is a real
         tap target (beta.4): beta.3 hung the tap handler on this
         element while it had pointer-events:none, so taps fell
         through and the load/unload options never opened. The
         transparent ::before widens the hit area over the label
         column for mobile fingers; an empty slot stays inert. */
      .photo-spool{position:absolute}
      .photo-spool.photo-empty{pointer-events:none}
      .photo-spool:not(.photo-empty){pointer-events:auto;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
      .photo-spool:not(.photo-empty)::before{content:"";position:absolute;top:-8px;bottom:-8px;z-index:1}
      .photo-left:not(.photo-empty)::before{left:-84px;right:-10px}
      .photo-right:not(.photo-empty)::before{left:-10px;right:-84px}
      .photo-spool:not(.photo-empty):focus-visible{outline:3px solid var(--u1-accent,#65c9ff);outline-offset:3px;border-radius:8px}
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
      /* v0.3.3-beta.14: movement means printing now. Only the
         active spool's tube carries travelling light dots (base
         tube near the real colour, a black tube stays dark, no
         weird grey halo). A planned job spool's tube keeps a
         discreet fixed glow with no movement, and loaded spools
         outside the job get no tube mark. */
      .photo-tube-planned{stroke:color-mix(in srgb,var(--filament) 78%,#fff);stroke-width:4;opacity:.5;filter:drop-shadow(0 0 2px color-mix(in srgb,var(--filament) 38%,#fff))}
      .photo-tube-active{stroke:color-mix(in srgb,var(--filament) 72%,#fff);stroke-width:5;opacity:.85;filter:drop-shadow(0 0 3px color-mix(in srgb,var(--filament) 35%,#fff))}
      .photo-tube-flowline{fill:none;stroke:var(--flow,#fff);stroke-linecap:round;stroke-dasharray:.1 15;animation:photo-tube-flow .95s linear infinite;animation-delay:var(--photo-phase,0s)}
      .photo-tube-flowline-active{stroke-width:3.6;opacity:1;filter:drop-shadow(0 0 2px var(--flow,#fff))}
      @keyframes photo-tube-flow{to{stroke-dashoffset:-30.2}}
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
      /* v0.3.3-beta.9: job/active halo mixes the filament colour
         with white (30% filament), so a black spool in the job
         shows a light-grey outline/halo on dark backgrounds
         instead of an invisible black glow; a white spool keeps
         a dark edge shadow for light backgrounds. Job spools
         glow steadily, no blinking; only the spool
         printing right now blinks/pulses (beta.17). No number
         underline at all. Paused: fixed glow on the job spools,
         no pulse. Stopped/off: no glow. */
      .photo-planned .photo-winding{outline:1.5px solid color-mix(in srgb,var(--filament) 42%,#fff);outline-offset:2px;filter:drop-shadow(0 0 4px color-mix(in srgb,var(--filament) 38%,#fff)) drop-shadow(0 0 1px #000c)}
      .photo-active .photo-winding{animation:photo-spool-blink 1.2s ease-in-out infinite;animation-delay:var(--photo-phase,0s);outline:2px solid color-mix(in srgb,var(--filament) 30%,#fff);outline-offset:2px}
      .photo-active::after{content:"";position:absolute;inset:-7px;border-radius:42%/6%;border:2px solid color-mix(in srgb,var(--filament) 30%,#fff);box-shadow:0 0 0 1px #0009,0 0 10px color-mix(in srgb,var(--filament) 30%,#fff);animation:photo-spool-pulse 1.6s ease-out infinite;animation-delay:var(--photo-phase,0s)}
      @keyframes photo-spool-blink{0%,100%{background-position:0 0;filter:brightness(1) drop-shadow(0 0 5px color-mix(in srgb,var(--filament) 30%,#fff)) drop-shadow(0 0 1px #000c)}50%{background-position:0 10px;filter:brightness(1.35) drop-shadow(0 0 13px color-mix(in srgb,var(--filament) 30%,#fff)) drop-shadow(0 0 4px color-mix(in srgb,var(--filament) 30%,#fff)) drop-shadow(0 0 1px #000c)}}
      @keyframes photo-spool-pulse{0%{opacity:.95;transform:scale(.96)}70%{opacity:0;transform:scale(1.14)}100%{opacity:0;transform:scale(1.14)}}
      .photo-number{position:absolute;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:3px;font-size:19px;font-weight:900;line-height:1;color:#fff;text-shadow:0 1px 2px #000,0 0 8px #000d,0 0 14px #0009}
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
      .photo-active .photo-number{filter:drop-shadow(0 0 5px color-mix(in srgb,var(--filament) 30%,#fff))}
      ha-card.power-off:not(.editor-preview) .u1-photo{width:min(320px,calc(100% - 96px))}
      .compact .u1-photo{width:min(320px,calc(100% - 96px))}
      /* Live temperatures (beta.16): dark translucent chips stay
         legible on the plate and over the toolheads in every theme
         and photo-background variant. Bed chip sits centred just
         under the front edge of the build plate, clear of the
         growing piece; hotend chip rides above the moving
         carriage so it always points at the printing head.
         v0.3.3-beta.8: bed chip and piece lowered together by
         2.5 points (user screenshot) so the piece sits lower on
         the plate, keeping their gap and clear of the centred
         plate status under the image. */
      .photo-piece{position:absolute;left:50%;bottom:18%;width:23%;height:29%;transform:translateX(-50%);pointer-events:none}
      .photo-piece-reveal{width:100%;height:100%;clip-path:inset(calc(100% - var(--piece-reveal,3%)) 0 0 0);transition:clip-path 1.2s linear;filter:drop-shadow(0 4px 5px #0009)}
      .photo-piece-zoom{pointer-events:auto;cursor:zoom-in}
      .photo-piece-zoom:focus-visible{outline:3px solid var(--u1-accent,#65c9ff);outline-offset:2px;border-radius:6px}
      .photo-piece-thumb{display:block;width:100%;height:100%;object-fit:contain;object-position:bottom center}
      .photo-benchy{display:block;width:100%;height:100%}
      .photo-bed-temp:focus-visible,.photo-hotend-temp:focus-visible{outline:3px solid var(--u1-accent,#65c9ff);outline-offset:2px}
      .photo-bed-temp{position:absolute;left:50%;top:86.7%;transform:translate(-50%,-50%);padding:2px 8px;border-radius:999px;background:#10161cd9;border:1px solid #ffffff38;color:#fff;font-size:12px;font-weight:800;line-height:1.35;white-space:nowrap;pointer-events:auto;cursor:pointer;font-family:inherit;box-shadow:0 2px 7px #0008}
      .photo-hotend-temp{position:absolute;left:50%;bottom:calc(100% + 5px);transform:translateX(-50%);padding:2px 7px;border-radius:999px;background:#10161cd9;border:1px solid color-mix(in srgb,var(--filament,#f59e0b) 65%,#fff);color:#fff;font-size:11px;font-weight:800;line-height:1.35;white-space:nowrap;pointer-events:auto;cursor:pointer;font-family:inherit;box-shadow:0 2px 7px #0008,0 0 7px color-mix(in srgb,var(--filament,#f59e0b) 55%,transparent)}
      @media(prefers-reduced-motion:reduce){.photo-active .photo-winding,.photo-active::after,.photo-carriage.moving,.photo-carriage.moving .photo-nozzle,.photo-tube-active,.photo-tube-flowline{animation:none}.photo-tube-flowline{opacity:.45}.photo-piece-reveal{transition:none}.photo-active .photo-winding{filter:brightness(1.3) drop-shadow(0 0 14px color-mix(in srgb,var(--filament) 30%,#fff)) drop-shadow(0 0 5px color-mix(in srgb,var(--filament) 30%,#fff)) drop-shadow(0 0 1px #000c)}.photo-active::after{opacity:.9}}
      /* v0.3.3-beta.20: load/unload in progress beside the spool
         itself (user, while testing loading): pill with spinner
         towards the printer body so it never clips the outer
         material/number labels on mobile, plus ring/pulse on the
         winding. Same pill in the classic diagram under the spool. */
      .spool-action-pill{display:inline-flex;align-items:center;justify-content:center;gap:5px;box-sizing:border-box;padding:3px 7px;border-radius:999px;background:#10161ce8;border:1px solid color-mix(in srgb,var(--filament,#58c7f4) 55%,#fff);color:#fff;font-size:10px;font-weight:800;line-height:1.25;white-space:nowrap;box-shadow:0 2px 8px #0009,0 0 8px color-mix(in srgb,var(--filament,#58c7f4) 45%,transparent);pointer-events:none}
      .spool-action-spinner{width:10px;height:10px;flex:none;border-radius:50%;border:2px solid #ffffff45;border-top-color:#fff;animation:spool-action-spin .8s linear infinite}
      @keyframes spool-action-spin{to{transform:rotate(360deg)}}
      .photo-action-pill{position:absolute;top:50%;transform:translateY(-50%);z-index:4}
      .photo-left .photo-action-pill{left:calc(100% + 9px)}
      .photo-right .photo-action-pill{right:calc(100% + 9px)}
      .photo-action-process .photo-winding{animation:photo-spool-blink 1.2s ease-in-out infinite;outline:2px solid color-mix(in srgb,var(--filament) 30%,#fff);outline-offset:2px}
      .photo-action-process::after{content:"";position:absolute;inset:-7px;border-radius:42%/6%;border:2px solid color-mix(in srgb,var(--filament) 30%,#fff);box-shadow:0 0 0 1px #0009,0 0 10px color-mix(in srgb,var(--filament) 30%,#fff);animation:photo-spool-pulse 1.6s ease-out infinite;pointer-events:none}
      .classic-action-pill{max-width:100%;white-space:normal;text-align:center;overflow-wrap:anywhere}
      .tool-action-process .spool-winding{animation:filament-flow 1.2s linear infinite}
      .tool-action-process .spool-side{filter:drop-shadow(0 0 8px color-mix(in srgb,var(--filament) 35%,#fff)) drop-shadow(0 0 1px #000c)}
      .tool-action-process .spool-side::before{content:"";position:absolute;inset:-5px;border-radius:14px;border:2px solid color-mix(in srgb,var(--filament) 35%,#fff);box-shadow:0 0 8px color-mix(in srgb,var(--filament) 40%,transparent);animation:spool-action-ring 1.6s ease-out infinite;pointer-events:none}
      @keyframes spool-action-ring{0%{opacity:.95;transform:scale(.96)}70%{opacity:0;transform:scale(1.12)}100%{opacity:0;transform:scale(1.12)}}
      @media(max-width:380px){.photo-action-pill{font-size:9px;padding:2px 5px;gap:4px}.spool-action-spinner{width:8px;height:8px;border-width:1.5px}.photo-left .photo-action-pill{left:calc(100% + 6px)}.photo-right .photo-action-pill{right:calc(100% + 6px)}}
      @media(prefers-reduced-motion:reduce){.spool-action-spinner,.photo-action-process .photo-winding,.photo-action-process::after,.tool-action-process .spool-winding,.tool-action-process .spool-side::before{animation:none}.photo-action-process::after,.tool-action-process .spool-side::before{opacity:.9}}

${this.spoolPropertiesCss()}${this.beta28Css()}</style><ha-card class="${c.display_mode==="compact"?"compact":""} ${powerState==="off"?"power-off":""} ${editorPreview?"editor-preview":""}"><div class="top">${this.powerButtonVisible(powerEntity)?`<button class="power-toggle ${powerState==="on"?"on":""}" type="button" title="${snapmakerText(powerState==="on"?"Apagar impresora":"Encender impresora",lang)}" aria-label="${snapmakerText(powerState==="on"?"Apagar impresora":"Encender impresora",lang)}" ${!powerReady?"disabled":""}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v10M5.6 5.6a9 9 0 1 0 12.8 0"/></svg></button>`:""}<div class="title-wrap">${c.title===undefined?`<div class="title">SNAPMAKER U1</div>`:String(c.title).trim()?`<div class="title">${this.esc(c.title)}</div>`:""}${firmwareHtml}</div>${updateAvailable?`<div class="update-notice" title="${snapmakerText("Actualización disponible",lang,"Update available")}">⬆ ${snapmakerText("Actualización disponible",lang,"Update available")}</div>`:""}<div class="status">${displayStatus}</div></div>${printerImageStyle==="classic"?classicHtml:photoHtml}${plateHtml}${this.multiBarHtml(lang,offline||powerState==="off",printing,paused)}<div class="progress-top" style="${powerState==="off"&&!editorPreview?"display:none":""}"><div class="bar"><div style="width:${progress}%"></div></div><div class="foot"><span>${(normalizedState==="standby"?"En espera":normalizedState==="ready"?"Disponible":statusMissing(state)?({es:"Conectando…",en:"Connecting…",fr:"Connexion…",de:"Verbindung wird hergestellt…",it:"Connessione in corso…",pt:"A ligar…",nl:"Verbinden…"}[lang]||"Connecting…"):this.esc(state))}</span><span>${progressValid?progress.toFixed(0)+"%":"—"}</span></div></div><div class="metrics" style="${powerState==="off"&&!editorPreview?"display:none":""}"><div class="metric"><label>Capa</label><b>${layer} / ${total}</b></div><div class="metric"><label>Tiempo restante</label><b>${remaining}</b></div><div class="metric"><label>${snapmakerV020Text("adaptiveEta",lang)}</label><b>${adaptiveEtaText}</b></div><div class="metric"><label>Interior</label><b>${chamber}</b></div></div>${powerState==="off"?"":jobHtml+filamentHtml+warningsHtml+electricityHtml+chartsHtml+controlsHtml+previewHtml+cameraHtml+bedHtml}${guiHtml}${powerState!=="off"&&ledEntity?`<div class="led-control ${ledOn?"on":""}"><div class="led-header"><button class="led-toggle" ${ledUnavailable?"disabled":""} aria-label="${snapmakerText(ledOn?"Apagar luz LED":"Encender luz LED",lang)}" title="${snapmakerText(ledOn?"Apagar":"Encender",lang)}">💡</button></div><input class="led-brightness" type="range" min="0" max="100" value="${ledBrightness}" ${ledUnavailable?"disabled":""} aria-label="${snapmakerText("Brillo LED",lang,"LED brightness")}"></div>`:""}${plateMapHtml}${historyHtml}${timelapsesHtml}${consoleHtml}${inventoryHtml}</ha-card><dialog class="u1-media-dialog" aria-label="${snapmakerText("Ampliación de imagen",lang,"Image enlargement")}"><div class="u1-media-header"><strong class="u1-media-title"></strong><button class="u1-media-close" type="button" aria-label="${snapmakerText("Cerrar",lang,"Close")}">✕</button></div><div class="u1-media-content"></div></dialog>${Number.isInteger(this._spoolPropertiesTool)?this.spoolPropertiesHtml(this._spoolPropertiesTool,lang):""}${this.multiDialogHtml(lang)}${this.spoolPickerHtml(lang)}`;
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
        // Beta.9: History starts folded. The marker makes this a
        // one-time default, so expanding it later is respected.
        try{
          const historyDefaultKey=collapsedKey+":history-default-v1";
          if(!Array.isArray(c.collapsed_blocks)&&c.history_open_default!==true&&!localStorage.getItem(historyDefaultKey)){
            this._collapsedBlocks.add("history");
            localStorage.setItem(historyDefaultKey,"1");
            localStorage.setItem(collapsedKey,JSON.stringify([...this._collapsedBlocks]));
          }
        }catch(e){if(c.history_open_default!==true)this._collapsedBlocks.add("history");}
        try{
          const timelapseDefaultKey=collapsedKey+":timelapses-default-v1";
          if(c.timelapses_open_default!==true&&!localStorage.getItem(timelapseDefaultKey)){
            this._collapsedBlocks.add("timelapses");
            localStorage.setItem(timelapseDefaultKey,"1");
            localStorage.setItem(collapsedKey,JSON.stringify([...this._collapsedBlocks]));
          }
        }catch(e){if(c.timelapses_open_default!==true)this._collapsedBlocks.add("timelapses");}
        try{
          const plateDefaultKey=collapsedKey+":plate-map-default-v1";
          if(c.plate_map_open_default!==true&&!localStorage.getItem(plateDefaultKey)){
            this._collapsedBlocks.add("plate_map");
            localStorage.setItem(plateDefaultKey,"1");
            localStorage.setItem(collapsedKey,JSON.stringify([...this._collapsedBlocks]));
          }
        }catch(e){if(c.plate_map_open_default!==true)this._collapsedBlocks.add("plate_map");}
        try{
          const consoleDefaultKey=collapsedKey+":console-default-v1";
          if(c.console_open_default!==true&&!localStorage.getItem(consoleDefaultKey)){
            this._collapsedBlocks.add("console");
            localStorage.setItem(consoleDefaultKey,"1");
            localStorage.setItem(collapsedKey,JSON.stringify([...this._collapsedBlocks]));
          }
        }catch(e){if(c.console_open_default!==true)this._collapsedBlocks.add("console");}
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
        headingText.textContent=definition[lang]||definition.en;
        const chevron=document.createElement("span");
        chevron.className="u1-collapse-chevron";chevron.textContent="▾";chevron.setAttribute("aria-hidden","true");
        heading.append(headingText,chevron);
        heading.addEventListener("click",()=>{
          if(this._collapsedBlocks.has(id)){this._collapsedBlocks.delete(id);if(id==="history")this._historyRetryOnExpand=true;if(id==="timelapses")this._timelapseRetryOnExpand=true;}
          else this._collapsedBlocks.add(id);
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
          placeholder.textContent=isHidden?snapmakerV020Text("hiddenBlock",lang):snapmakerText("Vista previa: apartado disponible cuando la impresora esté encendida o tenga datos.",lang,"Preview: section available when the printer is powered on or data is present.");
          body.appendChild(placeholder);
        }
        section.appendChild(body);
        blockElements.push(section);
      }
      cardSurface.replaceChildren(...blockElements);
      // The editing preview is for layout only, never for printer actions.
      if(editorPreview)cardSurface.querySelectorAll(".power-toggle,.printer-action,.spool-option-button,.led-toggle,.led-brightness,.bed-check-button,[data-control-arm],[data-history-reprint],[data-history-delete],[data-plate-cancel],[data-console-send],[data-console-clear],[data-console-input]").forEach(control=>{control.disabled=true;});
      this._touchScreenOpen=Boolean(cardSurface.querySelector("[data-control-stage]")&&!editorPreview);
      this.bindControlScreen(lang);
      this.bindHistory(lang);
      this.bindTimelapses(lang);
      this.bindPlateMap(lang);
      this.bindConsole(lang);
      cardSurface.querySelectorAll("[data-screen-source]").forEach(button=>{
        button.addEventListener("click",()=>{this._screenSource=button.dataset.screenSource;this._touchScreenOpen=false;this.stopControlScreenPolling();this.disarmControlScreen();this.render();});
      });
    }
    if(lang!=="es"){
      const walker=document.createTreeWalker(this.shadowRoot,NodeFilter.SHOW_TEXT);
      let node;while((node=walker.nextNode())){if(node.parentElement?.closest("style,script,svg"))continue;const next=cardTranslate(node.nodeValue,lang);if(next!==node.nodeValue)node.nodeValue=next;}
      for(const el of this.shadowRoot.querySelectorAll("[title]"))el.title=cardTranslate(el.title,lang);
    }
    // Open the complete Home Assistant entity details for the selected
    // spool. This lived on the old printer/spools diagram; since
    // beta.20 the dynamic photo spools carry it; beta.21 the
    // recovered classic diagram spools carry it too.
    for(const el of this.shadowRoot.querySelectorAll("[data-photo-tool],[data-spool-tool]")){
      if(el.dataset.photoEmpty==="true")continue;
      el.setAttribute("role","button");el.tabIndex=0;
      el.title=spoolActionsOn?snapmakerText("Opciones de la bobina",lang,"Spool options"):snapmakerText("Ver propiedades de la bobina",lang,"View spool properties");
      const openSpool=()=>{
        const i=Number(el.dataset.photoTool??el.dataset.spoolTool);
        if(spoolActionsOn){this._spoolOptionsTool=this._spoolOptionsTool===i?null:i;this.render();return;}
        this.openSpoolProperties(i,lang);
      };
      el.addEventListener("click",openSpool);
      el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openSpool();}});
      el.style.cursor="pointer";
    }
    this.bindSpoolOptions(lang);
    const bedCheckButton=this.shadowRoot.querySelector("button.bed-check-button");
    bedCheckButton?.addEventListener("click",async()=>{
      const script=bedCheckButton.dataset.bedCheckScript;
      // Stale DOM guard: never launch a bed check while a job is
      // printing or paused, even if the button is still on screen.
      if(!script||bedCheckButton.disabled||printing||paused||offline)return;
      bedCheckButton.disabled=true;
      try{await this._hass.callService("script","turn_on",{entity_id:script,variables:{bed_inspection_camera:bedCheckButton.dataset.bedInspectionCamera||""}});}
      catch(error){console.error("Snapmaker bed check failed",error);window.alert(snapmakerText("No se pudo comprobar la bandeja. Revisa el script de comprobación.",lang,"Could not check the bed. Check the bed-check script."));bedCheckButton.disabled=false;}
    });
    const powerButton=this.shadowRoot.querySelector("button.power-toggle");
    powerButton?.addEventListener("click",()=>this.togglePrinterPower(powerButton,lang));
    for(const button of this.shadowRoot.querySelectorAll("button.printer-action")){
      button.addEventListener("click",async()=>{
        if(button.disabled||this._commandPending)return;
        const action=button.dataset.action;
        const item=controls.find(x=>x.key===action);
        if(!item||!item.enabled||this.read(item.entity)==="unavailable")return;
        if((action==="cancel"||action==="emergency")&&!window.confirm(action==="emergency"?snapmakerText("¿Ejecutar PARADA DE EMERGENCIA? Puede interrumpir inmediatamente el funcionamiento.",lang,"Execute EMERGENCY STOP? This may immediately interrupt operation."):snapmakerText("¿Cancelar la impresión actual?",lang,"Cancel the current print?")))return;
        this._commandPending=true;button.disabled=true;
        try{await this._hass.callService("button","press",{entity_id:item.entity});}
        catch(error){console.error("Snapmaker U1 control failed",error);window.alert(snapmakerText("No se pudo ejecutar",lang,"Could not execute")+" "+snapmakerText(item.label,lang,item.label)+". "+snapmakerText("Revisa la conexión de la impresora.",lang,"Check the printer connection."));}
        finally{this._commandPending=false;}
      });
    }
    this.bindSpeedControls(lang);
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
    const cameraDetails=this.shadowRoot.querySelector(".camera-panel");
    // Mount each live camera in its own host (beta.20). Native
    // cards and MJPEG streams are cached per entity and reused
    // between renders so streams do not reconnect on updates.
    if(cameraDetails){
      if(!this._nativeCameraCards)this._nativeCameraCards=new Map();
      if(!this._nativeMjpegImages)this._nativeMjpegImages=new Map();
      for(const host of cameraDetails.querySelectorAll(".native-camera-host[data-camera-entity]")){
        const entity=host.dataset.cameraEntity;
        const mountNative=()=>{
          try{
            let nativeCamera=this._nativeCameraCards.get(entity);
            if(!nativeCamera){
              nativeCamera=document.createElement("hui-picture-entity-card");
              const camState=this._hass?.states?.[entity];
              const canStream=camState?.state==="streaming"||(Number(camState?.attributes?.supported_features)&2)!==0;
              nativeCamera.setConfig({type:"picture-entity",entity,camera_view:canStream?"live":"auto",show_name:false,show_state:false});
              this._nativeCameraCards.set(entity,nativeCamera);
            }
            nativeCamera.hass=this._hass;
            host.appendChild(nativeCamera);
          }catch(error){
            const fallbackUrl=picture(entity);
            if(fallbackUrl){
              const fallback=document.createElement("img");
              fallback.className="camera-image";
              fallback.src=fallbackUrl;fallback.alt=host.dataset.cameraName||entity;
              fallback.style.cssText="display:block;width:100%;height:auto;border-radius:8px";
              host.appendChild(fallback);
            }
          }
        };
        if(host.dataset.cameraIntegration){
          const img=document.createElement("img");
          img.dataset.integrationCameraImg="1";
          img.className="u1-integration-camera";
          img.alt=host.dataset.cameraName||entity;
          img.style.cssText="display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:8px;background:#06121b";
          if(this._integrationCameraBlobUrl)img.src=this._integrationCameraBlobUrl;
          host.appendChild(img);
          if(!this._integrationCameraBlobUrl){
            const errorBox=document.createElement("div");
            errorBox.dataset.integrationCameraError="1";
            errorBox.className="camera-unavailable-box";
            errorBox.innerHTML="<span>"+this.esc(host.dataset.cameraName||"")+"</span><small>"+this.esc(snapmakerV020Text("cameraUnavailable",lang))+"</small>";
            host.appendChild(errorBox);
          }
          this.refreshIntegrationCamera(!this._integrationCameraBlobUrl);
          continue;
        }
        const streamUrl=mjpegUrlFor(entity);
        if(streamUrl){
          // Cameras without the HA STREAM feature (notably MJPEG
          // IP Camera) need the MJPEG proxy, not the
          // picture-entity snapshot fallback.
          let stream=this._nativeMjpegImages.get(entity);
          if(!stream){
            stream=document.createElement("img");
            this._nativeMjpegImages.set(entity,stream);
          }
          stream.className="u1-mjpeg-stream";
          stream.alt=host.dataset.cameraName||entity;
          stream.style.cssText="display:block;width:100%;height:auto;border-radius:8px";
          stream.onerror=()=>{if(stream.isConnected){stream.remove();mountNative();}};
          if(stream.src!==new URL(streamUrl,document.baseURI).href)stream.src=streamUrl;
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
    const bindCameraZoom=(viewport,stage)=>{
      let scale=1,x=0,y=0;const pointers=new Map();let pinchDist=0,pinchScale=1,lastTap=0;
      const apply=()=>{stage.style.transform=`translate(${x}px,${y}px) scale(${scale})`;};
      const clamp=()=>{scale=Math.max(1,Math.min(5,scale));if(scale===1){x=0;y=0;}else{const r=viewport.getBoundingClientRect();x=Math.max(-r.width*(scale-1)/2,Math.min(r.width*(scale-1)/2,x));y=Math.max(-r.height*(scale-1)/2,Math.min(r.height*(scale-1)/2,y));}apply();};
      viewport.addEventListener("wheel",e=>{e.preventDefault();scale*=e.deltaY<0?1.15:1/1.15;clamp();},{passive:false});
      viewport.addEventListener("pointerdown",e=>{viewport.setPointerCapture?.(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
        if(pointers.size===2){const pts=[...pointers.values()];pinchDist=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);pinchScale=scale;}
        const now=Date.now();if(pointers.size===1&&now-lastTap<350){scale=scale>1?1:2.5;clamp();}lastTap=now;});
      viewport.addEventListener("pointermove",e=>{if(!pointers.has(e.pointerId))return;const prev=pointers.get(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
        if(pointers.size===2&&pinchDist){const pts=[...pointers.values()];scale=pinchScale*Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y)/pinchDist;clamp();}
        else if(scale>1){x+=e.clientX-prev.x;y+=e.clientY-prev.y;clamp();}});
      const release=e=>{pointers.delete(e.pointerId);if(pointers.size<2)pinchDist=0;};
      viewport.addEventListener("pointerup",release);viewport.addEventListener("pointercancel",release);
      apply();
    };
    const openMedia=(kind,cameraEntity,cameraName)=>{
      if(!mediaDialog||!mediaContent||mediaDialog.open)return;
      mediaContent.replaceChildren();
      mediaDialog.classList.toggle("u1-thumbnail-dialog",kind==="thumbnail");
      mediaDialog.classList.toggle("u1-camera-dialog",kind==="camera");
      this._zoomCameraCard=null;
      if(kind==="camera"){
        const viewport=document.createElement("div");viewport.className="camera-zoom-viewport";
        const stage=document.createElement("div");stage.className="camera-zoom-stage";
        viewport.appendChild(stage);mediaContent.appendChild(viewport);
        const effective=snapmakerEffectiveLiveCameras(c,this._hass);
        const entity=cameraEntity||effective[0]?.entity;
        const integrationCam=effective.find(cam=>cam.integration&&(cam.entity===entity||!entity));
        if(integrationCam){
          mediaTitle.textContent=cameraName||integrationCam.name||snapmakerText("Cámara de la impresora",lang,"Printer camera");
          const img=document.createElement("img");
          img.dataset.integrationCameraImg="1";
          img.alt=mediaTitle.textContent;
          img.style.cssText="display:block;max-width:100%;max-height:82vh;border-radius:8px";
          if(this._integrationCameraBlobUrl)img.src=this._integrationCameraBlobUrl;
          stage.appendChild(img);
          this.refreshIntegrationCamera(true);
        }else if(entity&&this._hass?.states?.[entity]){
        mediaTitle.textContent=cameraName||this._hass.states[entity]?.attributes?.friendly_name||(snapmakerText("Cámara de la impresora",lang,"Printer camera"));
        const mountNative=()=>{
          try{
            const live=document.createElement("hui-picture-entity-card");
            const zoomState=this._hass?.states?.[entity];
            const zoomCanStream=zoomState?.state==="streaming"||(Number(zoomState?.attributes?.supported_features)&2)!==0;
            live.setConfig({type:"picture-entity",entity,camera_view:zoomCanStream?"live":"auto",show_name:false,show_state:false});
            live.hass=this._hass;
            stage.appendChild(live);
            this._zoomCameraCard=live;
          }catch(error){
            const fallbackUrl=picture(entity);
            if(fallbackUrl){
              const img=document.createElement("img");
              img.src=fallbackUrl;img.alt=mediaTitle.textContent;
              stage.appendChild(img);
            }
          }
        };
        const zoomMjpegUrl=mjpegUrlFor(entity);
        if(zoomMjpegUrl){
          const stream=document.createElement("img");
          stream.className="u1-mjpeg-stream";
          stream.alt=mediaTitle.textContent;
          stream.addEventListener("error",()=>{stream.remove();mountNative();},{once:true});
          stream.src=zoomMjpegUrl;
          stage.appendChild(stream);
        }else mountNative();
        }
        for(const sel of [".camera-overlay",".camera-bottom-overlay"]){const overlay=this.shadowRoot.querySelector(sel)?.cloneNode(true);if(overlay)viewport.appendChild(overlay);}
        const hint=document.createElement("div");hint.className="camera-zoom-hint";hint.textContent=snapmakerV020Text("cameraZoomHint",lang);viewport.appendChild(hint);
        bindCameraZoom(viewport,stage);
      }else{
        const pictureState=this._hass?.states?.[c.thumbnail_camera];
        const url=pictureState?.attributes?.entity_picture||thumbUrl;
        if(!url)return;
        mediaTitle.textContent=snapmakerText("Imagen del trabajo actual",lang,"Current job image");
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
    for(const cameraHost of cameraDetails?.querySelectorAll(".native-camera-host[data-camera-entity]")||[]){
      const trigger=document.createElement("button");
      trigger.type="button";
      trigger.className="camera-enlarge-trigger";
      const label=snapmakerV020Text("enlargeCamera",lang)+(cameraHost.dataset.cameraName?": "+cameraHost.dataset.cameraName:"");
      trigger.setAttribute("aria-label",label);
      trigger.title=label;
      cameraHost.appendChild(trigger);
      trigger.addEventListener("click",e=>{e.stopPropagation();openMedia("camera",cameraHost.dataset.cameraEntity,cameraHost.dataset.cameraName);});
    }
    const thumbnail=this.shadowRoot.querySelector(".job-thumbnail-zoom");
    thumbnail?.addEventListener("click",()=>openMedia("thumbnail"));
    thumbnail?.addEventListener("keydown",e=>{
      if(e.key==="Enter"||e.key===" "){e.preventDefault();openMedia("thumbnail");}
    });
    // Same enlarged viewer from the piece on the build plate.
    // If the thumbnail fails to load, the piece disappears
    // completely instead of showing a broken-image icon.
    const pieceThumb=this.shadowRoot.querySelector(".photo-piece-thumb");
    pieceThumb?.addEventListener("error",()=>{
      pieceThumb.closest(".photo-piece")?.remove();
    });
    const pieceZoom=this.shadowRoot.querySelector(".photo-piece-zoom");
    pieceZoom?.addEventListener("click",()=>openMedia("thumbnail"));
    pieceZoom?.addEventListener("keydown",e=>{
      if(e.key==="Enter"||e.key===" "){e.preventDefault();openMedia("thumbnail");}
    });
  }
}

// Mini card (v0.3.0, maintainer-chosen option B "reduced photo"):
// a second card in the same plugin file, sharing configuration,
// editor, entity data and i18n with the main card. Photo on the
// left, status/progress/ETA/temperatures on the right, the four
// spools underneath and Power + Pause/Resume + Stop controls.
const SNAPMAKER_MINI_I18N={
 finish:{es:"Fin",en:"Finish",fr:"Fin",de:"Ende",it:"Fine",pt:"Fim",nl:"Einde"},
 remaining:{es:"Quedan",en:"Remaining",fr:"Restant",de:"Verbleibend",it:"Rimanente",pt:"Restante",nl:"Resterend"},
 hotend:{es:"Hotend",en:"Hotend",fr:"Buse",de:"Hotend",it:"Hotend",pt:"Hotend",nl:"Hotend"},
 noData:{es:"Sin datos",en:"No data",fr:"Aucune donnée",de:"Keine Daten",it:"Nessun dato",pt:"Sem dados",nl:"Geen gegevens"},
 layerOf:{es:"Capa",en:"Layer",fr:"Couche",de:"Schicht",it:"Strato",pt:"Camada",nl:"Laag"},
 powerOn:{es:"Encender",en:"Turn on",fr:"Allumer",de:"Einschalten",it:"Accendi",pt:"Ligar",nl:"Inschakelen"},
 powerOff:{es:"Apagar",en:"Turn off",fr:"Éteindre",de:"Ausschalten",it:"Spegni",pt:"Desligar",nl:"Uitschakelen"}
};
function snapmakerMiniText(key,lang){const e=SNAPMAKER_MINI_I18N[key]||{};return e[lang]||e.en||e.es||key;}
class SnapmakerU1MiniCard extends SnapmakerU1Card {
  getCardSize(){return 3;}
  getGridOptions(){return {columns:6,rows:3,min_columns:3,min_rows:2};}
  static getStubConfig(){return {};}
  static getConfigElement(){return document.createElement("snapmaker-u1-card-editor");}
  render(){
    if(!this.shadowRoot||!this.config)return;
    const c=this.config,lang=cardLanguage(c,this._hass);
    const printer=this.read(c.printer_state),state=this.read(c.print_state);
    const statusMissing=value=>["unknown","unavailable","none",""].includes(String(value).trim().toLowerCase());
    const offline=statusMissing(printer)||statusMissing(state);
    const powerEntity=this.resolvePowerSwitchEntity();
    const powerState=powerEntity?this._hass?.states?.[powerEntity]?.state:"unavailable";
    const normalizedState=String(state).toLowerCase();
    const printing=!offline&&normalizedState==="printing",paused=!offline&&normalizedState==="paused";
    const statusSource=powerState==="off"?"Apagada":printing?"Imprimiendo":paused?"En pausa":offline?"Apagada":printer==="ready"?"Disponible":normalizedState==="standby"||normalizedState==="idle"?"En espera":String(printer);
    const miniPauseInfo=paused?this.pauseReasonInfo(lang):null;
    const statusText=snapmakerText(statusSource,lang,statusSource)+(miniPauseInfo?": "+miniPauseInfo.label:"");
    const rawProgress=this.read(c.progress);
    const progressValid=!offline&&!statusMissing(rawProgress)&&Number.isFinite(Number(rawProgress));
    const progress=progressValid?Math.max(0,Math.min(100,Number(rawProgress))):0;
    const rawActive=this.read(c.active_tool);
    const active=/^[0-3]$/.test(String(rawActive).trim())?Number(rawActive):null;
    const valid=v=>!["unknown","unavailable","none","null",""].includes(String(v).trim().toLowerCase());
    const rawRemaining=this.read(c.time_left);
    const remainingMinutes=(()=>{const n=Number(rawRemaining);if(!valid(rawRemaining)||!Number.isFinite(n)||n<0)return null;const u=this._hass?.states?.[c.time_left]?.attributes?.unit_of_measurement;return u==="h"?n*60:u==="s"?n/60:n;})();
    let etaText="—",etaMinutes=null;
    if(printing||paused){
      const rawEta=this.read(c.print_eta),etaDate=valid(rawEta)?Date.parse(rawEta):NaN;
      if(Number.isFinite(etaDate)){etaText=new Intl.DateTimeFormat(snapmakerLocale(lang),{hour:"2-digit",minute:"2-digit"}).format(new Date(etaDate));etaMinutes=Math.max(0,(etaDate-Date.now())/60000);}
      else if(remainingMinutes!==null)etaText=new Intl.DateTimeFormat(snapmakerLocale(lang),{hour:"2-digit",minute:"2-digit"}).format(new Date(Date.now()+remainingMinutes*60000));
    }
    // Finish and remaining must agree: when the remaining-time
    // sensor is missing or unconfigured (auto-detection used to
    // leave it ambiguous next to the slicer estimate), derive the
    // remaining time from the estimated finish instead of "—".
    const effectiveRemaining=remainingMinutes!==null?remainingMinutes:etaMinutes;
    const remainingText=(printing||paused)&&effectiveRemaining!==null?(()=>{const total=Math.round(effectiveRemaining),h=Math.floor(total/60),m=total%60;return h>0?h+" h "+String(m).padStart(2,"0")+" min":m+" min";})():"—";
    const layerNow=this.read(c.current_layer),layerTotal=this.read(c.total_layers);
    const layerText=(printing||paused)&&valid(layerNow)?snapmakerMiniText("layerOf",lang)+" "+this.esc(layerNow)+(valid(layerTotal)?"/"+this.esc(layerTotal):""):"";
    const tempValue=id=>{const raw=this.read(id);if(!valid(raw))return null;const n=Number(raw);return Number.isFinite(n)?Math.round(n):null;};
    const bedTemp=tempValue(c.bed_temperature);
    const hotendTemp=active!==null?tempValue(this.resolveToolTemperatureEntity(active)):null;
    const tempParts=[bedTemp!==null?snapmakerText("Cama",lang,"Bed")+" "+bedTemp+" °C":"",hotendTemp!==null?snapmakerMiniText("hotend",lang)+" "+hotendTemp+" °C":""].filter(Boolean);
    const temps=tempParts.map(part=>`<span>${this.esc(part)}</span>`).join("");
    // Same spool resolution as the main card: configured entities
    // first, cached values while offline, Spoolman ID fallback,
    // and a slot the printer reports empty is shown empty.
    const spoolCacheKey="snapmaker-u1-card-spools-v1";
    let saved={};
    try{saved=JSON.parse(localStorage.getItem(spoolCacheKey)||"{}")||{};}catch(e){}
    const plannedTools=[0,1,2,3].map(i=>{const raw=this.read(c["tool"+i+"_job_estimated"]);return (printing||paused)&&Number.isFinite(Number(raw))&&Number(raw)>0;});
    const emptyLabel=({es:"Libre",en:"Empty",fr:"Vide",de:"Leer",it:"Vuoto",pt:"Vazio",nl:"Leeg"})[lang]||"Empty";
    this.clearSpoolActionIfDone(this._spoolActionPending?.tool);
    const spoolActionProcess=this.spoolActionProcess();
    const miniSpoolInfo=[];
    const spools=[0,1,2,3].map(i=>{
      const data=this.spoolDisplayData(i,offline,saved);
      const slotPresent=data.printer?.present??null;
      const rawWeight=data.weight,grams=Number(rawWeight);
      const hasGrams=rawWeight!==""&&valid(rawWeight)&&Number.isFinite(grams);
      const actionProcess=spoolActionProcess?.tool===i?spoolActionProcess:null;
      const isEmpty=!actionProcess&&data.empty===true;
      const safeColor=/^#?[0-9a-fA-F]{6}$/.test(String(data.color).trim())?(String(data.color).trim().startsWith("#")?String(data.color).trim():"#"+String(data.color).trim()):"#808080";
      const isActive=!isEmpty&&printing&&active===i;
      const isPlanned=!isEmpty&&(printing||paused)&&(plannedTools[i]||active===i);
      miniSpoolInfo[i]={color:safeColor,empty:isEmpty,active:isActive,planned:isPlanned,actionProcess};
      const materialText=isEmpty?emptyLabel:(valid(data.material)?String(data.material).trim().split(/\s+/)[0]:"");
      const gramsText=isEmpty?"":(hasGrams?Math.round(grams)+" g":"");
      const headPresent=snapmakerHeadPresent(this._hass,c,i);const pendingRemove=!isEmpty&&slotPresent===true&&headPresent===false;
      const miniStateKey=headPresent===true?"loaded":pendingRemove?"pending-remove":isEmpty?"free":"unknown";
      const miniStateLabel=miniStateKey==="loaded"?snapmakerText("Cargado y listo",lang,"Loaded and ready"):pendingRemove?snapmakerText("Filamento colocado, no cargado",lang,"Filament fitted, not loaded"):isEmpty?snapmakerText("Hueco vacío",lang,"Empty slot"):snapmakerText("Sin dato de sensor",lang,"No sensor data");
      miniSpoolInfo[i].stateKey=miniStateKey;miniSpoolInfo[i].stateLabel=miniStateLabel;
      const miniDot=(miniStateKey==="pending-remove")?`<span class="spool-state-dot state-${miniStateKey}" data-spool-state="${miniStateKey}" data-spool-state-tool="${i}" role="img" aria-label="${this.esc(miniStateLabel)}" title="${this.esc(miniStateLabel)}"></span>`:`<span class="spool-state-dot state-none" data-spool-state="${miniStateKey}" data-spool-state-tool="${i}" aria-hidden="true"></span>`;
      return `<div class="mini-spool${isActive?" mini-active":""}${isPlanned&&!isActive?" mini-planned":""}${isEmpty?" mini-empty":""}${pendingRemove?" mini-pending-remove":""}${actionProcess?` mini-action-process mini-action-${actionProcess.action}`:""}" data-mini-spool="${i}" data-mini-spool-state="${isEmpty?"empty":pendingRemove?"pending-remove":isActive?"active":isPlanned?"planned":"loaded"}"${actionProcess?` data-mini-spool-action-process="${actionProcess.action}"`:""} title="${this.esc(miniStateLabel)}" style="--filament:${safeColor}"><span class="mini-dot"></span><b class="mini-number"><span>${i+1}</span>${miniDot}</b><span class="mini-material">${this.esc(materialText)}</span><small>${this.esc(gramsText)}</small>${actionProcess?this.spoolActionPillHtml(i,lang,"mini-action-pill"):""}</div>`;
    }).join("");
    if(!offline){try{localStorage.setItem(spoolCacheKey,JSON.stringify(saved));}catch(e){}}
    const pauseAction=paused?{key:"resume",label:"Reanudar",icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',entity:c.resume_button,enabled:true}:{key:"pause",label:"Pausar",icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',entity:c.pause_button,enabled:printing};
    const controls=[pauseAction,{key:"cancel",label:"Parar",icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h12v12H6z"/></svg>',entity:c.cancel_button,enabled:printing||paused}];
    const powerReady=["on","off"].includes(powerState);
    const powerLabel=snapmakerText(powerState==="on"?"Apagar impresora":"Encender impresora",lang);
    const powerHtml=this.powerButtonVisible(powerEntity)?`<button type="button" class="mini-power-toggle${powerState==="on"?" on":""}" data-mini-action="power" ${powerReady?"":"disabled"} title="${this.esc(powerLabel)}" aria-label="${this.esc(powerLabel)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v10M5.6 5.6a9 9 0 1 0 12.8 0"/></svg></button>`:"";
    const controlsHtml=controls.map(item=>`<button type="button" class="mini-action ${item.key}" data-mini-action="${item.key}" ${!item.enabled||this.read(item.entity)==="unavailable"?"disabled":""}><span aria-hidden="true">${item.icon}</span>${this.esc(snapmakerText(item.label,lang,item.label))}</button>`).join("");
    const miniActionsOn=this.spoolActionsEnabled(c);const miniOptionsTool=Number.isInteger(this._spoolOptionsTool)?this._spoolOptionsTool:null;const miniOptionsHtml=miniActionsOn&&miniOptionsTool!==null&&miniSpoolInfo[miniOptionsTool]&&!miniSpoolInfo[miniOptionsTool].empty?this.spoolOptionsHtml(miniOptionsTool,miniSpoolInfo[miniOptionsTool].stateKey,miniSpoolInfo[miniOptionsTool].stateLabel,offline||printing||paused,lang):"";
    const headerHtml=`<div class="mini-header">${powerHtml}<div class="mini-title-wrap"><div class="mini-title">${this.esc(c.title||"SNAPMAKER U1")}</div>${this.firmwareHtml(lang,"mini-firmware-version")}</div></div>`;
    // Coloured spools on the reduced photo, same boxes and winding
    // as the main dynamic photo (1 upper-left, 2 lower-left, 3
    // upper-right, 4 lower-right); empty slot shows nothing, the
    // spool printing blinks, job spools glow steadily.
    const miniSpoolBoxes=[{left:18.4,top:27.5,width:5.3,height:22.5},{left:17.5,top:56.6,width:6.2,height:23.5},{left:75.7,top:27.5,width:5.3,height:22.5},{left:75.1,top:56.6,width:6.2,height:23.5}];
    const miniPhotoSpools=miniSpoolBoxes.map((box,i)=>{
      const info=miniSpoolInfo[i]||{empty:true};
      if(info.empty)return "";
      return `<span class="mini-photo-spool${i<2?" mini-photo-left":" mini-photo-right"}${info.active?" mini-photo-active":info.planned?" mini-photo-planned":""}${info.actionProcess?` mini-photo-action-process mini-photo-action-${info.actionProcess.action}`:""}" data-mini-photo-spool="${i}" data-mini-photo-color="${info.color}"${info.actionProcess?` data-mini-photo-action-process="${info.actionProcess.action}"`:""} style="left:${box.left}%;top:${box.top}%;width:${box.width}%;height:${box.height}%;--filament:${info.color};--flow:${snapmakerFlowColor(info.color)}"><span class="mini-photo-winding"></span></span>`;
    }).join("");
    // Remaining and layer are separate nowrap pieces with a plain
    // gap, like the temperatures: a "·" separator used to wrap to
    // the start of the next line ("· Capa 3/25") and read as
    // "min capa" when the remaining time ended in "min".
    const remainingParts=[snapmakerMiniText("remaining",lang)+" "+remainingText,layerText].filter(Boolean);
    const detail=(printing||paused)
      ?`<div class="mini-eta">${snapmakerMiniText("finish",lang)} ${etaText}</div><div class="mini-remaining">${remainingParts.map(part=>`<span>${part}</span>`).join("")}</div>`
      :offline?`<div class="mini-eta">${snapmakerMiniText("noData",lang)}</div>`:"";
    this.shadowRoot.innerHTML=`
    <style>
      :host{display:block}
      ha-card{padding:12px;box-sizing:border-box;background:var(--ha-card-background,var(--card-background-color,#fff));color:var(--primary-text-color,#212121);border-radius:var(--ha-card-border-radius,12px)}
      .mini-header{display:flex;align-items:center;gap:10px;margin-bottom:8px}
      .mini-title-wrap{min-width:0}.mini-title{font-weight:750;font-size:15px;letter-spacing:.06em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mini-firmware-version{font-size:11px;color:var(--secondary-text-color,#727272);letter-spacing:.02em;white-space:nowrap}
      .mini-power-toggle{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;flex:none;border:1px solid var(--divider-color,rgba(127,127,127,.35));border-radius:9px;background:transparent;color:var(--secondary-text-color,#727272);cursor:pointer;padding:3px;transition:background .2s,color .2s,border-color .2s}
      .mini-power-toggle svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
      .mini-power-toggle:hover{color:var(--primary-text-color,#212121)}
      .mini-power-toggle.on{color:#37c976;border-color:color-mix(in srgb,#37c976 55%,transparent)}
      .mini-power-toggle:disabled{opacity:.4;cursor:default}
      .mini-top{display:grid;grid-template-columns:118px minmax(0,1fr);gap:12px;align-items:center}
      .mini-photo-wrap{position:relative;width:118px;max-width:100%;aspect-ratio:1600/1320}
      /* v0.3.3-beta.12: same simple inner beam as the main photo,
         reduced: light from the top of the chamber onto the plate,
         no halo behind the mini image. */
      .mini-chamber-light{position:absolute;left:30%;top:45%;width:40%;height:42%;clip-path:polygon(16% 0,84% 0,100% 100%,0 100%);background:radial-gradient(ellipse 62% 18% at 50% 96%,rgba(255,214,150,.75),transparent 70%),linear-gradient(180deg,rgba(255,226,168,.9),rgba(255,205,130,.42) 55%,rgba(255,190,110,.14));opacity:0;pointer-events:none;transition:opacity .6s ease}
      .mini-photo-wrap.mini-light-halo-1 .mini-chamber-light{opacity:.16}
      .mini-photo-wrap.mini-light-halo-2 .mini-chamber-light{opacity:.3}
      .mini-photo-wrap.mini-light-halo-3 .mini-chamber-light{opacity:.46}
      .mini-photo-wrap.mini-light-halo-4 .mini-chamber-light{opacity:.64}
      @media (prefers-reduced-motion:reduce){.mini-chamber-light{transition:none}}
      .mini-photo{width:100%;height:100%;object-fit:cover;display:block}
      .mini-photo.off{filter:grayscale(.7);opacity:.55}
      .mini-photo-spool{position:absolute;pointer-events:none}
      .mini-photo-winding{position:absolute;inset:0;border-radius:42%/6%;background:repeating-linear-gradient(0deg,color-mix(in srgb,var(--filament) 84%,#000) 0 1px,var(--filament) 1px 2px,color-mix(in srgb,var(--filament) 88%,#fff) 2px 3px);box-shadow:inset 1px 0 2px #0006,inset -1px 0 2px #fff3,inset 0 3px 4px #fff2,inset 0 -4px 5px #0006;outline:1px solid color-mix(in srgb,var(--filament) 55%,#5a6a78);outline-offset:-1px}
      .mini-photo-winding::before{content:"";position:absolute;top:-3%;width:24%;height:106%;border-radius:50%/4%;background:linear-gradient(90deg,#8a6a4e,#c8a37e 45%,#a37f5c);box-shadow:inset -1px 0 2px #0005,0 1px 3px #0006}
      .mini-photo-winding::after{content:"";position:absolute;top:38%;width:34%;height:24%;border-radius:22%;background:linear-gradient(180deg,#fdfdfd,#d8dde1 70%,#b9c0c7);box-shadow:inset -1px 0 2px #0003,0 1px 3px #0006}
      .mini-photo-left .mini-photo-winding::before{right:100%}
      .mini-photo-left .mini-photo-winding::after{right:calc(100% + 18%)}
      .mini-photo-right .mini-photo-winding::before{left:100%}
      .mini-photo-right .mini-photo-winding::after{left:calc(100% + 18%)}
      .mini-photo-planned .mini-photo-winding{animation:none;outline:1.5px solid color-mix(in srgb,var(--filament) 42%,#fff);outline-offset:1px;filter:drop-shadow(0 0 3px color-mix(in srgb,var(--filament) 38%,#fff)) drop-shadow(0 0 1px #000c)}
      .mini-photo-active .mini-photo-winding{animation:mini-photo-blink 1.2s ease-in-out infinite;outline:2px solid var(--flow,#fff);outline-offset:1px}
      @keyframes mini-photo-blink{0%,100%{filter:brightness(1) drop-shadow(0 0 3px color-mix(in srgb,var(--filament) 30%,#fff)) drop-shadow(0 0 1px #000c)}50%{filter:brightness(1.35) drop-shadow(0 0 7px color-mix(in srgb,var(--filament) 30%,#fff)) drop-shadow(0 0 1px #000c)}}
      @media (prefers-reduced-motion:reduce){.mini-photo-active .mini-photo-winding{animation:none;filter:brightness(1.25) drop-shadow(0 0 6px color-mix(in srgb,var(--filament) 30%,#fff)) drop-shadow(0 0 1px #000c)}}
      .mini-status{color:var(--primary-color,#03a9f4);font-weight:700;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .mini-progress{font-size:34px;font-weight:800;line-height:1.05}
      .mini-eta{color:var(--secondary-text-color,#727272);font-size:13px;overflow-wrap:anywhere}
      .mini-remaining{display:flex;flex-wrap:wrap;column-gap:10px;color:var(--secondary-text-color,#727272);font-size:13px}
      .mini-remaining span{white-space:nowrap}
      .mini-temps{display:flex;flex-wrap:wrap;column-gap:10px;color:var(--secondary-text-color,#727272);font-size:13px}
      .mini-temps span{white-space:nowrap}
      .mini-spools{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:10px}
      .mini-spool{border:1px solid var(--divider-color,rgba(127,127,127,.35));border-radius:10px;padding:6px;display:grid;grid-template-columns:auto auto;align-items:center;column-gap:5px;min-width:0}
      .mini-spool b{font-size:13px}
      .mini-dot{width:12px;height:12px;border-radius:50%;background:var(--filament,#808080);border:1px solid rgba(127,127,127,.55);box-sizing:border-box}
      .mini-material{grid-column:1/-1;font-weight:600;font-size:11px;letter-spacing:-.2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .mini-spool small{grid-column:1/-1;color:var(--secondary-text-color,#727272);font-size:11.5px;min-height:14px;white-space:nowrap}
      .mini-spool.mini-active{border-color:var(--primary-color,#03a9f4);box-shadow:0 0 0 1px var(--primary-color,#03a9f4)}
      .mini-spool.mini-planned{border-color:var(--primary-color,#03a9f4)}.mini-spool.mini-planned .mini-dot{box-shadow:0 0 0 2px color-mix(in srgb,var(--filament) 30%,#fff)}.mini-spool.mini-active .mini-dot{box-shadow:0 0 0 2px color-mix(in srgb,var(--filament) 30%,#fff),0 0 7px color-mix(in srgb,var(--filament) 30%,#fff)}
      .mini-spool.mini-empty{opacity:.65}.mini-spool.mini-empty .mini-dot{visibility:hidden}.mini-spool.mini-pending-remove{border-color:#e0a23c}.mini-pending-label{grid-column:1/-1;font-style:normal;font-size:10px;line-height:1.25;color:#e0a23c;font-weight:650}
      .mini-number{display:inline-flex;flex-direction:column;align-items:center;gap:2px;line-height:1}
      /* v0.3.3-beta.20: same load/unload pill in the mini chip,
         full chip width so it reads at mobile size, plus ring on
         the reduced-photo spool. */
      .spool-action-pill{display:inline-flex;align-items:center;justify-content:center;gap:5px;box-sizing:border-box;padding:3px 6px;border-radius:999px;background:#10161ce8;border:1px solid color-mix(in srgb,var(--filament,#58c7f4) 55%,#fff);color:#fff;font-size:10px;font-weight:800;line-height:1.25;white-space:nowrap;box-shadow:0 2px 8px #0009;pointer-events:none}
      .spool-action-spinner{width:10px;height:10px;flex:none;border-radius:50%;border:2px solid #ffffff45;border-top-color:#fff;animation:spool-action-spin .8s linear infinite}
      @keyframes spool-action-spin{to{transform:rotate(360deg)}}
      .mini-action-pill{grid-column:1/-1;width:100%;margin-top:2px}
      .mini-spool.mini-action-process{border-color:color-mix(in srgb,var(--filament,#58c7f4) 65%,#fff);box-shadow:0 0 0 1px color-mix(in srgb,var(--filament,#58c7f4) 55%,transparent),0 0 8px color-mix(in srgb,var(--filament,#58c7f4) 35%,transparent)}
      .mini-photo-action-process .mini-photo-winding{animation:mini-photo-blink 1.2s ease-in-out infinite;outline:2px solid color-mix(in srgb,var(--filament) 30%,#fff);outline-offset:1px}
      .mini-photo-action-process::after{content:"";position:absolute;inset:-4px;border-radius:42%/6%;border:2px solid color-mix(in srgb,var(--filament) 30%,#fff);box-shadow:0 0 6px color-mix(in srgb,var(--filament) 35%,#fff);animation:mini-photo-action-pulse 1.6s ease-out infinite;pointer-events:none}
      @keyframes mini-photo-action-pulse{0%{opacity:.95;transform:scale(.96)}70%{opacity:0;transform:scale(1.14)}100%{opacity:0;transform:scale(1.14)}}
      @media (prefers-reduced-motion:reduce){.spool-action-spinner,.mini-photo-action-process .mini-photo-winding,.mini-photo-action-process::after{animation:none}.mini-photo-action-process::after{opacity:.9}}
      .spool-state-dot{display:inline-block;width:8px;height:8px;flex:none;border-radius:50%;box-sizing:border-box}
      .spool-state-dot.state-pending-remove{background:#f5821f;border:1px solid #b85c0d}
      
      .spool-state-dot.state-none{visibility:hidden;border:1px solid transparent;background:transparent}
      .spool-options{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:8px;padding:8px 10px;border:1px solid var(--divider-color,rgba(127,127,127,.35));border-radius:12px}
      .spool-options-title{font-size:12px;font-weight:650}
      .spool-options-buttons{display:inline-flex;flex-wrap:wrap;gap:6px;margin-left:auto}
      .spool-option-button{padding:7px 12px;border:1px solid var(--divider-color,rgba(127,127,127,.35));border-radius:10px;background:transparent;color:var(--primary-text-color,#212121);font:600 12px system-ui;cursor:pointer}
      .spool-option-button:disabled{opacity:.45;cursor:not-allowed}
      .mini-controls{display:flex;gap:8px;margin-top:10px}.mini-speed-controls{display:flex;align-items:center;gap:6px;margin-top:6px;flex-wrap:wrap}.mini-speed-label{font-size:11px;font-weight:650;color:var(--u1-muted,#666)}.mini-speed-buttons{display:flex;gap:5px;flex:1}.mini-speed-action{flex:1;border:1px solid var(--u1-line,#47637a);border-radius:9px;background:var(--u1-tile,#1a3449);color:var(--u1-text,#e9f6ff);padding:6px 2px;font:600 11px system-ui;cursor:pointer}.mini-speed-action.active{border-color:var(--u1-accent,#03a9d8);background:color-mix(in srgb,var(--u1-accent,#03a9d8) 22%,var(--u1-surface,#fff));cursor:default}.mini-speed-action.confirming{border-color:#d48b50;background:color-mix(in srgb,#d48b50 24%,var(--u1-surface,#fff))}.mini-speed-action:focus-visible{outline:2px solid var(--u1-accent,#03a9d8);outline-offset:2px}
      .mini-action{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:8px 4px;font-size:13px;white-space:nowrap;border-radius:10px;border:1px solid var(--divider-color,rgba(127,127,127,.35));background:transparent;color:var(--primary-text-color,#212121);font:inherit;font-weight:600;cursor:pointer}
      .mini-action span{line-height:0}.mini-action svg{width:16px;height:16px;fill:currentColor;display:block;flex:none}       .mini-action:disabled{opacity:.4;cursor:default}
      @media (max-width:380px){.mini-top{grid-template-columns:92px minmax(0,1fr)}.mini-photo-wrap{width:92px}.mini-progress{font-size:28px}}
      ${this.spoolPropertiesCss()}${this.beta28Css()}
    </style>
    <ha-card data-mini-card="true">
      ${headerHtml}
      <div class="mini-top">
        <div class="mini-photo-wrap mini-light-halo-${snapmakerLightLevel(this._hass,this.config)}" data-light-level="${snapmakerLightLevel(this._hass,this.config)}"><img class="mini-photo${offline||powerState==="off"?" off":""}" src="${SNAPMAKER_U1_PHOTO_CUTOUT}" alt="${this.esc(snapmakerV020Text("photoAlt",lang))}" draggable="false"><div class="mini-chamber-light" aria-hidden="true"></div>${miniPhotoSpools}</div>
        <div class="mini-info">
          <div class="mini-status" data-mini-status="${this.esc(statusSource)}">${this.esc(statusText)}</div>
          <div class="mini-progress">${progressValid?Math.round(progress)+" %":"—"}</div>
          ${detail}
          ${temps?`<div class="mini-temps">${temps}</div>`:""}
        </div>
      </div>
      <div class="mini-spools">${spools}</div>${this.multiBarHtml(lang,offline||powerState==="off",printing,paused)}${miniOptionsHtml}
      <div class="mini-controls">${controlsHtml}</div>${this.speedControlsHtml(lang,printing,paused,true)}
    </ha-card>${Number.isInteger(this._spoolPropertiesTool)?this.spoolPropertiesHtml(this._spoolPropertiesTool,lang):""}${this.multiDialogHtml(lang)}${this.spoolPickerHtml(lang)}`;
    for(const el of this.shadowRoot.querySelectorAll("[data-mini-spool]")){const i=Number(el.dataset.miniSpool);if(miniSpoolInfo[i]?.empty)continue;el.setAttribute("role","button");el.tabIndex=0;el.style.cursor="pointer";el.title=miniActionsOn?snapmakerText("Opciones de la bobina",lang,"Spool options"):snapmakerText("Ver propiedades de la bobina",lang,"View spool properties");const toggle=()=>{if(miniActionsOn){this._spoolOptionsTool=this._spoolOptionsTool===i?null:i;this.render();}else this.openSpoolProperties(i,lang);};el.addEventListener("click",toggle);el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();toggle();}});}
    this.bindSpoolOptions(lang);
    for(const button of this.shadowRoot.querySelectorAll("button.mini-action,button.mini-power-toggle")){
      button.addEventListener("click",async()=>{
        if(button.disabled||this._commandPending)return;
        if(button.dataset.miniAction==="power"){await this.togglePrinterPower(button,lang);return;}
        const item=controls.find(x=>x.key===button.dataset.miniAction);
        if(!item||!item.enabled||this.read(item.entity)==="unavailable")return;
        if(item.key==="cancel"&&!window.confirm(snapmakerText("¿Cancelar la impresión actual?",lang,"Cancel the current print?")))return;
        this._commandPending=true;button.disabled=true;
        try{await this._hass.callService("button","press",{entity_id:item.entity});}
        catch(error){console.error("Snapmaker U1 mini control failed",error);window.alert(snapmakerText("No se pudo ejecutar",lang,"Could not execute")+". "+snapmakerText("Revisa la conexión de la impresora.",lang,"Check the printer connection."));}
        finally{this._commandPending=false;}
      });
    }
    this.bindSpeedControls(lang);
  }
}

// Stable block IDs persist independently in each Lovelace card configuration.
const SNAPMAKER_BLOCK_DEFINITIONS=[
  {id:"header",es:"Estado y encendido",en:"Status and power",fr:"État et alimentation",de:"Status und Strom",it:"Stato e alimentazione",pt:"Estado e alimentação",nl:"Status en voeding",selectors:[".top"]},
  {id:"photo",es:"Imagen de la impresora",en:"Printer image",fr:"Image de l'imprimante",de:"Druckerbild",it:"Immagine stampante",pt:"Imagem da impressora",nl:"Printerafbeelding",selectors:[".u1-photo-wrap",".plate-status",".multi-bar"]},
  {id:"progress",es:"Progreso y temperaturas",en:"Progress and temperatures",fr:"Progression et températures",de:"Fortschritt und Temperaturen",it:"Avanzamento e temperature",pt:"Progresso e temperaturas",nl:"Voortgang en temperaturen",selectors:[".progress-top",".metrics"]},
  {id:"job",es:"Trabajo actual y avisos",en:"Current job and alerts",fr:"Impression en cours et alertes",de:"Aktueller Druck und Hinweise",it:"Stampa attuale e avvisi",pt:"Impressão atual e avisos",nl:"Huidige print en meldingen",selectors:[".job-summary",".printer-warnings"]},
  {id:"filament",es:"Filamento del trabajo",en:"Job filament",fr:"Filament de l'impression",de:"Druckfilament",it:"Filamento della stampa",pt:"Filamento da impressão",nl:"Printfilament",selectors:[".filament-check"]},
  {id:"energy",es:"Potencia, energía y costes",en:"Power, energy and costs",fr:"Puissance, énergie et coûts",de:"Leistung, Energie und Kosten",it:"Potenza, energia e costi",pt:"Potência, energia e custos",nl:"Vermogen, energie en kosten",selectors:[".electricity"]},
  {id:"charts",es:"Gráficos de impresión",en:"Print charts",fr:"Graphiques d'impression",de:"Druckdiagramme",it:"Grafici di stampa",pt:"Gráficos de impressão",nl:"Printgrafieken",selectors:[".energy-charts"]},
  {id:"controls",es:"Controles de impresión",en:"Print controls",fr:"Commandes d'impression",de:"Drucksteuerung",it:"Controlli di stampa",pt:"Controlos de impressão",nl:"Printbediening",selectors:[".printer-controls"]},
  {id:"camera",es:"Cámara en directo",en:"Live camera",fr:"Caméra en direct",de:"Live-Kamera",it:"Telecamera live",pt:"Câmara ao vivo",nl:"Live camera",selectors:[".camera-panel",".bed-detection"]},
  {id:"gui",es:"Pantalla de la impresora",en:"Printer screen",fr:"Écran de l'imprimante",de:"Druckerbildschirm",it:"Schermo stampante",pt:"Ecrã da impressora",nl:"Printerscherm",selectors:[".gui-screen"]},
  {id:"led",es:"Iluminación",en:"Lighting",fr:"Éclairage",de:"Beleuchtung",it:"Illuminazione",pt:"Iluminação",nl:"Verlichting",selectors:[".led-control"]},
  {id:"plate_map",es:"Mapa de placa",en:"Build-plate map",fr:"Carte du plateau",de:"Druckbett-Karte",it:"Mappa del piano",pt:"Mapa da mesa",nl:"Bouwplaatkaart",selectors:[".plate-map-panel"]},
  {id:"history",es:"Historial",en:"History",fr:"Historique",de:"Verlauf",it:"Cronologia",pt:"Histórico",nl:"Historie",selectors:[".history-panel"]},
  {id:"timelapses",es:"Timelapses",en:"Timelapses",fr:"Timelapses",de:"Zeitraffer",it:"Timelapse",pt:"Timelapses",nl:"Timelapses",selectors:[".timelapse-panel"]},
  {id:"console",es:"Consola Moonraker",en:"Moonraker console",fr:"Console Moonraker",de:"Moonraker-Konsole",it:"Console Moonraker",pt:"Consola Moonraker",nl:"Moonraker-console",selectors:[".console-panel"]},
  {id:"inventory",es:"Inventario Spoolman",en:"Spoolman inventory",fr:"Inventaire Spoolman",de:"Spoolman-Bestand",it:"Inventario Spoolman",pt:"Inventário Spoolman",nl:"Spoolman-voorraad",selectors:[".inventory"]}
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
    const details=document.createElement("details");
    details.className="group u1-block-editor";
    details.open=this._blockOrderOpen!==false;
    details.innerHTML='<summary></summary>';
    details.querySelector("summary").textContent=snapmakerText("Orden de bloques",lang,"Block order");
    details.addEventListener("toggle",()=>{this._blockOrderOpen=details.open;});
    const help=document.createElement("p");
    help.textContent=snapmakerText("Arrastra los seis puntos para cambiar el orden de los bloques completos. También puedes usar Alt + ↑/↓ o los botones de flecha. El orden se guarda en esta tarjeta.",lang,"Drag the six-dot handle to reorder complete blocks. Alt + ↑/↓ and arrow buttons also work. Order is saved in this card.");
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
      handle.title=snapmakerText("Arrastra para ordenar · Alt + flechas",lang,"Drag to reorder · Alt + arrows");
      handle.setAttribute("aria-label",(snapmakerText("Mover ",lang,"Move "))+(definition[lang]||definition.en));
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
      label.textContent=definition[lang]||definition.en;
      const up=document.createElement("button"),down=document.createElement("button");
      up.type=down.type="button";
      up.textContent="↑";down.textContent="↓";
      up.title=snapmakerText("Subir bloque",lang,"Move up");down.title=snapmakerText("Bajar bloque",lang,"Move down");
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
    const specs={printer_state:["sensor",["printer_state","printer_status"]],print_state:["sensor",["current_print_state","print_state"]],progress:["sensor",["progress"]],active_tool:["sensor",["active_tool"]],current_layer:["sensor",["current_layer"]],total_layers:["sensor",["total_layer"]],time_left:["sensor",["print_time_left","time_left"]],bed_temperature:["sensor",["bed_temperature"]],chamber_temperature:["sensor",["cavity_temp","chamber_temperature"]],filename:["sensor",["filename"]],print_eta:["sensor",["print_eta"]],thumbnail_camera:["camera",["thumbnail"]],live_camera:["camera",["case","live"]],exception_sensor:["binary_sensor",["exception"]],led_light_entity:["light",["led_cavity_led","snapmaker"]],update_available_sensor:["binary_sensor",["update_available_lava","update_available"]],firmware_entity:["sensor",["firmware_version","firmware"]],power_switch_entity:["switch",["impresora3d","impresora_3d","printer_power","snapmaker_u1_power","u1_power"]],pause_button:["button",["pause_print"]],resume_button:["button",["resume_print"]],cancel_button:["button",["cancel_print"]],emergency_button:["button",["emergency_stop"]],speed_factor_entity:["number",["speed_factor"]],power_sensor:["sensor",["energy_power","printer_power"]],daily_energy_sensor:["sensor",["energy_today","daily_energy"]],energy_sensor:["sensor",["energy_total"]],electricity_price_sensor:["sensor",["precio_kwh","electricity_price"]]};
    for(let i=0;i<4;i++){
      specs["extruder"+(i+1)+"_temperature"]=["sensor",["head_"+i+"_nozzle_temperature",i===0?"extruder_temperature":"extruder"+i+"_temperature"]];
      for(const [k,terms,domain] of [["present",["slot_"+i+"_filament_present_lava","e"+i+"_filament"],"binary_sensor"],["job_estimated",["slot_"+i+"_job_filament_estimated"],"sensor"],["color",["u1_t"+i+"_color_spoolman","slot_"+i+"_color_lava","e"+i+"_filament_info"],"sensor"],["weight",["u1_t"+i+"_peso","u1_t"+i+"_weight"],"sensor"],["material",["t"+i+"_filamento_display","slot_"+i+"_filament_lava","e"+i+"_filament_info"],"sensor"],["vendor",["slot_"+i+"_vendor_lava","e"+i+"_filament_info"],"sensor"],["nozzle_temp",["slot_"+i+"_recommended_nozzle_temperature_lava"],"sensor"],["drying_temp",["slot_"+i+"_drying_temperature_lava"],"sensor"],["official",["slot_"+i+"_official_spool_lava"],"binary_sensor"],["tag",["slot_"+i+"_tag_manufactured_lava"],"sensor"]])specs["tool"+i+"_"+k]=[domain,terms];
    }
    const printerIds=all.filter(id=>/snapmaker|lava/i.test(id));
    const prefixGroups=new Map();
    for(const id of printerIds){const m=id.match(/(?:snapmaker_u1|u1)_[a-z0-9_]+/i);if(m){const prefix=m[0].replace(/_(?:despacho|office|printer|impresora)$/i,"");prefixGroups.set(prefix,(prefixGroups.get(prefix)||0)+1);}}
    const candidates={};const ambiguous=[];const detected={};
    for(const [key,[domain,terms]] of Object.entries(specs)){
      const matches=all.filter(id=>id.startsWith(domain+".")&&terms.some(t=>id.includes(t)));
      const scoped=matches.filter(id=>/snapmaker|lava|spoolman|u1_/i.test(id));
      const pool=scoped.length?scoped:matches;
      const ranked=pool.map(id=>({id,score:(/snapmaker|lava|u1_/i.test(id)?5:0)+(id.includes("snapmaker_u1")?3:0)+(terms.some(t=>id.endsWith(t))?2:0)-(key==="time_left"&&/slicer|estimate/.test(id)?4:0)})).sort((a,b)=>b.score-a.score);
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
    const tr=(esText,enText)=>snapmakerText(esText,lang,CARD_WIZARD_EXTRA_I18N[lang]?.[esText]||CARD_WIZARD_I18N[lang]?.[esText]||enText);
    const steps=[
      {title:tr("1. Impresora","1. Printer"),desc:tr("Selecciona las entidades principales para mostrar el estado de la Snapmaker U1.","Select the main entities to display your Snapmaker U1 status."),fields:[["printer_state",tr("Estado de la impresora","Printer status")],["print_state",tr("Estado de impresión","Print status")],["progress",tr("Progreso (%)","Progress (%)")],["active_tool",tr("Cabezal activo (T0–T3)","Active toolhead (T0–T3)")],["power_switch_entity",tr("Interruptor de alimentación","Power switch")]]},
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
        ["chamber_temperature","Temperatura interior"],["filename","Archivo de impresión"],["print_eta","Hora de finalización"],["thumbnail_camera","Cámara de miniatura"],["exception_sensor","Sensor de errores"],["led_light_entity","Luz LED de la impresora"],["update_available_sensor","Actualización disponible (Lava)"],["firmware_entity","Entidad de firmware (opcional)"],["power_sensor","Potencia eléctrica (W)"],["daily_energy_sensor","Consumo diario (kWh)"],["energy_sensor","Energía acumulada (kWh)"]
      ]],
      ["Controles de impresión", [["pause_button","Botón de pausa"],["resume_button","Botón de reanudación"],["cancel_button","Botón de cancelar"],["emergency_button","Botón de emergencia"],["speed_factor_entity","Factor de velocidad (opcional)"],["bed_detection_entity","Entidad de detección de bandeja (opcional)"],["bed_check_script","Script de comprobación de bandeja (opcional)"],["bed_inspection_camera","Cámara extra superior de inspección de placa (opcional)"]]],
      ["Presencia de filamento", [0,1,2,3].flatMap(i=>[["tool"+i+"_present","Filamento presente en T"+i],["tool"+i+"_head_present","Filamento en cabezal T"+i]])],
      ["Temperaturas de los cabezales",[0,1,2,3].map(i=>["extruder"+(i+1)+"_temperature","Temperatura T"+i])],
      ...[0,1,2,3].map(i=>["Bobina T"+i,[
        ["tool"+i+"_color","Color del filamento"],
        ["tool"+i+"_weight","Peso del filamento"],
        ["tool"+i+"_material","Material"],
        ["tool"+i+"_vendor","Marca del filamento"],
        ["tool"+i+"_nozzle_temp","Temperatura de extrusor recomendada"],
        ["tool"+i+"_drying_temp","Temperatura de secado"],
        ["tool"+i+"_official","Bobina oficial"],
        ["tool"+i+"_job_estimated","Filamento previsto para el trabajo"],
        ["tool"+i+"_tag",snapmakerSpoolText("tagEntity",cardLanguage(this._config,this._hass))]
      ]])
    ];
    const lang=cardLanguage(this._config,this._hass);
    const style=`<style>:host{display:block;color:var(--primary-text-color)}.group{border:1px solid var(--divider-color);border-radius:12px;padding:12px;margin:12px 0}.group summary{cursor:pointer;font-size:15px;font-weight:650;padding:4px 0;list-style-position:inside}.group[open] summary{margin-bottom:12px}h3{font-size:15px;margin:0 0 12px}label{display:block;font-size:13px;margin:10px 0 5px}ha-entity-picker{display:block;width:100%}input{width:100%;box-sizing:border-box;padding:10px;border:1px solid var(--divider-color);border-radius:8px;background:var(--card-background-color);color:var(--primary-text-color)}p{font-size:12px;color:var(--secondary-text-color)}</style>`;
    this.shadowRoot.innerHTML=style+`<label for="snapmaker-card-title">${snapmakerText("Nombre de la tarjeta",lang,"Card name")}</label><input id="snapmaker-card-title" type="text" placeholder="" value="${String(this._config.title||"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}">`+sections.map(([title,fields],index)=>`<details class="group" data-editor-group="${index}" ${this._openGroups?.has(String(index))?"open":""}><summary>${title}</summary>${fields.map(([key,label])=>`<label>${label}</label><ha-entity-picker data-key="${key}" allow-custom-entity></ha-entity-picker>`).join("")}</details>`).join("")+`<details class="group" data-editor-group="spoolman" ${this._openGroups?.has("spoolman")?"open":""}><summary>Spoolman (opcional)</summary><p>${snapmakerSpoolText("spoolmanHelp",lang)}</p>${[0,1,2,3].map(i=>`<label>Bobina T${i} · ID de Spoolman</label><input data-spool="${i}" type="number" min="1" step="1" placeholder="Sin Spoolman"></input>`).join("")}</details>`;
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
    const extra=document.createElement("details");extra.className="group";extra.innerHTML='<summary>Visualización y electricidad</summary><label>Modo de tarjeta</label><select data-display><option value="full">Completo</option><option value="compact">Compacto</option></select><label>Estilo de imagen de la impresora</label><select data-image-style><option value="photo">Foto dinámica (nueva)</option><option value="classic">Diagrama clásico (antigua)</option></select><label>Fondo de la imagen de la impresora</label><select data-photo-bg><option value="auto">Automático (fondo de HA)</option><option value="dark">Oscuro</option><option value="light">Claro</option></select><label>Origen del precio eléctrico</label><select data-price-mode><option value="sensor">Sensor de Home Assistant</option><option value="fixed">Precio fijo</option></select><div data-sensor-row><label>Sensor de precio (€/kWh)</label><ha-entity-picker data-price-sensor allow-custom-entity></ha-entity-picker></div><div data-fixed-row><label>Precio fijo (€/kWh)</label><input data-rate type="number" min="0" step="0.0001" placeholder="0.0753"></input></div>';
    extra.dataset.editorGroup="electricity";extra.open=this._openGroups?.has("electricity")??false;this.shadowRoot.appendChild(extra);
    const display=extra.querySelector("[data-display]");display.value=this._config.display_mode||"full";display.addEventListener("change",()=>this.change("display_mode",display.value));
    const imageStyle=extra.querySelector("[data-image-style]");imageStyle.value=this._config.printer_image_style==="classic"?"classic":"photo";imageStyle.addEventListener("change",()=>this.change("printer_image_style",imageStyle.value));
    const photoBg=extra.querySelector("[data-photo-bg]");photoBg.value=["dark","light","auto"].includes(this._config.printer_image_background)?this._config.printer_image_background:"auto";photoBg.addEventListener("change",()=>this.change("printer_image_background",photoBg.value));
    const mode=extra.querySelector("[data-price-mode]");mode.value=this._config.electricity_price_mode||"sensor";
    const sensorPicker=extra.querySelector("[data-price-sensor]");sensorPicker.hass=this._hass;sensorPicker.value=this._config.electricity_price_sensor||"";
    sensorPicker.addEventListener("value-changed",ev=>{if(ev.detail?.value!==undefined)this.change("electricity_price_sensor",ev.detail.value);});
    const syncPriceFields=()=>{extra.querySelector("[data-sensor-row]").hidden=mode.value!=="sensor";extra.querySelector("[data-fixed-row]").hidden=mode.value!=="fixed";};
    mode.addEventListener("change",()=>{this.change("electricity_price_mode",mode.value);syncPriceFields();});syncPriceFields();
    const rateInput=extra.querySelector("[data-rate]");rateInput.value=this._config.electricity_price??"";rateInput.addEventListener("change",()=>this.change("electricity_price",rateInput.value===""?null:Number(rateInput.value)));
    for(const [key,label] of [["show_unload_buttons","Acciones de bobina al tocarla (cargar/descargar)"],["show_bed_detection","Mostrar detección de bandeja"],["show_controllable_screen","Mostrar pantalla controlable (experimental)"],["led_full_on_power_on","Luz al 100% al encender la impresora"],["show_light_halo","Halo de luz en la imagen de la impresora"],["show_power_button","Mostrar botón de encendido/apagado"],["show_speed_controls","Mostrar controles de velocidad"],["show_plate_map","Mostrar mapa de placa"],["show_history","Mostrar historial y archivos"],["show_timelapses","Mostrar timelapses"],["show_console","Mostrar consola Moonraker"],["show_firmware","Mostrar versión de firmware"],["camera_open_default","Cámara abierta por defecto"],["gui_open_default","Mostrar pantalla al iniciar"],["show_energy","Mostrar potencia, energía y costes"],["show_print_charts","Mostrar gráficos de impresión"],["charts_open_default","Gráficos abiertos por defecto"],["chart_power","Gráfico: potencia (W)"],["chart_energy","Gráfico: energía (kWh)"],["chart_cost","Gráfico: coste eléctrico (€)"]]){
      const row=document.createElement("label");
      row.style.cssText="display:flex;align-items:center;gap:10px;margin:10px 0;padding:12px;border:1px solid var(--divider-color);border-radius:10px";
      const checkbox=document.createElement("input");checkbox.type="checkbox";checkbox.style.width="auto";checkbox.checked=key==="show_controllable_screen"?snapmakerControllableScreenEnabled(this._config,this._hass):["show_unload_buttons","show_power_button","show_speed_controls","show_plate_map","show_history","show_timelapses","show_console","show_firmware","led_full_on_power_on","show_light_halo","show_energy","show_print_charts","charts_open_default","chart_power","chart_energy","chart_cost"].includes(key)?this._config[key]!==false:this._config[key]===true;
      checkbox.addEventListener("change",()=>this.change(key,checkbox.checked));
      row.append(checkbox,document.createTextNode(key==="show_controllable_screen"?snapmakerScreenText("toggle",lang):key==="show_plate_map"?snapmakerPlateText("toggle",lang):key==="show_history"?snapmakerHistoryText("toggle",lang):key==="show_timelapses"?snapmakerTimelapseText("toggle",lang):key==="show_console"?snapmakerConsoleText("toggle",lang):snapmakerText(label,lang)));this.shadowRoot.appendChild(row);
    }
    const chartEditor=document.createElement("details");
    chartEditor.className="group";
    chartEditor.open=this._chartEditorOpen===true;
    chartEditor.addEventListener("toggle",()=>{this._chartEditorOpen=chartEditor.open;});
    chartEditor.innerHTML='<summary>'+snapmakerText("Gráficos personalizados y orden",lang)+'</summary><div data-chart-rows></div><div data-chart-actions></div><p style="color:var(--secondary-text-color);font-size:12px;margin:10px 2px 0">'+snapmakerText("Hasta 8 gráficos. Las entidades numéricas se registran mientras la tarjeta esté abierta.",lang)+'</p>';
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
        label.textContent=snapmakerText("Gráfico ",lang,"Chart ")+(index+1);
        top.appendChild(label);
        top.appendChild(iconButton("mdi:arrow-up",snapmakerText("Subir",lang,"Move up"),()=>{const next=getItems();[next[index],next[index-1]]=[next[index-1],next[index]];saveItems(next);},index===0));
        top.appendChild(iconButton("mdi:arrow-down",snapmakerText("Bajar",lang,"Move down"),()=>{const next=getItems();[next[index],next[index+1]]=[next[index+1],next[index]];saveItems(next);},index===items.length-1));
        top.appendChild(iconButton("mdi:delete-outline",snapmakerText("Eliminar gráfico",lang,"Delete chart"),()=>saveItems(getItems().filter((_,i)=>i!==index))));
        row.appendChild(top);
        const presets={power:snapmakerText("Potencia",lang,"Power"),energy:snapmakerText("Energía",lang,"Energy"),cost:snapmakerText("Coste",lang,"Cost")};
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
        customButton.type="button";customButton.textContent=snapmakerText("Entidad HA",lang,"HA entity");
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
        picker.hass=this._hass;picker.label=snapmakerText("Entidad de Home Assistant",lang,"Home Assistant entity");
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
      add.textContent=snapmakerText("Añadir gráfico",lang,"Add chart");
      add.style.cssText="margin-top:8px";
      add.disabled=items.length>=8;
      add.addEventListener("click",()=>{const current=getItems();if(current.length>=8)return;const available=["power","energy","cost"].find(id=>!current.includes(id));const sensor=Object.keys(this._hass?.states||{}).find(id=>id.startsWith("sensor.")&&!current.includes(id)&&Number.isFinite(Number(this._hass.states[id].state)));saveItems([...current,available||sensor||"sensor.unknown"]);});
      actions.appendChild(add);
    };
    drawItems();
    // Live cameras list editor (beta.20): add/remove cameras with
    // an optional name each. Saves live_cameras plus live_camera
    // (first camera) so older card versions keep working.
    const cameraEditor=document.createElement("details");
    cameraEditor.className="group";
    cameraEditor.dataset.editorGroup="cameras";
    cameraEditor.open=this._openGroups?.has("cameras")??false;
    cameraEditor.addEventListener("toggle",()=>{if(!this._openGroups)this._openGroups=new Set();if(cameraEditor.open)this._openGroups.add("cameras");else this._openGroups.delete("cameras");});
    const camLang=cardLanguage(this._config,this._hass);
    cameraEditor.innerHTML='<summary>'+snapmakerV020Text("liveCameras",camLang)+'</summary><div data-camera-rows></div><div data-camera-suggestions></div><div data-camera-actions></div>';
    this.shadowRoot.appendChild(cameraEditor);
    // Printer screen has its own editor section (beta.6), separate
    // from Live cameras: detected Ingress touch screen and screen
    // camera options, source choice and the GUI camera entity.
    if(!String(this._config.type||"").includes("mini-card")){
      const screenEditor=document.createElement("details");
      screenEditor.className="group";
      screenEditor.dataset.editorGroup="printer-screen";
      screenEditor.open=this._openGroups?.has("printer-screen")??false;
      screenEditor.addEventListener("toggle",()=>{if(!this._openGroups)this._openGroups=new Set();if(screenEditor.open)this._openGroups.add("printer-screen");else this._openGroups.delete("printer-screen");});
      screenEditor.innerHTML='<summary>'+snapmakerText("Pantalla de la impresora",camLang,"Printer screen")+'</summary>';
      const ingressEnabled=snapmakerControllableScreenEnabled(this._config,this._hass);
      const configuredTouch=String(this._config.touch_screen_url||"").trim();
      const configuredIntegration=String(this._config.integration_proxy_base||"").trim();
      const integrationBases=snapmakerIntegrationProxyBases(this._hass);
      const integrationBase=snapmakerEffectiveIntegrationProxyBase(this._config,this._hass);
      const validTouch=/^\/[A-Za-z0-9._~!$&'()*+,;=:@%/-]*$/.test(configuredTouch)
        &&!configuredTouch.startsWith("//")?configuredTouch:"";
      const integrationInUse=Boolean(integrationBase)&&(!validTouch||snapmakerIsLegacyIngressTouchUrl(validTouch));
      const help=document.createElement("p");
      help.textContent=snapmakerScreenText(integrationInUse?"helpIntegration":ingressEnabled?"help":"parkedHelp",camLang);
      screenEditor.appendChild(help);
      const ingressCandidates=snapmakerIngressTouchCandidates(this._hass);
      const guiCandidates=snapmakerGuiCameraCandidates(this._hass);
      const detectedTouch=ingressCandidates.length===1?ingressCandidates[0].url:"";
      const effectiveTouch=integrationInUse?integrationBase+"screen/":validTouch||detectedTouch;
      const status=document.createElement("p");
      status.dataset.screenDetectedOptions="";
      const cameraState=this._config.gui_camera&&this._hass?.states?.[this._config.gui_camera]?this._config.gui_camera:(guiCandidates[0]?.entity||"");
      status.textContent=snapmakerText("Opciones detectadas",camLang,"Detected options")+": "+
        (ingressEnabled?snapmakerScreenText("control",camLang)+" "+
        (effectiveTouch?effectiveTouch+" · "+snapmakerText("detectada",camLang,"detected"):snapmakerText("no detectada",camLang,"not detected")):
        (cameraState?cameraState+" · "+snapmakerText("detectada",camLang,"detected"):snapmakerText("no detectada",camLang,"not detected")));
      screenEditor.appendChild(status);
      const chip=(text,fn)=>{
        const button=document.createElement("button");
        button.type="button";
        button.style.cssText="display:block;margin:4px 0 10px;padding:7px 12px;border:1px solid var(--primary-color);border-radius:999px;background:transparent;color:var(--primary-color);cursor:pointer;font-size:12px";
        button.textContent="✨ "+text+" · "+snapmakerText("Usar esta opción",camLang,"Use this option");
        button.addEventListener("click",fn);
        screenEditor.appendChild(button);
      };
      const screenParked=this._config.show_controllable_screen===false
        ||this._config.show_ingress_touch_screen===false;
      if(!screenParked&&integrationBases.length>1
        &&!snapmakerConfiguredIntegrationProxyBase(this._config)){
        for(const base of integrationBases){
          chip(base,()=>{
            const config={...this._config,integration_proxy_base:base,printer_screen_source:"control",show_controllable_screen:true};
            this._config=config;
            this.dispatchEvent(new CustomEvent("config-changed",{detail:{config},bubbles:true,composed:true}));
            this.render();
          });
        }
      }
      for(const candidate of ingressEnabled&&!integrationInUse?ingressCandidates:[]){
        if(candidate.url===configuredTouch)continue;
        chip(candidate.title+" · "+candidate.url,()=>{
          const config={...this._config,touch_screen_url:candidate.url,printer_screen_source:"control",show_controllable_screen:true};
          this._config=config;
          this.dispatchEvent(new CustomEvent("config-changed",{detail:{config},bubbles:true,composed:true}));
          this.render();
        });
      }
      for(const candidate of ingressEnabled?[]:guiCandidates){
        if(candidate.entity===this._config.gui_camera)continue;
        chip(candidate.name+" · "+candidate.entity,()=>{
          const config={...this._config,gui_camera:candidate.entity,printer_screen_source:"camera"};
          this._config=config;
          this.dispatchEvent(new CustomEvent("config-changed",{detail:{config},bubbles:true,composed:true}));
          this.render();
        });
      }
      const guiLabel=document.createElement("label");
      guiLabel.textContent=snapmakerText("Pantalla GUI de la impresora",camLang,"Printer GUI screen");
      const guiPicker=document.createElement("ha-entity-picker");
      guiPicker.dataset.key="gui_camera";
      guiPicker.includeDomains=["camera"];
      guiPicker.allowCustomEntity=true;
      if(!ingressEnabled)screenEditor.append(guiLabel,guiPicker);
      const touchLabel=document.createElement("label");
      touchLabel.textContent=snapmakerScreenText("path",camLang);
      const touchInput=document.createElement("input");
      touchInput.dataset.touchScreenUrl="";touchInput.type="text";
      touchInput.placeholder=detectedTouch||"/api/ingress/<panel>/screen/";
      touchInput.value=configuredTouch;
      touchInput.addEventListener("change",()=>this.change("touch_screen_url",touchInput.value.trim()));
      if(ingressEnabled)screenEditor.append(touchLabel,touchInput);
      const integrationLabel=document.createElement("label");
      integrationLabel.textContent=snapmakerScreenText("integrationPath",camLang);
      const integrationInput=document.createElement("input");
      integrationInput.dataset.integrationProxyBase="";integrationInput.type="text";
      integrationInput.placeholder=integrationBase||"/api/snapmaker_u1_sergey08/<entry_id>/";
      integrationInput.value=configuredIntegration;
      integrationInput.addEventListener("change",()=>this.change("integration_proxy_base",integrationInput.value.trim()));
      screenEditor.append(integrationLabel,integrationInput);
      const ratioLabel=document.createElement("label");
      ratioLabel.textContent=snapmakerText("Altura de la pantalla táctil (%)",camLang,"Touch screen height (%)");
      const ratioInput=document.createElement("input");
      ratioInput.dataset.touchScreenAspectRatio="";ratioInput.type="number";
      ratioInput.min="20";ratioInput.max="200";ratioInput.step="1";
      ratioInput.value=this._config.touch_screen_aspect_ratio||60;
      ratioInput.addEventListener("change",()=>this.change("touch_screen_aspect_ratio",Number(ratioInput.value)||""));
      
      this.shadowRoot.appendChild(screenEditor);
    }
    const saveCameras=list=>{
      const config={...this._config};
      const clean=list.filter(cam=>/^camera\.[a-z0-9_]+$/i.test(cam.entity||""));
      if(clean.length){
        config.live_cameras=clean.map(cam=>cam.name?{entity:cam.entity,name:cam.name}:cam.entity);
        config.live_camera=clean[0].entity;
      }else{delete config.live_cameras;delete config.live_camera;}
      this._config=config;
      this.dispatchEvent(new CustomEvent("config-changed",{detail:{config},bubbles:true,composed:true}));
      drawCameras();
    };
    const drawCameras=()=>{
      const container=cameraEditor.querySelector("[data-camera-rows]");
      container.replaceChildren();
      const items=snapmakerLiveCameras(this._config);
      if(this._pendingCameraRow)items.push({entity:"",name:""});
      items.forEach((cam,index)=>{
        const row=document.createElement("div");
        row.style.cssText="padding:8px 10px;margin:6px 0;border:1px solid var(--divider-color);border-radius:12px;background:var(--card-background-color)";
        const picker=document.createElement("ha-entity-picker");
        picker.style.cssText="display:block;width:100%";
        picker.hass=this._hass;
        picker.label=snapmakerV020Text("liveCameras",camLang)+" "+(index+1);
        picker.value=cam.entity||"";
        picker.includeDomains=["camera"];
        picker.allowCustomEntity=true;
        picker.addEventListener("value-changed",ev=>{
          const value=ev.detail?.value;
          if(value===undefined)return;
          this._pendingCameraRow=false;
          const next=snapmakerLiveCameras(this._config);
          if(index<next.length)next[index]={...next[index],entity:value};
          else if(value)next.push({entity:value,name:""});
          saveCameras(next);
        });
        row.appendChild(picker);
        const nameRow=document.createElement("div");
        nameRow.style.cssText="display:flex;align-items:center;gap:8px;margin-top:6px";
        const nameInput=document.createElement("input");
        nameInput.type="text";
        nameInput.placeholder=snapmakerV020Text("cameraName",camLang);
        nameInput.value=cam.name||"";
        nameInput.style.cssText="flex:1;min-width:0;padding:9px;border:1px solid var(--divider-color);border-radius:9px;background:var(--card-background-color);color:var(--primary-text-color)";
        nameInput.addEventListener("change",()=>{
          const next=snapmakerLiveCameras(this._config);
          if(index>=next.length)return;
          next[index]={...next[index],name:nameInput.value.trim()};
          saveCameras(next);
        });
        const remove=document.createElement("button");
        remove.type="button";
        remove.textContent="✕";
        remove.title=snapmakerV020Text("removeCamera",camLang);
        remove.setAttribute("aria-label",remove.title);
        remove.style.cssText="flex:0 0 36px;height:36px;cursor:pointer;border:1px solid var(--divider-color);border-radius:8px;background:var(--card-background-color);color:var(--primary-text-color)";
        remove.addEventListener("click",()=>{
          this._pendingCameraRow=false;
          const next=snapmakerLiveCameras(this._config);
          next.splice(index,1);
          saveCameras(next);
        });
        nameRow.append(nameInput,remove);
        row.appendChild(nameRow);
        container.appendChild(row);
      });
      // Suggestions: cameras available in HA not yet in the list.
      const suggestions=cameraEditor.querySelector("[data-camera-suggestions]");
      suggestions.replaceChildren();
      const listed=new Set(snapmakerLiveCameras(this._config).map(cam=>cam.entity));
      for(const id of Object.keys(this._hass?.states||{}).filter(id=>id.startsWith("camera.")&&!listed.has(id)).sort()){
        const chip=document.createElement("button");
        chip.type="button";
        chip.style.cssText="display:inline-block;margin:4px 6px 4px 0;padding:7px 12px;border:1px solid var(--primary-color);border-radius:999px;background:transparent;color:var(--primary-color);cursor:pointer;font-size:12px";
        chip.textContent="✨ "+(this._hass.states[id]?.attributes?.friendly_name||id)+" · "+snapmakerV020Text("addCamera",camLang);
        chip.addEventListener("click",()=>{this._pendingCameraRow=false;saveCameras([...snapmakerLiveCameras(this._config),{entity:id,name:""}]);});
        suggestions.appendChild(chip);
      }
      const actions=cameraEditor.querySelector("[data-camera-actions]");
      actions.replaceChildren();
      const add=document.createElement("ha-button");
      add.textContent=snapmakerV020Text("addCamera",camLang);
      add.style.cssText="margin-top:8px";
      add.addEventListener("click",()=>{this._pendingCameraRow=true;drawCameras();});
      actions.appendChild(add);
    };
    drawCameras();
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
if (!customElements.get("snapmaker-u1-mini-card")) customElements.define("snapmaker-u1-mini-card",SnapmakerU1MiniCard);
// Unique aliases for dashboards that also load another Snapmaker U1
// card registering the legacy names above. A custom element class can
// only be registered once, so each alias is a distinct subclass with
// exactly the same behaviour, editor and configuration. The legacy
// names stay registered for existing dashboards.
class SnapmakerU1CardSergey08 extends SnapmakerU1Card {}
class SnapmakerU1MiniCardSergey08 extends SnapmakerU1MiniCard {}
if (!customElements.get("snapmaker-u1-card-sergey08")) customElements.define("snapmaker-u1-card-sergey08",SnapmakerU1CardSergey08);
if (!customElements.get("snapmaker-u1-mini-card-sergey08")) customElements.define("snapmaker-u1-mini-card-sergey08",SnapmakerU1MiniCardSergey08);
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
const SNAPMAKER_MINI_PICKER_DESCRIPTIONS = {
  en: "Compact Snapmaker U1 mini card: printer photo, status, progress, ETA, temperatures, spools and pause/stop.",
  es: "Mini tarjeta compacta Snapmaker U1: foto de la impresora, estado, progreso, fin estimado, temperaturas, bobinas y pausa/parada.",
  fr: "Mini carte compacte Snapmaker U1 : photo de l'imprimante, état, progression, fin estimée, températures, bobines et pause/arrêt.",
  de: "Kompakte Snapmaker U1 Mini-Karte: Druckerfoto, Status, Fortschritt, voraussichtliches Ende, Temperaturen, Spulen und Pause/Stopp.",
  it: "Mini scheda compatta Snapmaker U1: foto della stampante, stato, avanzamento, fine prevista, temperature, bobine e pausa/stop.",
  pt: "Mini cartão compacto Snapmaker U1: foto da impressora, estado, progresso, conclusão prevista, temperaturas, bobinas e pausa/paragem.",
  nl: "Compacte Snapmaker U1-mini-kaart: printerfoto, status, voortgang, verwacht einde, temperaturen, spoelen en pauze/stop."
};
function snapmakerPickerLanguage() {
  const root = document.querySelector("home-assistant");
  const uiLanguage = root?.hass?.language || document.documentElement.lang || navigator.language || "en";
  const code = String(uiLanguage).toLowerCase().split(/[-_]/)[0];
  return Object.hasOwn(SNAPMAKER_PICKER_DESCRIPTIONS, code) ? code : "en";
}
window.customCards = window.customCards || [];
// Only claim a legacy picker entry when this bundle actually won that
// element name. If another card registered it first, its picker entry
// is left alone and this card is added by its sergey08 alias in YAML;
// aliases deliberately get no picker entries, to avoid duplicates.
const snapmakerOwnsLegacyCard = customElements.get("snapmaker-u1-card") === SnapmakerU1Card;
const snapmakerOwnsLegacyMiniCard = customElements.get("snapmaker-u1-mini-card") === SnapmakerU1MiniCard;
const snapmakerPickerInfo = {
  type: "snapmaker-u1-card",
  name: "Snapmaker U1 Card (sergey08)",
  description: SNAPMAKER_PICKER_DESCRIPTIONS[snapmakerPickerLanguage()],
  preview: true,
  documentationURL: "https://github.com/sergey08/snapmaker-u1-card"
};
const snapmakerPickerIndex = window.customCards.findIndex(card => card.type === snapmakerPickerInfo.type);
if (snapmakerOwnsLegacyCard) {
  if (snapmakerPickerIndex === -1) window.customCards.push(snapmakerPickerInfo);
  else Object.assign(window.customCards[snapmakerPickerIndex], snapmakerPickerInfo);
}
const snapmakerMiniPickerInfo = {
  type: "snapmaker-u1-mini-card",
  name: "Snapmaker U1 Mini Card (sergey08)",
  description: SNAPMAKER_MINI_PICKER_DESCRIPTIONS[snapmakerPickerLanguage()],
  preview: true,
  documentationURL: "https://github.com/sergey08/snapmaker-u1-card"
};
const snapmakerMiniPickerIndex = window.customCards.findIndex(card => card.type === snapmakerMiniPickerInfo.type);
if (snapmakerOwnsLegacyMiniCard) {
  if (snapmakerMiniPickerIndex === -1) window.customCards.push(snapmakerMiniPickerInfo);
  else Object.assign(window.customCards[snapmakerMiniPickerIndex], snapmakerMiniPickerInfo);
}
