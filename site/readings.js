// One reading for every day. Each line: kind, Hindi or Chhattisgarhi heading, English, Hindi, Chhattisgarhi, source, and (sometimes) the date it belongs to.
// To correct one, change its text here. Nothing else needs to change.
// kinds: sid = the seven teachings, vani = a traditional saying of the Guru, msg = one of the 42 messages in our own words, life = life of the Guru, past = history, dham = a place, jan = people and Panthi
export const FROM = {
  sat: ['Chandan Kesari: the seven teachings', 'https://chandankesari.com/guru-ghasidas-jayanti-special-issue-seven-principles-of-guru-ghasidas-baba-and-42-amritvani-sermons-prevalent/'],
  dk: ['Dakshin Kosal Today: the 42 amritvani', 'https://www.dakshinkosaltoday.com/topic-details/seven-messages-and-forty-two-nectars-of-guru-ghasidas-ji'],
  lr: ['Lalluram: the 42 amritvani', 'https://lalluram.com/guru-ghasidas-jayanti-7-principles-and-42-amritvani-of-guru-ghasidas-baba-are-remembered-even-today/'],
  ck: ['Chandan Kesari: the 42 amritvani', 'https://chandankesari.com/guru-ghasidas-jayanti-special-issue-seven-principles-of-guru-ghasidas-baba-and-42-amritvani-sermons-prevalent/'],
  tb: ['The Bharat: the 42 amritvani explained', 'https://www.thebharat.co.in/2021/12/Satnam-updesh.html'],
  gg: ['Wikipedia: Guru Ghasidas', 'https://en.wikipedia.org/wiki/Guru_Ghasidas'],
  sp: ['Wikipedia: Satnampanth', 'https://en.wikipedia.org/wiki/Satnampanth'],
  gb: ['Wikipedia: Guru Balakdas', 'https://en.wikipedia.org/wiki/Guru_Balakdas'],
  gp: ['Wikipedia: Giraudpuri', 'https://en.wikipedia.org/wiki/Giraudpuri'],
  sm: ['Sahapedia: Girodpuri Mela', 'https://www.sahapedia.org/girodpuri-mela'],
  nr: ['Wikipedia: Satnami rebellion', 'https://en.wikipedia.org/wiki/Satnami_rebellion'],
  pn: ['Sahapedia: Panthi Nritya', 'https://sahapedia.org/panthi-nritya-dance-of-devotion-of-the-satnamis'],
  dh: ['Dr Ramayan Prasad Tandan: seven dhams', 'https://www.rachanakar.org/2019/09/blog-post_15.html'],
  fp: ['Forward Press: Guru Balakdas and the panth', 'https://www.forwardpress.in/2016/11/forever-on-the-margins/'],
  mm: ['Wikipedia: Minimata', 'https://en.wikipedia.org/wiki/Minimata_Agam_Dass_Guru'],
  ls: ['Lok Sabha debates, 14 August 1972', 'https://eparlib.nic.in/bitstream/123456789/899/1/lsd_05_05_14-08-1972.pdf'],
  mp: ['Millennium Post: Minimata', 'https://www.millenniumpost.in/nation/minimata-dedicated-her-entire-life-for-human-welfare-baghel-489374'],
  db: ['Chhattisgarh Gyan: Devdas Banjare', 'https://www.chhattisgarhgyan.in/2020/12/devdas-banjare.html'],
  rb: ['Drishti IAS: Dr Radheshyam Barle', 'https://drishtiias.com/pdf/1719830118.pdf']
};

