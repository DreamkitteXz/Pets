const { readFileSync } = require('fs');
const path = require('path');

const rules = readFileSync(path.join(__dirname, '..', 'firestore.rules'), 'utf8');

const checks = [
  ["rules_version = '2'", rules.includes("rules_version = '2'")],
  ['otpCodes: deny all', rules.includes('allow read, write: if false')],
  ['deworming: create requer ownerId', rules.includes('request.resource.data.ownerId == request.auth.uid')],
  ['weights: get() do pet pai', rules.includes('get(/databases/$(database)/documents/pets/$(petId))')],
  ['vaccines: affectedKeys() restringe tutor', rules.includes('.affectedKeys()')],
  ['vaccines: hasOnly status/validationDetails/updatedAt', rules.includes("hasOnly(['status', 'validationDetails', 'updatedAt'])")],
  ['appointments: tutorId ou veterinarianId check', rules.includes('request.resource.data.tutorId == request.auth.uid')],
  ['pending_vaccines: TODO F2.2 presente', rules.includes('TODO(F2.2)')],
  ['vaccines create: NAO travado (adiado F2.2)', rules.includes('allow create: if request.auth != null;')],
];

let pass = 0, fail = 0;
checks.forEach(([name, result]) => {
  const icon = result ? '✅' : '❌';
  console.log(icon + ' ' + name);
  result ? pass++ : fail++;
});
console.log('\nResultado: ' + pass + ' checks OK, ' + fail + ' falha(s)');
process.exit(fail > 0 ? 1 : 0);
