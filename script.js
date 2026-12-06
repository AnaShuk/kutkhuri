const regions = ['რაჭა','იმერეთი','გურია','კახეთი','ქართლი','სამეგრელო','სვანეთი','ლეჩხუმი','აჭარა','სამცხე-ჯავახეთი','ფშავი','ხევსურეთი','თუშეთი','მთიულეთი'];

// ჩანაწერები შერჩეულია მითითებული სასწავლო და ლექსიკოგრაფიული წყაროებიდან.
// მეგრულისა და სვანურის ბარათები ცალკე აღნიშნავს, რომ ისინი ქართველური ენობრივი მასალის ნიმუშებია.
const words = [
  {id:1,word:'ბაღვი',region:'რაჭა',meaning:'ბავშვი.',example:'რაჭულ კილოში ბავშვის აღმნიშვნელი სიტყვაა.',source:'Aura.ge · დიალექტური ლექსიკა',sourceUrl:'https://www.aura.ge/337-gramatika/5776-leqsika.html'},
  {id:2,word:'ბოშუკა',region:'რაჭა',meaning:'პატარა ბავშვი.',example:'კნინობითი ელფერით გამოყენებული სიტყვა.',source:'Aura.ge · დიალექტური ლექსიკა',sourceUrl:'https://www.aura.ge/337-gramatika/5776-leqsika.html'},
  {id:3,word:'თიკუნა',region:'რაჭა',meaning:'პატარა თიკანი.',example:'ცხოველის ნაშიერის აღმნიშვნელი კუთხური სიტყვა.',source:'Aura.ge · დიალექტური ლექსიკა',sourceUrl:'https://www.aura.ge/337-gramatika/5776-leqsika.html'},
  {id:4,word:'კოშინშხალი',region:'რაჭა',meaning:'ცუდი ამინდი, კოხნარევი წვიმა.',example:'სიტყვა ამინდის უსიამოვნო, წვიმიან მდგომარეობას აღწერს.',source:'ეროვნული ბიბლიოთეკა · კილო-თქმათა სიტყვის კონა',sourceUrl:'https://www.nplg.gov.ge/'},

  {id:5,word:'გადიკარა',region:'იმერეთი',meaning:'წვიმამ გადაიღო.',example:'„გადიკარა უკვე, ეზოში გავიდეთო.“',source:'Aura.ge · დიალექტური ლექსიკა',sourceUrl:'https://www.aura.ge/337-gramatika/5776-leqsika.html'},
  {id:6,word:'ბაჩა',region:'იმერეთი',meaning:'დაბალი, ტანმორჩილი.',example:'ადამიანის აღნაგობის აღმნიშვნელი სიტყვა.',source:'Aura.ge · დიალექტური ლექსიკა',sourceUrl:'https://www.aura.ge/337-gramatika/5776-leqsika.html'},
  {id:7,word:'მუდო',region:'იმერეთი',meaning:'თხუნელა.',example:'ცხოველის სახელწოდება იმერულ ლექსიკაში.',source:'Aura.ge · დიალექტური ლექსიკა',sourceUrl:'https://www.aura.ge/337-gramatika/5776-leqsika.html'},
  {id:8,word:'აქაურელი',region:'იმერეთი',meaning:'აქაური.',example:'ადგილობრივს, ამ მხარის ადამიანს აღნიშნავს.',source:'Aura.ge · დიალექტური ლექსიკა',sourceUrl:'https://www.aura.ge/337-gramatika/5776-leqsika.html'},
  {id:9,word:'კაჭუნი',region:'იმერეთი',meaning:'ორი ქვის ერთმანეთზე ცემა; გადატანით — კოჭლობით სიარული.',example:'სიტყვას ლექსიკონში ორი მნიშვნელობა აქვს მითითებული.',source:'ეროვნული ბიბლიოთეკა · კილო-თქმათა სიტყვის კონა',sourceUrl:'https://www.nplg.gov.ge/'},

  {id:10,word:'ბოლი',region:'გურია',meaning:'ტოტი.',example:'ხის ტოტის აღმნიშვნელი გურული სიტყვა.',source:'Aura.ge · დიალექტური ლექსიკა',sourceUrl:'https://www.aura.ge/337-gramatika/5776-leqsika.html'},
  {id:11,word:'გაკუჭტა',region:'გურია',meaning:'გაჯავრდა.',example:'ემოციური მდგომარეობის აღმნიშვნელი ზმნური ფორმა.',source:'Aura.ge · დიალექტური ლექსიკა',sourceUrl:'https://www.aura.ge/337-gramatika/5776-leqsika.html'},
  {id:12,word:'ნალია',region:'გურია',meaning:'სასიმინდე.',example:'სიმინდის შესანახი ნაგებობის სახელწოდება.',source:'Aura.ge · დიალექტური ლექსიკა',sourceUrl:'https://www.aura.ge/337-gramatika/5776-leqsika.html'},
  {id:13,word:'რეიზა',region:'გურია',meaning:'რატომ.',example:'კითხვის სიტყვა — „რა მიზეზით?“',source:'Aura.ge · დიალექტური ლექსიკა',sourceUrl:'https://www.aura.ge/337-gramatika/5776-leqsika.html'},
  {id:14,word:'კოშია',region:'გურია',meaning:'უკანო პატარა გოგრა.',example:'გურული ლექსიკის ნიმუში; სხვა კუთხეში ამავე ფორმას შეიძლება სხვა მნიშვნელობა ჰქონდეს.',source:'ეროვნული ბიბლიოთეკა · კილო-თქმათა სიტყვის კონა',sourceUrl:'https://www.nplg.gov.ge/'},

  {id:15,word:'ბუდნა-ბუდნა',region:'კახეთი',meaning:'ჯგუფ-ჯგუფად.',example:'მოქმედების ან საგნების ჯგუფებად განაწილებას აღნიშნავს.',source:'ეროვნული ბიბლიოთეკა · კილო-თქმათა სიტყვის კონა',sourceUrl:'https://www.nplg.gov.ge/'},
  {id:16,word:'კახურაჸი',region:'თუშეთი',meaning:'კახური; კახელი, ვინც მუდამ კახეთში ან ბარად ცხოვრობს.',example:'თუშურ ლექსიკონში კახელის აღმნიშვნელადაა აღწერილი.',source:'ეროვნული ბიბლიოთეკა · კილო-თქმათა სიტყვის კონა',sourceUrl:'https://www.nplg.gov.ge/'},

  {id:17,word:'დაშარტავს',region:'ქართლი',meaning:'მაგრად შეკრავს.',example:'ქართლური ლექსიკის კვლევაში მოყვანილი ზმნური ფორმაა.',source:'ეროვნული ბიბლიოთეკა · ქართლური დიალექტის ლექსიკონის მიმოხილვა',sourceUrl:'https://www.nplg.gov.ge/'},
  {id:18,word:'თარჯი',region:'ქართლი',meaning:'ხეზე დადებული დამღა, რომელიც კუთვნილ ხეს აღნიშნავს.',example:'ეთნოგრაფიულ წყაროში ამ საკუთრების ნიშანს ქართლში „თარჯი“ ეწოდება.',source:'ეროვნული ბიბლიოთეკა · კილო-თქმათა სიტყვის კონა',sourceUrl:'https://www.nplg.gov.ge/'},

  {id:19,word:'შენწოობა',region:'სამეგრელო',meaning:'გაჭირვებულის დახმარება, შემწეობა.',example:'ეთნოგრაფიულ ლექსიკონში სამეგრელოსთვის დამოწმებული შრომითი დახმარების სახელწოდებაა.',source:'ეროვნული ბიბლიოთეკა · მატერიალური კულტურის ეთნოგრაფიული ლექსიკონი',sourceUrl:'https://www.nplg.gov.ge/'},
  {id:20,word:'კოკია',region:'სამეგრელო',meaning:'ხბო.',example:'მეგრულ-ქართულ ლექსიკონში მოყვანილია წინადადება: „ჩქიმი კოკია ხო ვაიძირუ?“ — „ჩემი ხბო ხომ არ გინახავს?“',source:'ეროვნული ბიბლიოთეკა · მეგრულ-ქართული ლექსიკონი',sourceUrl:'https://www.nplg.gov.ge/'},

  {id:21,word:'მექვ',region:'სვანეთი',meaning:'თივის უსაყრდენო პატარა ზვინი.',example:'შედარებით ლექსიკურ წყაროში სვანურ ფორმადაა მოცემული.',source:'ეროვნული ბიბლიოთეკა · ეთნოგრაფიული ლექსიკონი',sourceUrl:'https://www.nplg.gov.ge/'},
  {id:22,word:'ნადბაში',region:'სვანეთი',meaning:'მრგვალი კვერი, რომელსაც სვანეთში ქორწილის ტრადიციაში ამზადებდნენ.',example:'ეთნოგრაფიული აღწერის მიხედვით, საპატარძლოს ოჯახიდან მოზელილი ცომი მიჰქონდა და ეკლესიის მინაშენში მრგვალ კვერებს აცხობდა.',source:'ეროვნული ბიბლიოთეკა · მატერიალური კულტურის ეთნოგრაფიული ლექსიკონი',sourceUrl:'https://www.nplg.gov.ge/'},

  {id:23,word:'კოშია',region:'ლეჩხუმი',meaning:'ინდაური.',example:'ლეჩხუმურ კუთვნილებადაა მონიშნული; გურულში ამავე ფორმას სხვა მნიშვნელობა აქვს.',source:'ეროვნული ბიბლიოთეკა · კილო-თქმათა სიტყვის კონა',sourceUrl:'https://www.nplg.gov.ge/'},

  {id:24,word:'თაჯი',region:'აჭარა',meaning:'ხეზე დადებული დამღა, რომელიც კუთვნილებას აღნიშნავს.',example:'ეთნოგრაფიული ლექსიკონის მიხედვით, აჭარაში ხეზე საკუთრების ნიშანს ეწოდებოდა.',source:'ეროვნული ბიბლიოთეკა · მატერიალური კულტურის ეთნოგრაფიული ლექსიკონი',sourceUrl:'https://www.nplg.gov.ge/'},
  {id:25,word:'ბზიკის ბუდე',region:'აჭარა',meaning:'ფიცხი, ანჩხლი, ცხარე ხასიათის ადამიანი.',example:'აჭარული ხატოვანი თქმის მაგალითია.',source:'აჭარული დიალექტის კვლევითი მასალა',sourceUrl:'https://www.nplg.gov.ge/'},

  {id:26,word:'ქარსანი',region:'სამცხე-ჯავახეთი',meaning:'ცომის მოსაზელი ხის გობი, ვარცლი.',example:'მესხურ-ჯავახურ დიალექტურ მასალაში დამოწმებული ნივთის სახელია.',source:'ეროვნული ბიბლიოთეკა · ქართულ ტოპონიმთა განმარტებითი ლექსიკონი',sourceUrl:'https://www.nplg.gov.ge/'},
  {id:27,word:'დარანი',region:'სამცხე-ჯავახეთი',meaning:'მიწისქვეშ ხელოვნურად გაყვანილი სამალავი; ციხის სარდაფი.',example:'ეს ფორმა რამდენიმე მთისა და სამხრეთის კილოშია დადასტურებული და მხოლოდ ამ მხარეს არ ეკუთვნის.',source:'ეროვნული ბიბლიოთეკა · დიალექტური კვლევა',sourceUrl:'https://www.nplg.gov.ge/'},

  {id:28,word:'კაჭრუმელა',region:'ფშავი',meaning:'ძუძუთა ბატკნის საალერსო სახელი.',example:'ფშაურ კუთვნილებადაა აღნიშნული კილო-თქმათა სიტყვის კონაში.',source:'ეროვნული ბიბლიოთეკა · კილო-თქმათა სიტყვის კონა',sourceUrl:'https://www.nplg.gov.ge/'},
  {id:29,word:'დარანი',region:'ფშავი',meaning:'მიწისქვეშ ხელოვნურად გაყვანილი სამალავი; ციხის სარდაფი.',example:'ეს სიტყვა ფშაურშიცაა დამოწმებული და სხვა კილოებშიც გვხვდება.',source:'ეროვნული ბიბლიოთეკა · დიალექტური კვლევა',sourceUrl:'https://www.nplg.gov.ge/'},

  {id:30,word:'სწორფრობა',region:'ხევსურეთი',meaning:'ტრადიციული სულიერი სიახლოვე და სატრფიალო კავშირი.',example:'ხევსურულ ყოფაში განსაკუთრებული კულტურული შინაარსის მქონე ტერმინია.',source:'ეროვნული ბიბლიოთეკა · ხევსურული ეთნოგრაფიული მასალა',sourceUrl:'https://www.nplg.gov.ge/'},
  {id:31,word:'დარანი',region:'ხევსურეთი',meaning:'მიწისქვეშ ხელოვნურად გაყვანილი სამალავი; ციხის სარდაფი.',example:'ეს ფორმა ხევსურულშიცაა დამოწმებული და სხვა კილოებშიც გვხვდება.',source:'ეროვნული ბიბლიოთეკა · დიალექტური კვლევა',sourceUrl:'https://www.nplg.gov.ge/'},

  {id:32,word:'ნიხი',region:'თუშეთი',meaning:'შვრიისგან დამზადებული დაბალალკოჰოლიანი, ლუდისებური სასმელი.',example:'თუშეთის ყოფით კულტურასთან დაკავშირებული ტერმინია.',source:'ეროვნული ბიბლიოთეკა · მატერიალური კულტურის ეთნოგრაფიული ლექსიკონი',sourceUrl:'https://www.nplg.gov.ge/'},

  {id:33,word:'ფუთლუხი',region:'მთიულეთი',meaning:'წყალგარეულ რძეში მოხარშული ფაფა, რომელსაც ერბოში მოშუშული ხახვით აზავებენ.',example:'მთიულურ კუთვნილებადაა მითითებული ეთნოგრაფიულ ლექსიკონში.',source:'ეროვნული ბიბლიოთეკა · მატერიალური კულტურის ეთნოგრაფიული ლექსიკონი',sourceUrl:'https://www.nplg.gov.ge/'},
  {id:34,word:'კოშვრა',region:'მთიულეთი',meaning:'უშნოდ ჭამა.',example:'მთიულურ კილოში დამოწმებული ზმნური ფორმაა.',source:'ეროვნული ბიბლიოთეკა · დიალექტური კვლევა',sourceUrl:'https://www.nplg.gov.ge/'}
];

