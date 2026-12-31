/**
 * Three Hinglish articles on cyber security for small businesses, published once by the seed
 * (marker "migration:blog_cyber_security_2026_12"). General safety advice only: no invented statistics,
 * no legal advice, no promise that any step makes a business "100% safe".
 */
export const BLOG_STARTERS_CYBER: { slug: string; title: string; excerpt: string; tags: string; body: string }[] = [
  {
    slug: "whatsapp-business-account-hack-se-kaise-bachayein",
    title: "WhatsApp Business account hack hone se kaise bachayein: 6 common scams aur 7 safety steps",
    excerpt: "OTP scam, fake KYC link, linked device aur APK file: WhatsApp par business owners ke saath hone wale scams aur unse bachne ke 7 simple steps.",
    tags: "Cyber Security, WhatsApp Business, Scams, Small Business",
    body: `Aaj bahut se dukandaar, salon owner aur chhote business WhatsApp par hi customers se baat karte hain, order lete hain aur payment ki details bhejte hain. Matlab aapka WhatsApp number ek tarah se aapki **dukaan ka darwaza** hai. Agar koi us number ko hack kar le, to customers ko aapke naam se messages jaate hain aur paise maange jaate hain.

Is post mein hum dekhenge ki scam kaise hote hain, aur unse bachne ke liye aap aaj hi kya kar sakte hain.

## Business owners ke saath hone wale 6 common scams

**1. "Galti se OTP bhej diya" scam.** Koi aapko message karta hai: "Bhai, mere number ka 6 digit code galti se aapko chala gaya, please bhej do." Wo code asal mein aapke apne WhatsApp ka login code hota hai. Aapne bhej diya to account unke paas chala jaata hai.

**2. Fake KYC ya verification link.** "Aapka WhatsApp Business account band ho jayega, abhi verify karein" jaisa message aur ek link. Link ek nakli page par le jaata hai jo aapka number ya code maangta hai.

**3. Linked device ka jaal.** Koi aapse "QR code scan karwa" leta hai ya aapke phone par kuch minute ke liye access le leta hai, aur aapke account par apna laptop jod deta hai. Phir wo aapke saare chats padh sakta hai.

**4. Fake customer care number.** Google par "WhatsApp helpline number" search karne par kai nakli numbers dikhte hain. Wahan se aapko link ya app install karne ko kaha jaata hai.

**5. APK file ya "challan" ka link.** "RTO challan.apk" ya "PM yojana.apk" jaisi file WhatsApp group mein aati hai. Isse phone mein virus ya spy app install ho jaata hai.

**6. Dost ya relative ke naam se paise ki request.** Hack hue account se aapke contact ko message aata hai: "Urgent paise bhej do, baad mein return kar dunga."

## 7 safety steps jo aaj hi kar lein

1. **Two-step verification on karein.** WhatsApp mein Settings > Account > Two-step verification mein jaakar 6 digit ka PIN lagayein, aur apna email bhi jodein. Phir koi aapka code le bhi le, to PIN ke bina login nahi kar payega.
2. **6 digit code kisi ko na dein.** Chahe dost bole, chahe "WhatsApp team" bole. WhatsApp kabhi aapse ye code nahi maangta.
3. **Linked devices check karein.** Settings > Linked devices mein dekhein. Koi anjaan laptop ya browser dikhe to turant "Log out" karein. Ye check mahine mein ek baar kar lein.
4. **Anjaan APK ya link na kholein.** Phone ki setting mein "Install unknown apps" band rakhein, aur sirf Play Store se app lein.
5. **Groups mein apne aap add hone se rokein.** Settings > Privacy > Groups mein "My contacts" chuniye, taaki koi bhi anjaan aapko scam group mein na daal sake.
6. **Staff ke liye alag intezaam karein.** Agar 3-4 log ek hi phone ya ek hi WhatsApp login share karte hain, to har kisi ke paas poora access hai. Behtar hai ki team ke liye shared inbox ho, jahan har member apne login se kaam kare. MECGURA ke WhatsApp automation mein isiliye [team inbox](/demo) diya jaata hai, taaki main phone sabke haath mein na ghume.
7. **Phone aur SIM ko safe rakhein.** Screen lock lagayein, phone update rakhein, aur SIM ka PIN ya operator ka SIM-lock on rakhein. Kai baar SIM swap karke bhi account chheena jaata hai.

## Agar account hack ho gaya to kya karein?

- Apne dosto aur customers ko dusre number se turant bata dein ki aapke naam se aane wale paise ke messages ko ignore karein.
- Phone mein WhatsApp dobara install karke apna number verify karein. Naya code aate hi hacker ka login hat jaata hai.
- WhatsApp support ko email karein aur account recover karne ki request daalein.
- Agar paise ka nuksaan hua hai to India ki cyber crime helpline **1930** par call karein, aur **cybercrime.gov.in** par shikayat darj karein. Jitni jaldi karenge, utna behtar.

## Aakhri baat

Cyber security ka matlab bahut mehenge tools nahi hota. Zyadatar nuksaan isliye hota hai kyunki kisi ne ek code ya ek link kisi ko de diya. Upar ke 7 steps mein se aadhe aap aaj 15 minute mein kar sakte hain.

Ye post general jaankari ke liye hai, kisi bhi tareeke se 100% safety ki guarantee nahi di ja sakti. Customers ko WhatsApp par jawab dene ka kaam bhi hum safe aur organised tareeke se karte hain. Agar aapko apne business ke liye WhatsApp setup chahiye, to [free demo book karein](/demo).`,
  },
  {
    slug: "business-website-hack-se-bachne-ke-7-checks",
    title: "Apni business website ko hack hone se kaise bachayein: 7 checks jo har dukaan owner ko karne chahiye",
    excerpt: "SSL, backup, strong password, plugins aur hosting account: chhote business ki website safe rakhne ke 7 simple checks aur hack ke signs.",
    tags: "Cyber Security, Website, Website Security, Small Business",
    body: `Bahut se log sochte hain: "Meri website to chhoti hai, mujhe kaun hack karega?" Sach ye hai ki hackers kisi khaas business ko nahi dekhte. Wo automatic tools se hazaron websites ek saath check karte hain aur jo kamzor milti hai, usme ghus jaate hain. Chhoti website aksar kamzor hoti hai kyunki uski taraf kisi ka dhyan nahi hota.

Hack hone par kya hota hai? Website par spam links aa jaate hain, visitors dusri site par chale jaate hain, Google "ye site safe nahi hai" ka warning dikha sakta hai, aur customers ka bharosa toot jaata hai. Neeche 7 checks hain jo aap khud kar sakte hain.

## 7 checks

**1. HTTPS (SSL) chalu hai ya nahi.** Website ke address ke aage taala (lock) dikhna chahiye. Agar "Not secure" likha aata hai, to hosting company se SSL certificate on karwayein. Aajkal zyadatar hosting par ye free milta hai.

**2. Sab kuch update rakhein.** Agar aapki website WordPress ya kisi aur CMS par hai, to uska core, theme aur plugins purane ho jaane par sabse badi weakness ban jaate hain. Mahine mein ek baar update check karein, aur jo plugin use nahi hota use delete kar dein, sirf band na karein.

**3. Strong aur alag password, saath mein 2-step login.** Har jagah ek hi password (website admin, hosting, email) sabse badi galti hai. Har account ka alag password rakhein, password manager use karein, aur jahan bhi "2-step verification" ka option ho use on karein.

**4. Admin users ki safai.** Purane developer, freelancer ya intern ka login abhi bhi chalu hai kya? Admin panel mein Users dekhein aur jo log ab kaam nahi karte unka access hata dein.

**5. Backup, aur wo bhi test kiya hua.** Backup sirf hosting ke andar rakhna kaafi nahi hai. Ek copy kisi dusri jagah (Google Drive, apna computer) bhi rakhein. Saal mein ek baar check karein ki backup se site wapas khadi ho sakti hai ya nahi. Hack hone par yehi aapko bachaata hai.

**6. Nulled ya pirated theme/plugin na lein.** "Free premium theme" ke naam par milne wale files mein aksar malware chhupa hota hai. Theme aur plugin sirf official source ya bharosemand developer se khareedein.

**7. Domain aur hosting account ko lock karein.** Website se zyada zaroori aapka domain (jaise yourbusiness.com) aur hosting ka login hai. Domain registrar par "domain lock" on karein, aur uska email ID aisa rakhein jo aapke control mein ho aur jis par 2-step login laga ho.

## Hack hone ke signs

- Website kholne par dusri site par chali jaati hai.
- Google par aapki site ke naam ke saath ajeeb (dawai, casino, loan jaise) pages dikhte hain.
- Hosting company ka "malware mila" ka email aata hai.
- Aapne nahi banaya fir bhi naya admin user dikh raha hai.
- Website achanak bahut slow ho gayi hai.

Ek kaam zaroor karein: **Google Search Console** mein apni website jodein. Wahan "Security issues" section mein Google khud batata hai agar aapki site mein koi problem mili.

## Agar website hack ho jaaye to

1. Pehle hosting aur admin ke sab password badlein.
2. Hosting company ko batayein, wo aksar malware hatane mein madad karti hai.
3. Last saaf backup se website restore karein.
4. Sab plugins aur theme update karein, phir dobara site kholein.
5. Agar customers ka data (phone number, order) chori hua ho sakta hai, to unhe batana sahi rahega.

## Aakhri baat

Sab kuch ek din mein karne ki zaroorat nahi. Pehle HTTPS, password aur backup se shuru karein. Ye teen cheezein sabse zyada nuksaan bachati hain. Ye post general jaankari hai, aur kisi bhi website ko 100% safe nahi kaha ja sakta.

Agar aap chahte hain ki aapki website tez, safe aur customers ko WhatsApp par jodne wali ho, to [MECGURA ki team se free baat karein](/demo). Aur WhatsApp account ki safety ke liye [ye post bhi padhein](/blog/whatsapp-business-account-hack-se-kaise-bachayein).`,
  },
  {
    slug: "upi-payment-fraud-se-dukandar-kaise-bachein",
    title: "UPI payment fraud se dukandar kaise bachein: fake screenshot, collect request aur QR scam",
    excerpt: "Fake payment screenshot, collect request aur QR code scam se dukandar aur online sellers kaise bachein. Simple rules aur fraud hone par kya karein.",
    tags: "Cyber Security, UPI, Payment Fraud, Small Business",
    body: `UPI ne dukaan par paise lena bahut aasaan bana diya hai, par isi ke saath UPI fraud bhi badhe hain. Dukandar, salon, restaurant aur online sellers sabse zyada nishane par hote hain, kyunki unke paas roz bahut sare customers aate hain aur jaldi mein koi galti ho sakti hai.

Neeche 5 common tareeke hain aur unse bachne ke simple rules.

## 5 common UPI scams

**1. Fake payment screenshot.** Customer "paise bhej diye" kehkar ek screenshot dikhata hai, jo asal mein edit kiya hua ya nakli app se banaya hota hai. Aap saman de dete hain, paise kabhi aate hi nahi.

**2. "Galti se zyada paise bhej diye" scam.** Koi bolta hai: "Bhai 5000 ki jagah 50000 chale gaye, 45000 wapas kar do." Asal mein paise aaye hi nahi hote, ya aaye hon to wo kisi chori hue account se aate hain jo baad mein freeze ho sakte hain.

**3. Collect request scam.** Aapko ek "Collect request" ya "Pay" ka notification aata hai aur bola jaata hai ki paise lene ke liye approve karein. **Yaad rakhein: paise lene ke liye aapko kabhi UPI PIN daalna nahi padta.** Jahan PIN maanga jaaye, wahan paise jaate hain, aate nahi.

**4. QR code scam.** "Aapko paise bhejne hain, ye QR scan karo" ya OLX jaisi site par "payment lene ke liye QR scan karo." Kisi dusre ka QR scan karke aap paise **bhejte** hain, receive nahi karte.

**5. Fake customer care.** Payment atak jaaye ya refund mange to log Google par "customer care number" dhundhte hain. Wahan nakli numbers hote hain jo AnyDesk, TeamViewer ya aisi screen-share app install karwate hain aur bank ka access le lete hain.

## Dukandar ke liye 7 rules

1. **Screenshot par bharosa na karein.** Saman dene se pehle apne bank app, UPI app ya SMS mein dekhein ki paise **credit ho gaye** hain. Soundbox ki awaaz bhi tabhi maanein jab wo aapke apne account se juda ho.
2. **Zyada ya galat paise aane par jaldbazi na karein.** Refund sirf bank ke through karwayein, aur pehle apne statement mein dekhein ki paise sach mein aaye hain ya nahi.
3. **PIN kabhi share ya enter na karein** paise lene ke liye. Receive karne ke liye sirf aapka UPI ID ya QR chahiye.
4. **Screen-sharing app install na karein.** Bank ya UPI kabhi AnyDesk, TeamViewer ya QuickSupport download karne ko nahi kehte.
5. **Customer care ka number sirf official app ya website se lein.** Google ke search result par seedha bharosa na karein.
6. **Alag UPI ID/account rakhein.** Dukaan ke roz ke payments ke liye ek alag business account rakhein, aur badi savings usse door.
7. **Staff ko sikhayein.** Counter par baithne wale har banda ko ye rules pata hone chahiye, kyunki scam aksar tab hota hai jab owner dukaan par nahi hota.

## Fraud ho jaye to turant kya karein

- **1930 par call karein.** Ye India ki national cyber crime helpline hai. Jitna jaldi karenge, paise rokne ka mauka utna zyada hota hai.
- **cybercrime.gov.in** par shikayat darj karein, aur transaction ID, screenshot aur scammer ka number saath rakhein.
- Apne bank ko bhi turant call karke batayein, taaki wo card, UPI ya account par zaroori kaarvai kar sake.
- Sab chats aur screenshots sambhal kar rakhein, delete na karein.

## Customer se baat karne ka safe tareeka

Online orders mein bhi yehi rule lagta hai: payment ka confirmation hamesha apne bank ya payment app se dekhein. Agar aap WhatsApp par orders lete hain, to payment link ya QR apne official business number se hi bhejein, aur customers ko bhi bol dein ki kisi aur number par payment na karein. Isse nakli account wale scammers ke liye jagah kam bachti hai.

## Aakhri baat

Zyadatar UPI fraud tab hote hain jab insaan jaldi mein ya dabav mein hota hai. Ek second ruk kar bank app mein paise dekh lena sabse bada bachav hai. Ye post general jaankari ke liye hai, kisi bhi tarah ki legal ya banking salah nahi, aur kisi bhi system ko 100% fraud-proof nahi kaha ja sakta.

Agar aap WhatsApp par orders aur payments ko organised tareeke se sambhalna chahte hain, to [free demo book karein](/demo). Aur apne WhatsApp account ko safe rakhne ke liye [ye guide padhein](/blog/whatsapp-business-account-hack-se-kaise-bachayein).`,
  },
];
