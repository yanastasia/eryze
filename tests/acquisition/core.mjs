import {test} from 'node:test'; import assert from 'node:assert/strict';
import {validateInquiry} from '/private/tmp/eryze-acquisition-tests/lib/acquisition/validation.js';
import {sanitizeAttribution,withAttribution} from '/private/tmp/eryze-acquisition-tests/lib/acquisition/attribution.js';
import {AppsScriptLeadSink,HttpLeadSink,createEnvelope} from '/private/tmp/eryze-acquisition-tests/lib/acquisition/intake.js';
import {handleInquiry} from '/private/tmp/eryze-acquisition-tests/lib/acquisition/handler.js';
import {registry,canViewProfile,publishedPaths} from '/private/tmp/eryze-acquisition-tests/content/icp/registry.js';
const valid=()=>({company:'Synthetic Studio',name:'Test Person',email:'test@example.invalid',message:'Synthetic integration test only.',contactMethod:'email',locale:'bg',pagePath:'/bg/automation',icpId:'automation',offer:'inquiry',consent:'necessary',attribution:{utm_source:'test'},idempotencyKey:crypto.randomUUID(),startedAt:Date.now()-5000});
test('eight bilingual profiles and production draft exclusion',()=>{assert.equal(registry.length,8);for(const p of registry) for(const l of ['en','bg']){assert.ok(p.copy[l].title);assert.ok(p.copy[l].faq.length>=4)} const previous=process.env.NODE_ENV;process.env.NODE_ENV='production';assert.equal(registry.filter(canViewProfile).length,4);process.env.NODE_ENV=previous;assert.equal(publishedPaths().length,8)});
test('attribution allowlist and safe internal propagation',()=>{assert.deepEqual(sanitizeAttribution({utm_source:'search',utm_term:'a@b.com',gclid:'secret',email:'private'}),{utm_source:'search'});assert.equal(withAttribution('/bg/contact?icp=automation',{utm_source:'search'}),'/bg/contact?icp=automation&utm_source=search');assert.equal(withAttribution('//outside.example',{}),'//outside.example')});
test('validation, normalization, consent, callback and spam',()=>{const v=validateInquiry(valid());assert.ok(v.ok);assert.deepEqual(v.value.attribution,{});assert.ok(!validateInquiry({...valid(),fax:'bot'}).ok);assert.ok(!validateInquiry({...valid(),startedAt:Date.now()}).ok);assert.ok(!validateInquiry({...valid(),contactMethod:'callback'}).ok);assert.ok(validateInquiry({...valid(),contactMethod:'callback',phone:'+359 888 000 000'}).ok);assert.ok(!validateInquiry({...valid(),pagePath:'/invalid'}).ok)});
test('durable receiver acceptance, retry dedupe and refusal to fake success',async()=>{const store=new Map();const request=async(url,init)=>{const e=JSON.parse(init.body);const old=store.get(e.dedupeKey);if(old&&old.payloadHash!==e.payloadHash)return new Response('',{status:409});const leadId=old?.leadId??e.leadId;store.set(e.dedupeKey,{...e,leadId});return Response.json({accepted:true,durable:true,leadId,dedupeKey:e.dedupeKey,duplicate:Boolean(old)})};const sink=new HttpLeadSink('https://intake.example.invalid','synthetic-token',request);const parsed=validateInquiry(valid());const e=await createEnvelope(parsed.value);assert.equal((await sink.accept(e)).duplicate,false);assert.equal((await sink.accept({...e,leadId:crypto.randomUUID()})).leadId,e.leadId);await assert.rejects(()=>sink.accept({...e,payloadHash:'changed'}));const bad=new HttpLeadSink('https://intake.example.invalid','synthetic',async()=>Response.json({accepted:true}));await assert.rejects(()=>bad.accept(e));});
test('HTTP origin, bounded body, missing config, durable callback and failure',async()=>{const req=(body,origin='https://eryze.com')=>new Request('https://eryze.com/api/inquiries',{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify(body)});assert.equal((await handleInquiry(req(valid(),'https://evil.invalid'))).status,403);assert.equal((await handleInquiry(req({message:'x'.repeat(20000)}))).status,413);assert.equal((await handleInquiry(req(valid()))).status,503);const sink={accept:async e=>({accepted:true,durable:true,leadId:e.leadId,dedupeKey:e.dedupeKey,duplicate:false})};const response=await handleInquiry(req({...valid(),contactMethod:'callback',phone:'+359888000000'}),()=>sink);assert.equal(response.status,201);assert.equal((await response.json()).type,'callback_requested');assert.equal((await handleInquiry(req(valid()),()=>({accept:async()=>{throw Error('private')}}))).status,503)});