const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];
let activeRegion='ყველა';
let showSavedOnly=false;
let savedWords=JSON.parse(localStorage.getItem('kutxuri-saved')||'[]');

const contributionRegion=$('#wordForm select[name="region"]');
regions.forEach(region=>{
  const option=document.createElement('option');option.value=region;option.textContent=region;contributionRegion.append(option);
});
function renderRegions(){
  const container=$('#regionChips');container.innerHTML='';
  ['ყველა',...regions].forEach(region=>{
    const button=document.createElement('button');
    button.className='region-chip'+(activeRegion===region?' active':'');
    button.textContent=region;
    button.setAttribute('aria-pressed',String(activeRegion===region));
    button.addEventListener('click',()=>{activeRegion=region;renderRegions();renderWords();});
    container.append(button);
  });
}
function renderWords(){
  const filtered=words.filter(item=>{
    const matchesRegion=activeRegion==='ყველა'||item.region===activeRegion;
    const matchesSaved=!showSavedOnly||savedWords.includes(item.id);
    return matchesRegion&&matchesSaved;
  });
  const grid=$('#wordsGrid');grid.innerHTML='';
  if(!filtered.length){
    const empty=document.createElement('div');empty.className='empty-state';
    empty.textContent=showSavedOnly?'შენ ჯერ სიტყვა არ შეგინახავს. მონიშნე საყვარელი სიტყვა ♡':'ამ კუთხისთვის ჩანაწერი ვერ მოიძებნა.';
    grid.append(empty);
  }
  filtered.forEach(item=>{
    const card=document.createElement('article');card.className='word-card';
    const isSaved=savedWords.includes(item.id);
    card.innerHTML=`<div class="word-card-top"><span class="word-region">${item.region}</span><button class="favorite-btn ${isSaved?'saved':''}" aria-label="${isSaved?'შენახულიდან ამოშლა':'სიტყვის შენახვა'}" aria-pressed="${isSaved}" data-fav="${item.id}">${isSaved?'♥':'♡'}</button></div><h3>${item.word}</h3><p class="word-meaning">${item.meaning}</p><p class="word-example">${item.example}</p><span class="word-source">წყარო: <a href="${item.sourceUrl}" target="_blank" rel="noopener">${item.source} ↗</a></span>`;
    grid.append(card);
  });
  $('#wordCount').textContent=`${filtered.length} სიტყვა${showSavedOnly?' · შენახული':''}`;
  $('#savedCount').textContent=savedWords.length;
  $$('[data-fav]',grid).forEach(button=>button.addEventListener('click',()=>toggleSaved(Number(button.dataset.fav))));
}
function toggleSaved(id){
  savedWords=savedWords.includes(id)?savedWords.filter(x=>x!==id):[...savedWords,id];
  localStorage.setItem('kutxuri-saved',JSON.stringify(savedWords));renderWords();
  showToast(savedWords.includes(id)?'სიტყვა შენახულია.':'სიტყვა შენახულებიდან ამოიშალა.');
}
$('#savedFilter').addEventListener('click',e=>{
  showSavedOnly=!showSavedOnly;e.currentTarget.classList.toggle('active',showSavedOnly);
  e.currentTarget.setAttribute('aria-pressed',String(showSavedOnly));renderWords();
});
renderRegions();renderWords();

