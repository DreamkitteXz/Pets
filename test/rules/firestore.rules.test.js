/**
 * Testes das Security Rules do Firestore — Pets App
 *
 * Como rodar:
 *   1. cd Pets/test/rules && npm install
 *   2. No repo root: firebase emulators:exec --only firestore 'npm test'
 *      (ou: firebase emulators:start --only firestore, depois npm test)
 *
 * Cobre F0.2 (deworming, weights, pending_vaccines),
 *        F0.3 (vaccines update — restrição de campos do tutor),
 *        F0.4 (pets create com ownerId, appointments create com identidade).
 */

const {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} = require('@firebase/rules-unit-testing');
const { readFileSync } = require('fs');
const path = require('path');
const assert = require('assert');

const PROJECT_ID = 'pet-app-fccae';
let testEnv;

before(async () => {
  testEnv = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: {
      host: 'localhost',
      port: 8080,
      rules: readFileSync(path.join(__dirname, '../../firestore.rules'), 'utf8'),
    },
  });
});

afterEach(async () => {
  await testEnv.clearFirestore();
});

after(async () => {
  await testEnv.cleanup();
});

// ---------------------------------------------------------------------------
// F0.2 — deworming
// ---------------------------------------------------------------------------
describe('F0.2 — deworming', () => {
  it('[+] tutor cria vermifugação com seu próprio ownerId', async () => {
    const db = testEnv.authenticatedContext('tutor1').firestore();
    await assertSucceeds(
      db.collection('deworming').add({ ownerId: 'tutor1', name: 'Bravecto', petId: 'pet1' })
    );
  });

  it('[-] tutor NÃO pode criar vermifugação com ownerId de outro usuário', async () => {
    const db = testEnv.authenticatedContext('tutor1').firestore();
    await assertFails(
      db.collection('deworming').add({ ownerId: 'tutor2', name: 'Bravecto', petId: 'pet1' })
    );
  });

  it('[+] tutor lê seus registros de vermifugação', async () => {
    const db = testEnv.authenticatedContext('tutor1').firestore();
    await assertSucceeds(db.collection('deworming').get());
  });

  it('[-] não autenticado NÃO pode ler deworming', async () => {
    const db = testEnv.unauthenticatedContext().firestore();
    await assertFails(db.collection('deworming').get());
  });

  it('[+] tutor atualiza seu próprio registro de vermifugação', async () => {
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      await ctx.firestore().collection('deworming').doc('dw1').set({
        ownerId: 'tutor1',
        name: 'Bravecto',
      });
    });
    const db = testEnv.authenticatedContext('tutor1').firestore();
    await assertSucceeds(db.collection('deworming').doc('dw1').update({ name: 'Advantage' }));
  });

  it('[-] tutor NÃO pode atualizar vermifugação de OUTRO tutor', async () => {
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      await ctx.firestore().collection('deworming').doc('dw2').set({
        ownerId: 'tutor2',
        name: 'Bravecto',
      });
    });
    const db = testEnv.authenticatedContext('tutor1').firestore();
    await assertFails(db.collection('deworming').doc('dw2').update({ name: 'Advantage' }));
  });

  it('[-] tutor NÃO pode deletar vermifugação de OUTRO tutor', async () => {
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      await ctx.firestore().collection('deworming').doc('dw3').set({
        ownerId: 'tutor2',
        name: 'Bravecto',
      });
    });
    const db = testEnv.authenticatedContext('tutor1').firestore();
    await assertFails(db.collection('deworming').doc('dw3').delete());
  });
});

// ---------------------------------------------------------------------------
// F0.2 — pets/{petId}/weights
// ---------------------------------------------------------------------------
describe('F0.2 — pets/{petId}/weights', () => {
  beforeEach(async () => {
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      await ctx.firestore().collection('pets').doc('pet1').set({ ownerId: 'tutor1', name: 'Rex' });
      await ctx.firestore().collection('pets').doc('pet2').set({ ownerId: 'tutor2', name: 'Mia' });
    });
  });

  it('[+] tutor adiciona peso no próprio pet', async () => {
    const db = testEnv.authenticatedContext('tutor1').firestore();
    await assertSucceeds(
      db.collection('pets').doc('pet1').collection('weights').add({
        weight: 10.5,
        date: new Date(),
      })
    );
  });

  it('[-] tutor NÃO pode adicionar peso no pet de OUTRO tutor', async () => {
    const db = testEnv.authenticatedContext('tutor1').firestore();
    await assertFails(
      db.collection('pets').doc('pet2').collection('weights').add({
        weight: 5.0,
        date: new Date(),
      })
    );
  });

  it('[+] tutor lê pesos do próprio pet', async () => {
    const db = testEnv.authenticatedContext('tutor1').firestore();
    await assertSucceeds(db.collection('pets').doc('pet1').collection('weights').get());
  });

  it('[-] não autenticado NÃO pode escrever weights', async () => {
    const db = testEnv.unauthenticatedContext().firestore();
    await assertFails(
      db.collection('pets').doc('pet1').collection('weights').add({ weight: 10.5 })
    );
  });
});