test('business website inquiries accept a bare website and retain campaign context with consent', () => {
  const inquiry = {
    ...valid(), icpId: 'business-websites', pagePath: '/bg/business-websites',
    offer: 'assessment', website: 'firma.bg', consent: 'measurement',
    attribution: { utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'website-first-bg' },
  };
  const result = validateInquiry(inquiry);
  assert.ok(result.ok);
  assert.equal(result.value.website, 'https://firma.bg');
  assert.equal(result.value.offer, 'assessment');
  assert.equal(result.value.attribution.utm_campaign, 'website-first-bg');
  assert.ok(!validateInquiry({ ...inquiry, website: 'https://name:password@firma.bg' }).ok);
  assert.ok(!validateInquiry({ ...inquiry, website: 'https:broken.bg' }).ok);
});

test('campaign variant sends consented source and its landing path to the receiver', async () => {
  const attribution = {
    utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'website-first-bg',
    utm_content: 'developer-availability',
  };
  const body = {
    ...valid(), icpId: 'property-developers', pagePath: '/bg/property-developers-availability',
    offer: 'assessment', consent: 'measurement', attribution,
  };
  const envelopes = [];
  const sink = new HttpLeadSink('https://intake.example.invalid', 'synthetic-token', async (_url, init) => {
    const envelope = JSON.parse(init.body);
    envelopes.push(envelope);
    return Response.json({
      accepted: true, durable: true, leadId: envelope.leadId,
      duplicate: false, dedupeKey: envelope.dedupeKey,
    });
  });
  const submit = payload => handleInquiry(new Request('https://eryze.com/api/inquiries', {
    method: 'POST', headers: { origin: 'https://eryze.com', 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  }), () => sink);
  assert.equal((await submit(body)).status, 201);
  assert.deepEqual(envelopes[0].context.attribution, attribution);
  assert.equal(envelopes[0].context.pagePath, body.pagePath);
  assert.equal(envelopes[0].context.icpId, body.icpId);
  assert.equal((await submit({ ...body, consent: 'necessary', idempotencyKey: crypto.randomUUID() })).status, 201);
  assert.deepEqual(envelopes[1].context.attribution, {});
  assert.equal((await submit({ ...body, icpId: 'business-websites' })).status, 422);
});

test('Apps Script receipt follows the Google content redirect without forwarding the token', async () => {
  const envelope = await createEnvelope(validateInquiry(valid()).value);
  const scriptUrl = new URL('https://script.google.com/macros/s/synthetic-id/exec');
  const content = 'https://script.googleusercontent.com/macros/echo?user_content_key=synthetic';
  const token = 'synthetic-secret';
  const requested = [];
  const receiver = new AppsScriptLeadSink(scriptUrl, token, async (url, init) => {
    requested.push({ url: String(url), method: init.method });
    if (init.method === 'POST') {
      assert.equal(JSON.parse(init.body).token, token);
      assert.equal(JSON.parse(init.body).envelope.dedupeKey, envelope.dedupeKey);
      return new Response(null, { status: 302, headers: { Location: content } });
    }
    assert.equal(init.body, undefined);
    assert.equal(init.headers, undefined);
    return Response.json({
      accepted: true, durable: true, leadId: envelope.leadId,
      duplicate: false, dedupeKey: envelope.dedupeKey,
    });
  });
  assert.equal((await receiver.accept(envelope)).leadId, envelope.leadId);
  assert.deepEqual(requested, [
    { url: scriptUrl.href, method: 'POST' }, { url: content, method: 'GET' },
  ]);
  const unexpectedRedirect = new AppsScriptLeadSink(scriptUrl, token, async () =>
    new Response(null, { status: 302, headers: { Location: 'https://outside.example.invalid/macros/echo' } }));
  await assert.rejects(() => unexpectedRedirect.accept(envelope), { code: 'unverified_acceptance' });
});

test('receiver adapters work with Workers manual redirects and reject unexpected hops', async () => {
  const envelope = await createEnvelope(validateInquiry(valid()).value);
  const scriptUrl = new URL('https://script.google.com/macros/s/synthetic-id/exec');
  const contentUrl = 'https://script.googleusercontent.com/macros/echo?user_content_key=synthetic';
  const receipt = () => Response.json({
    accepted: true, durable: true, leadId: envelope.leadId, duplicate: false, dedupeKey: envelope.dedupeKey,
  });
  const allowedRedirect = () => new Response(null, { status: 302, headers: { Location: contentUrl } });
  const unexpectedRedirect = () => new Response(null, { status: 307, headers: { Location: 'https://outside.example.invalid' } });
  const manualOnly = (respond) => async (url, init) => {
    assert.equal(init.redirect, 'manual');
    return respond(String(url), init);
  };
  const standard = new HttpLeadSink('https://intake.example.invalid', 'synthetic-token', manualOnly(receipt));
  assert.equal((await standard.accept(envelope)).leadId, envelope.leadId);
  const rejected = new HttpLeadSink('https://intake.example.invalid', 'synthetic-token', manualOnly(unexpectedRedirect));
  await assert.rejects(() => rejected.accept(envelope), { code: 'unavailable' });

  const google = new AppsScriptLeadSink(scriptUrl, 'synthetic-token', manualOnly((url, init) => {
    if (url === scriptUrl.href) return allowedRedirect();
    assert.equal(url, contentUrl);
    assert.equal(init.method, 'GET');
    assert.equal(init.body, undefined);
    return receipt();
  }));
  assert.equal((await google.accept(envelope)).leadId, envelope.leadId);
  const extraHop = new AppsScriptLeadSink(scriptUrl, 'synthetic-token', manualOnly(url =>
    url === scriptUrl.href ? allowedRedirect() : unexpectedRedirect()));
  await assert.rejects(() => extraHop.accept(envelope), { code: 'unavailable' });
});

test('a lost Apps Script receipt recovers the same saved inquiry and queues it only once', async () => {
  const envelope = await createEnvelope(validateInquiry(valid()).value);
  const url = new URL('https://script.google.com/macros/s/synthetic-id/exec');
  const contentUrl = 'https://script.googleusercontent.com/macros/echo?user_content_key=synthetic';
  const serialized = [];
  const stored = new Map();
  let firstReceipt = true;
  const receiver = new AppsScriptLeadSink(url, 'synthetic-token', async (_url, init) => {
    if (init.method === 'POST') {
      serialized.push(init.body);
      const input = JSON.parse(init.body).envelope;
      if (!stored.has(input.dedupeKey)) stored.set(input.dedupeKey, input.leadId);
      return new Response(null, { status: 302, headers: { Location: contentUrl } });
    }
    if (firstReceipt) {
      firstReceipt = false;
      throw new DOMException('Synthetic timeout after durable insert', 'TimeoutError');
    }
    return Response.json({
      accepted: true, durable: true, leadId: stored.get(envelope.dedupeKey),
      duplicate: true, dedupeKey: envelope.dedupeKey,
    });
  });
  const recovered = await receiver.accept(envelope);
  assert.equal(recovered.leadId, envelope.leadId);
  assert.equal(recovered.duplicate, false);
  assert.equal(stored.size, 1);
  assert.equal(serialized.length, 2);
  assert.equal(serialized[0], serialized[1]);

  const laterRequest = { ...envelope, leadId: crypto.randomUUID() };
  assert.equal((await receiver.accept(laterRequest)).duplicate, true);
  assert.equal(stored.size, 1);
});

test('Apps Script authorization and idempotency errors are not retried', async () => {
  const envelope = await createEnvelope(validateInquiry(valid()).value);
  const url = new URL('https://script.google.com/macros/s/synthetic-id/exec');
  for (const [error, status] of [['unauthorized', 403], ['invalid', 400], ['idempotency_conflict', 409], ['rate_limited', 429]]) {
    let calls = 0;
    const receiver = new AppsScriptLeadSink(url, 'synthetic-token', async () => {
      calls++;
      return Response.json({ error });
    });
    await assert.rejects(() => receiver.accept(envelope), { status });
    assert.equal(calls, 1);
  }
});

test('inquiry API returns a receipt after Google saves the row but loses the first response', async () => {
  const source = { utm_source: 'google', utm_medium: 'cpc', utm_content: 'developer-availability' };
  const body = { ...valid(), consent: 'measurement', attribution: source };
  const url = new URL('https://script.google.com/macros/s/synthetic-id/exec');
  let saved;
  let attempts = 0;
  const receiver = new AppsScriptLeadSink(url, 'synthetic-token', async (_url, init) => {
    const envelope = JSON.parse(init.body).envelope;
    attempts++;
    if (!saved) {
      saved = envelope;
      return new Response('Synthetic receipt failure', { status: 504 });
    }
    assert.deepEqual(envelope, saved);
    return Response.json({
      accepted: true, durable: true, leadId: saved.leadId,
      duplicate: true, dedupeKey: saved.dedupeKey,
    });
  });
  const response = await handleInquiry(new Request('https://eryze.com/api/inquiries', {
    method: 'POST', headers: { origin: 'https://eryze.com', 'content-type': 'application/json' },
    body: JSON.stringify(body),
  }), () => receiver);
  assert.equal(response.status, 201);
  const receipt = await response.json();
  assert.equal(receipt.leadId, saved.leadId);
  assert.equal(receipt.duplicate, false);
  assert.deepEqual(saved.context.attribution, source);
  assert.equal(attempts, 2);
});