export const READ = [
  // the seven teachings, in the same order as the recorded voices
  ['sid', 'सतनाम पर विश्वास रखो', 'Trust in Satnam, the one truth without form.', 'सत्य ही ईश्वर है, और उसका कोई रूप नहीं।', 'सत ह भगवान आय, अउ ओकर कोनो रूप नइ हे।', 'sat'],
  ['sid', 'मूर्ति पूजा मत करो', 'Worship no idols. Truth has no shape.', 'सत्य का कोई आकार नहीं होता।', 'सत के कोनो आकार नइ होवय।', 'sat'],
  ['sid', 'जाति-पाति के प्रपंच में मत पड़ो', 'Do not be caught in caste. Every person is equal.', 'हर इंसान बराबर है।', 'सब्बो मनखे बरोबर हें।', 'sat'],
  ['sid', 'मांस मत खाओ', 'Harm no living being, and eat no meat.', 'किसी जीव को कष्ट मत दो।', 'कोनो जीव ल दुख झन देवव।', 'sat'],
  ['sid', 'मदिरा और नशा मत करो', 'Stay free of liquor and every other addiction.', 'शराब और हर तरह के नशे से दूर रहो।', 'दारू अउ सब्बो नसा ले दुरिहा रहव।', 'sat'],
  ['sid', 'पराई स्त्री को माता-बहन मानो', 'Honour every woman as a mother or a sister.', 'हर स्त्री का सम्मान करो।', 'सब्बो नारी के सम्मान करव।', 'sat'],
  ['sid', 'मेहनत और सेवा का जीवन जियो', 'Live by honest work, and serve others.', 'ईमानदारी से कमाओ और दूसरों की सेवा करो।', 'ईमानदारी ले कमावव अउ दूसर के सेवा करव।', 'sat'],

  ['vani', 'सत ह मनखे के गहना आय', 'Truth is the ornament a person wears. Gold can be lost, a truthful name cannot.', 'सत्य ही मनुष्य का गहना है। सोना खो सकता है, सच्चा नाम नहीं।', 'सोना गँवा सकथे, फेर सच्चा नाँव नइ गँवाय।', 'lr'],
  ['vani', 'मनखे मनखे एक समान', 'All human beings are equal. These four words hold the whole message of the Guru.', 'सब इंसान बराबर हैं। इन चार शब्दों में गुरु का पूरा संदेश है।', 'सब्बो मनखे बरोबर हें। ये चार सब्द म गुरु के पूरा संदेश हे।', 'dk'],
  ['vani', 'सतनाम ल अपन आचरण में उतारव', 'Bring Satnam into the way you live. Speaking of truth is the start, acting on it is the path.', 'सतनाम को अपने आचरण में उतारो। सत्य बोलना शुरुआत है, उस पर चलना रास्ता है।', 'सत गोठियाना सुरुआत आय, सत म चलना रद्दा आय।', 'lr'],
  ['vani', 'सतनाम घट घट म समाय हे', 'Satnam lives in every heart. Whoever you meet today carries it too.', 'सतनाम हर हृदय में बसा है। आज आप जिससे भी मिलें, उसमें भी।', 'आज तुमन जेकर ले मिलहू, ओकरो भीतर सतनाम हे।', 'dk'],
  ['vani', 'नियाव सब बर बरोबर होथे', 'Justice is the same for everyone, rich or poor, near or far.', 'न्याय सबके लिए बराबर है, अमीर हो या गरीब, अपना हो या पराया।', 'धनी होय के गरीब, अपन होय के पराया, नियाव एके आय।', 'dk'],
  ['vani', 'मेहनत के रोटी ह सुख के आधार आय', 'Bread earned by honest work is the ground on which happiness stands.', 'मेहनत की रोटी ही सुख का आधार है।', 'अपन पसीना के कमाई म असली सुख हे।', 'lr'],
  ['vani', 'पानी पीहू छान के, गुरु बनाहू जान के', 'Strain water before you drink it, and know a guru well before you follow him.', 'पानी छानकर पियो, और गुरु को परखकर ही गुरु बनाओ।', 'बिन जाँचे परखे न पानी पियव, न कोनो ल गुरु मानव।', 'dk'],
  ['vani', 'अपन ल हीनहर अऊ कमजोर झन मानहू', 'Never think of yourself as low or weak. You are equal to anyone.', 'अपने को छोटा या कमज़ोर मत मानो। आप किसी से कम नहीं।', 'तुमन कोनो ले कम नइ हव।', 'dk'],
  ['vani', 'सत ल कमजोर झन मानहू', 'Never think that truth is weak. It may be slow, but it stands.', 'सत्य को कमज़ोर मत समझो। उसे देर लग सकती है, पर वह टिकता है।', 'सत ल बेर लग सकथे, फेर ओ ह टिके रहिथे।', 'dk'],
  ['vani', 'जइसे खाबे अन्न, तइसे बनही मन', 'As the food, so the mind. Eat clean, and earn cleanly what you eat.', 'जैसा अन्न, वैसा मन। शुद्ध खाओ, और ईमानदारी का खाओ।', 'सुद्ध खावव, अउ ईमान के कमाई खावव।', 'dk'],
  ['vani', 'सबर के फल मीठ होथे', 'The fruit of patience is sweet.', 'धीरज का फल मीठा होता है। आज एक काम बिना जल्दबाज़ी के करें।', 'आज एक काम ल बिन हड़बड़ी के करव।', 'dk'],
  ['vani', 'मया के बंधना असली ए', 'The bond of love is the real bond.', 'प्रेम का बंधन ही असली बंधन है। आज अपनों से प्रेम से बोलें।', 'आज अपन मन ले मया ले गोठियावव।', 'dk'],
  ['vani', 'दाई-ददा अऊ गुरु ल सनमान देवव', 'Give respect to your mother, your father and your guru.', 'माता-पिता और गुरु का सम्मान करो। आज उनका हाल पूछें।', 'आज ओमन के हालचाल पूछव।', 'dk'],
  ['vani', 'इही जनम ल सुधारना सांचा हे', 'To better this very life is the true work. Do not wait for another.', 'इसी जन्म को सुधारना सच्चा काम है। दूसरे जन्म की राह मत देखो।', 'दूसर जनम के रद्दा झन देखव।', 'dk'],
  ['vani', 'गियान के पंथ किरपान के धार ए', 'The path of knowledge is like the edge of a sword. Walk it with care.', 'ज्ञान का रास्ता तलवार की धार जैसा है। सँभलकर चलो।', 'गियान के रद्दा म सम्हल के रेंगव।', 'dk'],
  ['vani', 'खेती बर पानी अव संत के बानी ल जतन के राखिहव', 'Keep two things with care: water for the fields, and the words of the wise.', 'खेती के लिए पानी और संत की वाणी, दोनों को सँभालकर रखो।', 'पानी अउ संत के गोठ, दूनो ल बचा के राखव।', 'ck'],
  ['vani', 'मंदिरवा म का करे जईबो, अपन घट के ही देव ल मनईबो', 'Why search far away? Honour the divine that lives in your own heart.', 'दूर क्यों खोजें? अपने हृदय में बसे ईश्वर को मनाएँ।', 'दुरिहा काबर खोजन? अपन हिरदे के देव ल मनावन।', 'ck'],
  ['vani', 'सतनाम ह जीवन के आधार आय', 'Satnam is the ground of life. On a hard day, begin again from one true thing.', 'सतनाम जीवन का आधार है। कठिन दिन में एक सच्ची बात से फिर शुरू करें।', 'कठिन दिन म एक सच्चा गोठ ले फेर सुरू करव।', 'lr'],
  ['vani', 'बइला-भईसा ल दोपहर म हल मत चलाव', 'Do not plough with oxen in the midday heat. The Guru asked for kindness to working animals too.', 'दोपहर में बैलों से हल मत चलाओ। गुरु ने काम करने वाले पशुओं पर भी दया सिखाई।', 'गुरु ह कमइया पसु मन बर घलो दया सिखाइन।', 'ck'],
  ['vani', 'जन्म से मनखे मनखे सब एक बरोबर होथे', 'By birth all people are the same. What we do is what sets us apart.', 'जन्म से सब बराबर हैं। पहचान कर्म से बनती है।', 'पहिचान करम ले बनथे, जनम ले नइ।', 'lr'],
  ['vani', 'सतनाम ल जानव, समझव, परखव तब मानव', 'Know it, understand it, test it, and only then believe it.', 'पहले जानो, समझो और परखो, तब मानो।', 'आँखी मूँद के कोनो बात ल झन मानव।', 'ck'],
  ['vani', 'रिस अऊ भरम ल तियागथे तेखर बनथे', 'Things go well for the one who lets go of anger and doubt.', 'जो क्रोध और भ्रम छोड़ देता है, उसी का काम बनता है।', 'आज एक ठन रिस ल छोड़ देवव।', 'dk'],
  ['vani', 'मोर संत मन मोला काखरो ले बड़े झन कहिहौ', 'The Guru asked his followers never to call him greater than anyone else.', 'गुरु ने कहा, मुझे किसी से बड़ा मत कहना। यही सच्ची विनम्रता है।', 'गुरु ह अपन ल घलो कोनो ले बड़े नइ मानिन।', 'dk'],

  ['msg', 'अतिथि का सम्मान', 'Welcome a guest with respect, as one of your own.', 'घर आए अतिथि का आदर करो, जैसे कोई अपना आया हो।', 'घर आय सगा के मान करव।', 'tb'],
  ['msg', 'कुआँ और तालाब बनाओ', 'Build wells and ponds that quench everyone’s thirst.', 'ऐसा काम करो जिससे सबकी प्यास बुझे।', 'अइसन काम करव जेकर ले सब्बो के पियास बुझय।', 'tb'],
  ['msg', 'पीठ पीछे बुराई मत करो', 'Speak ill of no one behind their back. It breaks homes and villages.', 'चुगली घर और समाज को तोड़ती है।', 'चारी-चुगली ह घर अउ समाज ल टोरथे।', 'tb'],
  ['msg', 'धरती को सँवारो', 'The earth is ours to care for. Leave one place cleaner today.', 'यह धरती हमारी है, इसे सँवारना हमारा काम है। आज एक जगह साफ़ करें।', 'ये धरती हमर आय। आज एक जघा ल साफ करव।', 'tb'],
  ['msg', 'दुखी की सेवा सबसे बड़ा धर्म', 'To serve the poor and the suffering is the highest duty.', 'गरीब और दुखी की सेवा से बड़ा कोई धर्म नहीं।', 'गरीब अउ दुखिया के सेवा ले बड़े कोनो धरम नइ हे।', 'tb'],
  ['msg', 'पहले घर, फिर भक्ति', 'First set aside what your home needs for the year. Then give your mind to devotion.', 'पहले घर के साल भर के खर्च का प्रबंध करो, फिर मन से भक्ति करो।', 'पहिली घर के साल भर के बेवस्था करव, तब भक्ति करव।', 'tb'],
  ['msg', 'बैरी से भी प्रेम', 'Keep love even for the one who opposes you.', 'जो विरोध करे, उससे भी प्रेम रखो।', 'बैरी ले घलो मया राखव।', 'tb'],
  ['msg', 'बाँटकर खाओ', 'Share what you have, and do not put off a good deed.', 'जो है उसे बाँटो, और अच्छा काम कल पर मत टालो।', 'जउन हे तेला बाँट के खावव, अउ बने काम ल काली बर झन टारव।', 'tb'],
  ['msg', 'चोरी और लालच से दूर', 'Keep away from theft and greed. They take away the will to work.', 'चोरी और लालच मेहनत की आदत छीन लेते हैं।', 'चोरी अउ लालच ले दुरिहा रहव।', 'tb'],
  ['msg', 'धन का सही उपयोग', 'Do not waste what you earn. Spend it where it does good.', 'कमाई को व्यर्थ मत उड़ाओ, भले काम में लगाओ।', 'कमई ल फालतू झन उड़ावव, बने काम म लगावव।', 'tb'],
  ['msg', 'जन्म से कोई बड़ा नहीं', 'No one becomes great by the family they are born in.', 'किसी कुल में जन्म लेने से कोई महान नहीं हो जाता।', 'कोनो कुल म जनम ले ले कोनो बड़े नइ हो जाय।', 'tb'],

  ['life', 'गिरौद का बालक', 'On 18 December 1756, Ghasidas was born in the village of Girod.', '18 दिसंबर 1756 को गिरौद गाँव में घासीदास जी का जन्म हुआ।', '18 दिसंबर 1756 के गिरौद गाँव म घासीदास जी के जनम होइस।', 'gg', '12-18'],
  ['life', 'माता अमरौतिन, पिता महंगूदास', 'The Guru’s mother was Amrautin Mata, and his father was Mahangu Das.', 'गुरु की माता अमरौतिन और पिता महंगूदास थे।', 'गुरु के दाई अमरौतिन अउ ददा महंगूदास रहिन।', 'gg'],
  ['life', 'माता सफुरा', 'Safura Mata was the Guru’s wife. Guru Amardas and Guru Balakdas were their sons, and Mata Sahodra their daughter.', 'सफुरा माता गुरु की पत्नी थीं। गुरु अमरदास और गुरु बालकदास उनके पुत्र थे, और माता सहोद्रा पुत्री।', 'सफुरा माता गुरु के सुवारी रहिन। गुरु अमरदास अउ गुरु बालकदास ओमन के बेटा, अउ माता सहोद्रा बेटी रहिन।', 'gg'],
  ['life', 'सवाल की यात्रा', 'He travelled far, looking for an answer to the pain of caste.', 'जाति के भेदभाव का हल खोजते हुए वे दूर-दूर तक गए।', 'जाति-भेद के हल खोजत ओमन दुरिहा-दुरिहा तक गिन।', 'gg'],
  ['life', 'सारंगढ़ से वापसी', 'It is told that he turned back at Sarangarh on a long pilgrimage, with one word on his lips: Satnam.', 'कहते हैं, लंबी तीर्थयात्रा में वे सारंगढ़ से ही लौट आए, होंठों पर एक शब्द लिए: सतनाम।', 'कहिथें, लंबा तीरथ जात्रा म ओमन सारंगढ़ ले लहुट आइन, मुँह म एके सब्द रहिस: सतनाम।', 'gp'],
  ['life', 'छाता पहाड़ के छह महीने', 'For six months he did hard penance on Chhata Pahad, in the Sonakhan forest.', 'सोनाखान के जंगल में छाता पहाड़ पर उन्होंने छह महीने कठोर तप किया।', 'सोनाखान के जंगल म छाता पहाड़ म ओमन छै महीना कठोर तप करिन।', 'sm'],
  ['life', 'नाम से जाति हटाई', 'He asked his followers to drop the names that showed caste, and to call themselves Satnami.', 'उन्होंने कहा, जाति बताने वाले नाम छोड़ो और अपने को सतनामी कहो।', 'ओमन कहिन, जाति बतइया नाँव ल छोड़व अउ अपन ल सतनामी कहव।', 'gg'],
  ['life', 'जैतखाम का अर्थ', 'Jait means victory and khaam means pillar. The white pillar and white flag stand for truth and peace.', 'जैत यानी जीत, खाम यानी खंभा। सफ़ेद खंभा और सफ़ेद पालो सत्य और शांति के चिह्न हैं।', 'जैत माने जीत, खाम माने खंभा। सादा खंभा अउ सादा पालो सत अउ सांति के चिन्हा आय।', 'gg'],

  ['past', 'सतनाम पंथ की शुरुआत', 'Around 1820 the Satnam Panth took shape in Chhattisgarh.', 'लगभग 1820 में छत्तीसगढ़ में सतनाम पंथ ने आकार लिया।', '1820 के लगभग छत्तीसगढ़ म सतनाम पंथ के सुरुआत होइस।', 'sp'],
  ['past', 'नारनौल, 1672', 'In 1672 the Satnamis of Narnaul rose against the Mughal rule of Aurangzeb.', '1672 में नारनौल के सतनामियों ने औरंगज़ेब के मुग़ल शासन का सामना किया।', '1672 म नारनौल के सतनामी मन औरंगजेब के मुगल राज के सामना करिन।', 'nr'],
  ['past', 'गुरु बालकदास का जन्म', 'Guru Balakdas, son of the Guru, is said to have been born on 18 August 1805.', 'गुरु के पुत्र गुरु बालकदास का जन्म 18 अगस्त 1805 को बताया जाता है।', 'गुरु के बेटा गुरु बालकदास के जनम 18 अगस्त 1805 के बताय जाथे।', 'gb', '08-18'],
  ['past', 'रावटी', 'Guru Balakdas went from village to village and held gatherings called ravati, to spread Satnam.', 'गुरु बालकदास ने गाँव-गाँव जाकर रावटी लगाई और सतनाम फैलाया।', 'गुरु बालकदास गाँव-गाँव जाके रावटी लगाइन अउ सतनाम बगराइन।', 'gb'],
  ['past', 'अखाड़ा', 'Guru Balakdas started akhadas, so that people could learn to protect themselves.', 'गुरु बालकदास ने अखाड़े शुरू किए, ताकि लोग अपनी रक्षा करना सीखें।', 'गुरु बालकदास अखाड़ा सुरू करिन, ताकि मनखे मन अपन रक्छा करे बर सीखँय।', 'gb'],
  ['past', 'शहीद गुरु बालकदास', 'Guru Balakdas was attacked at Aurabandha on the night of 16 March 1860, and died the next day.', '16 मार्च 1860 की रात औराबांधा में गुरु बालकदास पर हमला हुआ। अगले दिन वे शहीद हो गए।', '16 मार्च 1860 के रात औराबांधा म गुरु बालकदास उपर हमला होइस। बिहान दिन ओमन सहीद होगिन।', 'gb', '03-17'],
  ['past', 'सतनामी महासभा', 'In the 1920s the Satnami Mahasabha was formed to work for reform in the community.', '1920 के दशक में समाज सुधार के लिए सतनामी महासभा बनी।', '1920 के दसक म समाज सुधार बर सतनामी महासभा बनिस।', 'sp'],
  ['past', 'पहला जयंती मेला', 'The first jayanti fair at Girodpuri is said to have been held in 1932.', 'गिरौदपुरी में पहला जयंती मेला 1932 में लगा बताया जाता है।', 'गिरौदपुरी म पहिली जयंती मेला 1932 म भरिस बताय जाथे।', 'gp'],
  ['past', 'डाक टिकट', 'In 1987 India issued a postage stamp of Guru Ghasidas.', '1987 में भारत ने गुरु घासीदास पर डाक टिकट जारी किया।', '1987 म भारत ह गुरु घासीदास के डाक टिकट निकालिस।', 'gg'],
  ['past', 'गुरु के नाम का विश्वविद्यालय', 'Guru Ghasidas Vishwavidyalaya in Bilaspur is a central university that carries the Guru’s name.', 'बिलासपुर का गुरु घासीदास विश्वविद्यालय एक केंद्रीय विश्वविद्यालय है।', 'बिलासपुर के गुरु घासीदास विश्वविद्यालय एक केंद्रीय विश्वविद्यालय आय।', 'gg'],
  ['past', 'गुरु के नाम का जंगल', 'A national park in Chhattisgarh also carries the name of Guru Ghasidas.', 'छत्तीसगढ़ का एक राष्ट्रीय उद्यान भी गुरु घासीदास के नाम पर है।', 'छत्तीसगढ़ के एक राष्ट्रीय उद्यान घलो गुरु घासीदास के नाँव म हे।', 'gg'],

  ['dham', 'गिरौदपुरी का मेला', 'Every Phalgun, on the 5th, 6th and 7th days of the bright half, lakhs of people come to Girodpuri.', 'हर फागुन शुक्ल पंचमी से सप्तमी तक लाखों लोग गिरौदपुरी आते हैं।', 'हर फागुन के अँजोरी पाख म पंचमी ले सप्तमी तक लाखों मनखे गिरौदपुरी आथें।', 'sm'],
  ['dham', 'भंडारपुरी धाम', 'Bhandarpuri was the seat of the guru lineage. A mela gathers there around Dussehra.', 'भंडारपुरी गुरु परंपरा की गद्दी रही है। दशहरे के आसपास वहाँ मेला लगता है।', 'भंडारपुरी गुरु परंपरा के गद्दी आय। दसहरा के तीर-तखार उहाँ मेला भरथे।', 'dh'],
  ['dham', 'तेलासीपुरी धाम', 'Telasi is remembered for the tapasya of Guru Amardas, and for the old bada there.', 'तेलासी गुरु अमरदास की तपस्या और पुराने बाड़े के लिए याद किया जाता है।', 'तेलासी ल गुरु अमरदास के तपस्या अउ जुन्ना बाड़ा बर सुरता करे जाथे।', 'dh'],
  ['dham', 'चटुआपुरी धाम', 'On the bank of the Shivnath stands the samadhi of Guru Amardas, the Guru’s eldest son.', 'शिवनाथ नदी के किनारे गुरु के बड़े पुत्र गुरु अमरदास की समाधि है।', 'सिवनाथ नदिया के तीर म गुरु के बड़े बेटा गुरु अमरदास के समाधि हे।', 'dh'],
  ['dham', 'खडुवापुरी धाम', 'Khaduapuri, near Simga, is linked with Guru Agamdas and Minimata.', 'सिमगा के पास खडुवापुरी गुरु अगमदास और मिनीमाता से जुड़ा है।', 'सिमगा तीर के खडुवापुरी गुरु अगमदास अउ मिनीमाता ले जुड़े हे।', 'dh'],
  ['dham', 'कुआं बोड़सरा धाम', 'The bada of Guru Balakdas stands at Kuan Bodsara, in Bilaspur district.', 'बिलासपुर ज़िले के कुआं बोड़सरा में गुरु बालकदास का बाड़ा है।', 'बिलासपुर जिला के कुआं बोड़सरा म गुरु बालकदास के बाड़ा हे।', 'dh'],
  ['dham', 'खपरीपुरी धाम', 'Khapripuri, on the Raipur to Baloda Bazar road, is linked with Guru Asakaran Das.', 'रायपुर–बलौदाबाज़ार मार्ग पर खपरीपुरी गुरु आसकरण दास से जुड़ा है।', 'रायपुर-बलौदाबाजार रद्दा म खपरीपुरी गुरु आसकरण दास ले जुड़े हे।', 'dh'],

  ['jan', 'पंथी नृत्य', 'Panthi is a dance and also a prayer. The Satnamis dance it in devotion to Guru Ghasidas.', 'पंथी नृत्य भी है और प्रार्थना भी। सतनामी इसे गुरु घासीदास की भक्ति में करते हैं।', 'पंथी नाच घलो आय अउ पराथना घलो। सतनामी मन एला गुरु घासीदास के भक्ति म नाचथें।', 'pn'],
  ['jan', 'मिनीमाता', 'Minimata is remembered as the first woman from Chhattisgarh to sit in the Lok Sabha.', 'मिनीमाता को छत्तीसगढ़ की पहली महिला सांसद के रूप में याद किया जाता है।', 'मिनीमाता ल छत्तीसगढ़ के पहिली महिला सांसद के रूप म सुरता करे जाथे।', 'mp', '03-15'],
  ['jan', 'मिनीमाता का काम', 'Minimata stood against untouchability, child marriage and dowry all her life.', 'मिनीमाता जीवन भर छुआछूत, बाल विवाह और दहेज के ख़िलाफ़ खड़ी रहीं।', 'मिनीमाता जिनगी भर छुआछूत, बाल बिहाव अउ दहेज के खिलाफ खड़े रहिन।', 'mm'],
  ['jan', 'मिनीमाता की याद', 'In August 1972 Minimata died in an air crash. On 14 August the Lok Sabha stopped to honour her.', 'अगस्त 1972 में विमान दुर्घटना में मिनीमाता का निधन हुआ। 14 अगस्त को लोकसभा ने उन्हें श्रद्धांजलि दी।', 'अगस्त 1972 म हवई जहाज दुरघटना म मिनीमाता के निधन होइस। 14 अगस्त के लोकसभा ह ओला सरधांजलि दिस।', 'ls', '08-11'],
  ['jan', 'देवदास बंजारे', 'Devdas Banjare, born on 1 January 1947, took the Panthi dance from the village to the world.', '1 जनवरी 1947 को जन्मे देवदास बंजारे ने पंथी नृत्य को गाँव से दुनिया तक पहुँचाया।', '1 जनवरी 1947 के जनमे देवदास बंजारे ह पंथी नाच ल गाँव ले दुनिया तक पहुँचाइस।', 'db', '01-01'],
  ['jan', 'गिरौदपुरी में सोने का पदक', 'In 1972 the group of Devdas Banjare danced at the Girodpuri mela and won a gold medal.', '1972 में देवदास बंजारे के दल ने गिरौदपुरी मेले में पंथी नृत्य किया और स्वर्ण पदक पाया।', '1972 म देवदास बंजारे के दल ह गिरौदपुरी मेला म पंथी नाचिस अउ सोन के पदक पाइस।', 'db'],
  ['jan', 'डॉ. राधेश्याम बारले', 'Panthi dancer Dr Radheshyam Barle received the Padma Shri in November 2021.', 'पंथी नर्तक डॉ. राधेश्याम बारले को नवंबर 2021 में पद्मश्री मिला।', 'पंथी नर्तक डॉ. राधेश्याम बारले ल नवंबर 2021 म पद्मश्री मिलिस।', 'rb']
];
export const KINDS = { sid: 'One of the seven teachings', vani: 'A saying of the Guru', msg: 'A message of the Guru', life: 'Life of the Guru', past: 'From our history', dham: 'A place of pilgrimage', jan: 'People and Panthi' };

// spread the kinds evenly, never the same kind two days in a row
const ORDER = (() => { const by = {}, used = {}, out = []; READ.forEach((r, i) => (by[r[0]] ??= []).push(i)); let last = ''; while (out.length < READ.length) { const k = Object.keys(by).filter(k => (used[k] | 0) < by[k].length).sort((a, b) => (a === last) - (b === last) || ((used[a] | 0) + .5) / by[a].length - ((used[b] | 0) + .5) / by[b].length)[0]; out.push(by[k][used[k] | 0]); used[k] = (used[k] | 0) + 1; last = k; } return out; })();
// the reading of a day, written like 2026-12-27. A reading with its own date is shown on that date.
export function readingOf(day) { const own = READ.findIndex(r => r[6] === day.slice(5)), i = own >= 0 ? own : ORDER[Math.floor(Date.parse(day) / 864e5) % ORDER.length], [kind, hi, en, h, c, from] = READ[i]; return { i, kind, hi, en, words: { en, hi: h, cg: c }, from: FROM[from], voice: 't' + (i + 1), who: kind === 'sid' ? 'teach' : 't' + (i + 1) }; }