// ---------------------------------------------------------------------------
// F0.2 — pending_vaccines (conservador enquanto decisão pendente)
// ---------------------------------------------------------------------------
describe('F0.2 — pending_vaccines', () => {
  it('[+] tutor autenticado cria pending_vaccine', async () => {
    const db = testEnv.authenticatedContext('tutor1').firestore();
    await assertSucceeds(
      db.collection('pending_vaccines').add({ owner: { name: 'Tutor 1' }, pet: { name: 'Rex' } })
    );
  });

  it('[-] não autenticado NÃO pode criar pending_vaccine', async () => {
    const db = testEnv.unauthenticatedContext().firestore();
    await assertFails(
      db.collection('pending_vaccines').add({ owner: { name: 'Tutor 1' } })
    );
  });
});

// ---------------------------------------------------------------------------
// F0.3 — vaccines: tutor só pode alterar status, validationDetails, updatedAt
// ---------------------------------------------------------------------------
describe('F0.3 — vaccines update (restrição de campos do tutor)', () => {
  beforeEach(async () => {
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      await ctx.firestore().collection('vaccines').doc('vac1').set({
        ownerId: 'tutor1',
        veterinarianId: 'vet1',
        status: 'pending',
        name: 'V8',
        validationDetails: { tutorValidation: { status: null } },
        updatedAt: new Date(),
      });
    });
  });

  it('[+] tutor atualiza status + validationDetails + updatedAt da própria vacina', async () => {
    const db = testEnv.authenticatedContext('tutor1').firestore();
    await assertSucceeds(
      db.collection('vaccines').doc('vac1').update({
        status: 'approved',
        'validationDetails.tutorValidation': { status: 'approved', validatedAt: new Date() },
        updatedAt: new Date(),
      })
    );
  });

  it('[-] tutor NÃO pode alterar campos fora da lista permitida (ex: name)', async () => {
    const db = testEnv.authenticatedContext('tutor1').firestore();
    await assertFails(
      db.collection('vaccines').doc('vac1').update({
        name: 'Vacina adulterada',
        status: 'approved',
      })
    );
  });

  it('[-] tutor NÃO pode alterar vacina de OUTRO tutor', async () => {
    const db = testEnv.authenticatedContext('tutor2').firestore();
    await assertFails(
      db.collection('vaccines').doc('vac1').update({
        status: 'approved',
        'validationDetails.tutorValidation': { status: 'approved' },
        updatedAt: new Date(),
      })
    );
  });

  it('[+] veterinário pode atualizar qualquer campo da própria vacina', async () => {
    const db = testEnv.authenticatedContext('vet1').firestore();
    await assertSucceeds(
      db.collection('vaccines').doc('vac1').update({
        status: 'vetApproved',
        name: 'V8 (lote atualizado)',
      })
    );
  });

  it('[-] veterinário alheio NÃO pode atualizar vacina de outro vet', async () => {
    const db = testEnv.authenticatedContext('vet2').firestore();
    await assertFails(
      db.collection('vaccines').doc('vac1').update({ status: 'vetApproved' })
    );
  });
});

// ---------------------------------------------------------------------------
// F0.4 — pets: create exige ownerId == auth.uid
// ---------------------------------------------------------------------------
describe('F0.4 — pets create (ownerId obrigatório)', () => {
  it('[+] tutor cria pet com seu próprio ownerId', async () => {
    const db = testEnv.authenticatedContext('tutor1').firestore();
    await assertSucceeds(
      db.collection('pets').add({ ownerId: 'tutor1', name: 'Rex', species: 'dog' })
    );
  });

  it('[-] NÃO é possível criar pet com ownerId de outro usuário', async () => {
    const db = testEnv.authenticatedContext('tutor1').firestore();
    await assertFails(
      db.collection('pets').add({ ownerId: 'tutor2', name: 'Rex', species: 'dog' })
    );
  });

  it('[-] não autenticado NÃO pode criar pet', async () => {
    const db = testEnv.unauthenticatedContext().firestore();
    await assertFails(
      db.collection('pets').add({ ownerId: 'tutor1', name: 'Rex' })
    );
  });
});

// ---------------------------------------------------------------------------
// F0.4 — appointments: create exige tutorId ou veterinarianId == auth.uid
// ---------------------------------------------------------------------------
describe('F0.4 — appointments create (identidade verificada)', () => {
  it('[+] tutor cria consulta com tutorId sendo seu próprio uid', async () => {
    const db = testEnv.authenticatedContext('tutor1').firestore();
    await assertSucceeds(
      db.collection('appointments').add({
        tutorId: 'tutor1',
        veterinarianId: 'vet1',
        petId: 'pet1',
        date: new Date(),
      })
    );
  });

  it('[+] veterinário cria consulta com veterinarianId sendo seu próprio uid', async () => {
    const db = testEnv.authenticatedContext('vet1').firestore();
    await assertSucceeds(
      db.collection('appointments').add({
        tutorId: 'tutor1',
        veterinarianId: 'vet1',
        petId: 'pet1',
        date: new Date(),
      })
    );
  });

  it('[-] usuário NÃO pode criar consulta se não é tutorId nem veterinarianId mencionado', async () => {
    const db = testEnv.authenticatedContext('tutor2').firestore();
    await assertFails(
      db.collection('appointments').add({
        tutorId: 'tutor1',
        veterinarianId: 'vet1',
        petId: 'pet1',
        date: new Date(),
      })
    );
  });

  it('[-] não autenticado NÃO pode criar consulta', async () => {
    const db = testEnv.unauthenticatedContext().firestore();
    await assertFails(
      db.collection('appointments').add({ tutorId: 'tutor1', veterinarianId: 'vet1' })
    );
  });
});
