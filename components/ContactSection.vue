<template>
  <section id="contact" class="section contact">
    <div class="contact__glow" aria-hidden="true" data-parallax="-0.2" />
    <div class="page">
      <p class="eyebrow"><span class="eyebrow__dot" aria-hidden="true" /><span class="eyebrow__fn">05</span> contact</p>
      <h2 class="contact__title" data-split>Quelle tâche voulez-vous <span class="contact__hi">ne plus jamais faire</span> à la main ?</h2>

      <div class="contact__grid">
        <div class="contact__intro">
          <p class="section-lead" data-reveal>
            Décrivez le geste répété, l'outil qui coince ou le poste à pourvoir. Je réponds sous 24 h en semaine,
            avec une première idée d'architecture.
          </p>

          <button type="button" class="mail" data-reveal @click="copy">
            <span class="mail__label mono">{{ copied ? 'copié ✓' : 'copier l’email' }}</span>
            <span class="mail__addr">{{ profile.email }}</span>
          </button>

          <ul class="channels mono" data-reveal>
            <li v-for="s in socialLinks" :key="s.href">
              <span>{{ s.label }}</span>
              <a :href="s.href" target="_blank" rel="noopener" class="text-link">
                {{ s.handle }} <ArrowUpRight :size="14" :stroke-width="1.5" aria-hidden="true" />
              </a>
            </li>
            <li v-if="profile.cvUrl">
              <span>CV</span>
              <a :href="profile.cvUrl" class="text-link" download>
                PDF <Download :size="14" :stroke-width="1.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <span>Lieu</span>
              <span>{{ profile.city }} · {{ profile.timezone }} · remote</span>
            </li>
          </ul>
        </div>

        <form class="form" novalidate data-reveal @submit.prevent="submitForm">
          <p class="form__head mono"><span class="form__dot" aria-hidden="true" />new_request.json</p>
          <div class="form__row">
            <div class="field">
              <label for="f-name" class="mono">nom</label>
              <input id="f-name" v-model="form.name" type="text" name="name" required autocomplete="name" placeholder="Votre nom" />
            </div>
            <div class="field">
              <label for="f-email" class="mono">email</label>
              <input id="f-email" v-model="form.email" type="email" name="email" required autocomplete="email" placeholder="vous@entreprise.com" />
            </div>
          </div>
          <fieldset class="field field--choices">
            <legend class="mono">type</legend>
            <div class="choices">
              <label v-for="c in reasons" :key="c" class="choice">
                <input v-model="form.reason" type="radio" name="reason" :value="c" />
                <span>{{ c }}</span>
              </label>
            </div>
          </fieldset>
          <div class="field">
            <label for="f-message" class="mono">message</label>
            <textarea id="f-message" v-model="form.message" name="message" rows="5" required placeholder="Chaque matin, quelqu'un recopie…" />
          </div>

          <div class="form__foot">
            <button type="submit" class="btn btn--primary" :disabled="sending" data-magnetic>
              {{ sending ? 'Envoi…' : 'Lancer la demande' }}
              <Send v-if="!sending" :size="16" :stroke-width="1.75" aria-hidden="true" />
            </button>
            <p class="form__feedback mono" :class="`is-${status}`" role="status" aria-live="polite">{{ feedback }}</p>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowUpRight, Download, Send } from 'lucide-vue-next'
import { profile, socialLinks } from '~/data/portfolio'

const FORMSPREE_URL = 'https://formspree.io/f/xovwkdkk'
const reasons = ['Un projet IA ou automatisation', 'Un poste', 'Autre chose']

const form = reactive({ name: '', email: '', reason: reasons[0], message: '' })
const sending = ref(false)
const feedback = ref('')
const status = ref<'idle' | 'ok' | 'err'>('idle')

const copied = ref(false)
async function copy() {
  try {
    await navigator.clipboard.writeText(profile.email)
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  } catch {
    window.location.href = `mailto:${profile.email}`
  }
}

async function submitForm(e: Event) {
  const el = e.target as HTMLFormElement
  if (!el.checkValidity()) {
    status.value = 'err'
    feedback.value = 'Il manque votre nom, un email valide ou le message.'
    el.querySelector<HTMLElement>(':invalid')?.focus()
    return
  }

  sending.value = true
  feedback.value = ''
  status.value = 'idle'

  try {
    const res = await fetch(FORMSPREE_URL, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        _subject: `[Portfolio] ${form.reason} · ${form.name}`,
        'Nom Complet': form.name,
        'Adresse Email': form.email,
        Sujet: form.reason,
        Message: form.message,
        Source: 'Portfolio - Section Contact',
      }),
    })
    if (res.ok) {
      Object.assign(form, { name: '', email: '', reason: reasons[0], message: '' })
      status.value = 'ok'
      feedback.value = '✓ demande reçue · réponse sous 24 h'
    } else {
      const data = await res.json().catch(() => null)
      status.value = 'err'
      feedback.value = data?.error || `L'envoi a échoué. Écrivez-moi à ${profile.email}`
    }
  } catch {
    status.value = 'err'
    feedback.value = `L'envoi a échoué. Écrivez-moi à ${profile.email}`
  } finally {
    sending.value = false
  }
}
</script>