// The daily word changes predictably each calendar day.
const dailyPool=words;
const dayOfYear=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0).getTime())/86400000);
const daily=dailyPool[dayOfYear%dailyPool.length];
$('#dailyRegion').textContent=daily.region+' · დღის სიტყვა';$('#dailyWord').textContent=daily.word;$('#dailyMeaning').textContent=daily.meaning;$('#dailyExample').textContent=daily.example;$('#heroRegion').textContent=daily.region;$('#heroWord').textContent=daily.word;$('#heroMeaning').textContent=daily.meaning;

const articles={
  barbarisms:{kicker:'სიტყვების გაცვლა',title:'ბარბარიზმი თუ დამკვიდრებული ნასესხობა?',paras:[
    'უცხო ენიდან შემოსული ყველა სიტყვა ბარბარიზმი არ არის. ენები მუდმივად ურთიერთობენ: ზოგი ნასესხობა დროთა განმავლობაში ენის ლექსიკაში მკვიდრდება, ზოგი კი კონკრეტულ სფეროში გამოიყენება, ზოგჯერ კი უცხოურ ფორმას ქართული შესატყვისი ზედმეტად ან გაუმართლებლად ანაცვლებს.',
    'საუბარში „აპდეითი“ შეიძლება შეგვხვდეს, თუმცა ბევრ კონტექსტში ბუნებრივი ქართული ფორმაა „განახლება“. „ფიდბექის“ ნაცვლად ხშირად შეგვიძლია ვთქვათ „უკუკავშირი“. არჩევანი კონტექსტზეა დამოკიდებული: ტექნიკურ ტექსტში ტერმინის სიზუსტე მნიშვნელოვანია, ყოველდღიურ საუბარში კი მკითხველისთვის გასაგები ქართული ფორმა ხშირად უკეთ მუშაობს.',
    'მიზანი უცხო სიტყვების აკრძალვა არ არის. მიზანია ვიცოდეთ, რას ვამბობთ, რა მნიშვნელობა აქვს სიტყვას და გვაქვს თუ არა შესაბამისი ქართული ფორმა.'
  ],example:'სანამ ახალ სიტყვას გამოვიყენებთ, ვკითხოთ საკუთარ თავს: ეს ტერმინი აუცილებელია ამ კონტექსტში, თუ ქართული შესატყვისიც ზუსტად გადმოსცემს აზრს?',link:'https://barbarisms.ge/about/',linkText:'ბარბარიზმების ლექსიკონი'},
  terms:{kicker:'ტერმინების არჩევანი',title:'უცხოური სიტყვა და ქართული შესატყვისი',paras:[
    'ციფრულ გარემოში ყოველდღიურად გვხვდება ინგლისური წარმოშობის ტერმინები. მათი ნაწილი პროფესიულ კომუნიკაციაში დამკვიდრებულია, თუმცა ქართულ შესატყვისებსაც შეუძლიათ აზრის ზუსტად და ბუნებრივად გადმოცემა.',
    'მაგალითები: „ფიდბექი“ — „უკუკავშირი“; „იუზერი“ — „მომხმარებელი“; „აპდეითი“ — „განახლება“; „დისქაუნთი“ — „ფასდაკლება“; „ჩელენჯი“ — „გამოწვევა“. ეს წყვილები ყოველთვის სრულად ურთიერთჩანაცვლებადი არ არის: ტექნიკური მნიშვნელობა და წინადადების კონტექსტი უნდა გავითვალისწინოთ.',
    'კარგი ტერმინი მკითხველს ეხმარება. თუ სიტყვა სპეციალურ სფეროს ეკუთვნის, პირველ გამოყენებაზე მისი განმარტებაც სასარგებლოა.'
  ],example:'„გთხოვ, გამომიგზავნე უკუკავშირი ახალ ვერსიაზე“ — გასაგები ფორმაა მაშინაც, როცა სამუშაო გარემოში „ფიდბექსაც“ ხშირად იყენებენ.',link:'https://www.nplg.gov.ge/',linkText:'ეროვნული ბიბლიოთეკის ლექსიკონები'},
  neologisms:{kicker:'ახალი სიტყვები',title:'როგორ იბადება ახალი სიტყვა?',paras:[
    'როცა ჩნდება ახალი ნივთი, პროფესია ან ტექნოლოგია, ენას მისი დასახელებაც სჭირდება. ახალი სიტყვა შეიძლება შეიქმნას ქართული ფუძეებისა და აფიქსების საშუალებით, უკვე არსებული სიტყვის ახალი მნიშვნელობით გამოყენებით ან სხვა ენიდან სესხებით.',
    'ყველა შემოთავაზებული ტერმინი ერთნაირად არ მკვიდრდება. ზოგი სწრაფად ვრცელდება, ზოგი სპეციალურ სფეროში რჩება, ზოგიც დროთა განმავლობაში იცვლება. ამიტომ სასარგებლოა განვასხვაოთ ნორმატიულად დამკვიდრებული ფორმა, პროფესიული შეთავაზება და ავტორისეული სიტყვათშემოქმედება.',
    'ქართული შესატყვისების პოპულარიზაცია მხოლოდ სიტყვის შეთავაზება არ არის. საჭიროა მისი გასაგებად განმარტება, რეალურ ტექსტებში გამოყენება და ტერმინოლოგიურ წყაროებთან შეთანხმება.'
  ],example:'„უკუკავშირი“ და „მომხმარებელი“ კარგი მაგალითებია ისეთი ქართული ფორმებისა, რომლებიც ციფრულ და სამუშაო კომუნიკაციაშიც ბუნებრივად გამოიყენება.',link:'https://www.nplg.gov.ge/',linkText:'ტერმინოლოგიური ლექსიკონების ძიება'},
  mistakes:{kicker:'წერა და გამოთქმა',title:'პატარა შემოწმება — დიდი განსხვავება',paras:[
    'სწორი წერა მხოლოდ წესების დამახსოვრება არ არის. ტექსტის გამოქვეყნებამდე სასარგებლოა ერთხელ კიდევ გადავხედოთ მართლწერას, სასვენ ნიშნებსა და სიტყვების მნიშვნელობას.',
    'სადავო შემთხვევებში სჯობს არ დავეყრდნოთ მხოლოდ ინტუიციას. ნორმატიული ორთოგრაფიული ლექსიკონი და განმარტებითი ლექსიკონი დაგვეხმარება, გადავამოწმოთ კონკრეტული ფორმა და მისი გამოყენება.',
    'ამ ბლოგის ქვიზში მოცემული მართლწერის მაგალითები მარტივი სავარჯიშოა და არა ყველა ენობრივი შემთხვევის სრული აღწერა. ენა კონტექსტში მუშაობს — ამიტომ საჭიროებისას მაგალითიც გადაამოწმე.'
  ],example:'სანდო საწყისი რესურსია ena.ge — ელექტრონული ორთოგრაფიული ლექსიკონი, სადაც სიტყვის სწორი ფორმის მოძიებაც შეგიძლია.',link:'https://www.ena.ge/',linkText:'ორთოგრაფიული ლექსიკონი'}
};
const articleDialog=$('#articleDialog');
$$('[data-article]').forEach(button=>button.addEventListener('click',()=>{
  const article=articles[button.dataset.article];
  $('#articleBody').innerHTML=`<p class="article-kicker">${article.kicker}</p><h2>${article.title}</h2>${article.paras.map(p=>`<p>${p}</p>`).join('')}<div class="article-example">${article.example}</div><p>დამატებითი რესურსი: <a href="${article.link}" target="_blank" rel="noopener">${article.linkText} ↗</a></p>`;
  articleDialog.showModal();
}));
$('#dialogClose').addEventListener('click',()=>articleDialog.close());
articleDialog.addEventListener('click',e=>{if(e.target===articleDialog)articleDialog.close()});

