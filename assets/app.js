(function () {
  "use strict";

  var UI = {
    th: {
      "nav.home": "หน้าแรก", "nav.research": "งานวิจัย", "nav.members": "สมาชิก", "nav.publications": "ผลงานตีพิมพ์",
      "nav.services": "บริการ", "nav.servicesLong": "บริการตรวจวิเคราะห์",
      "nav.news": "ข่าว", "nav.newsLong": "ข่าวและกิจกรรม", "nav.contact": "ติดต่อ",
      "nav.portal": "สำหรับสมาชิกแล็บ", "nav.menu": "เมนู", "nav.close": "ปิดเมนู",
      "tasks.title": "ติดตามงานของนิสิต", "tasks.back": "กลับคลังความรู้", "tasks.lead": "บันทึกงานที่อาจารย์มอบหมาย ระบุวันที่เริ่มทำและกำหนดเสร็จ และอัปเดตสถานะงานของตนเอง",
      "tasks.accessTitle": "เข้าสู่ระบบด้วยบัญชี @ku.th", "tasks.accessBody": "นิสิตแต่ละคนเห็นและแก้ไขได้เฉพาะงานของตนเอง ถ้ากรอบด้านล่างว่างหรือขึ้นหน้าเข้าสู่ระบบที่ใช้งานไม่ได้ ให้กด “เปิดในหน้าต่างใหม่” ถ้าขึ้นข้อความว่ายังไม่ได้ลงทะเบียน ให้แจ้งอาจารย์",
      "tasks.openNew": "เปิดในหน้าต่างใหม่", "tasks.howTitle": "วิธีใช้",
      "tasks.how1": "เมื่อได้รับมอบหมายงาน ให้กด “+ เพิ่มงาน” และบันทึกภายในวันเดียวกัน",
      "tasks.how2": "ระบุวันที่เริ่มทำและกำหนดเสร็จที่ทำได้จริง",
      "tasks.how3": "อัปเดตสถานะเมื่อเริ่มทำ ส่งตรวจ หรือทำเสร็จ และแนบลิงก์ผลงาน",
      "tasks.how4": "กดที่การ์ดงานเพื่อแก้ไข และอ่านความเห็นของอาจารย์",
      "tasks.ctaTitle": "ติดตามงานของนิสิต", "tasks.ctaBody": "บันทึกงานที่ได้รับมอบหมาย ดูกำหนดส่ง และอัปเดตสถานะงานของตนเอง", "tasks.ctaBtn": "เปิดระบบติดตามงาน",
      "tasks.none": "ยังไม่ได้ตั้งค่าระบบติดตามงาน", "tasks.manual": "คู่มือการใช้งาน", "tasks.book": "นัดคุยกับอาจารย์", "tasks.template": "ดาวน์โหลดเทมเพลตรายงานผล (Word)",
      "kb.title": "คลังความรู้สำหรับสมาชิกแล็บ", "kb.lead": "คู่มือการทำงานในแล็บ แยกตามหมวด กดชื่อเรื่องเพื่อเปิดเอกสาร",
      "kb.accessTitle": "เปิดได้เฉพาะสมาชิกแล็บ", "kb.accessBody": "เอกสารเปิดได้เฉพาะบัญชี Google ที่อาจารย์เพิ่มสิทธิ์ให้ ถ้าเปิดแล้วเจอหน้าขอสิทธิ์เข้าถึง ให้ตรวจว่าเข้าสู่ระบบด้วยบัญชีที่แจ้งอาจารย์ไว้ หรือติดต่ออาจารย์",
      "kb.soon": "กำลังจัดทำ", "kb.n": "{n} เรื่อง", "kb.searchLabel": "ค้นหาในคลังความรู้", "kb.placeholder": "ค้นหา เช่น autoclave, กลีเซอรอล, เชื้อรา, Streptomyces", "kb.found": "พบ {n} เรื่องจาก \u201c{q}\u201d", "kb.total": "ทั้งหมด {n} เรื่อง ใน {c} หมวด", "kb.noneTitle": "ไม่พบเรื่องที่ค้นหา", "kb.noneBody": "ลองคำอื่น ใช้คำสั้นลง หรือค้นเป็นภาษาอังกฤษ ถ้าหัวข้อที่ต้องการยังไม่มีในคลังความรู้ แจ้งอาจารย์ได้", "kb.clear": "ล้างคำค้น", "kb.more": "ดูทั้งหมด {n} เรื่อง", "kb.moreHits": "ดูผลทั้งหมด {n} เรื่องในหมวดนี้", "kb.backAll": "คลังความรู้ทั้งหมด", "kb.searchAll": "ค้นหาในทุกหมวด", "kb.catLead": "เอกสารทุกเรื่องในหมวดนี้ กดชื่อเรื่องเพื่อเปิดเอกสาร", "kb.catPlaceholder": "ค้นหาในหมวด{c}", "kb.catTotal": "ทั้งหมด {n} เรื่องในหมวดนี้", "kb.cats": "หมวด", "kb.folder": "เปิดโฟลเดอร์ทั้งหมดใน Google Drive",
      "hero.join": "สนใจเข้าร่วมแล็บ", "hero.research": "ดูงานวิจัยของเรา",
      "research.lead": "ห้าแนวทางที่แล็บทำอยู่ ตั้งแต่ระดับยีนไปจนถึงในแปลงปลูก",
      "pubs.note": "รายการเต็มดูได้ที่", "pubs.all": "ดูผลงานทั้งหมด {n} เรื่อง", "pubs.count": "แสดง {n} จาก {total} เรื่อง", "pubs.n": "{n} เรื่อง", "pubs.none": "ไม่มีผลงานในช่วงปีที่เลือก", "pubs.from": "ตั้งแต่ปี", "pubs.to": "ถึงปี", "pubs.allYears": "ทุกปี", "pubs.last3": "3 ปีล่าสุด", "pubs.last5": "5 ปีล่าสุด", "pubs.back": "กลับหน้าแรก", "pubs.lead": "ผลงานตีพิมพ์ทั้งหมด เรียงจากใหม่ไปเก่า ชื่อของอาจารย์เป็นตัวหนา",
      "svc.note": "ติดต่อสอบถามรายละเอียด ระยะเวลา และค่าบริการก่อนส่งตัวอย่าง",
      "svc.sample": "ตัวอย่างที่ส่ง", "svc.fees": "ค่าบริการและระยะเวลา", "svc.steps": "ขั้นตอนการวิเคราะห์", "svc.time": "ระยะเวลา", "svc.more": "ดูค่าบริการ ขั้นตอน และขอรับบริการ", "svc.back": "กลับหน้าแรก", "svc.moreBasic": "ดูรายละเอียดบริการ", "svc.pageLead": "เลือกบริการที่ต้องการเพื่อดูรายละเอียด ค่าบริการ และขั้นตอน", "svc.ask": "สอบถามรายละเอียด ระยะเวลา และค่าบริการก่อนส่งตัวอย่าง", "svc.askBtn": "สอบถามบริการนี้", "sf.open": "ขอรับบริการ", "sf.lead": "กรอกข้อมูลเพื่อขอรับบริการ อาจารย์จะติดต่อกลับทางอีเมลเพื่อยืนยันรายละเอียด ค่าบริการ และการส่งตัวอย่าง", "sf.org": "หน่วยงาน/สังกัด", "sf.qty": "จำนวนไอโซเลต", "sf.pkg": "รูปแบบบริการ", "sf.pick": "เลือกรูปแบบบริการ", "sf.msg": "รายละเอียดเพิ่มเติม", "sf.msgPh": "เช่น ชื่อหรือรหัสไอโซเลต ชนิดเชื้อเบื้องต้น วัตถุประสงค์ของการวิเคราะห์", "sf.send": "ส่งคำขอรับบริการ", "sf.sent": "ส่งคำขอแล้ว อาจารย์จะติดต่อกลับทางอีเมล", "sf.missing": "กรอกชื่อ อีเมล จำนวนไอโซเลต และเลือกรูปแบบบริการให้ครบ", "sf.svc": "บริการ", "sf.targets": "เชื้อสาเหตุโรคพืชที่ต้องการทดสอบ (เลือกได้มากกว่า 1 ชนิด)", "sf.noTarget": "เลือกเชื้อสาเหตุโรคพืชที่ต้องการทดสอบอย่างน้อย 1 ชนิด", "svc.timeline": "ระยะเวลา:",
      "contact.address": "ที่อยู่", "contact.email": "อีเมล",
      "contact.joinTitle": "มาทำวิจัยด้วยกัน", "contact.book": "นัดพบอาจารย์",
      "ct.title": "ติดต่อและนัดพบอาจารย์", "ct.lead": "ต้องการพบอาจารย์ที่ห้องปฏิบัติการ ให้จองเวลาจากปฏิทินด้านล่าง ระบบจะส่งอีเมลยืนยันให้ทันที ถ้ามีคำถามหรือเรื่องอื่น ส่งข้อความผ่านแบบฟอร์มได้เลย",
      "ct.inperson": "พบที่ห้องปฏิบัติการ", "ct.inpersonBody": "คุยเรื่องงานวิจัย วิทยานิพนธ์ หรือดูการทดลอง จองเวลาก่อนทุกครั้ง อาจารย์อาจอยู่สอนหรือลงแปลง",
      "ct.email": "ส่งข้อความ", "ct.emailBody": "เหมาะกับคำถาม ขอข้อมูลบริการ หรือสนใจเข้าร่วมแล็บ อาจารย์ตอบกลับทางอีเมลในวันทำการ",
      "ct.copy": "คัดลอกอีเมล", "ct.copied": "คัดลอกแล้ว", "ct.writeMail": "เขียนอีเมล", "ct.mailSubject": "[นัดพบอาจารย์] ",
      "ct.calTitle": "ตารางเวลาว่าง", "ct.calBody": "ช่องที่แสดงคือเวลาที่ว่างจริงตามปฏิทินของอาจารย์ เลือกเวลา แล้วกรอกชื่อ อีเมล และเรื่องที่ต้องการคุย",
      "ct.openCal": "เปิดปฏิทินจองนัด", "ct.openNew": "เปิดในหน้าต่างใหม่",
      "ct.soonTitle": "กำลังเปิดตารางนัดออนไลน์", "ct.soonBody": "ระหว่างนี้ขอนัดผ่านแบบฟอร์มด้านล่างได้ โปรดระบุเรื่องที่ต้องการคุยและวันเวลาที่สะดวกสองถึงสามช่วง",
      "ct.prepTitle": "ก่อนมาพบ", "ct.prep1": "บอกหัวข้อที่ต้องการคุยตอนจอง จะได้ใช้เวลาได้เต็มที่", "ct.prep2": "แนบไฟล์ที่เกี่ยวข้องมาก่อนอย่างน้อยหนึ่งวัน เช่น ร่างบท ผลการทดลอง", "ct.prep3": "ถ้าไม่สะดวกตามนัด ยกเลิกหรือเลื่อนจากลิงก์ในอีเมลยืนยัน",
      "ct.where": "ที่ตั้ง",
      "ct.formTitle": "ส่งข้อความถึงอาจารย์", "ct.formLead": "ข้อความจะส่งถึงอีเมลของอาจารย์ และอาจารย์จะตอบกลับไปที่อีเมลที่กรอก",
      "ct.fName": "ชื่อ-นามสกุล", "ct.fEmail": "อีเมล", "ct.fTopic": "เรื่อง", "ct.fMessage": "ข้อความ",
      "ct.tPick": "เลือกเรื่องที่ติดต่อ", "ct.tJoin": "สนใจเรียนต่อหรือเข้าร่วมแล็บ", "ct.tMeet": "ขอนัดพบ", "ct.tService": "บริการตรวจวิเคราะห์", "ct.tCollab": "ความร่วมมือวิจัย", "ct.tOther": "อื่น ๆ",
      "ct.send": "ส่งข้อความ", "ct.sending": "กำลังส่ง…", "ct.sent": "ส่งข้อความแล้ว อาจารย์จะตอบกลับทางอีเมล",
      "ct.err": "ส่งไม่สำเร็จ ลองอีกครั้ง หรือส่งอีเมลโดยตรงตามที่อยู่ด้านขวา", "ct.missing": "กรอกชื่อ อีเมล เรื่อง และข้อความให้ครบ", "ct.badEmail": "รูปแบบอีเมลไม่ถูกต้อง",
      "ct.mailApp": "เปิดแอปอีเมลพร้อมข้อความที่กรอกแล้ว กดส่งในแอปอีเมลได้เลย", "ct.directEmail": "หรือส่งอีเมลโดยตรง",
      "group.pi": "หัวหน้าห้องปฏิบัติการ", "group.postdoc": "นักวิจัยหลังปริญญาเอก",
      "group.phd": "นิสิตปริญญาเอก", "group.ms": "นิสิตปริญญาโท",
      "group.ug": "นิสิตปริญญาตรี", "group.staff": "เจ้าหน้าที่", "group.alumni": "ศิษย์เก่า",
      "lvl.postdoc": "นักวิจัยหลังปริญญาเอก", "lvl.phd": "ป.เอก", "lvl.ms": "ป.โท", "lvl.ug": "ป.ตรี", "mem.all": "ดูสมาชิกทั้งหมด {n} คน", "mem.lead": "หัวหน้าห้องปฏิบัติการ นิสิตบัณฑิตศึกษา นิสิตปริญญาตรี และศิษย์เก่า", "lvl.year": "ปี {n}", "topic": "หัวข้อวิจัย:", "topic.ug": "หัวข้อปัญหาพิเศษ:", "lvl.staff": "เจ้าหน้าที่",
      "kicker": "ภาควิชาโรคพืช คณะเกษตร กำแพงแสน มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตกำแพงแสน",
      "short": "Microbiome and Biocontrol Laboratory",
      "news.more": "อ่านต่อ", "news.back": "กลับไปหน้าข่าวและกิจกรรม", "news.all": "ดูข่าวและกิจกรรมทั้งหมด", "news.type.news": "ข่าว", "news.type.event": "กิจกรรม", "news.tab.news": "ข่าว", "news.tab.event": "กิจกรรม", "news.none": "ไม่พบข่าวนี้", "example": "ตัวอย่าง", "empty": "ยังไม่มีรายการ", "loadError": "โหลดข้อมูลไม่สำเร็จ ตรวจรูปแบบไฟล์ในโฟลเดอร์ data/"
    },
    en: {
      "nav.home": "Home", "nav.research": "Research", "nav.members": "People", "nav.publications": "Publications",
      "nav.services": "Services", "nav.servicesLong": "Analytical services",
      "nav.news": "News", "nav.newsLong": "News and events", "nav.contact": "Contact",
      "nav.portal": "Lab members", "nav.menu": "Menu", "nav.close": "Close menu",
      "tasks.title": "Student task tracker", "tasks.back": "Back to the knowledge base", "tasks.lead": "Record tasks assigned by the PI, set start and target completion dates, and update the status of your own tasks.",
      "tasks.accessTitle": "Sign in with your @ku.th account", "tasks.accessBody": "Each student sees and edits only their own tasks. If the frame below is blank or shows a sign-in page that does not work, select “Open in a new window”. If it says your account is not registered, contact the PI.",
      "tasks.openNew": "Open in a new window", "tasks.howTitle": "How to use",
      "tasks.how1": "When you are assigned a task, select “+ เพิ่มงาน” (Add task) and record it on the same day.",
      "tasks.how2": "Set a start date and a realistic target completion date.",
      "tasks.how3": "Update the status when you start, submit for review, or finish, and attach a link to your work.",
      "tasks.how4": "Select a task card to edit it and to read the PI's comments.",
      "tasks.ctaTitle": "Student task tracker", "tasks.ctaBody": "Record assigned tasks, check due dates, and update the status of your own tasks.", "tasks.ctaBtn": "Open the task tracker",
      "tasks.none": "The task tracker has not been set up yet.", "tasks.manual": "User manual", "tasks.book": "Book a meeting with the PI", "tasks.template": "Download the report template (Word)",
      "kb.title": "Knowledge base for lab members", "kb.lead": "Lab guides grouped by topic. Select a title to open the document.",
      "kb.accessTitle": "Lab members only", "kb.accessBody": "Documents open only for Google accounts the PI has granted access. If you see an access request page, check that you are signed in with the account you gave the PI, or contact the PI.",
      "kb.soon": "In preparation", "kb.n": "{n} topics", "kb.searchLabel": "Search the knowledge base", "kb.placeholder": "Search, e.g. autoclave, glycerol, fungi, Streptomyces", "kb.found": "{n} found for \u201c{q}\u201d", "kb.total": "{n} topics in {c} categories", "kb.noneTitle": "Nothing matches your search", "kb.noneBody": "Try another word, a shorter word, or Thai. If the topic is not in the knowledge base yet, let the PI know.", "kb.clear": "Clear search", "kb.more": "See all {n} topics", "kb.moreHits": "See all {n} matches in this category", "kb.backAll": "All categories", "kb.searchAll": "Search all categories", "kb.catLead": "Every document in this category. Select a title to open it.", "kb.catPlaceholder": "Search in {c}", "kb.catTotal": "{n} topics in this category", "kb.cats": "Categories", "kb.folder": "Open the full folder in Google Drive",
      "hero.join": "Join the lab", "hero.research": "See our research",
      "research.lead": "Five lines of work, from genes in a genome to plants in the field",
      "pubs.note": "Full list on", "pubs.all": "See all {n} publications", "pubs.count": "Showing {n} of {total}", "pubs.n": "{n} papers", "pubs.none": "No publications in the selected years", "pubs.from": "From", "pubs.to": "To", "pubs.allYears": "All years", "pubs.last3": "Last 3 years", "pubs.last5": "Last 5 years", "pubs.back": "Back to home", "pubs.lead": "All publications, newest first. The PI's name is in bold.",
      "svc.note": "Please ask about scope, turnaround, and fees before sending samples",
      "svc.sample": "Send", "svc.fees": "Fees and turnaround", "svc.steps": "Workflow", "svc.time": "Turnaround", "svc.more": "Fees, workflow, and service request", "svc.back": "Back to home", "svc.moreBasic": "Service details", "svc.pageLead": "Choose a service to see its details, fees, and workflow.", "svc.ask": "Please ask about scope, turnaround, and fees before sending samples.", "svc.askBtn": "Ask about this service", "sf.open": "Request this service", "sf.lead": "Fill in the form to request the service. The PI will reply by email to confirm the details, fees, and sample submission.", "sf.org": "Organisation", "sf.qty": "Number of isolates", "sf.pkg": "Service option", "sf.pick": "Choose a service option", "sf.msg": "Additional details", "sf.msgPh": "e.g. isolate names or codes, presumptive identity, purpose of the analysis", "sf.send": "Send request", "sf.sent": "Request sent. The PI will reply by email.", "sf.missing": "Please enter your name, email, number of isolates, and service option.", "sf.svc": "Service", "sf.targets": "Pathogens to test (choose one or more)", "sf.noTarget": "Please choose at least one pathogen to test.", "svc.timeline": "Turnaround:",
      "contact.address": "Address", "contact.email": "Email",
      "contact.joinTitle": "Do research with us", "contact.book": "Book a meeting",
      "ct.title": "Contact and appointments", "ct.lead": "To meet the PI at the lab, book a time in the calendar below and you will get a confirmation email right away. For anything else, send a message with the form.",
      "ct.inperson": "Meet at the lab", "ct.inpersonBody": "For research, thesis work, or to see an experiment. Please always book first; the PI may be teaching or in the field.",
      "ct.email": "Send a message", "ct.emailBody": "For questions, service enquiries, or joining the lab. The PI replies by email on working days.",
      "ct.copy": "Copy email", "ct.copied": "Copied", "ct.writeMail": "Write an email", "ct.mailSubject": "[Meeting request] ",
      "ct.calTitle": "Available times", "ct.calBody": "Slots shown are real free times from the PI's calendar. Pick one, then enter your name, email, and what you would like to discuss.",
      "ct.openCal": "Open booking calendar", "ct.openNew": "Open in a new window",
      "ct.soonTitle": "Online booking opens soon", "ct.soonBody": "Meanwhile, request a meeting with the form below. Please include the topic and two or three times that suit you.",
      "ct.prepTitle": "Before you come", "ct.prep1": "Say what you want to discuss when you book, so the time is well used.", "ct.prep2": "Send related files at least a day ahead, such as a draft chapter or results.", "ct.prep3": "If you cannot make it, cancel or reschedule from the link in your confirmation email.",
      "ct.where": "Location",
      "ct.formTitle": "Message the PI", "ct.formLead": "Your message goes to the PI's inbox, and the reply comes to the email you enter.",
      "ct.fName": "Full name", "ct.fEmail": "Email", "ct.fTopic": "Topic", "ct.fMessage": "Message",
      "ct.tPick": "Choose a topic", "ct.tJoin": "Graduate study or joining the lab", "ct.tMeet": "Meeting request", "ct.tService": "Analytical services", "ct.tCollab": "Research collaboration", "ct.tOther": "Other",
      "ct.send": "Send message", "ct.sending": "Sending…", "ct.sent": "Message sent. You will get a reply by email.",
      "ct.err": "Could not send. Try again, or email directly using the address on the right.", "ct.missing": "Please fill in name, email, topic and message.", "ct.badEmail": "That email address does not look right.",
      "ct.mailApp": "Your email app opened with the message filled in. Press send there.", "ct.directEmail": "Or email directly",
      "group.pi": "Principal investigator", "group.postdoc": "Postdoctoral researchers",
      "group.phd": "Ph.D. students", "group.ms": "M.Sc. students",
      "group.ug": "Undergraduate students", "group.staff": "Staff", "group.alumni": "Alumni",
      "lvl.postdoc": "Postdoc", "lvl.phd": "Ph.D.", "lvl.ms": "M.Sc.", "lvl.ug": "B.Sc.", "mem.all": "See all {n} members", "mem.lead": "Principal investigator, graduate and undergraduate students, and alumni", "lvl.year": "Year {n}", "topic": "Research topic:", "topic.ug": "Special problem:", "lvl.staff": "Staff",
      "kicker": "Department of Plant Pathology, Faculty of Agriculture at Kamphaeng Saen, Kasetsart University, Kamphaeng Saen Campus",
      "short": "Microbiome and Biocontrol Laboratory",
      "news.more": "Read more", "news.back": "Back to news and events", "news.all": "See all news and events", "news.type.news": "News", "news.type.event": "Event", "news.tab.news": "News", "news.tab.event": "Events", "news.none": "This news item was not found", "example": "Example", "empty": "Nothing here yet", "loadError": "Could not load data. Check the file format in the data/ folder"
    }
  };
  var GROUP_ORDER = ["pi", "postdoc", "phd", "ms", "ug", "staff", "alumni"];
  var FILES = ["site", "research", "members", "publications", "services", "news", "kb"];
  var GLYPHS = [
    '<path d="M6 34h8M14 34V16h10M14 25h18M24 16V8h10M24 16h10"/>',
    '<circle cx="20" cy="20" r="15"/><circle cx="12" cy="20" r="3"/><path d="M26 9v22"/>',
    '<path d="M8 6c16 6 8 22 24 28M32 6C16 12 24 28 8 34M12 12h16M12 28h16M16 20h8"/>',
    '<circle cx="10" cy="12" r="3"/><circle cx="30" cy="10" r="3"/><circle cx="20" cy="22" r="3"/><circle cx="9" cy="31" r="3"/><circle cx="31" cy="30" r="3"/><path d="M12 14l6 6M28 12l-6 8M18 24l-7 5M22 24l7 4"/>',
    '<path d="M30 14A12 12 0 0 0 9 12M9 12V6M9 12h6M10 26a12 12 0 0 0 21 2M31 28v6M31 28h-6"/>'
  ];

  var HOME = !!document.getElementById("research-list");
  var lang = "th";
  try { lang = localStorage.getItem("lab-lang") || "th"; } catch (e) {}
  var data = null;

  function $(s) { return document.querySelector(s); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function rich(v) { return esc(v).replace(/\*([^*]+)\*/g, "<i>$1</i>").replace(/\{([^}]+)\}/g, '<span class="nw">$1</span>'); }
  function t(v) { return v && typeof v === "object" ? (v[lang] || v.th || v.en || "") : (v || ""); }
  function pageTitle(head) {
    var site = lang === "th" && data ? t(data.site.labName) : "Microbiome and Biocontrol Lab";
    return head ? head + " | " + site : site;
  }
  function badge(item) { return item && item.example ? '<span class="badge">' + UI[lang].example + "</span>" : ""; }
  function isPlaceholder(u) { return !u || /ใส่ลิงก์/.test(u); }
  function initial(name) { return name.replace(/^((ผศ|รศ|ศ|ดร|อ)\.\s*)+/, "").replace(/^(Dr\.?\s+)/, "").charAt(0); }

  function load() {
    if (window.LAB_DATA) return Promise.resolve(window.LAB_DATA);
    return Promise.all(FILES.map(function (f) {
      return fetch("data/" + f + ".json", { cache: "no-cache" }).then(function (r) {
        if (!r.ok) throw new Error(f);
        return r.json();
      });
    })).then(function (arr) {
      var d = {};
      FILES.forEach(function (f, i) { d[f] = arr[i]; });
      // Items marked "hidden": true stay in the JSON but are not shown on the site.
      FILES.forEach(function (f) { if (Array.isArray(d[f])) d[f] = d[f].filter(function (x) { return !(x && x.hidden); }); });
      return d;
    });
  }

  function metrics(m) {
    var out = [];
    if (m.hindex && m.hindex.value != null) {
      var src = [m.hindex.source, m.hindex.asOf ? t(m.hindex.asOf) : ""].filter(Boolean).join(", ");
      out.push('<span class="stat"><b>h-index ' + esc(m.hindex.value) + "</b>" + (src ? " <span>(" + esc(src) + ")</span>" : "") + "</span>");
    }
    (m.links || []).forEach(function (l) {
      out.push('<a class="pill ghost small" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>");
    });
    return out.length ? '<div class="metrics">' + out.join("") + "</div>" : "";
  }
  function avatar(m) {
    return m.photo ? '<img class="avatar" src="' + esc(m.photo) + '" alt="">'
      : '<span class="avatar" aria-hidden="true">' + esc(initial(t(m.name))) + "</span>";
  }

  function render() {
    var ui = UI[lang], s = data.site;
    document.documentElement.lang = lang;
    $("#lang-toggle").textContent = lang === "th" ? "EN" : "TH";
    var tk = document.body.getAttribute("data-title");
    if (tk) document.title = pageTitle(ui[tk]);
    else if (HOME) document.title = lang === "th" ? t(s.labName) + " | Microbiome and Biocontrol Lab" : t(s.labName) + " | Kasetsart University";
    setMenuLabel();
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (ui[k]) el.textContent = ui[k];
    });
    var binds = {
      labName: t(s.labName), tagline: t(s.tagline), kicker: ui.kicker,
      department: t(s.department), address: t(s.address), email: s.email, joinText: t(s.joinText),
      labShort: ui.short
    };
    document.querySelectorAll("[data-bind]").forEach(function (el) {
      el.textContent = binds[el.getAttribute("data-bind")] || "";
    });
    var lines = s.heroLines && s.heroLines[lang];
    if (lines && lines.length && $(".hero h1")) {
      $(".hero h1").innerHTML = lines.map(function (l) { return '<span class="nb">' + esc(l) + "</span>"; }).join(lang === "th" ? "<wbr>" : " ");
    }

    if ($("#pub-full")) { renderFull(); return; }
    if ($("#contact-page")) { renderContact(); return; }
    if ($("#kb-page")) { renderKb(); return; }
    if ($("#tasks-page")) { renderTasks(); return; }
    if ($("#svc-page")) { renderService(); return; }
    if ($("#news-page")) { renderNews(); return; }
    if ($("#members-page")) { renderMembers(true); return; }
    $("#research-list").innerHTML = data.research.map(function (r, i) {
      return '<article class="tile"><svg class="glyph" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        GLYPHS[i % GLYPHS.length] + "</svg><h3>" + esc(t(r.title)) + "</h3><p>" + rich(t(r.body)) + "</p></article>";
    }).join("");

    renderMembers(false);

    var pubs = sortedPubs();
    var LIMIT = 5;
    $("#pub-list").innerHTML = pubs.length ? pubs.slice(0, LIMIT).map(pubItem).join("") : '<li class="pub"><span></span><div>' + ui.empty + "</div></li>";
    var more = $("#pub-more");
    if (more) {
      more.hidden = pubs.length <= LIMIT;
      more.textContent = ui["pubs.all"].replace("{n}", pubs.length);
    }

    $("#service-list").innerHTML = data.services.map(function (v) {
      var smp = v.sample ? '<div class="sample"><b>' + ui["svc.sample"] + "</b><span>" + esc(t(v.sample)) + "</span></div>" : "";
      var more = v.id ? '<a class="svc-more" href="service.html?id=' + encodeURIComponent(v.id) + '">' + ui[v.packages ? "svc.more" : "svc.moreBasic"] + " &rarr;</a>" : "";
      return '<article class="svc"><h3>' + esc(t(v.title)) + badge(v) + "</h3><p>" + esc(t(v.body)) + "</p>" + smp + more + "</article>";
    }).join("");

    var latest = sortedNews().slice(0, 4);
    $("#news-list").innerHTML = latest.length ? latest.map(newsBox).join("") : "<p>" + ui.empty + "</p>";
  }
  function newsType(n) { return n.type === "event" ? "event" : "news"; }
  function sortedNews() {
    return data.news.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
  }
  function newsLink(n) { return n.id ? "news.html?id=" + encodeURIComponent(n.id) : "news.html#" + (newsType(n) === "event" ? "events" : "news"); }
  function newsBox(n) {
    var ui = UI[lang], ty = newsType(n);
    return '<a class="news-box" href="' + newsLink(n) + '"><span class="meta-line"><span class="tag tag-' + ty + '">' + ui["news.type." + ty] + "</span>" +
      '<time datetime="' + esc(n.date) + '">' + esc(newsDate(n.date)) + '</time></span><span class="t">' + esc(t(n.title)) + "</span>" + badge(n) + "</a>";
  }
  function newsItem(n) {
    var ui = UI[lang];
    var link = n.id ? "news.html?id=" + encodeURIComponent(n.id) : "";
    var head = link ? '<a href="' + link + '">' + esc(t(n.title)) + "</a>" : esc(t(n.title));
    var text = n.summary ? t(n.summary) : t(n.body);
    return '<article class="news-item"><time datetime="' + esc(n.date) + '">' + esc(newsDate(n.date)) + '</time><div class="t">' +
      head + badge(n) + "</div><p>" + esc(text) + "</p>" +
      (link ? '<a class="svc-more" href="' + link + '">' + ui["news.more"] + " &rarr;</a>" : "") + "</article>";
  }
  function renderNewsList() {
    var ui = UI[lang], tab = location.hash === "#events" ? "event" : "news";
    var all = sortedNews(), counts = { news: 0, event: 0 };
    all.forEach(function (n) { counts[newsType(n)]++; });
    var list = all.filter(function (n) { return newsType(n) === tab; });
    var back = $(".page-head .back"); if (back) back.hidden = true;
    document.title = pageTitle(ui["nav.newsLong"]);
    $("#news-page").innerHTML = '<div class="head"><h1>' + ui["nav.newsLong"] + "</h1></div>" +
      '<div class="filters"><div class="quick" role="tablist">' + ["news", "event"].map(function (k) {
        return '<a class="pill ghost" role="tab" href="#' + (k === "event" ? "events" : "news") + '" aria-pressed="' + (k === tab) + '" aria-selected="' + (k === tab) + '">' +
          ui["news.tab." + k] + " (" + counts[k] + ")</a>";
      }).join("") + "</div></div>" +
      '<div class="news">' + (list.length ? list.map(newsItem).join("") : '<p class="empty">' + ui.empty + "</p>") + "</div>";
  }
  function newsDate(v) {
    var d = new Date(v + "T00:00:00"), fmt;
    try { fmt = new Intl.DateTimeFormat(lang === "th" ? "th-TH" : "en-GB", { day: "numeric", month: "long", year: "numeric" }); } catch (e) {}
    return fmt && !isNaN(d) ? fmt.format(d) : v;
  }
  function linkify(h) {
    return h.replace(/(https?:\/\/|www\.)[^\s<]+[^\s<.,;:)]/g, function (u) {
      var href = /^www\./.test(u) ? "https://" + u : u;
      return '<a href="' + href + '" target="_blank" rel="noopener">' + u + "</a>";
    });
  }
  function newsTable(tb) {
    tb = t(tb);
    if (!tb || !tb.head || !tb.rows) return "";
    var h = tb.head;
    return '<div class="news-table">' + (tb.caption ? '<p class="cap">' + esc(tb.caption) + "</p>" : "") + "<table><thead><tr>" +
      h.map(function (c) { return '<th scope="col">' + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      tb.rows.map(function (r) {
        return '<tr><th scope="row">' + esc(r[0]) + "</th>" + r.slice(1).map(function (c, i) {
          return '<td data-label="' + esc(h[i + 1] || "") + '">' + esc(c) + "</td>";
        }).join("") + "</tr>";
      }).join("") + "</tbody></table></div>";
  }
  function renderNews() {
    var ui = UI[lang], id = kbParam("id"), n = null;
    if (!id) { renderNewsList(); return; }
    var bk = $(".page-head .back"); if (bk) bk.hidden = false;
    data.news.forEach(function (x) { if (x.id && x.id === id) n = x; });
    if (!n) { $("#news-page").innerHTML = "<p>" + ui["news.none"] + "</p>"; return; }
    document.title = pageTitle(t(n.title));
    $("#news-page").innerHTML = '<article class="news-full"><time datetime="' + esc(n.date) + '">' + esc(newsDate(n.date)) + "</time><h1>" +
      esc(t(n.title)) + badge(n) + "</h1>" + newsBody(t(n.body), n.table) + "</article>";
  }
  function newsBody(body, table) {
    var out = [], list = null;
    body.split(/\n+/).forEach(function (line) {
      var s = line.trim(), m = /^[-•]\s+(.*)$/.exec(s);
      if (m) { (list = list || []).push("<li>" + linkify(rich(m[1])) + "</li>"); return; }
      if (list) { out.push("<ul>" + list.join("") + "</ul>"); list = null; }
      if (!s) return;
      if (s === "{table}") out.push(newsTable(table));
      else if (/^##\s+/.test(s)) out.push("<h2>" + rich(s.replace(/^##\s+/, "")) + "</h2>");
      else out.push("<p>" + linkify(rich(s)) + "</p>");
    });
    if (list) out.push("<ul>" + list.join("") + "</ul>");
    return out.join("");
  }

  var GRAD = { postdoc: 1, phd: 1, ms: 1, staff: 1 };
  var ugOrder = null;
  function shuffled(list) {
    if (!ugOrder) {
      ugOrder = list.map(function (_, i) { return i; });
      for (var i = ugOrder.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = ugOrder[i]; ugOrder[i] = ugOrder[j]; ugOrder[j] = tmp; }
    }
    return ugOrder.map(function (i) { return list[i]; }).filter(Boolean);
  }
  function renderMembers(full) {
    var ui = UI[lang], M = data.members;
    var pis = M.filter(function (m) { return m.group === "pi"; });
    var current = GROUP_ORDER.filter(function (g) { return g !== "pi" && g !== "alumni"; }).reduce(function (acc, g) {
      var list = M.filter(function (m) { return m.group === g; });
      return acc.concat(g === "ug" && !full ? shuffled(list) : list);
    }, []);
    var alumni = M.filter(function (m) { return m.group === "alumni"; });
    var html = pis.map(function (m) {
      return '<div class="pi-card">' + avatar(m) + '<div><div class="eyebrow">' + ui["group.pi"] + '</div><div class="name">' +
        esc(t(m.name)) + badge(m) + '</div><div class="role">' + esc(t(m.role)) + "</div>" +
        (m.note ? '<div class="note">' + rich(t(m.note)) + "</div>" : "") +
        (m.email ? '<div class="note">' + esc(m.email) + "</div>" : "") + metrics(m) + "</div></div>";
    }).join("");
    if (current.length) {
      html += '<div class="people">' + current.map(function (m) {
        return '<div class="person' + (GRAD[m.group] ? "" : " ug") + '">' + avatar(m) + '<div class="name">' + esc(t(m.name)) + badge(m) + "</div>" +
          '<div class="chips"><span class="level">' + (ui["lvl." + m.group] || esc(t(m.role))) + (m.year ? " " + ui["lvl.year"].replace("{n}", esc(m.year)) : "") + "</span>" +
          (t(m.scholarship) ? '<span class="level award">' + esc(t(m.scholarship)) + "</span>" : "") + "</div>" +
          (t(m.note) ? '<div class="note"><span class="lbl">' + (m.group === "ug" ? ui["topic.ug"] : ui.topic) + "</span> " + rich(t(m.note)) + "</div>" : "") + "</div>";
      }).join("") + "</div>";
    }
    if (alumni.length && full) {
      html += '<div class="alumni"><h3>' + ui["group.alumni"] + "</h3><ul>" + alumni.map(function (m) {
        return "<li><span>" + esc(t(m.name)) + badge(m) + (t(m.role) ? ' <span class="muted">' + esc(t(m.role)) + "</span>" : "") + "</span><span>" + rich(t(m.note)) + "</span></li>";
      }).join("") + "</ul></div>";
    }
    $("#member-list").innerHTML = html;
    var more = $("#member-more");
    if (more) more.textContent = ui["mem.all"].replace("{n}", M.length);
    if (!full) fitMembers();
  }
  var MOBILE = window.matchMedia ? window.matchMedia("(max-width: 560px)") : null;
  function fitMembers() {
    var grid = $("#member-list .people");
    if (!grid) return;
    var people = Array.prototype.slice.call(grid.children);
    people.forEach(function (p) { p.hidden = false; });
    if (MOBILE && MOBILE.matches) {
      people.forEach(function (p) { if (p.classList.contains("ug")) p.hidden = true; });
      return;
    }
    var cols = getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean).length || 1;
    people.forEach(function (p, i) { if (i >= cols * 3) p.hidden = true; });
  }
  var fitTimer;
  window.addEventListener("resize", function () { clearTimeout(fitTimer); fitTimer = setTimeout(fitMembers, 120); });

  function renderContact() {
    var ui = UI[lang], s = data.site;
    var embed = s.bookingEmbedUrl && !isPlaceholder(s.bookingEmbedUrl) ? s.bookingEmbedUrl : "";
    var link = s.bookingUrl && !isPlaceholder(s.bookingUrl) ? s.bookingUrl : "";
    var box = $("#booking-box");
    var key = embed + "|" + link;
    if (box.getAttribute("data-key") !== key) {
      box.setAttribute("data-key", key);
      if (embed) {
        box.innerHTML = '<iframe src="' + esc(embed) + '" title="Booking calendar" loading="lazy"></iframe>';
      } else {
        box.innerHTML = '<div class="booking-empty"><p class="t" data-i18n="ct.soonTitle"></p><p data-i18n="ct.soonBody"></p>' +
          (link ? '<a class="pill solid" href="' + esc(link) + '" target="_blank" rel="noopener" data-i18n="ct.openCal"></a>' : "") + "</div>";
      }
    }
    box.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = ui[el.getAttribute("data-i18n")] || ""; });
    var open = $("#booking-open");
    if (open) { open.hidden = !link; if (link) open.href = link; }
    $("#ct-email").textContent = s.email;
  }

  function renderTasks() {
    var ui = UI[lang], url = data.site.taskTrackerUrl;
    var box = $("#tasks-box"), open = $("#tasks-open");
    [["#tasks-manual", data.site.taskManualUrl], ["#tasks-template", data.site.reportTemplateUrl]].forEach(function (p) {
      var el = $(p[0]); if (!el) return;
      el.hidden = !p[1] || isPlaceholder(p[1]); if (!el.hidden) el.href = p[1];
    });
    document.title = pageTitle(ui["tasks.title"]);
    if (!url || isPlaceholder(url)) {
      box.innerHTML = '<div class="booking-empty"><p class="t">' + esc(ui["tasks.none"]) + "</p></div>";
      open.hidden = true;
      return;
    }
    if (box.getAttribute("data-key") !== url) {
      box.setAttribute("data-key", url);
      box.innerHTML = '<iframe src="' + esc(url) + '" title="Student task tracker" loading="lazy"></iframe>';
    }
    open.hidden = false;
    open.href = url;
  }

  var KB_ICONS = {
    start: '<path d="M6 26V9l10-5 10 5v17"/><path d="M12 26v-7h8v7M4 26h24"/>',
    media: '<ellipse cx="16" cy="17" rx="12" ry="9"/><ellipse cx="16" cy="15" rx="12" ry="9"/><circle cx="12" cy="14" r="1.6"/><circle cx="19" cy="17" r="1.6"/><circle cx="20" cy="12" r="1.2"/>',
    chem: '<path d="M12 4h8M13 4v8l-7 12a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3l-7-12V4"/><path d="M9 20h14"/>',
    tech: '<path d="M6 26 20 12"/><circle cx="23" cy="9" r="4"/><path d="M4 28h10"/>',
    dna: '<path d="M10 4c0 8 12 8 12 16s-12 4-12 8M22 4c0 8-12 8-12 16s12 4 12 8"/><path d="M12 10h8M12 22h8"/>',
    study: '<path d="M4 8l12-4 12 4-12 4-12-4Z"/><path d="M9 10v7c0 2 3 4 7 4s7-2 7-4v-7M28 8v9"/>'
  };
  function kbNorm(x) { return String(x || "").toLowerCase().replace(/[−–—]/g, "-").replace(/\s+/g, " ").trim(); }
  function kbText(it) {
    var tt = it.title || {}, dd = it.desc || {};
    return kbNorm([tt.th, tt.en, dd.th, dd.en, it.keywords].join(" ").replace(/\*/g, ""));
  }
  var kbWired = false, KB_LIMIT = 5;
  function kbParam(k) { try { return new URLSearchParams(location.search).get(k) || ""; } catch (e) { return ""; } }
  function kbItem(it) {
    var desc = t(it.desc) ? "<small>" + rich(t(it.desc)) + "</small>" : "";
    return it.url && !isPlaceholder(it.url)
      ? '<li><a href="' + esc(it.url) + '" target="_blank" rel="noopener"><span>' + rich(t(it.title)) + desc + "</span></a></li>"
      : '<li class="soon"><span>' + rich(t(it.title)) + desc + '</span><span class="tag">' + UI[lang]["kb.soon"] + "</span></li>";
  }
  function renderKb() {
    var ui = UI[lang], kb = data.kb, input = $("#kb-q");
    var catId = kbParam("cat");
    var only = kb.categories.filter(function (c) { return c.id === catId; })[0] || null;
    var q = kbNorm(input.value), words = q ? q.split(" ") : [];
    var qs = input.value.trim() ? "&q=" + encodeURIComponent(input.value.trim()) : "";

    $("#kb-h1").textContent = only ? t(only.title) : ui["kb.title"];
    $("#kb-lead").textContent = only ? ui["kb.catLead"] : ui["kb.lead"];
    document.title = (only ? t(only.title) + " | " : "") + ui["kb.title"];
    var back = $("#kb-back");
    back.href = only ? "lab-members.html" : "index.html";
    back.textContent = only ? ui["kb.backAll"] : ui["pubs.back"];
    input.placeholder = only ? ui["kb.catPlaceholder"].replace("{c}", t(only.title)) : ui["kb.placeholder"];
    $(".kb-search .kb-sr").textContent = input.placeholder;

    var found = 0, total = 0;
    var list = only ? [only] : kb.categories;
    var cats = list.map(function (c) {
      total += c.items.length;
      var hits = c.items.filter(function (it) {
        if (!words.length) return true;
        var txt = kbText(it);
        return words.every(function (w) { return txt.indexOf(w) !== -1; });
      });
      found += hits.length;
      if (!hits.length) return "";
      var shown = only ? hits : hits.slice(0, KB_LIMIT);
      var more = !only && hits.length > KB_LIMIT
        ? '<a class="kb-more" href="lab-members.html?cat=' + encodeURIComponent(c.id) + (words.length ? qs : "") + '">' +
          (words.length ? ui["kb.moreHits"] : ui["kb.more"]).replace("{n}", hits.length) + "</a>" : "";
      var head = '<div class="kb-top"><svg viewBox="0 0 32 32" aria-hidden="true">' + (KB_ICONS[c.icon] || KB_ICONS.tech) + "</svg><div>" +
        (only ? "" : '<h2><a href="lab-members.html?cat=' + encodeURIComponent(c.id) + '">' + esc(t(c.title)) + "</a></h2>") +
        '<span class="kb-n">' + ui["kb.n"].replace("{n}", words.length ? hits.length : c.items.length) + "</span></div></div>";
      return '<article class="kb-cat' + (only ? " kb-cat-full" : "") + '">' + (only ? "" : head) + "<ul>" + shown.map(kbItem).join("") + "</ul>" + more + "</article>";
    });
    $("#kb-list").innerHTML = cats.join("");
    $("#kb-list").classList.toggle("single", !!only);
    $("#kb-empty").hidden = found > 0;
    var all = $("#kb-all");
    all.hidden = !only;
    all.href = "lab-members.html" + (qs ? "?" + qs.slice(1) : "");
    $("#kb-count").innerHTML = words.length
      ? esc(ui["kb.found"].replace("{n}", found).replace("{q}", input.value.trim())) + ' <button type="button" class="kb-clear" id="kb-clear">' + ui["kb.clear"] + "</button>"
      : esc(only ? ui["kb.catTotal"].replace("{n}", total) : ui["kb.total"].replace("{n}", total).replace("{c}", kb.categories.length));
    var clear = $("#kb-clear");
    if (clear) clear.addEventListener("click", function () { input.value = ""; renderKb(); input.focus(); });
    var jump = $("#kb-jump");
    jump.setAttribute("aria-label", ui["kb.cats"]);
    jump.hidden = words.length > 0 && !only;
    jump.innerHTML = (only ? '<a class="pill ghost small" href="lab-members.html">' + ui["kb.backAll"] + "</a>" : "") + kb.categories.map(function (c) {
      var cur = only && c.id === only.id;
      return '<a class="pill ' + (cur ? "solid" : "ghost") + ' small" href="lab-members.html?cat=' + encodeURIComponent(c.id) + '"' + (cur ? ' aria-current="page"' : "") + ">" +
        esc(t(c.title)) + ' <span class="kb-chipn">' + c.items.length + "</span></a>";
    }).join("");
    var f = $("#kb-folder");
    if (f) { f.hidden = !kb.folderUrl; f.href = kb.folderUrl || "#"; }
    if (!kbWired) {
      kbWired = true;
      var p = kbParam("q");
      if (p && !input.value) { input.value = p; renderKb(); }
      input.addEventListener("input", renderKb);
    }
  }

  var ME = /\b(Sakdapetsiri C|Chirapanda C)\b/g;
  function sortedPubs() {
    return data.publications.slice().sort(function (a, b) { return (b.year || 0) - (a.year || 0); });
  }
  function pubItem(p) {
    var where = "<i>" + esc(p.journal) + "</i>" + (p.volume ? " " + esc(p.volume) : "") + (p.pages ? ": " + esc(p.pages) : "");
    var doi = p.doi ? ' <a href="https://doi.org/' + esc(p.doi) + '" target="_blank" rel="noopener">doi:' + esc(p.doi) + "</a>" : "";
    var authors = p.authors ? esc(p.authors).replace(ME, "<b>$1</b>") + ". " : "";
    return '<li class="pub"><span class="yr">' + esc(p.year) + '</span><div><div class="t">' + rich(p.title) + badge(p) +
      '</div><div class="meta">' + authors + where + "." + doi + "</div></div></li>";
  }

  var range = null;
  function renderFull() {
    var ui = UI[lang], pubs = sortedPubs();
    var years = pubs.map(function (p) { return p.year; }).filter(function (y) { return typeof y === "number"; });
    var lo = Math.min.apply(null, years), hi = Math.max.apply(null, years);
    if (!range) range = { from: lo, to: hi };
    var opts = [];
    for (var y = hi; y >= lo; y--) opts.push(y);
    var fromSel = $("#yr-from"), toSel = $("#yr-to");
    fromSel.innerHTML = opts.slice().reverse().map(function (y) { return "<option" + (y === range.from ? " selected" : "") + ">" + y + "</option>"; }).join("");
    toSel.innerHTML = opts.map(function (y) { return "<option" + (y === range.to ? " selected" : "") + ">" + y + "</option>"; }).join("");
    document.querySelectorAll("[data-quick]").forEach(function (b) {
      var n = +b.getAttribute("data-quick");
      var on = n ? (range.from === hi - n + 1 && range.to === hi) : (range.from === lo && range.to === hi);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var shown = pubs.filter(function (p) { return p.year >= range.from && p.year <= range.to; });
    $("#pub-count").textContent = ui["pubs.count"].replace("{n}", shown.length).replace("{total}", pubs.length);
    var groups = [], last = null;
    shown.forEach(function (p) {
      if (p.year !== last) { groups.push({ year: p.year, items: [] }); last = p.year; }
      groups[groups.length - 1].items.push(p);
    });
    $("#pub-full").innerHTML = groups.length ? groups.map(function (g) {
      return '<section class="yr-group"><h3>' + esc(g.year) + ' <span>' + ui["pubs.n"].replace("{n}", g.items.length) + '</span></h3><ol class="pubs">' +
        g.items.map(pubItem).join("") + "</ol></section>";
    }).join("") : '<p class="empty">' + ui["pubs.none"] + "</p>";
  }
  function wireCopy() {
    var btn = $("#ct-copy"); if (!btn) return;
    btn.addEventListener("click", function () {
      var txt = $("#ct-email").textContent;
      function done() { btn.textContent = UI[lang]["ct.copied"]; setTimeout(function () { btn.textContent = UI[lang]["ct.copy"]; }, 1800); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done, function () { selectEmail(); });
      } else { selectEmail(); }
    });
    function selectEmail() {
      var r = document.createRange(); r.selectNodeContents($("#ct-email"));
      var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
    }
  }
  function svcDetail(v) {
    var ui = UI[lang], s = data.site;
    var pk = v.packages ? '<div class="svc-sub"><h4>' + ui["svc.fees"] + (v.priceUnit ? ' <small>(' + esc(t(v.priceUnit)) + ")</small>" : "") +
      '</h4><table class="svc-fees">' + v.packages.map(function (p) {
        var note = p.note ? '<small class="svc-note">' + (p.mail && s.email ? '<a href="mailto:' + esc(s.email) + '">' + esc(t(p.note)) + "</a>" : esc(t(p.note))) + "</small>" : "";
        return "<tr><th>" + rich(t(p.name)) + (p.time ? "<small>" + ui["svc.time"] + " " + esc(t(p.time)) + "</small>" : "") + note +
          "</th><td>" + [].concat(t(p.price)).map(esc).join("<br>") + (p.priceNote ? "<small>" + esc(t(p.priceNote)) + "</small>" : "") + "</td></tr>";
      }).join("") + "</table>" + (v.feeNote ? [].concat(t(v.feeNote)).map(function (n) { return '<p class="svc-feenote">' + rich(n) + "</p>"; }).join("") : "") + "</div>" : "";
    var st = v.steps ? '<div class="svc-sub"><h4>' + ui["svc.steps"] + '</h4><ol class="svc-steps">' + v.steps.map(function (x) {
        return "<li><b>" + rich(t(x.title)) + "</b><span>" + rich(t(x.body)) + "</span></li>";
      }).join("") + "</ol>" + (v.timeline ? '<p class="svc-time"><b>' + ui["svc.timeline"] + "</b> " + esc(t(v.timeline)) + "</p>" : "") + "</div>" : "";
    var smp = v.sample ? '<div class="sample"><b>' + ui["svc.sample"] + "</b><span>" + esc(t(v.sample)) + "</span></div>" : "";
    var tg = v.targets ? '<div class="svc-sub"><h4>' + esc(t(v.targets.title)) + '</h4><ol class="svc-targets">' + v.targets.items.map(function (x) {
        return "<li>" + rich(t(x)) + "</li>"; }).join("") + "</ol></div>" : "";
    return '<div class="svc-detail"><div class="svc-a">' + pk + smp + '</div><div class="svc-b">' + tg + st + "</div>" +
      (v.packages ? '<div class="svc-c">' + svcForm(v) + "</div>" : "") + "</div>";
  }
  var svcSel = null;
  function renderService() {
    var ui = UI[lang], list = data.services.filter(function (x) { return x.id; });
    if (svcSel === null) svcSel = kbParam("id");
    var v = null;
    list.forEach(function (x) { if (x.id === svcSel) v = x; });
    if (!v) { v = list[0]; svcSel = v ? v.id : ""; }
    if (!v) { $("#svc-page").innerHTML = "<p>" + ui.empty + "</p>"; return; }
    document.title = pageTitle(t(v.title));
    var tabs = '<div class="svc-tabs" role="tablist" aria-label="' + esc(ui["nav.servicesLong"]) + '">' + list.map(function (x) {
      var on = x.id === v.id;
      return '<a class="svc-tab' + (on ? " on" : "") + '" role="tab" aria-selected="' + on + '" href="service.html?id=' + encodeURIComponent(x.id) + '" data-id="' + esc(x.id) + '">' + esc(t(x.title)) + "</a>";
    }).join("") + "</div>";
    var body = '<div class="svc-head"><h2>' + rich(t(v.title)) + badge(v) + "</h2><p>" + rich(t(v.body)) + "</p></div>";
    body += "<!--proc-->";
    if (v.packages || v.steps) {
      body += svcDetail(v);
    } else {
      body += (v.sample ? '<div class="sample"><b>' + ui["svc.sample"] + "</b><span>" + esc(t(v.sample)) + "</span></div>" : "") +
        '<div class="svc-ask"><p>' + ui["svc.ask"] + '</p><a class="pill solid" href="contact.html#message">' + ui["svc.askBtn"] + "</a></div>";
    }
    var sp = data.site.serviceProcess, proc = sp ? '<div class="svc-proc"><h4>' + esc(t(sp.title)) + '</h4><ol>' + sp.steps.map(function (x) {
        return "<li>" + esc(t(x)) + "</li>"; }).join("") + "</ol>" + (sp.note ? '<p class="svc-proc-note">' + esc(t(sp.note)) + "</p>" : "") + "</div>" : "";
    $("#svc-page").innerHTML = tabs + '<div class="svc-panel" role="tabpanel">' + body.replace("<!--proc-->", proc) + "</div>";
    document.querySelectorAll(".svc-tab").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        svcSel = a.getAttribute("data-id");
        try { history.replaceState(null, "", "service.html?id=" + encodeURIComponent(svcSel)); } catch (e) {}
        renderService();
      });
    });
    wireSvcForms();
  }
  var svcN = 0;
  function svcForm(v) {
    var ui = UI[lang], id = "sf" + (++svcN);
    var opts = v.packages.filter(function (p) { return !p.addon; }).map(function (p) { return '<option value="' + esc(t(p.name)) + '">' + esc(t(p.name)) + "</option>"; }).join("");
    return '<form class="contact-form svc-form" id="request" novalidate data-service="' + esc(t(v.title)) + '"' + (v.qtyLabel ? ' data-qty="' + esc(t(v.qtyLabel)) + '"' : "") +
      (v.choices ? ' data-choice-label="' + esc(t(v.choices.label)) + '" data-choice-missing="' + esc(t(v.choices.missing)) + '" data-choice-extra="' + esc(t(v.choices.extra || "")) + '" data-choice-each="' + (v.choices.extraEach || 0) + '"' : "") + '>' +
      "<h4>" + ui["sf.open"] + "</h4>" +
      '<p class="hint">' + ui["sf.lead"] + "</p>" +
      '<div class="field-row"><div class="field"><label for="' + id + 'n">' + ui["ct.fName"] + '</label><input id="' + id + 'n" name="name" type="text" autocomplete="name" required maxlength="100"></div>' +
      '<div class="field"><label for="' + id + 'e">' + ui["ct.fEmail"] + '</label><input id="' + id + 'e" name="email" type="email" autocomplete="email" required maxlength="120"></div></div>' +
      '<div class="field-row"><div class="field"><label for="' + id + 'o">' + ui["sf.org"] + '</label><input id="' + id + 'o" name="org" type="text" autocomplete="organization" maxlength="150"></div>' +
      '<div class="field"><label for="' + id + 'q">' + (v.qtyLabel ? esc(t(v.qtyLabel)) : ui["sf.qty"]) + '</label><input id="' + id + 'q" name="qty" type="number" min="1" step="1" required></div></div>' +
      '<div class="field"><label for="' + id + 'p">' + ui["sf.pkg"] + '</label><select id="' + id + 'p" name="pkg" required><option value="">' + ui["sf.pick"] + "</option>" + opts + "</select></div>" +
      (v.targets ? '<fieldset class="field sf-targets"><legend>' + ui["sf.targets"] + '</legend>' + v.targets.items.map(function (x, k) {
        var plain = t(x).replace(/\*/g, "");
        return '<label class="sf-check"><input type="checkbox" name="target" value="' + esc(plain) + '"><span>' + rich(t(x)) + "</span></label>";
      }).join("") + "</fieldset>" : "") +
      (v.choices ? '<fieldset class="field sf-targets sf-choices"><legend>' + esc(t(v.choices.label)) + '</legend>' +
        (v.choices.hint ? '<p class="sf-hint">' + esc(t(v.choices.hint)) + "</p>" : "") + v.choices.items.map(function (x) {
        return '<label class="sf-check"><input type="checkbox" name="choice" value="' + esc(t(x)) + '"><span>' + esc(t(x)) + "</span></label>";
      }).join("") + '<p class="sf-extra" aria-live="polite"></p></fieldset>' : "") +
      '<div class="field"><label for="' + id + 'm">' + ui["sf.msg"] + '</label><textarea id="' + id + 'm" name="message" rows="4" maxlength="3000" placeholder="' + esc(v.formHint ? t(v.formHint) : ui["sf.msgPh"]) + '"></textarea></div>' +
      '<div class="hp" aria-hidden="true"><label>Website</label><input name="website" type="text" tabindex="-1" autocomplete="off"></div>' +
      '<div class="form-foot"><button class="pill solid" type="submit">' + ui["sf.send"] + '</button><p class="status" role="status" aria-live="polite"></p></div>' +
      "</form>";
  }
  function wireSvcForms() {
    document.querySelectorAll(".svc-form").forEach(function (f) {
      var extra = f.querySelector(".sf-extra");
      if (extra) f.querySelectorAll('input[name="choice"]').forEach(function (c) {
        c.addEventListener("change", function () {
          var n = f.querySelectorAll('input[name="choice"]:checked').length - 1, each = +f.getAttribute("data-choice-each");
          var st = f.querySelector(".status"); if (st && st.className.indexOf("bad") > -1) { st.textContent = ""; st.className = "status"; }
          extra.textContent = n > 0 ? f.getAttribute("data-choice-extra").replace("{n}", n).replace("{x}", (n * each).toLocaleString("en-US")) : "";
        });
      });
      var status = f.querySelector(".status"), btn = f.querySelector("button[type=submit]");
      function say(k, ok) { status.textContent = UI[lang][k]; status.className = "status " + (ok ? "ok" : "bad"); }
      f.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var el = f.elements, ui = UI[lang];
        var name = el.namedItem("name").value.trim(), email = el.namedItem("email").value.trim(),
          org = el.namedItem("org").value.trim(), qty = el.namedItem("qty").value.trim(),
          pkg = el.namedItem("pkg").value, note = el.namedItem("message").value.trim();
        if (!name || !email || !pkg || !qty || +qty < 1) return say("sf.missing");
        var tboxes = f.querySelectorAll('input[name="target"]'), targets = [];
        tboxes.forEach(function (c) { if (c.checked) targets.push(c.value); });
        if (tboxes.length && !targets.length) return say("sf.noTarget");
        var cboxes = f.querySelectorAll('input[name="choice"]'), choices = [];
        cboxes.forEach(function (c) { if (c.checked) choices.push(c.value); });
        if (cboxes.length && !choices.length) { status.textContent = f.getAttribute("data-choice-missing"); status.className = "status bad"; return; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return say("ct.badEmail");
        if (el.namedItem("website").value) return say("ct.sent", true);
        var service = f.getAttribute("data-service");
        var message = ui["sf.svc"] + ": " + service + "\n" + ui["sf.pkg"] + ": " + pkg + "\n" + (f.getAttribute("data-qty") || ui["sf.qty"]) + ": " + qty +
          (targets.length ? "\n" + ui["sf.targets"] + ":\n- " + targets.join("\n- ") : "") +
          (choices.length ? "\n" + f.getAttribute("data-choice-label") + ": " + choices.join(", ") : "") +
          "\n" + ui["sf.org"] + ": " + (org || "-") + (note ? "\n\n" + note : "");
        var v = { name: name, email: email, topic: "service", topicLabel: ui["ct.tService"] + ": " + service, message: message, website: "", lang: lang };
        var endpoint = data.site.contactFormEndpoint;
        if (!endpoint || isPlaceholder(endpoint)) {
          location.href = "mailto:" + data.site.email + "?subject=" + encodeURIComponent("[" + v.topicLabel + "] " + name) +
            "&body=" + encodeURIComponent(message + "\n\n— " + name + " <" + email + ">");
          return say("ct.mailApp", true);
        }
        btn.disabled = true; status.className = "status"; status.textContent = ui["ct.sending"];
        fetch(endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(v) })
          .then(function (r) { return r.json(); })
          .then(function (res) { if (res && res.ok) { f.reset(); say("sf.sent", true); } else { say("ct.err"); } })
          .catch(function () { say("ct.err"); })
          .then(function () { btn.disabled = false; });
      });
    });
  }
  function wireForm() {
    var f = $("#contact-form"); if (!f) return;
    var status = $("#cf-status"), btn = $("#cf-submit");
    function say(k, ok) { status.textContent = UI[lang][k]; status.className = "status " + (ok ? "ok" : "bad"); }
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var el = f.elements;
      var v = {
        name: el.namedItem("name").value.trim(), email: el.namedItem("email").value.trim(), topic: el.namedItem("topic").value,
        topicLabel: el.namedItem("topic").options[el.namedItem("topic").selectedIndex].text,
        message: el.namedItem("message").value.trim(), website: el.namedItem("website").value, lang: lang
      };
      if (!v.name || !v.email || !v.topic || !v.message) return say("ct.missing");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return say("ct.badEmail");
      if (v.website) return say("ct.sent", true); // bot trap
      var endpoint = data.site.contactFormEndpoint;
      if (!endpoint || isPlaceholder(endpoint)) {
        var body = v.message + "\n\n— " + v.name + " <" + v.email + ">";
        location.href = "mailto:" + data.site.email + "?subject=" + encodeURIComponent(ui_subject(v)) + "&body=" + encodeURIComponent(body);
        return say("ct.mailApp", true);
      }
      btn.disabled = true; status.className = "status"; status.textContent = UI[lang]["ct.sending"];
      fetch(endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(v) })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (res && res.ok) { f.reset(); say("ct.sent", true); } else { say("ct.err"); }
        })
        .catch(function () { say("ct.err"); })
        .then(function () { btn.disabled = false; });
    });
    function ui_subject(v) { return "[" + v.topicLabel + "] " + v.name; }
  }
  function wireFilters() {
    var fromSel = $("#yr-from"), toSel = $("#yr-to");
    if (!fromSel) return;
    function apply() {
      var a = +fromSel.value, b = +toSel.value;
      range = { from: Math.min(a, b), to: Math.max(a, b) };
      renderFull();
    }
    fromSel.addEventListener("change", apply);
    toSel.addEventListener("change", apply);
    document.querySelectorAll("[data-quick]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var ys = data.publications.map(function (p) { return p.year; }).filter(function (y) { return typeof y === "number"; });
        var hi = Math.max.apply(null, ys), lo = Math.min.apply(null, ys), n = +btn.getAttribute("data-quick");
        range = { from: n ? hi - n + 1 : lo, to: hi };
        renderFull();
      });
    });
  }

  // Mobile menu: the header nav is hidden below 960px, so a button opens it as a drop-down panel.
  var topBar = $(".top"), navEl = $(".top nav"), menuBtn = null;
  function setMenuLabel() {
    if (!menuBtn) return;
    var open = topBar.classList.contains("menu-open");
    menuBtn.setAttribute("aria-label", UI[lang][open ? "nav.close" : "nav.menu"]);
  }
  function setMenu(open) {
    topBar.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    setMenuLabel();
  }
  if (topBar && navEl) {
    navEl.id = navEl.id || "site-nav";
    menuBtn = document.createElement("button");
    menuBtn.type = "button";
    menuBtn.className = "pill menu-btn";
    menuBtn.setAttribute("aria-controls", navEl.id);
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.innerHTML = '<span class="menu-ico" aria-hidden="true"><i></i><i></i><i></i></span>';
    $(".top .actions").appendChild(menuBtn);
    setMenuLabel();
    menuBtn.addEventListener("click", function () { setMenu(!topBar.classList.contains("menu-open")); });
    navEl.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && topBar.classList.contains("menu-open")) { setMenu(false); menuBtn.focus(); }
    });
    document.addEventListener("click", function (e) { if (!topBar.contains(e.target)) setMenu(false); });
    window.matchMedia("(min-width: 961px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });
  }

  $("#lang-toggle").addEventListener("click", function () {
    lang = lang === "th" ? "en" : "th";
    try { localStorage.setItem("lab-lang", lang); } catch (e) {}
    if (data) render();
  });

  window.addEventListener("hashchange", function () { if (data && $("#news-page") && !kbParam("id")) renderNewsList(); });

  load().then(function (d) { data = d; render(); wireFilters(); wireCopy(); wireForm(); }).catch(function (e) {
    var target = $("#research-list") || $("#pub-full") || $("#kb-list") || $("#news-page");
    if (target) target.textContent = UI[lang].loadError;
    if (window.console) console.error(e);
  });
})();
