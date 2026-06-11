/**
 * F0.1 / VULN-01 — Migração: remove campo `password` de todos os documentos em `users`.
 *
 * Pré-requisitos:
 *   npm install firebase-admin
 *   export GOOGLE_APPLICATION_CREDENTIALS=/caminho/para/service-account.json
 *
 * Uso (staging primeiro, depois prod):
 *   GCLOUD_PROJECT=pet-app-fccae node migrate_f01_remove_password.js
 *
 * Idempotente: documentos que já não têm o campo são ignorados.
 */

const admin = require('firebase-admin');

const BATCH_SIZE = 400; // bem abaixo do limite 500 do Firestore

async function removePasswordField() {
  const db = admin.firestore();
  const usersRef = db.collection('users');

  console.log('🔍 Buscando documentos na collection users...');
  const snapshot = await usersRef.get();

  const total = snapshot.size;
  console.log(`📊 Total de documentos encontrados: ${total}`);

  const docsToUpdate = [];
  snapshot.forEach((doc) => {
    if (Object.prototype.hasOwnProperty.call(doc.data(), 'password')) {
      docsToUpdate.push(doc.ref);
    }
  });

  if (docsToUpdate.length === 0) {
    console.log('✅ Nenhum documento contém o campo password. Migração idempotente — nada a fazer.');
    return;
  }

  console.log(`⚠️  ${docsToUpdate.length} documento(s) com campo password a remover:`);
  docsToUpdate.forEach((ref) => console.log(`   - users/${ref.id}`));

  // Processa em lotes para respeitar o limite de 500 por batch
  let removed = 0;
  for (let i = 0; i < docsToUpdate.length; i += BATCH_SIZE) {
    const chunk = docsToUpdate.slice(i, i + BATCH_SIZE);
    const batch = db.batch();
    chunk.forEach((ref) => {
      batch.update(ref, { password: admin.firestore.FieldValue.delete() });
    });
    await batch.commit();
    removed += chunk.length;
    console.log(`   Lote ${Math.ceil((i + 1) / BATCH_SIZE)}: ${removed}/${docsToUpdate.length} documentos atualizados.`);
  }

  console.log(`✅ Concluído! Campo password removido de ${removed}/${total} documentos.`);
}

async function main() {
  try {
    admin.initializeApp();
    await removePasswordField();
    process.exit(0);
  } catch (err) {
    console.error('❌ Erro na migração:', err);
    process.exit(1);
  }
}

main();
