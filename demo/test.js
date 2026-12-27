const {analyseVellora}=require('./logic.js');const a=require('assert');
let r=analyseVellora('Applicant: Maria Lopez\nDate: 28/12/2026\nAmount: 1,250\nApplication No: VL-20481\nEmail: maria@example.org');a.equal(r.score,100);a.equal(r.missing.length,0);
r=analyseVellora('Name: Sam\nAmount: 0');a.equal(r.score,50);a.ok(r.missing.includes('date'));a.ok(r.flags.length>=2);
r=analyseVellora('');a.equal(r.score,0);
console.log('Vellora tests: 3/3 passed');
