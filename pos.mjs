export const DENOMINATIONS = [10000, 5000, 2000, 1000, 500, 100, 50, 10, 5, 1];
export const PRODUCTS = [
  { id: '1001', name: 'Mjólk', detail: '1 lítri', category: 'Mjólkurvörur', icon: 'milk', price: 250, easy: 20, color: '#e4effa' },
  { id: '1002', name: 'Brauð', detail: '1 pakki', category: 'Brauð og kex', icon: 'bread', price: 500, easy: 50, color: '#fbefdc' },
  { id: '1003', name: 'Epli', detail: '1 stykki', category: 'Ávextir og grænmeti', icon: 'apple', price: 100, easy: 10, color: '#f9e5e1' },
  { id: '1004', name: 'Banani', detail: '1 stykki', category: 'Ávextir og grænmeti', icon: 'banana', price: 150, easy: 10, color: '#fbf3cf' },
  { id: '1005', name: 'Ostur', detail: '1 pakki', category: 'Mjólkurvörur', icon: 'cheese', price: 700, easy: 50, color: '#fbf0cf' },
  { id: '1006', name: 'Egg', detail: '6 stykki', category: 'Vöruskápur', icon: 'eggs', price: 600, easy: 50, color: '#f1e9e0' },
  { id: '1007', name: 'Skyr', detail: '1 dós', category: 'Mjólkurvörur', icon: 'skyr', price: 300, easy: 20, color: '#e5eafa' },
  { id: '1008', name: 'Safi', detail: '1 lítri', category: 'Drykkir', icon: 'juice', price: 400, easy: 20, color: '#fff0d8' },
  { id: '1009', name: 'Gulrætur', detail: '1 poki', category: 'Ávextir og grænmeti', icon: 'carrot', price: 350, easy: 20, color: '#fae9d9' },
  { id: '1010', name: 'Kex', detail: '1 pakki', category: 'Brauð og kex', icon: 'cookies', price: 450, easy: 20, color: '#f1e6db' },
  { id: '1011', name: 'Vatn', detail: '1 flaska', category: 'Drykkir', icon: 'water', price: 200, easy: 10, color: '#e0f0f3' },
  { id: '1012', name: 'Morgunkorn', detail: '1 pakki', category: 'Vöruskápur', icon: 'cereal', price: 650, easy: 50, color: '#f9e3d8' },
  { id: '1013', name: 'Jógúrt', detail: '1 dós', category: 'Mjólkurvörur', icon: 'yogurt', price: 200, easy: 10, color: '#f7e1ea' },
  { id: '1014', name: 'Gúrka', detail: '1 stykki', category: 'Ávextir og grænmeti', icon: 'cucumber', price: 300, easy: 20, color: '#e0eedc' },
  { id: '1015', name: 'Kaffi', detail: '1 pakki', category: 'Drykkir', icon: 'coffee', price: 1000, easy: 100, color: '#e8e2de' },
  { id: '1016', name: 'Smjör', detail: '1 pakki', category: 'Mjólkurvörur', icon: 'butter', price: 500, easy: 50, color: '#f9efd1' },
  {"id": "1017", "name": "Rjómi", "detail": "250 ml", "category": "Mjólkurvörur", "icon": "carton", "price": 400, "easy": 20, "color": "#e7edf8", "artLabel": "RJÓMI", "artColor": "#a77599"},
  {"id": "1018", "name": "Sýrður rjómi", "detail": "1 dós", "category": "Mjólkurvörur", "icon": "tub", "price": 350, "easy": 20, "color": "#e7edf8", "artLabel": "SÝRÐUR RJÓMI", "artColor": "#609c76"},
  {"id": "1019", "name": "Kotasæla", "detail": "1 dós", "category": "Mjólkurvörur", "icon": "tub", "price": 450, "easy": 20, "color": "#e7edf8", "artLabel": "KOTASÆLA", "artColor": "#79a4b1"},
  {"id": "1020", "name": "Rjómaostur", "detail": "1 dós", "category": "Mjólkurvörur", "icon": "tub", "price": 500, "easy": 50, "color": "#e7edf8", "artLabel": "RJÓMAOSTUR", "artColor": "#bd8c67"},
  {"id": "1021", "name": "Súrmjólk", "detail": "1 lítri", "category": "Mjólkurvörur", "icon": "carton", "price": 300, "easy": 20, "color": "#e7edf8", "artLabel": "SÚRMJÓLK", "artColor": "#6a9a76"},
  {"id": "1022", "name": "Kakómjólk", "detail": "250 ml", "category": "Mjólkurvörur", "icon": "carton", "price": 250, "easy": 10, "color": "#e7edf8", "artLabel": "KAKÓ", "artColor": "#9f795d"},
  {"id": "1023", "name": "Ís", "detail": "1 box", "category": "Mjólkurvörur", "icon": "icecream", "price": 800, "easy": 50, "color": "#e7edf8", "artLabel": "ÍS", "artColor": "#b87b9a"},
  {"id": "1024", "name": "Rúnnstykki", "detail": "1 stykki", "category": "Brauð og kex", "icon": "roll", "price": 150, "easy": 10, "color": "#f8edda", "artLabel": "RÚNNSTYKKI", "artColor": "#d7a05e"},
  {"id": "1025", "name": "Kringla", "detail": "1 stykki", "category": "Brauð og kex", "icon": "pretzel", "price": 200, "easy": 10, "color": "#f8edda", "artLabel": "KRINGLA", "artColor": "#c59253"},
  {"id": "1026", "name": "Flatkökur", "detail": "1 pakki", "category": "Brauð og kex", "icon": "flatbread", "price": 400, "easy": 20, "color": "#f8edda", "artLabel": "FLATKÖKUR", "artColor": "#a88053"},
  {"id": "1027", "name": "Rúgbrauð", "detail": "1 pakki", "category": "Brauð og kex", "icon": "loaf", "price": 500, "easy": 50, "color": "#f8edda", "artLabel": "RÚGBRAUÐ", "artColor": "#77513d"},
  {"id": "1028", "name": "Hrökkbrauð", "detail": "1 pakki", "category": "Brauð og kex", "icon": "crackers", "price": 350, "easy": 20, "color": "#f8edda", "artLabel": "HRÖKKBRAUÐ", "artColor": "#b69159"},
  {"id": "1029", "name": "Tortillur", "detail": "1 pakki", "category": "Brauð og kex", "icon": "tortilla", "price": 450, "easy": 20, "color": "#f8edda", "artLabel": "TORTILLUR", "artColor": "#d8bc80"},
  {"id": "1030", "name": "Kleinur", "detail": "1 poki", "category": "Brauð og kex", "icon": "kleina", "price": 500, "easy": 50, "color": "#f8edda", "artLabel": "KLEINUR", "artColor": "#bd8e4c"},
  {"id": "1031", "name": "Muffins", "detail": "1 stykki", "category": "Brauð og kex", "icon": "muffin", "price": 250, "easy": 10, "color": "#f8edda", "artLabel": "MUFFINS", "artColor": "#b88c68"},
  {"id": "1032", "name": "Skonsur", "detail": "4 stykki", "category": "Brauð og kex", "icon": "pancake", "price": 400, "easy": 20, "color": "#f8edda", "artLabel": "SKONSUR", "artColor": "#d9a85d"},
  {"id": "1033", "name": "Appelsína", "detail": "1 stykki", "category": "Ávextir og grænmeti", "icon": "orange", "price": 150, "easy": 10, "color": "#e8f1de", "artLabel": "APPELSÍNA", "artColor": "#e8a13e"},
  {"id": "1034", "name": "Pera", "detail": "1 stykki", "category": "Ávextir og grænmeti", "icon": "pear", "price": 150, "easy": 10, "color": "#e8f1de", "artLabel": "PERA", "artColor": "#a9b75d"},
  {"id": "1035", "name": "Vínber", "detail": "1 askja", "category": "Ávextir og grænmeti", "icon": "grapes", "price": 600, "easy": 50, "color": "#e8f1de", "artLabel": "VÍNBER", "artColor": "#846b9f"},
  {"id": "1036", "name": "Jarðarber", "detail": "1 askja", "category": "Ávextir og grænmeti", "icon": "strawberry", "price": 700, "easy": 50, "color": "#e8f1de", "artLabel": "JARÐARBER", "artColor": "#d96664"},
  {"id": "1037", "name": "Bláber", "detail": "1 askja", "category": "Ávextir og grænmeti", "icon": "blueberries", "price": 650, "easy": 50, "color": "#e8f1de", "artLabel": "BLÁBER", "artColor": "#607eaa"},
  {"id": "1038", "name": "Sítróna", "detail": "1 stykki", "category": "Ávextir og grænmeti", "icon": "lemon", "price": 150, "easy": 10, "color": "#e8f1de", "artLabel": "SÍTRÓNA", "artColor": "#edcc5a"},
  {"id": "1039", "name": "Vatnsmelóna", "detail": "1 stykki", "category": "Ávextir og grænmeti", "icon": "watermelon", "price": 900, "easy": 100, "color": "#e8f1de", "artLabel": "VATNSMELÓNA", "artColor": "#df796e"},
  {"id": "1040", "name": "Ananas", "detail": "1 stykki", "category": "Ávextir og grænmeti", "icon": "pineapple", "price": 700, "easy": 50, "color": "#e8f1de", "artLabel": "ANANAS", "artColor": "#cdaa4d"},
  {"id": "1041", "name": "Lárpera", "detail": "1 stykki", "category": "Ávextir og grænmeti", "icon": "avocado", "price": 300, "easy": 20, "color": "#e8f1de", "artLabel": "LÁRPERA", "artColor": "#83a164"},
  {"id": "1042", "name": "Tómatur", "detail": "1 stykki", "category": "Ávextir og grænmeti", "icon": "tomato", "price": 100, "easy": 10, "color": "#e8f1de", "artLabel": "TÓMATUR", "artColor": "#cf6256"},
  {"id": "1043", "name": "Kartöflur", "detail": "1 poki", "category": "Ávextir og grænmeti", "icon": "potatoes", "price": 500, "easy": 50, "color": "#e8f1de", "artLabel": "KARTÖFLUR", "artColor": "#bc9a6a"},
  {"id": "1044", "name": "Laukur", "detail": "1 stykki", "category": "Ávextir og grænmeti", "icon": "onion", "price": 100, "easy": 10, "color": "#e8f1de", "artLabel": "LAUKUR", "artColor": "#cfa56c"},
  {"id": "1045", "name": "Paprika", "detail": "1 stykki", "category": "Ávextir og grænmeti", "icon": "pepper", "price": 250, "easy": 20, "color": "#e8f1de", "artLabel": "PAPRIKA", "artColor": "#d36e50"},
  {"id": "1046", "name": "Spergilkál", "detail": "1 stykki", "category": "Ávextir og grænmeti", "icon": "broccoli", "price": 350, "easy": 20, "color": "#e8f1de", "artLabel": "SPERGILKÁL", "artColor": "#628e5e"},
  {"id": "1047", "name": "Salat", "detail": "1 haus", "category": "Ávextir og grænmeti", "icon": "lettuce", "price": 300, "easy": 20, "color": "#e8f1de", "artLabel": "SALAT", "artColor": "#8fb271"},
  {"id": "1048", "name": "Sveppir", "detail": "1 bakki", "category": "Ávextir og grænmeti", "icon": "mushrooms", "price": 400, "easy": 20, "color": "#e8f1de", "artLabel": "SVEPPIR", "artColor": "#b39c87"},
  {"id": "1049", "name": "Eplasafi", "detail": "1 lítri", "category": "Drykkir", "icon": "carton", "price": 400, "easy": 20, "color": "#e0eef2", "artLabel": "EPLASAFI", "artColor": "#8ba854"},
  {"id": "1050", "name": "Gos", "detail": "500 ml", "category": "Drykkir", "icon": "bottle", "price": 300, "easy": 20, "color": "#e0eef2", "artLabel": "GOS", "artColor": "#ba695e"},
  {"id": "1051", "name": "Sóda", "detail": "500 ml", "category": "Drykkir", "icon": "bottle", "price": 250, "easy": 10, "color": "#e0eef2", "artLabel": "SÓDA", "artColor": "#719ead"},
  {"id": "1052", "name": "Te", "detail": "1 pakki", "category": "Drykkir", "icon": "box", "price": 500, "easy": 50, "color": "#e0eef2", "artLabel": "TE", "artColor": "#76a079"},
  {"id": "1053", "name": "Kakó", "detail": "1 pakki", "category": "Drykkir", "icon": "tin", "price": 550, "easy": 50, "color": "#e0eef2", "artLabel": "KAKÓ", "artColor": "#9f7962"},
  {"id": "1054", "name": "Hristingur", "detail": "250 ml", "category": "Drykkir", "icon": "bottle", "price": 450, "easy": 20, "color": "#e0eef2", "artLabel": "HRISTINGUR", "artColor": "#bd8da7"},
  {"id": "1055", "name": "Pasta", "detail": "500 g", "category": "Vöruskápur", "icon": "pasta", "price": 350, "easy": 20, "color": "#f4e9db", "artLabel": "PASTA", "artColor": "#ba8c54"},
  {"id": "1056", "name": "Hrísgrjón", "detail": "1 pakki", "category": "Vöruskápur", "icon": "bag", "price": 400, "easy": 20, "color": "#f4e9db", "artLabel": "HRÍSGRJÓN", "artColor": "#78a28c"},
  {"id": "1057", "name": "Hveiti", "detail": "1 kg", "category": "Vöruskápur", "icon": "bag", "price": 300, "easy": 20, "color": "#f4e9db", "artLabel": "HVEITI", "artColor": "#809dbb"},
  {"id": "1058", "name": "Sykur", "detail": "1 kg", "category": "Vöruskápur", "icon": "bag", "price": 300, "easy": 20, "color": "#f4e9db", "artLabel": "SYKUR", "artColor": "#8caabf"},
  {"id": "1059", "name": "Salt", "detail": "1 pakki", "category": "Vöruskápur", "icon": "tin", "price": 200, "easy": 10, "color": "#f4e9db", "artLabel": "SALT", "artColor": "#7ba3b2"},
  {"id": "1060", "name": "Matarolía", "detail": "1 flaska", "category": "Vöruskápur", "icon": "bottle", "price": 600, "easy": 50, "color": "#f4e9db", "artLabel": "OLÍA", "artColor": "#b3a15a"},
  {"id": "1061", "name": "Sulta", "detail": "1 krukka", "category": "Vöruskápur", "icon": "jar", "price": 450, "easy": 20, "color": "#f4e9db", "artLabel": "SULTA", "artColor": "#b16f85"},
  {"id": "1062", "name": "Hnetusmjör", "detail": "1 krukka", "category": "Vöruskápur", "icon": "jar", "price": 600, "easy": 50, "color": "#f4e9db", "artLabel": "HNETUSMJÖR", "artColor": "#bb9660"},
  {"id": "1063", "name": "Tómatsósa", "detail": "1 flaska", "category": "Vöruskápur", "icon": "sauce", "price": 400, "easy": 20, "color": "#f4e9db", "artLabel": "TÓMATSÓSA", "artColor": "#c76858"},
  {"id": "1064", "name": "Bakaðar baunir", "detail": "1 dós", "category": "Vöruskápur", "icon": "can", "price": 250, "easy": 10, "color": "#f4e9db", "artLabel": "BAUNIR", "artColor": "#88a16e"},
  {"id": "1065", "name": "Túnfiskur", "detail": "1 dós", "category": "Vöruskápur", "icon": "can", "price": 350, "easy": 20, "color": "#f4e9db", "artLabel": "TÚNFISKUR", "artColor": "#7e9cb6"},
  {"id": "1066", "name": "Haframjöl", "detail": "1 pakki", "category": "Vöruskápur", "icon": "bag", "price": 450, "easy": 20, "color": "#f4e9db", "artLabel": "HAFRAMJÖL", "artColor": "#bca279"},
  {"id": "1067", "name": "Hunang", "detail": "1 krukka", "category": "Vöruskápur", "icon": "jar", "price": 700, "easy": 50, "color": "#f4e9db", "artLabel": "HUNANG", "artColor": "#c4a152"},
  {"id": "1068", "name": "Krydd", "detail": "1 glas", "category": "Vöruskápur", "icon": "spice", "price": 250, "easy": 10, "color": "#f4e9db", "artLabel": "KRYDD", "artColor": "#ad8965"},
  {"id": "1069", "name": "Kjúklingur", "detail": "1 bakki", "category": "Kjöt og fiskur", "icon": "chicken", "price": 1500, "easy": 100, "color": "#f5e5e2", "artLabel": "KJÚKLINGUR", "artColor": "#d8a58b"},
  {"id": "1070", "name": "Hakk", "detail": "500 g", "category": "Kjöt og fiskur", "icon": "mince", "price": 1200, "easy": 100, "color": "#f5e5e2", "artLabel": "HAKK", "artColor": "#bf7978"},
  {"id": "1071", "name": "Skinka", "detail": "1 pakki", "category": "Kjöt og fiskur", "icon": "ham", "price": 600, "easy": 50, "color": "#f5e5e2", "artLabel": "SKINKA", "artColor": "#d59a9b"},
  {"id": "1072", "name": "Pylsur", "detail": "1 pakki", "category": "Kjöt og fiskur", "icon": "sausages", "price": 700, "easy": 50, "color": "#f5e5e2", "artLabel": "PYLSUR", "artColor": "#bd806b"},
  {"id": "1073", "name": "Beikon", "detail": "1 pakki", "category": "Kjöt og fiskur", "icon": "bacon", "price": 800, "easy": 50, "color": "#f5e5e2", "artLabel": "BEIKON", "artColor": "#c47c75"},
  {"id": "1074", "name": "Fiskur", "detail": "500 g", "category": "Kjöt og fiskur", "icon": "fish", "price": 1400, "easy": 100, "color": "#f5e5e2", "artLabel": "FISKUR", "artColor": "#8caeb6"},
  {"id": "1075", "name": "Lax", "detail": "500 g", "category": "Kjöt og fiskur", "icon": "salmon", "price": 1800, "easy": 100, "color": "#f5e5e2", "artLabel": "LAX", "artColor": "#dc9983"},
  {"id": "1076", "name": "Fiskibollur", "detail": "1 dós", "category": "Kjöt og fiskur", "icon": "fishballs", "price": 700, "easy": 50, "color": "#f5e5e2", "artLabel": "FISKIBOLLUR", "artColor": "#b6a888"},
  {"id": "1077", "name": "Pítsa", "detail": "1 stykki", "category": "Frystivörur", "icon": "pizza", "price": 1000, "easy": 100, "color": "#e2edf8", "artLabel": "PÍTSA", "artColor": "#ce8a64"},
  {"id": "1078", "name": "Franskar", "detail": "1 poki", "category": "Frystivörur", "icon": "fries", "price": 600, "easy": 50, "color": "#e2edf8", "artLabel": "FRANSKAR", "artColor": "#d3b05a"},
  {"id": "1079", "name": "Frosið grænmeti", "detail": "1 poki", "category": "Frystivörur", "icon": "vegetables", "price": 500, "easy": 50, "color": "#e2edf8", "artLabel": "GRÆNMETI", "artColor": "#81a36c"},
  {"id": "1080", "name": "Fiskistangir", "detail": "1 pakki", "category": "Frystivörur", "icon": "fishfingers", "price": 800, "easy": 50, "color": "#e2edf8", "artLabel": "FISKISTANGIR", "artColor": "#c4a568"},
  {"id": "1081", "name": "Súkkulaði", "detail": "1 plata", "category": "Sælgæti og snakk", "icon": "chocolate", "price": 350, "easy": 20, "color": "#f5e2e9", "artLabel": "SÚKKULAÐI", "artColor": "#98735b"},
  {"id": "1082", "name": "Kartöfluflögur", "detail": "1 poki", "category": "Sælgæti og snakk", "icon": "chips", "price": 500, "easy": 50, "color": "#f5e2e9", "artLabel": "FLÖGUR", "artColor": "#d39a55"},
  {"id": "1083", "name": "Popp", "detail": "1 poki", "category": "Sælgæti og snakk", "icon": "popcorn", "price": 400, "easy": 20, "color": "#f5e2e9", "artLabel": "POPP", "artColor": "#c3906b"},
  {"id": "1084", "name": "Gúmmíbangsar", "detail": "1 poki", "category": "Sælgæti og snakk", "icon": "gummy", "price": 300, "easy": 20, "color": "#f5e2e9", "artLabel": "BANGSAR", "artColor": "#ac87b9"},
  {"id": "1085", "name": "Sleikjó", "detail": "1 stykki", "category": "Sælgæti og snakk", "icon": "lollipop", "price": 100, "easy": 10, "color": "#f5e2e9", "artLabel": "SLEIKJÓ", "artColor": "#d58d9e"},
  {"id": "1086", "name": "Rúsínur", "detail": "1 pakki", "category": "Sælgæti og snakk", "icon": "raisins", "price": 250, "easy": 10, "color": "#f5e2e9", "artLabel": "RÚSÍNUR", "artColor": "#9b7a98"},
  {"id": "1087", "name": "Hnetur", "detail": "1 poki", "category": "Sælgæti og snakk", "icon": "nuts", "price": 450, "easy": 20, "color": "#f5e2e9", "artLabel": "HNETUR", "artColor": "#b99972"},
  {"id": "1088", "name": "Saltstangir", "detail": "1 poki", "category": "Sælgæti og snakk", "icon": "sticks", "price": 350, "easy": 20, "color": "#f5e2e9", "artLabel": "SALTSTANGIR", "artColor": "#c6a064"},
  {"id": "1089", "name": "Handsápa", "detail": "1 flaska", "category": "Hreinlæti og heimili", "icon": "soap", "price": 500, "easy": 50, "color": "#e3eeed", "artLabel": "HANDSÁPA", "artColor": "#88b6aa"},
  {"id": "1090", "name": "Sjampó", "detail": "1 flaska", "category": "Hreinlæti og heimili", "icon": "shampoo", "price": 700, "easy": 50, "color": "#e3eeed", "artLabel": "SJAMPÓ", "artColor": "#9797bb"},
  {"id": "1091", "name": "Tannkrem", "detail": "1 túpa", "category": "Hreinlæti og heimili", "icon": "toothpaste", "price": 400, "easy": 20, "color": "#e3eeed", "artLabel": "TANNKREM", "artColor": "#83acba"},
  {"id": "1092", "name": "Tannbursti", "detail": "1 stykki", "category": "Hreinlæti og heimili", "icon": "toothbrush", "price": 300, "easy": 20, "color": "#e3eeed", "artLabel": "TANNBURSTI", "artColor": "#729db2"},
  {"id": "1093", "name": "Salernispappír", "detail": "4 rúllur", "category": "Hreinlæti og heimili", "icon": "toiletpaper", "price": 900, "easy": 100, "color": "#e3eeed", "artLabel": "PAPPÍR", "artColor": "#b1a4c5"},
  {"id": "1094", "name": "Bréfþurrkur", "detail": "1 pakki", "category": "Hreinlæti og heimili", "icon": "tissues", "price": 300, "easy": 20, "color": "#e3eeed", "artLabel": "ÞURRKUR", "artColor": "#8ab09a"},
  {"id": "1095", "name": "Blautþurrkur", "detail": "1 pakki", "category": "Hreinlæti og heimili", "icon": "wipes", "price": 500, "easy": 50, "color": "#e3eeed", "artLabel": "BLAUTÞURRKUR", "artColor": "#9bbcaf"},
  {"id": "1096", "name": "Uppþvottalögur", "detail": "1 flaska", "category": "Hreinlæti og heimili", "icon": "dishsoap", "price": 500, "easy": 50, "color": "#e3eeed", "artLabel": "UPPÞVOTTUR", "artColor": "#79b294"},
  {"id": "1097", "name": "Þvottaefni", "detail": "1 flaska", "category": "Hreinlæti og heimili", "icon": "detergent", "price": 1500, "easy": 100, "color": "#e3eeed", "artLabel": "ÞVOTTAEFNI", "artColor": "#a89ac3"},
  {"id": "1098", "name": "Svampur", "detail": "1 stykki", "category": "Hreinlæti og heimili", "icon": "sponge", "price": 150, "easy": 10, "color": "#e3eeed", "artLabel": "SVAMPUR", "artColor": "#d8c36a"},
  {"id": "1099", "name": "Ruslapokar", "detail": "1 rúlla", "category": "Hreinlæti og heimili", "icon": "trashbags", "price": 350, "easy": 20, "color": "#e3eeed", "artLabel": "RUSLAPOKAR", "artColor": "#7c9d9c"},
  {"id": "1100", "name": "Tuska", "detail": "1 stykki", "category": "Hreinlæti og heimili", "icon": "cloth", "price": 200, "easy": 10, "color": "#e3eeed", "artLabel": "TUSKA", "artColor": "#9bb0c5"}
];
export const formatNumber = value => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const money = value => `${formatNumber(value)} kr.`;
const searchText = value => value.toLocaleLowerCase('is').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ð/g, 'd').replace(/þ/g, 'th').replace(/æ/g, 'ae');
export function catalogPage(products, { category = 'Allt', query = '', page = 0, pageSize = 16 } = {}) {
  const needle = searchText(query.trim());
  const filtered = products.filter(product => (category === 'Allt' || product.category === category) && (!needle || searchText(`${product.name} ${product.id}`).includes(needle)));
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.max(0, Math.min(page, pages - 1));
  return { items: filtered.slice(current * pageSize, (current + 1) * pageSize), count: filtered.length, page: current, pages, start: filtered.length ? current * pageSize + 1 : 0, end: Math.min((current + 1) * pageSize, filtered.length) };
}
export function validAmount(value) { return Number.isSafeInteger(value) && value > 0 && value <= 999999; }
export function total(cart) { return cart.reduce((sum, item) => sum + item.price * item.qty, 0); }
export function addItem(cart, product, qty = 1) {
  if (!validAmount(product.price) || !Number.isInteger(qty) || qty < 1 || qty > 99) throw new Error('Ógild upphæð eða fjöldi.');
  const existing = cart.find(item => item.id === product.id && item.price === product.price);
  if (existing && existing.qty + qty > 99) throw new Error('Mest 99 af sömu vöru.');
  if (total(cart) + product.price * qty > 9999999) throw new Error('Heildarupphæð er of há.');
  return existing ? cart.map(item => item === existing ? { ...item, qty: item.qty + qty } : item) : [...cart, { ...product, qty }];
}
export function setQuantity(cart, id, qty) {
  if (!Number.isInteger(qty) || qty < 0 || qty > 99) throw new Error('Veldu fjölda frá 1 til 99.');
  if (qty === 0) return cart.filter(item => item.id !== id);
  const result = cart.map(item => item.id === id ? { ...item, qty } : item);
  if (total(result) > 9999999) throw new Error('Heildarupphæð er of há.');
  return result;
}
export function payment(cart, method, received) {
  const due = total(cart);
  if (!cart.length || due <= 0) throw new Error('Veldu vöru fyrst.');
  if (!['cash', 'card'].includes(method)) throw new Error('Óþekktur greiðslumáti.');
  if (method === 'cash' && (!Number.isSafeInteger(received) || received < due || received > 99999999)) throw new Error('Móttekin upphæð er of lág eða ógild.');
  return { items: cart.map(item => ({ ...item })), total: due, method, received: method === 'cash' ? received : due, change: method === 'cash' ? received - due : 0 };
}
export function changeBreakdown(amount) {
  if (!Number.isSafeInteger(amount) || amount < 0) throw new Error('Ógild upphæð.');
  const parts = [];
  for (const denomination of DENOMINATIONS) {
    const count = Math.floor(amount / denomination);
    if (count) parts.push({ denomination, count });
    amount %= denomination;
  }
  return parts;
}