<style scoped>
.contact {
  overflow: hidden;
  isolation: isolate;
  border-top: 1px solid var(--line);
}

.contact__glow {
  position: absolute;
  z-index: -1;
  left: 50%;
  top: 30%;
  width: min(1200px, 140vw);
  aspect-ratio: 1;
  transform: translateX(-50%);
  background: radial-gradient(closest-side, rgba(212, 255, 63, 0.12), rgba(255, 106, 61, 0.05) 50%, transparent);
  pointer-events: none;
}

.contact__title {
  font-size: clamp(44px, 7vw, 116px);
  line-height: 0.95;
  letter-spacing: -0.055em;
  max-width: 16ch;
  margin-bottom: clamp(48px, 6vw, 88px);
}

.contact__hi {
  color: var(--signal);
}

.contact__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: clamp(40px, 6vw, 96px);
  align-items: start;
}

.mail {
  display: grid;
  gap: 6px;
  margin: 40px 0;
  padding: 0;
  border: 0;
  background: none;
  text-align: left;
  cursor: pointer;
}

.mail__label {
  color: var(--signal);
}

.mail__addr {
  font-size: clamp(22px, 2.6vw, 36px);
  font-weight: 500;
  letter-spacing: -0.03em;
  overflow-wrap: anywhere;
  background: linear-gradient(var(--signal), var(--signal)) 0 100% / 0 2px no-repeat;
  transition: background-size 600ms var(--ease);
}

.mail:hover .mail__addr {
  background-size: 100% 2px;
}

.channels {
  display: grid;
  border-top: 1px solid var(--line);
}

.channels li {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
  color: var(--ink-2);
}

.channels li > span:first-child {
  color: var(--ink-3);
}

/* ---------- formulaire ---------- */
.form {
  display: grid;
  gap: 20px;
  padding: 28px;
  border-radius: var(--r-xl);
  border: 1px solid var(--line-strong);
  background: color-mix(in srgb, var(--paper-2) 85%, transparent);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.form__head {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--ink-3);
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line);
}

.form__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--signal);
}

.form__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.field {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
}

.field label,
.field legend {
  color: var(--ink-3);
  padding: 0;
}

.field legend {
  margin-bottom: 8px;
}

.field input,
.field textarea {
  width: 100%;
  font: inherit;
  font-size: 16px;
  color: var(--ink);
  background: var(--paper);
  border: 1px solid var(--line-strong);
  border-radius: var(--r-md);
  padding: 13px 14px;
  transition: border-color var(--t-fast), box-shadow var(--t-fast);
  resize: vertical;
}

.field input::placeholder,
.field textarea::placeholder {
  color: #6a6f76;
}

.field input:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--signal);
  box-shadow: 0 0 0 4px var(--signal-soft);
}

.choices {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.choice {
  position: relative;
  cursor: pointer;
}

.choice input {
  position: absolute;
  opacity: 0;
  inset: 0;
  cursor: pointer;
}

.choice span {
  display: inline-block;
  padding: 9px 14px;
  border-radius: 999px;
  border: 1px solid var(--line-strong);
  font-size: 14px;
  color: var(--ink-2);
  transition: background-color var(--t-fast), color var(--t-fast), border-color var(--t-fast);
}

.choice:hover span {
  border-color: var(--ink-3);
  color: var(--ink);
}

.choice input:checked + span {
  background: var(--signal);
  border-color: var(--signal);
  color: var(--on-accent);
}

.choice input:focus-visible + span {
  outline: 2px solid var(--signal);
  outline-offset: 3px;
}

.form__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  padding-top: 4px;
}

.form__feedback {
  color: var(--ink-2);
}

.form__feedback.is-ok {
  color: var(--signal);
}

.form__feedback.is-err {
  color: var(--ember);
}

@media (max-width: 900px) {
  .contact__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .form {
    padding: 20px;
  }

  .form__row {
    grid-template-columns: 1fr;
  }

  .form__foot .btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
