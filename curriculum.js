/* ArabKuest: prerequisites, guided instruction and cumulative practice.
   IDs of published questions are retained for existing learner histories. */
const ARAB_PATH=[
 ['beginner','Principiante · bases',['b1','g01','g02','b2','b3','g03','g04','g05','g06','g10','b4','g11','g07','g08','g09']],
 ['elementary','Elemental · frases',['g15','g16','g12','g20','i1','i2','i3','g13','g14','g33','i4','r1','r2','r3','r10','r11','r12']],
 ['intermediate','Intermedio · gramática aplicada',['g17','g18','g19','g29','g30','g34','g36','r4','r5','r13','r14','r15']],
 ['advanced','Avanzado · análisis y morfología',['g21','g22','g23','g24','a3','g25','g26','g27','g28','g31','g32','g35','g37','g38','a1','a2','a4','r6','r7','r8','r9','r16','r17','r18']]
];
const ARAB_REQ={
 b1:[],g01:['b1'],g02:['g01'],b2:['g01'],b3:['g01'],g03:['g01'],g04:['g03'],g05:['g01'],g06:['g04'],g10:['g05'],b4:['g06','g10'],g11:['g01','g03'],g07:['g11','g04'],g08:['g11'],g09:['g03','g08'],
 g15:['g05'],g16:['g05','g15'],g12:['g11','g15'],g20:['g06'],i1:['g16','g12'],i2:['b2','g16','g20'],i3:['g08','g20'],g13:['g11','g09'],g14:['g11'],g33:['g14','g04','g06'],i4:['g09','g10','g14'],r1:['g12','g04'],r2:['g07','g08','g15'],r3:['g12','g08','g20'],r10:['g12','g08'],r11:['g07','g33'],r12:['g09','g12','g20'],
 g17:['g16','g01'],g18:['g17','g15'],g19:['g07','g11'],g29:['g17'],g30:['g17'],g34:['g04','g09','g08'],g36:['g09','g12'],r4:['g18','g19','g09','g10'],r5:['g17','g18','g19','g04'],r13:['g10','g18','g12'],r14:['g13','g14','g18'],r15:['g19','g18','g36'],
 g21:['g15'],g22:['g21','g16'],g23:['g22'],g24:['g22'],a3:['g21','g23','g24'],g25:['g10','g12'],g26:['g12','g04'],g27:['g15','g16','g12'],g28:['g21','g16'],g31:['g09','g11'],g32:['g17','g13','g14'],g35:['g24','g12'],g37:['g17'],g38:['g04','g21'],a1:['g20','g12','g19'],a2:['g09','g19','g37'],a4:['g17','g27','g07','g08'],r6:['g19','g25','g34','g10'],r7:['g27','g26','g08'],r8:['g25','g09','g16'],r9:['g21','g12'],r16:['g22','g10','g36'],r17:['g30','g37','g10'],r18:['g25','g22','g21']
};
// Each grammar topic has a plain-language introduction and a worked example.
const ARAB_TEACH={
 b1:['Las letras se leen de derecha a izquierda. Sus puntos distinguen letras parecidas.','ب ت ث · ج ح خ','ب: un punto abajo; ت: dos arriba; ث: tres arriba. ج: un punto abajo; ح: ninguno; خ: uno arriba. م mīm, س sīn, ل lām y ن nūn. د dāl no se une a la letra siguiente.'],
 g01:['Los signos pequeños indican cómo pronunciar la letra.','بَ · بِ · بُ · بْ · بّ','ba (fatḥa), bi (kasra), bu (ḍamma), b sin vocal (sukūn), bb (shadda). Las vocales largas se escriben normalmente con ا، ي، و.'],
 g02:['Distingue una consonante de una vocal larga.','سَأَلَ · بَابٌ','En سَأَلَ (preguntó), la hamza ء es un breve cierre de la garganta. En بَابٌ (puerta), el alif alarga la a.'],
 b2:['Aprende fórmulas completas antes de construir frases.','مَرْحَبًا · شُكْرًا · عَفْوًا','Hola, gracias, de nada. كَيْفَ حَالُكَ؟ = ¿cómo estás? السَّلَامُ عَلَيْكُمْ → وَعَلَيْكُمُ السَّلَامُ. مَعَ السَّلَامَةِ = adiós; شُكْرًا جَزِيلًا = muchas gracias.'],
 b3:['Números del uno al cinco y tres colores.','وَاحِدٌ · اِثْنَانِ · ثَلَاثَةٌ · أَرْبَعَةٌ · خَمْسَةٌ','Uno, dos, tres, cuatro, cinco. أَحْمَرُ rojo; أَخْضَرُ verde; أَزْرَقُ azul.'],
 g03:['El artículo ال convierte «un» en «el/la».','بَابٌ → الْبَابُ · شَمْسٌ → الشَّمْسُ','En الْبَابُ se pronuncia la lām; ante letras solares como ش se asimila: ash-shams. El artículo sigue escrito.'],
 g04:['Un adjetivo describe al sustantivo. Debe concordar con él.','بَيْتٌ وَاسِعٌ · غُرْفَةٌ وَاسِعَةٌ','Una casa amplia / una habitación amplia. Muchos nombres femeninos llevan ة. Más adelante practicaremos también número y terminación.'],
 g05:['Los pronombres indican quién habla o de quién hablamos.','أَنَا · نَحْنُ · أَنْتَ · هُوَ · هِيَ','Yo, nosotros, tú (m.), él, ella. أَنْتِ = tú (f.); هُمْ = ellos.'],
 g06:['Señala un objeto según su género y distancia.','هَذَا بَيْتٌ · هَذِهِ سَيَّارَةٌ','Esta es una casa (بَيْت masculino); este es un coche (سَيَّارَة femenino). ذَلِكَ / تِلْكَ señalan algo distante.'],
 g10:['En árabe «mi», «tu» y «su» se añaden al final del nombre.','كِتَابِي · كِتَابُكَ · كِتَابُهَا · كِتَابُنَا','Mi libro, tu libro (m.), su libro (de ella), nuestro libro. ـي mi; ـكَ tu; ـهُ de él; ـهَا de ella; ـنَا nuestro.'],
 b4:['Presenta a tu familia usando los sufijos.','اسْمِي رَامِي · هَذَا أَخِي','Mi nombre es Rami; este es mi hermano. أَبٌ padre; أُمٌّ madre; أَخٌ hermano; أُخْتٌ hermana. تَشَرَّفْنَا = encantado.'],
 g11:['Los casos son terminaciones que indican la función de un sustantivo.','الْبَيْتُ · الْبَيْتَ · الْبَيْتِ','En nombres regulares singulares: nominativo (rafʿ, ـُ) suele marcar sujeto; acusativo (naṣb, ـَ) suele marcar objeto directo; genitivo (jarr, ـِ) aparece tras preposición o como segundo nombre de posesión. Sin artículo puede haber tanwīn: ـٌ ـً ـٍ. Hay excepciones que aprenderás después.'],
 g07:['Una oración nominal dice algo sobre una persona o cosa sin necesitar «es» en presente.','الْجَوُّ جَمِيلٌ','El tiempo es bonito. الْجَوُّ es aquello de lo que hablamos (mubtadaʾ); جَمِيلٌ es lo que decimos de ello (khabar, predicado). Normalmente ambos en nominativo.'],
 g08:['Las preposiciones expresan relaciones como en, de y hacia.','فِي الْبَيْتِ · إِلَى الْمَدْرَسَةِ','En casa / hacia la escuela. Tras فِي (en), مِنْ (de), إِلَى (hacia) y عَلَى (sobre), el nombre está en genitivo (jarr), normalmente con ـِ.'],
 g09:['La iḍāfa une dos nombres y suele equivaler a «X de Y». No necesitas escribir «de».','بَابُ الْبَيْتِ','La puerta de la casa. بَابُ = puerta: primer nombre (muḍāf / مضاف), sin ال ni tanwīn. الْبَيْتِ = de la casa: segundo nombre (muḍāf ilayh / مضاف إليه), en genitivo.'],
 g12:['En una oración verbal alguien realiza una acción sobre algo.','كَتَبَ الطَّالِبُ الدَّرْسَ','El estudiante escribió la lección. كَتَبَ = verbo; الطَّالِبُ = quien actúa (fāʿil, sujeto, nominativo); الدَّرْسَ = sobre qué recae la acción (mafʿūl bihi, objeto directo, acusativo).'],
 g13:['El dual expresa exactamente dos.','كِتَابَانِ · كِتَابَيْنِ','Dos libros: ـانِ en nominativo; ـيْنِ en acusativo o genitivo. Si el dual es primer nombre de una iḍāfa, pierde la nūn final.'],
 g14:['El plural expresa más de dos; no todos siguen el mismo patrón.','مُعَلِّمُونَ · مُعَلِّمَاتٌ · كُتُبٌ','Profesores (masculino regular), profesoras (femenino regular), libros (plural fracto: cambia el interior). ـونَ/ـينَ distinguen casos del masculino regular.'],
 g15:['En el pasado, los sufijos indican quién realizó la acción.','كَتَبَ · كَتَبْتُ · كَتَبْنَا','Él escribió, yo escribí, nosotros escribimos. ـتُ = yo, ـنَا = nosotros.'],
 g16:['En el imperfectivo, los prefijos indican la persona.','أَكْتُبُ · نَكْتُبُ · يَكْتُبُ','Yo escribo / nosotros escribimos / él escribe. تَكْتُبُ puede ser tú (m.) o ella según contexto.'],
 g17:['Algunas partículas cambian la terminación del imperfectivo.','يَكْتُبُ · لَنْ يَكْتُبَ · لَمْ يَكْتُبْ','Indicativo: ـُ. لَنْ (no en el futuro) exige naṣb, normalmente ـَ. لَمْ (no en el pasado) exige jazm, normalmente ـْ.'],
 g18:['Distingue negación del presente, pasado y futuro.','لَا يَكْتُبُ · لَمْ يَكْتُبْ · لَنْ يَكْتُبَ','No escribe, no escribió, no escribirá. سَيَكْتُبُ significa escribirá.'],
 g19:['Dos palabras cambian las terminaciones de una oración nominal.','الْجَوُّ جَمِيلٌ → كَانَ الْجَوُّ جَمِيلًا','كَانَ (era): primer nombre nominativo, predicado acusativo. إِنَّ (sin duda): primer nombre acusativo, predicado nominativo: إِنَّ الْجَوَّ جَمِيلٌ.'],
 g20:['Las palabras interrogativas piden información; los nexos unen ideas.','أَيْنَ؟ · كَيْفَ؟ · كَمْ؟ · لِمَاذَا؟','¿Dónde?, ¿cómo?, ¿cuánto?, ¿por qué? هَلْ introduce sí/no. وَ = y; ثُمَّ = después; فَ = entonces.'],
 i1:['Usa los verbos de cada día con los pronombres.','أَنَا أَكْتُبُ · نَحْنُ نَقْرَأُ','Yo escribo / nosotros leemos; أَشْرَبُ bebo, الْمَاءَ el agua; أَتَكَلَّمُ hablo, الْعَرَبِيَّةَ árabe. كَتَبْتُ es pasado: escribí.'],
 i2:['Practica frases completas para comprar y pedir.','بِكَمْ هَذَا؟ · أُرِيدُ قَهْوَةً','¿Cuánto cuesta esto? Quiero café. مِنْ فَضْلِكَ = por favor; قَهْوَة café, شَاي té, خُبْز pan, حِسَاب cuenta, مَاء agua. عَشَرَةُ دَرَاهِمَ = diez dírhams.'],
 i3:['Pregunta dónde está algo y entiende una instrucción.','أَيْنَ الْمَحَطَّةُ؟ · اِذْهَبْ إِلَى الْيَسَارِ','¿Dónde está la estación? Ve a la izquierda. يَمِين derecha; يَسَار izquierda; مَطَار aeropuerto; فُنْدُق hotel. إِلَى indica destino.'],
 i4:['Relaciona la posesión mediante dos nombres con la posesión mediante sufijo.','مِفْتَاحُ الْبَيْتِ · مِفْتَاحُهُ','La llave de la casa / su llave (de él). Una iḍāfa es «X de Y»; Y es la segunda palabra en orden de lectura, a la izquierda. بَابٌ puerta; كُتُبٌ libros; ـهَا de ella; ـنَا nuestro.'],
 g21:['La raíz reúne consonantes que conectan una familia de palabras.','كَتَبَ · كِتَابٌ · كَاتِبٌ','Escribió, libro, escritor: comparten ك ت ب. El patrón indica cómo se organizan letras y vocales. ف ع ل representa las tres posiciones.'],
 g22:['Un patrón derivado añade letras o modifica vocales de la raíz.','دَرَسَ · دَرَّسَ','دَرَسَ (estudió), دَرَّسَ (enseñó, forma II con shadda en la segunda raíz). Las formas tienen tendencias de significado, no una traducción universal.'],
 g23:['El participio activo describe quien actúa; el pasivo, aquello sobre lo que se actuó.','كَاتِبٌ · مَكْتُوبٌ','Escritor / escrito. En muchos verbos de forma I, activo فَاعِلٌ y pasivo مَفْعُولٌ.'],
 g24:['El maṣdar es el nombre de una acción, no una persona ni un tiempo verbal.','دَرَّسَ → تَدْرِيسٌ','Enseñó → enseñanza. En forma II el patrón frecuente es تَفْعِيلٌ; en forma I hay que aprender el maṣdar de cada verbo.'],
 g25:['Los relativos unen un sustantivo con una frase que lo describe.','الْكِتَابُ الَّذِي قَرَأْتُهُ','El libro que leí. الَّذِي (masculino singular), الَّتِي (femenino singular); ـهُ retoma el libro dentro de la frase.'],
 g26:['El ḥāl describe cómo estaba alguien mientras ocurría la acción.','عَادَ الطَّالِبُ مُتْعَبًا','El estudiante regresó cansado. مُتْعَبًا indica el estado durante la acción; habitualmente indefinido y acusativo.'],
 g27:['En la voz pasiva no se nombra a quien realizó la acción.','كَتَبَ الطَّالِبُ الدَّرْسَ → كُتِبَ الدَّرْسُ','El estudiante escribió la lección → la lección fue escrita. الدَّرْسُ pasa a نائب الفاعل (sujeto gramatical de la pasiva) y queda en nominativo.'],
 g28:['Las raíces con wāw o yāʾ pueden cambiar de forma al conjugar.','قَالَ · يَقُولُ · قُلْ','Dijo / dice / di. La raíz es ق و ل; aprende las formas principales juntas.'],
 g29:['El imperativo es una instrucción dirigida a quien escucha.','تَكْتُبُ → اُكْتُبْ','Escribes → escribe. Se parte del imperfectivo en jazm, se retira el prefijo y se añade vocal de apoyo si hace falta.'],
 g30:['Para prohibir una acción se usa لَا seguido del imperfectivo en jazm.','لَا تَكْتُبْ','No escribas. Distingue لَا تَكْتُبُ (no escribes) de لَا تَكْتُبْ (prohibición).'],
 g31:['Cinco nombres pueden expresar los casos mediante letras largas en ciertas condiciones.','جَاءَ أَبُوكَ · رَأَيْتُ أَبَاكَ · مَرَرْتُ بِأَبِيكَ','Vino tu padre / vi a tu padre / pasé junto a tu padre. Wāw, alif, yāʾ marcan nominativo, acusativo y genitivo.'],
 g32:['Cinco formas del imperfectivo mantienen o pierden la nūn final según el modo.','يَكْتُبُونَ · لَنْ يَكْتُبُوا · لَمْ يَكْتُبُوا','Escriben / no escribirán / no escribieron. La nūn se conserva en indicativo y se elimina en naṣb y jazm.'],
 g33:['Los plurales no humanos suelen concordar en femenino singular.','كُتُبٌ جَدِيدَةٌ','Libros nuevos: كُتُبٌ es plural no humano, por eso جَدِيدَةٌ está en femenino singular.'],
 g34:['Para comparar dos cosas, usa un comparativo con مِنْ.','هَذَا الْبَيْتُ أَكْبَرُ مِنْ ذَلِكَ','Esta casa es más grande que aquella. أَكْبَرُ = más grande; مِنْ = que en esta comparación.'],
 g35:['El objeto absoluto repite la idea del verbo con un maṣdar para intensificarla o precisarla.','فَهِمْتُ الدَّرْسَ فَهْمًا جَيِّدًا','Comprendí la lección bien (literalmente, una buena comprensión). فَهْمًا es el maṣdar en acusativo.'],
 g36:['Un complemento circunstancial indica cuándo o dónde sucede algo.','جَلَسْتُ أَمَامَ الْبَيْتِ · سَافَرْتُ صَبَاحًا','Me senté delante de casa / viajé por la mañana. أَمَامَ señala lugar; صَبَاحًا, tiempo.'],
 g37:['Una condición relaciona lo que debe ocurrir con su resultado.','إِنْ تَجْتَهِدْ تَنْجَحْ','Si te esfuerzas, tendrás éxito. Los dos imperfectivos simples están en jazm.'],
 g38:['La nisba forma un adjetivo que indica relación o procedencia.','مَغْرِبٌ → مَغْرِبِيٌّ / مَغْرِبِيَّةٌ','Marruecos → marroquí (masculino / femenino). El sufijo típico es ـِيّ / ـِيَّة.'],
 a1:['En textos informativos busca el agente y los conectores.','أَعْلَنَتِ الْوِزَارَةُ الْقَرَارَ','El ministerio anunció la decisión: الْوِزَارَةُ es el sujeto. لِذَلِكَ = por eso; قِطَار tren, اِنْتَظَرَ esperó.'],
 a2:['Aplica lo aprendido a refranes y frases breves.','الْعِلْمُ نُورٌ · إِنَّ الصَّبْرَ نَافِعٌ','El conocimiento es luz; sin duda, la paciencia es beneficiosa. مَنْ puede introducir una condición; iḍāfa: مِفْتَاحُ الْفَرَجِ (llave del alivio).'],
 a3:['Distingue raíz, patrón, participio y maṣdar.','ك ت ب · مَكْتُوبٌ · دَرَّسَ → تَدْرِيسٌ','La raíz ك ت ب se relaciona con escritura; مَكْتُوبٌ es participio pasivo, تَدْرِيسٌ es el nombre de la enseñanza.'],
 a4:['Lee por bloques y localiza finalidad, orden y voz verbal.','إِلَى الْمَكْتَبَةِ · لِتَقْرَأَ · بَعْدَ أَنْ','A la biblioteca / para leer / después de que. كُتِبَ es pasivo: fue escrito.']
};
// Extra items use independent contexts, never replace old question identities.
const ARAB_EXTRA={
 g01:[['¿Qué vocal breve corresponde a «bi»?','بِ','Kasra','Ḍamma|Fatḥa|Sukūn','La kasra se escribe debajo y da el sonido i.']],
 g02:[['¿Qué letra alarga la a en esta palabra?','بَابٌ','ا','ب|ء|و','El alif representa la vocal larga ā en bāb.']],
 g03:[['¿Cómo dices «el libro»?','','الْكِتَابُ','كِتَابٌ|كُتُبٌ|بَابٌ','El artículo ال se añade a كتاب.']],
 g04:[['Completa: بَيْتٌ …','','وَاسِعٌ','وَاسِعَةٌ|وَاسِعَانِ|وَاسِعَاتٌ','بَيْتٌ es masculino singular.']],
 g05:[['¿Qué significa هِيَ?','','Ella','Él|Nosotros|Yo','هِيَ es el pronombre femenino singular de tercera persona.']],
 g06:[['Señala una casa cercana.','','هَذَا الْبَيْتُ','هَذِهِ الْبَيْتُ|تِلْكَ الْبَيْتُ|هُمْ الْبَيْتُ','بَيْتُ es masculino; هَذَا indica cercanía.']],
 g07:[['¿De quién o qué se habla?','الطَّالِبُ مُجْتَهِدٌ','الطَّالِبُ','مُجْتَهِدٌ|الـ|No hay sujeto','El estudiante es el tema (mubtadaʾ). مُجْتَهِدٌ dice cómo es.']],
 g08:[['Completa «sobre el escritorio».','عَلَى …','الْمَكْتَبِ','الْمَكْتَبُ|الْمَكْتَبَ|الْمَكْتَبٌ','Después de عَلَى el nombre va en genitivo.']],
 g09:[['Traduce la construcción.','كِتَابُ الطَّالِبِ','El libro del estudiante','El estudiante del libro|Un libro nuevo|El estudiante escribe','كِتَابُ es libro; الطَّالِبِ es del estudiante.'],['¿Cuál es el primer nombre (muḍāf)?','قَلَمُ الْمُعَلِّمِ','قَلَمُ','الْمُعَلِّمِ|الـ|No hay posesión','El bolígrafo del profesor. قَلَمُ es lo poseído.'],['Completa «la llave de la casa».','مِفْتَاحُ …','الْبَيْتِ','الْبَيْتُ|الْبَيْتَ|الْمِفْتَاحُ','El segundo nombre de la iḍāfa lleva genitivo: الْبَيْتِ.']],
 g10:[['¿Cómo se dice «mi libro»?','','كِتَابِي','كِتَابُهُ|كِتَابُنَا|كِتَابُكَ','ـي expresa «mi».']],
 g11:[['¿Qué caso marca ـُ en este nombre?','الطَّالِبُ','Nominativo','Acusativo|Genitivo|Yusivo','En un singular regular, ḍamma marca nominativo.'],['¿Qué caso marca ـَ?','الْكِتَابَ','Acusativo','Genitivo|Nominativo|Yusivo','En un singular regular, fatḥa marca acusativo.'],['¿Qué signo suele marcar el genitivo singular regular?','','Kasra (ـِ)','Ḍamma (ـُ)|Fatḥa (ـَ)|Sukūn (ـْ)','El genitivo (jarr) suele llevar kasra en el singular regular.']],
 g12:[['¿Quién realizó la acción?','قَرَأَ الطَّالِبُ الْكِتَابَ','الطَّالِبُ','قَرَأَ|الْكِتَابَ|No hay sujeto','El estudiante (nominativo) leyó el libro (objeto).']],
 g13:[['Elige «dos libros» en genitivo.','','كِتَابَيْنِ','كِتَابَانِ|كُتُبٌ|كِتَابٍ','El dual genitivo termina en ـيْنِ.']],
 g14:[['¿Cuál es el plural femenino regular?','','مُعَلِّمَاتٌ','مُعَلِّمُونَ|كُتُبٌ|مُعَلِّمَةٌ','ـاتٌ es el patrón del plural femenino regular en nominativo.']],
 g15:[['¿Quién escribe en esta forma de pasado?','كَتَبْنَا','Nosotros','Yo|Él|Tú','ـنَا indica primera persona plural: escribimos.']],
 g16:[['Elige «nosotros escribimos», en imperfectivo.','','نَكْتُبُ','أَكْتُبُ|يَكْتُبُ|كَتَبْنَا','نَـ indica primera persona plural del imperfectivo.']],
 g17:[['Completa después de لَنْ.','لَنْ …','يَكْتُبَ','يَكْتُبُ|يَكْتُبْ|كَتَبَ','لَنْ exige naṣb (ـَ en esta forma).']],
 g18:[['¿Qué significa esta frase?','لَنْ يَكْتُبَ','No escribirá','No escribió|Escribe|Escribió','لَنْ niega el futuro.']],
 g19:[['Completa: كَانَ الْبَيْتُ …','','كَبِيرًا','كَبِيرٌ|كَبِيرٍ|كَبِيرْ','El predicado de كَانَ va en acusativo.']],
 g20:[['¿Qué palabra pregunta por el motivo?','','لِمَاذَا','أَيْنَ|كَمْ|مَتَى','لِمَاذَا significa por qué.']],
 g21:[['¿Qué raíz comparten estas palabras?','دَرْسٌ · مَدْرَسَةٌ','د ر س','ك ت ب|ع ل م|ف ه م','Las tres consonantes comunes son د ر س.']],
 g22:[['¿Cuál muestra el patrón de forma II, con consonante central duplicada?','','دَرَّسَ','دَرَسَ|اِسْتَدْرَسَ|دَارَسَ','La forma II sigue فَعَّلَ.']],
 g23:[['Elige el participio activo de كَتَبَ.','','كَاتِبٌ','مَكْتُوبٌ|كِتَابٌ|كَتَبَ','كَاتِبٌ sigue el patrón فَاعِلٌ.']],
 g24:[['¿Cuál es el nombre de la acción de enseñar (de دَرَّسَ)?','','تَدْرِيسٌ','مُدَرِّسٌ|دَرَّسَ|مَدْرَسَةٌ','El maṣdar de forma II suele seguir تَفْعِيلٌ.']],
 g25:[['Elige el relativo femenino singular.','','الَّتِي','الَّذِي|الَّذِينَ|هَذَا','الَّتِي concuerda con un antecedente femenino singular.']],
 g26:[['¿Qué expresa مُتْعَبًا en este ejemplo?','عَادَ الطَّالِبُ مُتْعَبًا','Cómo estaba al volver','Quién regresó|Cuándo regresó|A dónde regresó','El ḥāl informa del estado durante la acción.']],
 g27:[['¿Cuál es la forma pasiva en pasado?','','كُتِبَ','كَتَبَ|يَكْتُبُ|اُكْتُبْ','كُتِبَ significa fue escrito.']],
 g28:[['¿Cuál es la raíz de قَالَ y يَقُولُ?','','ق و ل','ق ا ل|ك ت ب|ق ي ل','La wāw aparece en يَقُولُ.']],
 g29:[['Elige una instrucción afirmativa: «escribe».','','اُكْتُبْ','تَكْتُبُ|كَتَبْتُ|لَا تَكْتُبْ','اُكْتُبْ es el imperativo de segunda persona masculina singular.']],
 g30:[['Elige «no escribas».','','لَا تَكْتُبْ','لَا تَكْتُبُ|لَمْ تَكْتُبْ|اُكْتُبْ','La prohibición usa لَا con jazm.']],
 g31:[['Completa «vi a tu padre».','رَأَيْتُ …','أَبَاكَ','أَبُوكَ|أَبِيكَ|أَبٌ','En este objeto directo, el acusativo se expresa con alif.']],
 g32:[['Completa en indicativo: «ellos escriben».','','يَكْتُبُونَ','يَكْتُبُوا|يَكْتُبْ|أَكْتُبُ','En indicativo se conserva la nūn final.']],
 g33:[['Elige «casas grandes».','','بُيُوتٌ كَبِيرَةٌ','بُيُوتٌ كَبِيرُونَ|بُيُوتٌ كَبِيرٌ|بُيُوتٌ كَبِيرَانِ','El plural no humano suele concordar en femenino singular.']],
 g34:[['¿Qué significa esta comparación?','أَصْغَرُ مِنْ','Más pequeño que','Más grande que|Igual que|Menos lejos','أَصْغَرُ es el comparativo de pequeño.']],
 g35:[['¿Cuál es el nombre verbal que enfatiza «comprendí»?','فَهِمْتُ الدَّرْسَ فَهْمًا','فَهْمًا','الدَّرْسَ|فَهِمْتُ|No hay','فَهْمًا es el maṣdar en acusativo.']],
 g36:[['¿Qué palabra indica lugar?','جَلَسْتُ أَمَامَ الْبَيْتِ','أَمَامَ','جَلَسْتُ|الْبَيْتِ|صَبَاحًا','أَمَامَ significa delante de.']],
 g37:[['¿Qué relación establece إِنْ aquí?','إِنْ تَجْتَهِدْ تَنْجَحْ','Condición y resultado','Comparación|Negación|Posesión','Si te esfuerzas, tendrás éxito.']],
 g38:[['¿Cuál es el adjetivo masculino relacionado con الْعَرَب؟','','عَرَبِيٌّ','عَرَبِيَّةٌ|عَرَبٌ|عَرَبِيَّاتٌ','La nisba masculina típica acaba en ـِيّ.']]
};
function curriculumOrder(){return ARAB_PATH.flatMap(x=>x[2])}
function curriculumTrack(level=state.studyLevel){const i=ARAB_PATH.findIndex(x=>x[0]===level);return ARAB_PATH.slice(Math.max(0,i)).flatMap(x=>x[2])}
function curriculumBand(id){return ARAB_PATH.find(x=>x[2].includes(id))}
function topicPrerequisite(id){for(const p of ARAB_REQ[id]||[]){const earlier=topicPrerequisite(p);if(earlier)return earlier;if(!state.completed.includes(p))return p}return null}
function studiedTopic(id){return state.completed.includes(id)&&!topicPrerequisite(id)}
function curriculumNext(){const id=curriculumTrack().find(id=>!studiedTopic(id));return id?(topicPrerequisite(id)||id):null}
function topicMode(id){return lessons.has(id)?'lesson':grams.has(id)?'grammarOne':'readingOne'}
function topicAction(id){return lessons.has(id)?'lesson':grams.has(id)?'grammar':'reading'}
function topicLabel(id){return curriculumBand(id)?.[1]||''}
function questionTopic(q){const [p,id]=q.id.split(':');return ['g','l','r'].includes(p)?id:null}
const ARAB_READING_GUIDES={
 r1:'دَخَلَ entró; قَرَأَ leyó; مَكْتَبَة biblioteca; كِتَاب libro; جَدِيد nuevo.',
 r2:'قَرِيبَة cerca; مِنْ de; ذَهَبْتُ fui; صَبَاحًا por la mañana.',
 r3:'اِشْتَرَى compró; خُبْز pan; تُفَّاح manzanas; ثُمَّ después; عَادَ regresó.',
 r4:'دَفْتَر cuaderno; طَالِب estudiante; مَكْتَب escritorio; لَمْ niega el pasado; وَجَدَ encontró.',
 r5:'سَـ indica futuro; سَافَرَ viajó; لِـ indica finalidad; تَعَلَّمَ aprendió; مُفِيد útil.',
 r6:'رَاجَعَ repasó; دُرُوس lecciones; كُلَّ يَوْمٍ cada día; فَهِمَ comprendió; أَعْمَق más profundo.',
 r7:'تَقْرِير informe; أُسْلُوب estilo; كُتِبَ fue escrito; قَرَأَ leyó; مُهْتَمّ interesado.',
 r8:'وَقْت tiempo; نَقْضِي pasamos; زَادَ aumentó; مَعْرِفَة conocimiento; فَهْم comprensión.',
 r9:'كَلَام discurso; لَفْظ expresión pronunciada; مُرَكَّب compuesto; مُفِيد con sentido completo; اسم nombre; فعل verbo; حرف partícula.',
 r10:'اِسْتَيْقَظَ se despertó; فَتَحَ abrió; قَرَأَ leyó; وَضَعَ puso; حَقِيبَة mochila.',
 r11:'حَدِيقَة jardín; وَاسِع amplio; هَادِئ tranquilo; أَشْجَار árboles; طَرِيق camino.',
 r12:'وَصَلَ llegó; مُسَافِر viajero; وَقْت hora; رِحْلَة viaje; تَذْكِرَة billete; قِطَار tren.',
 r13:'رِسَالَة carta; صَدِيق amigo; أَرْسَلَ envió; صُورَة imagen; اِنْتَظَرَ esperó.',
 r14:'اِخْتَارَ eligió; كِتَابَيْنِ dos libros; تَارِيخ historia; شَهْر mes.',
 r15:'طَرِيق camino; طَوِيل largo; قَرْيَة pueblo; مَسَاء tarde; عَادَ volvió.',
 r16:'تَعَاوَنَ cooperaron; مَشْرُوع proyecto; بِيئَة medio ambiente; مَعْلُومَات datos; نَتَائِج resultados.',
 r17:'وَجَدَ encontró; كَلِمَة palabra; جَدِيد nuevo; دَفْتَر cuaderno; جُمْلَة frase; حِفْظ memorización.',
 r18:'تَطَوَّرَ desarrolló; مَعْرِفَة conocimiento; قِرَاءَة lectura; قَارِئ lector; أَفْكَار ideas; نُصُوص textos.'
};
function prerequisiteLinks(id){const req=ARAB_REQ[id]||[];return req.length?'<div class="curriculum-connections"><small>Conceptos relacionados</small>'+req.map(p=>btn(topicAction(p),itemName(p),p,'secondary')).join('')+'</div>':''}
function topicTeaching(id){let row=ARAB_TEACH[id];if(!row&&readings.has(id)){const r=readings.get(id);row=['Lee despacio y usa las estructuras ya estudiadas. '+r[1]+'.',r[2], (ARAB_READING_GUIDES[id]||'Busca las palabras conocidas y las relaciones de la frase.')+' · Aplica: '+(ARAB_REQ[id]||[]).map(itemName).join(' / ')+'.']}if(!row)return [];return [{id:'teach:'+id,type:'flash',teach:true,prompt:'Antes de practicar',arabic:row[1],answer:row[0],explanation:row[2]}]}
function vocabTeaching(q){const v=words.get(q.id.slice(2));return {id:'teach:'+q.id,type:'flash',teach:true,prompt:'Aprende esta palabra',arabic:v.ar,answer:v.es,explanation:'Lee la palabra y recuerda su significado.'}}
function alphabetTeaching(q){const a=ARABIC_ALPHABET.find(a=>a.char===q.id.slice(2));return {id:'teach:'+q.id,type:'flash',teach:true,prompt:'Reconoce esta letra',arabic:a.char+' · '+a.forms,answer:a.name,explanation:a.sound}}
function withStudyCards(qs,mode,target){
 if(target)return [...topicTeaching(target),...qs];
 const out=[],seen=new Set();for(let i=0;i<qs.length;i+=4){const batch=qs.slice(i,i+4);for(const q of batch){let id=questionTopic(q);if(id&&!seen.has(id)&&(!studiedTopic(id)||mode==='review')){out.push(...topicTeaching(id));seen.add(id)}else if(q.id.startsWith('v:')&&!state.words.includes(q.id.slice(2))&&!state.mastery[q.id]?.right){out.push(vocabTeaching(q))}else if(q.id.startsWith('a:')&&!state.mastery[q.id]?.right){out.push(alphabetTeaching(q))}}out.push(...batch)}return out;
}