// Quiz bank: question facts and short explanations cite reference catalogues or lexical sources.
const regionalReplies={
 'რაჭა':'„ქვე ქნიან ფონ ქვერე ჩემ გოჭუკელას“ — რაჭული მეტყველების წყაროში შემონახული ნიმუშია.',
 'იმერეთი':'„დანები მოსულარიან და აქანეი ჯილარიან“ — იმერული მეტყველების ნიმუშია.',
 'გურია':'„ნენა! რას უყუნცულებ? დროა პაწა შევკიდოთ ცეცხლს და ჩაი ვსვათ“ — გურული მეტყველების ნიმუშია.'
};
const quizBank={
 regional:{label:'კუთხური სიტყვა',questions:[
  {q:'რომელი კუთხის ლექსიკაში გვხვდება სიტყვა „ბაღვი“?',opts:['რაჭა','გურია','იმერეთი','კახეთი'],a:0,region:'რაჭა',ex:'„ბაღვი“ რაჭულ კილოში ბავშვს ნიშნავს.',sourceUrl:'https://www.aura.ge/337-gramatika/5776-leqsika.html'},
  {q:'რას ნიშნავს იმერული სიტყვა „გადიკარა“?',opts:['წვიმამ გადაიღო','ბავშვი მოვიდა','ტოტი ჩამოვარდა','გზა გაიხსნა'],a:0,region:'იმერეთი',ex:'იმერულ ლექსიკაში „გადიკარა“ ნიშნავს „წვიმამ გადაიღო“.',sourceUrl:'https://www.aura.ge/337-gramatika/5776-leqsika.html'},
  {q:'გურულად „რეიზა“ რას ნიშნავს?',opts:['სად მიდიხარ?','რატომ?','რამდენია?','როდის?'],a:1,region:'გურია',ex:'გურულ სიტყვას სწორად მიაგენი — „რეიზა“ ნიშნავს „რატომ“.',sourceUrl:'https://www.aura.ge/337-gramatika/5776-leqsika.html'},
  {q:'რომელ რეგიონს უკავშირდება სიტყვა „მუდო“ — თხუნელა?',opts:['რაჭა','იმერეთი','გურია','თუშეთი'],a:1,region:'იმერეთი',ex:'„მუდო“ იმერულ ლექსიკაში თხუნელას აღნიშნავს.',sourceUrl:'https://www.aura.ge/337-gramatika/5776-leqsika.html'},
  {q:'გურულ ლექსიკაში „ნალია“ რას აღნიშნავს?',opts:['სასიმინდეს','ხის ტოტს','პატარა თიკანს','თხუნელას'],a:0,region:'გურია',ex:'„ნალია“ სასიმინდეა — სიმინდის შესანახი ნაგებობა.',sourceUrl:'https://www.aura.ge/337-gramatika/5776-leqsika.html'},
  {q:'კახურ კილოში „ბუდნა-ბუდნა“ რას ნიშნავს?',opts:['ერთმანეთის მიყოლებით','ჯგუფ-ჯგუფად','ნელ-ნელა','განზე-განზე'],a:1,region:'კახეთი',ex:'კილო-თქმათა სიტყვის კონაში „ბუდნა-ბუდნა“ კახურ ფორმადაა მითითებული და ნიშნავს „ჯგუფ-ჯგუფად“.',sourceUrl:'https://www.nplg.gov.ge/'},
  {q:'რას ნიშნავს ქართლური ფორმა „დაშარტავს“?',opts:['გაფანტავს','მაგრად შეკრავს','გააღებს','დააბრუნებს'],a:1,region:'ქართლი',ex:'ქართლური დიალექტის ლექსიკონის მიმოხილვაში „დაშარტავს“ განმარტებულია როგორც „მაგრად შეკრავს“.',sourceUrl:'https://www.nplg.gov.ge/'},
  {q:'რომელი რეგიონის ეთნოგრაფიულ ლექსიკაში გვხვდება „შენწოობა“?',opts:['სამეგრელო','სვანეთი','კახეთი','რაჭა'],a:0,region:'სამეგრელო',ex:'„შენწოობა“ სამეგრელოში გაჭირვებულის დახმარების, შემწეობის სახელწოდებადაა დამოწმებული.',sourceUrl:'https://www.nplg.gov.ge/'},
  {q:'სვანურ ლექსიკურ მასალაში „მექვ“ რას აღნიშნავს?',opts:['ხის კოვზს','თივის უსაყრდენო პატარა ზვინს','მდინარის ნაპირს','სახლთან მისასვლელ ბილიკს'],a:1,region:'სვანეთი',ex:'ეთნოგრაფიულ ლექსიკონში „მექვ“ სვანურ ფორმადაა მოცემული და თივის უსაყრდენო პატარა ზვინს ნიშნავს.',sourceUrl:'https://www.nplg.gov.ge/'},
  {q:'ლეჩხუმურ კილოში „კოშია“ რას ნიშნავს?',opts:['ინდაურს','პატარა გოგრას','ქვევრს','ხის კიბეს'],a:0,region:'ლეჩხუმი',ex:'კილო-თქმათა სიტყვის კონაში „კოშია“ ლეჩხუმურ ფორმადაა მონიშნული და ინდაურს ნიშნავს.',sourceUrl:'https://www.nplg.gov.ge/'},
  {q:'აჭარულ ეთნოგრაფიულ მასალაში „თაჯი“ რას ეწოდება?',opts:['თიხის ჭურჭელს','ხეზე დადებულ საკუთრების დამღას','მარცვლეულის სათავსს','თევზსაჭერ ბადეს'],a:1,region:'აჭარა',ex:'„თაჯი“ აჭარაში ხეზე დადებული დამღაა, რომელიც კუთვნილებას აღნიშნავდა.',sourceUrl:'https://www.nplg.gov.ge/'},
  {q:'მესხურ-ჯავახურ კილოში „ქარსანი“ რას ნიშნავს?',opts:['ცომის მოსაზელი ხის გობი','მთის ბილიკი','ქვის ღუმელი','ხორბლის ჯიში'],a:0,region:'სამცხე-ჯავახეთი',ex:'„ქარსანი“ ცომის მოსაზელი ხის გობის, ვარცლის სახელწოდებაა.',sourceUrl:'https://www.nplg.gov.ge/'},
  {q:'ფშაურ კილო-თქმათა მასალაში „კაჭრუმელა“ რა არის?',opts:['ძუძუთა ბატკნის საალერსო სახელი','მცირე ზომის სახლი','საწვიმარი მოსასხამი','მარცვლეულის სახეობა'],a:0,region:'ფშავი',ex:'„კაჭრუმელა“ ფშაურად ძუძუთა ბატკნის საალერსო სახელია.',sourceUrl:'https://www.nplg.gov.ge/'},
  {q:'ხევსურულ ყოფასთან დაკავშირებული „სწორფრობა“ რას აღნიშნავს?',opts:['სათიბის სახეობას','ტრადიციულ სულიერ და სატრფიალო კავშირს','მთაში გადაადგილების წესს','ხალხურ ცეკვას'],a:1,region:'ხევსურეთი',ex:'სწორფრობა ხევსურულ ტრადიციაში განსაკუთრებული სულიერი და სატრფიალო ურთიერთობის აღმნიშვნელი ტერმინია.',sourceUrl:'https://www.nplg.gov.ge/'},
  {q:'თუშურ ეთნოგრაფიულ ლექსიკაში „ნიხი“ რა სასმელია?',opts:['ყურძნის წვენი','შვრიისგან დამზადებული ლუდისებური სასმელი','თაფლის წყალი','მაწვნის სასმელი'],a:1,region:'თუშეთი',ex:'„ნიხი“ შვრიისგან მზადდება და ლუდისებური სასმელია.',sourceUrl:'https://www.nplg.gov.ge/'},
  {q:'მთიულურად „ფუთლუხი“ რა კერძია?',opts:['ხორციანი წვნიანი','წყალგარეულ რძეში მოხარშული ფაფა','გამომცხვარი პური','ხმელი ხილის ნარევი'],a:1,region:'მთიულეთი',ex:'ფუთლუხი წყალგარეულ რძეში მოხარშული ფაფაა, რომელსაც ერბოში მოშუშული ხახვით აზავებენ.',sourceUrl:'https://www.nplg.gov.ge/'}
 ]},
 equivalents:{label:'იპოვე ქართული შესატყვისი',questions:[
  {q:'რომელი ქართული სიტყვა შეესაბამება „ფიდბექს“ უმეტეს ყოველდღიურ კონტექსტში?',opts:['უკუკავშირი','განახლება','მომხმარებელი','ფასდაკლება'],a:0,ex:'„უკუკავშირი“ ხშირად ზუსტად გადმოსცემს feedback-ის მნიშვნელობას. სპეციალურ კონტექსტში ტერმინის განმარტება მაინც სასარგებლოა.'},
  {q:'როგორ ვიტყვით ქართულად „იუზერს“?',opts:['მომხმარებელი','გამოწვევა','შეთავაზება','მონაცემი'],a:0,ex:'„მომხმარებელი“ ბუნებრივი ქართული შესატყვისია user-ისთვის.'},
  {q:'რომელია update-ის ქართული შესატყვისი?',opts:['განახლება','შეფასება','უკუკავშირი','მომსახურება'],a:0,ex:'„განახლება“ ხშირად გამოიყენება პროგრამის ან ინფორმაციის update-ის მნიშვნელობით.'},
  {q:'დისქაუნთის ნაცვლად რომელი ქართული სიტყვა გამოგვადგება?',opts:['ფასდაკლება','გამოწვევა','სარგებელი','განახლება'],a:0,ex:'„ფასდაკლება“ ნიშნავს ფასის შემცირებას.'},
  {q:'რომელი ქართული სიტყვა შეესაბამება challenge-ს ამ კონტექსტში?',opts:['გამოწვევა','მომხმარებელი','უკუკავშირი','განახლება'],a:0,ex:'„გამოწვევა“ შეესაბამება challenge-ს ბევრ ყოველდღიურ და სამუშაო კონტექსტში.'}
 ]},
 spelling:{label:'შეცდომა თუ არა?',questions:[
  {q:'რომელია სწორად დაწერილი სიტყვა?',opts:['დღესდღეობით','დღეს დღეობით','დღეს-დღეობით','დღესდღეობითაც'],a:0,ex:'სავარჯიშოში სწორი ფორმაა „დღესდღეობით“. ეჭვის შემთხვევაში გადაამოწმე ena.ge-ზე.'},
  {q:'რომელია სწორი ფორმა?',opts:['არასოდეს','არა სოდეს','არა-სოდეს','არასო დეს'],a:0,ex:'„არასოდეს“ ერთ სიტყვად იწერება.'},
  {q:'რომელი ფორმაა სწორად დაწერილი?',opts:['თავდაპირველად','თავდა პირველათ','თავდა-პირველად','თავდაპირველათ'],a:0,ex:'სწორია „თავდაპირველად“. ყურადღება მიაქციე სიტყვის ბოლოში „დ“-ს.'},
  {q:'რომელია სწორი ფორმა?',opts:['სხვადასხვა','სხვა დასხვა','სხვა-და-სხვა','სხვად ასხვა'],a:0,ex:'„სხვადასხვა“ ერთ სიტყვად იწერება.'},
  {q:'რომელი ფორმაა სწორი?',opts:['მაშინვე','მაშინ ვე','მაშინ-ვე','მაშინვ ე'],a:0,ex:'სწორი ფორმაა „მაშინვე“.'}
 ]},
 cinema:{label:'ძველი ქართული კინო',questions:[
  {q:'რომელი ფილმიდანაა ეს დიალოგი?',image:'https://archive.gov.ge/storage/old_files/photo/main/2/2792.jpg',imageAlt:'ფილმ ჭრიჭინას საარქივო ფოტო',credit:'საქართველოს ეროვნული არქივი · „ჭრიჭინა“, 1954',quote:'ბიჭიკო: „კარგად კი შეგითვალიერებია“. ჭრიჭინა: „ვინ, ყვინჩილა?“ ბიჭიკო: „არა, ის მოხუცი არქიტექტორი“.',opts:['ჭრიჭინა','ბაში-აჩუკი','არაჩვეულებრივი გამოფენა','ნატვრის ხე'],a:0,ex:'ეროვნული არქივის ჩანაწერში ეს დიალოგი ფილმ „ჭრიჭინას“ უკავშირდება.',sourceUrl:'https://archive.gov.ge/ge/kviris-dokumenti/kadri-filmidan-chrichina'},
  {q:'ვინ არის 1968 წლის ფილმის „არაჩვეულებრივი გამოფენა“ რეჟისორი?',opts:['ელდარ შენგელაია','სიკო დოლიძე','ლეო ესაკია','თამაზ მელია'],a:0,ex:'„არაჩვეულებრივი გამოფენა“ 1968 წელს გამოვიდა. რეჟისორია ელდარ შენგელაია.',sourceUrl:'https://filmcatalog.ge/ka/records/297'},
  {q:'ვინ გადაიღო ფილმი „ცისფერი მთები, ანუ დაუჯერებელი ამბავი“?',opts:['თენგიზ აბულაძე','ელდარ შენგელაია','ლანა ღოღობერიძე','რეზო ჩხეიძე'],a:1,ex:'საქართველოს ეროვნული არქივის მასალაში ფილმის რეჟისორად ელდარ შენგელაიაა მითითებული.',sourceUrl:'https://archive.gov.ge/ge/pavilioni/sesilia-taqaishvili-1'},
  {q:'ვინ არის 1976 წლის „ნატვრის ხის“ რეჟისორი?',opts:['თენგიზ აბულაძე','ელდარ შენგელაია','სიკო დოლიძე','ლანა ღოღობერიძე'],a:0,ex:'ეროვნული არქივის მიხედვით, „ნატვრის ხის“ რეჟისორია თენგიზ აბულაძე.',sourceUrl:'https://archive.gov.ge/ge/pavilioni/sofiko-chiaureli-75-1'},
  {q:'ვინ ასრულებს ფუფალას როლს „ნატვრის ხეში“?',opts:['სესილია თაყაიშვილი','სოფიკო ჭიაურელი','ლიკა ქავჟარაძე','ლეილა აბაშიძე'],a:1,ex:'ეროვნული არქივის კადრის აღწერაში ფუფალას როლში სოფიკო ჭიაურელია მითითებული.',sourceUrl:'https://archive.gov.ge/ge/pavilioni/sofiko-chiaureli-75-1'},
  {q:'რომელ წელს გამოვიდა „მე, ბებია, ილიკო და ილარიონი“?',opts:['1954','1962','1968','1976'],a:1,ex:'საქართველოს ეროვნული არქივის ფილმების კატალოგში გამოშვების წლად 1962 არის მითითებული.',sourceUrl:'https://filmcatalog.ge/ka/records/272'},
  {q:'ვინ გადაიღო 1926 წლის ფილმი „ხანუმა“?',opts:['ალექსანდრე წუწუნავა','ნიკოლოზ შენგელაია','თენგიზ აბულაძე','რეზო ჩხეიძე'],a:0,ex:'ეროვნული არქივის ქართული კინოს კოლექციაში „ხანუმას“ რეჟისორად ალექსანდრე წუწუნავაა მითითებული.',sourceUrl:'https://archive.gov.ge/ge/pavilioni/kartuli-kino-1'},
  {q:'ვინ არის ფილმის „ჩვენი ეზო“ რეჟისორი?',opts:['რეზო ჩხეიძე','ელდარ შენგელაია','ლანა ღოღობერიძე','თემურ ფალავანდიშვილი'],a:0,ex:'ეროვნული არქივის კადრის აღწერაში „ჩვენი ეზოს“ რეჟისორად რეზო ჩხეიძეა დასახელებული.',sourceUrl:'https://archive.gov.ge/ge/2011-2015-1/sesilia-taqaishvili-1'},
  {q:'ვინ თამაშობს მარადიას ფილმში „ნატვრის ხე“?',opts:['სოფიკო ჭიაურელი','სესილია თაყაიშვილი','ლიკა ქავჟარაძე','მედეა ჯაფარიძე'],a:1,ex:'ეროვნული არქივის აღწერის მიხედვით, მარადიას როლს სესილია თაყაიშვილი ასრულებს.',sourceUrl:'https://archive.gov.ge/ge/2011-2015-1/sesilia-taqaishvili-1'},
  {q:'ვინ გადაიღო ფილმი „მზე შემოდგომისა“ (1973)?',opts:['თემურ ფალავანდიშვილი','თენგიზ აბულაძე','ლევან ხოტივარი','ვალერიან კვაჭაძე'],a:0,ex:'ეროვნული არქივის მასალაში „მზე შემოდგომისას“ რეჟისორად თემურ ფალავანდიშვილია მითითებული.',sourceUrl:'https://archive.gov.ge/ge/pavilioni/sesilia-taqaishvili-105'},
  {q:'ვინ არის ფილმის „აურზაური სალხინეთში“ რეჟისორი?',opts:['ლანა ღოღობერიძე','სოფიკო ჭიაურელი','სიკო დოლიძე','ელდარ შენგელაია'],a:0,ex:'ეროვნული არქივის ცნობაში 1975 წლის „აურზაური სალხინეთში“ ლანა ღოღობერიძეს ეკუთვნის.',sourceUrl:'https://archive.gov.ge/ge/pavilioni/sofiko-chiaureli-75-1'},
  {q:'ვინ გადაიღო „ბებერი მეზურნეები“ (1973)?',opts:['ვალერიან კვაჭაძე','რეზო ჩხეიძე','თემურ ფალავანდიშვილი','ლევან ხოტივარი'],a:0,ex:'ეროვნული არქივის ჩანაწერში „ბებერი მეზურნეების“ რეჟისორად ვალერიან კვაჭაძეა მითითებული.',sourceUrl:'https://archive.gov.ge/ge/2011-2015-1/sofiko-chiaureli-75-1'},
  {q:'ვინ ასრულებს იორამის როლს „ნატვრის ხეში“?',opts:['კახი კავსაძე','რამაზ ჩხიკვაძე','კოტე დაუშვილი','ოთარ მეღვინეთუხუცესი'],a:0,ex:'ეროვნული არქივის გადასაღები მოედნის ფოტოს აღწერაში იორამის როლში კახი კავსაძეა მითითებული.',sourceUrl:'https://archive.gov.ge/ge/2025-1/kakhi-kavsadze-90-1'},
  {q:'ვინ იყვნენ ფილმ „ჭრიჭინას“ რეჟისორები?',opts:['სიკო დოლიძე და ლევან ხოტივარი','ელდარ შენგელაია და რეზო ჭეიშვილი','ლეო ესაკია და თამაზ მელია','გიორგი დანელია და ალექსანდრე ალოვი'],a:0,ex:'ფილმების ეროვნული კატალოგი „ჭრიჭინას“ რეჟისორებად სიკო დოლიძესა და ლევან ხოტივარს უთითებს.',sourceUrl:'https://filmcatalog.ge/ka/records/245'}
 ]}
};
let gameKey='regional',questionIndex=0,score=0,answered=false;
const quizShell=$('#quizShell');
function renderQuiz(){
 const game=quizBank[gameKey],item=game.questions[questionIndex];
 $('#quizLabel').textContent=game.label;
 $('#quizProgressText').textContent=`კითხვა ${questionIndex+1} / ${game.questions.length}`;
 $('#quizProgressBar').style.width=`${((questionIndex+1)/game.questions.length)*100}%`;
 $('#quizScore').textContent=score;
 $('#quizFeedback').hidden=true;$('#quizFeedback').className='quiz-feedback';
 $('#quizNext').disabled=true;$('#quizNext').textContent=questionIndex===game.questions.length-1?'შედეგის ნახვა →':'შემდეგი კითხვა →';
 let imageHtml='';
 if(item.image){imageHtml=`<figure class="quiz-image"><img src="${item.image}" alt="${item.imageAlt}" loading="lazy"><figcaption>${item.credit} · <a href="https://archive.gov.ge/ge/kviris-dokumenti/kadri-filmidan-chrichina" target="_blank" rel="noopener">საარქივო ჩანაწერი ↗</a></figcaption></figure>`;}
 const quoteHtml=item.quote?`<blockquote class="film-quote">${item.quote}</blockquote>`:'';
 $('#quizContent').innerHTML=`${imageHtml}<h3 class="quiz-question">${item.q}</h3>${quoteHtml}<div class="quiz-options">${item.opts.map((opt,i)=>`<button class="quiz-option" data-answer="${i}">${String.fromCharCode(0x10D0+i)}) ${opt}</button>`).join('')}</div>`;
 $$('.quiz-option',$('#quizContent')).forEach(button=>button.addEventListener('click',()=>answerQuestion(Number(button.dataset.answer))));
}
function answerQuestion(choice){
 if(answered)return;answered=true;
 const item=quizBank[gameKey].questions[questionIndex];
 const correct=choice===item.a;if(correct)score++;
 $$('.quiz-option',$('#quizContent')).forEach((button,index)=>{button.disabled=true;if(index===item.a)button.classList.add('correct');else if(index===choice)button.classList.add('incorrect');});
 const feedback=$('#quizFeedback');feedback.hidden=false;feedback.classList.toggle('success',correct);
 const lead=correct?'სწორია! ':'ამჯერად ვერა. ';
 const regionalPhrase=item.region&&regionalReplies[item.region]?`<p class=\"regional-reply\">${regionalReplies[item.region]}</p>`:'';
 const sourceLink=item.sourceUrl?`<p class=\"quiz-source-link\">წყარო: <a href=\"${item.sourceUrl}\" target=\"_blank\" rel=\"noopener\">მასალის ნახვა ↗</a></p>`:'';
 feedback.innerHTML=`<strong>${lead}</strong>${item.ex}${regionalPhrase}${sourceLink}`;
 $('#quizScore').textContent=score;$('#quizNext').disabled=false;
}
function finishQuiz(){
 const total=quizBank[gameKey].questions.length;const percent=Math.round(score/total*100);
 const title=percent===100?'შესანიშნავია!':percent>=60?'კარგი შედეგია!':'კიდევ ერთი პატარა მოგზაურობა გელის!';
 $('#quizContent').innerHTML=`<div class="quiz-result"><div class="result-star">✳</div><h3>${title}</h3><p>შენ სწორად უპასუხე</p><strong>${score} / ${total}</strong><p>${percent}% — ${percent===100?'ყველა პასუხი სწორია.':percent>=60?'ბევრი რამ უკვე იცი.':'ახლა უკვე რამდენიმე ახალი სიტყვა იცი.'}</p><button class="button button-dark" id="restartQuiz">თავიდან თამაში ↻</button></div>`;
 $('#quizFeedback').hidden=true;$('#quizNext').disabled=true;$('#quizProgressText').textContent='შედეგი';$('#quizProgressBar').style.width='100%';
 $('#restartQuiz').addEventListener('click',()=>{questionIndex=0;score=0;answered=false;renderQuiz();});
}
$$('.game-tab').forEach(tab=>tab.addEventListener('click',()=>{
 $$('.game-tab').forEach(t=>{t.classList.toggle('active',t===tab);t.setAttribute('aria-selected',String(t===tab));});
 gameKey=tab.dataset.game;questionIndex=0;score=0;answered=false;renderQuiz();
}));
$('#quizNext').addEventListener('click',()=>{
 if(!answered)return;
 if(questionIndex===quizBank[gameKey].questions.length-1){finishQuiz();return;}
 questionIndex++;answered=false;renderQuiz();
});
renderQuiz();

