// NỘI DUNG BÀI HỌC. 12 chủ đề × 3 bài. Mỗi dòng từ:
// từ | nghĩa | phiên âm | tách âm tiết | chữ cần luyện | âm (xem SOUNDS) | cụm trong câu | hình (mã emoji 3D, hoặc draw:...)
// Đổi từ hoặc câu thì phải tạo lại giọng đọc: chạy tools/make_audio.py
const TOPICS = [
{id:'animals',en:'Animals',vi:'Động vật',color:'#ffb52e',img:'1f981',lessons:[
{en:'I see {}.',vi:'Tớ thấy {}.',words:`
cat|con mèo|kæt|cat|t|t|a cat|1f408
dog|con chó|dɔːɡ|dog|g|g|a dog|1f415
fish|con cá|fɪʃ|fish|sh|sh|a fish|1f41f
bird|con chim|bɜːrd|bird|ir|er|a bird|1f426
rabbit|con thỏ|ˈræbɪt|rab·bit|r|r|a rabbit|1f407`},
{en:'Look at {}!',vi:'Nhìn {} kìa!',words:`
cow|con bò|kaʊ|cow|ow|ow|the cow|1f404
pig|con heo|pɪɡ|pig|p|p|the pig|1f416
duck|con vịt|dʌk|duck|ck|k|the duck|1f986
chicken|con gà|ˈtʃɪkɪn|chick·en|ch|ch|the chicken|1f414
horse|con ngựa|hɔːrs|horse|se|s|the horse|1f40e`},
{en:'I like {}.',vi:'Tớ thích {}.',words:`
lion|sư tử|ˈlaɪən|li·on|l|l|the lion|1f981
tiger|con hổ|ˈtaɪɡər|ti·ger|er|er|the tiger|1f405
elephant|con voi|ˈelɪfənt|el·e·phant|ph|f|the elephant|1f418
monkey|con khỉ|ˈmʌŋki|mon·key|ey|ee|the monkey|1f412
bear|con gấu|ber|bear|b|b|the bear|1f43b`}]},
{id:'colors',en:'Colors',vi:'Màu sắc',color:'#ff7a59',img:'1f3a8',lessons:[
{en:'It is {}.',vi:'Nó {}.',words:`
red|màu đỏ|red|red|r|r|red|draw:paint:#e8303a
blue|màu xanh dương|bluː|blue|bl|l|blue|draw:paint:#1f6fe5
yellow|màu vàng|ˈjeloʊ|yel·low|ow|oh|yellow|draw:paint:#ffd21c
green|màu xanh lá|ɡriːn|green|ee|ee|green|draw:paint:#29a745`},
{en:'I like {}.',vi:'Tớ thích {}.',words:`
orange|màu cam|ˈɔːrɪndʒ|or·ange|ge|j|orange|draw:paint:#ff8a1c
pink|màu hồng|pɪŋk|pink|p|p|pink|draw:paint:#ff7fb8
purple|màu tím|ˈpɜːrpəl|pur·ple|ur|er|purple|draw:paint:#8a3fd1
brown|màu nâu|braʊn|brown|ow|ow|brown|draw:paint:#8a5430`},
{en:'I can see {}.',vi:'Tớ nhìn thấy {}.',words:`
black|màu đen|blæk|black|ck|k|black|draw:paint:#22242b
white|màu trắng|waɪt|white|te|t|white|draw:paint:#ffffff
gray|màu xám|ɡreɪ|gray|r|r|gray|draw:paint:#9299a5
rainbow|cầu vồng|ˈreɪnboʊ|rain·bow|r|r|a rainbow|1f308`}]},
{id:'numbers',en:'Numbers and shapes',vi:'Số đếm và hình khối',color:'#7ac943',img:'1f522',lessons:[
{en:'I have {}.',vi:'Tớ có {}.',words:`
one|số một|wʌn|one|o|w|one apple|draw:num:1
two|số hai|tuː|two|wo|oo|two apples|draw:num:2
three|số ba|θriː|three|th|th|three apples|draw:num:3
four|số bốn|fɔːr|four|f|f|four apples|draw:num:4
five|số năm|faɪv|five|ve|v|five apples|draw:num:5`},
{en:'I can count {}.',vi:'Tớ đếm được {}.',words:`
six|số sáu|sɪks|six|x|s|six stars|draw:num:6
seven|số bảy|ˈsevən|sev·en|v|v|seven stars|draw:num:7
eight|số tám|eɪt|eight|t|t|eight stars|draw:num:8
nine|số chín|naɪn|nine|i|eye|nine stars|draw:num:9
ten|số mười|ten|ten|t|t|ten stars|draw:num:10`},
{en:'This is {}.',vi:'Đây là {}.',words:`
circle|hình tròn|ˈsɜːrkəl|cir·cle|ir|er|a circle|draw:shape:circle
square|hình vuông|skwer|square|s|s|a square|draw:shape:square
triangle|hình tam giác|ˈtraɪæŋɡəl|tri·an·gle|r|r|a triangle|draw:shape:triangle
star|ngôi sao|stɑːr|star|st|s|a star|draw:shape:star
heart|trái tim|hɑːrt|heart|t|t|a heart|draw:shape:heart`}]},
{id:'family',en:'Family and people',vi:'Gia đình và mọi người',color:'#ff8fb1',img:'1f46a',lessons:[
{en:'I love my {}.',vi:'Con yêu {}.',words:`
mom|mẹ|mɑːm|mom|m|b|mom|1f469
dad|bố|dæd|dad|a|ae|dad|1f468
grandma|bà|ˈɡrænmɑː|grand·ma|r|r|grandma|1f475
grandpa|ông|ˈɡrænpɑː|grand·pa|p|p|grandpa|1f474
baby|em bé|ˈbeɪbi|ba·by|b|b|baby|1f476`},
{en:'This is my {}.',vi:'Đây là {} của tớ.',words:`
brother|anh trai, em trai|ˈbrʌðər|broth·er|th|dh|brother|1f466
sister|chị gái, em gái|ˈsɪstər|sis·ter|s|s|sister|1f467
family|gia đình|ˈfæməli|fam·i·ly|f|f|family|1f46a
friend|bạn bè|frend|friend|d|d|friend|1f46d`},
{en:'I want to be {}.',vi:'Tớ muốn làm {}.',words:`
teacher|cô giáo, thầy giáo|ˈtiːtʃər|teach·er|ch|ch|a teacher|1f469-200d-1f3eb
doctor|bác sĩ|ˈdɑːktər|doc·tor|or|er|a doctor|1f469-200d-2695-fe0f
farmer|bác nông dân|ˈfɑːrmər|farm·er|f|f|a farmer|1f468-200d-1f33e
singer|ca sĩ|ˈsɪŋər|sing·er|s|s|a singer|1f469-200d-1f3a4
chef|đầu bếp|ʃef|chef|ch|sh|a chef|1f468-200d-1f373`}]},
{id:'body',en:'Body and feelings',vi:'Cơ thể và cảm xúc',color:'#a78bfa',img:'1f590-fe0f',lessons:[
{en:'This is my {}.',vi:'Đây là {} của tớ.',words:`
eye|mắt|aɪ|eye|eye|eye|eye|1f441-fe0f
ear|tai|ɪr|ear|ear|ee|ear|1f442
nose|mũi|noʊz|nose|se|z|nose|1f443
mouth|miệng|maʊθ|mouth|th|th|mouth|1f444
hand|bàn tay|hænd|hand|d|d|hand|1f590-fe0f`},
{en:'Touch your {}.',vi:'Hãy chạm vào {}.',words:`
foot|bàn chân|fʊt|foot|t|t|foot|1f9b6
leg|cẳng chân|leɡ|leg|g|g|leg|1f9b5
arm|cánh tay|ɑːrm|arm|m|b|arm|1f4aa
tooth|răng|tuːθ|tooth|th|th|tooth|1f9b7
tongue|lưỡi|tʌŋ|tongue|t|t|tongue|1f445`},
{en:'I am {}.',vi:'Tớ đang {}.',words:`
happy|vui vẻ|ˈhæpi|hap·py|a|ae|happy|1f604
sad|buồn|sæd|sad|a|ae|sad|1f622
angry|tức giận|ˈæŋɡri|an·gry|r|r|angry|1f621
sleepy|buồn ngủ|ˈsliːpi|sleep·y|sl|s|sleepy|1f634
scared|sợ hãi|skerd|scared|d|d|scared|1f628`}]},
{id:'fruits',en:'Fruits and vegetables',vi:'Trái cây và rau củ',color:'#ff5d6c',img:'1f353',lessons:[
{en:'I like {}.',vi:'Tớ thích {}.',words:`
apple|quả táo|ˈæpəl|ap·ple|a|ae|the apple|1f34e
banana|quả chuối|bəˈnænə|ba·nan·a|nan|ae|the banana|1f34c
grapes|quả nho|ɡreɪps|grapes|s|s|grapes|1f347
strawberry|quả dâu tây|ˈstrɔːberi|straw·ber·ry|st|s|the strawberry|1f353
lemon|quả chanh vàng|ˈlemən|lem·on|l|l|the lemon|1f34b`},
{en:'Can I have {}?',vi:'Cho tớ {} nhé?',words:`
mango|quả xoài|ˈmæŋɡoʊ|man·go|o|oh|a mango|1f96d
watermelon|dưa hấu|ˈwɔːtərmelən|wa·ter·mel·on|w|w|some watermelon|1f349
pineapple|quả dứa|ˈpaɪnæpəl|pine·ap·ple|p|p|a pineapple|1f34d
peach|quả đào|piːtʃ|peach|ch|ch|a peach|1f351
cherry|quả anh đào|ˈtʃeri|cher·ry|ch|ch|a cherry|1f352`},
{en:'I can see {}.',vi:'Tớ nhìn thấy {}.',words:`
carrot|củ cà rốt|ˈkærət|car·rot|t|t|a carrot|1f955
corn|bắp ngô|kɔːrn|corn|or|r|some corn|1f33d
tomato|quả cà chua|təˈmeɪtoʊ|to·ma·to|t|t|a tomato|1f345
potato|củ khoai tây|pəˈteɪtoʊ|po·ta·to|p|p|a potato|1f954
mushroom|cây nấm|ˈmʌʃruːm|mush·room|sh|sh|a mushroom|1f344`}]},
{id:'food',en:'Yummy food',vi:'Món ăn ngon',color:'#ffa23a',img:'1f355',lessons:[
{en:'I want {}.',vi:'Tớ muốn {}.',words:`
bread|bánh mì|bred|bread|d|d|some bread|1f35e
egg|quả trứng|eɡ|egg|gg|g|an egg|1f95a
milk|sữa|mɪlk|milk|l|l|some milk|1f95b
rice|cơm|raɪs|rice|ce|s|some rice|1f35a
water|nước|ˈwɔːtər|wa·ter|w|w|some water|1f4a7`},
{en:'Yummy! I like {}.',vi:'Ngon quá! Tớ thích {}.',words:`
cake|bánh kem|keɪk|cake|ke|k|cake|1f370
cookie|bánh quy|ˈkʊki|cook·ie|oo|oo|cookies|1f36a
ice cream|kem|ˈaɪs kriːm|ice·cream|ice|s|ice cream|1f366
candy|kẹo|ˈkændi|can·dy|a|ae|candy|1f36c
pizza|bánh pizza|ˈpiːtsə|piz·za|zz|s|pizza|1f355`},
{en:'I have {}.',vi:'Tớ có {}.',words:`
cup|cái tách|kʌp|cup|p|p|a cup|2615
bowl|cái bát|boʊl|bowl|l|l|a bowl|1f963
spoon|cái thìa|spuːn|spoon|oo|oo|a spoon|1f944
plate|cái đĩa|pleɪt|plate|te|t|a plate|1f37d-fe0f
chopsticks|đôi đũa|ˈtʃɑːpstɪks|chop·sticks|ch|ch|chopsticks|1f962`}]},
{id:'clothes',en:'Clothes',vi:'Quần áo',color:'#4fc3c7',img:'1f457',lessons:[
{en:'I am wearing {}.',vi:'Tớ đang diện {}.',words:`
hat|cái mũ|hæt|hat|t|t|a hat|1f452
shirt|cái áo|ʃɜːrt|shirt|sh|sh|a shirt|1f455
dress|cái váy|dres|dress|ss|s|a dress|1f457
shoes|đôi giày|ʃuːz|shoes|sh|sh|shoes|1f45f
socks|đôi tất|sɑːks|socks|cks|s|socks|1f9e6`},
{en:'Put on your {}.',vi:'Con nhớ mang {} nhé.',words:`
pants|quần dài|pænts|pants|ts|s|pants|1f456
coat|áo khoác|koʊt|coat|t|t|coat|1f9e5
gloves|găng tay|ɡlʌvz|gloves|v|v|gloves|1f9e4
scarf|khăn quàng|skɑːrf|scarf|f|f|scarf|1f9e3
boots|đôi ủng|buːts|boots|oo|oo|boots|1f462`},
{en:'Where is my {}?',vi:'{} của tớ đâu rồi?',words:`
bag|cái túi|bæɡ|bag|g|g|bag|1f45c
ring|cái nhẫn|rɪŋ|ring|r|r|ring|1f48d
crown|vương miện|kraʊn|crown|ow|ow|crown|1f451
watch|đồng hồ đeo tay|wɑːtʃ|watch|tch|ch|watch|231a
umbrella|cái ô|ʌmˈbrelə|um·brel·la|ll|l|umbrella|2602-fe0f`}]},
{id:'home',en:'School and home',vi:'Trường lớp và nhà cửa',color:'#5b9cf6',img:'1f3e0',lessons:[
{en:'This is {}.',vi:'Đây là {}.',words:`
book|quyển sách|bʊk|book|k|k|a book|1f4d6
pencil|bút chì|ˈpensəl|pen·cil|p|p|a pencil|270f-fe0f
ruler|thước kẻ|ˈruːlər|rul·er|ru|r|a ruler|1f4cf
scissors|cái kéo|ˈsɪzərz|scis·sors|ss|z|scissors|2702-fe0f
backpack|ba lô|ˈbækpæk|back·pack|ck|k|a backpack|1f392`},
{en:'Where is the {}?',vi:'{} ở đâu nhỉ?',words:`
bed|cái giường|bed|bed|d|d|bed|1f6cf-fe0f
chair|cái ghế|tʃer|chair|ch|ch|chair|1fa91
door|cánh cửa|dɔːr|door|d|d|door|1f6aa
clock|đồng hồ|klɑːk|clock|ck|k|clock|23f0
light|cái đèn|laɪt|light|l|l|light|1f4a1`},
{en:'I can see the {}.',vi:'Tớ nhìn thấy {}.',words:`
window|cửa sổ|ˈwɪndoʊ|win·dow|w|w|window|1fa9f
sofa|ghế sofa|ˈsoʊfə|so·fa|f|f|sofa|1f6cb-fe0f
key|chìa khóa|kiː|key|ey|ee|key|1f511
phone|điện thoại|foʊn|phone|ph|f|phone|1f4f1
box|cái hộp|bɑːks|box|x|s|box|1f4e6`}]},
{id:'play',en:'Toys and fun',vi:'Đồ chơi và vui chơi',color:'#ef6fc5',img:'1fa81',lessons:[
{en:"Let's play with the {}.",vi:'Mình cùng chơi {} nào.',words:`
ball|quả bóng|bɔːl|ball|ll|l|ball|26bd
kite|cái diều|kaɪt|kite|te|t|kite|1fa81
robot|rô-bốt|ˈroʊbɑːt|ro·bot|r|r|robot|1f916
puzzle|trò xếp hình|ˈpʌzəl|puz·zle|zz|z|puzzle|1f9e9
teddy bear|gấu bông|ˈtedi ber|ted·dy·bear|t|t|teddy bear|1f9f8`},
{en:'I can {}.',vi:'Tớ biết {}.',words:`
run|chạy|rʌn|run|r|r|run|1f3c3
swim|bơi|swɪm|swim|sw|w|swim|1f3ca
dance|nhảy múa|dæns|dance|ce|s|dance|1f483
sing|hát|sɪŋ|sing|s|s|sing|1f3a4
draw|vẽ|drɔː|draw|dr|r|draw|1f58d-fe0f`},
{en:'I have {}.',vi:'Tớ có {}.',words:`
balloon|bóng bay|bəˈluːn|bal·loon|oo|oo|a balloon|1f388
drum|cái trống|drʌm|drum|dr|r|a drum|1f941
guitar|đàn ghi-ta|ɡɪˈtɑːr|gui·tar|t|t|a guitar|1f3b8
gift|món quà|ɡɪft|gift|ft|t|a gift|1f381
medal|huy chương|ˈmedəl|med·al|d|d|a medal|1f3c5`}]},
{id:'transport',en:'On the go',vi:'Phương tiện và nơi chốn',color:'#ff6b57',img:'1f697',lessons:[
{en:'I go by {}.',vi:'Tớ đi bằng {}.',words:`
car|ô tô|kɑːr|car|ar|r|car|1f697
bus|xe buýt|bʌs|bus|s|s|bus|1f68c
bike|xe đạp|baɪk|bike|ke|k|bike|1f6b2
train|tàu hỏa|treɪn|train|tr|r|train|1f682
boat|thuyền|boʊt|boat|t|t|boat|26f5`},
{en:'Look! {}!',vi:'Nhìn kìa! {}!',words:`
plane|máy bay|pleɪn|plane|pl|l|A plane|2708-fe0f
rocket|tên lửa|ˈrɑːkɪt|rock·et|r|r|A rocket|1f680
truck|xe tải|trʌk|truck|ck|k|A truck|1f69a
taxi|xe tắc-xi|ˈtæksi|tax·i|a|ae|A taxi|1f695
helicopter|trực thăng|ˈhelɪkɑːptər|hel·i·cop·ter|l|l|A helicopter|1f681`},
{en:"Let's go to the {}.",vi:'Mình cùng đến {} nào.',words:`
house|ngôi nhà|haʊs|house|se|s|house|1f3e0
school|trường học|skuːl|school|l|l|school|1f3eb
hospital|bệnh viện|ˈhɑːspɪtəl|hos·pi·tal|h|h|hospital|1f3e5
castle|lâu đài|ˈkæsəl|cas·tle|a|ae|castle|1f3f0
beach|bãi biển|biːtʃ|beach|ch|ch|beach|1f3d6-fe0f`}]},
{id:'nature',en:'Nature',vi:'Thiên nhiên',color:'#34b56a',img:'1f33b',lessons:[
{en:'I can see the {}.',vi:'Tớ nhìn thấy {}.',words:`
sun|mặt trời|sʌn|sun|s|s|sun|2600-fe0f
moon|mặt trăng|muːn|moon|oo|oo|moon|1f319
cloud|đám mây|klaʊd|cloud|ou|ow|cloud|2601-fe0f
rain|mưa|reɪn|rain|r|r|rain|1f327-fe0f
snow|tuyết|snoʊ|snow|ow|oh|snow|2744-fe0f`},
{en:'What a pretty {}!',vi:'{} đẹp quá!',words:`
tree|cái cây|triː|tree|ee|ee|tree|1f333
flower|bông hoa|ˈflaʊər|flow·er|fl|f|flower|1f33c
leaf|chiếc lá|liːf|leaf|f|f|leaf|1f343
butterfly|con bướm|ˈbʌtərflaɪ|but·ter·fly|fl|f|butterfly|1f98b
bee|con ong|biː|bee|b|b|bee|1f41d`},
{en:'I see {} in the sea.',vi:'Tớ thấy {} dưới biển.',words:`
whale|cá voi|weɪl|whale|wh|w|a whale|1f433
dolphin|cá heo|ˈdɑːlfɪn|dol·phin|ph|f|a dolphin|1f42c
shark|cá mập|ʃɑːrk|shark|sh|sh|a shark|1f988
octopus|bạch tuộc|ˈɑːktəpəs|oc·to·pus|s|s|an octopus|1f419
crab|con cua|kræb|crab|b|b|a crab|1f980`}]}
];
TOPICS.forEach((t,ti)=>t.lessons.forEach((l,li)=>{
  l.id=t.id+'-'+(li+1);l.topic=t;l.n=ti*3+li;
  l.words=l.words.trim().split('\n').map(r=>{const[en,vi,ipa,syl,focus,snd,np,img]=r.split('|');
    const cap=s=>s[0].toUpperCase()+s.slice(1);
    return{en,vi,ipa,syl,focus,snd,img,key:l.id+':'+en,sen:cap(l.en.replace('{}',np)),senVi:cap(l.vi.replace('{}',vi.split(',')[0]))}});
}));
const LESSONS=TOPICS.flatMap(t=>t.lessons);
const PRAISE=['Great job!','Excellent!','Wow, well done!','Super!'],PHRASES=[...PRAISE,'Try again!','Your turn!','Good try!','You did it! Hooray!'];
// Khẩu hình và mẹo phát âm cho người Việt: [hình miệng, mẹo]
const SOUNDS={
t:['up','Đầu lưỡi chạm sau răng trên rồi bật hơi: “t!”. Nhớ đừng bỏ âm này nhé!'],
d:['up','Đầu lưỡi chạm sau răng trên, bật nhẹ và rung cổ họng: “d!”.'],
k:['open','Cuống lưỡi chạm phía trong miệng rồi bật hơi: “k!”.'],
g:['open','Giống âm “k” nhưng cổ họng rung lên: “g!”.'],
p:['closed','Mím hai môi lại rồi bật hơi thật mạnh: “p!”.'],
b:['closed','Mím hai môi lại, cổ họng rung lên.'],
s:['teeth','Khép răng lại, thổi hơi như chú rắn: “sssss”.'],
z:['teeth','Khép răng như chú rắn, thêm rung cổ họng như chú ong: “zzzzz”.'],
sh:['round','Chu môi ra, thổi hơi như bảo em bé ngủ: “shhhh”.'],
ch:['round','Chu môi ra, bật hơi như tàu hỏa: “ch! ch! ch!”.'],
j:['round','Chu môi như âm “ch”, nhưng cổ họng rung lên.'],
f:['lip','Răng trên chạm nhẹ môi dưới rồi thổi hơi: “fffff”.'],
v:['lip','Răng trên chạm nhẹ môi dưới, rung cổ họng: “vvvvv”.'],
th:['tongue','Thè nhẹ đầu lưỡi giữa hai hàm răng rồi thổi hơi.'],
dh:['tongue','Thè nhẹ đầu lưỡi giữa hai hàm răng, rung cổ họng.'],
r:['round','Hơi tròn môi, cong lưỡi lên nhưng không chạm vào đâu cả.'],
l:['up','Đầu lưỡi chạm sau răng trên và giữ nguyên ở đó: “lllll”.'],
w:['kiss','Chu môi tròn như sắp hôn gió rồi mở miệng ra.'],
h:['open','Há miệng, thở nhẹ ra như hà hơi vào gương: “hhhh”.'],
ae:['open','Há miệng thật to, kéo hai khóe miệng ra hai bên.'],
ee:['smile','Cười thật tươi và kéo dài: “iiiii”.'],
oo:['kiss','Chu môi tròn nhỏ lại như đang huýt sáo.'],
oh:['round','Bắt đầu với miệng tròn rồi từ từ chu môi nhỏ lại.'],
ow:['open','Há miệng to rồi từ từ chu môi lại: “a… u”.'],
er:['round','Hơi tròn môi, cong lưỡi về phía sau và giữ âm.'],
eye:['open','Há miệng to rồi chuyển sang mỉm cười: “a… i”.']};
if(typeof module!=='undefined')module.exports={TOPICS,LESSONS,PHRASES,SOUNDS};
