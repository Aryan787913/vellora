
function analyseVellora(text){
 const t=(text||"").trim(); const fields={};
 const grab=(re)=>{const m=t.match(re);return m?m[1].trim():null};
 fields.name=grab(/(?:name|applicant)\s*[:\-]\s*([^\n,]+)/i);
 fields.date=grab(/(?:date|dob|deadline)\s*[:\-]?\s*(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}|\d{4}-\d{2}-\d{2})/i);
 fields.amount=grab(/(?:amount|total|fee|rs\.?|₹|\$)\s*[:\-]?\s*([\d,]+(?:\.\d{1,2})?)/i);
 fields.id=grab(/(?:id|ref(?:erence)?|application no\.?)\s*[:\-#]?\s*([A-Z0-9\-]{4,})/i);
 fields.phone=grab(/(\+?\d[\d\s\-]{8,}\d)/);
 fields.email=grab(/([\w.+-]+@[\w-]+\.[\w.]+)/);
 const required=["name","date","amount","id"]; const missing=required.filter(k=>!fields[k]);
 const flags=[];
 if(fields.amount && Number(fields.amount.replace(/,/g,""))<=0) flags.push("Amount is zero or negative - verify.");
 if(fields.date){const p=fields.date.split(/[\/\-]/); if(p.length===3 && +p[0]>31) flags.push("Date looks invalid - verify day/month order.");}
 if(!fields.phone && !fields.email) flags.push("No contact channel found (phone or email).");
 if(t.length<40) flags.push("Document text is very short - OCR/extraction may be incomplete.");
 const present=required.length-missing.length;
 const score=Math.round(100*present/required.length);
 return {fields,missing,flags,score,present,total:required.length};
}
if(typeof module!=="undefined") module.exports={analyseVellora};