// Word submissions are delivered through the Vercel serverless API.
$('#wordForm').addEventListener('submit',async event=>{
  event.preventDefault();
  const form=event.currentTarget;
  const data=Object.fromEntries(new FormData(form).entries());
  const status=$('#formStatus');
  const submitButton=form.querySelector('button[type="submit"]');
  // if(data.website){return;}
  // delete data.website;
  // submitButton.disabled=true;
  // submitButton.innerHTML='იგზავნება… <span>◌</span>';
  // status.textContent='შენი სიტყვა იგზავნება. გთხოვ, გვერდი არ დახურო.';
  // status.classList.remove('success','error');
  // try{
  //   const response=await fetch('/api/submit-word',{
  //     method:'POST',
  //     headers:{'Content-Type':'application/json'},
  //     body:JSON.stringify(data)
  //   });
  //   const result=await response.json().catch(()=>({}));
  //   if(!response.ok){
  //     throw new Error(result.error||'გაგზავნა ვერ მოხერხდა.');
  //   }
  //   status.textContent='მადლობა! შენი სიტყვა წარმატებით გაიგზავნა anashukakidze2005@gmail.com-ზე და გამოქვეყნებამდე გადამოწმდება.';
  //   status.classList.add('success');
  //   form.reset();
  //   showToast('სიტყვა ელფოსტაზე გაიგზავნა.');
  // }catch(error){
  //   const localPreview=location.hostname==='127.0.0.1'||location.hostname==='localhost';
  //   status.textContent=localPreview
  //     ?'Live Server API-ს არ უშვებს. ელფოსტის შესამოწმებლად გამოიყენე „vercel dev“ და დაამატე Resend-ის API გასაღები.'
  //     :`გაგზავნა ვერ მოხერხდა: ${error.message} შეამოწმე Vercel-ის ელფოსტის პარამეტრები.`;
  //   status.classList.add('error');
  // }finally{
  //   submitButton.disabled=false;
  //   submitButton.innerHTML='სიტყვის გაზიარება <span>↗</span>';
  // }
});

// Mobile navigation.
const menuToggle=$('#menuToggle'),mainNav=$('#mainNav');
menuToggle.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'მენიუს დახურვა':'მენიუს გახსნა');});
$$('#mainNav a').forEach(link=>link.addEventListener('click',()=>{mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));

// Scroll progress and gentle reveal.
window.addEventListener('scroll',()=>{
 const scrollable=document.documentElement.scrollHeight-window.innerHeight;
 $('#readingProgress').style.width=(scrollable>0?(window.scrollY/scrollable)*100:0)+'%';
},{passive:true});
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});$$('.reveal').forEach(el=>observer.observe(el));}else{$$('.reveal').forEach(el=>el.classList.add('visible'));}
let toastTimer;function showToast(message){const toast=$('#toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2500);}
