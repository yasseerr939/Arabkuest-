        const ARABIC_ALPHABET = [
            { char: 'ا', name: 'Alif', translit: 'ā', sound: 'Alif de prolongación; la hamza ء representa un cierre glotal', forms: 'ا ـا' },
            { char: 'ب', name: 'Ba', translit: 'b', sound: 'b como en "barco"', forms: 'بـ ـبـ ـب' },
            { char: 'ت', name: 'Ta', translit: 't', sound: 't dental', forms: 'تـ ـتـ ـت' },
            { char: 'ث', name: 'Tha', translit: 'th', sound: 'z española ("zapato")', forms: 'ثـ ـثـ ـث' },
            { char: 'ج', name: 'Jim', translit: 'j', sound: 'j inglesa ("job")', forms: 'جـ ـجـ ـج' },
            { char: 'ح', name: 'Ha', translit: 'ḥ', sound: 'fricativa faríngea sorda, sin equivalente exacto en español', forms: 'حـ ـحـ ـح' },
            { char: 'خ', name: 'Kha', translit: 'kh', sound: 'j española ("jardín")', forms: 'خـ ـخـ ـخ' },
            { char: 'د', name: 'Dal', translit: 'd', sound: 'd suave', forms: 'د ـد' },
            { char: 'ذ', name: 'Dhal', translit: 'dh', sound: 'd suave ("this")', forms: 'ذ ـذ' },
            { char: 'ر', name: 'Ra', translit: 'r', sound: 'r vibrante simple', forms: 'ر ـر' },
            { char: 'ز', name: 'Zay', translit: 'z', sound: 'z sonora ("zoo")', forms: 'ز ـز' },
            { char: 'س', name: 'Sin', translit: 's', sound: 's normal', forms: 'سـ ـسـ ـس' },
            { char: 'ش', name: 'Shin', translit: 'sh', sound: 'sh inglesa ("show")', forms: 'شـ ـشـ ـش' },
            { char: 'ص', name: 'Sad', translit: 'ṣ', sound: 's enfática', forms: 'صـ ـصـ ـص' },
            { char: 'ض', name: 'Dad', translit: 'ḍ', sound: 'd enfática', forms: 'ضـ ـضـ ـض' },
            { char: 'ط', name: 'Ta', translit: 'ṭ', sound: 't enfática', forms: 'طـ ـطـ ـط' },
            { char: 'ظ', name: 'Za', translit: 'ẓ', sound: 'dh enfática', forms: 'ظـ ـظـ ـظ' },
            { char: 'ع', name: 'Ayn', translit: '‘', sound: 'fricativa faríngea sonora, sin equivalente exacto en español', forms: 'عـ ـعـ ـع' },
            { char: 'غ', name: 'Ghayn', translit: 'gh', sound: 'r francesa', forms: 'غـ ـغـ ـغ' },
            { char: 'ف', name: 'Fa', translit: 'f', sound: 'f como en "faro"', forms: 'فـ ـفـ ـف' },
            { char: 'ق', name: 'Qaf', translit: 'q', sound: 'k gutural profunda', forms: 'قـ ـقـ ـق' },
            { char: 'ك', name: 'Kaf', translit: 'k', sound: 'k como en "kilo"', forms: 'كـ ـكـ ـك' },
            { char: 'ل', name: 'Lam', translit: 'l', sound: 'l como en "luna"', forms: 'لـ ـلـ ـل' },
            { char: 'م', name: 'Mim', translit: 'm', sound: 'm como en "mano"', forms: 'مـ ـمـ ـم' },
            { char: 'ن', name: 'Nun', translit: 'n', sound: 'n como en "nube"', forms: 'نـ ـنـ ـن' },
            { char: 'ه', name: 'Ha', translit: 'h', sound: 'h suave inglesa', forms: 'هـ ـهـ ـه' },
            { char: 'و', name: 'Waw', translit: 'w / ū', sound: 'w como en inglés «water»; también vocal larga ū', forms: 'و ـو' },
            { char: 'ي', name: 'Ya', translit: 'y / ī', sound: 'i / y', forms: 'يـ ـيـ ـي' }
        ];

        const LESSONS = [
            // ---------- PRINCIPIANTE ----------
            {
                id: 'b1', level: 'beginner', levelLabel: 'Principiante', arabicTitle: 'الأبجدية', title: 'El alfabeto árabe', icon: 'أ', color: 'emerald', xp: 30, gems: 15,
                description: 'Reconoce tus primeras letras, sonidos y formas.',
                exercises: [
                    {
                        type: 'flashcard', arabic: 'أَ / بَ / تَ', translit: 'a / ba / ta', es: 'Hamza sobre alif, bāʾ y tāʾ con fatḥa',
                        note: 'La escritura árabe va de derecha a izquierda; los números suelen mantener su orden de izquierda a derecha. En أَ aparece hamza sobre alif con fatḥa.'
                    },
                    {
                        type: 'mcq', prompt: '¿Qué letra es esta?', arabic: 'ب', translit: 'bāʾ', audio: 'باء',
                        options: ['Alif / hamza', 'Ba (b)', 'Ta (t)', 'Mim (m)'], answer: 1,
                        explanation: 'La letra ب (Ba) tiene un solo punto debajo y suena como la "b" española.'
                    },
                    {
                        type: 'mcq', prompt: '¿Qué sonido tiene la letra "خ"?', arabic: 'خ', translit: 'khāʾ', audio: 'خاء',
                        options: ['Como la "j" de jardín', 'Como la "m" de mesa', 'Como la "f" de faro', 'Como la "s" de sol'], answer: 0,
                        explanation: 'خ (Kha) se pronuncia fuerte como la "j" en español (jardín, reloj).'
                    },
                    {
                        type: 'match', prompt: 'Empareja cada letra con su nombre',
                        pairs: [
                            { ar: 'م', es: 'Mim (m)' },
                            { ar: 'س', es: 'Sin (s)' },
                            { ar: 'ل', es: 'Lam (l)' },
                            { ar: 'ن', es: 'Nun (n)' }
                        ]
                    }
                ]
            },
            {
                id: 'b2', level: 'beginner', levelLabel: 'Principiante', arabicTitle: 'التحيات', title: 'Saludos y cortesía', icon: '👋', color: 'emerald', xp: 35, gems: 15,
                description: 'Saluda, agradece y pregunta cómo están en árabe.',
                exercises: [
                    {
                        type: 'flashcard', arabic: 'مَرْحَباً', translit: 'Marḥaban', es: 'Hola / Bienvenido',
                        note: 'Saludo habitual en árabe estándar.'
                    },
                    {
                        type: 'mcq', prompt: '¿Qué significa esta expresión?', arabic: 'شُكْراً جَزِيلاً', translit: 'Shukran jazīlan', audio: 'شكراً جزيلاً',
                        options: ['Por favor', 'Muchas gracias', 'Buenas noches', 'Hasta luego'], answer: 1,
                        explanation: 'شُكْراً (Shukran) significa gracias, y جَزِيلاً (jazīlan) significa mucho.'
                    },
                    {
                        type: 'builder', prompt: 'Construye la frase: "¿Cómo estás?"', targetEs: '¿Cómo estás?',
                        words: ['كَيْفَ', 'حَالُكَ؟', 'شُكْراً', 'مَرْحَباً'], correctOrder: ['كَيْفَ', 'حَالُكَ؟'], translit: 'Kayfa ḥāluka?', audio: 'كيف حالك؟',
                        explanation: 'كَيْفَ (cómo) + حَالُكَ (tu estado).'
                    },
                    {
                        type: 'match', prompt: 'Conecta el saludo con su significado',
                        pairs: [
                            { ar: 'مَرْحَباً', es: 'Hola' },
                            { ar: 'شُكْراً', es: 'Gracias' },
                            { ar: 'عَفْواً', es: 'De nada / Perdón' },
                            { ar: 'مَعَ السَّلَامَة', es: 'Adiós' }
                        ]
                    }
                ]
            },
            {
                id: 'b3', level: 'beginner', levelLabel: 'Principiante', arabicTitle: 'الأرقام والألوان', title: 'Números y colores', icon: '🎨', color: 'emerald', xp: 35, gems: 20,
                description: 'Aprende a contar del 1 al 5 y los colores básicos.',
                exercises: [
                    {
                        type: 'flashcard', arabic: 'وَاحِد، اِثْنَان، ثَلَاثَة', translit: 'Wāḥid, Ithnān, Thalātha', es: 'Uno, dos, tres (1, 2, 3)',
                        note: 'Los números arábigos orientales se escriben: ١ (1), ٢ (2), ٣ (3).'
                    },
                    {
                        type: 'mcq', prompt: '¿Qué color es "أَزْرَق"?', arabic: 'أَزْرَق', translit: 'Azraq', audio: 'أزرق',
                        options: ['Rojo', 'Verde', 'Azul', 'Amarillo'], answer: 2,
                        explanation: 'أَزْرَق (azraq) significa azul.'
                    },
                    {
                        type: 'match', prompt: 'Une cada palabra con su significado',
                        pairs: [
                            { ar: 'أَحْمَر', es: 'Rojo' },
                            { ar: 'أَخْضَر', es: 'Verde' },
                            { ar: 'وَاحِد', es: 'Uno' },
                            { ar: 'خَمْسَة', es: 'Cinco' }
                        ]
                    }
                ]
            },
            {
                id: 'b4', level: 'beginner', levelLabel: 'Principiante', arabicTitle: 'العائلة', title: 'Familia y presentaciones', icon: '👨‍👩‍👧', color: 'emerald', xp: 40, gems: 20,
                description: 'Preséntate y habla de tu familia en árabe.',
                exercises: [
                    {
                        type: 'builder', prompt: 'Ordena: "Mi nombre es..."', targetEs: 'Mi nombre es Rami',
                        words: ['اسْمِي', 'رَامِي', 'مِنْ', 'شُكْراً'], correctOrder: ['اسْمِي', 'رَامِي'], translit: 'Ismī Rāmī', audio: 'اسمي رامي',
                        explanation: 'اِسْم (nombre) + ي (mi) = اسْمِي (mi nombre).'
                    },
                    {
                        type: 'match', prompt: 'Empareja los miembros de la familia',
                        pairs: [
                            { ar: 'أَب', es: 'Padre' },
                            { ar: 'أُمّ', es: 'Madre' },
                            { ar: 'أَخ', es: 'Hermano' },
                            { ar: 'أُخْت', es: 'Hermana' }
                        ]
                    },
                    {
                        type: 'mcq', prompt: '¿Cómo se dice "Encantado de conocerte"?', arabic: 'تَشَرَّفْنَا', translit: 'Tasharrafnā', audio: 'تشرفنا',
                        options: ['Buenos días', 'Encantado / Es un honor', 'Hasta mañana', 'De nada'], answer: 1,
                        explanation: 'تَشَرَّفْنَا viene de la raíz de "honor" (شرف).'
                    }
                ]
            },

            // ---------- INTERMEDIO ----------
            {
                id: 'i1', level: 'intermediate', levelLabel: 'Intermedio', arabicTitle: 'الأفعال', title: 'Verbos esenciales', icon: '⚡', color: 'gold', xp: 45, gems: 25,
                description: 'Domina verbos cotidianos y su conjugación básica.',
                exercises: [
                    {
                        type: 'flashcard', arabic: 'أَنَا أَكْتُبُ', translit: 'Anā aktubu', es: 'Yo escribo',
                        note: 'En presente, el prefijo أَ- (a-) indica la primera persona (yo).'
                    },
                    {
                        type: 'mcq', prompt: '¿Qué significa "أَشْرَبُ المَاءَ"?', arabic: 'أَشْرَبُ المَاءَ', translit: 'Ashrabu al-māʾa', audio: 'أشرب الماء',
                        options: ['Como pan', 'Bebo agua', 'Leo un libro', 'Voy a casa'], answer: 1,
                        explanation: 'أَشْرَبُ (yo bebo) + المَاءَ (el agua).'
                    },
                    {
                        type: 'builder', prompt: 'Traduce: "Yo hablo árabe"', targetEs: 'Yo hablo árabe',
                        words: ['أَنَا', 'أَتَكَلَّمُ', 'العَرَبِيَّةَ', 'المَاءَ'], correctOrder: ['أَنَا', 'أَتَكَلَّمُ', 'العَرَبِيَّةَ'], translit: 'Anā atakallamu al-ʿarabiyyata', audio: 'أنا أتكلم العربية',
                        explanation: 'Aquí se emplea sujeto + verbo + objeto. También es habitual verbo + sujeto + objeto.'
                    }
                ]
            },
            {
                id: 'i2', level: 'intermediate', levelLabel: 'Intermedio', arabicTitle: 'في السوق', title: 'En el mercado y café', icon: '☕', color: 'gold', xp: 45, gems: 25,
                description: 'Pide comida, pregunta precios y regatea con cortesía.',
                exercises: [
                    {
                        type: 'mcq', prompt: '¿Cómo preguntas "¿Cuánto cuesta esto?"?', arabic: 'بِكَمْ هَذَا؟', translit: 'Bikam hādhā?', audio: 'بكم هذا؟',
                        options: ['¿Dónde está el baño?', '¿Cuánto cuesta esto?', '¿Qué hora es?', '¿Cómo te llamas?'], answer: 1,
                        explanation: 'بِكَمْ significa "¿por cuánto?" y هَذَا significa "esto".'
                    },
                    {
                        type: 'builder', prompt: 'Traduce: "Quiero café, por favor"', targetEs: 'Quiero café, por favor',
                        words: ['أُرِيدُ', 'قَهْوَةً', 'مِنْ فَضْلِكَ', 'بِكَمْ'], correctOrder: ['أُرِيدُ', 'قَهْوَةً', 'مِنْ فَضْلِكَ'], translit: 'Urīdu qahwatan min faḍlika', audio: 'أريد قهوة من فضلك',
                        explanation: 'أُرِيدُ (quiero) + قَهْوَةً (café) + مِنْ فَضْلِكَ (por favor).'
                    },
                    {
                        type: 'match', prompt: 'Vocabulario del café',
                        pairs: [
                            { ar: 'قَهْوَة', es: 'Café' },
                            { ar: 'شَاي', es: 'Té' },
                            { ar: 'خُبْز', es: 'Pan' },
                            { ar: 'حِسَاب', es: 'La cuenta' }
                        ]
                    }
                ]
            },
            {
                id: 'i3', level: 'intermediate', levelLabel: 'Intermedio', arabicTitle: 'الاتجاهات', title: 'Direcciones y viajes', icon: '🧭', color: 'gold', xp: 50, gems: 25,
                description: 'Muévete por la ciudad, aeropuerto y estación.',
                exercises: [
                    {
                        type: 'match', prompt: 'Empareja las direcciones',
                        pairs: [
                            { ar: 'يَمِين', es: 'Derecha' },
                            { ar: 'يَسَار', es: 'Izquierda' },
                            { ar: 'مَطَار', es: 'Aeropuerto' },
                            { ar: 'فُنْدُق', es: 'Hotel' }
                        ]
                    },
                    {
                        type: 'mcq', prompt: '¿Qué significa "أَيْنَ المَحَطَّةُ؟"?', arabic: 'أَيْنَ المَحَطَّةُ؟', translit: 'Ayna al-maḥaṭṭatu?', audio: 'أين المحطة؟',
                        options: ['¿Dónde está la estación?', '¿A qué hora sale el tren?', 'Quiero un billete', 'El hotel está cerca'], answer: 0,
                        explanation: 'أَيْنَ (dónde) + المَحَطَّةُ (la estación).'
                    }
                ]
            },
            {
                id: 'i4', level: 'intermediate', levelLabel: 'Intermedio', arabicTitle: 'الملكية', title: 'Posesivos y estructura', icon: '🧩', color: 'gold', xp: 50, gems: 30,
                description: 'Aprende a usar sufijos posesivos (-ī, -ka, -ki, -hu).',
                exercises: [
                    {
                        type: 'flashcard', arabic: 'كِتَابِي / كِتَابُكَ', translit: 'Kitābī / Kitābuka', es: 'Mi libro / Tu libro',
                        note: 'En árabe los posesivos se añaden como sufijos al final del sustantivo.'
                    },
                    {
                        type: 'mcq', prompt: 'Si "بَيْت" es casa, ¿qué significa "بَيْتُنَا"?', arabic: 'بَيْتُنَا', translit: 'Baytunā', audio: 'بيتنا',
                        options: ['Mi casa', 'Tu casa', 'Nuestra casa', 'Su casa (de él)'], answer: 2,
                        explanation: 'El sufijo ـنَا (-nā) significa "nuestro/a".'
                    }
                ]
            },

            // ---------- AVANZADO ----------
            {
                id: 'a1', level: 'advanced', levelLabel: 'Avanzado', arabicTitle: 'الأخبار', title: 'Noticias y Fusha', icon: '📰', color: 'sapphire', xp: 60, gems: 35,
                description: 'Vocabulario formal del árabe estándar moderno (Fusha).',
                exercises: [
                    {
                        type: 'flashcard', arabic: 'التَّعَاوُن الدَّوْلِي', translit: 'At-taʿāwun ad-dawlī', es: 'La cooperación internacional',
                        note: 'Frecuente en prensa y comunicados diplomáticos.'
                    },
                    {
                        type: 'match', prompt: 'Términos de prensa y cultura',
                        pairs: [
                            { ar: 'اِقْتِصَاد', es: 'Economía' },
                            { ar: 'ثَقَافَة', es: 'Cultura' },
                            { ar: 'بَيَان', es: 'Comunicado' },
                            { ar: 'مُسْتَقْبَل', es: 'Futuro' }
                        ]
                    }
                ]
            },
            {
                id: 'a2', level: 'advanced', levelLabel: 'Avanzado', arabicTitle: 'الأمثال', title: 'Proverbios y modismos', icon: '📜', color: 'sapphire', xp: 65, gems: 35,
                description: 'Expresiones idiomáticas clásicas llenas de sabiduría.',
                exercises: [
                    {
                        type: 'flashcard', arabic: 'العِلْمُ نُورٌ', translit: 'Al-ʿilmu nūrun', es: 'El conocimiento es luz',
                        note: 'Uno de los proverbios más célebres de la cultura árabe.'
                    },
                    {
                        type: 'mcq', prompt: '¿Qué expresa el proverbio "الصَّبْرُ مِفْتَاحُ الفَرَجِ"?', arabic: 'الصَّبْرُ مِفْتَاحُ الفَرَجِ', translit: 'Aṣ-ṣabru miftāḥu al-faraji', audio: 'الصبر مفتاح الفرج',
                        options: ['La paciencia es la llave del alivio', 'El tiempo es oro', 'La unión hace la fuerza', 'Más vale tarde que nunca'], answer: 0,
                        explanation: 'Observa la palabra مِفْتَاح (miftāḥ = llave), de ahí el nombre de la antigua aplicación Al-Miftah.'
                    }
                ]
            },
            {
                id: 'a3', level: 'advanced', levelLabel: 'Avanzado', arabicTitle: 'الجذور', title: 'Raíces trilíteras', icon: '🌱', color: 'sapphire', xp: 70, gems: 40,
                description: 'Descubre el sistema de raíces de 3 consonantes.',
                exercises: [
                    {
                        type: 'flashcard', arabic: 'ك - ت - ب (كِتَاب، كَاتِب، مَكْتَب)', translit: 'K-T-B', es: 'Libro, escritor, oficina',
                        note: 'Muchas palabras derivan de raíces trilíteras; también existen otras raíces y préstamos.'
                    },
                    {
                        type: 'mcq', prompt: 'La raíz د-ر-س (D-R-S) se relaciona con:', arabic: 'دَرْس / مَدْرَسَة / مُدَرِّس', translit: 'dars / madrasa / mudarris', audio: 'درس مدرسة مدرس',
                        options: ['Viajar y moverse', 'Estudiar y enseñar', 'Comer y beber', 'Escribir y leer'], answer: 1,
                        explanation: 'دَرْس (lección), مَدْرَسَة (escuela), مُدَرِّس (profesor).'
                    }
                ]
            },
            {
                id: 'a4', level: 'advanced', levelLabel: 'Avanzado', arabicTitle: 'القراءة', title: 'Comprensión lectora', icon: '📖', color: 'sapphire', xp: 75, gems: 45,
                description: 'Lee textos breves y comprende ideas clave en Fusha.',
                exercises: [
                    {
                        type: 'mcq', prompt: 'Lee: "ذَهَبَتْ لَيْلَى إِلَى المَكْتَبَةِ لِتَقْرَأَ كِتَاباً عَنِ التَّارِيخِ." ¿A dónde fue Layla?',
                        arabic: 'المَكْتَبَة', translit: 'Dhahabat Laylā ilā al-maktabati litaqraʾa kitāban ʿan at-tārīkh', audio: 'ذهبت ليلى إلى المكتبة لتقرأ كتابا عن التاريخ',
                        options: ['Al mercado', 'A la biblioteca', 'Al aeropuerto', 'Al parque'], answer: 1,
                        explanation: 'إِلَى المَكْتَبَةِ significa "a la biblioteca", para leer un libro de historia (التَّارِيخ).'
                    },
                    {
                        type: 'builder', prompt: 'Construye: "El conocimiento es luz"', targetEs: 'El conocimiento es luz',
                        words: ['العِلْمُ', 'نُورٌ', 'مِفْتَاحٌ', 'صَبْرٌ'], correctOrder: ['العِلْمُ', 'نُورٌ'], translit: 'Al-ʿilmu nūrun', audio: 'العلم نور',
                        explanation: 'Oración nominal simple (جملة اسمية) sin verbo "ser" en presente.'
                    }
                ]
            }
        ];

